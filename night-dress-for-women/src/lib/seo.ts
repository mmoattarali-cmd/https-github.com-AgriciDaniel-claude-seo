import { plannedPages, routes } from '../config/routes.ts'
import { site } from '../config/site.ts'
import { getCategories, getCategory, getProductBySlug, getProducts } from './catalog.ts'

/** Every address that gets its own HTML file at build time. */
export const prerenderPaths = (): string[] => [
  routes.home,
  ...plannedPages.map((p) => p.path),
  ...getCategories().map((c) => routes.category(c.slug)),
  ...getProducts().map((p) => routes.product(p.slug)),
]

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

/** Heading for a planned page, or null when the address does not exist. */
export function pageTitle(pathname: string): string | null {
  const path = withSlash(pathname)
  const planned = plannedPages.find((p) => p.path === path)
  if (planned) return planned.title
  const [, section, slug = '', extra] = path.split('/')
  if (extra) return null
  if (section === 'shop') return getCategory(slug)?.name ?? null
  if (section === 'product') return getProductBySlug(slug)?.name ?? null
  return null
}

export interface Seo {
  title: string
  description: string
  /** Pages without real content yet stay out of search results. */
  noindex: boolean
}

export function getSeo(pathname: string): Seo {
  if (pathname === routes.home) {
    return {
      title: `Women’s Nightwear Online in ${site.country} | ${site.name}`,
      description: site.description,
      noindex: false,
    }
  }
  const category = getCategory(pathname.split('/')[2] ?? '')
  const title = category ? `Women’s ${category.name} in ${site.country}` : pageTitle(pathname)
  return {
    title: `${title ?? 'Page not found'} | ${site.name}`,
    description: site.description,
    noindex: true,
  }
}
