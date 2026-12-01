/** node 半边：给页面读写「今天」数据的三个路由，全部走 DSH 自己的登录校验。 */
import { mkdir } from 'node:fs/promises'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import type {} from '@deepseek-ai/dsh-host-webserver'
import { dateOf, isDate } from '../shared/time.ts'
import type { Action, Bootstrap } from '../shared/types.ts'
import { applyAction, readDay, type Services } from './day.ts'

export const name = 'pa-ui'
export const inject = ['webServer', 'connection']

export interface Config {
  /** 主 agent 的会话 id */
  mainSessionId?: string
  /** PA 数据目录；主会话的工作目录是它下面的 workspace */
  dataDir?: string
  /** 没有日程服务时页面用的时区 */
  timeZone?: string
}
export const Config: z<Config> = z.object({
  mainSessionId: z.string().default('pa-main'),
  dataDir: z.string(),
  timeZone: z.string(),
})

const MAX_BODY = 64 * 1024

function json(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}

async function body(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req as AsyncIterable<Buffer>) {
    size += chunk.byteLength
    if (size > MAX_BODY) throw new Error('内容太长')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export function apply(ctx: Context, config: Config): void {
  const dataDir = config.dataDir ?? process.env.PA_DATA_DIR ?? join(process.env.DSH_HOME ?? join(homedir(), '.dsh'), 'pa')
  const cwd = resolve(dataDir, 'workspace')
  const services: Services = {
    agenda: () => ctx.get('paAgenda') as never,
    bus: () => ctx.get('paAgentmsg') as never,
    gateway: () => ctx.get('paImGateway') as never,
  }
  const timeZone = () => services.agenda()?.timeZone ?? config.timeZone ?? process.env.TZ ?? Intl.DateTimeFormat().resolvedOptions().timeZone

  /** 沿用 DSH 的 Host/Origin 检查和登录校验。 */
  const rejected = (req: IncomingMessage, res: ServerResponse): boolean => {
    const connection = Reflect.get(ctx, 'connection') as { requestRejection(r: IncomingMessage): 401 | 403 | undefined }
    const status = connection.requestRejection(req)
    if (status === undefined) return false
    res.statusCode = status
    res.end()
    return true
  }
  const route = (path: string, method: 'GET' | 'POST', handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>) => {
    ctx.effect(() => ctx.webServer.register({
      kind: 'exact', path,
      handler: async (req, res) => {
        if (rejected(req, res)) return
        if (req.method !== method) { res.statusCode = 405; res.setHeader('allow', method); res.end(); return }
        try { await handler(req, res) }
        catch (error) {
          ctx.get('logger')?.('pa-ui').warn(error)
          if (!res.headersSent) json(res, 400, { error: error instanceof Error ? error.message : String(error) })
        }
      },
    }), `pa-ui: ${path}`)
  }

  route('/pa-ui/bootstrap', 'GET', async (_req, res) => {
    await mkdir(cwd, { recursive: true })
    json(res, 200, { sessionId: config.mainSessionId ?? 'pa-main', cwd, timeZone: timeZone() } satisfies Bootstrap)
  })

  route('/pa-ui/day', 'GET', (req, res) => {
    const date = new URL(req.url ?? '/', 'http://x').searchParams.get('date') ?? ''
    const zone = timeZone()
    json(res, 200, readDay(services, isDate(date) ? date : dateOf(Date.now(), zone), zone))
  })

  route('/pa-ui/action', 'POST', async (req, res) => {
    if (!req.headers['content-type']?.startsWith('application/json')) { json(res, 415, { error: '需要 application/json' }); return }
    const agenda = services.agenda()
    if (!agenda) { json(res, 503, { error: '日程服务还没装好' }); return }
    json(res, 200, { ok: true, result: applyAction(agenda, await body(req) as Action) ?? null })
    notify()
  })

  // 页面的变化通知：日程有变就推一下，页面收到后重新读。
  const streams = new Set<ServerResponse>()
  let pending: NodeJS.Timeout | undefined
  const notify = () => {
    pending ??= setTimeout(() => {
      pending = undefined
      for (const res of streams) res.write('event: change\ndata: {}\n\n')
    }, 30)
  }
  route('/pa-ui/events', 'GET', (req, res) => {
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', 'x-accel-buffering': 'no' })
    res.write('retry: 3000\n\n')
    streams.add(res)
    const beat = setInterval(() => res.write(': beat\n\n'), 25_000)
    req.on('close', () => { clearInterval(beat); streams.delete(res) })
  })

  const watched = new Map<string, { service: unknown; off: (() => void) | undefined }>()
  const watch = (key: 'paAgenda' | 'paAgentmsg') => {
    const service = key === 'paAgenda' ? services.agenda() : services.bus()
    if (watched.get(key)?.service === service) return
    watched.get(key)?.off?.()
    watched.set(key, { service, off: service?.onChange?.(notify) })
    notify()
  }
  ctx.on('internal/service', (key: string) => { if (key === 'paAgenda' || key === 'paAgentmsg') watch(key) })
  watch('paAgenda')
  watch('paAgentmsg')
  ctx.effect(() => () => {
    for (const { off } of watched.values()) off?.()
    clearTimeout(pending)
    for (const res of streams) res.end()
    streams.clear()
  }, 'pa-ui: streams')
}
