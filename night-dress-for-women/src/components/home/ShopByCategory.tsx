import { Link } from 'react-router'
import { Photo } from '@/components/ui/Photo'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/config/routes'
import { getCategories } from '@/lib/catalog'

/** Tiles with a landscape photo. The order alternates so each column holds one tall and one wide. */
const wide = new Set([1, 3, 5])

/**
 * Pulls the tall middle tile up into the space its wide neighbour leaves:
 * the difference between a 3:4 and a 4:3 photo is 7/12 of the column width.
 */
const lift: Record<number, string> = { 4: 'md:-mt-[58.333%]' }

export function ShopByCategory() {
  return (
    <section id="categories" aria-labelledby="categories-title" className="section">
      <div className="shell">
        <SectionHeading
          id="categories-title"
          title="Find Your Perfect Nightwear."
          className="lg:flex lg:items-end lg:justify-between lg:gap-12"
        >
          Explore women’s night suits, satin nightwear and pajama sets designed for comfort, relaxation, and
          effortless elegance.
        </SectionHeading>
      </div>

      {/* Swipeable shelf on phones; interlocking tall and wide photos from tablet up. */}
      <ul className="shelf mt-10 flex gap-4 px-[clamp(1.25rem,5vw,5rem)] md:mx-auto md:grid md:max-w-360 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:mt-14 lg:gap-x-8">
        {getCategories().map((category, i) => (
          <li key={category.slug} className={`w-[72vw] max-w-80 shrink-0 md:w-auto md:max-w-none ${lift[i] ?? ''}`}>
            <Link to={routes.category(category.slug)} className="group block">
              <div className={`aspect-[3/4] overflow-hidden bg-blush ${wide.has(i) ? 'md:aspect-[4/3]' : ''}`}>
                <Photo
                  name={category.image}
                  alt=""
                  focus={category.focus}
                  sizes="(min-width: 1440px) 420px, (min-width: 768px) 30vw, 72vw"
                  className="size-full transition-transform duration-700 ease-soft group-hover:scale-[1.035]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 md:max-lg:block">
                <h3 className="font-display text-2xl">{category.name}</h3>
                <span className="link-line shrink-0 text-[0.9375rem] text-rosewood">
                  Shop Now<span className="sr-only">: {category.name}</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
