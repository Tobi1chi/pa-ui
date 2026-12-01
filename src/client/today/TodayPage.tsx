/** 「今天」：日程、待办、进行中的事、提醒、通道状态。 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Button, IconAlarmClockOutlineRegular, IconCheckOutlineRegular, IconChevronDownOutlineRegular, IconChevronLeftOutlineRegular, IconChevronRightOutlineRegular,
  IconPlusOutlineRegular, IconTrashOutlineRegular, Toast, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives'
import { addDays, dateOf } from '../../shared/time.ts'
import type { Action, AgendaEvent, Card, ChannelStatus, DaySnapshot, Reminder, Todo } from '../../shared/types.ts'
import { channelLabel } from '../chat/classify.ts'
import chat from '../chat/chat.module.css'
import ui from '../ui/ui.module.css'
import { EventEditor, TodoEditor } from './Editor.tsx'
import {
  agoText, cardStatus, clock, dayTitle, dueView, duration, headline, planDay, repeatText, shortDate, splitTodos, upcoming, weekday, whenText, type Slot,
} from './timeline.ts'
import { useDay } from './useDay.ts'
import type { PaState } from '../mode.ts'
import css from './today.module.css'

interface Notice { key: number; text: string; undo?: Action }
type Editing = { kind: 'event'; event?: AgendaEvent } | { kind: 'todo'; todo: Todo }

export function TodayPage({ usePa }: { usePa: <T>(select: (state: PaState) => T) => T }) {
  const [picked, setPicked] = useState<string>()
  const tick = usePa(s => s.todayTick)
  useEffect(() => { setPicked(undefined) }, [tick])
  const day = useDay(picked)
  const { data, now } = day
  const [editing, setEditing] = useState<Editing>()
  const [notice, setNotice] = useState<Notice>()
  const seq = useRef(0)
  const show = (text: string, undo?: Action) => { setNotice({ key: ++seq.current, text, ...(undo ? { undo } : {}) }) }
  const tryApply = (action: Action, optimistic?: (d: DaySnapshot) => DaySnapshot) => day.apply(action, optimistic)
    .catch((e: unknown) => { show(`没改成：${e instanceof Error ? e.message : String(e)}`); throw e })
  const quietly = (p: Promise<void>) => { p.catch(() => { /* 已经提示过 */ }) }

  if (!data) return (
    <div className={chat.main}>
      <header className={chat.header} data-pa-today=""><h1 className={chat.title}>今天</h1></header>
      {day.error !== null && <div className={chat.center} role="alert">
        <p>没读到数据：{day.error}</p>
        <Button variant="outline" onClick={day.reload}>再试一次</Button>
      </div>}
    </div>
  )

  const zone = data.timeZone
  const today = dateOf(now, zone)
  const date = picked ?? data.date
  const go = (next: string) => { setPicked(next === today ? undefined : next) }
  const plan = planDay(data.events ?? [], data.date, zone, now)

  const removeTodo = (todo: Todo) => {
    setEditing(undefined)
    quietly(tryApply({ op: 'todo.remove', id: todo.id }, d => ({ ...d, todos: d.todos?.filter(t => t.id !== todo.id) ?? null }))
      .then(() => { show(`删掉了「${todo.title}」`, { op: 'todo.add', title: todo.title, ...(todo.notes ? { notes: todo.notes } : {}), ...(todo.due ? { due: todo.due } : {}) }) }))
  }
  const removeEvent = (event: AgendaEvent, once: boolean) => {
    setEditing(undefined)
    const { id, source: _s, repeat, ...rest } = event
    quietly(tryApply({ op: 'event.remove', id, ...(once ? { once } : {}) }, d => ({ ...d, events: d.events?.filter(e => e.id !== id) ?? null }))
      .then(() => { show(`删掉了「${event.title}」`, repeat ? undefined : { op: 'event.add', event: rest }) }))
  }

  return (
    <div className={chat.main}>
      <header className={chat.header} data-pa-today="">
        <h1 className={chat.title}>{dayTitle(date, today)}</h1>
        <span className={chat.spacer} />
        {data.channels !== null && data.channels.length > 0 && <Channels channels={data.channels} />}
        <div className={css.pager}>
          <IconButton label="前一天" onClick={() => { go(addDays(date, -1)) }}><IconChevronLeftOutlineRegular /></IconButton>
          <Button variant="ghost" size="sm" disabled={date === today} onClick={() => { go(today) }}>今天</Button>
          <IconButton label="后一天" onClick={() => { go(addDays(date, 1)) }}><IconChevronRightOutlineRegular /></IconButton>
        </div>
      </header>
      <div className={css.scroll}>
        <div className={css.page} data-loading={(day.loading && data.date !== date) || undefined}>
          <div className={css.hero}>
            <h2>{shortDate(date, today)}<span>{weekday(date)}</span></h2>
            {date === today && data.events !== null && <p>{headline(plan, now, true)}</p>}
            {day.error !== null && <p className={css.stale} role="status">刚才没刷新成：{day.error}</p>}
          </div>
          <div className={css.columns}>
            <Section title="日程" action={data.events !== null && <IconButton label="加日程" onClick={() => { setEditing({ kind: 'event' }) }}><IconPlusOutlineRegular /></IconButton>}>
              {data.events === null
                ? <Empty title="日程还没接上" text="接上日程服务后，这里会显示每天的安排。" />
                : data.events.length === 0
                  ? <Empty title={date === today ? '今天没有安排' : '这天没有安排'} text="点右上角的加号，或者直接跟 PA 说一声。" />
                  : <Schedule plan={plan} date={data.date} zone={zone} now={now} onOpen={(event) => { setEditing({ kind: 'event', event }) }} />}
            </Section>
            <div className={css.side}>
              <Section title="待办">
                {data.todos === null
                  ? <Empty title="待办还没接上" text="接上日程服务后，这里可以记要办的事。" />
                  : <Todos todos={data.todos} zone={zone} now={now}
                    add={title => tryApply({ op: 'todo.add', title })}
                    toggle={(todo, done) => { quietly(tryApply({ op: 'todo.update', id: todo.id, patch: { done } }, d => ({
                      ...d, todos: d.todos?.map(t => t.id === todo.id ? { ...t, done, ...(done ? { doneAt: new Date().toISOString() } : {}) } : t) ?? null,
                    }))) }}
                    open={(todo) => { setEditing({ kind: 'todo', todo }) }} remove={removeTodo} />}
              </Section>
              {data.cards !== null && data.cards.length > 0 && <Section title="进行中的事"><Cards cards={data.cards} zone={zone} now={now} /></Section>}
              {data.reminders !== null && upcoming(data.reminders, now).length > 0 && <Section title="接下来的提醒">
                <Reminders reminders={upcoming(data.reminders, now)} zone={zone} now={now} />
              </Section>}
            </div>
          </div>
        </div>
      </div>
      {editing?.kind === 'event' && <EventEditor event={editing.event} date={date} timeZone={zone} submit={tryApply} remove={removeEvent} onClose={() => { setEditing(undefined) }} />}
      {editing?.kind === 'todo' && <TodoEditor todo={editing.todo} timeZone={zone} submit={tryApply} remove={removeTodo} onClose={() => { setEditing(undefined) }} />}
      {notice && <Toast key={notice.key} text={notice.text} holdMs={notice.undo ? 5000 : 3000} onDone={() => { setNotice(undefined) }}
        {...(notice.undo ? { actions: [{ prefix: '，', label: '撤销', onClick: () => { const undo = notice.undo!; setNotice(undefined); quietly(tryApply(undo)) } }] } : {})} />}
    </div>
  )
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return <Tooltip label={label} side="bottom" delayMs={300}><button type="button" className={ui.icon} aria-label={label} onClick={onClick}>{children}</button></Tooltip>
}

