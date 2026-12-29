import { SummaryItems, SummaryTotals } from '@/components/checkout/OrderSummary'
import { ButtonLink } from '@/components/ui/Button'
import { WhatsAppLink } from '@/components/ui/WhatsApp'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import { readPlacedOrder } from '@/lib/orders'
import { useHydrated } from '@/lib/use-hydrated'
import { Message } from './CheckoutPage'

/** Only ever shows an order that the order system accepted in this browser tab. */
export function OrderConfirmationPage() {
  const hydrated = useHydrated()
  const order = hydrated ? readPlacedOrder() : null

  if (!hydrated) return <Message title="Order Confirmation" text="Loading your order…" />
  if (!order) {
    return (
      <Message title="No Recent Order Here." text="Order details are only kept in the browser tab where the order was placed.">
        <ButtonLink to={routes.shop}>Browse the Shop</ButtonLink>
      </Message>
    )
  }

  return (
    <section className="shell grid gap-x-20 gap-y-12 py-14 lg:grid-cols-[1fr_24rem] lg:py-24">
      <div>
        <h1 className="font-display text-display max-w-[12ch]">Thank You for Your Order.</h1>
        <p className="text-lede mt-6">
          Your order number is <strong className="font-medium">{order.orderNumber}</strong>.
        </p>
        <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-deep">
          Keep it safe. You will need it if you contact us about this order.
        </p>
        <h2 className="mt-9 font-medium">{order.payment.name}</h2>
        <p className="mt-1 max-w-[46ch] leading-relaxed text-muted-deep">
          {/* This page cannot see whether an online payment went through, so it does not claim it did. */}
          {order.payment.kind === 'gateway'
            ? 'If you completed the payment, it still has to be confirmed by the payment provider.'
            : order.payment.help}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink to={routes.shop}>Continue Shopping</ButtonLink>
          <WhatsAppLink
            message={`Hello ${site.name}, I have a question about order ${order.orderNumber}.`}
            label="Ask about this order"
          />
        </div>
      </div>
      <div className="self-start bg-blush/50 p-7">
        <SummaryItems lines={order.items} />
        <div className="mt-6 border-t border-rose pt-5">
          <SummaryTotals subtotal={order.subtotal} rate={order.rate} city={order.city} />
        </div>
      </div>
    </section>
  )
}
