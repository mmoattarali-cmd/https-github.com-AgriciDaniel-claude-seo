export interface CartLine {
  productId: string
  colorId: string
  size: string
  quantity: number
}

export type CartVariant = Omit<CartLine, 'quantity'>

export type CartAction =
  | { type: 'add'; variant: CartVariant; quantity: number; stock: number }
  | { type: 'setQuantity'; variant: CartVariant; quantity: number; stock: number }
  | { type: 'remove'; variant: CartVariant }
  | { type: 'restore'; lines: CartLine[] }

export const MAX_PER_LINE = 10

export const lineKey = (v: CartVariant) => `${v.productId}|${v.colorId}|${v.size}`

/** Most a customer can hold of one variant: the shop's limit or the stock, whichever is lower. */
export const maxQuantity = (stock: number) => Math.min(MAX_PER_LINE, stock)

const clamp = (n: number, stock: number) => Math.min(maxQuantity(stock), Math.max(1, Math.trunc(n)))

export function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  if (action.type === 'restore') return action.lines

  const key = lineKey(action.variant)
  switch (action.type) {
    case 'add':
      if (action.stock < 1) return lines
      return lines.some((l) => lineKey(l) === key)
        ? lines.map((l) =>
            lineKey(l) === key ? { ...l, quantity: clamp(l.quantity + action.quantity, action.stock) } : l,
          )
        : [...lines, { ...action.variant, quantity: clamp(action.quantity, action.stock) }]
    case 'setQuantity':
      return lines.map((l) => (lineKey(l) === key ? { ...l, quantity: clamp(action.quantity, action.stock) } : l))
    case 'remove':
      return lines.filter((l) => lineKey(l) !== key)
  }
}

export const countItems = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.quantity, 0)

/** Reads a saved cart, dropping anything malformed, sold out or no longer in the catalogue. */
export function parseSavedCart(json: string | null, stockOf: (v: CartVariant) => number): CartLine[] {
  if (!json) return []
  try {
    const value: unknown = JSON.parse(json)
    if (!Array.isArray(value)) return []
    return value
      .filter(
        (l): l is CartLine =>
          typeof l?.productId === 'string' &&
          typeof l?.colorId === 'string' &&
          typeof l?.size === 'string' &&
          Number.isFinite(l?.quantity) &&
          stockOf(l) > 0,
      )
      .map(({ productId, colorId, size, quantity }) => ({
        productId,
        colorId,
        size,
        quantity: clamp(quantity, stockOf({ productId, colorId, size })),
      }))
  } catch {
    return []
  }
}
