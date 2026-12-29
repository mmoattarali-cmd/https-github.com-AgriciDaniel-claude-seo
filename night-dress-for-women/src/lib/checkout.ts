import { delivery, paymentMethods, type DeliveryRate, type PaymentMethod } from '../config/commerce.ts'
import { site } from '../config/site.ts'
import { provinces } from '../data/pakistan.ts'
import { isValidEmail } from './newsletter.ts'

/** Rules for the checkout page, written so a backend can share them. Sending orders is in orders.ts. */
export interface DeliveryDetails {
  fullName: string
  mobile: string
  email: string
  province: string
  city: string
  area: string
  address: string
  postalCode: string
  notes: string
}

export interface CheckoutField {
  name: keyof DeliveryDetails
  label: string
  required: boolean
  /** Value for the HTML autocomplete attribute. */
  autoComplete?: string
}

/** Fields in the order the checkout form shows them. */
export const checkoutFields: CheckoutField[] = [
  { name: 'fullName', label: 'Full Name', required: true, autoComplete: 'name' },
  { name: 'mobile', label: 'Mobile Number', required: true, autoComplete: 'tel' },
  { name: 'email', label: 'Email Address', required: false, autoComplete: 'email' },
  { name: 'province', label: 'Province', required: true, autoComplete: 'address-level1' },
  { name: 'city', label: 'City', required: true, autoComplete: 'address-level2' },
  { name: 'area', label: 'Area', required: true, autoComplete: 'address-level3' },
  { name: 'address', label: 'Complete Street Address', required: true, autoComplete: 'street-address' },
  { name: 'postalCode', label: 'Postal Code', required: false, autoComplete: 'postal-code' },
  { name: 'notes', label: 'Order Notes', required: false },
]

/** Turns 0300 1234567, +92 300 1234567 or 0092... into 923001234567, or null if it is not a Pakistani mobile. */
export function normaliseMobile(input: string): string | null {
  const digits = input.replace(/[\s()+-]/g, '')
  const match = /^(?:0092|92|0)?(3\d{9})$/.exec(digits)
  return match ? `92${match[1]}` : null
}

export type DeliveryErrors = Partial<Record<keyof DeliveryDetails, string>>

export function validateDelivery(details: DeliveryDetails): DeliveryErrors {
  const errors: DeliveryErrors = {}
  for (const { name, label, required } of checkoutFields) {
    if (required && !details[name].trim()) errors[name] = `${name === 'province' ? 'Choose' : 'Enter'} your ${label.toLowerCase()}.`
  }
  if (!errors.mobile && !normaliseMobile(details.mobile)) {
    errors.mobile = 'Enter a Pakistani mobile number, like 03XX XXXXXXX.'
  }
  if (details.email.trim() && !isValidEmail(details.email)) {
    errors.email = 'Enter an email address like name@example.com, or leave this empty.'
  }
  if (!errors.province && !provinces.some((p) => p.name === details.province)) {
    errors.province = 'Choose your province from the list.'
  }
  if (details.postalCode.trim() && !/^\d{5}$/.test(details.postalCode.trim())) {
    errors.postalCode = 'Postal codes have 5 digits. You can leave this empty.'
  }
  return errors
}

export const emptyDetails = Object.fromEntries(checkoutFields.map((f) => [f.name, ''])) as unknown as DeliveryDetails

/** Tidies details for sending: no stray spaces, and the mobile number in one format. */
export function cleanDetails(details: DeliveryDetails): DeliveryDetails {
  const trimmed = Object.fromEntries(
    Object.entries(details).map(([key, value]) => [key, value.trim()]),
  ) as unknown as DeliveryDetails
  return { ...trimmed, mobile: normaliseMobile(details.mobile) ?? trimmed.mobile }
}

/** Address of the order system, set with VITE_ORDER_ENDPOINT. */
export const orderEndpoint: string | undefined = import.meta.env?.VITE_ORDER_ENDPOINT

interface CheckoutSetup {
  demoCatalogue: boolean
  endpoint: string | undefined
  methods: PaymentMethod[]
  charge: number | null
}

/** Everything that still has to be in place before a real order can be taken. */
export function getCheckoutGaps({ demoCatalogue, endpoint, methods, charge }: CheckoutSetup): string[] {
  return [
    demoCatalogue && 'your real products',
    !endpoint && 'an order system to receive orders',
    !methods.some((m) => m.enabled) && 'at least one working payment method',
    charge === null && 'your delivery charge',
  ].filter((gap) => gap !== false)
}

export const checkoutGaps = getCheckoutGaps({
  demoCatalogue: site.demoCatalogue,
  endpoint: orderEndpoint,
  methods: paymentMethods,
  charge: delivery.standard.charge,
})

export type CheckoutStatus = 'open' | 'preview' | 'closed'

/** Open once nothing is missing. Before that it is a preview on the demo site, and closed on a real one. */
export const checkoutStatus: CheckoutStatus =
  checkoutGaps.length === 0 ? 'open' : site.demoCatalogue ? 'preview' : 'closed'

/** Methods to offer: only working ones, except in the preview, which shows them all. */
export const getPaymentMethods = (status: CheckoutStatus = checkoutStatus): PaymentMethod[] =>
  status === 'preview' ? paymentMethods : status === 'open' ? paymentMethods.filter((m) => m.enabled) : []

export function getDeliveryRate(city: string, rates = delivery): DeliveryRate {
  const own = Object.hasOwn(rates.cities, city) ? rates.cities[city] : undefined
  return {
    charge: own?.charge ?? rates.standard.charge,
    estimate: own?.estimate ?? rates.standard.estimate,
  }
}

const DRAFT_KEY = 'night-dress-checkout'

/** Keeps a half-filled form for this browser tab, so a reload does not lose it. Pass null to forget it. */
export function saveDraft(details: DeliveryDetails | null) {
  try {
    if (details) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(details))
    else sessionStorage.removeItem(DRAFT_KEY)
  } catch {
    // Storage is blocked or full.
  }
}

export function readDraft(): DeliveryDetails {
  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null') as Record<string, unknown> | null
    const known = checkoutFields.filter((f) => typeof saved?.[f.name] === 'string')
    return { ...emptyDetails, ...Object.fromEntries(known.map((f) => [f.name, saved![f.name]])) }
  } catch {
    return emptyDetails
  }
}
