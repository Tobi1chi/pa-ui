/** 网页半边：默认进 Personal Agent 界面，一键切回原来的编程界面。 */
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-chat/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-session/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-workspace/client'
import type {} from '@deepseek-ai/dsh-subagent/client'
import { installChat } from './chat/install.ts'
import { Nothing } from './chat/nodes.tsx'
import { PaController, TODAY_PANEL } from './mode.ts'
import { preferSteer } from './steer.ts'
import { Brand, Mark, SettingsButton } from './sidebar/Brand.tsx'
import { ModeRow } from './sidebar/ModeRow.tsx'
import { PaNav } from './sidebar/PaNav.tsx'
import { TodayPage } from './today/TodayPage.tsx'
import './pa.css'

export const name = 'pa-ui'
export const inject = ['slots', 'sessions', 'layout', 'uiSession', 'uiWorkspace', 'uiConversation', 'locale']

export function apply(ctx: Context): void {
  const install = (): (() => void) => {
    const disposers = [
      preferSteer(ctx),
      ...installChat(ctx, controller),
      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main', key: TODAY_PANEL, inject: () => ({ hooks: { pa: controller.state }, controller }),
      } as never, TodayPage as never)),
      ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register({
        name: 'sidebar.workspaces', priority: -100, inject: () => ({ hooks: { pa: controller.state }, controller, sessions: ctx.sessions }),
      } as never, PaNav as never)),
      ctx.slots.inject('settings.launcher' as never, () => ctx.slots.register({ name: 'settings.launcher', priority: -100 } as never, SettingsButton as never)),
      ctx.slots.inject('conversation.input.plan', () => ctx.slots.register({ name: 'conversation.input.plan', priority: -100 }, Nothing)),
      ctx.slots.inject('conversation.input.permission', () => ctx.slots.register({ name: 'conversation.input.permission', priority: -100 }, Nothing)),
      ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({ name: 'sidebar.brand.mark', priority: -100 }, Mark)),
      ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
        name: 'sidebar.brand.name', priority: -100, inject: () => ({ controller }),
      } as never, Brand as never)),
    ]
    return () => { for (const dispose of disposers.reverse()) dispose() }
  }
  const controller: PaController = new PaController(ctx, install)
  ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
    name: 'sidebar.session.action', id: 'pa-ui.mode', order: -100,
    inject: () => ({ hooks: { pa: controller.state }, controller }),
  } as never, ModeRow as never))
  ctx.effect(() => controller.start(), 'pa-ui: mode')
}
