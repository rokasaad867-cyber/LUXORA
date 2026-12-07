import { createContext, useContext, useEffect, useState } from 'react'
import { getProductStock, getVariantStock, variantKey } from '../services/inventory.js'
import { localShopRepository } from '../services/localShopRepository.js'
import { MAX_LINE_QUANTITY, prepareDemoOrder, calculateShipping, validateOrder } from '../services/orderService.js'
import { deleteProductData, ORDER_STATUSES, saveProductData } from '../services/adminService.js'

const ShopContext = createContext(null)

export function ShopProvider({ children }) {
  const [products, setProducts] = useState(() => localShopRepository.loadProducts())
  const findProduct = id => products.find(product => product.id === id)
  const [cart, setCart] = useState(() => localShopRepository.loadCart().filter(line => {
    const product = products.find(item => item.id === line?.productId)
    return product && product.sizes.includes(line.size) && product.colors.includes(line.color) &&
      line.key === variantKey(line.productId, line.size, line.color) &&
      Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= MAX_LINE_QUANTITY
  }))
  const [wishlist, setWishlist] = useState(() => localShopRepository.loadWishlist().filter(id => products.some(item => item.id === id)))
  const [inventory, setInventory] = useState(() => localShopRepository.loadInventory())
  const [orders, setOrders] = useState(() => localShopRepository.loadOrders())
  const [settings, setSettings] = useState(() => localShopRepository.loadSettings())
  const [toast, setToast] = useState('')

  useEffect(() => { localShopRepository.saveCart(cart) }, [cart])
  useEffect(() => { localShopRepository.saveWishlist(wishlist) }, [wishlist])
  useEffect(() => { localShopRepository.saveInventory(inventory) }, [inventory])
  useEffect(() => { localShopRepository.saveOrders(orders) }, [orders])
  useEffect(() => { localShopRepository.saveProducts(products) }, [products])
  useEffect(() => { localShopRepository.saveSettings(settings) }, [settings])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3600)
    return () => window.clearTimeout(timer)
  }, [toast])

  function notify(message) { setToast(message) }
  const stockFor = (productId, size, color) => getVariantStock(inventory, productId, size, color)
  const productStock = product => getProductStock(inventory, product)
  const cartQuantityFor = (productId, size, color) => cart.find(line => line.key === variantKey(productId, size, color))?.quantity || 0

  function toggleWishlist(productId) {
    const product = findProduct(productId)
    if (!product) return
    const isSaved = wishlist.includes(productId)
    setWishlist(items => isSaved ? items.filter(id => id !== productId) : [...items, productId])
    notify(isSaved ? `${product.name} removed from your wishlist.` : `${product.name} saved to your wishlist.`)
  }

  function addToCart(productId, size, color, quantity = 1) {
    const product = findProduct(productId)
    if (!product || !product.sizes.includes(size) || !product.colors.includes(color)) return false
    if (!Number.isInteger(quantity) || quantity < 1) return false
    const currentQuantity = cartQuantityFor(productId, size, color)
    const available = Math.min(stockFor(productId, size, color), MAX_LINE_QUANTITY) - currentQuantity
    const amount = quantity
    if (amount > available) {
      notify(available > 0 ? `Only ${available} more of ${product.name} can be added in this variant.` : `${product.name} has reached the bag limit or is unavailable in this variant.`)
      return false
    }
    const key = variantKey(productId, size, color)
    setCart(items => {
      const exists = items.some(line => line.key === key)
      return exists ? items.map(line => line.key === key ? { ...line, quantity: line.quantity + amount } : line) : [...items, { key, productId, size, color, quantity: amount }]
    })
    notify(`${product.name} added to your bag.`)
    return true
  }

  function updateQuantity(key, quantity) {
    const line = cart.find(item => item.key === key)
    if (!line) return
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_LINE_QUANTITY) return
    const amount = quantity
    const stock = stockFor(line.productId, line.size, line.color)
    if (amount > stock) { notify(`Only ${stock} are available in this variant.`); return }
    setCart(items => items.map(item => item.key === key ? { ...item, quantity: amount } : item))
  }

  function removeFromCart(key) {
    setCart(items => items.filter(line => line.key !== key))
    notify('Item removed from your bag.')
  }

  function placeDemoOrder(customer, paymentMethod) {
    const result = prepareDemoOrder(cart, inventory, customer, paymentMethod, orders, products, settings)
    if (!result.ok) { notify(result.error); return result }
    try {
      localShopRepository.commitOrder(result.order, result.inventory)
    } catch {
      notify('Your demo order could not be saved on this device. Please try again.')
      return { ok: false, error: 'Local storage is unavailable.' }
    }
    setInventory(result.inventory)
    setOrders(items => [result.order, ...items])
    setCart([])
    notify(`Demo order ${result.order.number} placed.`)
    return result
  }

  function saveProduct(input) {
    const result = saveProductData(products, inventory, cart, wishlist, input)
    if (!result.ok) return result
    try { localShopRepository.commitCatalog(result) } catch { return { ok: false, error: 'Changes could not be saved on this device.' } }
    setProducts(result.products); setInventory(result.inventory); setCart(result.cart); setWishlist(result.wishlist)
    notify(`${result.product.name} saved.`)
    return { ok: true, product: result.product }
  }

  function deleteProduct(id) {
    const result = deleteProductData(products, inventory, cart, wishlist, id)
    try { localShopRepository.commitCatalog(result) } catch { return { ok: false, error: 'Product could not be deleted on this device.' } }
    setProducts(result.products); setInventory(result.inventory); setCart(result.cart); setWishlist(result.wishlist)
    notify('Product deleted.')
    return { ok: true }
  }

  function updateStock(productId, size, color, quantity) {
    const product = findProduct(productId)
    if (!product || !product.sizes.includes(size) || !product.colors.includes(color) || !Number.isInteger(quantity) || quantity < 0) return { ok: false, error: 'Enter a valid stock quantity.' }
    const next = { ...inventory, [variantKey(productId, size, color)]: quantity }
    try { localShopRepository.saveInventory(next) } catch { return { ok: false, error: 'Stock could not be saved on this device.' } }
    setInventory(next)
    return { ok: true }
  }

  function updateOrderStatus(id, status) {
    if (!ORDER_STATUSES.includes(status)) return { ok: false, error: 'Choose a valid order status.' }
    const order = orders.find(item => item.id === id)
    if (!order) return { ok: false, error: 'Order not found.' }
    const nextInventory = { ...inventory }
    const changingCancellation = (order.status === 'Cancelled') !== (status === 'Cancelled')
    if (changingCancellation) {
      const lines = order.items.map(item => ({ productId: item.productId, size: item.size, color: item.color, quantity: item.quantity }))
      if (order.status === 'Cancelled') {
        const error = validateOrder(lines, inventory, products)
        if (error) return { ok: false, error: 'This order cannot be reopened because its products or stock have changed.' }
        for (const item of lines) nextInventory[variantKey(item.productId, item.size, item.color)] -= item.quantity
      } else {
        for (const item of lines) {
          const product = findProduct(item.productId)
          if (product?.sizes.includes(item.size) && product.colors.includes(item.color)) nextInventory[variantKey(item.productId, item.size, item.color)] += item.quantity
        }
      }
    }
    const next = orders.map(item => item.id === id ? { ...item, status } : item)
    try { localShopRepository.commitOrderStatus(next, nextInventory) } catch { return { ok: false, error: 'Status could not be saved on this device.' } }
    setOrders(next)
    setInventory(nextInventory)
    return { ok: true }
  }

  function updateSettings(input) {
    const next = { ...settings, ...input }
    if (!next.storeName.trim() || next.storeName.length > 24 || !next.contactEmail.trim() || !['USD', 'EUR', 'GBP', 'EGP'].includes(next.currency) || !Number.isFinite(Number(next.shippingRate)) || Number(next.shippingRate) < 0 || !Number.isFinite(Number(next.freeShippingThreshold)) || Number(next.freeShippingThreshold) < 0) return { ok: false, error: 'Check the store name (24 characters maximum), email, currency, and shipping values.' }
    next.shippingRate = Number(next.shippingRate); next.freeShippingThreshold = Number(next.freeShippingThreshold)
    try { localShopRepository.saveSettings(next) } catch { return { ok: false, error: 'Settings could not be saved on this device.' } }
    setSettings(next)
    return { ok: true }
  }

  const cartCount = cart.reduce((total, line) => total + line.quantity, 0)
  const subtotal = cart.reduce((total, line) => total + (findProduct(line.productId)?.price || 0) * line.quantity, 0)
  const shipping = calculateShipping(subtotal, settings)
  const formatMoney = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: settings.currency }).format(value)
  const value = { products, findProduct, cart, wishlist, inventory, orders, settings, cartCount, subtotal, shipping, formatMoney, toast, notify, stockFor, productStock, cartQuantityFor, toggleWishlist, addToCart, updateQuantity, removeFromCart, placeDemoOrder, saveProduct, deleteProduct, updateStock, updateOrderStatus, updateSettings }
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used within ShopProvider')
  return context
}
