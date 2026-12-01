// 只用于测试：假的 im_send、paAgenda、paAgentmsg、paImGateway，加一个本机控制口。
import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'
import { stat } from 'node:fs/promises'
import { basename } from 'node:path'
import { defineTool } from '@deepseek-ai/dsh-tools'
import { createUserMessage } from '@deepseek-ai/dsh-llm'
import { installModelSelection } from '@deepseek-ai/dsh-agent'

export const name = 'pa-ui-fake-services'
export const inject = ['tools', 'agents', 'sessions', 'agentDefaultModel']

const MAIN = 'pa-main'
const off = new Set((process.env.FAKE_OFF ?? '').split(',').filter(Boolean))
const p2 = n => String(n).padStart(2, '0')
const day = (d = 0) => { const t = new Date(Date.now() + d * 864e5); return `${t.getFullYear()}-${p2(t.getMonth() + 1)}-${p2(t.getDate())}` }
const at = (d, hm) => `${day(d)}T${hm}:00+08:00`
const soon = min => new Date(Date.now() + min * 60e3).toISOString()

function fakeAgenda(empty) {
  const listeners = new Set()
  const emit = () => { for (const l of listeners) l() }
  let events = empty ? [] : [
    { id: 'e1', title: '晨会', start: at(0, '09:30'), end: at(0, '10:00'), location: '会议室 302', source: 'calendar' },
    { id: 'e2', title: '和林工过硬件清单', start: soon(-20), end: soon(25), location: '线上', notes: '带上 BOM v3', source: 'calendar' },
    { id: 'e3', title: '取快递', start: soon(70), source: 'pa' },
    { id: 'e4', title: '团队羽毛球', start: at(0, '20:00'), end: at(0, '22:00'), location: '奥体 5 号场', source: 'calendar' },
    { id: 'e5', title: '季度 OKR 截止', start: day(0), end: day(1), allDay: true, source: 'calendar' },
    { id: 'e6', title: '产品周会', start: at(1, '09:30'), end: at(1, '11:00'), source: 'calendar' },
    { id: 'e7', title: '读完《系统之美》', start: at(-1, '21:00'), end: at(-1, '22:00'), source: 'pa' },
  ]
  let todos = empty ? [] : [
    { id: 't1', title: '回复猎头邮件', due: day(-1), done: false, createdAt: soon(-3000), source: 'pa' },
    { id: 't2', title: '买周末的电影票', due: day(0), done: false, createdAt: soon(-300), source: 'web', notes: '两张，靠后排' },
    { id: 't3', title: '整理报销单', done: false, createdAt: soon(-200), source: 'feishu' },
    { id: 't4', title: '给绿萝浇水', due: day(0), done: true, createdAt: soon(-900), doneAt: soon(-60), source: 'web' },
    { id: 't5', title: '续签域名', due: day(5), done: false, createdAt: soon(-100), source: 'pa' },
  ]
  const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null))
  return {
    timeZone: 'Asia/Shanghai',
    events: ({ from, to }) => events.filter(e => {
      const s = e.allDay ? `${e.start}T00:00:00+08:00` : e.start
      const n = e.allDay ? `${e.end ?? e.start}T23:59:59+08:00` : e.end ?? e.start
      return Date.parse(s) < Date.parse(to) && Date.parse(n) >= Date.parse(from)
    }),
    addEvent(e) { const x = { ...e, id: randomUUID(), source: 'web' }; events.push(x); emit(); return x },
    updateEvent(id, p) { events = events.map(e => e.id === id ? clean({ ...e, ...p }) : e); emit(); return events.find(e => e.id === id) },
    removeEvent(id) { events = events.filter(e => e.id !== id); emit() },
    todos: (o = {}) => todos.filter(t => o.includeDone || !t.done),
    addTodo(t) { const x = { ...t, id: randomUUID(), done: false, createdAt: new Date().toISOString(), source: 'web' }; todos.push(x); emit(); return x },
    updateTodo(id, p) {
      todos = todos.map(t => t.id === id ? clean({ ...t, ...p, ...(p.done === undefined ? {} : { doneAt: p.done ? new Date().toISOString() : undefined }) }) : t)
      emit(); return todos.find(t => t.id === id)
    },
    removeTodo(id) { todos = todos.filter(t => t.id !== id); emit() },
    onChange(cb) { listeners.add(cb); return () => listeners.delete(cb) },
  }
}

