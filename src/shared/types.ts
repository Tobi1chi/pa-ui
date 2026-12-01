/** node 半边与网页半边共用的数据形状。 */

export interface AgendaEvent {
  id: string
  title: string
  /** ISO 带时区；allDay 为 YYYY-MM-DD */
  start: string
  end?: string
  allDay?: boolean
  location?: string
  notes?: string
  source: string
  /** 重复的日程；id 形如 e12@2026-12-03 */
  repeat?: { every: string; until?: string }
}

export interface Todo {
  id: string
  title: string
  notes?: string
  /** YYYY-MM-DD 或 ISO */
  due?: string
  done: boolean
  createdAt: string
  doneAt?: string
  source: string
}

export interface PaAgenda {
  timeZone: string
  events(range: { from: string; to: string }): AgendaEvent[]
  addEvent(e: Omit<AgendaEvent, 'id' | 'source' | 'repeat'>): AgendaEvent
  updateEvent(id: string, p: Partial<AgendaEvent>): AgendaEvent
  removeEvent(id: string, options?: { occurrence?: string | boolean }): unknown
  todos(o?: { includeDone?: boolean }): Todo[]
  addTodo(t: { title: string; notes?: string; due?: string }): Todo
  updateTodo(id: string, p: Partial<Todo>): Todo
  removeTodo(id: string): unknown
  onChange(cb: () => void): () => void
}

export interface Card {
  id: string
  goal: string
  status: string
  owner?: string
  next?: string
  waiting?: string
  deadline?: string | null
  updatedAt?: string
}

export interface Reminder { id: string; at: string; note: string }

export interface ChannelStatus { id: string; state: string; detail?: string; bound?: boolean }

export interface Bootstrap { sessionId: string; cwd: string; timeZone: string }

export interface DaySnapshot {
  date: string
  timeZone: string
  now: number
  /** null：没装日程服务 */
  events: AgendaEvent[] | null
  todos: Todo[] | null
  /** null：总线没有读接口，页面隐藏这块 */
  cards: Card[] | null
  reminders: Reminder[] | null
  channels: ChannelStatus[] | null
}

/** 页面可以发起的修改；字段为 null 表示清掉。 */
export type Action =
  | { op: 'todo.add'; title: string; notes?: string; due?: string }
  | { op: 'todo.update'; id: string; patch: Partial<Record<'title' | 'notes' | 'due', string | null>> & { done?: boolean } }
  | { op: 'todo.remove'; id: string }
  | { op: 'event.add'; event: Omit<AgendaEvent, 'id' | 'source' | 'repeat'> }
  | { op: 'event.update'; id: string; patch: Partial<Record<'title' | 'start' | 'end' | 'location' | 'notes', string | null>> & { allDay?: boolean } }
  | { op: 'event.remove'; id: string; once?: boolean }
