import { site } from '../config/site.ts'
import type { CartLine } from '../store/cart-reducer.ts'
import type { Product, ProductColor } from '../data/types.ts'
import { getProductById } from './catalog.ts'

/** Link that opens a WhatsApp chat with a message ready to send, or null without a usable number. */
export function whatsappLink(message: string, number: string | null = site.contact.whatsapp): string | null {
  const digits = number?.replace(/\D/g, '') ?? ''
  // International format has no leading zero: 92 300 1234567, not 0300 1234567.
  if (!/^[1-9]\d{9,14}$/.test(digits)) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export const generalEnquiry = `Hello ${site.name}, I have a question.`

export const productEnquiry = (product: Product, color: ProductColor) =>
  `Hello ${site.name}, I have a question about the ${product.name} in ${color.name}.`

export function cartEnquiry(lines: CartLine[]): string {
  const items = lines.flatMap((line) => {
    const product = getProductById(line.productId)
    const color = product?.colors.find((c) => c.id === line.colorId)
    return product && color ? [`- ${product.name}, ${color.name}, size ${line.size}, quantity ${line.quantity}`] : []
  })
  return [`Hello ${site.name}, I have a question about these items:`, ...items].join('\n')
}
