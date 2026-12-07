import { Facebook, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext.jsx'

export default function Footer() {
  const { settings } = useShop()
  return <footer className="footer">
    <div className="footer-main section-shell">
      <div className="footer-brand"><Link className="wordmark" to="/">{settings.storeName}<span className="wordmark-dot">.</span></Link><p>Fashion is personal. Style is forever.</p><div className="socials"><a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={19} /></a><a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={19} /></a></div></div>
      <div className="footer-column"><h3>EXPLORE</h3><Link to="/shop?sort=newest">New Arrivals</Link><Link to="/shop?department=Women">Women</Link><Link to="/shop?department=Men">Men</Link><Link to="/shop?category=Accessories">Accessories</Link></div>
      <div className="footer-column"><h3>DISCOVER</h3><Link to="/shop">The Shop</Link><Link to="/wishlist">Wishlist</Link><Link to="/cart">Your Bag</Link><Link to="/orders">Order History</Link></div>
      <div className="footer-column"><h3>THE DETAILS</h3><span>Fictional brand concept</span><span>{settings.contactEmail}</span><span>{settings.contactPhone}</span><span>No real payments or shipments</span></div>
    </div>
    <div className="footer-bottom section-shell"><span>© 2026 {settings.storeName}. A FICTIONAL FASHION PORTFOLIO DEMONSTRATION.</span><span>DESIGNED TO INSPIRE.</span></div>
  </footer>
}
