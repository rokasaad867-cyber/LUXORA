import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { useShop } from '../context/ShopContext.jsx'

const categoryOptions = ['Clothing', 'Bags', 'Shoes', 'Jewelry', 'Accessories']
const priceOptions = [['All prices', ''], ['Under $100', 'under100'], ['$100 – $250', '100-250'], ['$250 and above', 'over250']]

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const { wishlist, toggleWishlist, products } = useShop()
  const query = params.get('q') || ''
  const department = params.get('department') || ''
  const category = params.get('category') || ''
  const price = params.get('price') || ''
  const sort = params.get('sort') || 'featured'

  function setFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const items = products.filter(product => {
      if (department && product.department !== department) return false
      if (category && product.category !== category) return false
      if (price === 'under100' && product.price >= 100) return false
      if (price === '100-250' && (product.price < 100 || product.price > 250)) return false
      if (price === 'over250' && product.price < 250) return false
      if (term && !`${product.name} ${product.description} ${product.type}`.toLowerCase().includes(term)) return false
      return true
    })
    if (sort === 'price-low') items.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') items.sort((a, b) => b.price - a.price)
    if (sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'newest') items.sort((a, b) => Number(Boolean(b.tag)) - Number(Boolean(a.tag)))
    return items
  }, [products, query, department, category, price, sort])

  const activeCount = [department, category, price].filter(Boolean).length

  return <main id="main" className="shop-page">
    <div className="page-intro section-shell"><p className="eyebrow">THE LUXORA EDIT</p><h1>Discover your <em>next favorite.</em></h1><p>Considered pieces for every part of your day. Explore the collection, find your point of view.</p></div>
    <div className="shop-layout section-shell">
      <aside className={`shop-filters ${filtersOpen ? 'open' : ''}`} aria-label="Product filters">
        <div className="filter-title"><span>FILTER BY</span><button className="filter-close" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X size={20} /></button></div>
        <div className="filter-group"><h2>DEPARTMENT</h2>{['All', 'Women', 'Men', 'Unisex'].map(value => <button key={value} className={`filter-option ${department === (value === 'All' ? '' : value) ? 'active' : ''}`} aria-pressed={department === (value === 'All' ? '' : value)} onClick={() => setFilter('department', value === 'All' ? '' : value)}>{value}</button>)}</div>
        <div className="filter-group"><h2>CATEGORY</h2><button className={`filter-option ${!category ? 'active' : ''}`} aria-pressed={!category} onClick={() => setFilter('category', '')}>All categories</button>{categoryOptions.map(value => <button key={value} className={`filter-option ${category === value ? 'active' : ''}`} aria-pressed={category === value} onClick={() => setFilter('category', value)}>{value}</button>)}</div>
        <div className="filter-group"><h2>PRICE</h2>{priceOptions.map(([label, value]) => <button key={label} className={`filter-option ${price === value ? 'active' : ''}`} aria-pressed={price === value} onClick={() => setFilter('price', value)}>{label}</button>)}</div>
        {activeCount > 0 && <button className="clear-filters" onClick={() => setParams(query ? { q: query } : {})}>CLEAR FILTERS</button>}
      </aside>
      <div className="shop-content">
        <div className="shop-toolbar"><button className="mobile-filter-toggle" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={17} /> FILTERS {activeCount > 0 && `(${activeCount})`}</button><span>{results.length} {results.length === 1 ? 'PIECE' : 'PIECES'}</span><label className="sort-control">SORT BY <select aria-label="Sort products" value={sort} onChange={event => setFilter('sort', event.target.value)}><option value="featured">Featured</option><option value="newest">New arrivals</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A to Z</option></select></label></div>
        <form className="shop-search" onSubmit={event => event.preventDefault()} role="search"><Search size={18} /><input type="search" aria-label="Search products" placeholder="Search styles, materials, and more" value={query} onChange={event => setFilter('q', event.target.value)} />{query && <button type="button" aria-label="Clear search" onClick={() => setFilter('q', '')}><X size={17} /></button>}</form>
        {results.length ? <div className="shop-product-grid">{results.map(product => <ProductCard key={product.id} product={product} saved={wishlist.includes(product.id)} onToggleSaved={toggleWishlist} />)}</div> : <div className="empty-state"><Search size={30} strokeWidth={1.2} /><h2>No pieces found.</h2><p>Try a different search or clear your filters to see the full collection.</p><button className="dark-button" onClick={() => setParams({})}>VIEW ALL PRODUCTS</button></div>}
      </div>
    </div>
    <div className="shop-end-note section-shell"><span>THE LUXORA COLLECTION</span><Link to="/">BACK TO HOME <span aria-hidden="true">↗</span></Link></div>
  </main>
}
