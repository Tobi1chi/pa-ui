/** PA 模式的主栏：自己的页头，正文与输入框都是 DSH 的。 */
import { useMemo, type ReactNode } from 'react'
import { Button, IconChevronLeftOutlineRegular, StateDot, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives'
import type { PaController, PaState } from '../mode.ts'
import { greeting } from '../today/timeline.ts'
import ui from '../ui/ui.module.css'
import css from './chat.module.css'

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any

interface MainProps {
  sessionId: string | undefined
  controller: PaController
  usePa: <T>(select: (state: PaState) => T) => T
  useSession: (select: (s: Any) => Any) => Any
  useConversation: (select: (s: Any) => Any) => Any
  useSessions: (select: (s: Any) => Any) => Any
  useSessionStatus: (select: (s: Any) => Any) => Any
  renderFactorySlot: (name: string, props: object, options: object) => ReactNode
}

export function Main(props: MainProps) {
  const { sessionId, controller, usePa, useSession, useConversation, useSessions, useSessionStatus, renderFactorySlot } = props
  const mainId = usePa(s => s.mainId)
  const phase = usePa(s => s.phase)
  const error = usePa(s => s.error)
  const isMain = sessionId !== undefined && sessionId === mainId
  const child = useSessions(s => isMain || sessionId === undefined || mainId === undefined
    ? undefined : (s.projectionsBySession[mainId]?.values?.subagentCatalog as Any[] | undefined)?.find(c => c.id === sessionId))
  const orphan = useSessions(s => sessionId !== undefined && !isMain && s.byId[sessionId]?.parentId === undefined)
  const childTitle = useSessions(s => sessionId === undefined ? undefined : s.byId[sessionId]?.displayTitle)
  const running = useSessions(s => sessionId !== undefined && s.byId[sessionId]?.running === true)
  const asking = useSessionStatus(s => sessionId !== undefined && s.get(sessionId)?.pendingInteraction != null)
  const blank = useSessions(s => sessionId !== undefined && s.byId[sessionId]?.blank === true)
  const openState = useSession((s: Any) => s?.openState)
  const order = useConversation((s: Any) => s?.views?.get?.('chat')?.order?.length) as number | undefined
  const slots = useMemo(() => ({ views: ChatBody, widthControls: NoWidthControls }), [])

  if (phase === 'error') return (
    <div className={css.main}>
      <Header title="对话" />
      <div className={css.center} role="alert">
        <p>对话没能打开：{error}</p>
        <Button variant="outline" onClick={() => { controller.retry() }}>再试一次</Button>
      </div>
    </div>
  )
  // 编程会话在切换的那一下还没换走，不画出来。
  if (sessionId === undefined || (child === undefined && orphan)) return <div className={css.main}><Header title="对话" /></div>
  const settling = openState === 'loading' && !blank && !(order !== undefined && order > 0)
  return (
    <div className={css.main} data-phase={settling ? 'settling' : 'active'} data-readonly={(!isMain && !asking) || undefined}>
      {isMain ? <Header title="对话" /> : (
        <Header
          title={child?.label ?? childTitle ?? '子任务'}
          before={
            <Tooltip label="回到对话" side="bottom">
              <button type="button" className={ui.icon} aria-label="回到对话" onClick={() => { controller.openChat() }}><IconChevronLeftOutlineRegular /></button>
            </Tooltip>
          }
        >
          <StateDot state={running ? 'ongoing' : 'done'} />
          <span className={css.sub}>{running ? '进行中' : '已结束'}</span>
          <span className={css.spacer} />
          {running && <Button variant="outline" className={css.stop} onClick={() => { controller.stopTask(sessionId as never).catch(() => { /* 已经停了 */ }) }}>停下</Button>}
        </Header>
      )}
      {renderFactorySlot('conversation.content', { variant: 'main', phase: settling ? 'settling' : 'active', hero: false }, { slots })}
    </div>
  )
}

function Header({ title, before, children }: { title: string; before?: ReactNode; children?: ReactNode }) {
  return <header className={css.header}>{before}<h1 className={css.title}>{title}</h1>{children}</header>
}

function ChatBody({ sessionId, useSessions, useSession, renderSlot }: {
  sessionId: string; useSessions: MainProps['useSessions']; useSession: MainProps['useSession']; renderSlot: (name: string, props: object) => ReactNode
}) {
  const blank = useSessions(s => s.byId[sessionId]?.blank === true && s.byId[sessionId]?.parentId === undefined) as boolean
  const pending = useSession((s: Any) => (s?.pendingSubmissions?.length ?? 0) > 0 || s?.running === true) as boolean
  return blank && !pending ? <Welcome /> : renderSlot('conversation.session', { view: 'chat' })
}

const NoWidthControls = (): null => null

function Welcome() {
  return (
    <div className={css.blank}>
      <h2>{greeting(Date.now(), Intl.DateTimeFormat().resolvedOptions().timeZone)}</h2>
      <p>有什么要我办的，直接说。</p>
    </div>
  )
}
