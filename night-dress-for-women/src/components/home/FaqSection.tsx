import { Link } from 'react-router'
import { FaqList } from '@/components/ui/FaqList'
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
        <FaqList faqs={faqs} />
      </div>
    </section>
  )
}
