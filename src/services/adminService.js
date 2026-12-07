import { variantKey } from './inventory.js'

export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
export const DEMO_CUSTOMERS = [
  { id: 'demo-01', name: 'Amelia Hart', email: 'amelia@example.com', city: 'New York', orders: [{ number: 'SAMPLE-1001', total: 482 }, { number: 'SAMPLE-1008', total: 198 }] },
  { id: 'demo-02', name: 'Noah Bennett', email: 'noah@example.com', city: 'London', orders: [{ number: 'SAMPLE-1002', total: 353 }] },
  { id: 'demo-03', name: 'Sofia Laurent', email: 'sofia@example.com', city: 'Paris', orders: [{ number: 'SAMPLE-1004', total: 560 }, { number: 'SAMPLE-1010', total: 275 }] },
  { id: 'demo-04', name: 'Elias Moreno', email: 'elias@example.com', city: 'Madrid', orders: [{ number: 'SAMPLE-1006', total: 168 }] },
]

export const splitOptions = value => [...new Set(value.split(',').map(item => item.trim()).filter(Boolean))]

export function validateProduct(input) {
  if (!input.name?.trim()) return 'Product name is required.'
  if (!input.description?.trim()) return 'Description is required.'
  if (!input.category?.trim() || !input.department?.trim()) return 'Category and department are required.'
  if (!Number.isFinite(Number(input.price)) || Number(input.price) <= 0) return 'Price must be greater than zero.'
  if (!input.image?.trim()) return 'Choose a product image.'
  if (!input.sizes?.length || !input.colors?.length) return 'Add at least one size and one color.'
  return null
}

export function saveProductData(products, inventory, cart, wishlist, input) {
  const error = validateProduct(input)
  if (error) return { ok: false, error }
  const id = input.id || `custom-${crypto.randomUUID()}`
  const product = { ...input, id, name: input.name.trim(), description: input.description.trim(), price: Number(input.price),
    type: `${input.department.toUpperCase()} / ${input.category.toUpperCase()}`,
    tag: input.tag?.trim() || '' }
  const nextProducts = products.some(item => item.id === id) ? products.map(item => item.id === id ? product : item) : [product, ...products]
  const nextInventory = { ...inventory }
  const validKeys = new Set(product.sizes.flatMap(size => product.colors.map(color => variantKey(id, size, color))))
  for (const key of Object.keys(nextInventory)) if (key.startsWith(`${id}:`) && !validKeys.has(key)) delete nextInventory[key]
  for (const key of validKeys) if (!(key in nextInventory)) nextInventory[key] = 0
  return { ok: true, product, products: nextProducts, inventory: nextInventory,
    cart: cart.filter(line => line.productId !== id || validKeys.has(line.key)), wishlist }
}

export function deleteProductData(products, inventory, cart, wishlist, id) {
  const nextInventory = Object.fromEntries(Object.entries(inventory).filter(([key]) => !key.startsWith(`${id}:`)))
  return { products: products.filter(product => product.id !== id), inventory: nextInventory,
    cart: cart.filter(line => line.productId !== id), wishlist: wishlist.filter(item => item !== id) }
}

export function salesSeries(orders, days = 7, now = new Date()) {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(now)
    date.setHours(0, 0, 0, 0)
    date.setDate(date.getDate() - (days - 1 - index))
    const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
    const total = orders.filter(order => order.status !== 'Cancelled' && (() => {
      const placed = new Date(order.createdAt)
      return `${placed.getFullYear()}-${placed.getMonth()}-${placed.getDate()}` === key
    })()).reduce((sum, order) => sum + (order.total ?? order.subtotal), 0)
    return { label: date.toLocaleDateString('en', { weekday: 'short' }), total }
  })
}
