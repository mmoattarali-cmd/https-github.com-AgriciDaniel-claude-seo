import { useState } from 'react'
import { NavLink } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { mainNav } from '@/config/routes'
import { site } from '@/config/site'
import { useShop } from '@/store/shop'
import { Logo } from './Logo'
import { MobileNav } from './MobileNav'
import { SearchSheet } from './SearchSheet'

const iconButton =
  'grid size-11 place-items-center rounded-full transition-colors duration-300 hover:bg-blush'

export function Header() {
  const { itemCount, setCartOpen } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-rose/50 bg-ivory">
      <div className="shell grid h-18 grid-cols-[1fr_auto_1fr] items-center lg:h-21">
        <div className="flex items-center">
          <button
            type="button"
            className={`${iconButton} -ml-3 lg:hidden`}
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <Logo className="max-lg:hidden" />
        </div>

        <div>
          <Logo className="lg:hidden" />
          <nav aria-label="Main" className="max-lg:hidden">
            <ul className="flex gap-10 xl:gap-12">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className="block border-b border-transparent py-2 text-[0.9375rem] transition-colors duration-300 hover:border-rosewood hover:text-rosewood aria-[current=page]:border-rosewood"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="-mr-3 flex items-center justify-end lg:gap-1">
          <button type="button" className={iconButton} aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Icon name="search" />
          </button>
          {site.features.accounts && (
            <button type="button" className={`${iconButton} max-sm:hidden`} aria-label="Account">
              <Icon name="account" />
            </button>
          )}
          <button
            type="button"
            className={`${iconButton} relative`}
            aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            onClick={() => setCartOpen(true)}
          >
            <Icon name="bag" />
            <span
              className={`absolute top-1 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 text-[0.6875rem] leading-none font-medium tabular-nums ${
                itemCount > 0 ? 'bg-rosewood text-ivory' : 'bg-blush text-espresso'
              }`}
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}
