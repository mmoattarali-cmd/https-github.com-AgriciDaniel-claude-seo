/** Every planned address on the site. Link through these, never with typed-out strings. */
export const routes = {
  home: '/',
  shop: '/shop/',
  category: (slug: string) => `/shop/${slug}/`,
  /** Pass a colour to open the product on it. */
  product: (slug: string, colorId?: string) => `/product/${slug}/${colorId ? `?colour=${colorId}` : ''}`,
  about: '/about-us/',
  contact: '/contact-us/',
  cart: '/cart/',
  checkout: '/checkout/',
  orderConfirmation: '/order-confirmation/',
  shipping: '/shipping-information/',
  returns: '/returns-exchanges/',
  faqs: '/#faqs',
  orderTracking: '/order-tracking/',
} as const

export const mainNav = [
  { label: 'Home', to: routes.home },
  { label: 'Shop', to: routes.shop },
  { label: 'About Us', to: routes.about },
  { label: 'Contact Us', to: routes.contact },
]

export const supportNav = [
  { label: 'Contact Us', to: routes.contact },
  { label: 'Shipping Information', to: routes.shipping },
  { label: 'Returns & Exchanges', to: routes.returns },
  { label: 'FAQs', to: routes.faqs },
  { label: 'Order Tracking', to: routes.orderTracking },
]

/** Pages that are planned but not built. Each one renders the "coming next" page. */
export const plannedPages: { path: string; title: string }[] = [
  { path: routes.about, title: 'About Us' },
  { path: routes.contact, title: 'Contact Us' },
  { path: routes.cart, title: 'Your Cart' },
  { path: routes.checkout, title: 'Checkout' },
  { path: routes.orderConfirmation, title: 'Order Confirmation' },
  { path: routes.shipping, title: 'Shipping Information' },
  { path: routes.returns, title: 'Returns & Exchanges' },
  { path: routes.orderTracking, title: 'Order Tracking' },
]
