import { ButtonLink } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { routes } from '@/config/routes'

export function BrandStory() {
  return (
    <section aria-labelledby="story-title" className="bg-blush">
      <div className="mx-auto grid max-w-360 lg:grid-cols-12">
        <Photo
          name="story"
          sizes="(min-width: 1440px) 840px, (min-width: 1024px) 58vw, 100vw"
          focus="50% 6%"
          className="aspect-[4/5] w-full sm:aspect-[5/4] lg:col-span-7 lg:aspect-[8/9]"
        />
        <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,5rem)] py-16 lg:col-span-5 lg:py-28 lg:pl-16">
          <h2 id="story-title" className="font-display text-title">
            Made for Your Moments of Comfort.
          </h2>
          <p className="text-lede mt-6 max-w-[44ch] text-espresso/85">
            Night Dress for Women is built around a simple idea: feeling comfortable should also feel
            beautiful. We bring together thoughtfully selected nightwear styles that make relaxing,
            unwinding, and enjoying your personal time feel more special.
          </p>
          <div className="mt-9">
            <ButtonLink to={routes.about}>Get to Know Us</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
