import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return <main id="main" className="empty-page section-shell"><p className="eyebrow">PAGE NOT FOUND</p><h1>A different path awaits.</h1><p>The page you're looking for isn't part of this collection.</p><Link className="dark-button" to="/">BACK TO HOME</Link></main>
}
