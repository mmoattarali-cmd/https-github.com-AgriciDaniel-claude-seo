import type { Policy } from '@/config/policies'
import { site } from '@/config/site'
import { PendingNote } from './PendingNote'

/** Questions with the shop's own answers. Undecided ones are marked in the demo and left out of a real site. */
export function PolicyList({ policies }: { policies: Policy[] }) {
  return (
    <dl className="divide-y divide-rose border-y border-rose">
      {getShownPolicies(policies).map((p) => (
        <div key={p.question} className="grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[14rem_1fr]">
          <dt className="font-medium">{p.question}</dt>
          <dd className="max-w-[56ch] leading-relaxed text-muted-deep">
            {p.answer ?? <PendingNote>{p.needed}</PendingNote>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export const getShownPolicies = (policies: Policy[]) => policies.filter((p) => p.answer || site.demoCatalogue)