function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return <section className={css.section}><div className={css.sectionHead}><h3>{title}</h3>{action}</div>{children}</section>
}

function Empty({ title, text }: { title: string; text: string }) {
  return <div className={css.empty}><strong>{title}</strong><span>{text}</span></div>
}

// —— 日程 ——

function Schedule({ plan, date, zone, now, onOpen }: {
  plan: ReturnType<typeof planDay>; date: string; zone: string; now: number; onOpen: (event: AgendaEvent) => void
}) {
  const rows: ReactNode[] = plan.slots.map(slot => <EventRow key={slot.event.id} slot={slot} zone={zone} now={now} onOpen={onOpen} />)
  if (plan.nowIndex !== null) rows.splice(plan.nowIndex, 0, (
    <div key="now" className={css.now} role="separator" aria-label={`现在 ${clock(now, zone)}`}><span>{clock(now, zone)}</span><i /></div>
  ))
  return (
    <div className={css.schedule}>
      {plan.allDay.length > 0 && <div className={css.allDay}>
        {plan.allDay.map(event => (
          <button key={event.id} type="button" className={css.allDayItem} onClick={() => { onOpen(event) }}>
            <span className={css.allDayTag}>全天</span><span className={css.eventTitle}>{event.title}</span>
            {event.location && <span className={css.faint}>{event.location}</span>}
          </button>
        ))}
      </div>}
      {plan.slots.length > 0 && <div className={css.timeline} data-date={date}>{rows}</div>}
    </div>
  )
}

