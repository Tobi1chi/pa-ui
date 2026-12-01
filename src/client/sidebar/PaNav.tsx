/** PA 模式的左侧列表：对话、今天、进行中的子任务。 */
import { useMemo, useState, type ReactNode } from 'react'
import {
  IconChevronDownOutlineRegular, StateDot, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { PaController, PaState } from '../mode.ts'
import { TODAY_PANEL } from '../mode.ts'
import { CalendarIcon, ChatIcon } from '../ui/icons.tsx'
import css from './sidebar.module.css'

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any
interface Task { id: string; label: string; mode: string; createdAt: number }

const EMPTY: readonly Task[] = []
/** 做完的最多列这么多，其余不占地方。 */
const DONE_SHOWN = 5

export function PaNav({ wide, controller, usePa, useSessions, useSessionStatus, usePanelInfo }: {
  wide: boolean
  controller: PaController
  usePa: <T>(select: (state: PaState) => T) => T
  useSessions: <T>(select: (s: Any) => T) => T
  useSessionStatus: <T>(select: (s: Any) => T) => T
  usePanelInfo: <T>(select: (s: { activePanelId: string | null }) => T) => T
}) {
  const mainId = usePa(s => s.mainId)
  const onToday = usePanelInfo(s => s.activePanelId === TODAY_PANEL)
  const current = useSessions(s => (Object.values(s.byId) as Any[]).find(r => (r.retainedBy.mainView ?? 0) > 0)?.id as string | undefined)
  const catalog = useSessions(s => mainId === undefined ? EMPTY : (s.projectionsBySession[mainId]?.values?.subagentCatalog as readonly Task[] | undefined) ?? EMPTY)
  const runningIds = useSessionStatus(s => catalog.filter(t => s.get(t.id)?.running === true).map(t => t.id).join('\n'))
  const mainState = useSessionStatus((s) => {
    const status = mainId === undefined ? undefined : s.get(mainId)
    return status?.pendingInteraction !== undefined && status.pendingInteraction !== null ? 'ask' : status?.running === true ? 'running' : 'idle'
  })
  const [showDone, setShowDone] = useState(false)
  const { active, done } = useMemo(() => {
    const on = new Set(runningIds.split('\n'))
    const tasks = [...catalog].reverse()
    return { active: tasks.filter(t => on.has(t.id)), done: tasks.filter(t => !on.has(t.id)).slice(0, DONE_SHOWN) }
  }, [catalog, runningIds])

  const task = (t: Task, running: boolean) => (
    <Item key={t.id} wide label={t.label} current={!onToday && current === t.id}
      icon={<StateDot state={running ? 'ongoing' : 'done'} />} small
      onClick={() => { controller.openTask({ parentSessionId: mainId, childSessionId: t.id, mode: t.mode } as Any) }} />
  )
  return (
    <div className={css.nav} data-wide={wide || undefined} role="navigation" aria-label="Personal Agent">
      <Item wide={wide} label="对话" current={!onToday && current === mainId} icon={<ChatIcon size={wide ? 16 : 18} />}
        badge={mainState === 'ask' ? '等你' : undefined} running={mainState === 'running'} onClick={() => { controller.openChat() }} />
      <Item wide={wide} label="今天" current={onToday} icon={<CalendarIcon size={wide ? 16 : 18} />} onClick={() => { controller.openToday() }} />
      {wide && active.length > 0 && <>
        <div className={css.heading}>进行中</div>
        {active.map(t => task(t, true))}
      </>}
      {wide && done.length > 0 && <>
        <button type="button" className={css.heading} aria-expanded={showDone} onClick={() => { setShowDone(v => !v) }}>
          最近做完<IconChevronDownOutlineRegular className={css.chevron} data-open={showDone || undefined} />
        </button>
        {showDone && done.map(t => task(t, false))}
      </>}
    </div>
  )
}

function Item({ wide, label, icon, current, badge, running = false, small = false, onClick }: {
  wide: boolean; label: string; icon: ReactNode; current: boolean; badge?: string | undefined; running?: boolean; small?: boolean; onClick: () => void
}) {
  return (
    <Tooltip label={label} delayMs={500} disabled={wide}>
      <button type="button" className={css.item} data-small={small || undefined} aria-label={wide ? undefined : label} aria-current={current ? 'page' : undefined} onClick={onClick}>
        <span className={css.glyph} aria-hidden="true">{icon}</span>
        {wide && <span className={css.label} title={label}>{label}</span>}
        {wide && badge !== undefined && <span className={css.badge}>{badge}</span>}
        {wide && badge === undefined && running && <StateDot state="ongoing" />}
      </button>
    </Tooltip>
  )
}
