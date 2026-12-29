import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { SampleNote } from '@/components/home/SampleNote'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductShelf } from '@/components/product/ProductShelf'
import { CategoryNav } from '@/components/shop/CategoryNav'
import { FilterFields } from '@/components/shop/FilterFields'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import type { Category } from '@/data/types'
import { getProducts, getProductsIn } from '@/lib/catalog'
import {
  applyFilters,
  countFilters,
  filtersToParams,
  getFilterOptions,
  parseFilters,
  sorts,
  type Filters,
  type SortId,
} from '@/lib/shop-filters'
import { useHydrated } from '@/lib/use-hydrated'

const cardSizes = '(min-width: 1440px) 300px, (min-width: 1024px) 24vw, 50vw'

/** Everything in the shop, with filters. */
export function ShopPage() {
  const products = getProducts()
  const options = getFilterOptions(products)
  const [params, setParams] = useSearchParams()
  const [sheetOpen, setSheetOpen] = useState(false)
  const filters = parseFilters(useHydrated() ? params : new URLSearchParams(), options)
  const results = applyFilters(products, filters)
  const active = countFilters(filters)

  const update = (next: Filters) => setParams(filtersToParams(next), { replace: true })
  const clear = () => update({ sizes: [], families: [], prices: [], sort: filters.sort })
  const total = `${results.length} ${results.length === 1 ? 'style' : 'styles'}`

  return (
    <>
      <ShopHeader title="Shop All Nightwear" intro="Night suits, satin sets, night dresses, robes and lounge wear, all in one place." />

      <div className="shell grid gap-x-12 pt-6 pb-24 lg:grid-cols-[14rem_1fr] lg:pt-10 xl:grid-cols-[15rem_1fr] xl:gap-x-16">
        <aside aria-label="Filters" className="max-lg:hidden">
          <FilterFields options={options} filters={filters} onChange={update} />
        </aside>

        <div>
          <div className="flex min-h-11 items-center justify-between gap-4">
            <Button variant="outline" className="min-h-11! px-5! py-2! lg:hidden" onClick={() => setSheetOpen(true)}>
              Filter{active > 0 && ` (${active})`}
            </Button>
            <p role="status" className="text-[0.9375rem] text-muted-deep max-lg:hidden">
              {total}
            </p>
            <label className="relative flex items-center gap-2 text-[0.9375rem]">
              <span className="text-muted-deep max-sm:sr-only">Sort by</span>
              <select
                value={filters.sort}
                onChange={(e) => update({ ...filters, sort: e.target.value as SortId })}
                className="h-11 cursor-pointer text-base rounded-[3px] border border-rose bg-ivory px-3 transition-colors hover:border-rosewood"
              >
                {sorts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {active > 0 && <ActiveFilters filters={filters} options={options} onChange={update} onClear={clear} />}
          <SampleNote className="mt-5" />

          <h2 className="sr-only">Products</h2>
          {results.length > 0 ? (
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
              {results.map(({ product, color }, i) => (
                <li key={`${product.id}-${color.id}`} className="flex">
                  <ProductCard product={product} initialColorId={color.id} sizes={cardSizes} priority={i < 2} className="w-full" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-20">
              <p className="font-display text-3xl">No styles match all of that.</p>
              <p className="mt-3 text-muted-deep">Remove a filter, or clear them to see everything.</p>
              <Button className="mt-8" onClick={clear}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)} side="right" label="Filters">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-rose px-6 py-4">
            <h2 className="font-display text-2xl">Filters</h2>
            <SheetClose onClose={() => setSheetOpen(false)} className="-mr-3" />
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <FilterFields options={options} filters={filters} onChange={update} />
          </div>
          <div className="flex gap-3 border-t border-rose px-6 py-4">
            <Button variant="outline" className="px-6!" disabled={active === 0} onClick={clear}>
              Clear
            </Button>
            <Button className="flex-1 px-4!" onClick={() => setSheetOpen(false)}>
              Show {total}
            </Button>
          </div>
        </div>
      </Sheet>
    </>
  )
}

/** One category. Short ranges get the category's photo to complete the first row. */
export function CategoryPage({ category }: { category: Category }) {
  const products = getProductsIn(category.slug)
  const spare = 4 - products.length
  const others = getProducts().filter((p) => !products.includes(p)).slice(0, 4)

  return (
    <>
      <ShopHeader title={category.name} intro={category.intro} />
      <div className="shell pt-8 lg:pt-12">
        <SampleNote />
        <h2 className="sr-only">Products</h2>
        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14">
          {spare > 0 && (
            <li
              className={`relative overflow-hidden bg-blush ${spare % 2 === 0 ? 'max-lg:col-span-2 max-lg:aspect-[4/3]' : ''} ${{ 1: '', 2: 'lg:col-span-2', 3: 'lg:col-span-3' }[spare] ?? ''}`}
            >
              <Photo
                name={category.image}
                alt=""
                priority
                focus={category.focus}
                sizes={spare > 1 ? '(min-width: 1024px) 50vw, 100vw' : cardSizes}
                className="absolute inset-0 size-full"
              />
            </li>
          )}
          {products.map((product, i) => (
            <li key={product.id} className="flex">
              <ProductCard product={product} sizes={cardSizes} priority={i < 2} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
      <section aria-labelledby="more-title" className="section">
        <div className="shell">
          <SectionHeading id="more-title" title="More to Explore." />
        </div>
        <div className="mt-10">
          <ProductShelf products={others} />
        </div>
      </section>
    </>
  )
}

function ShopHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <>
      <div className="shell pt-6 pb-8 lg:pt-8 lg:pb-12">
        <Breadcrumbs />
        <div className="mt-6 lg:mt-10 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <h1 className="font-display text-display">{title}</h1>
          <p className="text-lede mt-4 max-w-[42ch] text-muted-deep lg:mb-2">{intro}</p>
        </div>
      </div>
      <CategoryNav />
    </>
  )
}

function ActiveFilters({
  filters,
  options,
  onChange,
  onClear,
}: {
  filters: Filters
  options: ReturnType<typeof getFilterOptions>
  onChange: (filters: Filters) => void
  onClear: () => void
}) {
  const chips = [
    ...filters.sizes.map((v) => ({ label: `Size ${v}`, next: { ...filters, sizes: filters.sizes.filter((x) => x !== v) } })),
    ...filters.families.map((v) => ({ label: v, next: { ...filters, families: filters.families.filter((x) => x !== v) } })),
    ...filters.prices.map((v) => ({
      label: options.prices.find((p) => p.id === v)?.label ?? v,
      next: { ...filters, prices: filters.prices.filter((x) => x !== v) },
    })),
  ]
  return (
    <ul aria-label="Active filters" className="mt-4 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <li key={chip.label}>
          <button
            type="button"
            onClick={() => onChange(chip.next)}
            aria-label={`Remove filter: ${chip.label}`}
            className="flex min-h-10 items-center gap-2 rounded-[3px] bg-blush pr-2.5 pl-3.5 text-sm transition-colors hover:bg-rose"
          >
            {chip.label}
            <Icon name="close" size={14} />
          </button>
        </li>
      ))}
      <li>
        <button type="button" onClick={onClear} className="min-h-10 px-2 text-sm text-rosewood underline underline-offset-4 hover:text-espresso">
          Clear all
        </button>
      </li>
    </ul>
  )
}