function EventRow({ slot, zone, now, onOpen }: { slot: Slot; zone: string; now: number; onOpen: (event: AgendaEvent) => void }) {
  const { event } = slot
  const state = slot.state === 'now' ? (event.end ? `还有 ${duration(slot.endMs - now)}` : '现在')
    : slot.state === 'next' ? `${duration(slot.startMs - now)}后` : undefined
  const facts = [event.location, event.repeat && repeatText(event.repeat), slot.clash && '时间重叠'].filter(Boolean) as string[]
  return (
    <button type="button" className={css.event} data-state={slot.state} onClick={() => { onOpen(event) }}>
      <span className={css.time}>
        <b>{slot.fromBefore ? '接前一天' : clock(slot.startMs, zone)}</b>
        {event.end && <span>{slot.toAfter ? '次日' : ''}{clock(slot.endMs, zone)}</span>}
      </span>
      <i className={css.dot} aria-hidden="true" />
      <span className={css.eventBody}>
        <span className={css.eventTop}><span className={css.eventTitle}>{event.title}</span>{state && <span className={css.chip}>{state}</span>}</span>
        {facts.length > 0 && <span className={css.faint}>{facts.map((f, i) => <span key={i} data-warn={f === '时间重叠' || undefined}>{f}</span>)}</span>}
        {event.notes && <span className={css.notes}>{event.notes}</span>}
      </span>
    </button>
  )
}

// —— 待办 ——

