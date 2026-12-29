import { Link } from 'react-router'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import { mainNav, routes } from '@/config/routes'
import { getCategories } from '@/lib/catalog'

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} side="left" label="Menu">
      <div className="flex h-full flex-col overflow-y-auto px-6 pt-4 pb-8">
        <SheetClose onClose={onClose} className="-ml-3" />
        <nav aria-label="Mobile" className="mt-6">
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={onClose} className="font-display block py-2.5 text-3xl">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 border-t border-rose pt-6 text-sm text-muted-deep">Shop by category</h2>
          <ul className="mt-2">
            {getCategories().map((c) => (
              <li key={c.slug}>
                <Link to={routes.category(c.slug)} onClick={onClose} className="block py-2.5 text-lg">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Sheet>
  )
}
