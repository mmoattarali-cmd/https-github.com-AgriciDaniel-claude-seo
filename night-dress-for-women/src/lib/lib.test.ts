import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { getCategories, getCategory, getCollection, getProductBySlug, getProducts, getProductsIn, getRelated, getStock, isSoldOut, searchCatalog } from './catalog.ts'
import { checkoutStatus, cleanDetails, emptyDetails, getCheckoutGaps, getDeliveryRate, getPaymentMethods, normaliseMobile, validateDelivery } from './checkout.ts'
import { emailLink, emptyEnquiry, enquiryLink, enquiryText, formatPhone, getContactDetails, validateEnquiry } from './contact.ts'
import { newRequestId, placeOrder, type OrderRequest } from './orders.ts'
import { getPage, getSeo, getStructuredData, prerenderPaths } from './seo.ts'
import { applyFilters, filtersToParams, getFilterOptions, parseFilters } from './shop-filters.ts'
import { formatPrice } from './money.ts'
import { cartEnquiry, whatsappLink } from './whatsapp.ts'
import { isValidEmail, subscribe } from './newsletter.ts'
import { images } from '../data/images.generated.ts'

const realFetch = globalThis.fetch
afterEach(() => { globalThis.fetch = realFetch })

test('search matches name, category and colour, and needs every word', () => {
  assert.ok(searchCatalog('sage').products.some((p) => p.slug === 'sage-night-suit'))
  assert.ok(searchCatalog('ivory robe').products.every((p) => p.category === 'robes'))
  assert.equal(searchCatalog('robes').categories.length, 1)
  assert.deepEqual(searchCatalog('   '), { products: [], categories: [] })
  assert.ok(searchCatalog('nighty').categories.includes(getCategory('night-gowns')!))
  assert.ok(searchCatalog('pyjama').products.some((p) => p.category === 'pajama-sets'))
  assert.equal(searchCatalog('snorkel').products.length, 0)
})

test('the sample catalogue is consistent', () => {
  const all = getProducts()
  assert.equal(new Set(all.map((p) => p.id)).size, all.length)
  assert.equal(new Set(all.map((p) => p.slug)).size, all.length)
  for (const p of all) {
    assert.ok(p.isSample, `${p.slug} is flagged as a sample`)
    assert.equal(p.compareAtPrice, undefined, `${p.slug} has no invented discount`)
    assert.ok(Number.isInteger(p.price), `${p.slug} is priced in whole rupees`)
    for (const c of p.colors) assert.ok(c.sizes.length > 0, `${p.slug} ${c.name} has sizes`)
    for (const c of p.colors) for (const key of c.images) assert.ok(images[key], key)
  }
  assert.equal(getCollection('featured').length, 5)
  assert.equal(getCollection('best-sellers').length, 4)
  assert.equal(getCollection('new-arrivals').length, 4)
})

test('email validation', () => {
  assert.ok(isValidEmail(' name@example.com '))
  for (const bad of ['', 'name', 'name@', 'name@example', 'a b@example.com']) assert.ok(!isValidEmail(bad), bad)
})

test('the newsletter never claims a subscription it did not make', async () => {
  assert.equal(await subscribe('a@example.com', ''), 'not-connected')
  globalThis.fetch = async () => new Response(null, { status: 500 })
  assert.equal(await subscribe('a@example.com', 'https://example.test'), 'failed')
  globalThis.fetch = async () => { throw new Error('offline') }
  assert.equal(await subscribe('a@example.com', 'https://example.test'), 'failed')
  globalThis.fetch = async () => new Response(null, { status: 200 })
  assert.equal(await subscribe('a@example.com', 'https://example.test'), 'subscribed')
})

test('prices are written in rupees', () => {
  const plain = (n: number) => formatPrice(n).replace('\u00a0', ' ')
  assert.deepEqual([999, 1999, 125000].map(plain), ['Rs. 999', 'Rs. 1,999', 'Rs. 125,000'])
})

test('stock is per colour and size', () => {
  const color = { ...getProducts()[0]!.colors[0], sizes: [{ name: 'S', stock: 0 }, { name: 'M', stock: null }] }
  assert.equal(getStock(color, 'S'), 0)
  assert.equal(getStock(color, 'M'), Infinity)
  assert.equal(getStock(color, 'XL'), 0)
  assert.ok(!isSoldOut(color))
  assert.ok(isSoldOut({ ...color, sizes: [{ name: 'S', stock: 0 }] }))
})

