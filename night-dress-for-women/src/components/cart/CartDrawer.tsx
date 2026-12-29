import { Link, useNavigate } from 'react-router'
import { QuantitySelector } from '@/components/product/QuantitySelector'
import { Button } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import { routes } from '@/config/routes'
import { WhatsAppLink } from '@/components/ui/WhatsApp'
import { getProductById } from '@/lib/catalog'
import { checkoutStatus } from '@/lib/checkout'
import { formatPrice } from '@/lib/money'
import { cartEnquiry } from '@/lib/whatsapp'
import { lineKey, maxQuantity, type CartLine } from '@/store/cart-reducer'
import { stockOf, useShop } from '@/store/shop'

export function CartDrawer() {
  const { lines, itemCount, subtotal, cartOpen, setCartOpen } = useShop()
  const navigate = useNavigate()
  const close = () => setCartOpen(false)

  return (
    <Sheet open={cartOpen} onClose={close} side="right" label="Your cart">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-rose px-6 py-4">
          <h2 className="font-display text-2xl">
            Your Cart <span className="font-sans text-base text-muted-deep">({itemCount})</span>
          </h2>
          <SheetClose onClose={close} className="-mr-3" />
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center px-6 pb-16">
            <p className="font-display text-3xl">Nothing in here yet.</p>
            <p className="mt-3 max-w-[34ch] text-muted-deep">
              Choose a size on any style to add it. Your cart is saved on this device.
            </p>
            <Button className="mt-8" onClick={close}>
              Keep Browsing
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-rose/60 overflow-y-auto px-6">
              {lines.map((line) => (
                <CartLineItem key={lineKey(line)} line={line} />
              ))}
            </ul>
            <div className="border-t border-rose bg-blush/50 px-6 pt-5 pb-7">
              <p className="flex items-baseline justify-between text-lg">
                Subtotal <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </p>
              <p className="mt-1 text-sm text-muted-deep">Delivery is worked out for your city at checkout.</p>
              {checkoutStatus !== 'closed' ? (
                <Button
                  className="mt-4 w-full"
                  onClick={() => {
                    close()
                    navigate(routes.checkout)
                  }}
                >
                  Checkout
                </Button>
              ) : (
                <>
                  <Button disabled className="mt-4 w-full">
                    Checkout Opening Soon
                  </Button>
                  <p className="mt-3 text-sm text-muted-deep">
                    Orders and payments are not being taken yet.
                  </p>
                </>
              )}
              <WhatsAppLink
                message={cartEnquiry(lines)}
                label="Ask about this order on WhatsApp"
                className="mt-3"
              />
            </div>
          </>
        )}
      </div>
    </Sheet>
  )
}

function CartLineItem({ line }: { line: CartLine }) {
  const { setQuantity, remove, setCartOpen } = useShop()
  const product = getProductById(line.productId)
  if (!product) return null
  const color = product.colors.find((c) => c.id === line.colorId) ?? product.colors[0]

  return (
    <li className="flex gap-4 py-5">
      <Photo name={color.images[0]} alt="" sizes="96px" className="aspect-[3/4] w-24 shrink-0 self-start rounded-b-2xl" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <Link to={routes.product(product.slug)} onClick={() => setCartOpen(false)} className="leading-snug hover:text-rosewood">
            {product.name}
          </Link>
          <p className="tabular-nums">{formatPrice(product.price * line.quantity)}</p>
        </div>
        <p className="mt-1 text-sm text-muted-deep">
          {color.name}, size {line.size}
        </p>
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
