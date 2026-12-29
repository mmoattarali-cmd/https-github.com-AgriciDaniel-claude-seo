import type { ReactNode } from 'react'
import type { ColorFamily } from '@/data/types'
import type { FilterOptions, Filters } from '@/lib/shop-filters'

const swatches: Record<ColorFamily, string> = {
  White: '#F8F7F5',
  Pink: '#E3BDB5',
  Brown: '#B08A63',
  Green: '#8A9382',
  Blue: '#93A6B5',
  Purple: '#7F7C99',
  Grey: '#A39C9A',
  Black: '#2A2728',
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

export function FilterFields({
  options,
  filters,
  onChange,
}: {
  options: FilterOptions
  filters: Filters
  onChange: (filters: Filters) => void
}) {
  return (
    <div className="space-y-8">
      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {options.sizes.map((size) => (
            <label
              key={size}
              className="grid h-11 min-w-12 place-items-center rounded-[3px] border border-rose px-3 text-[0.9375rem] transition-colors hover:border-rosewood has-checked:border-rosewood has-checked:bg-rosewood has-checked:text-ivory has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-rosewood"
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={filters.sizes.includes(size)}
                onChange={() => onChange({ ...filters, sizes: toggle(filters.sizes, size) })}
              />
              {size}
            </label>
          ))}
        </div>
      </Group>

      <Group title="Colour">
        <div className="grid grid-cols-2 gap-x-4">
          {options.families.map((family) => (
            <Check
              key={family}
              checked={filters.families.includes(family)}
              onChange={() => onChange({ ...filters, families: toggle(filters.families, family) })}
            >
              <span className="size-4 shrink-0 rounded-full border border-espresso/20" style={{ backgroundColor: swatches[family] }} />
              {family}
            </Check>
          ))}
        </div>
      </Group>

      <Group title="Price">
        {options.prices.map((band) => (
          <Check
            key={band.id}
            checked={filters.prices.includes(band.id)}
            onChange={() => onChange({ ...filters, prices: toggle(filters.prices, band.id) })}
          >
            {band.label}
          </Check>
        ))}
      </Group>
    </div>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="relative">
      <legend className="mb-2 font-medium">{title}</legend>
      {children}
    </fieldset>
  )
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: ReactNode }) {
  return (
    <label className="flex min-h-11 items-center gap-2.5 text-[0.9375rem] transition-colors hover:text-rosewood lg:min-h-9">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4.5 shrink-0 accent-rosewood" />
      {children}
    </label>
  )
}
