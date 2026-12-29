import { useLocation } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { getPage } from '@/lib/seo'
import { WhatsAppLink } from '@/components/ui/WhatsApp'
import { generalEnquiry } from '@/lib/whatsapp'
import { routes } from '@/config/routes'

/**
 * Stands in for every planned page, so no link on the homepage is a dead end.
 * Build the real page, then swap it in for its route in App.tsx.
 */
export function ComingNextPage() {
  const { pathname } = useLocation()
  const page = getPage(pathname)
  const title = page.type === 'planned' ? page.title : null
  return (
    <section className="shell flex min-h-[62svh] flex-col items-start justify-center py-20">
      <h1 className="font-display text-display max-w-[14ch]">{title ?? 'We can’t find that page.'}</h1>
      <p className="text-lede mt-6 max-w-[42ch] text-muted-deep">
        {title
          ? 'This page is part of the next stage of the site. For now, the shop is ready to explore.'
          : 'The link may be old or mistyped. The homepage is a good place to start again.'}
      </p>
      <ButtonLink to={title ? routes.shop : routes.home} className="mt-9">
        {title ? 'Browse the Shop' : 'Back to Home'}
      </ButtonLink>
      {title === 'Contact Us' && (
        <div className="mt-6">
          <WhatsAppLink message={generalEnquiry} label="Chat with us on WhatsApp" />
        </div>
      )}
    </section>
  )
}
