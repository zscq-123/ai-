import type { KeyboardEvent } from 'react'

export function handleTabKeyDown<T extends string>(event: KeyboardEvent<HTMLButtonElement>, items: { id: T }[], value: T, onChange: (value: T) => void) {
  const current = items.findIndex(item => item.id === value)
  const index = current < 0 ? 0 : current
  const next = event.key === 'Home' ? 0
    : event.key === 'End' ? items.length - 1
      : event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % items.length
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index - 1 + items.length) % items.length
          : -1
  if (next < 0 || !items.length) return
  event.preventDefault()
  onChange(items[next].id)
  event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
}
