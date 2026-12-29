import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router'
import { routes } from '@/config/routes'
import { getCategories } from '@/lib/catalog'

/** All nightwear, then each category. Swipes sideways on small screens. */
export function CategoryNav() {
  const links = [
    { label: 'All', to: routes.shop },
    ...getCategories().map((c) => ({ label: c.name, to: routes.category(c.slug) })),
  ]
  const { pathname } = useLocation()
  const list = useRef<HTMLUListElement>(null)

  // On phones the current category can start off screen: bring it to the middle.
  useEffect(() => {
    const current = list.current?.querySelector<HTMLElement>('[aria-current=page]')
    if (current) list.current!.scrollLeft = current.offsetLeft - (list.current!.clientWidth - current.offsetWidth) / 2
  }, [pathname])

  return (
    <nav aria-label="Categories" className="border-b border-rose">
      <ul ref={list} className="shelf mx-auto flex max-w-360 gap-7 px-[clamp(1.25rem,5vw,5rem)] lg:gap-9">
        {links.map((link) => (
          <li key={link.to} className="shrink-0">
            <NavLink
              to={link.to}
              end
              className="block border-b-2 border-transparent py-3.5 text-[0.9375rem] text-muted-deep transition-colors hover:text-rosewood aria-[current=page]:border-rosewood aria-[current=page]:text-espresso"
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
