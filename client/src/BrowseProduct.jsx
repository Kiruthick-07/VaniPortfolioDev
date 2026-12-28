import { useMemo, useState } from 'react'
import emeraldTempleImg from './assets/products/emerald-temple.jpg'
import marigoldRubyImg from './assets/products/marigold-ruby.jpg'
import midnightIndigoImg from './assets/products/midnight-indigo.jpg'
import plumRoseImg from './assets/products/plum-rose.jpg'
import raniBottleImg from './assets/products/rani-bottle.jpg'

const MIN_PRICE = 1800
const MAX_PRICE = 4500

const categories = [
  'Kanchipuram Silk',
  'Soft Silk Sarees',
  'Festive Silk Sarees',
  'Kerala Kasavu',
  'Bridal Silk Sarees',
  'Heritage Edit',
  'Temple Zari Weaves',
  'Pure Silk Collection',
]

const styles = [
  'Traditional',
  'Bridal',
  'Festive',
  'Classic',
  'Minimal',
  'Royal',
]

const colorOptions = [
  { id: 'emerald', label: 'Emerald', swatch: '#174d3f' },
  { id: 'mustard', label: 'Mustard Gold', swatch: '#c9972e' },
  { id: 'plum', label: 'Royal Plum', swatch: '#5e2c44' },
  { id: 'rani', label: 'Rani Pink', swatch: '#a92758' },
  { id: 'indigo', label: 'Midnight Indigo', swatch: '#23314f' },
  { id: 'maroon', label: 'Temple Maroon', swatch: '#74232d' },
  { id: 'ivory', label: 'Ivory Cream', swatch: '#efe8d8' },
]

const catalogProducts = [
  {
    id: 'temple-green-zari',
    name: 'Temple Green Antique Zari',
    category: 'Kanchipuram Silk',
    style: 'Traditional',
    price: 2499,
    popularity: 98,
    newest: 10,
    colors: ['emerald', 'maroon'],
    swatches: ['#174d3f', '#7a2b2b', '#d4b062'],
    image: emeraldTempleImg,
  },
  {
    id: 'marigold-ruby-kanchipuram',
    name: 'Marigold Mustard Ruby Border',
    category: 'Kanchipuram Silk',
    style: 'Festive',
    price: 2699,
    popularity: 94,
    newest: 8,
    colors: ['mustard', 'rani'],
    swatches: ['#c9972e', '#a31f5c', '#e6c56f'],
    image: marigoldRubyImg,
  },
  {
    id: 'royal-plum-rose-silk',
    name: 'Royal Plum Rose Zari',
    category: 'Soft Silk Sarees',
    style: 'Royal',
    price: 2899,
    popularity: 91,
    newest: 9,
    colors: ['plum', 'rani'],
    swatches: ['#5e2c44', '#c12c68', '#d9b561'],
    image: plumRoseImg,
  },
  {
    id: 'rani-pink-bottle-green',
    name: 'Rani Pink Bottle Green Pallu',
    category: 'Festive Silk Sarees',
    style: 'Bridal',
    price: 3499,
    popularity: 97,
    newest: 11,
    colors: ['rani', 'emerald'],
    swatches: ['#b8235d', '#1c4d3c', '#dfc06e'],
    image: raniBottleImg,
  },
  {
    id: 'midnight-indigo-heritage',
    name: 'Midnight Indigo Peacock Zari',
    category: 'Heritage Edit',
    style: 'Classic',
    price: 3299,
    popularity: 95,
    newest: 12,
    colors: ['indigo', 'mustard'],
    swatches: ['#23314f', '#a78349', '#efe8d8'],
    image: midnightIndigoImg,
  },
  {
    id: 'burnished-emerald-border',
    name: 'Burnished Copper Emerald Weave',
    category: 'Pure Silk Collection',
    style: 'Traditional',
    price: 2599,
    popularity: 86,
    newest: 6,
    colors: ['emerald', 'maroon'],
    swatches: ['#824c30', '#1e5c4a', '#e3c26d'],
    image: emeraldTempleImg,
  },
  {
    id: 'ivory-kasavu-gold',
    name: 'Ivory Tissue Gold Kasavu',
    category: 'Kerala Kasavu',
    style: 'Minimal',
    price: 2199,
    popularity: 89,
    newest: 7,
    colors: ['ivory', 'mustard'],
    swatches: ['#efe8d8', '#c9a24b', '#8d6e35'],
    image: marigoldRubyImg,
  },
  {
    id: 'peacock-teal-bridal',
    name: 'Peacock Teal Magenta Bridal',
    category: 'Bridal Silk Sarees',
    style: 'Bridal',
    price: 4299,
    popularity: 93,
    newest: 5,
    colors: ['indigo', 'rani'],
    swatches: ['#114b5b', '#8f2454', '#e0bc66'],
    image: midnightIndigoImg,
  },
  {
    id: 'sandalwood-maroon-temple',
    name: 'Sandalwood Maroon Temple Border',
    category: 'Temple Zari Weaves',
    style: 'Classic',
    price: 2999,
    popularity: 84,
    newest: 4,
    colors: ['maroon', 'ivory'],
    swatches: ['#b99f7d', '#6d1f2a', '#d8b460'],
    image: plumRoseImg,
  },
  {
    id: 'vermilion-gold-buttis',
    name: 'Vermilion Antique Gold Buttis',
    category: 'Festive Silk Sarees',
    style: 'Festive',
    price: 3899,
    popularity: 90,
    newest: 3,
    colors: ['rani', 'maroon'],
    swatches: ['#9c2320', '#b88a2e', '#e7c46d'],
    image: raniBottleImg,
  },
  {
    id: 'deep-forest-heirloom',
    name: 'Deep Forest Heirloom Silk',
    category: 'Heritage Edit',
    style: 'Royal',
    price: 3699,
    popularity: 88,
    newest: 2,
    colors: ['emerald', 'mustard'],
    swatches: ['#184237', '#8f312d', '#d3ae5c'],
    image: emeraldTempleImg,
  },
  {
    id: 'temple-saffron-pure-silk',
    name: 'Saffron Checks Classic Border',
    category: 'Soft Silk Sarees',
    style: 'Minimal',
    price: 1999,
    popularity: 82,
    newest: 1,
    colors: ['mustard', 'ivory'],
    swatches: ['#d19b32', '#9c2459', '#f2eadb'],
    image: marigoldRubyImg,
  },
]

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Arrivals' },
]

