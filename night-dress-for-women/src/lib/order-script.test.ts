import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import vm from 'node:vm'
import { delivery, paymentMethods } from '../config/commerce.ts'
import { products } from '../data/products.ts'
import { cleanDetails, emptyDetails } from './checkout.ts'
import { getOrderData } from './order-data.ts'
import { newRequestId } from './orders.ts'

const code = readFileSync(new URL('../../order-script/Code.gs', import.meta.url), 'utf8')
const shop = getOrderData({
  demoCatalogue: false,
  products,
  paymentMethods: paymentMethods.map((m) => ({ ...m, enabled: true })),
  delivery: { ...delivery, standard: { charge: 250, estimate: null }, cities: { Lahore: { charge: 0, estimate: null } } },
})

/** Runs the script with stand-ins for Google's services. */
function start(data: unknown = shop, orderEmail = '') {
  const emails: Record<string, string>[] = []
  const store: Record<string, string> = {}
  const logs: string[] = []
  const control = { mailWorks: true, locked: 0, email: 'owner@shop.example' }
  const context = vm.createContext({
    console: { log: (text: string) => logs.push(text), error() {} },
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: (text: string) => ({ text, setMimeType: () => ({ text }) }),
    },
    LockService: { getScriptLock: () => ({ waitLock: () => control.locked++, releaseLock: () => control.locked-- }) },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key: string) => store[key] ?? null,
        setProperties: (values: object) => Object.assign(store, values),
      }),
    },
    UrlFetchApp: {
      fetch(url: string) {
        assert.equal(url, 'https://shop.example/order-data.json')
        return { getContentText: () => JSON.stringify(data) }
      },
    },
    Utilities: { formatDate: () => '29 December 2026, 7:00 PM' },
    Session: { getEffectiveUser: () => ({ getEmail: () => control.email }) },
    MailApp: {
      sendEmail(message: Record<string, string>) {
        if (!control.mailWorks) throw new Error('Mail is down')
        emails.push(message)
      },
    },
  })
  vm.runInContext(
    code.replace("SITE_URL = ''", "SITE_URL = 'https://shop.example/'").replace("ORDER_EMAIL = ''", `ORDER_EMAIL = '${orderEmail}'`),
    context,
  )
  const send = (order: unknown) => {
    const event = { postData: { contents: typeof order === 'string' ? order : JSON.stringify(order) } }
    const answer = JSON.parse(context.doPost(event).text)
    assert.equal(control.locked, 0, 'the lock is released')
    return answer
  }
  return { send, emails, logs, control, context }
}

const product = products[0]!
const color = product.colors[0]
const size = color.sizes.find((s) => s.stock === null || s.stock > 1)!
const item = { productId: product.id, colorId: color.id, size: size.name, quantity: 2 }
const details = cleanDetails({
  ...emptyDetails,
  fullName: 'Sample <b>Name</b>', mobile: '0300 1234567', email: 'customer@example.com', province: 'Sindh', city: 'Karachi',
  area: 'Clifton', address: 'House 1\nStreet 2', notes: 'Ring & wait',
})
const makeOrder = (changes: object = {}) => ({
  requestId: newRequestId(), items: [item], delivery: details, paymentMethod: 'cod', expectedTotal: product.price * 2 + 250, ...changes,
})

test('the order script emails an order and numbers it', () => {
  const { send, emails } = start()
  assert.deepEqual(send(makeOrder()), { orderNumber: 'ND-1001' })
  assert.deepEqual(send(makeOrder({ delivery: { ...details, city: 'Lahore' }, expectedTotal: product.price * 2 })), { orderNumber: 'ND-1002' })
  const [first, second] = emails as [Record<string, string>, Record<string, string>]
  assert.equal(first.to!, 'owner@shop.example')
  assert.equal(first.replyTo!, 'customer@example.com')
  assert.match(first.subject!, /^Order ND-1001: Rs\. [\d,]+, Karachi$/)
  for (const part of [product.name, color.name, '+923001234567', 'Clifton', 'Street 2', 'Ring & wait', 'Cash on Delivery', 'Rs. 250']) {
    assert.ok(first.body!.includes(part), part)
  }
  assert.ok(first.htmlBody!.includes('Sample &lt;b&gt;Name&lt;/b&gt;') && !first.htmlBody!.includes('<b>Name'))
  assert.match(second.body!, /Delivery: Free/)
})

test('the order script never doubles an order or claims one it could not email', () => {
  const { send, emails, control } = start()
  const order = makeOrder()
  control.mailWorks = false
  assert.deepEqual(send(order), { error: 'failed' })
  control.mailWorks = true
  assert.deepEqual(send(order), { orderNumber: 'ND-1001' })
  assert.deepEqual(send(order), { orderNumber: 'ND-1001' })
  assert.equal(emails.length, 1)
})

test('the order script refuses wrong totals, stock and details', () => {
  const { send, emails } = start()
  const deliver = (changes: object) => makeOrder({ delivery: { ...details, ...changes } })
  const items = (changes: object) => makeOrder({ items: [{ ...item, ...changes }] })
  for (const order of [makeOrder({ expectedTotal: 1 }), items({ quantity: 11 }), items({ productId: 'gone' }), items({ size: 'Huge' })]) {
    assert.deepEqual(send(order), { error: 'changed' })
  }
  const bad = [
    'not json', 'null', '{}', makeOrder({ requestId: 'x' }), makeOrder({ items: [] }), makeOrder({ items: [item, item] }),
    items({ quantity: 0 }), items({ quantity: 1.5 }), items({ quantity: '2' }), makeOrder({ paymentMethod: 'card' }),
    deliver({ fullName: ' ' }), deliver({ mobile: '0211234567' }), deliver({ province: 'Elsewhere' }), deliver({ email: 'a@b.pk,c@d.pk' }),
    deliver({ address: 'x'.repeat(401) }), deliver({ city: undefined }), 'x'.repeat(20001),
  ]
  for (const order of bad) assert.deepEqual(send(order), { error: 'rejected' }, JSON.stringify(order).slice(0, 200))
  assert.equal(emails.length, 0)
})

test('the order script takes nothing while the shop still has sample products', () => {
  const { send, emails, logs, control, context } = start(getOrderData())
  assert.deepEqual(send(makeOrder()), { error: 'rejected' })
  context.sendTestEmail()
  assert.match(emails[0]!.subject!, /^Order TEST/)
  assert.match(logs[0]!, /sent to owner@shop\.example/)
  control.email = ''
  assert.throws(() => context.sendTestEmail(), /allow every permission/)
  assert.equal(emails.length, 1)

  const other = start(shop, 'orders@shop.example')
  other.send(makeOrder())
  assert.equal(other.emails[0]!.to, 'orders@shop.example')
})
