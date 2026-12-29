import { site } from '../config/site.ts'
import { whatsappLink } from './whatsapp.ts'

export const topics = [
  { id: 'style', label: 'A style or a size' },
  { id: 'order', label: 'An order I placed' },
  { id: 'delivery', label: 'Delivery or payment' },
  { id: 'other', label: 'Something else' },
] as const

export interface Enquiry {
  name: string
  topic: string
  /** Only asked for when the topic is an order. */
  orderNumber: string
  message: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const emptyEnquiry: Enquiry = { name: '', topic: '', orderNumber: '', message: '' }

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (!enquiry.name.trim()) errors.name = 'Enter your name.'
  if (!topics.some((t) => t.id === enquiry.topic)) errors.topic = 'Choose what it is about.'
  if (!enquiry.message.trim()) errors.message = 'Write your message.'
  return errors
}

/** The enquiry as one message, ready for WhatsApp or email. */
export function enquiryText({ name, topic, orderNumber, message }: Enquiry): string {
  const about = topics.find((t) => t.id === topic)?.label
  return [
    `Hello ${site.name}, this is ${name.trim()}.`,
    about && `About: ${about}`,
    topic === 'order' && orderNumber.trim() && `Order number: ${orderNumber.trim()}`,
    '',
    message.trim(),
  ]
    .filter((line) => line !== false && line !== undefined)
    .join('\n')
}

/** Link that opens a new email with the message filled in, or null without an address. */
export function emailLink(subject: string, body: string, email: string | null = site.contact.email): string | null {
  if (!email) return null
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
}

export type Channel = 'whatsapp' | 'email'

export function enquiryLink(channel: Channel, enquiry: Enquiry): string | null {
  const text = enquiryText(enquiry)
  if (channel === 'whatsapp') return whatsappLink(text)
  const about = topics.find((t) => t.id === enquiry.topic)?.label ?? 'A question'
  return emailLink(`${about} (${enquiry.name.trim()})`, text)
}

/** 923001234567 becomes +92 300 1234567. Other countries only get the plus sign. */
export function formatPhone(number: string): string {
  const digits = number.replace(/\D/g, '')
  return digits.replace(/^92(\d{3})(\d{7})$/, '92 $1 $2').replace(/^/, '+')
}

export interface ContactDetail {
  label: string
  /** `null` until it is filled in in src/config/site.ts. */
  value: string | null
  href?: string
}

export function getContactDetails(contact: typeof site.contact = site.contact): ContactDetail[] {
  const { email, phone, whatsapp, address } = contact
  return [
    {
      label: 'WhatsApp',
      value: whatsapp && formatPhone(whatsapp),
      href: whatsappLink(`Hello ${site.name}, I have a question.`, whatsapp) ?? undefined,
    },
    { label: 'Email', value: email, href: email ? `mailto:${email}` : undefined },
    { label: 'Phone', value: phone, href: phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined },
    { label: 'Address', value: address },
  ]
}

/** True once customers have at least one real way to reach the shop. */
export const canBeContacted = getContactDetails().some((d) => d.href)
