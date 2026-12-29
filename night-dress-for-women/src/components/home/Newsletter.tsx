import { NewsletterForm } from '@/components/ui/NewsletterForm'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="bg-rose">
      <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-end lg:gap-20 lg:py-24">
        <div>
          <SectionHeading id="newsletter-title" title="A Little Something for Your Inbox." />
          <p className="text-lede mt-4 max-w-[42ch]">
            Be the first to hear about new arrivals, collection updates, and brand news.
          </p>
        </div>
        <NewsletterForm label="Your email address" />
      </div>
    </section>
  )
}
