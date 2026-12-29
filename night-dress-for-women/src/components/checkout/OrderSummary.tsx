import { Photo } from '@/components/ui/Photo'
import type { DeliveryRate } from '@/config/commerce'
import { getProductById } from '@/lib/catalog'
import { formatPrice } from '@/lib/money'
import { lineKey, type CartLine } from '@/store/cart-reducer'

export function SummaryItems({ lines }: { lines: CartLine[] }) {
  return (
    <ul className="space-y-4">
      {lines.map((line) => {
        const product = getProductById(line.productId)
        const color = product?.colors.find((c) => c.id === line.colorId)
        if (!product || !color) return null
        return (
          <li key={lineKey(line)} className="flex gap-4">
            <Photo name={color.images[0]} alt="" sizes="64px" className="aspect-[3/4] w-16 shrink-0 rounded-b-xl" />
            <div className="flex-1 text-[0.9375rem] leading-snug">
              <p>{product.name}</p>
              <p className="mt-1 text-sm text-muted-deep">
                {color.name}, size {line.size}
              </p>
              <p className="mt-1 text-sm text-muted-deep">Quantity {line.quantity}</p>
            </div>
            <p className="text-[0.9375rem] tabular-nums">{formatPrice(product.price * line.quantity)}</p>
          </li>
        )
      })}
    </ul>
  )
}

/** Subtotal, delivery and total. An undecided charge is never shown as free. */
export function SummaryTotals({ subtotal, rate, city }: { subtotal: number; rate: DeliveryRate; city: string }) {
  const { charge, estimate } = rate
  return (
    <dl className="space-y-2.5 text-[0.9375rem]">
      <Row label="Subtotal" value={formatPrice(subtotal)} />
      <Row
        label={city ? `Delivery to ${city}` : 'Delivery'}
        value={charge === null ? 'Charge to be added' : charge === 0 ? 'Free' : formatPrice(charge)}
      />
      {estimate && <Row label="Estimated delivery" value={estimate} />}
      <div className="flex justify-between gap-4 border-t border-rose pt-3 text-lg">
        <dt>{charge === null ? 'Total before delivery' : 'Total'}</dt>
        <dd className="tabular-nums">{formatPrice(subtotal + (charge ?? 0))}</dd>
      </div>
    </dl>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-deep">{label}</dt>
      <dd className="text-right tabular-nums">{value}</dd>
    </div>
  )
}
