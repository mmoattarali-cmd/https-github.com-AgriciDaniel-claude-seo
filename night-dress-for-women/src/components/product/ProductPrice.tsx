import type { Product } from '@/data/types'
import { formatPrice } from '@/lib/money'

export function ProductPrice({ product, className = '' }: { product: Product; className?: string }) {
  const { price, compareAtPrice, isSample } = product
  const reduced = compareAtPrice !== undefined && compareAtPrice > price
  return (
    <p className={`tabular-nums ${className}`}>
      {reduced && (
        <>
          <span className="sr-only">Original price </span>
          <s className="mr-2 text-muted-deep">{formatPrice(compareAtPrice)}</s>
          <span className="sr-only">Now </span>
        </>
      )}
      {formatPrice(price)}
      {isSample && <span className="text-sm text-muted-deep"> sample price</span>}
    </p>
  )
}
