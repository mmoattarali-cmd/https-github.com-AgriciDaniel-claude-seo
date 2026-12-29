import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { CartDrawer } from './components/cart/CartDrawer'
import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { QuickView } from './components/product/QuickView'
import { WhatsAppFloat } from './components/ui/WhatsApp'
import { getPage, getSeo } from './lib/seo'
import { AboutPage } from './pages/AboutPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OrderConfirmationPage } from './pages/OrderConfirmationPage'
import { OrderTrackingPage } from './pages/OrderTrackingPage'
import { ProductPage } from './pages/ProductPage'
import { ReturnsPage } from './pages/ReturnsPage'
import { ShippingPage } from './pages/ShippingPage'
import { CategoryPage, ShopPage } from './pages/ShopPage'
import { ShopProvider } from './store/shop'

export function App() {
  usePageChange()
  return (
    <ShopProvider>
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-20 bg-espresso px-4 py-3 text-ivory focus:translate-y-0"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <CurrentPage />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CartDrawer />
      <QuickView />
    </ShopProvider>
  )
}

/** The address decides the page. The same lookup drives titles and the prebuilt HTML. */
function CurrentPage() {
  const page = getPage(useLocation().pathname)
  switch (page.type) {
    case 'home':
      return <HomePage />
    case 'shop':
      return <ShopPage />
    case 'category':
      return <CategoryPage key={page.category.slug} category={page.category} />
    case 'product':
      return <ProductPage key={page.product.id} product={page.product} />
    case 'about':
      return <AboutPage />
    case 'contact':
      return <ContactPage />
    case 'cart':
      return <CartPage />
    case 'checkout':
      return <CheckoutPage />
    case 'confirmation':
      return <OrderConfirmationPage />
    case 'shipping':
      return <ShippingPage />
    case 'returns':
      return <ReturnsPage />
    case 'tracking':
      return <OrderTrackingPage />
    case 'missing':
      return <NotFoundPage />
  }
}

/** Keeps the tab title, robots tag and scroll position right when moving between pages. */
function usePageChange() {
  const { pathname, hash, key } = useLocation()
  const movedBack = useNavigationType() === 'POP'
  const previousPath = useRef(pathname)
  const positions = useRef(new Map<string, number>())

  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description)
    let robots = document.querySelector('meta[name="robots"]')
    if (seo.noindex && !robots) {
      robots = document.head.appendChild(document.createElement('meta'))
      robots.setAttribute('name', 'robots')
    }
    robots?.setAttribute('content', seo.noindex ? 'noindex' : 'index, follow')
  }, [pathname])

  // The browser restores the position on a reload. Between pages, the site does.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const handOver = () => (history.scrollRestoration = 'auto')
    window.addEventListener('pagehide', handOver)
    return () => window.removeEventListener('pagehide', handOver)
  }, [])

  // Back returns to where you were. A new page starts at the top, a filter or colour change stays put.
  useLayoutEffect(() => {
    const samePage = previousPath.current === pathname
    previousPath.current = pathname
    if (movedBack && !samePage) window.scrollTo(0, positions.current.get(key) ?? 0)
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (!samePage) window.scrollTo(0, 0)

    const remember = () => positions.current.set(key, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [pathname, hash, key, movedBack])
}