test('Pakistani mobile numbers', () => {
  for (const ok of ['0300 1234567', '+92 300 1234567', '0092-300-1234567', '3001234567']) {
    assert.equal(normaliseMobile(ok), '923001234567', ok)
  }
  for (const bad of ['', '0300 123456', '042 35761234', '+44 7700 900123', '0300 12345678']) {
    assert.equal(normaliseMobile(bad), null, bad)
  }
})

test('delivery details: optional fields may be empty, the rest may not', () => {
  const details = {
    fullName: 'Sample Name', mobile: '0300 1234567', email: '', province: 'Punjab', city: 'A small town',
    area: 'Sample Area', address: 'House 1, Street 2', postalCode: '', notes: '',
  }
  assert.deepEqual(validateDelivery(details), {})
  const empty = Object.fromEntries(Object.keys(details).map((k) => [k, ' '])) as typeof details
  assert.deepEqual(Object.keys(validateDelivery(empty)).sort(), ['address', 'area', 'city', 'fullName', 'mobile', 'province'])
  assert.deepEqual(
    Object.keys(validateDelivery({ ...details, email: 'x', postalCode: '123', province: 'Texas' })).sort(),
    ['email', 'postalCode', 'province'],
  )
})

test('checkout only opens when nothing is missing', () => {
  assert.equal(checkoutStatus, 'preview')
  assert.deepEqual(getPaymentMethods('open'), [], 'no method is on yet')
  assert.deepEqual(getPaymentMethods('closed'), [])
  const cod = { ...getPaymentMethods('preview')[0]!, enabled: true }
  const setup = { demoCatalogue: false, endpoint: 'https://example.test', methods: [cod], charge: 0 }
  assert.deepEqual(getCheckoutGaps(setup), [])
  assert.equal(getCheckoutGaps({ ...setup, demoCatalogue: true }).length, 1, 'sample products cannot be ordered')
  assert.equal(getCheckoutGaps({ ...setup, endpoint: '' }).length, 1)
  assert.equal(getCheckoutGaps({ ...setup, methods: [{ ...cod, enabled: false }] }).length, 1)
  assert.equal(getCheckoutGaps({ ...setup, charge: null }).length, 1)
})

test('delivery rates: a city can override either value', () => {
  assert.deepEqual(getDeliveryRate('Lahore'), { charge: null, estimate: null })
  const rates = { standard: { charge: 250, estimate: 'A' }, cities: { Karachi: { charge: 0, estimate: null } } }
  assert.deepEqual(getDeliveryRate('Karachi', rates), { charge: 0, estimate: 'A' })
  assert.deepEqual(getDeliveryRate('constructor', rates), { charge: 250, estimate: 'A' })
})

test('details are tidied before sending', () => {
  const clean = cleanDetails({ ...emptyDetails, fullName: '  Sample Name ', mobile: '0300 1234567' })
  assert.equal(clean.fullName, 'Sample Name')
  assert.equal(clean.mobile, '923001234567')
})

test('an order is only placed when the order system returns a number', async () => {
  const order: OrderRequest = {
    requestId: newRequestId(), items: [], delivery: emptyDetails, paymentMethod: 'cod', expectedTotal: 0,
  }
  assert.match(order.requestId, /^[0-9a-f]{32}$/)
  const answer = async (status: number, body: unknown) => {
    globalThis.fetch = async () => new Response(JSON.stringify(body), { status })
    return placeOrder(order, 'https://example.test')
  }
  assert.deepEqual(await placeOrder(order, ''), { status: 'not-connected' })
  assert.deepEqual(await answer(201, { orderNumber: 'ND-1' }), { status: 'placed', orderNumber: 'ND-1' })
  assert.deepEqual(await answer(201, { orderNumber: 'ND-1', redirectUrl: 'https://pay.example.test/1' }), {
    status: 'placed', orderNumber: 'ND-1', redirectUrl: 'https://pay.example.test/1',
  })
  assert.deepEqual(await answer(201, { orderNumber: 'ND-1', redirectUrl: 'javascript:alert(1)' }), {
    status: 'placed', orderNumber: 'ND-1',
  })
  assert.deepEqual(await answer(200, {}), { status: 'unconfirmed' })
  assert.deepEqual(await answer(200, null), { status: 'unconfirmed' })
  assert.deepEqual(await answer(409, {}), { status: 'changed' })
  assert.deepEqual(await answer(400, {}), { status: 'rejected' })
  assert.deepEqual(await answer(200, { error: 'changed' }), { status: 'changed' })
  assert.deepEqual(await answer(200, { error: 'rejected' }), { status: 'rejected' })
  assert.deepEqual(await answer(200, { error: 'failed' }), { status: 'unconfirmed' })
  assert.deepEqual(await answer(500, {}), { status: 'unconfirmed' })
  globalThis.fetch = async () => { throw new Error('offline') }
  assert.deepEqual(await placeOrder(order, 'https://example.test'), { status: 'unconfirmed' })
})

