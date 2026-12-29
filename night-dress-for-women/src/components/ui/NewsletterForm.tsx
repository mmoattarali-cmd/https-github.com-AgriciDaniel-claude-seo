import { useId, useState, type FormEvent } from 'react'
import { isValidEmail, subscribe, type SubscribeResult } from '@/lib/newsletter'

type Status = 'idle' | 'invalid' | 'sending' | SubscribeResult

const messages: Partial<Record<Status, string>> = {
  invalid: 'Enter an email address like name@example.com.',
  sending: 'Subscribing…',
  subscribed: 'You’re subscribed. Look out for our next note.',
  failed: 'That didn’t go through, so you’re not subscribed yet. Check your connection and try again.',
  'not-connected': 'Our mailing list isn’t open yet, so your email was not saved. Please check back soon.',
}

export function NewsletterForm({ tone = 'light', label }: { tone?: 'light' | 'dark'; label: string }) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const isError = status === 'invalid' || status === 'failed'
  const dark = tone === 'dark'

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!isValidEmail(email)) return setStatus('invalid')
    setStatus('sending')
    const result = await subscribe(email)
    setStatus(result)
    if (result === 'subscribed') setEmail('')
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div
        className={`mt-2 flex border-b transition-colors ${
          isError
            ? dark ? 'border-rose' : 'border-error'
            : dark ? 'border-blush/50 focus-within:border-ivory' : 'border-rosewood/60 focus-within:border-rosewood'
        }`}
      >
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={email}
          aria-invalid={isError}
          aria-describedby={`${id}-status`}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== 'sending') setStatus('idle')
          }}
          className={`min-h-13 min-w-0 flex-1 bg-transparent text-base outline-none ${
            dark ? 'placeholder:text-blush/60' : 'placeholder:text-espresso/70'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`min-h-13 pl-5 font-medium transition-colors ${
            dark ? 'text-ivory hover:text-rose' : 'text-espresso hover:text-rosewood'
          }`}
        >
          Subscribe
        </button>
      </div>
      <p
        id={`${id}-status`}
        role="status"
        className={`mt-3 min-h-[2.5em] text-sm ${isError ? (dark ? 'text-rose' : 'text-error') : ''}`}
      >
        {messages[status]}
      </p>
    </form>
  )
}
