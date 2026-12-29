import { Link } from 'react-router'
import { CartLineItem } from '@/components/cart/CartLineItem'
import { CartTotals } from '@/components/cart/CartTotals'
import { ButtonLink } from '@/components/ui/Button'
import { routes } from '@/config/routes'
import { lineKey } from '@/store/cart-reducer'
import { useShop } from '@/store/shop'
import { Message } from './CheckoutPage'

export function CartPage() {
  const { lines, itemCount, ready } = useShop()
  // The saved cart is only known once the page has loaded in the browser.
  if (!ready) return <Message title="Your Cart" text="Loading your cart…" />
  if (lines.length === 0) {
    return (
      <Message title="Your Cart Is Empty." text="Choose a size on any style to add it. Your cart is saved on this device.">
        <ButtonLink to={routes.shop}>Browse the Shop</ButtonLink>
      </Message>
    )
  }

  return (
    <section className="cart-page shell grid items-start gap-x-16 gap-y-10 pt-10 pb-24 lg:grid-cols-[1fr_24rem] lg:pt-16 lg:pb-32 xl:gap-x-24">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h1 className="font-display text-title">Your Cart</h1>
          <p role="status" className="text-muted-deep">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>
        <ul className="mt-7 divide-y divide-rose/60 border-y border-rose">
          {lines.map((line) => (
            <CartLineItem key={lineKey(line)} line={line} large />
          ))}
        </ul>
        <p className="mt-6">
          <Link to={routes.shop} className="link-line text-rosewood">
            Continue shopping
          </Link>
        </p>
      </div>

      <aside aria-labelledby="summary-title" className="bg-blush/50 p-7 lg:sticky lg:top-28">
        <h2 id="summary-title" className="font-display mb-5 text-2xl">
          Order Summary
        </h2>
        <CartTotals />
        <p className="mt-3 border-t border-rose pt-5 text-[0.9375rem]">
          <Link to={routes.shipping} className="link-line text-rosewood">
            Check delivery to your city
          </Link>
        </p>
      </aside>
    </section>
  )
}
