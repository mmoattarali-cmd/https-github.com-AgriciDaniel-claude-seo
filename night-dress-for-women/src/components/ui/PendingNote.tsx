import type { ReactNode } from 'react'

/** Marks content the business still has to supply. Search for this component before launch. */
export function PendingNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`border-l-2 border-rose pl-3 text-sm text-muted-deep ${className}`}>
      <span className="font-medium text-rosewood">Placeholder: </span>
      {children}
    </p>
  )
}
