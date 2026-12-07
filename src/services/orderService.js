import { findProduct } from '../data/catalog.js'
import { getVariantStock, variantKey } from './inventory.js'

export const MAX_LINE_QUANTITY = 10
export const calculateShipping = (subtotal, settings) => !settings || subtotal >= Number(settings.freeShippingThreshold || 0) ? 0 : Number(settings.shippingRate || 0)

export function validateOrder(cart, inventory, products) {
  if (!cart.length) return 'Your bag is empty.'
  const requested = new Map()
  for (const line of cart) {
    const product = products ? products.find(item => item.id === line.productId) : findProduct(line.productId)
    if (!product) return 'An item in your bag is no longer available.'
    if (!product.sizes.includes(line.size) || !product.colors.includes(line.color) ||
        !Number.isInteger(line.quantity) || line.quantity < 1) {
      return `${product.name} has an invalid option or quantity. Please update your bag.`
    }
    const key = variantKey(line.productId, line.size, line.color)
    const total = (requested.get(key) || 0) + line.quantity
    requested.set(key, total)
    if (total > MAX_LINE_QUANTITY || total > getVariantStock(inventory, line.productId, line.size, line.color)) {
      return `${product.name} no longer has enough stock in ${line.size} / ${line.color}. Please update your bag.`
    }
  }
  return null
}

export function prepareDemoOrder(cart, inventory, customer, paymentMethod, existingOrders, products, settings) {
  const error = validateOrder(cart, inventory, products)
  if (error) return { ok: false, error }
  const now = new Date()
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  let number
  do { number = `LX-${datePart}-${Math.random().toString(36).slice(2, 8).toUpperCase()}` } while (existingOrders.some(order => order.number === number))
  const items = cart.map(line => {
    const product = products ? products.find(item => item.id === line.productId) : findProduct(line.productId)
    return { productId: product.id, name: product.name, image: product.image, price: product.price, size: line.size, color: line.color, quantity: line.quantity }
  })
  const updatedInventory = { ...inventory }
  for (const line of cart) {
    const key = variantKey(line.productId, line.size, line.color)
    updatedInventory[key] -= line.quantity
  }
  const order = {
    id: crypto.randomUUID(), number, createdAt: now.toISOString(), status: 'Placed',
    customer, paymentMethod, items,
    subtotal: items.reduce((total, line) => total + line.price * line.quantity, 0),
  }
  order.shipping = calculateShipping(order.subtotal, settings)
  order.total = order.subtotal + order.shipping
  return { ok: true, order, inventory: updatedInventory }
}
