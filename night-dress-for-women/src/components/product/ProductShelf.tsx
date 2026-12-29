import type { Product } from '@/data/types'
import { ProductCard } from './ProductCard'

/** A row of four products that swipes on phones and tablets. */
export function ProductShelf({ products }: { products: Product[] }) {
  return (
    <ul className="shelf mx-auto flex max-w-360 gap-4 px-[clamp(1.25rem,5vw,5rem)] sm:gap-6 lg:grid lg:grid-cols-4 lg:gap-8">
      {products.map((product) => (
        <li key={product.id} className="flex w-[68vw] max-w-72 shrink-0 lg:w-auto lg:max-w-none">
          <ProductCard product={product} sizes="(min-width: 1024px) 300px, 68vw" className="w-full" />
        </li>
      ))}
    </ul>
  )
}
