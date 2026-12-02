import assert from 'node:assert/strict'
import test from 'node:test'
import { activityHeat, heatLevel } from '../src/client/board/activity.ts'
import { readCardMail } from '../src/node/cardReferences.ts'
import { proxyOrigin } from '../src/node/browser.ts'
import { viewOnlyRfb } from '../src/node/rfb.ts'

test('热图以周一为首格，区分未来日期并统计连续活跃', () => {
  const { cells, total, streak, peak } = activityHeat('2026-12-03', {
    '2026-12-01': 3, '2026-12-02': 7, '2026-12-03': 2, '2026-12-04': 10,
  })
  assert.equal(cells.length, 182)
  assert.deepEqual(cells.slice(-7).map(cell => cell.count), [0, 3, 7, 2, undefined, undefined, undefined])
  assert.equal(cells[0]?.date, '2026-06-08')
  assert.deepEqual([total, streak, peak], [12, 3, { date: '2026-12-02', count: 7 }])
  assert.deepEqual([0, 1, 3, 5, 7].map(heatLevel), [0, 1, 2, 3, 4])
})

test('事件邮件仅允许读取关联邮件及关联 thread 内的邮件', () => {
  const reference = 'thread:22'
  const card = { id: 'T-1', goal: '确认报名', status: '等你', refs: [reference] }
  const mail = { id: 'mail:305', subject: '回执', date: '2026-12-03', from: { address: 'sender@example.test' }, text: '下半页' }
  const calls: string[] = []
  const source = { read: ({ id }: { id: string }) => { calls.push(id); return { messages: [mail] } } }
  assert.equal(readCardMail(source, card, 'mail:999'), undefined)
  assert.equal(readCardMail(source, card, reference, 16_000, 'mail:999'), undefined)
  assert.deepEqual(calls, [reference])
  assert.equal(readCardMail(source, card, reference, 16_000, 'mail:305')?.[0]?.text, '下半页')
  assert.deepEqual(calls, [reference, reference, 'mail:305'])
})

test('noVNC 只读通道允许 RFB 读取请求并拦截键盘、指针和独占连接', () => {
  const forwarded: Buffer[] = []
  const view = viewOnlyRfb(buffer => { forwarded.push(Buffer.from(buffer)) })
  const version = Buffer.from('RFB 003.008\n')
  assert.equal(view(version.subarray(0, 7)), true)
  assert.deepEqual(forwarded, [])
  const update = Buffer.alloc(10)
  update[0] = 3
  assert.equal(view(Buffer.concat([version.subarray(7), Buffer.from([1, 1]), update])), true)
  assert.deepEqual(forwarded, [version, Buffer.from([1]), Buffer.from([1]), update])
  // noVNC 1.6 sends extended clipboard caps right after connecting: drop it, keep the viewer
  const caps = Buffer.from('06000000fffffff81f00000100000000', 'hex')
  assert.equal(view(caps.subarray(0, 5)), true)
  assert.equal(view(Buffer.concat([caps.subarray(5), update])), true)
  assert.deepEqual(forwarded, [version, Buffer.from([1]), Buffer.from([1]), update, update])
  assert.equal(view(Buffer.from([4, 1, 0, 0, 0, 0, 0, 65])), false)
  const exclusive = viewOnlyRfb(() => {})
  assert.equal(exclusive(Buffer.concat([version, Buffer.from([1, 0])])), false)
  const pointer = viewOnlyRfb(() => {})
  assert.equal(pointer(Buffer.concat([version, Buffer.from([1, 1, 5, 1, 0, 0, 0, 0])])), false)
  assert.equal(proxyOrigin('http://127.0.0.1:6087/vnc.html?resize=scale').href, 'http://127.0.0.1:6087/')
  assert.throws(() => proxyOrigin('file:///vnc.html'))
})
