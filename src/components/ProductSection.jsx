import { Link } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'

export default function ProductSection({ id, eyebrow, title, description, products, savedItems, onToggleSaved }) {
  return <section className="product-section section-shell" id={id}>
    <div className="section-heading product-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p className="section-description">{description}</p></div><Link className="text-link" to="/shop">EXPLORE THE COLLECTION <span aria-hidden="true">↗</span></Link></div>
    <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} saved={savedItems.includes(product.id)} onToggleSaved={onToggleSaved} />)}</div>
  </section>
}
