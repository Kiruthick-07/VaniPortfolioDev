import { useState } from 'react'
import logo from './assets/Elegant Vāni Lotus Wordmark.svg'

const iconStyle = { width: 23, height: 23, display: 'block' }

// Render the small line icons used by the search, account, bag, and menu controls.
function Icon({ name }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    user: <><circle cx="12" cy="7.5" r="3.5" /><path d="M4.5 21c.5-4.1 3.1-6.2 7.5-6.2s7 2.1 7.5 6.2" /></>,
    bag: <><path d="M4 8h16l1 13H3L4 8Z" /><path d="M8 9V6a4 4 0 0 1 8 0v3" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    lotus: <><path d="M12 20c-4-3-7-7-7-11 3 1 5 3 7 6 2-3 4-5 7-6 0 4-3 8-7 11Z" /><path d="M12 20C8 16 7 11 9 6c2 2 3 5 3 9 0-4 1-7 3-9 2 5 1 10-3 14ZM3 14c3 0 6 1 9 4m9-4c-3 0-6 1-9 4" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      style={iconStyle}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

// Build the shipping strip, desktop navigation, and collapsible mobile menu.
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const navLinkStyle = {
    color: 'inherit',
    textDecoration: 'none',
    position: 'relative',
    padding: '9px 0',
    whiteSpace: 'nowrap',
  }

  return (
    <header className="site-header" style={{ width: '100%', position: 'relative', zIndex: 5 }}>
      <div
        className="shipping-strip"
        style={{
          minHeight: 25,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          color: '#f8f2e7',
          backgroundColor: '#064638',
          fontFamily: 'Georgia, serif',
          fontSize: 14,
          letterSpacing: '.01em',
        }}
      >
        <span aria-hidden="true" className="shipping-flourish">—</span>
        <Icon name="lotus" />
        <span>Free Shipping on Orders Above ₹999</span>
        <Icon name="lotus" />
        <span aria-hidden="true" className="shipping-flourish">—</span>
      </div>

      <div
        className="navbar-main"
        style={{
          minHeight: 70,
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: 28,
          padding: '0 clamp(22px, 3.4vw, 56px)',
          color: '#123d33',
          backgroundColor: '#fbf7ef',
          borderBottom: '1px solid rgba(17, 58, 48, .12)',
        }}
      >
        <a href="#home" aria-label="Vāni home" className="brand-link" onClick={closeMenu}>
          <img src={logo} alt="Vāni" style={{ display: 'block', width: '100%', maxWidth: 198 }} />
        </a>

        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a className="nav-link is-active" style={navLinkStyle} href="#home" onClick={closeMenu}>Home</a>
          <a className="nav-link collection-link" style={navLinkStyle} href="#collection" onClick={closeMenu}>
            Collection <span className="collection-chevron"><Icon name="chevron" /></span>
          </a>
          <a className="nav-link" style={navLinkStyle} href="#about" onClick={closeMenu}>About</a>
        </nav>

        <div className="navbar-actions">
          <label className="search-box">
            <span className="visually-hidden">Search products</span>
            <input type="search" placeholder="Search sarees..." />
            <button type="button" aria-label="Search">
              <Icon name="search" />
            </button>
          </label>
          <span className="action-divider" aria-hidden="true" />
          <button type="button" className="icon-button" aria-label="Your account">
            <Icon name="user" />
          </button>
          <button type="button" className="icon-button bag-button" aria-label="Shopping bag, 0 items">
            <Icon name="bag" />
            <span className="bag-count">0</span>
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}