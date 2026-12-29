import { ProductCard } from '@/components/product/ProductCard'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/config/routes'
import { getCollection } from '@/lib/catalog'
import { SampleNote } from './SampleNote'

export function FeaturedProducts() {
  const [lead, ...rest] = getCollection('featured')
  if (!lead) return null

  return (
    <section aria-labelledby="featured-title" className="section pt-0!">
      <div className="shell">
        <div className="gap-12 lg:flex lg:items-end lg:justify-between">
          <SectionHeading id="featured-title" title="Customer Favorites">
            Explore our featured nightwear styles.
          </SectionHeading>
          <SampleNote className="mt-6 lg:mt-0" />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-14 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
          <ProductCard
            product={lead}
            sizes="(min-width: 1024px) 620px, 100vw"
            photoClass="aspect-[4/5] sm:aspect-square lg:aspect-auto lg:flex-[999_1_0%]"
            className="col-span-2 lg:row-span-2"
          />
          {rest.map((product) => (
            <ProductCard key={product.id} product={product} sizes="(min-width: 1024px) 300px, 50vw" />
          ))}
        </div>

        <div className="mt-14 text-center">
          <ButtonLink to={routes.shop} variant="outline">
            View All Products
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
