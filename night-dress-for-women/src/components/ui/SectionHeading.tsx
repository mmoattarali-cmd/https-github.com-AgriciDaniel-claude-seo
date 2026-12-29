import type { ReactNode } from 'react'

export function SectionHeading({
  id,
  title,
  children,
  className = '',
}: {
  id?: string
  title: string
  children?: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <h2 id={id} className="font-display text-title max-w-[16ch]">
        {title}
      </h2>
      {children && <p className="text-lede text-muted-deep mt-4 max-w-[46ch]">{children}</p>}
    </div>
  )
}
