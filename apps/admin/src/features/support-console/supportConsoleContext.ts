import { createContext, useContext } from 'react'
import type { Message, Page, State } from './data'
import type { HostedMailbox, LocalMailboxConversation } from './mailboxApi'

export type Modal =
  | { type: 'store' | 'mail' | 'settings' | 'help' }
  | { type: 'detail' | 'mail-sync'; id: string }

export type MailboxSession = {
  email: string
  storeId: string
  lastUid: number
  active: boolean
  lastSync?: string
  error?: string
}

type ConsoleContextValue = {
  data: State
  update: (fn: (state: State) => State) => void
  notify: (text: string) => void
  navigate: (page: Page) => void
  scope: string
  query: string
  open: (modal: Modal) => void
  messageId: string
  inspectStore: (id: string) => void
  openMessage: (id: string) => void
  markConversationRead: (id: string) => Promise<void>
  mailboxSessions: Record<string, MailboxSession>
  startMailboxSync: (
    mailboxId: string,
    email: string,
    storeId: string,
    authorizationCode: string,
    lastUid: number,
  ) => void
  stopMailboxSync: (mailboxId: string) => void
  syncMailboxNow: (mailboxId: string) => Promise<void>
  // 补导收件箱里最近的一批历史邮件（用于接入已有邮箱），返回新增条数与新水位。
  importMailboxBacklog: (
    mailboxId: string,
    email: string,
    storeId: string,
    authorizationCode: string,
  ) => Promise<{ added: number; lastUid: number }>
  // 继续补导更早的邮件（每页 BACKFILL_LIMIT 封），hasMore 表示还有更早的可以翻。
  importOlderMailboxMessages: (mailboxId: string) => Promise<{ added: number; hasMore: boolean }>
  // 服务端托管同步：授权码加密保存在服务器，由后台任务轮询，关浏览器也继续收信。
  hostedMailboxes: Record<string, HostedMailbox>
  disableHostedSync: (mailboxId: string) => Promise<void>
  sendMailboxReply: (message: Message, text: string) => Promise<{ sent: boolean; recipient: string; subject: string; conversation?: LocalMailboxConversation; recorded?: boolean }>
}

export const ConsoleContext = createContext<ConsoleContextValue>(null!)
export const useConsole = () => useContext(ConsoleContext)
