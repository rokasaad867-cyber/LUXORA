import { useEffect, useState } from 'react'
import { Heart, Minus, Plus, ShoppingBag } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { useShop } from '../context/ShopContext.jsx'
import { LOW_STOCK_THRESHOLD } from '../services/inventory.js'

const colorValues = { Black: '#20201e', Cognac: '#92502d', Chestnut: '#794832', Ivory: '#eee8da', Camel: '#ae8b63', Blush: '#d9a5a7', Gold: '#c9a146', Oatmeal: '#d6c7ae', Taupe: '#9b8d7b', Charcoal: '#454443', 'Washed Blue': '#7c93a2', Cream: '#e8dfcb', Sand: '#c7aa86', 'Warm Beige': '#d8c6ab', Silver: '#bfc2c2', Pearl: '#eee8df', Tortoise: '#67513c' }

export default function ProductPage() {
  const { id } = useParams()
  const { wishlist, toggleWishlist, addToCart, stockFor, cartQuantityFor, products, findProduct, formatMoney } = useShop()
  const product = findProduct(id)
  const [size, setSize] = useState(product?.sizes[0] || '')
  const [color, setColor] = useState(product?.colors[0] || '')
  const [quantity, setQuantity] = useState(1)
  const [view, setView] = useState('front')
  useEffect(() => { setSize(product?.sizes[0] || ''); setColor(product?.colors[0] || ''); setQuantity(1); setView('front') }, [id])
  useEffect(() => { setQuantity(1) }, [size, color])

  if (!product) return <main id="main" className="empty-page section-shell"><p className="eyebrow">PRODUCT NOT FOUND</p><h1>We couldn't find that piece.</h1><Link className="dark-button" to="/shop">EXPLORE THE SHOP</Link></main>
  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 4)
  const saved = wishlist.includes(product.id)
  const stock = stockFor(product.id, size, color)
  const remaining = Math.max(0, stock - cartQuantityFor(product.id, size, color))

  return <main id="main" className="detail-page">
    <div className="breadcrumbs section-shell"><Link to="/">HOME</Link><span>/</span><Link to="/shop">SHOP</Link><span>/</span><span>{product.name.toUpperCase()}</span></div>
    <div className="detail-layout section-shell">
      <div className="detail-gallery"><div className={`detail-main-image ${view === 'detail' ? 'zoomed' : ''}`}><img src={product.image} alt={`${product.name}, ${view === 'front' ? 'full view' : 'close detail'}`} /></div><div className="detail-thumbnails"><button className={view === 'front' ? 'active' : ''} onClick={() => setView('front')} aria-label="Show full product view" aria-pressed={view === 'front'}><img src={product.image} alt="" /></button><button className={`detail-thumb-zoom ${view === 'detail' ? 'active' : ''}`} onClick={() => setView('detail')} aria-label="Show close product detail" aria-pressed={view === 'detail'}><img src={product.image} alt="" /></button></div></div>
      <div className="detail-info"><p className="eyebrow">{product.type}</p><h1>{product.name}</h1><p className="detail-price">{formatMoney(product.price)}</p><p className={`stock-message ${stock === 0 ? 'unavailable' : ''}`} role="status">{stock === 0 ? 'Sold out in this option' : stock <= LOW_STOCK_THRESHOLD ? `Low stock — only ${stock} left` : 'Available'}</p><p className="detail-description">{product.description}</p>
        <div className="detail-choice"><div className="choice-heading"><span>COLOR</span><span>{color}</span></div><div className="color-options">{product.colors.map(option => <button key={option} className={color === option ? 'selected' : ''} onClick={() => setColor(option)} aria-label={`Select ${option}`} aria-pressed={color === option} title={option}><span style={{ background: colorValues[option] || '#b3a28f' }} /></button>)}</div></div>
        <div className="detail-choice"><div className="choice-heading"><span>SIZE</span><span>{size}</span></div><div className="size-options">{product.sizes.map(option => <button key={option} className={size === option ? 'selected' : ''} onClick={() => setSize(option)} aria-pressed={size === option} aria-label={`${option}${stockFor(product.id, option, color) === 0 ? ' sold out' : ''}`}>{option}</button>)}</div></div>
        <div className="detail-choice"><div className="choice-heading"><span>QUANTITY</span></div><div className="quantity-control"><button onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Decrease quantity" disabled={quantity <= 1}><Minus size={16} /></button><span aria-live="polite">{quantity}</span><button onClick={() => setQuantity(value => Math.min(10, remaining, value + 1))} aria-label="Increase quantity" disabled={quantity >= Math.min(10, remaining)}><Plus size={16} /></button></div></div>
        <div className="detail-actions"><button className="add-to-bag" onClick={() => addToCart(product.id, size, color, quantity)} disabled={remaining <= 0 || quantity > remaining}><ShoppingBag size={18} /> {stock === 0 ? 'SOLD OUT' : remaining === 0 ? 'MAXIMUM IN BAG' : quantity > remaining ? 'ADJUST QUANTITY' : `ADD TO BAG — ${formatMoney(product.price * quantity)}`}</button><button className={`detail-wishlist ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={saved}><Heart size={21} fill={saved ? 'currentColor' : 'none'} /></button></div>
        <div className="detail-notes"><p>Considered style for everyday expression.</p><p>Fictional portfolio product. No orders or payments are processed.</p></div>
      </div>
    </div>
    {related.length > 0 && <section className="related-section section-shell"><div className="section-heading"><div><p className="eyebrow">KEEP EXPLORING</p><h2>You may also like<span className="heading-period">.</span></h2></div><Link className="text-link" to="/shop">SHOP ALL <span aria-hidden="true">↗</span></Link></div><div className="product-grid">{related.map(item => <ProductCard key={item.id} product={item} saved={wishlist.includes(item.id)} onToggleSaved={toggleWishlist} />)}</div></section>}
  </main>
}
