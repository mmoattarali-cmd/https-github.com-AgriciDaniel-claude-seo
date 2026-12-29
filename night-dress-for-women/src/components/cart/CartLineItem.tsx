import { Link } from 'react-router'
import { QuantitySelector } from '@/components/product/QuantitySelector'
import { Photo } from '@/components/ui/Photo'
import { routes } from '@/config/routes'
import { getProductById } from '@/lib/catalog'
import { formatPrice } from '@/lib/money'
import { maxQuantity, type CartLine } from '@/store/cart-reducer'
import { stockOf, useShop } from '@/store/shop'

/** One line of the cart, in the drawer and, `large`, on the cart page. */
export function CartLineItem({ line, large = false }: { line: CartLine; large?: boolean }) {
  const { setQuantity, remove, setCartOpen } = useShop()
  const product = getProductById(line.productId)
  if (!product) return null
  const color = product.colors.find((c) => c.id === line.colorId) ?? product.colors[0]

  return (
    <li className={large ? 'flex gap-5 py-7 sm:gap-8' : 'flex gap-4 py-5'}>
      <Photo
        name={color.images[0]}
        alt=""
        sizes={large ? '(min-width: 640px) 144px, 96px' : '96px'}
        className={`aspect-[3/4] w-24 shrink-0 self-start rounded-b-2xl ${large ? 'sm:w-36' : ''}`}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className={`flex justify-between gap-3 ${large ? 'sm:text-lg' : ''}`}>
          <Link
            to={routes.product(product.slug, color.id)}
            onClick={() => setCartOpen(false)}
            className="leading-snug hover:text-rosewood"
          >
            {product.name}
          </Link>
          <p className="tabular-nums">{formatPrice(product.price * line.quantity)}</p>
        </div>
        <p className="mt-1 text-sm text-muted-deep">
          {color.name}, size {line.size}
        </p>
        {large && line.quantity > 1 && (
          <p className="mt-1 text-sm text-muted-deep">{formatPrice(product.price)} each</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantitySelector
            value={line.quantity}
            onChange={(quantity) => setQuantity(line, quantity)}
            label={product.name}
            max={maxQuantity(stockOf(line))}
          />
          <button
            type="button"
            onClick={() => remove(line)}
            aria-label={`Remove ${product.name}, size ${line.size}`}
            className="min-h-11 px-1 text-sm text-rosewood underline underline-offset-4 hover:text-espresso"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}
