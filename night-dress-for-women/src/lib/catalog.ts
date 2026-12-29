import { categories } from '../data/categories.ts'
import { products } from '../data/products.ts'
import type { Category, CategorySlug, Collection, Product, ProductColor } from '../data/types.ts'

/**
 * The only door between the interface and product data. Components never import
 * src/data/products.ts themselves, so moving to a database or a commerce
 * backend means rewriting these functions and nothing else.
 */
export const getProducts = (): Product[] => products

export const getProductById = (id: string) => products.find((p) => p.id === id)

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug)

export const getCollection = (collection: Collection) =>
  products.filter((p) => p.collections.includes(collection))

const inCategory = (p: Product, slug: string) =>
  p.category === slug || !!p.alsoIn?.includes(slug as CategorySlug)

export const getProductsIn = (slug: string) => products.filter((p) => inCategory(p, slug))

/** Other products to suggest: the ones sharing a category first, then the rest. */
export function getRelated(product: Product, count: number): Product[] {
  const own = [product.category, ...(product.alsoIn ?? [])]
  const others = products.filter((p) => p.id !== product.id)
  const related = others.filter((p) => own.some((slug) => inCategory(p, slug)))
  return [...related, ...others.filter((p) => !related.includes(p))].slice(0, count)
}

export const getCategories = (): Category[] => categories

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)

/** Pieces of one colour and size that can be bought: 0 when sold out or not made, Infinity when not counted. */
export function getStock(color: ProductColor | undefined, sizeName: string): number {
  const size = color?.sizes.find((s) => s.name === sizeName)
  return size ? (size.stock ?? Infinity) : 0
}

/** True for free-size styles, where there is no size to ask about. */
export const isOneSize = (color: ProductColor) => color.sizes.length === 1 && color.sizes[0]!.name === 'One Size'

export const isSoldOut = (color: ProductColor) => color.sizes.every((s) => s.stock === 0)

export interface SearchResults {
  products: Product[]
  categories: Category[]
}

const categoryText = (c?: Category) => `${c?.name ?? ''} ${c?.searchTerms ?? ''}`

/** Every word typed must match a product's name, category (or its search terms) or colour. */
export function searchCatalog(query: string): SearchResults {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return { products: [], categories: [] }
  const matches = (text: string) => words.every((w) => text.toLowerCase().includes(w))
  return {
    products: products.filter((p) =>
      matches([p.name, ...[p.category, ...(p.alsoIn ?? [])].map((slug) => categoryText(getCategory(slug))), ...p.colors.map((c) => c.name)].join(' ')),
    ),
    categories: categories.filter((c) => matches(categoryText(c))),
  }
}
