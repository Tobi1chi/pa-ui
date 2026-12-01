import type { Action, Bootstrap, DaySnapshot } from '../shared/types.ts'

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try { response = await fetch(path, { credentials: 'same-origin', ...init }) }
  catch { throw new Error('连不上 DSH') }
  if (response.ok) return await response.json() as T
  if (response.status === 401) throw new Error('登录过期了，请用启动时打印的地址重新打开')
  const body = await response.json().catch(() => null) as { error?: string } | null
  throw new Error(body?.error ?? `请求失败（${response.status}）`)
}

export const bootstrap = (): Promise<Bootstrap> => call('/pa-ui/bootstrap')
export const readDay = (date: string | undefined): Promise<DaySnapshot> => call(`/pa-ui/day${date ? `?date=${date}` : ''}`)
export const act = (action: Action): Promise<unknown> =>
  call('/pa-ui/action', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(action) })

/** 日程有变时回调；断线由浏览器自动重连，重连后也回调一次。 */
export function watchDay(onChange: () => void): () => void {
  const source = new EventSource('/pa-ui/events')
  let opened = false
  source.addEventListener('change', onChange)
  source.addEventListener('open', () => { if (opened) onChange(); opened = true })
  return () => { source.close() }
}
