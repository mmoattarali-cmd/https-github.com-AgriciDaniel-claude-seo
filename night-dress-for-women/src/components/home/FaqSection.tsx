import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { PendingNote } from '@/components/ui/PendingNote'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/config/routes'
import { faqs } from '@/data/faqs'

export function FaqSection() {
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="section">
      <div className="shell grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <SectionHeading id="faqs-title" title="Frequently Asked Questions." />
          <p className="mt-5 text-muted-deep">
            Something else on your mind?{' '}
            <Link to={routes.contact} className="link-line text-rosewood">
              Contact us
            </Link>
          </p>
        </div>
        <div className="border-t border-rose">
          {faqs.map((faq) => (
            <details key={faq.question} name="faqs" className="group border-b border-rose">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg transition-colors hover:text-rosewood [&::-webkit-details-marker]:hidden">
                <h3>{faq.question}</h3>
                <Icon
                  name="plus"
                  size={20}
                  className="shrink-0 text-rosewood transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <div className="max-w-[62ch] pr-10 pb-6">
                <p className="leading-relaxed text-muted-deep">{faq.answer}</p>
                {faq.pending && <PendingNote className="mt-4">{faq.pending}</PendingNote>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
