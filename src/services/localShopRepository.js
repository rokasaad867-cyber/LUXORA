import { initialInventory } from './inventory.js'
import { products as seedProducts } from '../data/catalog.js'

export const defaultSettings = { storeName: 'LUXORA', contactEmail: 'hello@luxora.example', contactPhone: '+1 (555) 010-2026', currency: 'USD', shippingRate: 0, freeShippingThreshold: 0 }

const keys = {
  cart: 'luxora.cart.v1',
  wishlist: 'luxora.wishlist.v1',
  inventory: 'luxora.inventory.v1',
  orders: 'luxora.orders.v1',
  products: 'luxora.products.v1',
  settings: 'luxora.settings.v1',
}

function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(keys[key]) || 'null')
    return value ?? fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(keys[key], JSON.stringify(value))
}

// These methods form the persistence boundary for a future Supabase repository.
export const localShopRepository = {
  loadProducts: () => {
    const value = read('products', null)
    return Array.isArray(value) ? value.filter(product => product && typeof product.id === 'string' && typeof product.name === 'string' && Number.isFinite(product.price) && Array.isArray(product.sizes) && Array.isArray(product.colors) && typeof product.image === 'string') : seedProducts
  },
  saveProducts: value => write('products', value),
  loadSettings: () => ({ ...defaultSettings, ...read('settings', {}) }),
  saveSettings: value => write('settings', value),
  loadCart: () => {
    const value = read('cart', [])
    return Array.isArray(value) ? value : []
  },
  saveCart: value => write('cart', value),
  loadWishlist: () => {
    const value = read('wishlist', [])
    return Array.isArray(value) ? value : []
  },
  saveWishlist: value => write('wishlist', value),
  loadInventory: () => {
    const saved = read('inventory', {})
    const safe = saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {}
    return Object.fromEntries(localShopRepository.loadProducts().flatMap(product => product.sizes.flatMap(size => product.colors.map(color => {
      const key = `${product.id}:${size}:${color}`
      return [key, Number.isInteger(safe[key]) && safe[key] >= 0 ? safe[key] : (initialInventory[key] ?? 0)]
    }))))
  },
  saveInventory: value => write('inventory', value),
  loadOrders: () => {
    const value = read('orders', [])
    return Array.isArray(value) ? value : []
  },
  saveOrders: value => write('orders', value),
  commitOrderStatus: (orders, inventory) => {
    const previousOrders = localStorage.getItem(keys.orders)
    const previousInventory = localStorage.getItem(keys.inventory)
    try { write('orders', orders); write('inventory', inventory) }
    catch (error) {
      try { if (previousOrders === null) localStorage.removeItem(keys.orders); else localStorage.setItem(keys.orders, previousOrders) } catch { /* Storage unavailable. */ }
      try { if (previousInventory === null) localStorage.removeItem(keys.inventory); else localStorage.setItem(keys.inventory, previousInventory) } catch { /* Storage unavailable. */ }
      throw error
    }
  },
  commitCatalog: ({ products, inventory, cart, wishlist }) => {
    const values = { products, inventory, cart, wishlist }
    const previous = Object.fromEntries(Object.keys(values).map(key => [key, localStorage.getItem(keys[key])]))
    try {
      for (const [key, value] of Object.entries(values)) write(key, value)
    } catch (error) {
      for (const [key, value] of Object.entries(previous)) {
        try { if (value === null) localStorage.removeItem(keys[key]); else localStorage.setItem(keys[key], value) } catch { /* Storage unavailable. */ }
      }
      throw error
    }
  },
  commitOrder: (order, inventory) => {
    const previous = Object.fromEntries(['cart', 'inventory', 'orders'].map(key => [key, localStorage.getItem(keys[key])]))
    try {
      write('orders', [order, ...localShopRepository.loadOrders()])
      write('inventory', inventory)
      write('cart', [])
    } catch (error) {
      for (const [key, value] of Object.entries(previous)) {
        try {
          if (value === null) localStorage.removeItem(keys[key])
          else localStorage.setItem(keys[key], value)
        } catch { /* Storage may still be unavailable. */ }
      }
      throw error
    }
  },
}
