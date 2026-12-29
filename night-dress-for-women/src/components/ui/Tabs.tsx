import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'

interface TabsProps<T extends string> {
  label: string
  tabs: { id: T; label: string }[]
  active: T
  onChange: (id: T) => void
  /** Lays out the tab list and the panel. */
  children: (parts: { list: ReactNode; panelProps: Record<string, string | number> }) => ReactNode
}

export function Tabs<T extends string>({ label, tabs, active, onChange, children }: TabsProps<T>) {
  const uid = useId()
  const refs = useRef<Map<T, HTMLButtonElement>>(new Map())

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const index = tabs.findIndex((t) => t.id === active)
    const next = tabs[(index + step + tabs.length) % tabs.length]!
    onChange(next.id)
    refs.current.get(next.id)?.focus()
  }

  const list = (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex gap-8">
      {tabs.map((tab) => {
        const selected = tab.id === active
        return (
          <button
            key={tab.id}
            ref={(el) => {
              if (el) refs.current.set(tab.id, el)
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`${uid}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`min-h-11 border-b-2 pt-1 text-lg transition-colors ${
              selected
                ? 'border-rosewood text-espresso'
                : 'border-transparent text-muted-deep hover:text-espresso'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )

  return children({
    list,
    panelProps: {
      role: 'tabpanel',
      id: `${uid}-panel`,
      'aria-labelledby': `${uid}-tab-${active}`,
    },
  })
}
