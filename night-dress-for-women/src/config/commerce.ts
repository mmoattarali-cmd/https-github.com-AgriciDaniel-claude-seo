/**
 * How the shop sells in Pakistan. `null` and `enabled: false` mean "not
 * confirmed yet", and the interface says so instead of making a promise.
 * These are the values a backend or admin panel will eventually supply.
 */
export type PaymentMethodId = 'cod' | 'card' | 'bank-transfer' | 'easypaisa' | 'jazzcash'

export interface PaymentMethod {
  id: PaymentMethodId
  name: string
  /** `offline` is settled by the business itself, `gateway` needs an approved payment provider. */
  kind: 'offline' | 'gateway'
  /** Turn on only when the method really works: a live gateway, or staff ready to handle it. */
  enabled: boolean
}

export const paymentMethods: PaymentMethod[] = [
  { id: 'cod', name: 'Cash on Delivery', kind: 'offline', enabled: false },
  { id: 'card', name: 'Debit or Credit Card', kind: 'gateway', enabled: false },
  { id: 'bank-transfer', name: 'Bank Transfer', kind: 'offline', enabled: false },
  { id: 'easypaisa', name: 'Easypaisa', kind: 'gateway', enabled: false },
  { id: 'jazzcash', name: 'JazzCash', kind: 'gateway', enabled: false },
]

export interface DeliveryRate {
  /** Whole rupees. `0` is free delivery, `null` is not decided yet. */
  charge: number | null
  /** For example "3 to 5 working days". */
  estimate: string | null
}

export const delivery: { standard: DeliveryRate; cities: Record<string, DeliveryRate> } = {
  standard: { charge: null, estimate: null },
  /** Cities that differ from the standard rate, by name as written in src/data/pakistan.ts. */
  cities: {},
}

/** At or below this many pieces, a size is shown as "Only 2 left". */
export const LOW_STOCK = 3

/** The reassurance strip on the homepage. Fill in `text` once each policy is real. */
export const assurances: { title: string; text: string | null }[] = [
  { title: 'Cash on Delivery', text: null },
  { title: 'Delivery Across Pakistan', text: null },
  { title: 'Secure Payment', text: null },
  { title: 'Customer Support', text: null },
  { title: 'Returns & Exchanges', text: null },
]
