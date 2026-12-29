import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { CartDrawer } from './components/cart/CartDrawer'
import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { QuickView } from './components/product/QuickView'
import { WhatsAppFloat } from './components/ui/WhatsApp'
import { getSeo } from './lib/seo'
import { ComingNextPage } from './pages/ComingNextPage'
import { HomePage } from './pages/HomePage'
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
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<ComingNextPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
      <CartDrawer />
      <QuickView />
    </ShopProvider>
  )
}

/** Keeps the tab title, robots tag and scroll position right when moving between pages. */
function usePageChange() {
  const { pathname, hash, key } = useLocation()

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

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (key !== 'default') window.scrollTo(0, 0)
  }, [pathname, hash, key])
}
