import type { Product, ProductSize } from './types.ts'

/**
 * SAMPLE CATALOGUE. These are not real products: names describe the stock
 * photos, and every price, size, stock count and description is a placeholder. Replace this
 * file, or point src/lib/catalog.ts at a backend, when real stock is ready.
 */
const description =
  'Sample description. Your real product details, such as fabric, fit and care instructions, will appear here.'
const base = { description, isSample: true }

/** Shorthand for sample sizes and stock: sizes({ S: 8, M: 0 }) is S available, M sold out. */
const sizes = (stock: Record<string, number | null>): ProductSize[] =>
  Object.entries(stock).map(([name, pieces]) => ({ name, stock: pieces }))

export const products: Product[] = [
  {
    ...base,
    id: 'sample-01',
    slug: 'tie-waist-robe',
    name: 'Tie-Waist Robe',
    category: 'robes',
    price: 2999,
    colors: [
      {
        id: 'blush', name: 'Blush', hex: '#ECCFC4', family: 'Pink',
        images: ['robe-blush-1', 'robe-blush-2'],
        sizes: sizes({ 'S/M': 9, 'L/XL': 2 }),
      },
      {
        id: 'ivory', name: 'Ivory', hex: '#F6F2EC', family: 'White',
        images: ['robe-ivory-1', 'robe-ivory-2'],
        sizes: sizes({ 'S/M': 6 }),
      },
    ],
    collections: ['featured'],
  },
  {
    ...base,
    id: 'sample-02',
    slug: 'sage-night-suit',
    name: 'Sage Night Suit',
    category: 'night-suits',
    price: 3499,
    colors: [
      {
        id: 'sage', name: 'Sage', hex: '#8A9382', family: 'Green',
        images: ['suit-sage-1', 'suit-sage-2'],
        sizes: sizes({ S: 7, M: 10, L: 8, XL: 0 }),
      },
    ],
    collections: ['featured'],
  },
  {
    ...base,
    id: 'sample-03',
    slug: 'button-front-night-gown',
    name: 'Button-Front Night Gown',
    category: 'night-gowns',
    price: 2499,
    colors: [
      {
        id: 'sand', name: 'Sand', hex: '#E3C7AE', family: 'Brown',
        images: ['gown-sand-1', 'gown-sand-2'],
        sizes: sizes({ S: 5, M: 6, L: 3 }),
      },
    ],
    collections: ['featured'],
  },
  {
    ...base,
    id: 'sample-04',
    slug: 'piped-night-suit',
    name: 'Piped Night Suit',
    category: 'satin-nightwear',
    alsoIn: ['night-suits'],
    price: 3799,
    colors: [
      {
        id: 'black', name: 'Black', hex: '#2A2728', family: 'Black',
        images: ['suit-black-1', 'suit-black-2'],
        sizes: sizes({ XS: 4, S: 9, M: 9, L: 6, XL: 4 }),
      },
    ],
    collections: ['featured'],
  },
  {
    ...base,
    id: 'sample-05',
    slug: 'short-sleeve-lounge-set',
    name: 'Short-Sleeve Lounge Set',
    category: 'lounge-wear',
    price: 2799,
    colors: [
      {
        id: 'dusk-blue', name: 'Dusk Blue', hex: '#8E9CA3', family: 'Blue',
        images: ['lounge-blue-1', 'lounge-blue-2'],
        sizes: sizes({ S: 8, M: 0, L: 5 }),
      },
    ],
    collections: ['featured'],
  },
  {
    ...base,
    id: 'sample-06',
    slug: 'long-sleeve-pajama-set',
    name: 'Long-Sleeve Pajama Set',
    category: 'pajama-sets',
    alsoIn: ['night-suits'],
    price: 2999,
    colors: [
      {
        id: 'pale-blue', name: 'Pale Blue', hex: '#B9C9D6', family: 'Blue',
        images: ['pj-blue-1', 'pj-blue-2'],
        sizes: sizes({ XS: 5, S: 8, M: 8, L: 8, XL: 5 }),
      },
    ],
    collections: ['best-sellers'],
  },
  {
    ...base,
    id: 'sample-07',
    slug: 'bronze-robe',
    name: 'Bronze Robe',
    category: 'robes',
    price: 3199,
    colors: [
      {
        id: 'bronze', name: 'Bronze', hex: '#A97B48', family: 'Brown',
        images: ['robe-bronze-1', 'robe-bronze-2'],
        sizes: sizes({ 'S/M': 7, 'L/XL': 7 }),
      },
    ],
    collections: ['best-sellers'],
  },
  {
    ...base,
    id: 'sample-08',
    slug: 'flutter-sleeve-night-gown',
    name: 'Flutter-Sleeve Night Gown',
    category: 'night-gowns',
    price: 2699,
    colors: [
      {
        id: 'ivory', name: 'Ivory', hex: '#F6F2EC', family: 'White',
        images: ['gown-ivory-1', 'gown-ivory-2'],
        sizes: sizes({ S: 6, M: 6, L: 6, XL: 2 }),
      },
    ],
    collections: ['best-sellers'],
  },
  {
    ...base,
    id: 'sample-09',
    slug: 'camisole-trouser-set',
    name: 'Camisole & Trouser Set',
    category: 'satin-nightwear',
    alsoIn: ['pajama-sets'],
    price: 2899,
    colors: [
      {
        id: 'slate', name: 'Slate Blue', hex: '#7D8794', family: 'Blue',
        images: ['cami-blue-1', 'cami-blue-2'],
        sizes: sizes({ S: 4, M: 5, L: 5 }),
      },
    ],
    collections: ['best-sellers'],
  },
  {
    ...base,
    id: 'sample-10',
    slug: 'lavender-robe',
    name: 'Lavender Robe',
    category: 'satin-nightwear',
    alsoIn: ['robes'],
    price: 3299,
    colors: [
      {
        id: 'lavender', name: 'Lavender', hex: '#7F7C99', family: 'Purple',
        images: ['robe-lavender-1', 'robe-lavender-2'],
        sizes: sizes({ 'One Size': 8 }),
      },
    ],
    collections: ['new-arrivals'],
  },
  {
    ...base,
    id: 'sample-11',
    slug: 'sleeveless-night-gown',
    name: 'Sleeveless Night Gown',
    category: 'night-gowns',
    price: 2499,
    colors: [
      {
        id: 'white', name: 'White', hex: '#F8F7F5', family: 'White',
        images: ['gown-white-1', 'gown-white-2'],
        sizes: sizes({ S: 6, M: 7, L: 7 }),
      },
    ],
    collections: ['new-arrivals'],
  },
  {
    ...base,
    id: 'sample-12',
    slug: 'rose-pajama-set',
    name: 'Rose Pajama Set',
    category: 'pajama-sets',
    price: 2999,
    colors: [
      {
        id: 'rose', name: 'Rose', hex: '#D3B4B4', family: 'Pink',
        images: ['pj-rose-1', 'pj-rose-2'],
        sizes: sizes({ S: 9, M: 9, L: 0, XL: 6 }),
      },
    ],
    collections: ['new-arrivals'],
  },
  {
    ...base,
    id: 'sample-13',
    slug: 'soft-grey-lounge-set',
    name: 'Soft Grey Lounge Set',
    category: 'lounge-wear',
    price: 2799,
    colors: [
      {
        id: 'grey', name: 'Soft Grey', hex: '#A39C9A', family: 'Grey',
        images: ['lounge-grey-1', 'lounge-grey-2'],
        sizes: sizes({ S: 5, M: 8, L: 8, XL: 5 }),
      },
    ],
    collections: ['new-arrivals'],
  },
]
