import type { ReactNode } from 'react'
import type { ImageKey } from '@/data/images.generated'
import { ButtonLink } from './Button'
import { Photo } from './Photo'

/** Reusable closing call to action: a pocket-shaped panel resting on a full-width fabric photo. */
export function CtaPanel({
  id,
  title,
  children,
  action,
  background,
}: {
  id: string
  title: string
  children: ReactNode
  action: { label: string; to: string }
  background: ImageKey
}) {
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden bg-rose">
      <Photo name={background} alt="" sizes="100vw" className="absolute inset-0 -z-10 size-full" />
      <div className="shell flex justify-center pb-20 lg:pb-32">
        <div className="pocket relative w-full max-w-3xl bg-ivory px-6 pt-20 pb-16 text-center sm:px-14 lg:pt-28 lg:pb-20">
          <span aria-hidden="true" className="absolute inset-x-0 top-8 h-[3px] bg-rosewood" />
          <h2 id={id} className="font-display text-display mx-auto max-w-[13ch]">
            {title}
          </h2>
          <p className="text-lede mx-auto mt-6 max-w-[42ch] text-muted-deep">{children}</p>
          <ButtonLink to={action.to} className="mt-9">
            {action.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
