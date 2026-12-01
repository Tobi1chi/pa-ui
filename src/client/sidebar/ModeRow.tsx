/** 左侧栏顶部的「PA / 编程」。编程模式下它下面就是 DSH 原来的新建会话行。 */
import type { ReactNode } from 'react'
import { SegmentedControl, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives'
import type { Mode, PaController, PaState } from '../mode.ts'
import css from './sidebar.module.css'

const OPTIONS: { value: Mode; label: string }[] = [{ value: 'pa', label: 'PA' }, { value: 'coding', label: '编程' }]

export function ModeRow({ wide, children, controller, usePa }: {
  wide: boolean
  children?: ReactNode
  controller: PaController
  usePa: <T>(select: (state: PaState) => T) => T
}) {
  const mode = usePa(s => s.mode)
  const next: Mode = mode === 'pa' ? 'coding' : 'pa'
  return (
    <div className={css.top} data-wide={wide || undefined}>
      {wide
        ? <SegmentedControl id="pa-mode" label="界面" className={css.mode} value={mode} options={OPTIONS} onChange={(v) => { controller.setMode(v) }} />
        : (
          <Tooltip label={next === 'pa' ? '切到 PA' : '切到编程'} delayMs={300}>
            <button type="button" className={css.railMode} aria-label={next === 'pa' ? '切到 PA' : '切到编程'} onClick={() => { controller.setMode(next) }}>
              {mode === 'pa' ? 'PA' : '编程'}
            </button>
          </Tooltip>
        )}
      {mode === 'coding' && <div className={css.below}>{children}</div>}
    </div>
  )
}
