import { useEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'

interface SheetProps {
  open: boolean
  onClose: () => void
  side: 'left' | 'right' | 'top' | 'center'
  /** Accessible name of the dialog. */
  label: string
  children: ReactNode
}

/**
 * Every overlay on the site: cart, menu, search and quick view. The native
 * modal <dialog> supplies the focus trap, Escape to close and focus return.
 */
export function Sheet({ open, onClose, side, label, children }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`sheet sheet-${side}`}
      onClose={(event) => {
        // A sheet opened from inside this one (the size guide) reports here too. Ignore it.
        if (event.target === event.currentTarget) onClose()
      }}
      onClick={(event) => {
        // The backdrop reports clicks on the dialog element itself.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </dialog>
  )
}

export function SheetClose({ onClose, className = '' }: { onClose: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className={`grid size-11 place-items-center rounded-full transition-colors hover:bg-blush ${className}`}
    >
      <Icon name="close" />
    </button>
  )
}
