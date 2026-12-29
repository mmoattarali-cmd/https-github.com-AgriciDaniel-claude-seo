import { plannedPages, routes } from '../config/routes.ts'
import { site } from '../config/site.ts'
import type { ImageKey } from '../data/images.generated.ts'
import type { Category, Product } from '../data/types.ts'
import { getCategories, getCategory, getProductBySlug, getProducts, isSoldOut } from './catalog.ts'
import { canBeContacted } from './contact.ts'

/** Every address that gets its own HTML file at build time. */
export const prerenderPaths = (): string[] => [
  routes.home,
  routes.shop,
  ...getCategories().map((c) => routes.category(c.slug)),
  ...getProducts().map((p) => routes.product(p.slug)),
  routes.about,
  routes.contact,
  routes.checkout,
  routes.orderConfirmation,
  ...plannedPages.map((p) => p.path),
]

type Page =
  | { type: 'home' }
  | { type: 'shop' }
  | { type: 'category'; category: Category }
  | { type: 'product'; product: Product }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'checkout' }
  | { type: 'confirmation' }
  | { type: 'planned'; title: string }
  | { type: 'missing' }

/** Works out which page an address belongs to. */
export function getPage(pathname: string): Page {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  if (path === routes.home) return { type: 'home' }
  if (path === routes.shop) return { type: 'shop' }
  if (path === routes.about) return { type: 'about' }
  if (path === routes.contact) return { type: 'contact' }
  if (path === routes.checkout) return { type: 'checkout' }
  if (path === routes.orderConfirmation) return { type: 'confirmation' }
  const planned = plannedPages.find((p) => p.path === path)
  if (planned) return { type: 'planned', title: planned.title }
  const [, section, slug = '', extra] = path.split('/')
  if (!extra && section === 'shop') {
    const category = getCategory(slug)
    if (category) return { type: 'category', category }
  }
  if (!extra && section === 'product') {
    const product = getProductBySlug(slug)
    if (product) return { type: 'product', product }
  }
  return { type: 'missing' }
}

export interface Seo {
  title: string
  description: string
  /** Placeholder pages and sample products stay out of search results. */
  noindex: boolean
  /** Photo shown when the page is shared. */
  image: ImageKey
}

export function getSeo(pathname: string): Seo {
  const page = getPage(pathname)
  const seo = (title: string, rest: Partial<Seo> = {}): Seo => ({
    title: `${title} | ${site.name}`,
    description: site.description,
    noindex: true,
    image: 'hero',
    ...rest,
  })
  const noindex = site.demoCatalogue
  switch (page.type) {
    case 'home':
      return seo(`Women’s Nightwear Online in ${site.country}`, { noindex: false })
    case 'shop':
      return seo(`Shop Women’s Nightwear in ${site.country}`, { noindex })
    case 'category': {
      const { name, intro, image } = page.category
      return seo(`Women’s ${name} in ${site.country}`, {
        noindex,
        image,
        description: `Shop women’s ${name.toLowerCase()} online in ${site.country}. ${intro}`,
      })
    }
    case 'product': {
      const { name, description, colors, isSample } = page.product
      return seo(name, { noindex: noindex || isSample, image: colors[0].images[0], description })
    }
    case 'about':
      return seo('About Us', {
        noindex,
        image: 'cat-night-gowns',
        description: `The idea behind ${site.name}: nightwear for women in ${site.country} that feels comfortable and looks beautiful.`,
      })
    case 'contact':
      return seo('Contact Us', {
        noindex: !canBeContacted,
        description: `Ask ${site.name} about a size, a style, delivery in ${site.country} or an order.`,
      })
    case 'checkout':
      return seo('Checkout')
    case 'confirmation':
      return seo('Order Confirmation')
    case 'planned':
      return seo(page.title)
    case 'missing':
      return seo('Page not found')
  }
}

/** Structured data for search engines. Sample products never claim to be on sale. */
export function getStructuredData(pathname: string, siteUrl = '', imageUrl = ''): object[] {
  const page = getPage(pathname)
  const context = { '@context': 'https://schema.org' }

  if (page.type === 'home') {
    const { email, phone } = site.contact
    return [
      {
        ...context,
        '@type': 'Organization',
        name: site.name,
        description: site.description,
        areaServed: { '@type': 'Country', name: site.country },
        ...(siteUrl && { url: `${siteUrl}/` }),
        ...(email && { email }),
        ...(phone && { telephone: phone }),
      },
    ]
  }

  // Everything below needs full addresses, which wait for the domain.
  if (!siteUrl) return []
  const trail = getBreadcrumbs(pathname)
  const data: object[] = []
  if (trail.length > 1) {
    data.push({
      ...context,
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.label,
        item: `${siteUrl}${crumb.to}`,
      })),
    })
  }
  if (page.type === 'product' && !page.product.isSample) {
    const { id, name, slug, description, price, colors } = page.product
    data.push({
      ...context,
      '@type': 'Product',
      name,
      description,
      sku: id,
      image: imageUrl,
      brand: { '@type': 'Brand', name: site.name },
      offers: {
        '@type': 'Offer',
        url: `${siteUrl}${routes.product(slug)}`,
        price,
        priceCurrency: site.currency,
        availability: `https://schema.org/${colors.every(isSoldOut) ? 'OutOfStock' : 'InStock'}`,
      },
    })
  }
  return data
}

export interface Crumb {
  label: string
  to: string
}

/** Home, Shop, category, product. Empty for pages outside the shop. */
export function getBreadcrumbs(pathname: string): Crumb[] {
  const page = getPage(pathname)
  const shop = [{ label: 'Home', to: routes.home }, { label: 'Shop', to: routes.shop }]
  const crumb = (c: Category) => ({ label: c.name, to: routes.category(c.slug) })
  if (page.type === 'shop') return shop
  if (page.type === 'category') return [...shop, crumb(page.category)]
  if (page.type === 'product') {
    const category = getCategory(page.product.category)
    return [
      ...shop,
      ...(category ? [crumb(category)] : []),
      { label: page.product.name, to: routes.product(page.product.slug) },
    ]
  }
  return []
}
