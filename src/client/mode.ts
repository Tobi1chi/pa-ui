/** PA / 编程 两种模式的切换，以及 PA 模式下主会话的打开。 */
import type { Context } from '@deepseek-ai/cordis'
import type { SessionTarget } from '@deepseek-ai/dsh-api-session-controller/client'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type { SubagentAddress } from '@deepseek-ai/dsh-subagent/client'
import { bootstrap } from './api.ts'

export type Mode = 'pa' | 'coding'
export type View = 'chat' | 'today'
export const TODAY_PANEL = 'pa-today' as MainPanelId

export interface PaState {
  mode: Mode
  view: View
  /** 主会话；还不知道时是 undefined */
  mainId: SessionId | undefined
  phase: 'loading' | 'ready' | 'error'
  error: string | undefined
  /** 每点一次侧栏的「今天」加一，页面回到当天 */
  todayTick: number
}

const KEY = { mode: 'pa-ui.mode', view: 'pa-ui.view', coding: 'pa-ui.coding', main: 'pa-ui.main' }
const load = (key: string): string | null => { try { return localStorage.getItem(key) } catch { return null } }
// 模式只在当前标签页记着：新打开总是 PA，刷新不跳。
const loadMode = (): string | null => { try { return sessionStorage.getItem(KEY.mode) } catch { return null } }
const saveMode = (value: string): void => { try { sessionStorage.setItem(KEY.mode, value) } catch { /* 无痕模式下不记 */ } }
const save = (key: string, value: string): void => { try { localStorage.setItem(key, value) } catch { /* 无痕模式下不记 */ } }

/** ui-conversation 的会话发送口，没有公开类型 */
interface ConversationLike { cancel(): Promise<void>; sendSession(session: object, text: string, files: [], mode: 'queue' | 'steer'): Promise<{ kind: 'success' | 'error' }> }

type CodingTarget = SessionId | SubagentAddress

export class PaController {
  readonly state = createSnapshotStore<PaState>({
    mode: loadMode() === 'coding' ? 'coding' : 'pa',
    view: load(KEY.view) === 'today' ? 'today' : 'chat',
    mainId: (load(KEY.main) ?? undefined) as SessionId | undefined,
    phase: 'loading',
    error: undefined,
    todayTick: 0,
  })
  /** 已经落到 PA 的会话上；在那之前别的会话被打开算启动恢复，之后算用户自己去的 */
  private settled = false
  private attempt = 0
  private uninstall: (() => void) | undefined
  private coding: CodingTarget | undefined

  private readonly ctx: Context
  private readonly install: () => () => void

  constructor(ctx: Context, install: () => () => void) {
    this.ctx = ctx
    this.install = install
    try { this.coding = JSON.parse(load(KEY.coding) ?? 'null') ?? undefined } catch { /* 记坏了就当没有 */ }
  }

  start(): () => void {
    const stop = this.ctx.sessions.list.subscribe(() => { this.reconcile() })
    if (this.state.getSnapshot().mode === 'pa') this.enter()
    return () => { stop(); this.attempt++; this.uninstall?.(); this.uninstall = undefined; delete document.documentElement.dataset.paUi }
  }

  setMode(mode: Mode): void {
    if (this.state.getSnapshot().mode === mode) return
    if (mode === 'coding') this.leave(true)
    else {
      this.remember()
      this.patch({ mode })
      this.enter()
    }
  }

  openChat(): void {
    this.setView('chat')
    const { mainId, phase } = this.state.getSnapshot()
    if (phase !== 'ready' || mainId === undefined) { void this.openHome(); return }
    if (this.current() === mainId) this.ctx.layout.selectPanel(null)
    else this.ctx.uiWorkspace.openSession(mainId)
  }

  openToday(): void {
    this.setView('today')
    this.patch({ todayTick: this.state.getSnapshot().todayTick + 1 })
    this.ctx.layout.selectPanel(TODAY_PANEL)
  }

  openTask(address: SubagentAddress): void {
    this.setView('chat')
    this.ctx.uiWorkspace.openSession(address)
  }

  async stopTask(id: SessionId): Promise<void> {
    await (this.ctx.sessions.scope(id)?.get('conversation') as ConversationLike | undefined)?.cancel()
  }

  /** 子任务的名字；不认识就没有。 */
  taskLabel(id: string): string | undefined {
    const { mainId } = this.state.getSnapshot()
    const catalog = mainId === undefined ? undefined
      : this.ctx.sessions.list.getSnapshot().projectionsBySession[mainId]?.values?.subagentCatalog as readonly { id: string; label: string }[] | undefined
    return catalog?.find(t => t.id === id)?.label
  }

  retry(): void { void this.openHome() }

