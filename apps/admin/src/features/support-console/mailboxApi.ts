export type QQMailboxTestResult = {
  connected: boolean
  server: string
  messages: number
  unread: number
  last_uid: number
}

export type QQSyncedMessage = {
  uid: number
  message_id: string
  sender_name: string
  sender_email: string
  subject: string
  text: string
  received_at: string
}

export type QQMailboxSyncResult = {
  last_uid: number
  messages: QQSyncedMessage[]
}

export type LocalMailboxConversation = {
  id: string
  name: string
  initials: string
  store_id: string
  subject: string
  preview: string
  time: string
  unread: boolean
  status?: 'open' | 'resolved'
  urgent: boolean
  color: string
  text: string
  mailbox_id?: string | null
  mailbox_uid?: number | null
  sender_email?: string | null
  message_id?: string | null
  messages?: { role: 'customer' | 'agent'; text: string; time: string }[]
}

export type LocalMailboxAccount = {
  id: string
  email: string
  provider: string
  store_id: string
  enabled: boolean
  connection: 'imap-verified'
  messages: number
  unread: number
  last_uid: number
}

export type HostedMailbox = {
  id: string
  email: string
  store_id: string
  enabled: boolean
  last_uid: number
  last_sync_at: string | null
  last_error: string | null
}

export type StorefrontConversation = {
  id: string
  name: string
  initials: string
  store_id: string
  subject: string
  preview: string
  time: string
  unread: boolean
  urgent: boolean
  status: 'open' | 'resolved'
  color: string
  messages: { role: 'customer' | 'agent'; text: string; time: string }[]
  handoff_status: 'none' | 'pending' | 'claimed' | 'resolved'
  assigned_to: string | null
  human_replies: { sequence: number; text: string; time: string; agent_name: string }[]
}

export type ConsoleSnapshot = {
  conversations: LocalMailboxConversation[]
  accounts: LocalMailboxAccount[]
  storefront_conversations: StorefrontConversation[]
  hosted_mailboxes: HostedMailbox[]
}

export type ConsoleConversationState = { id: string; unread: boolean; status: 'open' | 'resolved' }

const aiServiceUrl = (import.meta.env.VITE_AI_SERVICE_URL || '/api/ai').replace(/\/$/, '')

export async function getConsoleSnapshot(): Promise<ConsoleSnapshot> {
  let response: Response
  try {
    response = await fetch(`${aiServiceUrl}/v1/mailboxes/console/snapshot`)
  } catch {
    throw new Error('无法连接客服服务，当前显示的是上次同步的数据。')
  }
  if (response.status === 429) throw new Error('数据刷新受到限流，系统将稍后重试。')
  if (response.status === 401 || response.status === 403) throw new Error('客服工作台认证已失效，请重新登录。')
  if (!response.ok) throw new Error('无法刷新客服数据，当前显示的是上次同步的数据。')
  return response.json() as Promise<ConsoleSnapshot>
}

export async function updateConsoleConversationState(
  conversationId: string,
  state: { unread?: boolean; status?: 'open' | 'resolved' },
): Promise<ConsoleConversationState> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/console/conversations/${encodeURIComponent(conversationId)}/state`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(state),
  })
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { detail?: string } | null
    throw new Error(payload?.detail || '会话状态保存失败，请稍后重试。')
  }
  return response.json() as Promise<ConsoleConversationState>
}

export async function testQQMailbox(
  email: string,
  authorizationCode: string,
): Promise<QQMailboxTestResult> {
  let response: Response
  try {
    response = await fetch(`${aiServiceUrl}/v1/mailboxes/qq/test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, authorization_code: authorizationCode }),
    })
  } catch {
    throw new Error('无法连接邮箱服务，请稍后重试。')
  }

  const payload = await response.json().catch(() => null) as { detail?: string } | QQMailboxTestResult | null
  if (!response.ok) {
    throw new Error(payload && 'detail' in payload && payload.detail ? payload.detail : 'QQ 邮箱连接验证失败，请稍后重试。')
  }
  return payload as QQMailboxTestResult
}

/**
 * 拉取 QQ 邮箱里的新邮件。scanLatest > 0 时忽略 afterUid，直接补导收件箱最新的
 * scanLatest 封（用于接入已有邮箱），否则从 afterUid 往后做增量同步。
 */
