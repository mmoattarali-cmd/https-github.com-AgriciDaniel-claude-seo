import { ButtonLink } from '@/components/ui/Button'
import { routes } from '@/config/routes'
import { Message } from './CheckoutPage'

export function NotFoundPage() {
  return (
    <Message
      title="We Can’t Find That Page."
      text="The link may be old or mistyped. The homepage is a good place to start again."
    >
      <ButtonLink to={routes.home}>Back to Home</ButtonLink>
    </Message>
  )
}
