import type { ImageKey } from './images.generated.ts'

export type CategorySlug =
  | 'night-suits'
  | 'satin-nightwear'
  | 'pajama-sets'
  | 'night-gowns'
  | 'robes'
  | 'lounge-wear'

export interface Category {
  slug: CategorySlug
  name: string
  image: ImageKey
  /** CSS object-position that keeps the subject in frame when the photo is cropped. */
  focus?: string
  /** Other words shoppers use for this category, so search finds it. */
  searchTerms?: string
}

export interface ProductSize {
  name: string
  /** Pieces available. `0` is sold out, `null` means stock is not counted. */
  stock: number | null
}

export interface ProductColor {
  id: string
  name: string
  hex: string
  /** Gallery for this colour. The first photo is the card image, the second shows on hover. */
  images: [ImageKey, ...ImageKey[]]
  /** Only the sizes this colour is made in. They can differ from colour to colour. */
  sizes: ProductSize[]
}

export type Collection = 'featured' | 'best-sellers' | 'new-arrivals'

export interface Product {
  id: string
  slug: string
  name: string
  category: CategorySlug
  /** Price in whole Pakistani rupees, e.g. 2499 for Rs. 2,499. */
  price: number
  /** Only set this for a genuine earlier price. It is shown struck through. */
  compareAtPrice?: number
  description: string
  colors: [ProductColor, ...ProductColor[]]
  collections: Collection[]
  focus?: string
  /** True for placeholder products that are not real inventory. */
  isSample: boolean
}
