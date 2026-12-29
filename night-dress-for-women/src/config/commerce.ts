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
  /** Shown when the method is chosen, and again after ordering. */
  help: string
}

export const paymentMethods: PaymentMethod[] = [
  { id: 'cod', name: 'Cash on Delivery', kind: 'offline', enabled: false, help: 'Pay in cash when your parcel arrives.' },
  { id: 'card', name: 'Debit or Credit Card', kind: 'gateway', enabled: false, help: 'You will finish paying on our payment provider’s secure page.' },
  { id: 'bank-transfer', name: 'Bank Transfer', kind: 'offline', enabled: false, help: 'Transfer the total to our bank account, using your order number as the reference.' },
  { id: 'easypaisa', name: 'Easypaisa', kind: 'gateway', enabled: false, help: 'You will finish paying with your Easypaisa account.' },
  { id: 'jazzcash', name: 'JazzCash', kind: 'gateway', enabled: false, help: 'You will finish paying with your JazzCash account.' },
]

export interface DeliveryRate {
  /** Whole rupees. `0` is free delivery, `null` is not decided yet. */
  charge: number | null
  /** For example "3 to 5 working days". */
  estimate: string | null
}

export const delivery: { standard: DeliveryRate; cities: Record<string, DeliveryRate> } = {
  standard: { charge: null, estimate: null },
  /** Cities that differ from the standard rate. A `null` here falls back to the standard value. Use the city
   *  name as written in src/data/pakistan.ts. */
  cities: {},
}

/** At or below this many pieces, a size is shown as "Only 2 left". */
export const LOW_STOCK = 3

/** Shown in the homepage strip and on every product page. Fill in `text` once each policy is real. */
export const assurances: { id: 'cod' | 'delivery' | 'payment' | 'support' | 'returns'; title: string; text: string | null }[] = [
  { id: 'cod', title: 'Cash on Delivery', text: null },
  { id: 'delivery', title: 'Delivery Across Pakistan', text: null },
  { id: 'payment', title: 'Secure Payment', text: null },
  { id: 'support', title: 'Customer Support', text: null },
  { id: 'returns', title: 'Returns & Exchanges', text: null },
]
