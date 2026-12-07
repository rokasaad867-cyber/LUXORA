import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext.jsx'
import { LOW_STOCK_THRESHOLD } from '../services/inventory.js'

export default function ProductCard({ product, saved, onToggleSaved }) {
  const { productStock, formatMoney } = useShop()
  const stock = productStock(product)
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link className="product-image-link" to={`/product/${product.id}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /><span className="product-view">VIEW DETAILS</span></Link>
      {stock === 0 ? <span className="product-tag stock-badge sold-out">SOLD OUT</span> : stock <= LOW_STOCK_THRESHOLD ? <span className="product-tag stock-badge low-stock">LOW STOCK</span> : product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`favorite-button ${saved ? 'is-saved' : ''}`} aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} aria-pressed={saved} onClick={() => onToggleSaved(product.id)}><Heart size={19} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} /></button>
    </div>
    <div className="product-meta"><p>{product.type}</p><div><h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3><span>{formatMoney(product.price)}</span></div></div>
  </article>
}
