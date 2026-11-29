export const createId = () => crypto.randomUUID()

export const currentTime = () =>
  new Date().toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Shanghai',
  })

export function storeMatchesScope(storeId: string, scope: string) {
  return scope === 'all' || storeId === scope
}
