import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/retail', label: 'Retail' },
  { to: '/membership', label: 'Membership' },
  { to: '/contact', label: 'Contact' },
]

const logoSrc = '/images/0bb1c337-2136-4e1d-8678-9e7a8deadad4.png'

const Layout = ({ children }) => {
  const { cartCount } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand">
          <img src={logoSrc} alt="Peak Origins logo" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-mark">Peak Origins</span>
            <span className="brand-sub">Tea</span>
          </div>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/cart" className="cart-chip" onClick={() => setMenuOpen(false)}>
          <span>Cart</span>
          <span className="pill">{cartCount}</span>
        </Link>
      </header>

      <main className="page-body">{children}</main>

      <footer className="site-footer">
        <div>
          <p className="brand-mark">Peak Origins Tea</p>
          <p className="muted">
            Carmel Valley, CA · Farmers markets across Monterey County and beyond · High mountain oolongs.
          </p>
        </div>
        <div className="footer-grid">
          <div>
            <p className="footer-title">Find us</p>
            <p className="muted">Weekly farmers markets and pop-ups</p>
            <p className="muted">Fresh hot + iced pours, to-go</p>
          </div>
          <div>
            <p className="footer-title">Connect</p>
            <p className="muted">hello@peakoriginstea.com</p>
            <p className="muted">Sign up for market schedule + releases</p>
          </div>
          <div>
            <p className="footer-title">Follow</p>
            <p className="muted">Tastings · New lots · Brew tips</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
