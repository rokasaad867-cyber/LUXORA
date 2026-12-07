import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { useShop } from '../context/ShopContext.jsx'

export default function WishlistPage() {
  const { wishlist, toggleWishlist, findProduct } = useShop()
  const items = wishlist.map(findProduct).filter(Boolean)
  return <main id="main" className="saved-page section-shell"><div className="page-intro"><p className="eyebrow">YOUR EDIT</p><h1>Saved with <em>intention.</em></h1><p>Keep the pieces that speak to you close.</p></div>{items.length ? <><div className="saved-heading"><span>{items.length} {items.length === 1 ? 'SAVED PIECE' : 'SAVED PIECES'}</span><Link to="/shop">CONTINUE EXPLORING <span aria-hidden="true">↗</span></Link></div><div className="shop-product-grid">{items.map(product => <ProductCard key={product.id} product={product} saved onToggleSaved={toggleWishlist} />)}</div></> : <div className="empty-state"><Heart size={34} strokeWidth={1.2} /><h2>Your wishlist is waiting.</h2><p>Save pieces you love while exploring the collection. They'll stay here on this device.</p><Link className="dark-button" to="/shop">EXPLORE THE SHOP</Link></div>}</main>
}
