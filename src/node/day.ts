import { dayRange } from '../shared/time.ts'
import type { Action, AgendaEvent, Card, ChannelStatus, DaySnapshot, PaAgenda, Reminder, Todo } from '../shared/types.ts'

export interface Services {
  agenda(): PaAgenda | undefined
  bus(): { openCards?(): Card[]; reminders?(): Reminder[]; onChange?(cb: () => void): () => void } | undefined
  gateway(): { status?(): ChannelStatus[] } | undefined
}

/** 某个服务出错时只丢那一块，不让整页打不开。 */
function part<T>(read: () => T[] | undefined): T[] | null {
  try { return read() ?? null } catch (error) { console.warn('[pa-ui]', error); return null }
}

export function readDay(services: Services, date: string, timeZone: string, now = Date.now()): DaySnapshot {
  const { from, to } = dayRange(date, timeZone)
  return {
    date, timeZone, now,
    events: part(() => services.agenda()?.events({ from, to })),
    todos: part(() => services.agenda()?.todos({ includeDone: true })),
    cards: part(() => services.bus()?.openCards?.()),
    reminders: part(() => services.bus()?.reminders?.()),
    channels: part(() => services.gateway()?.status?.().map(({ id, state, detail, bound }) => ({
      id, state, ...(detail === undefined ? {} : { detail }), ...(bound === undefined ? {} : { bound }),
    }))),
  }
}

const title = (value: string): string => {
  const text = value?.trim()
  if (!text) throw new Error('标题不能为空')
  return text
}

/** 清掉一个字段时 patch 里是 null（pa-agenda 的约定），undefined 表示不动。 */
export function applyAction(agenda: PaAgenda, action: Action): unknown {
  switch (action.op) {
    case 'todo.add': return agenda.addTodo({
      title: title(action.title), ...(action.notes ? { notes: action.notes } : {}), ...(action.due ? { due: action.due } : {}),
    })
    case 'todo.update': return agenda.updateTodo(action.id, action.patch as Partial<Todo>)
    case 'todo.remove': return agenda.removeTodo(action.id)
    case 'event.add': return agenda.addEvent({ ...action.event, title: title(action.event.title) })
    case 'event.update': return agenda.updateEvent(action.id, action.patch as Partial<AgendaEvent>)
    case 'event.remove': return action.once ? agenda.removeEvent(action.id, { occurrence: true }) : agenda.removeEvent(action.id)
    default: throw new Error('不认识的操作')
  }
}
