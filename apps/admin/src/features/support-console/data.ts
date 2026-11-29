export type Page = 'analytics' | 'overview' | 'inbox' | 'reviews' | 'stores' | 'mailboxes' | 'knowledge' | 'ai'
export type Store = { id: string; name: string; platform: string; region: string; domain: string; url: string; color: string; status: 'connected' | 'attention'; ai: boolean; synced: string }
export type Mailbox = { id: string; email: string; provider: string; storeId: string; enabled: boolean; connection?: 'demo' | 'imap-verified'; messages?: number; unread?: number; lastUid?: number }
export type Message = { id: string; name: string; initials: string; storeId: string; channel: 'chat' | 'email'; subject: string; preview: string; time: string; unread: boolean; urgent: boolean; status: 'open' | 'resolved'; color: string; mailboxId?: string; mailboxUid?: number; senderEmail?: string; sourceMessageId?: string; handoffStatus?: 'none' | 'pending' | 'claimed' | 'resolved'; assignedTo?: string; messages: { role: 'customer' | 'agent'; text: string; time: string }[] }
export type Review = { id: string; name: string; initials: string; storeId: string; rating: number; product: string; text: string; date: string; reply?: string; color: string }
export type State = { messageDrafts?: Record<string, string>; reviewDrafts?: Record<string, string>; stores: Store[]; mailboxes: Mailbox[]; messages: Message[]; reviews: Review[] }
export const chungYipStoreUrl = (import.meta.env.VITE_CHUNGYIP_STORE_URL || 'https://154.36.185.46:18083').replace(/\/$/, '')
export const chungYipStore: Store = {
  id: 'chungyip',
  name: 'CHUNG YIP 健康产品商城',
  platform: '独立站',
  region: '新加坡 · 中文 / 英语',
  domain: chungYipStoreUrl.replace(/^https?:\/\//, ''),
  url: chungYipStoreUrl,
  color: 'blue',
  status: 'connected',
  ai: true,
  synced: '刚刚',
}
const legacyStoreIds = new Set(['s1', 's2', 's3', 's4'])
export const normalizeStoreId = (storeId: string) => legacyStoreIds.has(storeId) ? chungYipStore.id : storeId
export const initialState: State = {
  stores: [
    chungYipStore,
    { id: 'nova-sg-shopify', name: 'NOVA Lifestyle 新加坡店', platform: 'Shopify', region: '新加坡 · 英语', domain: 'shopify.nova-demo.test', url: 'https://shopify.nova-demo.test', color: 'green', status: 'connected', ai: true, synced: '5 分钟前' },
    { id: 'nova-my-lazada', name: 'NOVA Care 马来西亚店', platform: 'Lazada', region: '马来西亚 · 英语 / 马来语', domain: 'lazada.nova-demo.test', url: 'https://lazada.nova-demo.test', color: 'purple', status: 'connected', ai: true, synced: '12 分钟前' },
    { id: 'nova-th-tiktok', name: 'NOVA Home 泰国店', platform: 'TikTok Shop', region: '泰国 · 英语 / 泰语', domain: 'tiktok.nova-demo.test', url: 'https://tiktok.nova-demo.test', color: 'dark', status: 'attention', ai: false, synced: '授权已过期' },
  ],
  mailboxes: [
    { id: 'demo-mailbox-sg', email: 'support@nova-demo.test', provider: '其他邮箱', storeId: 'nova-sg-shopify', enabled: true, connection: 'demo' },
    { id: 'demo-mailbox-my', email: 'care@nova-demo.test', provider: '其他邮箱', storeId: 'nova-my-lazada', enabled: true, connection: 'demo' },
  ],
  messages: [
    { id: 'demo-chat-1', name: '陈女士', initials: '陈', storeId: 'chungyip', channel: 'chat', subject: '订单配送进度', preview: '想确认订单 CY20261128031 什么时候送到？', time: '10:24', unread: true, urgent: true, status: 'open', color: 'green', messages: [{ role: 'customer', text: '你好，想确认订单 CY20261128031 什么时候送到？', time: '10:24' }] },
    { id: 'demo-mail-1', name: 'Amelia Tan', initials: 'AT', storeId: 'nova-sg-shopify', channel: 'email', mailboxId: 'demo-mailbox-sg', senderEmail: 'amelia@customer.test', subject: 'Product size question', preview: 'Could you help me choose the right size?', time: '09:48', unread: true, urgent: false, status: 'open', color: 'purple', messages: [{ role: 'customer', text: 'Could you help me choose the right size for a gift?', time: '09:48' }] },
    { id: 'demo-chat-2', name: '李先生', initials: '李', storeId: 'nova-my-lazada', channel: 'chat', subject: '退换货咨询', preview: '收到的商品包装有破损，可以换货吗？', time: '昨天 16:30', unread: false, urgent: false, status: 'resolved', color: 'blue', messages: [{ role: 'customer', text: '收到的商品包装有破损，可以换货吗？', time: '16:24' }, { role: 'agent', text: '可以，请在订单页提交换货申请，我们会尽快处理。', time: '16:30' }] },
    { id: 'demo-mail-2', name: 'Nicha P.', initials: 'NP', storeId: 'nova-my-lazada', channel: 'email', mailboxId: 'demo-mailbox-my', senderEmail: 'nicha@customer.test', subject: 'Order follow-up', preview: 'I would like an update on my order.', time: '昨天 11:05', unread: false, urgent: false, status: 'open', color: 'dark', messages: [{ role: 'customer', text: 'I would like an update on my order.', time: '11:05' }] },
  ],
  reviews: [
    { id: 'demo-review-1', name: '王女士', initials: '王', storeId: 'chungyip', rating: 5, product: '健康护理套装', text: '包装仔细，客服回复也很及时。', date: '今天 09:12', color: 'green' },
    { id: 'demo-review-2', name: 'Lim J.', initials: 'LJ', storeId: 'nova-sg-shopify', rating: 4, product: 'Daily Care Kit', text: 'Good quality and arrived on time.', date: '昨天 18:42', reply: '感谢您的反馈，期待再次为您服务。', color: 'purple' },
    { id: 'demo-review-3', name: 'Aisyah', initials: 'A', storeId: 'nova-my-lazada', rating: 2, product: 'Travel Essentials', text: '外包装破损，希望能尽快处理换货。', date: '昨天 13:26', color: 'orange' },
    { id: 'demo-review-4', name: '陈先生', initials: '陈', storeId: 'chungyip', rating: 5, product: '居家护理组合', text: '产品说明清楚，使用体验不错。', date: '11 月 27 日', color: 'blue' },
    { id: 'demo-review-5', name: 'Nicha P.', initials: 'NP', storeId: 'nova-th-tiktok', rating: 4, product: 'Home Organizer', text: 'Useful product, easy to set up.', date: '11 月 26 日', reply: 'Thank you for sharing your experience!', color: 'dark' },
  ],
}
export const pageNames: Record<Page, string> = { analytics: '数据中心', overview: '客服工作台', inbox: '会话', reviews: '评价管理', stores: '店铺管理', mailboxes: '邮箱接入', knowledge: '知识库', ai: 'Agent 管理' }
export const storageKey = 'nova-support-prototype-v1'
export function readState(): State {
  try {
    const s = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (s && Array.isArray(s.stores) && Array.isArray(s.messages) && Array.isArray(s.reviews) && Array.isArray(s.mailboxes)) {
      const additionalStores = (s.stores as Store[])
        .filter(store => !legacyStoreIds.has(store.id) && store.id !== chungYipStore.id && !store.domain.endsWith('.example'))
        .map(store => ({ ...store, url: store.url || `https://${store.domain}` }))
      return {
        stores: [chungYipStore, ...additionalStores],
        mailboxes: (s.mailboxes as Mailbox[])
          .filter(mailbox => mailbox.connection === 'imap-verified' || mailbox.connection === 'demo')
          .map(mailbox => ({ ...mailbox, storeId: normalizeStoreId(mailbox.storeId) })),
        messages: (s.messages as Message[])
          .filter(message => message.id.startsWith('qq-') || message.id.startsWith('storefront-') || message.id.startsWith('demo-'))
          .map(message => ({ ...message, storeId: normalizeStoreId(message.storeId) })),
        reviews: (s.reviews as Review[]).filter(review => review.id.startsWith('demo-')),
        messageDrafts: {},
        reviewDrafts: {},
      }
    }
  } catch { /* A restricted browser can still use the in-memory prototype. */ }
  return structuredClone(initialState)
}
