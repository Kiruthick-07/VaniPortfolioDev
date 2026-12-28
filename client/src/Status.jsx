const statusItems = [
  {
    id: 'shipping',
    title: 'Fast Shipping',
    description: 'All over India shipping',
    icon: <><path d="M3 6h11v11H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7.5" cy="18" r="1.5" /><circle cx="17.5" cy="18" r="1.5" /></>,
  },
  {
    id: 'support',
    title: 'Dedicated Support',
    description: '24/7 client assistance',
    icon: <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M4 12h3v7H6a2 2 0 0 1-2-2zM20 12h-3v7h1a2 2 0 0 0 2-2z" /><path d="M17 20h-5" /></>,
  },
  {
    id: 'customers',
    title: '10,000+ Customers',
    description: 'Served with trust & care',
    icon: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1z" /><path d="M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20h-3" /></>,
  },
  {
    id: 'heritage',
    title: '20+ Years Heritage',
    description: 'Fine Indian craftsmanship',
    icon: <><circle cx="12" cy="8" r="5" /><path d="m9 12-1 9 4-2 4 2-1-9" /></>,
  },
]

// Highlight the shipping, support, customer, and heritage promises of Vāni.
export default function Status() {
  return (
    <section className="status-section" aria-labelledby="status-heading">
      <div className="status-heading">
        <h2 id="status-heading">Why Choose Us?</h2>
        <p>Pillars of our commitment to you</p>
      </div>
      <ul className="status-list">
        {statusItems.map((item) => (
          <li className="status-item" key={item.id}>
            <svg
              className="status-icon"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {item.icon}
            </svg>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}