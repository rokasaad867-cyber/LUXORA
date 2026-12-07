import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Package, RotateCcw, ShieldCheck } from 'lucide-react'
import ProductSection from '../components/ProductSection.jsx'
import { categories } from '../data/catalog.js'
import { useShop } from '../context/ShopContext.jsx'

export default function HomePage() {
  const { wishlist, toggleWishlist, products } = useShop()
  const newArrivals = products.filter(product => product.tag === 'NEW').slice(0, 4)
  const bestSellers = products.filter(product => !newArrivals.includes(product)).slice(0, 4)
  const [newsletterState, setNewsletterState] = useState('idle')
  function subscribe(event) {
    event.preventDefault()
    setNewsletterState('success')
  }
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-image" src="/images/hero.jpg" alt="Editorial fashion portrait in warm natural light" />
        <div className="hero-shade" />
        <div className="hero-content section-shell"><p className="hero-kicker">THE ART OF DRESSING WELL <span /> AUTUMN / WINTER 2026</p><h1 id="hero-title">Style is a<br /><em>state of mind.</em></h1><p>Thoughtfully chosen pieces for a life lived beautifully. Discover a wardrobe beyond the ordinary.</p><a className="light-button" href="/shop">DISCOVER THE COLLECTION <ArrowUpRight size={17} /></a></div>
        <div className="hero-bottom"><span>EST. IN IMAGINATION · 2026</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro-strip section-shell"><span className="small-rule" /><p>CURATED FOR THE<br /><em>way you live.</em></p><span>Considered design. Effortless expression. A point of view in every piece.</span></section>

      <section className="categories-section section-shell" id="categories"><div className="section-heading"><div><p className="eyebrow">THE EDIT</p><h2>Shop by category<span className="heading-period">.</span></h2></div><p className="section-heading-aside">Your next signature piece starts here.</p></div><div className="category-grid">{categories.map(category => <Link className="category-card" to={`/shop?${category.query}`} key={category.name} aria-label={`Explore ${category.name} collection`}><img src={category.image} alt={`${category.name} fashion editorial`} loading="lazy" style={{ objectPosition: category.position }} /><div className="category-overlay" /><span className="category-number">{category.count} / 05</span><div className="category-title"><h3>{category.name}</h3><ArrowUpRight size={23} strokeWidth={1.3} /></div></Link>)}</div></section>

      <ProductSection id="new-arrivals" eyebrow="JUST LANDED" title={<>New arrivals<span className="heading-period">.</span></>} description="Fresh perspectives for the season ahead." products={newArrivals} savedItems={wishlist} onToggleSaved={toggleWishlist} />

      <section className="collection-banner" id="story"><div className="collection-photo"><img src="/images/collection.jpg" alt="Modern fashion editorial for the seasonal collection" loading="lazy" /></div><div className="collection-copy"><p className="eyebrow">THE SEASONAL STORY / 2026</p><span className="collection-line" /><h2>For moments<br />that <em>matter.</em></h2><p>Quiet confidence in every detail. Explore a collection of considered silhouettes, tactile textures, and pieces made to become your own.</p><a className="dark-button" href="/shop">EXPLORE THE EDIT <ArrowUpRight size={17} /></a><span className="collection-edition">LUXORA EDITION NO. 01</span></div></section>

      <ProductSection id="best-sellers" eyebrow="THE MOST LOVED" title={<>Best sellers<span className="heading-period">.</span></>} description="Enduring favorites, chosen again and again." products={bestSellers} savedItems={wishlist} onToggleSaved={toggleWishlist} />

      <section className="benefits section-shell" aria-label="Our principles"><div className="benefit"><Package size={27} strokeWidth={1.25} /><h3>Thoughtfully curated</h3><p>Every piece selected with intention and an eye for lasting style.</p></div><div className="benefit"><ShieldCheck size={27} strokeWidth={1.25} /><h3>Quality in every detail</h3><p>An appreciation for considered materials and timeless design.</p></div><div className="benefit"><RotateCcw size={27} strokeWidth={1.25} /><h3>Made for your everyday</h3><p>Versatile essentials to wear, love, and make entirely your own.</p></div></section>

      <section className="newsletter" id="newsletter"><div className="newsletter-inner section-shell"><div><p className="eyebrow">LET'S STAY IN TOUCH</p><h2>A little more <em>Luxora.</em></h2><p>Editorial notes, new collections, and inspiration delivered to your inbox.</p></div><div className="newsletter-form-wrap"><form onSubmit={subscribe}><label htmlFor="email">YOUR EMAIL ADDRESS</label><div className="newsletter-input"><input id="email" type="email" placeholder="Enter your email address" autoComplete="email" required disabled={newsletterState === 'success'} /><button type="submit" aria-label="Subscribe to newsletter" disabled={newsletterState === 'success'}><ArrowUpRight size={23} /></button></div></form><p className="newsletter-note" role="status">{newsletterState === 'success' ? 'Thanks for your interest! This portfolio demo does not store email addresses.' : 'A portfolio demonstration. No emails are collected.'}</p></div></div></section>
    </main>
  )
}
