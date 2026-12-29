import { Link } from 'react-router'
import { DeliveryChecker } from '@/components/shipping/DeliveryChecker'
import { getShownPolicies, PolicyList } from '@/components/ui/PolicyList'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { shippingPolicies } from '@/config/policies'
import { routes } from '@/config/routes'
import { site } from '@/config/site'

export function ShippingPage() {
  return (
    <>
      <section className="shell pt-10 pb-20 lg:pt-16 lg:pb-28">
        <h1 className="font-display text-display">Shipping Information</h1>
        <p className="text-lede mt-5 max-w-[46ch] text-muted-deep">
          We deliver to addresses in {site.country}. You always see the delivery charge before you place an order.
        </p>
        <div className="mt-10 lg:mt-14">
          <DeliveryChecker />
        </div>
      </section>

      <section aria-labelledby="shipping-title" className="shell pb-24 lg:pb-36">
        <div className="grid gap-x-20 gap-y-9 lg:grid-cols-[5fr_7fr]">
          <div>
            <SectionHeading id="shipping-title" title="After You Order." />
            <p className="mt-5 max-w-[38ch] leading-relaxed text-muted-deep">
              Your order number appears as soon as the order is placed. Keep it to{' '}
              <Link to={routes.orderTracking} className="link-line text-rosewood">
                ask where your order is
              </Link>{' '}
              or to{' '}
              <Link to={routes.returns} className="link-line text-rosewood">
                return something
              </Link>
              .
            </p>
          </div>
          {getShownPolicies(shippingPolicies).length > 0 && <PolicyList policies={shippingPolicies} />}
        </div>
      </section>
    </>
  )
}
