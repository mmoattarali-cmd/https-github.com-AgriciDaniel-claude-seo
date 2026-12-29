import type { ColorFamily, Product, ProductColor } from '../data/types.ts'
import { formatPrice } from './money.ts'

/** Shop filters live in the address (?size=M&colour=Blue), so a filtered page can be shared. */
export interface Filters {
  sizes: string[]
  families: ColorFamily[]
  prices: string[]
  sort: SortId
}

export const priceBands = [
  { id: 'under-2500', label: `Under ${formatPrice(2500)}`, min: 0, max: 2499 },
  { id: '2500-2999', label: `${formatPrice(2500)} to ${formatPrice(2999)}`, min: 2500, max: 2999 },
  { id: '3000-up', label: `${formatPrice(3000)} and above`, min: 3000, max: Infinity },
]

export const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'new', label: 'New arrivals first' },
  { id: 'price-low', label: 'Price, low to high' },
  { id: 'price-high', label: 'Price, high to low' },
] as const

export type SortId = (typeof sorts)[number]['id']

const familyOrder: ColorFamily[] = ['White', 'Pink', 'Brown', 'Green', 'Blue', 'Purple', 'Grey', 'Black']
const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size']

/** A combined size such as "S/M" counts as both S and M. */
const sizeParts = (name: string) => name.split('/')

/** The choices worth offering for a set of products. */
export function getFilterOptions(products: Product[]) {
  const colors = products.flatMap((p) => p.colors)
  const sizes = new Set(colors.flatMap((c) => c.sizes.flatMap((s) => sizeParts(s.name))))
  const families = new Set(colors.map((c) => c.family))
  const rank = (size: string) => (sizeOrder.includes(size) ? sizeOrder.indexOf(size) : sizeOrder.length)
  return {
    sizes: [...sizes].sort((a, b) => rank(a) - rank(b)),
    families: familyOrder.filter((f) => families.has(f)),
    prices: priceBands.filter((b) => products.some((p) => p.price >= b.min && p.price <= b.max)),
  }
}

export type FilterOptions = ReturnType<typeof getFilterOptions>

/** Reads the address, ignoring anything that is not a real choice. */
export function parseFilters(params: URLSearchParams, options: FilterOptions): Filters {
  const read = <T extends string>(key: string, allowed: readonly T[]) => {
    const values = params.get(key)?.split(',') ?? []
    return allowed.filter((a) => values.includes(a))
  }
  return {
    sizes: read('size', options.sizes),
    families: read('colour', options.families),
    prices: read('price', options.prices.map((p) => p.id)),
    sort: sorts.find((s) => s.id === params.get('sort'))?.id ?? 'featured',
  }
}

export function filtersToParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.sizes.length) params.set('size', filters.sizes.join(','))
  if (filters.families.length) params.set('colour', filters.families.join(','))
  if (filters.prices.length) params.set('price', filters.prices.join(','))
  if (filters.sort !== 'featured') params.set('sort', filters.sort)
  return params
}

export const countFilters = (f: Filters) => f.sizes.length + f.families.length + f.prices.length

export interface ShopResult {
  product: Product
  /** The colour that matched, so the card shows what was asked for. */
  color: ProductColor
}

/** One colour has to satisfy the colour and size filters together, and the size must be in stock. */
export function applyFilters(products: Product[], filters: Filters): ShopResult[] {
  const results = products.flatMap((product): ShopResult[] => {
    const priceOk =
      filters.prices.length === 0 ||
      priceBands.some((b) => filters.prices.includes(b.id) && product.price >= b.min && product.price <= b.max)
    const color = product.colors.find(
      (c) =>
        (filters.families.length === 0 || filters.families.includes(c.family)) &&
        (filters.sizes.length === 0 ||
          c.sizes.some((s) => s.stock !== 0 && sizeParts(s.name).some((part) => filters.sizes.includes(part)))),
    )
    return priceOk && color ? [{ product, color }] : []
  })
  const isNew = (r: ShopResult) => Number(r.product.collections.includes('new-arrivals'))
  switch (filters.sort) {
    case 'featured':
      return results
    case 'new':
      return results.sort((a, b) => isNew(b) - isNew(a))
    case 'price-low':
      return results.sort((a, b) => a.product.price - b.product.price)
    case 'price-high':
      return results.sort((a, b) => b.product.price - a.product.price)
  }
}