function Todos({ todos, zone, now, add, toggle, open, remove }: {
  todos: readonly Todo[]; zone: string; now: number
  add: (title: string) => Promise<void>; toggle: (todo: Todo, done: boolean) => void; open: (todo: Todo) => void; remove: (todo: Todo) => void
}) {
  const [draft, setDraft] = useState('')
  const [showDone, setShowDone] = useState(false)
  const { open: list, done } = splitTodos(todos, zone, now)
  const submit = () => {
    const title = draft.trim()
    if (!title) return
    setDraft('')
    add(title).catch(() => { setDraft(title) })
  }
  const row = (todo: Todo) => {
    const due = todo.done ? null : dueView(todo.due, zone, now)
    return (
      <li key={todo.id} className={css.todo} data-done={todo.done || undefined}>
        <button type="button" role="checkbox" aria-checked={todo.done} aria-label={`完成：${todo.title}`} className={css.check} onClick={() => { toggle(todo, !todo.done) }}>
          {todo.done && <IconCheckOutlineRegular />}
        </button>
        <button type="button" className={css.todoBody} onClick={() => { open(todo) }}>
          <span className={css.todoTitle}>{todo.title}</span>
          {todo.notes && !todo.done && <span className={css.notes}>{todo.notes}</span>}
        </button>
        {due && <span className={css.due} data-tone={due.tone}>{due.text}</span>}
        <span className={css.todoActions}><IconButton label="删除" onClick={() => { remove(todo) }}><IconTrashOutlineRegular /></IconButton></span>
      </li>
    )
  }
  return (
    <div className={css.todos}>
      <form className={css.add} onSubmit={(e) => { e.preventDefault(); submit() }}>
        <IconPlusOutlineRegular />
        <input value={draft} placeholder="记一件要办的事，回车保存" aria-label="新待办" onChange={(e) => { setDraft(e.target.value) }} />
      </form>
      {list.length === 0
        ? <p className={css.none}>{done.length > 0 ? '今天的都办完了。' : '没有要办的事。'}</p>
        : <ul>{list.map(row)}</ul>}
      {done.length > 0 && <>
        <button type="button" className={css.doneToggle} aria-expanded={showDone} onClick={() => { setShowDone(v => !v) }}>
          今天办完 {done.length} 件<IconChevronDownOutlineRegular data-open={showDone || undefined} />
        </button>
        {showDone && <ul>{done.map(row)}</ul>}
      </>}
    </div>
  )
}

// —— 进行中的事、提醒、通道 ——

function Cards({ cards, zone, now }: { cards: readonly Card[]; zone: string; now: number }) {
  return (
    <ul className={css.cards}>
      {cards.map((card) => {
        const status = cardStatus(card)
        const due = card.deadline ? dueView(card.deadline, zone, now) : null
        return (
          <li key={card.id} className={css.card}>
            <div className={css.cardTop}><span className={css.eventTitle}>{card.goal}</span><span className={css.chip} data-tone={status.tone}>{status.text}</span></div>
            {card.next && <p><span>下一步</span>{card.next}</p>}
            {card.waiting && !(card.waiting === '用户' && status.text === '等你') && <p><span>在等</span>{card.waiting === '用户' ? '你' : card.waiting}</p>}
            <div className={css.faint}>
              {card.owner && <span>{card.owner}</span>}
              {due && <span data-warn={due.tone === 'overdue' || undefined}>{due.tone === 'overdue' ? due.text : `${due.text} 截止`}</span>}
              {agoText(card.updatedAt, now) && <span>{agoText(card.updatedAt, now)}</span>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Reminders({ reminders, zone, now }: { reminders: readonly Reminder[]; zone: string; now: number }) {
  return (
    <ul className={css.reminders}>
      {reminders.map(r => (
        <li key={r.id}><IconAlarmClockOutlineRegular size={14} /><span className={css.reminderTime}>{whenText(r.at, zone, now)}</span><span>{r.note || '提醒'}</span></li>
      ))}
    </ul>
  )
}

const CHANNEL_STATE: Record<string, { text: string; tone: 'ok' | 'wait' | 'bad' }> = {
  connected: { text: '已连上', tone: 'ok' }, reconnecting: { text: '重连中', tone: 'wait' }, connecting: { text: '连接中', tone: 'wait' },
  'needs-login': { text: '要重新登录', tone: 'bad' }, failed: { text: '断开了', tone: 'bad' },
}

function Channels({ channels }: { channels: readonly ChannelStatus[] }) {
  return (
    <div className={css.channels}>
      {channels.map((c) => {
        const state = CHANNEL_STATE[c.state] ?? { text: c.state, tone: 'wait' as const }
        const text = c.state === 'connected' && c.bound === false ? '还没绑定' : state.text
        return (
          <Tooltip key={c.id} label={`${channelLabel(c.id)}${text}${c.detail ? `：${c.detail}` : ''}`} side="bottom">
            <span className={css.channel} data-tone={text === '还没绑定' ? 'wait' : state.tone} tabIndex={0}><i />{channelLabel(c.id)}{state.tone !== 'ok' && <em>{text}</em>}</span>
          </Tooltip>
        )
      })}
    </div>
  )
}
