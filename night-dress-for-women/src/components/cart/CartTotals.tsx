import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/Button'
import { WhatsAppLink } from '@/components/ui/WhatsApp'
import { routes } from '@/config/routes'
import { checkoutStatus } from '@/lib/checkout'
import { formatPrice } from '@/lib/money'
import { cartEnquiry } from '@/lib/whatsapp'
import { useShop } from '@/store/shop'

/** Subtotal and the way to checkout, in the drawer and on the cart page. */
export function CartTotals() {
  const { lines, subtotal, setCartOpen } = useShop()
  const navigate = useNavigate()
  return (
    <>
      <p className="flex items-baseline justify-between text-lg">
        Subtotal <span className="tabular-nums">{formatPrice(subtotal)}</span>
      </p>
      <p className="mt-1 text-sm text-muted-deep">Delivery is worked out for your city at checkout.</p>
      {checkoutStatus !== 'closed' ? (
        <Button
          className="mt-4 w-full"
          onClick={() => {
            setCartOpen(false)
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
          <p className="mt-3 text-sm text-muted-deep">Orders and payments are not being taken yet.</p>
        </>
      )}
      <WhatsAppLink message={cartEnquiry(lines)} label="Ask about this order on WhatsApp" className="mt-3" />
    </>
  )
}
