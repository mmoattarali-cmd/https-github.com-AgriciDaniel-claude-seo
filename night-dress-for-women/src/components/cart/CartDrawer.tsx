import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import { routes } from '@/config/routes'
import { lineKey } from '@/store/cart-reducer'
import { useShop } from '@/store/shop'
import { CartLineItem } from './CartLineItem'
import { CartTotals } from './CartTotals'

export function CartDrawer() {
  const { lines, itemCount, cartOpen, setCartOpen } = useShop()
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
            <div className="border-t border-rose bg-blush/50 px-6 pt-5 pb-6">
              <CartTotals />
              <Link
                to={routes.cart}
                onClick={close}
                className="flex min-h-11 items-center text-[0.9375rem] text-rosewood underline-offset-4 hover:underline"
              >
                View Full Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </Sheet>
  )
}
