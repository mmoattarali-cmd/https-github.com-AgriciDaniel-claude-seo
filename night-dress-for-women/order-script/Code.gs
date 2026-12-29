/**
 * Emails every order from the shop to its owner.
 * Setup steps are in README.md, under "Orders by email".
 *
 * The customer's browser only says what they chose. Prices, stock and delivery
 * charges are read from the website, so nobody can order at a price they made up.
 */

/** Where orders are sent. Leave empty to use the Google account this script runs in. */
const ORDER_EMAIL = ''

/** Your website's address, for example https://www.example.com */
const SITE_URL = ''

/** The first order is this number plus one. */
const FIRST_ORDER_NUMBER = 1000

/** Longest text accepted for each delivery detail. */
const FIELDS = { fullName: 100, mobile: 12, province: 40, city: 80, area: 120, address: 400, email: 200, postalCode: 5, notes: 1000 }
const REQUIRED = ['fullName', 'mobile', 'province', 'city', 'area', 'address']

/** Run this once from the editor. It asks for permission, then emails you a made-up order. */
function sendTestEmail() {
  emailOrder('TEST', {
    lines: [{ name: 'Test product', color: 'Ivory', size: 'M', quantity: 2, price: 100 }],
    subtotal: 200,
    charge: 0,
    total: 200,
    payment: 'Cash on Delivery',
    delivery: {
      fullName: 'Test order, not a real customer', mobile: '', email: '', province: 'Punjab', city: 'Lahore',
      area: 'Test area', address: 'Test address', postalCode: '', notes: 'Your order emails are working.',
    },
  })
  console.log(`Test email sent to ${ownerEmail()} from the Google account ${Session.getEffectiveUser().getEmail()}.`)
  console.log('If it is not in the inbox, look in Spam.')
  if (SITE_URL) console.log(`Read ${readShop().products.length} products from your website.`)
}

/** Opening the web app's address in a browser shows this. */
function doGet() {
  return ContentService.createTextOutput('The order script is running.')
}

/** Receives an order. Google always answers 200, so problems are named in the answer itself. */
function doPost(event) {
  let answer
  try {
    answer = takeOrder(event.postData.contents)
  } catch (error) {
    console.error(error)
    answer = { error: 'failed' }
  }
  return ContentService.createTextOutput(JSON.stringify(answer)).setMimeType(ContentService.MimeType.JSON)
}

function takeOrder(body) {
  const request = readRequest(body)
  if (!request) return { error: 'rejected' }

  // One order at a time, so two customers never get the same number.
  const lock = LockService.getScriptLock()
  lock.waitLock(20000)
  try {
    const store = PropertiesService.getScriptProperties()
    const recent = JSON.parse(store.getProperty('recent') || '[]')
    const repeat = recent.find((entry) => entry[0] === request.requestId)
    if (repeat) return { orderNumber: repeat[1] }

    const order = priceOrder(request, readShop())
    if (order.error) return order

    const number = Number(store.getProperty('lastNumber') || FIRST_ORDER_NUMBER) + 1
    const orderNumber = `ND-${number}`
    // Email first: if it fails, the customer is not told that an order exists.
    emailOrder(orderNumber, order)
    store.setProperties({
      lastNumber: String(number),
      recent: JSON.stringify([...recent, [request.requestId, orderNumber]].slice(-100)),
    })
    return { orderNumber }
  } finally {
    lock.releaseLock()
  }
}

/** The order with only the parts it should have, or null if something is missing or malformed. */
function readRequest(body) {
  if (body.length > 20000) return null
  let sent
  try {
    sent = JSON.parse(body)
  } catch (error) {
    return null
  }
  if (!sent || !/^[0-9a-f]{32}$/.test(sent.requestId) || !sent.delivery) return null
  if (!Array.isArray(sent.items) || sent.items.length < 1 || sent.items.length > 50) return null

  const delivery = {}
  for (const name of Object.keys(FIELDS)) {
    if (typeof sent.delivery[name] !== 'string') return null
    delivery[name] = sent.delivery[name].trim()
    if (delivery[name].length > FIELDS[name]) return null
  }
  if (REQUIRED.some((name) => !delivery[name])) return null
  if (!/^923\d{9}$/.test(delivery.mobile)) return null
  if (delivery.email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(delivery.email)) return null
  if (delivery.postalCode && !/^\d{5}$/.test(delivery.postalCode)) return null

  const { requestId, items, paymentMethod, expectedTotal } = sent
  return { requestId, items, delivery, paymentMethod, expectedTotal }
}

