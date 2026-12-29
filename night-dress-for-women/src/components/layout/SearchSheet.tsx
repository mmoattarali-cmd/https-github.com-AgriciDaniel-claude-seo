import { useId, useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'
import { Sheet, SheetClose } from '@/components/ui/Sheet'
import { routes } from '@/config/routes'
import { getCategories, searchCatalog } from '@/lib/catalog'
import { formatPrice } from '@/lib/money'

export function SearchSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputId = useId()
  const { products, categories } = searchCatalog(query)
  const searching = query.trim() !== ''
  const found = products.length + categories.length
  const shownCategories = categories.length > 0 ? categories : getCategories()

  return (
    <Sheet open={open} onClose={onClose} side="top" label="Search">
      <div className="shell py-6 lg:py-10">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center gap-3 border-b border-rosewood">
          <Icon name="search" className="shrink-0 text-rosewood" />
          <label htmlFor={inputId} className="sr-only">
            Search nightwear
          </label>
          <input
            id={inputId}
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              // Browsers use the first Escape to clear a search field. Close the sheet straight away instead.
              if (e.key !== 'Escape') return
              e.preventDefault()
              onClose()
            }}
            placeholder="Search robes, gowns, sets"
            className="font-display min-w-0 flex-1 bg-transparent py-3 text-2xl outline-none placeholder:text-muted lg:text-4xl [&::-webkit-search-cancel-button]:hidden"
          />
          <SheetClose onClose={onClose} className="-mr-2 shrink-0" />
        </form>

        <p role="status" className="mt-6 text-sm text-muted-deep">
          {!searching && 'Browse by category, or start typing.'}
          {searching && found === 0 && `Nothing matches “${query.trim()}”. Try a colour or one of these categories.`}
          {searching && found > 0 && `${found} ${found === 1 ? 'result' : 'results'}`}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {shownCategories.map((c) => (
            <li key={c.slug}>
              <Link
                to={routes.category(c.slug)}
                onClick={onClose}
                className="block rounded-[3px] border border-rose px-4 py-2.5 text-[0.9375rem] transition-colors hover:border-rosewood hover:bg-blush"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>

        {products.length > 0 && (
          <ul className="mt-8 grid gap-x-8 gap-y-5 pb-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((p) => (
              <li key={p.id}>
                <Link to={routes.product(p.slug)} onClick={onClose} className="group flex items-center gap-4">
                  <Photo
                    name={p.colors[0].images[0]}
                    alt=""
                    sizes="72px"
                    className="aspect-[3/4] w-18 shrink-0 rounded-b-xl"
                  />
                  <span>
                    <span className="block group-hover:text-rosewood">{p.name}</span>
                    <span className="mt-0.5 block text-sm text-muted-deep">
                      {formatPrice(p.price)}
                      {p.isSample && ', sample'}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Sheet>
  )
}
