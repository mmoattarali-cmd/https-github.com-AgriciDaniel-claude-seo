import { useState } from 'react'
import { PendingNote } from '@/components/ui/PendingNote'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import { howToMeasure, sizeGuide } from '@/data/size-guide'

const measured = sizeGuide.some((row) => row.bust ?? row.waist ?? row.hip)

/** The "Size Guide" link and the sheet it opens. Works anywhere, including inside another sheet. */
export function SizeGuide() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="-my-2.5 py-2.5 text-sm leading-6 text-rosewood underline underline-offset-4 hover:text-espresso">
        Size Guide
      </button>
      <Sheet open={open} onClose={close} side="right" label="Size guide">
        <div className="h-full overflow-y-auto px-6 pt-4 pb-10">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl">Size Guide</h2>
            <SheetClose onClose={close} className="-mr-3" />
          </div>

          <table className="mt-6 w-full text-left text-[0.9375rem] tabular-nums">
            <caption className="pb-3 text-left text-sm text-muted-deep">Body measurements in inches</caption>
            <thead>
              <tr className="border-b border-rosewood">
                {['Size', 'Bust', 'Waist', 'Hip'].map((h) => (
                  <th key={h} scope="col" className="py-2.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeGuide.map((row) => (
                <tr key={row.size} className="border-b border-rose/60">
                  <th scope="row" className="py-3 font-medium">
                    {row.size}
                  </th>
                  {[row.bust, row.waist, row.hip].map((value, i) => (
                    <td key={i} className="py-3">
                      {value ?? <span className="text-muted-deep">To add</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {!measured && (
            <PendingNote className="mt-5">your own garment measurements will go in this table.</PendingNote>
          )}

          <h3 className="font-display mt-10 text-xl">How to measure</h3>
          <dl className="mt-4 space-y-4">
            {howToMeasure.map((m) => (
              <div key={m.part}>
                <dt className="font-medium">{m.part}</dt>
                <dd className="mt-0.5 leading-relaxed text-muted-deep">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Sheet>
    </>
  )
}
