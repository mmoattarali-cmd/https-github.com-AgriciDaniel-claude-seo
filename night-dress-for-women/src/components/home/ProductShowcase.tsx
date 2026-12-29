import { useState } from 'react'
import { ProductShelf } from '@/components/product/ProductShelf'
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
              <ProductShelf products={getCollection(active)} />
            </div>
          </>
        )}
      </Tabs>
    </section>
  )
}
