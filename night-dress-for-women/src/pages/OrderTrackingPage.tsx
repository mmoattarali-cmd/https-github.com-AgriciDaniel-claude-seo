import { Link } from 'react-router'
import { ContactForm } from '@/components/contact/ContactForm'
import { PendingNote } from '@/components/ui/PendingNote'
import { Photo } from '@/components/ui/Photo'
import { courierTrackingUrl } from '@/config/policies'
import { routes } from '@/config/routes'
import { site } from '@/config/site'

/** Orders are looked up by a person, so this page asks for the details and never pretends to know a parcel's status. */
export function OrderTrackingPage() {
  return (
    <section className="shell grid gap-x-20 gap-y-14 pt-10 pb-24 lg:grid-cols-[1fr_24rem] lg:pt-16 lg:pb-36 xl:gap-x-28">
      <div>
        <h1 className="font-display text-display">Order Tracking</h1>
        <p className="text-lede mt-5 max-w-[46ch] text-muted-deep">
          Send us your order number. We will look it up and reply with the latest on your parcel.
        </p>
        <div className="mt-10 lg:mt-12">
          <ContactForm topic="tracking" />
        </div>
      </div>

      <aside className="lg:pt-2">
        <Photo
          name="suit-sage-2"
          sizes="(min-width: 1024px) 384px, 90vw"
          focus="50% 70%"
          className="pocket aspect-[4/3] w-full max-lg:hidden"
        />
        {(courierTrackingUrl || site.demoCatalogue) && (
          <div className="mb-8 lg:mt-9">
            <h2 className="font-display text-2xl">Have a Courier Number?</h2>
            {courierTrackingUrl ? (
              <p className="mt-3 leading-relaxed text-muted-deep">
                If we gave you a tracking number, you can follow the parcel on{' '}
                <a href={courierTrackingUrl} target="_blank" rel="noopener" className="link-line text-rosewood">
                  the courier’s website
                </a>
                .
              </p>
            ) : (
              <PendingNote className="mt-3">a link to your courier’s tracking page will appear here.</PendingNote>
            )}
          </div>
        )}
        <h2 className="font-display text-2xl lg:mt-9">Lost Your Order Number?</h2>
        <p className="mt-3 leading-relaxed text-muted-deep">
          <Link to={routes.contact} className="link-line text-rosewood">
            Contact us
          </Link>{' '}
          with the name and mobile number you used for the order.
        </p>
      </aside>
    </section>
  )
}