  /** 把一句话作为用户消息发给主会话；PA 正跑着就插话，同一轮就能看到。 */
  async say(text: string): Promise<void> {
    const { mainId } = this.state.getSnapshot()
    const session = mainId === undefined ? undefined : this.ctx.sessions.binding(mainId)?.session
    const conversation = mainId === undefined ? undefined : this.ctx.sessions.scope(mainId)?.get('conversation') as ConversationLike | undefined
    if (session === undefined || conversation === undefined) throw new Error('对话还没打开')
    const outcome = await conversation.sendSession(session, text, [], session.getSnapshot().running ? 'steer' : 'queue')
    if (outcome.kind !== 'success') throw new Error('请再试一次')
  }

  /** 主栏里正开着的会话。 */
  current(): SessionId | undefined {
    const { byId } = this.ctx.sessions.list.getSnapshot()
    return Object.values(byId).find(row => (row.retainedBy.mainView ?? 0) > 0)?.id
  }

  private patch(next: Partial<PaState>): void { this.state.set({ ...this.state.getSnapshot(), ...next }) }

  private setView(view: View): void {
    save(KEY.view, view)
    this.patch({ view })
  }

  private enter(): void {
    saveMode('pa')
    document.documentElement.dataset.paUi = 'pa'
    this.uninstall ??= this.install()
    this.settled = false
    if (this.state.getSnapshot().view === 'today') this.ctx.layout.selectPanel(TODAY_PANEL)
    void this.openHome()
  }

  private leave(restore: boolean): void {
    saveMode('coding')
    this.attempt++
    this.settled = false
    this.patch({ mode: 'coding' })
    // 用户自己打开了别的会话时 DSH 会把面板换好，这里再换会打断正在新建的会话。
    if (restore) { this.ctx.layout.selectPanel(null); this.restoreCoding() }
    this.uninstall?.()
    this.uninstall = undefined
    document.documentElement.dataset.paUi = 'coding'
  }

  private restoreCoding(): void {
    const target = this.coding
    const id = typeof target === 'string' ? target : target?.childSessionId
    if (target !== undefined && id !== undefined && this.ctx.sessions.list.getSnapshot().byId[id] !== undefined) {
      this.ctx.uiWorkspace.openSession(target)
    } else this.ctx.uiWorkspace.startSession()
  }

  private async openHome(): Promise<void> {
    const attempt = ++this.attempt
    if (this.state.getSnapshot().phase !== 'ready') this.patch({ phase: 'loading', error: undefined })
    try {
      const [home] = await Promise.all([bootstrap(), this.listReady()])
      if (attempt !== this.attempt) return
      const id = home.sessionId as SessionId
      save(KEY.main, id)
      if (this.ctx.sessions.list.getSnapshot().byId[id] === undefined) {
        await this.ctx.sessions.create({ sessionId: id, cwd: home.cwd })
        if (attempt !== this.attempt) return
      }
      this.patch({ mainId: id })
      this.remember()
      // openSession 会把主栏切回对话；停在「今天」时再切回去。
      const today = this.ctx.layout.panelInfo.getSnapshot().activePanelId === TODAY_PANEL
      const target: SessionTarget = id
      this.ctx.uiWorkspace.openSession(target)
      if (today) this.ctx.layout.selectPanel(TODAY_PANEL)
      this.settled = true
      this.patch({ phase: 'ready', error: undefined })
    } catch (error) {
      if (attempt !== this.attempt) return
      this.patch({ phase: 'error', error: error instanceof Error ? error.message : String(error) })
    }
  }

  private listReady(): Promise<void> {
    const { list } = this.ctx.sessions
    if (list.getSnapshot().phase === 'ready') return Promise.resolve()
    return new Promise((resolve) => {
      const stop = list.subscribe(() => {
        if (list.getSnapshot().phase !== 'ready') return
        stop()
        resolve()
      })
    })
  }

  /** 记住编程模式里正开着的会话，切回去时还在。 */
  private remember(): void {
    const id = this.current()
    if (id === undefined || this.owns(id)) return
    this.coding = this.ctx.sessions.subagentAddress(id) ?? id
    save(KEY.coding, JSON.stringify(this.coding))
  }

  /** 主会话自己，或它派出去的子任务。 */
  private owns(id: SessionId): boolean {
    const { mainId } = this.state.getSnapshot()
    const { byId } = this.ctx.sessions.list.getSnapshot()
    const seen = new Set<SessionId>()
    for (let at: SessionId | undefined = id; at !== undefined && !seen.has(at);) {
      if (at === mainId) return true
      seen.add(at)
      at = this.ctx.sessions.subagentAddress(at)?.parentSessionId ?? byId[at]?.parentId
    }
    return false
  }

  private reconcile(): void {
    const { mode } = this.state.getSnapshot()
    if (mode !== 'pa') return
    const id = this.current()
    if (id === undefined || this.owns(id)) return
    // 落定之前是 DSH 在恢复上次的编程会话；落定之后是用户自己打开了别的会话（快捷键、链接），带他去编程模式看。
    if (!this.settled) this.remember()
    else this.leave(false)
  }
}
