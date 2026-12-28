import { useState } from 'react'
import emeraldTempleImg from './assets/products/emerald-temple.jpg'
import marigoldRubyImg from './assets/products/marigold-ruby.jpg'
import midnightIndigoImg from './assets/products/midnight-indigo.jpg'
import plumRoseImg from './assets/products/plum-rose.jpg'
import raniBottleImg from './assets/products/rani-bottle.jpg'

const topRowProducts = [
  {
    id: 'c4u-emerald-heritage',
    category: 'Kanchipuram Silk',
    name: 'Temple Green Antique Zari',
    price: '₹2,499',
    image: emeraldTempleImg,
  },
  {
    id: 'c4u-marigold-festive',
    category: 'Handwoven Silk',
    name: 'Marigold Mustard Ruby Border',
    price: '₹2,699',
    image: marigoldRubyImg,
  },
  {
    id: 'c4u-plum-royale',
    category: 'Soft Silk Sarees',
    name: 'Royal Plum Rose Pink Zari',
    price: '₹2,899',
    image: plumRoseImg,
  },
  {
    id: 'c4u-rani-bridal',
    category: 'Festive Silk Sarees',
    name: 'Rani Pink Bottle Green Pallu',
    price: '₹3,199',
    image: raniBottleImg,
  },
  {
    id: 'c4u-indigo-classic',
    category: 'Heritage Edit',
    name: 'Midnight Indigo Peacock Zari',
    price: '₹3,299',
    image: midnightIndigoImg,
  },
  {
    id: 'c4u-copper-emerald',
    category: 'Pure Silk Collection',
    name: 'Forest Emerald Temple Weave',
    price: '₹2,599',
    image: emeraldTempleImg,
  },
]

const bottomRowProducts = [
  {
    id: 'c4u-midnight-heirloom',
    category: 'Bridal Silk Sarees',
    name: 'Peacock Indigo Antique Border',
    price: '₹3,799',
    image: midnightIndigoImg,
  },
  {
    id: 'c4u-vermilion-classic',
    category: 'Festive Silk Sarees',
    name: 'Ceremonial Rani Gold Buttis',
    price: '₹3,499',
    image: raniBottleImg,
  },
  {
    id: 'c4u-kasavu-mustard',
    category: 'Temple Zari Weaves',
    name: 'Saffron Gold Checks Weave',
    price: '₹2,299',
    image: marigoldRubyImg,
  },
  {
    id: 'c4u-sandal-plum',
    category: 'Handwoven Kanchipuram',
    name: 'Mulberry Plum Temple Border',
    price: '₹2,999',
    image: plumRoseImg,
  },
  {
    id: 'c4u-emerald-loom',
    category: 'Heritage Edit',
    name: 'Deep Emerald Heirloom Silk',
    price: '₹3,599',
    image: emeraldTempleImg,
  },
  {
    id: 'c4u-ruby-soft-silk',
    category: 'Soft Silk Sarees',
    name: 'Magenta Contrast Zari Pallu',
    price: '₹2,799',
    image: raniBottleImg,
  },
]

function MarqueeRow({ products, direction, rowLabel, favorites, onToggleFavorite }) {
  return (
    <div className="clothings-marquee" aria-label={rowLabel}>
      <div className={`clothings-track clothings-track-${direction}`}>
        {[0, 1].map((copyIndex) => {
          const isDuplicate = copyIndex === 1

          return (
            <div
              className="clothings-group"
              key={`${rowLabel}-${copyIndex}`}
              aria-hidden={isDuplicate ? 'true' : undefined}
            >
              {products.map((product) => {
                const isFavorite = favorites.includes(product.id)

                return (
                  <article
                    className="clothings-card"
                    key={`${isDuplicate ? 'clone' : 'orig'}-${product.id}`}
                  >
                    <div className="clothings-card-media">
                      <img
                        src={product.image}
                        alt={isDuplicate ? '' : `${product.name} folded silk saree`}
                        loading="lazy"
                        draggable="false"
                      />
                      <button
                        type="button"
                        className={`clothings-favorite${isFavorite ? ' is-favorite' : ''}`}
                        aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} wishlist`}
                        aria-pressed={isFavorite}
                        tabIndex={isDuplicate ? -1 : undefined}
                        onClick={() => onToggleFavorite(product.id)}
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
                    <p className="clothings-card-category">{product.category}</p>
                    <h3>{product.name}</h3>
                    <p className="clothings-card-price">{product.price}</p>
                  </article>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Render two opposing infinite-scroll product rows tailored for the Clothings 4 U showcase.
export default function Clothings4U() {
  const [favorites, setFavorites] = useState([])

  const toggleFavorite = (productId) => {
    setFavorites((current) => (
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    ))
  }

  return (
    <section
      id="clothings-4-u"
      className="clothings-section"
      aria-labelledby="clothings-4-u-heading"
    >
      <header className="clothings-header">
        <p className="clothings-eyebrow">Handpicked For You</p>
        <h2 id="clothings-4-u-heading">Clothings For You</h2>
        <p className="clothings-subtitle">
          Timeless silk weaves curated for every celebration
        </p>
      </header>

      <div className="clothings-rows">
        <MarqueeRow
          products={topRowProducts}
          direction="left"
          rowLabel="Featured silk sarees row 1"
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
        <MarqueeRow
          products={bottomRowProducts}
          direction="right"
          rowLabel="Featured silk sarees row 2"
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      </div>
    </section>
  )
}
