import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { DeliveryFields } from '@/components/checkout/DeliveryFields'
import { SummaryItems, SummaryTotals } from '@/components/checkout/OrderSummary'
import { PaymentOptions } from '@/components/checkout/PaymentOptions'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { WhatsAppLink } from '@/components/ui/WhatsApp'
import type { PaymentMethodId } from '@/config/commerce'
import { routes } from '@/config/routes'
import {
  checkoutFields,
  checkoutGaps,
  checkoutStatus,
  cleanDetails,
  emptyDetails,
  getDeliveryRate,
  getPaymentMethods,
  orderEndpoint,
  readDraft,
  saveDraft,
  validateDelivery,
  type DeliveryDetails,
} from '@/lib/checkout'
import { formatPrice } from '@/lib/money'
import { forgetRequestId, getRequestId, placeOrder, savePlacedOrder, type OrderResult } from '@/lib/orders'
import { cartEnquiry } from '@/lib/whatsapp'
import { useShop } from '@/store/shop'

const problems: Partial<Record<OrderResult['status'] | 'invalid', string>> = {
  invalid: 'Some details are missing or need a second look. They are marked above.',
  changed: 'A price or stock level changed while you were shopping, so no order was placed. Refresh the page to see the latest, then try again.',
  rejected: 'The order was not accepted, so nothing was placed. Check your details and try again.',
  unconfirmed: 'We could not confirm your order. Check your connection, then press Place Order again.',
  'not-connected': 'Orders are not open yet, so nothing was placed.',
}

export function CheckoutPage() {
  const { lines, ready } = useShop()
  if (checkoutStatus === 'closed') {
    return (
      <Message title="Checkout Is Not Open Yet." text="Your cart is saved on this device for when it is.">
        <ButtonLink to={routes.shop}>Browse the Shop</ButtonLink>
      </Message>
    )
  }
  // The saved cart is only known once the page has loaded in the browser.
  if (!ready) return <Message title="Checkout" text="Loading your cart…" />
  if (lines.length === 0) {
    return (
      <Message title="Your Cart Is Empty." text="Add something you like, then come back here to order it.">
        <ButtonLink to={routes.shop}>Browse the Shop</ButtonLink>
      </Message>
    )
  }
  return <CheckoutForm />
}

