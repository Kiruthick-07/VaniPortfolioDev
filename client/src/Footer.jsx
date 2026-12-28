import { useState } from 'react'
import logo from './assets/Elegant Vāni Lotus Wordmark.svg'

const shopLinks = [
  { label: 'All Collections', href: '#collection' },
  { label: 'New Arrivals', href: '#latest-arrivals' },
  { label: 'Browse Designs', href: '#browse-products' },
  { label: 'Silk Sarees', href: '#sarees' },
  { label: 'Dhothis', href: '#dhothis' },
  { label: 'Kids Festive', href: '#kids' },
]

const careLinks = [
  { label: 'Our Heritage', href: '#consult' },
  { label: 'Master Artisans', href: '#consult' },
  { label: 'Silk Care Guide', href: '#browse-products' },
  { label: 'Shipping & Delivery', href: '#status-heading' },
  { label: 'Returns & Exchanges', href: '#status-heading' },
]

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/',
    icon: <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z" />,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/',
    icon: (
      <>
        <path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L4 20.5l1.2-3.9a8.5 8.5 0 1 1 15.3-4.8Z" />
        <path d="M9.4 9.2c.2-.3.5-.3.7-.2l1 .5c.2.1.3.4.2.6l-.5.9c-.1.2-.1.4.1.6a5.4 5.4 0 0 0 2.5 2.1c.2.1.4 0 .6-.2l.6-.7c.2-.2.5-.2.7-.1l1.1.6c.2.1.3.4.2.6-.3.9-1.2 1.4-2.1 1.2a8.4 8.4 0 0 1-5.1-4.3c-.3-.7-.2-1.4.1-1.8Z" />
      </>
    ),
  },
  {
    name: 'Pinterest',
    href: 'https://pinterest.com/',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M10.5 17.5 12 11m0 0a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.8.2-2.2-.5" />
      </>
    ),
  },
]

// Render the luxury emerald-and-gold footer with newsletter signup, curated links, and contact details.
export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="footer-ornament" aria-hidden="true">
        <span className="footer-ornament-line" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 20c-4-3-7-7-7-11 3 1 5 3 7 6 2-3 4-5 7-6 0 4-3 8-7 11Z" />
          <path d="M12 20C8 16 7 11 9 6c2 2 3 5 3 9 0-4 1-7 3-9 2 5 1 10-3 14Z" />
        </svg>
        <span className="footer-ornament-line" />
      </div>

      <div className="footer-inner">
        <div className="footer-newsletter">
          <div className="footer-newsletter-copy">
            <p className="footer-eyebrow">Join the Loom Circle</p>
            <h2>Fresh loom drops &amp; festive previews</h2>
          </div>

          {subscribed ? (
            <p className="footer-newsletter-success" role="status">
              Thank you for subscribing — welcome to Vāni.
            </p>
          ) : (
            <form className="footer-newsletter-form" onSubmit={handleSubmit}>
              <label className="visually-hidden" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit">
                <span>Subscribe</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
          )}
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <a className="footer-logo-link" href="#top" aria-label="Vāni home">
              <img src={logo} alt="Vāni" />
            </a>
            <p className="footer-tagline">
              Timeless South Indian silk sarees, handwoven Kanchipurams, and
              festive attire crafted with over 20 years of heritage.
            </p>
            <div className="footer-socials" aria-label="Follow Vāni">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  className="footer-social-link"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-column" aria-label="Shop">
            <h3>Shop</h3>
            <ul>
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-column" aria-label="About and Care">
            <h3>About &amp; Care</h3>
            <ul>
              {careLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-column footer-contact">
            <h3>Visit &amp; Contact</h3>
            <ul>
              <li>Kanchipuram &amp; Chennai, Tamil Nadu</li>
              <li>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <a href="mailto:hello@vaniweaves.in">hello@vaniweaves.in</a>
              </li>
              <li className="footer-hours">Mon – Sun · 10:00 AM – 8:30 PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vāni. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#terms">Terms of Service</a>
            <span aria-hidden="true">·</span>
            <span>Handcrafted in India</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
