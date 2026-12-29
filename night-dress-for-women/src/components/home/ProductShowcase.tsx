import { useState } from 'react'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tabs } from '@/components/ui/Tabs'
import { getCollection } from '@/lib/catalog'
import { SampleNote } from './SampleNote'

const tabs = [
  { id: 'best-sellers', label: 'Best Sellers' },
  { id: 'new-arrivals', label: 'New Arrivals' },
] as const

export function ProductShowcase() {
  const [active, setActive] = useState<(typeof tabs)[number]['id']>('best-sellers')

  return (
    <section aria-labelledby="showcase-title" className="section">
      <Tabs label="Product collections" tabs={[...tabs]} active={active} onChange={setActive}>
        {({ list, panelProps }) => (
          <>
            <div className="shell">
              <SectionHeading id="showcase-title" title="Find Your Next Favorite." />
              <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
                {list}
                <SampleNote />
              </div>
            </div>
            <div {...panelProps} className="mt-10">
              <ul className="shelf mx-auto flex max-w-360 gap-4 px-[clamp(1.25rem,5vw,5rem)] sm:gap-6 lg:grid lg:grid-cols-4 lg:gap-8">
                {getCollection(active).map((product) => (
                  <li key={product.id} className="flex w-[68vw] max-w-72 shrink-0 lg:w-auto lg:max-w-none">
                    <ProductCard product={product} sizes="(min-width: 1024px) 300px, 68vw" className="w-full" />
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </Tabs>
    </section>
  )
}