function CheckoutForm() {
  const { lines, itemCount, subtotal, clear, setCartOpen } = useShop()
  const navigate = useNavigate()
  const form = useRef<HTMLFormElement>(null)
  const [details, setDetails] = useState(emptyDetails)
  const [payment, setPayment] = useState<PaymentMethodId | null>(null)
  const [checked, setChecked] = useState(false)
  const [status, setStatus] = useState<'idle' | 'invalid' | 'sending' | 'previewed' | OrderResult['status']>('idle')

  const preview = checkoutStatus === 'preview'
  const methods = getPaymentMethods()
  const rate = getDeliveryRate(details.city)
  const total = subtotal + (rate.charge ?? 0)
  // Errors appear after the first attempt, then clear as each one is fixed.
  const errors = checked ? validateDelivery(details) : {}
  const paymentError = checked && !payment ? 'Choose how you would like to pay.' : undefined

  useEffect(() => setDetails(readDraft()), [])

  function change(changes: Partial<DeliveryDetails>) {
    const next = { ...details, ...changes }
    setDetails(next)
    saveDraft(next)
    if (status !== 'sending') setStatus('idle')
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (status === 'sending') return
    setChecked(true)
    const found = validateDelivery(details)
    const firstError = checkoutFields.find((f) => found[f.name])?.name
    if (firstError || !payment) {
      setStatus('invalid')
      const control = form.current?.elements.namedItem(firstError ?? 'payment')
      const target = control instanceof RadioNodeList ? control[0] : control
      if (target instanceof HTMLElement) target.focus()
      return
    }
    if (preview) return setStatus('previewed')

    const order = { items: lines, delivery: cleanDetails(details), paymentMethod: payment, expectedTotal: total }

    setStatus('sending')
    const result = await placeOrder({ requestId: getRequestId(JSON.stringify(order)), ...order }, orderEndpoint)
    if (result.status !== 'placed') return setStatus(result.status)

    const { name, kind, help } = methods.find((m) => m.id === payment)!
    savePlacedOrder({
      orderNumber: result.orderNumber,
      items: lines,
      subtotal,
      rate,
      city: order.delivery.city,
      payment: { name, kind, help },
    })
    saveDraft(null)
    forgetRequestId()
    if (result.redirectUrl) window.location.assign(result.redirectUrl)
    else navigate(routes.orderConfirmation, { replace: true })
    clear()
  }

  const problem = problems[status as keyof typeof problems]
  const editCart = (
    <button
      type="button"
      onClick={() => setCartOpen(true)}
      className="-my-2.5 py-2.5 text-sm text-rosewood underline underline-offset-4 hover:text-espresso"
    >
      Edit Cart
    </button>
  )

  return (
    <div className="checkout shell grid items-start gap-x-16 pt-8 pb-24 lg:grid-cols-[1fr_24rem] lg:pt-12 xl:gap-x-24">
      <div className="lg:col-span-2">
        <h1 className="font-display text-title">Checkout</h1>
        {preview && <PreviewNote />}
      </div>

      {/* Phones: the order folds away above the form. */}
      <details className="group mt-7 border-y border-rose lg:hidden">
        <summary className="flex list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            Your order ({itemCount})
            <Icon name="plus" size={16} className="text-rosewood transition-transform duration-300 group-open:rotate-45" />
          </span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </summary>
        <div className="pb-6">
          <SummaryItems lines={lines} />
          <p className="mt-4">{editCart}</p>
        </div>
      </details>

      <form ref={form} onSubmit={submit} noValidate className="mt-9 lg:mt-10">
        <h2 className="font-display text-2xl">Delivery</h2>
        <p className="mt-2 mb-6 text-sm text-muted-deep">We deliver to addresses in Pakistan.</p>
        <DeliveryFields details={details} errors={errors} onChange={change} />

        <div className="mt-12">
          <PaymentOptions
            methods={methods}
            value={payment}
            error={paymentError}
            onChange={(id) => {
              setPayment(id)
              if (status !== 'sending') setStatus('idle')
            }}
          />
        </div>

        <div className="mt-10 lg:hidden">
          <SummaryTotals subtotal={subtotal} rate={rate} city={details.city} />
        </div>

        <Button type="submit" disabled={status === 'sending'} className="mt-8 w-full">
          {status === 'sending' ? 'Placing Order…' : 'Place Order'}
        </Button>
        <div role="status" className="mt-4 text-[0.9375rem]">
          {problem && <p className="text-error">{problem}</p>}
          {status === 'previewed' && (
            <p className="border-l-2 border-rosewood pl-3">
              Every detail is filled in correctly. This is a preview, so no order was placed and nothing was sent.
            </p>
          )}
        </div>
        <WhatsAppLink message={cartEnquiry(lines)} label="Need help? Ask us on WhatsApp" className="mt-3" />
      </form>

      <aside aria-label="Your order" className="sticky top-28 mt-10 bg-blush/50 p-7 max-lg:hidden">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-display text-2xl">Your Order</h2>
          {editCart}
        </div>
        <div className="-mr-3 max-h-[42vh] overflow-y-auto pr-3">
          <SummaryItems lines={lines} />
        </div>
        <div className="mt-6 border-t border-rose pt-5">
          <SummaryTotals subtotal={subtotal} rate={rate} city={details.city} />
        </div>
      </aside>
    </div>
  )
}

/** Tells the shop owner what stands between this preview and real orders. */
function PreviewNote() {
  return (
    <div className="mt-5 max-w-[68ch] border-l-2 border-rosewood bg-blush/50 px-5 py-4 text-[0.9375rem] leading-relaxed">
      <p>
        <strong className="font-medium">This is a preview.</strong> You can try the whole form, but no order is placed
        and nothing is sent.
      </p>
      <p className="mt-2 text-sm text-muted-deep">Still needed before orders can open: {checkoutGaps.join(', ')}.</p>
    </div>
  )
}

export function Message({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="shell flex min-h-[62svh] flex-col items-start justify-center py-20">
      <h1 className="font-display text-display max-w-[14ch]">{title}</h1>
      <p className="text-lede mt-6 max-w-[42ch] text-muted-deep">{text}</p>
      {children && <div className="mt-9">{children}</div>}
    </section>
  )
}
