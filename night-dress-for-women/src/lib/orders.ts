import type { DeliveryRate, PaymentMethod, PaymentMethodId } from '../config/commerce.ts'
import type { CartLine } from '../store/cart-reducer.ts'
import type { DeliveryDetails } from './checkout.ts'

/** What checkout sends. The order system must look up prices, stock and delivery charges itself. */
export interface OrderRequest {
  /** The same for every retry of one order, so the order system can ignore repeats. */
  requestId: string
  items: CartLine[]
  delivery: DeliveryDetails
  paymentMethod: PaymentMethodId
  /** Total the customer saw, in rupees. If it no longer matches, answer 409 instead of charging another amount. */
  expectedTotal: number
}

export type OrderResult =
  /** `redirectUrl` is the payment provider's page, for methods paid online. */
  | { status: 'placed'; orderNumber: string; redirectUrl?: string }
  /** No order system is set up. */
  | { status: 'not-connected' }
  /** A price or stock level is out of date. Nothing was ordered. */
  | { status: 'changed' }
  /** The order system refused it. Nothing was ordered. */
  | { status: 'rejected' }
  /** No clear answer, so the order may or may not exist. */
  | { status: 'unconfirmed' }

/** Sends an order. It only reports success when the order system returns an order number. */
export async function placeOrder(order: OrderRequest, endpoint: string | undefined): Promise<OrderResult> {
  if (!endpoint) return { status: 'not-connected' }
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      // JSON sent as plain text: browsers ask permission before sending the JSON type to another
      // domain, and Google Apps Script cannot answer that question.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(order),
      signal: AbortSignal.timeout(30_000),
    })
    if (response.status === 409) return { status: 'changed' }
    if (response.status >= 400 && response.status < 500) return { status: 'rejected' }
    if (!response.ok) return { status: 'unconfirmed' }

    const body = (await response.json()) as { orderNumber?: unknown; redirectUrl?: unknown; error?: unknown } | null
    // Apps Script can only answer 200, so it names the problem instead.
    if (body?.error === 'changed' || body?.error === 'rejected') return { status: body.error }
    if (typeof body?.orderNumber !== 'string' || !body.orderNumber) return { status: 'unconfirmed' }
    const { orderNumber, redirectUrl } = body
    return typeof redirectUrl === 'string' && redirectUrl.startsWith('https://')
      ? { status: 'placed', orderNumber, redirectUrl }
      : { status: 'placed', orderNumber }
  } catch {
    return { status: 'unconfirmed' }
  }
}

/** Random id that also works on plain http, where crypto.randomUUID is missing. */
export const newRequestId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('')

const ATTEMPT_KEY = 'night-dress-order-attempt'
let attempt = { contents: '', id: '' }

/**
 * Trying the same order again reuses its id, even after a reload, so an unclear answer cannot
 * turn into two orders. Changing anything makes it a new order.
 */
export function getRequestId(contents: string): string {
  try {
    const saved = JSON.parse(sessionStorage.getItem(ATTEMPT_KEY) ?? 'null') as typeof attempt | null
    if (typeof saved?.id === 'string' && typeof saved.contents === 'string') attempt = saved
  } catch {
    // Storage is blocked: the id then lasts until the page is reloaded.
  }
  if (!attempt.id || attempt.contents !== contents) attempt = { contents, id: newRequestId() }
  try {
    sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempt))
  } catch {
    // As above.
  }
  return attempt.id
}

export function forgetRequestId() {
  attempt = { contents: '', id: '' }
  try {
    sessionStorage.removeItem(ATTEMPT_KEY)
  } catch {
    // Nothing was saved.
  }
}

/** What the confirmation page shows. Kept for this browser tab only, without the street address or phone number. */
export interface PlacedOrder {
  orderNumber: string
  items: CartLine[]
  subtotal: number
  /** Delivery charge and estimate, as shown when the order was placed. */
  rate: DeliveryRate
  city: string
  payment: Pick<PaymentMethod, 'name' | 'kind' | 'help'>
}

const KEY = 'night-dress-last-order'

export function savePlacedOrder(order: PlacedOrder) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(order))
  } catch {
    // Storage is blocked: the confirmation page then has no details to show.
  }
}

export function readPlacedOrder(): PlacedOrder | null {
  try {
    const order = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as PlacedOrder | null
    return typeof order?.orderNumber === 'string' && Array.isArray(order.items) && order.payment && order.rate ? order : null
  } catch {
    return null
  }
}
