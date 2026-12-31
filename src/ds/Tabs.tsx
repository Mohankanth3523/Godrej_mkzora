import { useRef, type KeyboardEvent } from 'react'

export type TabItem = { label: string; detail?: string }

/** Pair with an element that has id `${id}-panel` and role="tabpanel". */
export function Tabs({ id, label, items, index, onChange }: {
  id: string
  label: string
  items: TabItem[]
  index: number
  onChange: (index: number) => void
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent) => {
    const to = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: items.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    const next = (to + items.length) % items.length
    onChange(next)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="grid border-b border-line sm:auto-cols-fr sm:grid-flow-col">
      {items.map((item, i) => (
        <button
          key={`${item.label}${item.detail ?? ''}`}
          ref={(el) => { refs.current[i] = el }}
          type="button"
          role="tab"
          id={`${id}-tab-${i}`}
          aria-controls={`${id}-panel`}
          aria-selected={i === index}
          tabIndex={i === index ? 0 : -1}
          onClick={() => onChange(i)}
          className="-mb-px flex min-h-14 items-baseline gap-3 border-b border-line py-3 text-left text-fg-muted transition duration-200 hover:text-fg aria-selected:border-fg aria-selected:text-fg sm:flex-col sm:justify-end sm:gap-0 sm:py-4"
        >
          <span className="font-display text-heading">{item.label}</span>
          {item.detail && <span className="text-small">{item.detail}</span>}
        </button>
      ))}
    </div>
  )
}
