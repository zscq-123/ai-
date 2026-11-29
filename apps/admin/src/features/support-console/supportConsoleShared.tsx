import type { ReactNode } from 'react'
import { Button as FluentButton, Switch } from '@fluentui/react-components'
import { Icon } from './Icon'
import type { IconName } from './Icon'
import { handleTabKeyDown } from './tabKeyboard'

export function Button({
  children,
  icon,
  onClick,
  primary = false,
  className = '',
  disabled = false,
  type = 'button',
}: {
  children?: ReactNode
  icon?: IconName
  onClick?: () => void
  primary?: boolean
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit'
}) {
  return (
    <FluentButton
      type={type}
      appearance={primary ? 'primary' : 'secondary'}
      className={`nc-btn ${primary ? 'primary' : ''} ${className}`}
      icon={icon ? <Icon name={icon} size={16} /> : undefined}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </FluentButton>
  )
}

export function Badge({ children, tone = 'green' }: { children: ReactNode; tone?: string }) {
  return <span className={`nc-badge ${tone}`}><i />{children}</span>
}

export function Avatar({ text, color = 'green' }: { text: string; color?: string }) {
  return <span className={`nc-avatar ${color}`}>{text}</span>
}

export function Platform({ platform, color, small = false }: { platform: string; color: string; small?: boolean }) {
  const content = platform === 'Shopify'
    ? <span className="shopify-letter">S</span>
    : platform === 'Lazada'
      ? 'L'
      : platform === 'TikTok Shop'
        ? '♪'
        : <Icon name="store" size={small ? 17 : 23} />
  return <span className={`nc-platform ${color} ${small ? 'small' : ''}`}>{content}</span>
}

export function Toggle({ value, onChange, label }: { value: boolean; onChange: () => void; label: string }) {
  return <Switch className="nc-toggle" checked={value} aria-label={label} onChange={onChange} />
}

export function Empty({
  title = '暂无匹配内容',
  text = '没有符合条件的内容，试试调整筛选条件。',
}: {
  title?: string
  text?: string
}) {
  return <div className="nc-empty"><span><Icon name="inbox" size={28} /></span><h3>{title}</h3><p>{text}</p></div>
}

export function PageTitle({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return <div className="nc-page-title"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div><div className="nc-actions">{children}</div></div>
}

export function ModuleStats({ items }: { items: { label: string; value: string | number; hint: string; icon: IconName; tone?: string }[] }) {
  return <section className="nc-module-stats" aria-label="模块概览">{items.map(item => <div className={`nc-module-stat ${item.tone || ''}`} key={item.label}><span><Icon name={item.icon} size={18} /></span><div><small>{item.label}</small><strong>{item.value}</strong><p>{item.hint}</p></div></div>)}</section>
}

export function Tabs({
  items,
  value,
  onChange,
  className = '',
  label = '页面筛选',
}: {
  items: { id: string; label: string; count?: number }[]
  value: string
  onChange: (value: string) => void
  className?: string
  label?: string
}) {
  return <div className={`nc-stable-tabs ${className}`.trim()} role="tablist" aria-label={label}>{items.map(item => <button type="button" role="tab" aria-selected={value === item.id} tabIndex={value === item.id ? 0 : -1} className={value === item.id ? 'active' : ''} key={item.id} onClick={() => onChange(item.id)} onKeyDown={event => handleTabKeyDown(event, items, value, onChange)}><span className="nc-stable-tab-label">{item.label}</span>{item.count !== undefined && <span className="nc-stable-tab-count">{item.count}</span>}</button>)}</div>
}

