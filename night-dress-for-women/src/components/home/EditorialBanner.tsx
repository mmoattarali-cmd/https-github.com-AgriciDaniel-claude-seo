import { ButtonLink } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { routes } from '@/config/routes'

export function EditorialBanner() {
  return (
    <section aria-labelledby="editorial-title" className="relative overflow-hidden bg-ivory">
      {/* Multiplying over ivory warms the photo's cool wall to match the palette. */}
      <Photo
        name="editorial"
        sizes="(min-width: 640px) 100vw, 160vw"
        focus="32% 60%"
        className="aspect-square w-full mix-blend-multiply sm:aspect-[16/10] lg:aspect-[16/9] lg:max-h-[56rem]"
      />
      <div className="shell inset-0 flex items-center justify-end max-lg:pt-10 max-lg:pb-16 lg:absolute lg:pb-[14%]">
        <div className="w-full lg:w-[43%]">
          <h2 id="editorial-title" className="font-display text-hero">
            Slow Down. <br className="sm:max-lg:hidden" />
            Unwind. <br />
            Feel Beautiful.
          </h2>
          <p className="text-lede mt-5 max-w-[34ch]">
            Because the little moments you spend with yourself deserve comfort and style.
          </p>
          <ButtonLink to={routes.shop} className="mt-8">
            Explore the Collection
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
