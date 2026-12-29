import { useId } from 'react'
import { LOW_STOCK } from '@/config/commerce'
import type { ProductSize } from '@/data/types'
import { SizeGuide } from './SizeGuide'

export function SizeSelector({
  sizes,
  value,
  onChange,
  invalid = false,
}: {
  sizes: ProductSize[]
  value: string | null
  onChange: (size: string) => void
  invalid?: boolean
}) {
  const name = useId()
  const chosen = sizes.find((s) => s.name === value)

  return (
    <div>
      <fieldset aria-describedby={`${name}-status`}>
        <legend className="float-left text-sm leading-6 font-medium">Size</legend>
        <div className="flex justify-end">
          <SizeGuide />
        </div>
        <div className="clear-both mt-2 flex flex-wrap gap-2">
          {sizes.map((s) => {
            const soldOut = s.stock === 0
            return (
              <label
                key={s.name}
                className={`grid h-11 min-w-12 place-items-center rounded-[3px] border px-3 text-[0.9375rem] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-rosewood ${
                  soldOut
                    ? 'cursor-not-allowed! border-rose/60 text-muted-deep line-through'
                    : `hover:border-rosewood has-checked:border-rosewood has-checked:bg-rosewood has-checked:text-ivory ${invalid ? 'border-error' : 'border-rose'}`
                }`}
              >
                <input
                  type="radio"
                  name={name}
                  className="sr-only"
                  checked={s.name === value}
                  disabled={soldOut}
                  onChange={() => onChange(s.name)}
                />
                {s.name}
                {soldOut && <span className="sr-only"> sold out</span>}
              </label>
            )
          })}
        </div>
      </fieldset>
      <p id={`${name}-status`} role="status" className={`mt-2 min-h-5 text-sm ${invalid ? 'text-error' : 'text-muted-deep'}`}>
        {invalid ? 'Choose a size first.' : chosen && stockText(chosen.stock)}
      </p>
    </div>
  )
}

/** Says nothing when stock is not counted, rather than guessing. */
function stockText(stock: number | null) {
  if (stock === null) return null
  if (stock === 0) return 'Sold out'
  return stock <= LOW_STOCK ? `Only ${stock} left` : 'In stock'
}