function ChevronIcon({ isOpen }) {
  return (
    <svg
      className={`browse-chevron${isOpen ? ' is-open' : ''}`}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function FilterGroup({ title, isOpen, onToggle, children }) {
  return (
    <div className="browse-filter-group">
      <button
        type="button"
        className="browse-filter-trigger"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span>{title}</span>
        <ChevronIcon isOpen={isOpen} />
      </button>
      {isOpen && <div className="browse-filter-panel">{children}</div>}
    </div>
  )
}

// Format rupees cleanly using Indian digit grouping.
function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

// Render the filterable, sortable product catalog with sidebar accordions and wishlist toggles.
export default function BrowseProduct() {
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedStyles, setSelectedStyles] = useState([])
  const [selectedColors, setSelectedColors] = useState([])
  const [priceRange, setPriceRange] = useState([MIN_PRICE, MAX_PRICE])
  const [sortBy, setSortBy] = useState('popular')
  const [favorites, setFavorites] = useState([])
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    style: true,
    color: false,
  })

  const toggleSection = (key) => {
    setOpenSections((current) => ({ ...current, [key]: !current[key] }))
  }

  const toggleItem = (setter, value) => {
    setter((current) => (
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    ))
  }

  const toggleFavorite = (productId) => {
    setFavorites((current) => (
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    ))
  }

  const hasActiveFilters = (
    selectedCategories.length > 0
    || selectedStyles.length > 0
    || selectedColors.length > 0
    || priceRange[0] > MIN_PRICE
    || priceRange[1] < MAX_PRICE
  )

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedStyles([])
    setSelectedColors([])
    setPriceRange([MIN_PRICE, MAX_PRICE])
  }

  const handleMinPriceChange = (event) => {
    const nextMin = Number(event.target.value)
    setPriceRange(([, max]) => [Math.min(nextMin, max - 100), max])
  }

  const handleMaxPriceChange = (event) => {
    const nextMax = Number(event.target.value)
    setPriceRange(([min]) => [min, Math.max(nextMax, min + 100)])
  }

  const minPercent = ((priceRange[0] - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100
  const maxPercent = ((priceRange[1] - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100

  const filteredProducts = useMemo(() => {
    const filtered = catalogProducts.filter((product) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false
      }
      if (selectedStyles.length > 0 && !selectedStyles.includes(product.style)) {
        return false
      }
      if (
        selectedColors.length > 0
        && !product.colors.some((color) => selectedColors.includes(color))
      ) {
        return false
      }
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false
      }
      return true
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'newest') return b.newest - a.newest
      return b.popularity - a.popularity
    })
  }, [selectedCategories, selectedStyles, selectedColors, priceRange, sortBy])

  const activeFilterCount = (
    selectedCategories.length
    + selectedStyles.length
    + selectedColors.length
    + (priceRange[0] > MIN_PRICE || priceRange[1] < MAX_PRICE ? 1 : 0)
  )

  return (
    <section
      id="browse-products"
      className="browse-section"
      aria-labelledby="browse-products-heading"
    >
      <header className="browse-header">
        <p className="browse-eyebrow">Curated Handloom Edit</p>
        <h2 id="browse-products-heading">Browse Silk Designs</h2>
      </header>

      <div className="browse-layout">
        <aside
          className={`browse-sidebar${mobileFiltersOpen ? ' is-open' : ''}`}
          aria-label="Product filters"
        >
          <div className="browse-sidebar-head">
            <div className="browse-sidebar-title">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              <span>Filters</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                className="browse-clear-btn"
                onClick={clearFilters}
              >
                Clear all
              </button>
            )}
          </div>

          <FilterGroup
            title="Category"
            isOpen={openSections.category}
            onToggle={() => toggleSection('category')}
          >
            <ul className="browse-check-list">
              {categories.map((category) => (
                <li key={category}>
                  <label className="browse-check-label">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleItem(setSelectedCategories, category)}
                    />
                    <span>{category}</span>
                  </label>
                </li>
              ))}
            </ul>
          </FilterGroup>

          <FilterGroup
            title="Price Range"
            isOpen={openSections.price}
            onToggle={() => toggleSection('price')}
          >
            <div className="browse-price-display">
              <strong>{formatInr(priceRange[0])} – {formatInr(priceRange[1])}</strong>
              <span>/ saree</span>
            </div>
            <div className="browse-range-slider">
              <div className="browse-range-track" aria-hidden="true" />
              <div
                className="browse-range-fill"
                aria-hidden="true"
                style={{
                  left: `${minPercent}%`,
                  right: `${100 - maxPercent}%`,
                }}
              />
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={100}
                value={priceRange[0]}
                aria-label="Minimum price"
                onChange={handleMinPriceChange}
              />
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={100}
                value={priceRange[1]}
                aria-label="Maximum price"
                onChange={handleMaxPriceChange}
              />
            </div>
          </FilterGroup>

          <FilterGroup
            title="Style"
            isOpen={openSections.style}
            onToggle={() => toggleSection('style')}
          >
            <ul className="browse-check-list">
              {styles.map((style) => (
                <li key={style}>
                  <label className="browse-check-label">
                    <input
                      type="checkbox"
                      checked={selectedStyles.includes(style)}
                      onChange={() => toggleItem(setSelectedStyles, style)}
                    />
                    <span>{style}</span>
                  </label>
                </li>
              ))}
            </ul>
          </FilterGroup>

          <FilterGroup
            title="Color"
            isOpen={openSections.color}
            onToggle={() => toggleSection('color')}
          >
            <ul className="browse-check-list">
              {colorOptions.map((color) => (
                <li key={color.id}>
                  <label className="browse-check-label">
                    <input
                      type="checkbox"
                      checked={selectedColors.includes(color.id)}
                      onChange={() => toggleItem(setSelectedColors, color.id)}
                    />
                    <span
                      className="browse-color-chip"
                      aria-hidden="true"
                      style={{ backgroundColor: color.swatch }}
                    />
                    <span>{color.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </FilterGroup>
        </aside>

        <div className="browse-results">
          <div className="browse-toolbar">
            <button
              type="button"
              className="browse-mobile-filter-btn"
              aria-expanded={mobileFiltersOpen}
              onClick={() => setMobileFiltersOpen((open) => !open)}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <div className="browse-toolbar-right">
              <p className="browse-count" aria-live="polite">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'design' : 'designs'}
              </p>
              <label className="visually-hidden" htmlFor="browse-sort">Sort designs</label>
              <div className="browse-sort-wrap">
                <select
                  id="browse-sort"
                  className="browse-sort"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <svg
                  className="browse-sort-chevron"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="browse-empty">
              <p>No silk designs match the selected filters.</p>
              <button
                type="button"
                className="browse-empty-btn"
                onClick={clearFilters}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="browse-grid">
              {filteredProducts.map((product) => {
                const isFavorite = favorites.includes(product.id)

                return (
                  <article className="browse-card" key={product.id}>
                    <div className="browse-card-media">
                      <img
                        src={product.image}
                        alt={`${product.name} folded silk saree`}
                        loading="lazy"
                      />
                      <button
                        type="button"
                        className={`browse-favorite${isFavorite ? ' is-favorite' : ''}`}
                        aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} wishlist`}
                        aria-pressed={isFavorite}
                        onClick={() => toggleFavorite(product.id)}
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill={isFavorite ? 'currentColor' : 'none'}
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                        </svg>
                      </button>
                    </div>

                    <div className="browse-card-body">
                      <h3>{product.name}</h3>
                      <p className="browse-card-meta">
                        {product.category} · {product.style}
                      </p>
                      <div className="browse-card-footer">
                        <p className="browse-card-price">From {formatInr(product.price)}</p>
                        <div className="browse-swatches" aria-label="Available color palette">
                          {product.swatches.map((swatch, index) => (
                            <span
                              key={`${product.id}-swatch-${index}`}
                              className="browse-swatch"
                              style={{ backgroundColor: swatch }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
