import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { getCategory, getCollection, getProducts, getStock, isSoldOut, searchCatalog } from './catalog.ts'
import { getDeliveryRate, getPaymentMethods, normaliseMobile, validateDelivery } from './checkout.ts'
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

test('no payment method, charge or delivery time is promised before it is set', () => {
  assert.deepEqual(getPaymentMethods(), [])
  assert.deepEqual(getPaymentMethods(true), [])
  assert.deepEqual(getDeliveryRate('Lahore'), { charge: null, estimate: null })
})

test('WhatsApp links need a real international number', () => {
  assert.equal(whatsappLink('Hi', null), null)
  assert.equal(whatsappLink('Hi', '0300 1234567'), null)
  assert.equal(whatsappLink('Hi & bye', '+92 300 1234567'), 'https://wa.me/923001234567?text=Hi%20%26%20bye')
  const text = cartEnquiry([{ productId: 'sample-02', colorId: 'sage', size: 'M', quantity: 2 }])
  assert.match(text, /Sage Night Suit, Sage, size M, quantity 2/)
})
