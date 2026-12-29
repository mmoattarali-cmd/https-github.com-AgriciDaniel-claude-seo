import { Icon } from '@/components/ui/Icon'
import { PendingNote } from '@/components/ui/PendingNote'
import { assurances } from '@/config/commerce'
import type { Product } from '@/data/types'

/** Fabric, delivery, payment and returns, folded away under the buy buttons. */
export function ProductNotes({ product }: { product: Product }) {
  const rows = [
    { title: 'Fabric & Care', text: product.fabricAndCare, pending: 'fabric content and washing instructions.' },
    ...assurances
      .filter((a) => a.id !== 'support')
      .map((a) => ({ title: a.title, text: a.text, pending: 'your confirmed details will appear here.' })),
  ]
  return (
    <div className="border-t border-rose">
      {rows.map((row) => (
        <details key={row.title} className="group border-b border-rose">
          <summary className="flex list-none items-center justify-between gap-6 py-4 transition-colors hover:text-rosewood [&::-webkit-details-marker]:hidden">
            {row.title}
            <Icon name="plus" size={18} className="shrink-0 text-rosewood transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="pb-5">
            {row.text ? <p className="leading-relaxed text-muted-deep">{row.text}</p> : <PendingNote>{row.pending}</PendingNote>}
          </div>
        </details>
      ))}
    </div>
  )
}
