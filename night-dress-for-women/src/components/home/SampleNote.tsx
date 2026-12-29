import { PendingNote } from '@/components/ui/PendingNote'
import { site } from '@/config/site'

/** Shown beside product sections for as long as the catalogue is sample data. */
export function SampleNote({ className = '' }: { className?: string }) {
  if (!site.demoCatalogue) return null
  return (
    <PendingNote className={`max-w-[44ch] ${className}`}>
      sample products and prices, shown to preview the design. They are not real stock.
    </PendingNote>
  )
}
