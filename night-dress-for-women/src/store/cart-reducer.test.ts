import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MAX_PER_LINE, cartReducer, countItems, parseSavedCart, type CartLine } from './cart-reducer.ts'

const robe = { productId: 'robe', colorId: 'blush', size: 'M' }
const line = (quantity: number): CartLine => ({ ...robe, quantity })

test('adding the same variant twice merges into one line', () => {
  let cart = cartReducer([], { type: 'add', variant: robe, quantity: 1, stock: 50 })
  cart = cartReducer(cart, { type: 'add', variant: robe, quantity: 2, stock: 50 })
  assert.deepEqual(cart, [line(3)])
})

test('a different size is a separate line', () => {
  const cart = cartReducer([line(1)], { type: 'add', variant: { ...robe, size: 'L' }, quantity: 1, stock: 50 })
  assert.equal(cart.length, 2)
  assert.equal(countItems(cart), 2)
})

test('quantity stays between one and the per-line limit', () => {
  assert.deepEqual(cartReducer([line(9)], { type: 'add', variant: robe, quantity: 5, stock: 50 }), [line(MAX_PER_LINE)])
  assert.deepEqual(cartReducer([line(2)], { type: 'setQuantity', variant: robe, quantity: 0, stock: 50 }), [line(1)])
})

test('remove drops only the matching variant', () => {
  const other = { ...robe, size: 'S', quantity: 1 }
  assert.deepEqual(cartReducer([line(1), other], { type: 'remove', variant: robe }), [other])
})

test('a saved cart survives bad data and discontinued products', () => {
  const known = (v: { productId: string }) => (v.productId === 'robe' ? 50 : 0)
  assert.deepEqual(parseSavedCart('not json', known), [])
  assert.deepEqual(parseSavedCart('{"a":1}', known), [])
  assert.deepEqual(
    parseSavedCart(JSON.stringify([line(2), null, { ...robe, productId: 'gone', quantity: 1 }, { size: 'M' }]), known),
    [line(2)],
  )
})

test('quantity never goes past the stock', () => {
  assert.deepEqual(cartReducer([line(2)], { type: 'add', variant: robe, quantity: 4, stock: 3 }), [line(3)])
  assert.deepEqual(cartReducer([line(1)], { type: 'setQuantity', variant: robe, quantity: 9, stock: 2 }), [line(2)])
  assert.deepEqual(cartReducer([], { type: 'add', variant: robe, quantity: 1, stock: 0 }), [])
  assert.deepEqual(parseSavedCart(JSON.stringify([line(8)]), () => 3), [line(3)])
  assert.deepEqual(parseSavedCart(JSON.stringify([line(20)]), () => Infinity), [line(MAX_PER_LINE)])
})
