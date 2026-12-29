import { delivery, paymentMethods } from '../config/commerce.ts'
import { site } from '../config/site.ts'
import { provinces } from '../data/pakistan.ts'
import { products } from '../data/products.ts'
import { MAX_PER_LINE } from '../store/cart-reducer.ts'
import { getDeliveryRate } from './checkout.ts'

/**
 * What the order script checks each order against, written to /order-data.json by the build.
 * It is public, like the prices in the shop. Methods paid through a provider are left out,
 * because the script cannot confirm those payments.
 */
export function getOrderData(shop = { demoCatalogue: site.demoCatalogue, products, paymentMethods, delivery }) {
  const { charge } = shop.delivery.standard
  return {
    open: !shop.demoCatalogue && charge !== null,
    maxPerLine: MAX_PER_LINE,
    provinces: provinces.map((p) => p.name),
    paymentMethods: shop.paymentMethods
      .filter((m) => m.enabled && m.kind === 'offline')
      .map(({ id, name }) => ({ id, name })),
    delivery: {
      charge,
      cities: Object.keys(shop.delivery.cities).map((name) => ({ name, charge: getDeliveryRate(name, shop.delivery).charge })),
    },
    products: shop.products.map(({ id, name, price, colors }) => ({
      id,
      name,
      price,
      colors: colors.map((c) => ({ id: c.id, name: c.name, sizes: c.sizes })),
    })),
  }
}
