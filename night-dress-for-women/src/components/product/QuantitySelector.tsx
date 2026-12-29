import { Icon } from '@/components/ui/Icon'
import { MAX_PER_LINE } from '@/store/cart-reducer'

export function QuantitySelector({
  value,
  onChange,
  label,
  max = MAX_PER_LINE,
}: {
  value: number
  onChange: (value: number) => void
  /** What is being counted, for screen readers. */
  label: string
  max?: number
}) {
  const button = 'grid size-11 place-items-center transition-colors hover:bg-blush disabled:opacity-35'
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-[3px] border border-rose">
      <button type="button" className={button} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Icon name="minus" size={16} />
      </button>
      <span aria-live="polite" className="min-w-7 text-center text-[0.9375rem] tabular-nums">
        {value}
      </span>
      <button type="button" className={button} aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  )
}
