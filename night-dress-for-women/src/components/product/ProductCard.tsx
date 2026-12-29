import { useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { routes } from '@/config/routes'
import type { Product } from '@/data/types'
import { isOneSize, isSoldOut } from '@/lib/catalog'
import { useShop } from '@/store/shop'
import { ColorSelector } from './ColorSelector'
import { ProductPrice } from './ProductPrice'

interface ProductCardProps {
  product: Product
  sizes: string
  /** Shape of the photo, as a Tailwind class. */
  photoClass?: string
  className?: string
  /** Colour to show first. Defaults to the product's first colour. */
  initialColorId?: string
  /** Load the photo straight away, for cards visible when the page opens. */
  priority?: boolean
}

export function ProductCard({
  product,
  sizes,
  photoClass = 'aspect-[3/4]',
  className = '',
  initialColorId,
  priority,
}: ProductCardProps) {
  const { add, openQuickView } = useShop()
  const [colorId, setColorId] = useState(initialColorId ?? product.colors[0].id)
  const [choosingSize, setChoosingSize] = useState(false)
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0]
  const [front, back] = color.images
  const soldOut = isSoldOut(color)
  const to = routes.product(product.slug, color === product.colors[0] ? undefined : color.id)

  function addSize(size: string) {
    setChoosingSize(false)
    add({ productId: product.id, colorId, size })
  }

  return (
    <article className={`group/card flex flex-col ${className}`}>
      <div className={`pocket relative overflow-hidden bg-blush ${photoClass}`}>
        <Link to={to} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <Photo name={front} alt="" sizes={sizes} focus={product.focus} priority={priority} className="absolute inset-0 size-full" />
          {back && (
            <Photo
              name={back}
              alt=""
              sizes={sizes}
              className="absolute inset-0 size-full opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover/card:opacity-100"
            />
          )}
        </Link>
        {product.isSample && (
          <span className="absolute top-0 left-0 bg-ivory px-3 py-1.5 text-xs">Sample</span>
        )}
        <button
          type="button"
          onClick={() => openQuickView(product, colorId)}
          aria-label={`Quick view: ${product.name}`}
          className="absolute right-3 bottom-3 flex h-11 items-center gap-2 rounded-full bg-ivory px-3 text-sm transition hover:bg-rosewood hover:text-ivory lg:px-4 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100"
        >
          <Icon name="eye" size={20} />
          <span className="max-lg:hidden">Quick View</span>
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="text-base leading-snug sm:text-[1.0625rem]">
          <Link to={to} className="transition-colors hover:text-rosewood">
            {product.name}
          </Link>
        </h3>
        <ProductPrice product={product} className="mt-1 text-[0.9375rem]" />
        <div className="mt-2 -ml-1">
          {product.colors.length > 1 ? (
            <ColorSelector
              colors={product.colors}
              value={colorId}
              onChange={setColorId}
              productName={product.name}
              size="sm"
            />
          ) : (
            <p className="ml-1 flex h-7 items-center gap-2 text-sm text-muted-deep">
              <span
                className="size-4 rounded-full border border-espresso/20"
                style={{ backgroundColor: color.hex }}
              />
              {color.name}
            </p>
          )}
        </div>

        <div className="mt-auto pt-3">
          {choosingSize ? (
            <div role="group" aria-label={`Choose a size for ${product.name}`} className="flex h-12 rounded-[3px] border border-rosewood">
              {color.sizes.map((size) => (
                <button
                  key={size.name}
                  type="button"
                  autoFocus={size === color.sizes.find((s) => s.stock !== 0)}
                  disabled={size.stock === 0}
                  aria-label={size.stock === 0 ? `Size ${size.name}, sold out` : `Add size ${size.name} to cart`}
                  onClick={() => addSize(size.name)}
                  className="flex-1 text-sm transition-colors enabled:hover:bg-rosewood enabled:hover:text-ivory disabled:text-muted-deep disabled:line-through"
                >
                  {size.name}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              disabled={soldOut}
              onClick={() => (isOneSize(color) ? addSize(color.sizes[0]!.name) : setChoosingSize(true))}
              aria-label={
                soldOut
                  ? `${product.name}, sold out`
                  : `Add ${product.name} to cart${isOneSize(color) ? '' : ', choose a size'}`
              }
              className="h-12 w-full rounded-[3px] border border-rosewood/45 text-[0.9375rem] font-medium text-rosewood transition-colors duration-300 enabled:hover:border-rosewood enabled:hover:bg-rosewood enabled:hover:text-ivory disabled:opacity-60"
            >
              {soldOut ? 'Sold Out' : 'Add to Cart'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
