import { IconPanelLeftOutlineRegular, IconSettingsOutlineRegular, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives'
import css from './sidebar.module.css'

/** 收起成窄条时这里是展开按钮的图标；展开时不要图标。 */
export const Mark = () => <IconPanelLeftOutlineRegular className={css.mark} size={18} />
export const Brand = () => <span className={css.brand}>Personal Agent</span>

/** 左下角的设置，打开 DSH 自己的设置。 */
export function SettingsButton({ wide, settingsOpen, settingsShortcut, openSettings }: {
  wide: boolean; settingsOpen: boolean; settingsShortcut?: { keys: readonly string[]; aria?: string }; openSettings: () => void
}) {
  return (
    <Tooltip label="设置" disabled={wide || settingsOpen} shortcutKeys={settingsShortcut?.keys} delayMs={300}>
      <button type="button" className={css.item} data-wide={wide || undefined} data-rail={!wide || undefined} aria-label="设置" aria-haspopup="dialog" aria-expanded={settingsOpen}
        aria-keyshortcuts={settingsShortcut?.aria} onClick={() => { openSettings() }}>
        <span className={css.glyph} aria-hidden="true"><IconSettingsOutlineRegular size={wide ? 16 : 18} /></span>
        {wide && <span className={css.label}>设置</span>}
      </button>
    </Tooltip>
  )
}