/** Current prices, stock, delivery charges and payment methods, as published by the website. */
function readShop() {
  if (!SITE_URL) throw new Error('Fill in SITE_URL at the top of this script.')
  return JSON.parse(UrlFetchApp.fetch(`${SITE_URL.replace(/\/+$/, '')}/order-data.json`).getContentText())
}

function priceOrder(request, shop) {
  const { delivery } = request
  const payment = shop.paymentMethods.find((method) => method.id === request.paymentMethod)
  if (!shop.open || !payment || !shop.provinces.includes(delivery.province)) return { error: 'rejected' }

  const lines = []
  const seen = []
  for (const item of request.items) {
    const product = shop.products.find((p) => p.id === item.productId)
    const color = product && product.colors.find((c) => c.id === item.colorId)
    const size = color && color.sizes.find((s) => s.name === item.size)
    if (!size) return { error: 'changed' }

    const key = [product.id, color.id, size.name].join('|')
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || seen.includes(key)) return { error: 'rejected' }
    seen.push(key)
    const most = size.stock === null ? shop.maxPerLine : Math.min(shop.maxPerLine, size.stock)
    if (item.quantity > most) return { error: 'changed' }
    lines.push({ name: product.name, color: color.name, size: size.name, quantity: item.quantity, price: product.price })
  }

  const own = shop.delivery.cities.find((city) => city.name === delivery.city)
  const charge = own ? own.charge : shop.delivery.charge
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0)
  const total = subtotal + charge
  if (total !== request.expectedTotal) return { error: 'changed' }
  return { lines, subtotal, charge, total, payment: payment.name, delivery }
}

function emailOrder(orderNumber, order) {
  const { delivery } = order
  const items = order.lines.map((line) => [
    `${line.quantity} × ${line.name}, ${line.color}, ${line.size}`,
    rupees(line.price * line.quantity),
  ])
  const totals = [
    ['Subtotal', rupees(order.subtotal)],
    ['Delivery', order.charge ? rupees(order.charge) : 'Free'],
    [`Total, ${order.payment}`, rupees(order.total)],
  ]
  const details = [
    ['Name', delivery.fullName],
    ['Mobile', delivery.mobile && `+${delivery.mobile}`],
    ['Email', delivery.email],
    ['Address', delivery.address],
    ['Area', delivery.area],
    ['City', [delivery.city, delivery.postalCode].filter(Boolean).join(' ')],
    ['Province', delivery.province],
    ['Notes', delivery.notes],
  ].filter((row) => row[1])
  const placed = Utilities.formatDate(new Date(), 'Asia/Karachi', 'd MMMM yyyy, h:mm a')
  const greeting = `Assalam o Alaikum ${delivery.fullName}, this is about your order ${orderNumber}, total ${rupees(order.total)}.`
  const whatsapp = delivery.mobile && `https://wa.me/${delivery.mobile}?text=${encodeURIComponent(greeting)}`

  const text = (rows) => rows.map((row) => row.join(': ')).join('\n')
  const table = (rows) =>
    `<table style="border-collapse:collapse;width:100%;margin:0 0 24px">${rows
      .map((row) => `<tr><td style="padding:7px 16px 7px 0;vertical-align:top;border-bottom:1px solid #EAD9D3">${escapeHtml(row[0])}</td>
        <td style="padding:7px 0;vertical-align:top;border-bottom:1px solid #EAD9D3;font-weight:bold">${escapeHtml(row[1]).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')}</table>`

  const message = {
    to: ownerEmail(),
    name: 'Night Dress for Women orders',
    subject: `Order ${orderNumber}: ${rupees(order.total)}, ${delivery.city}`.replace(/\s+/g, ' '),
    body: [`Order ${orderNumber}`, placed, '', text(items), '', text(totals), '', text(details), '', whatsapp].join('\n'),
    htmlBody: `<div style="max-width:560px;font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#292322">
      <h1 style="font-size:22px;margin:0">Order ${orderNumber}</h1><p style="margin:4px 0 24px">${placed}</p>
      ${table(items)}${table(totals)}${table(details)}
      ${whatsapp ? `<p><a href="${whatsapp}" style="color:#704B50">Message the customer on WhatsApp</a></p>` : ''}</div>`,
  }
  // Pressing Reply writes to the customer.
  if (delivery.email) message.replyTo = delivery.email
  MailApp.sendEmail(message)
}

function ownerEmail() {
  const email = ORDER_EMAIL || Session.getEffectiveUser().getEmail()
  if (!email) throw new Error('Google did not say which email address to use. Run sendTestEmail again and allow every permission.')
  return email
}

function rupees(amount) {
  return `Rs. ${String(amount).replace(/\B(?=(\d{3})+$)/g, ',')}`
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
