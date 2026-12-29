import { useSearchParams } from 'react-router'
import { BuyForm } from '@/components/product/BuyForm'
import { ProductNotes } from '@/components/product/ProductNotes'
import { ProductPhotos } from '@/components/product/ProductPhotos'
import { ProductPrice } from '@/components/product/ProductPrice'
import { ProductShelf } from '@/components/product/ProductShelf'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PendingNote } from '@/components/ui/PendingNote'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppLink } from '@/components/ui/WhatsApp'
import type { Product } from '@/data/types'
import { getRelated } from '@/lib/catalog'
import { useHydrated } from '@/lib/use-hydrated'
import { productEnquiry } from '@/lib/whatsapp'

export function ProductPage({ product }: { product: Product }) {
  // The colour lives in the address, so a link can open on it.
  const [params, setParams] = useSearchParams()
  const asked = useHydrated() ? params.get('colour') : null
  const color = product.colors.find((c) => c.id === asked) ?? product.colors[0]

  return (
    <>
      <div className="shell pt-6 lg:pt-8">
        <Breadcrumbs />
      </div>

      <div className="mx-auto mt-5 grid max-w-360 lg:mt-8 lg:grid-cols-[7fr_5fr] lg:gap-14 lg:px-[clamp(1.25rem,5vw,5rem)] xl:gap-20">
        <ProductPhotos key={color.id} images={color.images} />

        <div className="px-[clamp(1.25rem,5vw,5rem)] pt-8 lg:px-0 lg:pt-0">
          <h1 className="font-display text-title">{product.name}</h1>
          <ProductPrice product={product} className="mt-4 text-xl" />
          <p className="mt-5 max-w-[52ch] leading-relaxed text-muted-deep">{product.description}</p>

          <div className="mt-7">
            <BuyForm
              product={product}
              color={color}
              onColorChange={(id) => setParams({ colour: id }, { replace: true })}
              stickyBar
            />
          </div>

          <div className="mt-4">
            <WhatsAppLink message={productEnquiry(product, color)} label="Ask about this style on WhatsApp" />
          </div>
          {product.isSample && (
            <PendingNote className="mt-5">
              this is a sample product. Its name, price, sizes and stock stand in for your real catalogue.
            </PendingNote>
          )}
          <div className="mt-8">
            <ProductNotes product={product} />
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="section">
        <div className="shell">
          <SectionHeading id="related-title" title="You Might Also Like." />
        </div>
        <div className="mt-10">
          <ProductShelf products={getRelated(product, 4)} />
        </div>
      </section>
    </>
  )
}
