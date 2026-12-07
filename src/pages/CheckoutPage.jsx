import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LockKeyhole, ShoppingBag } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'
import { validateOrder } from '../services/orderService.js'

const fields = [
  ['fullName', 'Full name', 'name'], ['email', 'Email address', 'email'], ['phone', 'Phone number', 'tel'],
  ['address', 'Street address', 'street-address'], ['apartment', 'Apartment or suite (optional)', 'address-line2'],
  ['city', 'City', 'address-level2'], ['region', 'State / region', 'address-level1'],
  ['postalCode', 'Postal code', 'postal-code'], ['country', 'Country', 'country-name'],
]

export default function CheckoutPage() {
  const { cart, subtotal, inventory, placeDemoOrder, findProduct, products, formatMoney, shipping } = useShop()
  const [customer, setCustomer] = useState({ fullName: '', email: '', phone: '', address: '', apartment: '', city: '', region: '', postalCode: '', country: '' })
  const [paymentMethod, setPaymentMethod] = useState('Demo card')
  const submitting = useRef(false)
  const navigate = useNavigate()
  const stockError = cart.length ? validateOrder(cart, inventory, products) : null

  function submit(event) {
    event.preventDefault()
    if (submitting.current || stockError) return
    submitting.current = true
    const result = placeDemoOrder(customer, paymentMethod)
    if (result.ok) navigate(`/order/${result.order.id}`, { replace: true })
    else submitting.current = false
  }

  if (!cart.length) return <main id="main" className="cart-page section-shell"><div className="page-intro"><p className="eyebrow">CHECKOUT</p><h1>Your bag is empty.</h1><p>Add something beautiful before continuing.</p></div><div className="empty-state"><ShoppingBag size={34} strokeWidth={1.2} /><h2>Nothing to check out yet.</h2><Link className="dark-button" to="/shop">EXPLORE THE SHOP</Link></div></main>

  return <main id="main" className="checkout-page section-shell">
    <div className="page-intro"><p className="eyebrow">THE FINAL DETAILS</p><h1>Checkout<span className="heading-period">.</span></h1><p>Complete a local demo order. No payment is processed and nothing is shipped.</p></div>
    <div className="checkout-layout"><form className="checkout-form" id="checkout-form" onSubmit={submit}>
      <section className="checkout-panel"><div className="checkout-panel-heading"><span>01</span><h2>Customer information</h2></div><div className="checkout-fields">{fields.slice(0, 3).map(([name, label, autoComplete]) => <label key={name} className={name === 'fullName' || name === 'email' ? 'field-wide' : ''}><span>{label.toUpperCase()}</span><input name={name} type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'text'} autoComplete={autoComplete} value={customer[name]} onChange={event => setCustomer(value => ({ ...value, [name]: event.target.value }))} required /></label>)}</div></section>
      <section className="checkout-panel"><div className="checkout-panel-heading"><span>02</span><h2>Shipping address</h2></div><div className="checkout-fields">{fields.slice(3).map(([name, label, autoComplete]) => <label key={name} className={name === 'address' || name === 'apartment' ? 'field-wide' : ''}><span>{label.toUpperCase()}</span><input name={name} type="text" autoComplete={autoComplete} value={customer[name]} onChange={event => setCustomer(value => ({ ...value, [name]: event.target.value }))} required={name !== 'apartment'} /></label>)}</div></section>
      <section className="checkout-panel"><div className="checkout-panel-heading"><span>03</span><h2>Demo payment</h2></div><p className="payment-intro">Choose a demonstration option. Do not enter card information; this site does not process payments.</p><div className="payment-options"><label className={paymentMethod === 'Demo card' ? 'selected' : ''}><input type="radio" name="payment" value="Demo card" checked={paymentMethod === 'Demo card'} onChange={event => setPaymentMethod(event.target.value)} /><span><strong>Demo card</strong><small>No card details required</small></span></label><label className={paymentMethod === 'Pay on delivery (demo)' ? 'selected' : ''}><input type="radio" name="payment" value="Pay on delivery (demo)" checked={paymentMethod === 'Pay on delivery (demo)'} onChange={event => setPaymentMethod(event.target.value)} /><span><strong>Pay on delivery (demo)</strong><small>No collection or fulfillment</small></span></label></div></section>
    </form><aside className="checkout-summary"><h2>Your order</h2><div className="checkout-summary-items">{cart.map(line => { const product = findProduct(line.productId); return product && <div className="checkout-summary-item" key={line.key}><img src={product.image} alt="" /><div><strong>{product.name}</strong><span>{line.size} / {line.color} · Qty {line.quantity}</span></div><span>{formatMoney(product.price * line.quantity)}</span></div> })}</div><div className="summary-line"><span>Subtotal</span><strong>{formatMoney(subtotal)}</strong></div><div className="summary-line"><span>Demo shipping</span><strong>{formatMoney(shipping)}</strong></div><div className="summary-line summary-total"><span>Demo total</span><strong>{formatMoney(subtotal + shipping)}</strong></div>{stockError && <p className="checkout-stock-error" role="alert">{stockError}</p>}<button className="add-to-bag" type="submit" form="checkout-form" disabled={Boolean(stockError)}><LockKeyhole size={17} /> PLACE DEMO ORDER</button><p>Orders and stock are saved only in this browser. No real payment or shipment takes place.</p><Link className="continue-shopping" to="/cart">← RETURN TO BAG</Link></aside></div>
  </main>
}
