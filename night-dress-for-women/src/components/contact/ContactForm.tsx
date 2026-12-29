import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { SelectField, TextArea, TextField } from '@/components/ui/FormFields'
import { PendingNote } from '@/components/ui/PendingNote'
import { site } from '@/config/site'
import {
  emptyEnquiry,
  enquiryLink,
  needsMessage,
  orderNumberRule,
  topics,
  validateEnquiry,
  type Channel,
  type Enquiry,
  type Topic,
} from '@/lib/contact'
import { readPlacedOrder } from '@/lib/orders'

const names: Record<Channel, string> = { whatsapp: 'WhatsApp', email: 'your email app' }

/** On a real site only working channels are offered. The demo shows both, and explains what is missing. */
const channels = (['whatsapp', 'email'] as const).filter(
  (channel) => site.demoCatalogue || (channel === 'whatsapp' ? site.contact.whatsapp : site.contact.email),
)

/**
 * Writes the message for WhatsApp or email and opens it there. The customer presses send in that app.
 * With a `topic`, the form is only about that and does not ask.
 */
export function ContactForm({ topic }: { topic?: Topic }) {
  const form = useRef<HTMLFormElement>(null)
  const [enquiry, setEnquiry] = useState<Enquiry>({ ...emptyEnquiry, topic: topic ?? '' })
  const [checked, setChecked] = useState(false)
  const [result, setResult] = useState<{ channel: Channel; href: string | null } | null>(null)
  const orderNumber = orderNumberRule(enquiry.topic)

  // Someone who has just ordered does not have to copy the number.
  useEffect(() => {
    const placed = readPlacedOrder()
    if (placed) setEnquiry((e) => ({ ...e, orderNumber: e.orderNumber || placed.orderNumber }))
  }, [])

  const errors = checked ? validateEnquiry(enquiry) : {}

  const bind = (name: keyof Enquiry) => ({
    name,
    value: enquiry[name],
    error: errors[name],
    onChange: (value: string) => {
      setEnquiry({ ...enquiry, [name]: value })
      setResult(null)
    },
  })

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setChecked(true)
    const [firstError] = Object.keys(validateEnquiry(enquiry))
    if (firstError) {
      setResult(null)
      const control = form.current?.elements.namedItem(firstError)
      if (control instanceof HTMLElement) control.focus()
      return
    }
    // Pressing Enter in a field uses the first button.
    const pressed = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const channel: Channel = pressed?.value === 'email' ? 'email' : (channels[0] ?? 'whatsapp')
    const href = enquiryLink(channel, enquiry)
    setResult({ channel, href })
    if (!href) return
    if (channel === 'whatsapp') window.open(href, '_blank', 'noopener')
    else window.location.href = href
  }

  if (channels.length === 0) return null

  return (
    <form ref={form} onSubmit={submit} noValidate className="contact-form grid gap-5 sm:grid-cols-2">
      <TextField {...bind('name')} label="Your Name" required autoComplete="name" maxLength={100} />
      {!topic && (
        <SelectField {...bind('topic')} label="What is it about?" required>
          <option value="">Choose one</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </SelectField>
      )}
      {orderNumber && (
        <TextField
          {...bind('orderNumber')}
          label="Order Number"
          required={orderNumber === 'required'}
          hint="You will find it on your order confirmation"
          maxLength={40}
          className={topic ? '' : 'sm:col-span-2'}
        />
      )}
      {needsMessage(enquiry.topic) && (
        <TextArea {...bind('message')} label="Your Message" required maxLength={1000} rows={6} className="sm:col-span-2" />
      )}

      <div className="sm:col-span-2">
        <div className="flex flex-wrap gap-3">
          {channels.map((channel, i) => (
            <Button
              key={channel}
              type="submit"
              value={channel}
              variant={i === 0 ? 'solid' : 'outline'}
              className="max-sm:w-full"
            >
              {channel === 'whatsapp' ? 'Send on WhatsApp' : 'Send by Email'}
            </Button>
          ))}
        </div>
        <div role="status" className="mt-4 text-[0.9375rem] leading-relaxed">
          {result?.href && (
            <p className="border-l-2 border-rosewood pl-3">
              Your message is ready in {names[result.channel]}. Press send there to reach us. Nothing opened?{' '}
              <a
                href={result.href}
                {...(result.channel === 'whatsapp' && { target: '_blank', rel: 'noopener' })}
                className="link-line text-rosewood"
              >
                Open it again
              </a>
            </p>
          )}
          {result && !result.href && (
            <PendingNote>
              {result.channel === 'whatsapp' ? 'the WhatsApp number' : 'the email address'} is still to be added, so
              your message was not sent.
            </PendingNote>
          )}
          {!result && (
            <p className="text-sm text-muted-deep">
              Your message opens in WhatsApp or your email app, where you press send.
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