export async function syncQQMailbox(
  email: string,
  authorizationCode: string,
  afterUid: number,
  mailboxId: string,
  storeId: string,
  scanLatest = 0,
  beforeUid?: number,
): Promise<QQMailboxSyncResult> {
  let response: Response
  try {
    response = await fetch(`${aiServiceUrl}/v1/mailboxes/qq/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, authorization_code: authorizationCode, after_uid: afterUid, limit: 10, scan_latest: scanLatest, before_uid: beforeUid, mailbox_id: mailboxId, store_id: storeId }),
    })
  } catch {
    throw new Error('无法连接邮箱服务，新邮件同步暂时中断。')
  }
  const payload = await response.json().catch(() => null) as { detail?: string } | QQMailboxSyncResult | null
  if (!response.ok) {
    throw new Error(payload && 'detail' in payload && payload.detail ? payload.detail : 'QQ 邮箱同步失败，请稍后重试。')
  }
  return payload as QQMailboxSyncResult
}

export async function sendQQMailboxReply(
  email: string,
  authorizationCode: string,
  uid: number,
  text: string,
  mailboxId?: string,
): Promise<{ sent: boolean; recipient: string; subject: string; conversation?: LocalMailboxConversation; recorded?: boolean }> {
  let response: Response
  try {
    response = await fetch(`${aiServiceUrl}/v1/mailboxes/qq/reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, authorization_code: authorizationCode, uid, text, mailbox_id: mailboxId }),
    })
  } catch {
    throw new Error('无法连接邮箱发送服务，请稍后重试。')
  }
  const payload = await response.json().catch(() => null) as { detail?: string; sent?: boolean; recipient?: string; subject?: string } | null
  if (!response.ok) {
    throw new Error(payload?.detail || 'QQ 邮箱回复发送失败，请稍后重试。')
  }
  return payload as { sent: boolean; recipient: string; subject: string; conversation?: LocalMailboxConversation; recorded?: boolean }
}

// 后端一次最多接收 50 条邮件会话 / 20 个邮箱账户；超过上限会直接 422，
// 所以这里必须分批，否则邮箱一多，共享同步就会静默失效。
const CONVERSATION_BATCH_SIZE = 50
const ACCOUNT_BATCH_SIZE = 20

function batches<T>(items: T[], size: number): T[][] {
  const result: T[][] = []
  for (let index = 0; index < items.length; index += size) {
    result.push(items.slice(index, index + size))
  }
  return result
}

export async function getHostedMailboxes(): Promise<HostedMailbox[]> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/hosted`)
  if (!response.ok) throw new Error('无法读取托管同步状态。')
  return response.json() as Promise<HostedMailbox[]>
}

/**
 * 开启托管同步：服务器验证授权码后加密保存，并每 60 秒自己收一次新邮件，
 * 关闭浏览器也继续运行。授权码不会回传到前端。
 */
export async function enableHostedMailbox(
  mailboxId: string,
  email: string,
  storeId: string,
  authorizationCode: string,
  lastUid: number,
): Promise<HostedMailbox> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/hosted/${encodeURIComponent(mailboxId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, authorization_code: authorizationCode, store_id: storeId, last_uid: lastUid }),
  })
  const payload = await response.json().catch(() => null) as { detail?: string } | HostedMailbox | null
  if (!response.ok) {
    throw new Error(payload && 'detail' in payload && payload.detail ? payload.detail : '开启托管同步失败，请稍后重试。')
  }
  return payload as HostedMailbox
}

export async function disableHostedMailbox(mailboxId: string): Promise<void> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/hosted/${encodeURIComponent(mailboxId)}`, { method: 'DELETE' })
  if (!response.ok) throw new Error('停止托管同步失败，请稍后重试。')
}

export async function publishLocalMailboxConversations(
  messages: LocalMailboxConversation[],
): Promise<void> {
  for (const batch of batches(messages, CONVERSATION_BATCH_SIZE)) {
    const response = await fetch(`${aiServiceUrl}/v1/mailboxes/local/conversations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: batch }),
    })
    if (!response.ok) throw new Error('无法保存邮件会话。')
  }
}

export async function getLocalMailboxConversations(): Promise<LocalMailboxConversation[]> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/local/conversations`)
  if (!response.ok) throw new Error('无法读取邮件会话。')
  return response.json() as Promise<LocalMailboxConversation[]>
}

export async function publishLocalMailboxAccounts(accounts: LocalMailboxAccount[]): Promise<void> {
  for (const batch of batches(accounts, ACCOUNT_BATCH_SIZE)) {
    const response = await fetch(`${aiServiceUrl}/v1/mailboxes/local/accounts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accounts: batch }),
    })
    if (!response.ok) throw new Error('无法保存邮箱状态。')
  }
}

export async function getLocalMailboxAccounts(): Promise<LocalMailboxAccount[]> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/local/accounts`)
  if (!response.ok) throw new Error('无法读取邮箱状态。')
  return response.json() as Promise<LocalMailboxAccount[]>
}

export async function getStorefrontConversations(): Promise<StorefrontConversation[]> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/storefront/conversations`)
  if (!response.ok) throw new Error('无法读取商城在线会话。')
  return response.json() as Promise<StorefrontConversation[]>
}

export async function updateStorefrontHandoff(
  conversationId: string,
  status: 'pending' | 'claimed' | 'resolved',
  assignedTo?: string,
): Promise<StorefrontConversation> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/storefront/conversations/${encodeURIComponent(conversationId)}/handoff`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, assigned_to: assignedTo }),
  })
  if (!response.ok) throw new Error('人工接管状态保存失败，请稍后重试。')
  return response.json() as Promise<StorefrontConversation>
}

export async function sendStorefrontConversationReply(
  conversationId: string,
  text: string,
  agentName = 'NOVA 客服',
): Promise<StorefrontConversation> {
  const response = await fetch(`${aiServiceUrl}/v1/mailboxes/storefront/conversations/${encodeURIComponent(conversationId)}/replies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, agent_name: agentName }),
  })
  if (!response.ok) throw new Error('人工回复发送失败，请稍后重试。')
  return response.json() as Promise<StorefrontConversation>
}