test('order topics ask for the order number', () => {
  const enquiry = { ...emptyEnquiry, name: 'Sample Name' }
  assert.deepEqual(Object.keys(validateEnquiry({ ...enquiry, topic: 'tracking' })), ['orderNumber'])
  assert.deepEqual(Object.keys(validateEnquiry({ ...enquiry, topic: 'return' })), ['orderNumber', 'message'])
  assert.deepEqual(Object.keys(validateEnquiry({ ...enquiry, topic: 'order' })), ['message'])
  assert.equal(
    enquiryText({ ...enquiry, topic: 'tracking', orderNumber: ' ND-1001 ', message: 'left from another topic' }),
    'Hello Night Dress for Women, this is Sample Name.\nAbout: Where my order is\nOrder number: ND-1001',
  )
})

test('every fixed address has its own page, and unknown ones do not', () => {
  for (const path of prerenderPaths()) assert.notEqual(getPage(path).type, 'missing', path)
  assert.equal(getPage('/cart').type, 'cart')
  for (const path of ['/constructor/', '/cart/extra/', '/shop/unknown/']) assert.equal(getPage(path).type, 'missing', path)
  for (const path of ['/cart/', '/shipping-information/', '/returns-exchanges/']) assert.ok(getSeo(path).noindex, path)
})

test('an enquiry becomes one message for WhatsApp or email', () => {
  assert.deepEqual(Object.keys(validateEnquiry(emptyEnquiry)), ['name', 'topic', 'message'])
  const enquiry = { name: ' Sample Name ', topic: 'order', orderNumber: 'ND-1', message: 'Line one\nTea & cake?' }
  assert.deepEqual(validateEnquiry(enquiry), {})
  assert.equal(
    enquiryText(enquiry),
    'Hello Night Dress for Women, this is Sample Name.\nAbout: An order I placed\nOrder number: ND-1\n\nLine one\nTea & cake?',
  )
  assert.ok(!enquiryText({ ...enquiry, topic: 'style' }).includes('ND-1'), 'an order number left from another topic is dropped')
  const link = new URL(emailLink('A & B', 'x & y\nz', 'hello@example.test')!)
  assert.equal(link.searchParams.get('subject'), 'A & B')
  assert.equal(link.searchParams.get('body'), 'x & y\r\nz')
  assert.equal(enquiryLink('whatsapp', enquiry), null, 'no number is set yet')
  assert.equal(enquiryLink('email', enquiry), null)
  assert.equal(formatPhone('923001234567'), '+92 300 1234567')
})

test('contact details link only when they are real', () => {
  assert.ok(getContactDetails().every((d) => d.value === null && !d.href))
  const [whatsapp, , phone] = getContactDetails({
    email: null, phone: '042 1234567', whatsapp: '923001234567', address: null, hours: null,
  })
  assert.ok(whatsapp!.href!.startsWith('https://wa.me/923001234567'))
  assert.equal(phone!.href, 'tel:0421234567')
})

test('WhatsApp links need a real international number', () => {
  assert.equal(whatsappLink('Hi', null), null)
  assert.equal(whatsappLink('Hi', '0300 1234567'), null)
  assert.equal(whatsappLink('Hi & bye', '+92 300 1234567'), 'https://wa.me/923001234567?text=Hi%20%26%20bye')
  const text = cartEnquiry([{ productId: 'sample-02', colorId: 'sage', size: 'M', quantity: 2 }])
  assert.match(text, /Sage Night Suit, Sage, size M, quantity 2/)
})