export function apply(ctx) {
  const empty = off.has('data')
  const agenda = fakeAgenda(empty)
  if (!off.has('agenda')) ctx.provide('paAgenda', agenda)
  if (!off.has('cards')) ctx.provide('paAgentmsg', {
    openCards: () => empty ? [] : [
      { id: 'c1', goal: '订周五去杭州的机票', status: 'waiting-user', owner: '助理', next: '等你选航班', waiting: '用户', deadline: at(1, '18:00'), updatedAt: soon(-12) },
      { id: 'c2', goal: '整理上周会议纪要', status: 'working', owner: '浏览器', next: '抓取飞书文档', waiting: '', deadline: '', updatedAt: soon(-2) },
    ],
    reminders: () => empty ? [] : [
      { id: 'r1', at: soon(45), note: '提醒你出门取快递' },
      { id: 'r2', at: at(1, '08:30'), note: '产品周会前看一眼数据' },
    ],
  })
  if (!off.has('gateway')) ctx.provide('paImGateway', {
    status: () => [
      { id: 'feishu', state: 'connected', since: Date.now() - 36e5, bound: true, pending: 0, uncertain: 0 },
      { id: 'telegram', state: 'needs-login', since: Date.now() - 36e5, bound: false, pending: 0, uncertain: 0 },
    ],
  })

  if (!off.has('im')) ctx.tools.register(defineTool({
    name: 'im_send',
    description: '要让用户看到，就用这个工具。你的正文用户看不到。',
    parameters: {
      text: { type: 'string', required: true }, options: { type: 'array', items: { type: 'string' } },
      files: { type: 'array', items: { type: 'string' } }, topic: { type: 'string' }, to: { type: 'string' },
    },
    output: { schema: { type: 'string' }, render: (_a, text) => [{ type: 'text', text }] },
    async execute(args) {
      await new Promise(r => setTimeout(r, 300))
      if (args.to && args.to !== 'feishu') throw new Error('失败：没有这个通道')
      for (const f of args.files ?? []) if (!(await stat(f).catch(() => null)) && basename(f) === 'missing') throw new Error('失败：文件不存在')
      return args.to ? `已送达（${args.to}）` : '已显示在网页'
    },
  }), { when: ({ agent }) => agent.session.id === MAIN })

  ctx.on('agent/pre-step', async (payload, next) => {
    const decision = await next()
    if (off.has('recall') || decision.kind !== 'enter' || payload.agent.session.id !== MAIN) return decision
    if (!decision.messages.some(m => m.source?.kind === 'user')) return decision
    const recall = createUserMessage({ content: [{ type: 'text', text: '<pa-memory-recall>\n- 用户周五通常坐下午的航班\n- 用户不吃香菜\n</pa-memory-recall>' }], source: { kind: 'plugin:pa-memory', form: 'recall' } })
    return { ...decision, messages: [...decision.messages, recall] }
  }, { prepend: true })

  const ensure = async () => {
    const live = ctx.agents.get(MAIN)
    if (live) return live
    const agentOptions = ctx.agentDefaultModel.currentSelection()
    const setup = c => installModelSelection(c)
    try { return (await ctx.agents.resume({ resumeSessionId: MAIN, agentOptions, setup })).agent }
    catch { return (await ctx.agents.create({ sessionId: MAIN, meta: { cwd: process.cwd() }, agentOptions, setup })).agent }
  }
  const control = createServer(async (req, res) => {
    let body = ''
    for await (const c of req) body += c
    const j = body ? JSON.parse(body) : {}
    try {
      if (req.url === '/inbox') (await ensure()).steer(createUserMessage({ content: [{ type: 'text', text: `【助理收件箱】以下是收件内容，请与用户原话分开看。\n\n- 来自 mail：${j.text ?? '小王：周报已交'}\n\n- 来自 browser：机票页已打开` }], source: { kind: 'pa-agentmsg', batch: true, messageIds: ['m1', 'm2'] } }))
      else if (req.url === '/channel') (await ensure()).steer(createUserMessage({ content: [{ type: 'text', text: j.text }], source: { kind: 'user', paMessage: { id: randomUUID(), channel: j.channel ?? 'feishu', conversation: 'c1' } } }))
      else if (req.url === '/todo') agenda.addTodo({ title: j.text })
      else { res.statusCode = 404; res.end(); return }
      res.end('ok\n')
    } catch (e) { res.statusCode = 500; res.end(String(e?.stack ?? e)) }
  })
  const port = Number(process.env.FAKE_CONTROL_PORT ?? 0)
  if (port) { control.listen(port, '127.0.0.1'); ctx.effect(() => () => control.close()) }
}
