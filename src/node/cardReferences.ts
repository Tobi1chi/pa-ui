import { agendaRef, cardRefs, mailRef } from '../shared/cardRefs.ts'
import { dateOf, isDate } from '../shared/time.ts'
import type { Card, CardMail, MailSummary, PaAgenda } from '../shared/types.ts'

export interface MailSource {
  read(query: { id: string; maxChars: number; offset?: number }): { messages: CardMail[] }
  search?(query: { limit: number; folder: 'inbox' }): MailSummary[]
}

export function resolveCardRefs(card: Card, agenda: PaAgenda | undefined, timeZone: string): Card {
  const refs = cardRefs(card)
  if (!refs.length) return card
  return { ...card, refs: refs.map(ref => {
    const eventId = agendaRef.exec(ref.ref)?.[1]
    if (!eventId || ref.date) return ref
    if (isDate(eventId) && Number.isFinite(Date.parse(eventId))) return { ...ref, date: eventId }
    if (!/^e\d+(?:@\d{4}-\d{2}-\d{2})?$/.test(eventId)) return ref
    const event = agenda?.readEvent?.(eventId)
    if (!event) return ref
    return {
      ...ref, title: ref.title ?? event.title,
      date: isDate(event.start) ? event.start : dateOf(Date.parse(event.start), timeZone),
    }
  }) }
}

export function readCardMail(mail: MailSource, card: Card | undefined, ref: string, offset = 0, messageId?: string): CardMail[] | undefined {
  if (!card || !mailRef.test(ref) || !cardRefs(card).some(item => item.ref === ref)) return
  const messages = mail.read({ id: ref, maxChars: 16_000 }).messages
  if (messageId && !messages.some(message => message.id === messageId)) return
  const page = offset ? mail.read({ id: messageId ?? ref, maxChars: 16_000, offset }).messages : messages
  return page.map(
    ({ id, subject, from, date, text, webUrl, nextOffset }) => ({ id, subject, from, date, text, webUrl, nextOffset }),
  )
}
