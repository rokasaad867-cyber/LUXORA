import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'

const links = [
  ['Shop All', '/shop'],
  ['New Arrivals', '/shop?sort=newest'],
  ['Women', '/shop?department=Women'],
  ['Men', '/shop?department=Men'],
  ['Accessories', '/shop?category=Accessories'],
  ['Orders', '/orders'],
]

export default function Header() {
  const { wishlist, cartCount, settings } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  useEffect(() => { setMenuOpen(false); setSearchOpen(false) }, [location.pathname, location.search])

  function search(event) {
    event.preventDefault()
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
    setSearchOpen(false)
  }

  return <>
    <div className="announcement">A STUDY IN PERSONAL STYLE <span aria-hidden="true">✦</span> A FICTIONAL PORTFOLIO EXPERIENCE</div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <Link className="wordmark" to="/" aria-label={`${settings.storeName} home`}>{settings.storeName}<span className="wordmark-dot">.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, target]) => <Link to={target} key={label}>{label}</Link>)}</nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}><Search size={20} strokeWidth={1.6} /></button>
          <Link className="icon-button wishlist-trigger" to="/wishlist" aria-label={`Wishlist, ${wishlist.length} saved items`}><Heart size={20} strokeWidth={1.6} />{wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}</Link>
          <Link className="icon-button cart-trigger" to="/cart" aria-label={`Shopping bag, ${cartCount} items`}><ShoppingBag size={20} strokeWidth={1.6} />{cartCount > 0 && <span className="count-badge">{cartCount}</span>}</Link>
        </div>
      </div>
      {searchOpen && <form className="search-panel" onSubmit={search} role="search"><label htmlFor="site-search">Search the collection</label><div><input id="site-search" type="search" autoFocus placeholder="What are you looking for?" value={query} onChange={event => setQuery(event.target.value)} /><button type="submit">SEARCH</button></div></form>}
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, target]) => <Link to={target} key={label} onClick={() => setMenuOpen(false)}>{label}</Link>)}<Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist ({wishlist.length})</Link><Link to="/cart" onClick={() => setMenuOpen(false)}>Your Bag ({cartCount})</Link></nav>}
    </header>
  </>
}
