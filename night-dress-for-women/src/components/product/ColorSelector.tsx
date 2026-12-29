import { useId } from 'react'
import type { ProductColor } from '@/data/types'

export function ColorSelector({
  colors,
  value,
  onChange,
  productName,
  size = 'md',
}: {
  colors: ProductColor[]
  value: string
  onChange: (id: string) => void
  productName: string
  size?: 'sm' | 'md'
}) {
  const name = useId()
  return (
    <fieldset className="flex flex-wrap gap-1">
      <legend className="sr-only">Colour of {productName}</legend>
      {colors.map((c) => (
        <label
          key={c.id}
          title={c.name}
          className={`grid place-items-center rounded-full border border-transparent transition-colors has-checked:border-rosewood has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-rosewood ${
            size === 'sm' ? 'size-7' : 'size-10'
          }`}
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={c.id === value}
            onChange={() => onChange(c.id)}
          />
          <span className="sr-only">{c.name}</span>
          <span
            className={`rounded-full border border-espresso/20 ${size === 'sm' ? 'size-4.5' : 'size-7'}`}
            style={{ backgroundColor: c.hex }}
          />
        </label>
      ))}
    </fieldset>
  )
}
