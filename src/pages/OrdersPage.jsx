import { Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext.jsx'

export default function OrdersPage() {
  const { orders, formatMoney } = useShop()
  return <main id="main" className="orders-page section-shell"><div className="page-intro"><p className="eyebrow">YOUR LUXORA EDIT</p><h1>Order history<span className="heading-period">.</span></h1><p>Demo orders placed on this device appear here with their current status.</p></div>{orders.length ? <div className="orders-list">{orders.map(order => <article className="order-row" key={order.id}><div><p className="eyebrow">{new Date(order.createdAt).toLocaleDateString()}</p><h2>{order.number}</h2><p>{order.items.reduce((sum, line) => sum + line.quantity, 0)} {order.items.length === 1 ? 'piece' : 'pieces'} · {formatMoney(order.total ?? order.subtotal)}</p></div><span className="status-pill">{order.status}</span><Link to={`/order/${order.id}`}>VIEW ORDER <span aria-hidden="true">↗</span></Link></article>)}</div> : <div className="empty-state"><Package size={34} strokeWidth={1.2} /><h2>No demo orders yet.</h2><p>When you place a demo order, its details and status will appear here on this device.</p><Link className="dark-button" to="/shop">EXPLORE THE SHOP</Link></div>}</main>
}
