import { ContactForm } from '@/components/contact/ContactForm'
import { getShownPolicies, PolicyList } from '@/components/ui/PolicyList'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { returnPolicies } from '@/config/policies'

export function ReturnsPage() {
  const rules = getShownPolicies(returnPolicies)
  return (
    <>
      <section className="shell pt-10 pb-20 lg:pt-16 lg:pb-28">
        <h1 className="font-display text-display">Returns & Exchanges</h1>
        <p className="text-lede mt-5 max-w-[46ch] text-muted-deep">
          Wrong size, or not what you expected?{' '}
          {rules.length > 0 ? 'Read how it works, then send us your order number.' : 'Send us your order number and we will reply.'}
        </p>
        {rules.length > 0 && (
          <div className="mt-10 max-w-4xl lg:mt-14">
            <PolicyList policies={returnPolicies} />
          </div>
        )}
      </section>

      <section aria-labelledby="request-title" className="section bg-blush/50">
        <div className="shell grid gap-x-20 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <SectionHeading id="request-title" title="Ask for a Return or Exchange.">
            Tell us which item it is and what is wrong. For an exchange, add the size or colour you would like.
          </SectionHeading>
          <ContactForm topic="return" />
        </div>
      </section>
    </>
  )
}
