import { BrandStory } from '@/components/home/BrandStory'
import { EditorialBanner } from '@/components/home/EditorialBanner'
import { FaqSection } from '@/components/home/FaqSection'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { Hero } from '@/components/home/Hero'
import { Newsletter } from '@/components/home/Newsletter'
import { ProductShowcase } from '@/components/home/ProductShowcase'
import { ShopByCategory } from '@/components/home/ShopByCategory'
import { SocialGallery } from '@/components/home/SocialGallery'
import { WhyShop } from '@/components/home/WhyShop'
import { CtaPanel } from '@/components/ui/CtaPanel'
import { routes } from '@/config/routes'

export function HomePage() {
  return (
    <>
      <Hero />
      <ShopByCategory />
      <FeaturedProducts />
      <BrandStory />
      <WhyShop />
      <EditorialBanner />
      <ProductShowcase />
      <Newsletter />
      <SocialGallery />
      <FaqSection />
      <CtaPanel
        id="closing-title"
        title="Make Comfort Part of Your Everyday."
        action={{ label: 'Shop Now', to: routes.shop }}
        background="satin"
      >
        Explore nightwear styles that bring together comfort, elegance, and effortless style.
      </CtaPanel>
    </>
  )
}
