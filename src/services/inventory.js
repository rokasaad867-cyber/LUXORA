import { products } from '../data/catalog.js'

export const LOW_STOCK_THRESHOLD = 3
export const variantKey = (productId, size, color) => `${productId}:${size}:${color}`

const startingQuantity = (productId, size) => {
  if (productId === 'p21') return 0
  if (productId === 'p24') return 2
  if (productId === 'n1' && size === 'M') return 3
  return 8
}

export const initialInventory = Object.fromEntries(
  products.flatMap(product => product.sizes.flatMap(size => product.colors.map(color => [
    variantKey(product.id, size, color), startingQuantity(product.id, size),
  ]))),
)

export const getVariantStock = (inventory, productId, size, color) => inventory[variantKey(productId, size, color)] ?? 0
export const getProductStock = (inventory, product) => product.sizes.reduce((total, size) => total + product.colors.reduce((sum, color) => sum + getVariantStock(inventory, product.id, size, color), 0), 0)
