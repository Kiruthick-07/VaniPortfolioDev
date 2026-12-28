import { useEffect, useRef, useState } from 'react'
import emeraldTempleImg from './assets/products/emerald-temple.jpg'
import marigoldRubyImg from './assets/products/marigold-ruby.jpg'
import midnightIndigoImg from './assets/products/midnight-indigo.jpg'
import plumRoseImg from './assets/products/plum-rose.jpg'
import raniBottleImg from './assets/products/rani-bottle.jpg'

const WHATSAPP_BUSINESS_NUMBER = '919597424158'

const products = [
  {
    id: 'emerald-temple',
    category: 'Premium Silk Sarees',
    name: 'Temple Green with Antique Gold Zari',
    price: '₹2,499',
    image: emeraldTempleImg,
    base: '#174d3f',
    light: '#4d8064',
    pallu: '#963d33',
    gold: '#d8b15d',
  },
  {
    id: 'marigold-ruby',
    category: 'Handwoven Kanchipuram',
    name: 'Marigold Mustard with Ruby Border',
    price: '₹2,699',
    image: marigoldRubyImg,
    base: '#8a6128',
    light: '#c49a4e',
    pallu: '#a4315e',
    gold: '#e5c36b',
  },
  {
    id: 'plum-rose',
    category: 'New from the Loom',
    name: 'Royal Plum with Rose Pink Zari',
    price: '₹2,899',
    image: plumRoseImg,
    base: '#573c45',
    light: '#98704d',
    pallu: '#c23d70',
    gold: '#d7b05e',
  },
  {
    id: 'rani-bottle',
    category: 'Festive Silk Sarees',
    name: 'Rani Pink with Bottle Green Contrast',
    price: '₹2,799',
    image: raniBottleImg,
    base: '#a92758',
    light: '#d95873',
    pallu: '#1e5546',
    gold: '#e6bf61',
  },
  {
    id: 'midnight-indigo',
    category: 'Vāni Heritage Edit',
    name: 'Midnight Indigo with Antique Zari',
    price: '₹3,299',
    image: midnightIndigoImg,
    base: '#273653',
    light: '#50648a',
    pallu: '#a77d3d',
    gold: '#d6bb79',
  },
  {
    id: 'copper-emerald',
    category: 'Pure Silk Collection',
    name: 'Burnished Copper with Emerald Border',
    price: '₹2,599',
    image: emeraldTempleImg,
    base: '#815033',
    light: '#bd8550',
    pallu: '#1e5c4a',
    gold: '#e4c36e',
  },
  {
    id: 'ivory-kasavu',
    category: 'Kerala Kasavu Edit',
    name: 'Ivory Tissue with Gold Kasavu Border',
    price: '₹2,399',
    image: marigoldRubyImg,
    base: '#d8ceb8',
    light: '#f3ede0',
    pallu: '#c9a24b',
    gold: '#c79d3e',
  },
  {
    id: 'peacock-teal',
    category: 'Bridal Silk Sarees',
    name: 'Peacock Teal with Magenta Zari',
    price: '₹3,499',
    image: midnightIndigoImg,
    base: '#0f4c5c',
    light: '#2e7d8c',
    pallu: '#8c2252',
    gold: '#e2bd67',
  },
  {
    id: 'sandalwood-maroon',
    category: 'Handwoven Kanchipuram',
    name: 'Sandalwood Beige with Maroon Temple Border',
    price: '₹2,999',
    image: plumRoseImg,
    base: '#b99f7d',
    light: '#dcc8ab',
    pallu: '#6d1f2a',
    gold: '#d9b561',
  },
  {
    id: 'vermilion-gold',
    category: 'Festive Silk Sarees',
    name: 'Vermilion Red with Antique Gold Buttis',
    price: '₹3,199',
    image: raniBottleImg,
    base: '#9c2320',
    light: '#c9493f',
    pallu: '#b88a2e',
    gold: '#e6c36c',
  },
]

const AUTO_SCROLL_PX_PER_SEC = 42
const PAUSE_AFTER_INTERACTION_MS = 1800

