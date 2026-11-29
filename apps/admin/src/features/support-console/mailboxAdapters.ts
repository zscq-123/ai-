import { normalizeStoreId } from './data'
import type { Mailbox, Message } from './data'
import type {
  LocalMailboxAccount,
  LocalMailboxConversation,
  QQSyncedMessage,
  StorefrontConversation,
} from './mailboxApi'
import { currentTime } from './supportConsoleUtils'

export function mailboxMessage(item: QQSyncedMessage, storeId: string, mailboxId: string): Message {
  const received = item.received_at ? new Date(item.received_at) : new Date()
  const validDate = !Number.isNaN(received.getTime())
  const time = validDate
    ? received.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Shanghai',
      })
    : currentTime()
  const body = item.text.trim() || '（邮件正文为空）'
  const name = item.sender_name || item.sender_email || 'QQ 邮箱客户'
  const initials = [...name].slice(0, 2).join('').toUpperCase()
  return {
    id: `qq-${mailboxId}-${item.uid}`,
    name,
    initials,
    storeId,
    channel: 'email',
    subject: item.subject || '（无主题）',
    preview: body.slice(0, 120),
    time,
    unread: true,
    urgent: false,
    status: 'open',
    color: 'blue',
    mailboxId,
    mailboxUid: item.uid,
    senderEmail: item.sender_email,
    sourceMessageId: item.message_id,
    messages: [{ role: 'customer', text: body, time }],
  }
}

export function sharedMailboxMessage(item: LocalMailboxConversation): Message {
  return { id: item.id, name: item.name, initials: item.initials, storeId: normalizeStoreId(item.store_id), channel: 'email', subject: item.subject, preview: item.preview, time: item.time, unread: item.unread, urgent: item.urgent, status: item.status || 'open', color: item.color, mailboxId: item.mailbox_id || undefined, mailboxUid: item.mailbox_uid || undefined, senderEmail: item.sender_email || undefined, sourceMessageId: item.message_id || undefined, messages: item.messages?.length ? item.messages : [{ role: 'customer', text: item.text || '（邮件正文为空）', time: item.time }] }
}

export function sharedStorefrontConversation(item: StorefrontConversation): Message {
  return { id: item.id, name: item.name, initials: item.initials, storeId: normalizeStoreId(item.store_id), channel: 'chat', subject: item.subject, preview: item.preview, time: item.time, unread: item.unread, urgent: item.urgent, status: item.status, color: item.color, handoffStatus: item.handoff_status, assignedTo: item.assigned_to || undefined, messages: item.messages }
}

export function localMailboxConversation(message: Message): LocalMailboxConversation {
  return { id: message.id, name: message.name, initials: message.initials, store_id: message.storeId, subject: message.subject, preview: message.preview, time: message.time, unread: message.unread, status: message.status, urgent: message.urgent, color: message.color, text: message.messages.find(item => item.role === 'customer')?.text ?? message.preview, mailbox_id: message.mailboxId, mailbox_uid: message.mailboxUid, sender_email: message.senderEmail, message_id: message.sourceMessageId, messages: message.messages }
}

export function localMailboxAccount(mailbox: Mailbox): LocalMailboxAccount {
  return { id: mailbox.id, email: mailbox.email, provider: mailbox.provider, store_id: mailbox.storeId, enabled: mailbox.enabled, connection: 'imap-verified', messages: mailbox.messages ?? 0, unread: mailbox.unread ?? 0, last_uid: mailbox.lastUid ?? 0 }
}

export function sharedMailboxAccount(account: LocalMailboxAccount): Mailbox {
  return { id: account.id, email: account.email, provider: account.provider, storeId: normalizeStoreId(account.store_id), enabled: account.enabled, connection: account.connection, messages: account.messages, unread: account.unread, lastUid: account.last_uid }
}