const shop = (query: string) => {
  const all = getProducts()
  const filters = parseFilters(new URLSearchParams(query), getFilterOptions(all))
  return { filters, results: applyFilters(all, filters), slugs: applyFilters(all, filters).map((r) => r.product.slug) }
}

test('no filters shows everything, in catalogue order', () => {
  assert.deepEqual(shop('').slugs, getProducts().map((p) => p.slug))
})

test('filters read the address and ignore values that do not exist', () => {
  assert.deepEqual(shop('size=M,HUGE&colour=Blue,Plaid&price=free&sort=chaos').filters, {
    sizes: ['M'], families: ['Blue'], prices: [], sort: 'featured',
  })
  assert.equal(filtersToParams(shop('sort=price-low&size=S,M').filters).toString(), 'size=S%2CM&sort=price-low')
})

test('a size filter only finds sizes in stock, and S/M counts as M', () => {
  const { slugs } = shop('size=M')
  assert.ok(slugs.includes('tie-waist-robe'))
  assert.ok(slugs.includes('sage-night-suit'))
  assert.ok(!slugs.includes('short-sleeve-lounge-set'), 'its M is sold out')
})

test('colour and size must match on the same colour, which the card then shows', () => {
  assert.equal(shop('colour=White').results.find((r) => r.product.slug === 'tie-waist-robe')?.color.id, 'ivory')
  assert.ok(!shop('colour=White&size=XL').slugs.includes('tie-waist-robe'), 'ivory is not made in L/XL')
  assert.ok(shop('colour=Pink&size=XL').slugs.includes('tie-waist-robe'))
})

test('price filter and sorting', () => {
  assert.ok(shop('price=under-2500').results.every((r) => r.product.price < 2500))
  const prices = shop('sort=price-low').results.map((r) => r.product.price)
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b))
  assert.ok(shop('sort=new').results[0]!.product.collections.includes('new-arrivals'))
})

test('every price falls in exactly one band', () => {
  const total = getFilterOptions(getProducts()).prices.reduce((n, b) => n + shop(`price=${b.id}`).slugs.length, 0)
  assert.equal(total, getProducts().length)
})

test('categories and related products', () => {
  for (const c of getCategories()) assert.ok(getProductsIn(c.slug).length > 0, `${c.slug} is not empty`)
  assert.ok(getProductsIn('night-suits').some((p) => p.slug === 'piped-night-suit'))
  const robe = getProductBySlug('tie-waist-robe')!
  const related = getRelated(robe, 4)
  assert.equal(related.length, 4)
  assert.ok(!related.includes(robe))
  assert.equal(related[0]!.category, 'robes')
})

test('addresses resolve to pages, and unknown ones do not', () => {
  assert.equal(getPage('/shop').type, 'shop')
  assert.equal(getPage('/shop/robes/').type, 'category')
  for (const bad of ['/shop/hats/', '/product/nothing/', '/shop/robes/extra/', '/nope/']) {
    assert.equal(getPage(bad).type, 'missing', bad)
  }
  const titles = prerenderPaths().map((p) => getSeo(p).title)
  assert.equal(new Set(titles).size, titles.length, 'every page has its own title')
})

test('sample products are hidden from search and never described as on sale', () => {
  assert.ok(getSeo('/product/tie-waist-robe/').noindex)
  assert.ok(getSeo('/shop/').noindex)
  assert.ok(!getSeo('/').noindex)
  const data = getStructuredData('/product/tie-waist-robe/', 'https://example.test')
  assert.deepEqual(data.map((d) => (d as { '@type': string })['@type']), ['BreadcrumbList'])
})

test('a real product gets rupee pricing in its search data', () => {
  const product = getProductBySlug('tie-waist-robe')!
  product.isSample = false
  try {
    const data = getStructuredData('/product/tie-waist-robe/', 'https://example.test', 'https://example.test/robe.webp')
    const { offers } = data[1] as { offers: Record<string, unknown> }
    assert.equal(offers.price, 2999)
    assert.equal(offers.priceCurrency, 'PKR')
    assert.equal(offers.availability, 'https://schema.org/InStock')
  } finally {
    product.isSample = true
  }
})