// Draw a unique, original textile swatch for each arrival without external product photos.
function TextileArtwork({ product, idSuffix = 'orig' }) {
  const fabricId = `fabric-${idSuffix}-${product.id}`
  const motifId = `motif-${idSuffix}-${product.id}`

  return (
    <svg
      className="latest-product-artwork"
      viewBox="0 0 320 420"
      role="img"
      aria-label={`${product.name} silk textile illustration`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={fabricId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={product.light} />
          <stop offset=".48" stopColor={product.base} />
          <stop offset="1" stopColor="#171814" stopOpacity=".78" />
        </linearGradient>
        <linearGradient id={`${fabricId}-fold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4cc" stopOpacity=".22" />
          <stop offset=".52" stopColor={product.base} stopOpacity=".15" />
          <stop offset="1" stopColor="#111810" stopOpacity=".55" />
        </linearGradient>
        <pattern id={motifId} width="54" height="54" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={product.gold} strokeWidth="1.1" opacity=".88">
            <path d="M27 8c-2.5 4-7 7-7 12a7 7 0 0 0 14 0c0-5-4.5-8-7-12Z" />
            <path d="M27 27c-4-2.5-7-7-12-7a7 7 0 0 0 0 14c5 0 8-4.5 12-7Zm0 0c4-2.5 7-7 12-7a7 7 0 0 1 0 14c-5 0-8-4.5-12-7Z" />
            <circle cx="27" cy="27" r="2" fill={product.gold} />
          </g>
        </pattern>
        <pattern id={`${motifId}-border`} width="20" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 6 5 1l5 5 5-5 5 5M0 12l5-5 5 5 5-5 5 5" fill="none" stroke={product.gold} strokeWidth="1.3" />
        </pattern>
      </defs>

      <rect width="320" height="420" fill={`url(#${fabricId})`} />
      <rect width="320" height="420" fill={`url(#${motifId})`} opacity=".55" />
      <path d="M-24 249 250 35l107 56L54 319Z" fill={product.pallu} opacity=".94" />
      <path d="M-15 253 253 44l9 15L-6 268ZM42 306 322 88l8 13L50 321Z" fill={product.gold} opacity=".9" />
      <path d="M-8 263 254 59M50 315 326 101" fill="none" stroke={product.pallu} strokeWidth="5" />
      <path d="M0 345h320v75H0z" fill={product.pallu} />
      <path d="M0 353h320v58H0z" fill={`url(#${motifId}-border)`} />
      <path d="M0 350h320M0 414h320" stroke={product.gold} strokeWidth="3" />
      <path d="M0 338 320 270v48L0 385Z" fill={`url(#${fabricId}-fold)`} />
      <path d="M0 338 320 270" stroke={product.gold} strokeWidth="2" opacity=".9" />
      <path d="M24 24 285 24M285 24 285 235" fill="none" stroke="#fff4d2" strokeWidth="18" opacity=".035" />
    </svg>
  )
}

// Display new products in a seamless infinite auto-scrolling carousel with top-right navigation controls.
export default function LatestArrivals() {
  const trackRef = useRef(null)
  const scrollPosRef = useRef(0)
  const isPausedRef = useRef(false)
  const resumeTimerRef = useRef(null)
  const [favorites, setFavorites] = useState([])

  const getLoopWidth = (track) => {
    const items = track.querySelectorAll('.latest-product')
    if (items.length <= products.length) return 0
    return items[products.length].offsetLeft - items[0].offsetLeft
  }

  const pauseTemporarily = (durationMs = PAUSE_AFTER_INTERACTION_MS) => {
    isPausedRef.current = true
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(() => {
      const track = trackRef.current
      if (track) scrollPosRef.current = track.scrollLeft
      isPausedRef.current = false
    }, durationMs)
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return undefined

    let frameId = null
    let lastTime = performance.now()
    scrollPosRef.current = track.scrollLeft

    const step = (now) => {
      const dt = Math.min(now - lastTime, 50)
      lastTime = now

      if (!isPausedRef.current) {
        const loopWidth = getLoopWidth(track)
        if (loopWidth > 0) {
          let nextPos = scrollPosRef.current + (AUTO_SCROLL_PX_PER_SEC * dt) / 1000
          if (nextPos >= loopWidth) nextPos -= loopWidth
          if (nextPos < 0) nextPos += loopWidth
          scrollPosRef.current = nextPos
          track.scrollLeft = nextPos
        }
      }

      frameId = window.requestAnimationFrame(step)
    }

    frameId = window.requestAnimationFrame(step)

    const onScroll = () => {
      if (isPausedRef.current) {
        const loopWidth = getLoopWidth(track)
        if (loopWidth > 0) {
          if (track.scrollLeft >= loopWidth * 1.5) {
            track.scrollLeft -= loopWidth
          }
        }
        scrollPosRef.current = track.scrollLeft
      }
    }

    track.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
      track.removeEventListener('scroll', onScroll)
    }
  }, [])

  const scrollProducts = (direction) => {
    const track = trackRef.current
    const firstProduct = track && track.querySelector('.latest-product')
    if (!track || !firstProduct) return

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    const cardStep = firstProduct.getBoundingClientRect().width + gap
    const loopWidth = getLoopWidth(track)

    pauseTemporarily(1200)

    if (loopWidth > 0) {
      if (direction < 0 && track.scrollLeft < cardStep) {
        track.scrollTo({ left: track.scrollLeft + loopWidth, behavior: 'instant' })
      } else if (direction > 0 && track.scrollLeft >= loopWidth) {
        track.scrollTo({ left: track.scrollLeft - loopWidth, behavior: 'instant' })
      }
    }

    scrollPosRef.current = track.scrollLeft
    track.scrollBy({
      left: direction * cardStep,
      behavior: 'smooth',
    })
  }

  const toggleFavorite = (productId) => {
    setFavorites((current) => (
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    ))
  }

  const handleMouseEnter = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    isPausedRef.current = true
  }

  const handleMouseLeave = () => {
    const track = trackRef.current
    if (track) scrollPosRef.current = track.scrollLeft
    isPausedRef.current = false
  }

  const handleFocusIn = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    isPausedRef.current = true
  }

  const handleFocusOut = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      const track = trackRef.current
      if (track) scrollPosRef.current = track.scrollLeft
      isPausedRef.current = false
    }
  }

  const loopProducts = [
    ...products.map((product) => ({ product, isDuplicate: false })),
    ...products.map((product) => ({ product, isDuplicate: true })),
  ]

  return (
    <section
      id="latest-arrivals"
      className="latest-arrivals"
      aria-labelledby="latest-arrivals-heading"
    >
      <div className="latest-arrivals-header">
        <div>
          <h2 id="latest-arrivals-heading">Trending Now</h2>
          <p>Just in from the looms</p>
        </div>
        <div className="latest-arrivals-actions">
          <button type="button" className="arrival-arrow" aria-label="Previous arrivals" onClick={() => scrollProducts(-1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="arrival-arrow" aria-label="Next arrivals" onClick={() => scrollProducts(1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <a className="arrivals-view-all" href="#collection">View all</a>
        </div>
      </div>

      <div
        className="latest-products"
        ref={trackRef}
        aria-label="Latest products"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocusIn}
        onBlur={handleFocusOut}
        onTouchStart={() => pauseTemporarily(2500)}
        onWheel={() => pauseTemporarily(2000)}
      >
        {loopProducts.map(({ product, isDuplicate }) => {
          const isFavorite = favorites.includes(product.id)

          return (
            <article
              className="latest-product"
              key={`${isDuplicate ? 'clone' : 'orig'}-${product.id}`}
              aria-hidden={isDuplicate ? 'true' : undefined}
            >
              <div className="latest-product-media">
                {product.image ? (
                  <img
                    className="latest-product-artwork"
                    src={product.image}
                    alt={isDuplicate ? '' : `${product.name} folded silk saree`}
                    loading="lazy"
                    draggable="false"
                  />
                ) : (
                  <TextileArtwork product={product} idSuffix={isDuplicate ? 'clone' : 'orig'} />
                )}
                <button
                  type="button"
                  className={`favorite-button${isFavorite ? ' is-favorite' : ''}`}
                  aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} wishlist`}
                  aria-pressed={isFavorite}
                  tabIndex={isDuplicate ? -1 : undefined}
                  onClick={() => toggleFavorite(product.id)}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                    <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                  </svg>
                </button>
              </div>
              <p className="latest-product-category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="latest-product-price">{product.price}</p>
              <a
                className="product-whatsapp-link"
                href={`https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in ${product.name} (${product.price}). Please share more details.`)}`}
                target="_blank"
                rel="noreferrer"
                tabIndex={isDuplicate ? -1 : undefined}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.52 3.48A11.83 11.83 0 0 0 3.58 20.42L2 22l3.9-1.02a11.83 11.83 0 0 0 14.62-17.5ZM12.04 20a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-2.32.61.62-2.26-.24-.37A9.93 9.93 0 1 1 12.04 20Zm5.45-7.43c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.64.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.51-1.79-1.69-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.61-.92-2.2-.24-.57-.49-.49-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.08-.12-.28-.2-.58-.35Z" />
                </svg>
                Enquire on WhatsApp
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}