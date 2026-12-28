import silkBackdrop from './assets/products/emerald-temple.jpg'

// Delicate antique-gold lotus line-art ornament echoing Vāni's heritage identity.
function LotusFlourish({ className }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M90 156c-14-24-18-56-6-88 4-11 6-18 6-26 0 8 2 15 6 26 12 32 8 64-6 88Z" />
      <path d="M90 156c-28-14-48-40-50-72 16 8 30 22 40 42" />
      <path d="M90 156c28-14 48-40 50-72-16 8-30 22-40 42" />
      <path d="M90 156c-42-6-68-28-76-56 20 2 38 12 52 28" />
      <path d="M90 156c42-6 68-28 76-56-20 2-38 12-52 28" />
      <path d="M90 144V62" opacity=".55" />
      <path d="M74 128c-10-16-14-34-12-52" opacity=".55" />
      <path d="M106 128c10-16 14-34 12-52" opacity=".55" />
    </svg>
  )
}

// Display a floating rounded consultation call-to-action banner styled with crimson silk and gold accents.
export default function Consult() {
  return (
    <section
      id="consult"
      className="consult-section"
      aria-labelledby="consult-heading"
    >
      <div className="consult-card">
        <img
          className="consult-bg-image"
          src={silkBackdrop}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <div className="consult-bg-overlay" aria-hidden="true" />
        <LotusFlourish className="consult-flourish consult-flourish-top" />
        <LotusFlourish className="consult-flourish consult-flourish-bottom" />

        <div className="consult-content">
          <h2 id="consult-heading">Woven by Master Artisans</h2>
          <span className="consult-rule" aria-hidden="true" />
          <p>
            Over 20 years of bringing authentic, directly-sourced South Indian
            weaves from the loom to your wardrobe.
          </p>
          <div className="consult-actions">
            <a
              className="consult-btn consult-btn-primary"
              href="#browse-products"
            >
              <span>Explore Heritage Edit</span>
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
            </a>
            <a
              className="consult-btn consult-btn-secondary"
              href="#collection"
            >
              <span>View Collections</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
