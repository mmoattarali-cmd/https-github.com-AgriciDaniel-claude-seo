import { Link } from 'react-router'
import { ContactForm } from '@/components/contact/ContactForm'
import { FaqList } from '@/components/ui/FaqList'
import { Photo } from '@/components/ui/Photo'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import { faqs } from '@/data/faqs'
import { getContactDetails } from '@/lib/contact'

export function ContactPage() {
  const details = [...getContactDetails(), { label: 'Hours', value: site.contact.hours, href: undefined }]
  // Missing details are pointed out while the site is a demo, and simply left out of a real one.
  const shown = details.filter((d) => d.value || site.demoCatalogue)

  return (
    <>
      <section className="shell grid gap-x-20 gap-y-14 pt-10 pb-20 lg:grid-cols-[1fr_24rem] lg:pt-16 lg:pb-32 xl:gap-x-28">
        <div>
          <h1 className="font-display text-display">Contact Us</h1>
          <p className="text-lede mt-5 max-w-[46ch] text-muted-deep">
            Not sure about a size, a colour or an order? Tell us what you need and we will help.
          </p>
          <div className="mt-10 lg:mt-12">
            <ContactForm />
          </div>
        </div>

        <aside aria-labelledby="reach-title" className="lg:pt-2">
          <Photo
            name="social-5"
            sizes="(min-width: 1024px) 384px, 90vw"
            focus="50% 62%"
            className="pocket aspect-[4/3] w-full max-lg:hidden"
          />
          <h2 id="reach-title" className="font-display text-2xl lg:mt-9">
            Reach Us Directly
          </h2>
          <dl className="mt-4 divide-y divide-rose/60 border-y border-rose">
            {shown.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="font-medium">{d.label}</dt>
                <dd className="text-right text-[0.9375rem] [overflow-wrap:anywhere]">
                  {d.value === null ? (
                    <span className="text-sm text-muted-deep">To be added</span>
                  ) : d.href ? (
                    <a href={d.href} className="link-line text-rosewood">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section aria-labelledby="answers-title" className="section bg-blush/50">
        <div className="shell grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <SectionHeading id="answers-title" title="Quick Answers." />
            <p className="mt-5">
              <Link to={routes.faqs} className="link-line text-rosewood">
                See all questions
              </Link>
            </p>
          </div>
          <FaqList faqs={faqs.filter((f) => f.onContactPage)} />
        </div>
      </section>
    </>
  )
}
