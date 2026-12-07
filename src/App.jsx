import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import CartPage from './pages/CartPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import { useShop } from './context/ShopContext.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const { toast, notify } = useShop()
  const { pathname } = useLocation()
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/')
  return <>
    <ScrollToTop />
    <a className="skip-link" href="#main">Skip to content</a>
    {!isAdmin && <Header />}
    <Routes>
      <Route path="/admin/*" element={<AdminPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/order/:id" element={<OrderPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    {!isAdmin && <Footer />}
    {toast && <div className="toast" role="status">{toast}<button onClick={() => notify('')} aria-label="Dismiss notification">×</button></div>}
  </>
}
