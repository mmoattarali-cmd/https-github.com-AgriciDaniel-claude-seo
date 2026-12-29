import { delivery, paymentMethods, type DeliveryRate, type PaymentMethod, type PaymentMethodId } from '../config/commerce.ts'
import { site } from '../config/site.ts'
import { provinces } from '../data/pakistan.ts'
import type { CartLine } from '../store/cart-reducer.ts'
import { isValidEmail } from './newsletter.ts'

/**
 * Rules for the checkout page, ready for the form and the backend to share.
 * Nothing here places an order or takes money.
 */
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

/** What the checkout page will send. The backend must look up prices and stock itself. */
export interface OrderRequest {
  items: CartLine[]
  delivery: DeliveryDetails
  paymentMethod: PaymentMethodId
}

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
    if (required && !details[name].trim()) errors[name] = `Enter your ${label.toLowerCase()}.`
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

/** Methods a customer may choose right now. Empty until checkout is switched on. */
export const getPaymentMethods = (checkoutOpen = site.features.checkout): PaymentMethod[] =>
  checkoutOpen ? paymentMethods.filter((m) => m.enabled) : []

export const getDeliveryRate = (city: string): DeliveryRate => delivery.cities[city] ?? delivery.standard
