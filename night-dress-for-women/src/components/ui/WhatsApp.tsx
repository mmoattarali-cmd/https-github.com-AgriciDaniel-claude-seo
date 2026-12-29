import { useState } from 'react'
import { generalEnquiry, whatsappLink } from '@/lib/whatsapp'
import { Icon } from './Icon'
import { PendingNote } from './PendingNote'

/**
 * Opens a WhatsApp chat with `message` filled in. Until a number is set in
 * src/config/site.ts, it explains what is missing instead of opening a dead link.
 */
export function WhatsAppLink({ message, label, className = '' }: { message: string; label: string; className?: string }) {
  const [explained, setExplained] = useState(false)
  const href = whatsappLink(message)
  const look = `inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-rosewood underline-offset-4 hover:underline ${className}`
  const content = (
    <>
      <Icon name="whatsapp" size={22} />
      {label}
    </>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener" className={look}>
        {content}
      </a>
    )
  }
  return (
    <div>
      <button type="button" onClick={() => setExplained(true)} className={look}>
        {content}
      </button>
      <div role="status">{explained && <NumberNeeded className="mt-1" />}</div>
    </div>
  )
}

/** The round button that stays in the corner of every page. */
export function WhatsAppFloat() {
  const [explained, setExplained] = useState(false)
  const href = whatsappLink(generalEnquiry)
  const look =
    'grid size-14 place-items-center rounded-full bg-rosewood text-ivory shadow-[0_4px_18px_rgb(41_35_34/0.28)] ring-2 ring-ivory transition-colors duration-300 hover:bg-espresso'

  return (
    <div className="whatsapp-float fixed right-4 bottom-[calc(1rem+var(--buy-bar,0px))] z-20 flex flex-col items-end gap-3 lg:right-7 lg:bottom-7">
      <div role="status">
        {explained && !href && (
          <div className="w-64 rounded-[3px] border border-rose bg-ivory p-4 shadow-[0_4px_18px_rgb(41_35_34/0.16)]">
            <NumberNeeded />
          </div>
        )}
      </div>
      {href ? (
        <a href={href} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" className={look}>
          <Icon name="whatsapp" size={30} />
        </a>
      ) : (
        <button
          type="button"
          aria-label="Chat with us on WhatsApp"
          aria-expanded={explained}
          onClick={() => setExplained(!explained)}
          className={look}
        >
          <Icon name="whatsapp" size={30} />
        </button>
      )}
    </div>
  )
}

function NumberNeeded({ className = '' }: { className?: string }) {
  return (
    <PendingNote className={className}>
      WhatsApp chat opens here once the business number is added.
    </PendingNote>
  )
}
