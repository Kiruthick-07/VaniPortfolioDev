import { useEffect, useState } from 'react'
import mensBanner from './assets/Emerald Temple Elegance.png'
import kidsBanner from './assets/Smiling Children in Traditional Indian Attire.png'
import womensBanner from './assets/Emerald Heritage_ Woman in Silk Saree.png'

const slides = [
  {
    id: 'women',
    image: womensBanner,
    imageAlt: 'Woman wearing an emerald silk saree in a temple',
    eyebrow: 'THE BEAUTY OF INDIAN HERITAGE',
    title: <>Timeless Elegance,<br />Beautifully <em>Woven.</em></>,
    description: <>Discover sarees that bring tradition<br className="desktop-break" /> and contemporary elegance together.</>,
    action: 'Shop Sarees',
  },
  {
    id: 'men',
    image: mensBanner,
    imageAlt: 'Man in a traditional white dhoti and shirt',
    eyebrow: 'TRADITIONAL · TIMELESS · ELEGANT',
    title: <>Pure Tradition,<br /><em>Modern Grace.</em></>,
    description: <>Explore our premium dhothis,<br className="desktop-break" /> crafted for every occasion.</>,
    action: 'Shop Dhothi',
  },
  {
    id: 'kids',
    image: kidsBanner,
    imageAlt: 'Children dressed in emerald and cream traditional outfits',
    eyebrow: 'LITTLE CELEBRATIONS, BIG MEMORIES',
    title: <>Little Moments,<br /><em>Timeless Traditions.</em></>,
    description: <>Festive styles for little hearts,<br className="desktop-break" /> made for memories that last.</>,
    action: 'Shop Kidswear',
  },
]

// Display an automatically advancing, manually controlled heritage-fashion banner.
export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSlide = slides[activeIndex]

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length)
    }, 7000)

    return () => window.clearInterval(timerId)
  }, [])

  const changeSlide = (direction) => {
    setActiveIndex((index) => (index + direction + slides.length) % slides.length)
  }

  const heroStyle = {
    minHeight: 'min(570px, calc(100svh - 96px))',
    height: 'clamp(430px, 38vw, 620px)',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    color: '#fff8e9',
    backgroundColor: '#073c2e',
  }

  const arrowStyle = {
    position: 'absolute',
    zIndex: 2,
    top: '50%',
    width: 50,
    height: 50,
    display: 'grid',
    placeItems: 'center',
    padding: 0,
    border: '1px solid rgba(255, 248, 233, .78)',
    borderRadius: '50%',
    color: '#fff8e9',
    background: 'rgba(11, 48, 37, .48)',
    cursor: 'pointer',
    transform: 'translateY(-50%)',
  }

  return (
    <section id="home" className="hero-banner" style={heroStyle} aria-roledescription="carousel" aria-label="Featured collections">
      <img
        key={activeSlide.id}
        className="hero-image"
        src={activeSlide.image}
        alt={activeSlide.imageAlt}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div className="hero-shade" aria-hidden="true" />

      <button
        type="button"
        className="hero-arrow hero-arrow-left"
        style={{ ...arrowStyle, left: 'clamp(20px, 2vw, 32px)' }}
        aria-label="Previous banner"
        onClick={() => changeSlide(-1)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <div className="hero-copy" aria-live="polite">
        <p className="hero-eyebrow">{activeSlide.eyebrow}</p>
        <span className="hero-rule" aria-hidden="true" />
        <h1 className="hero-title">{activeSlide.title}</h1>
        <p className="hero-description">{activeSlide.description}</p>
        <a className="hero-cta" href="#collection">
          {activeSlide.action}
          <span aria-hidden="true">→</span>
        </a>
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-right"
        style={{ ...arrowStyle, right: 'clamp(20px, 2vw, 32px)' }}
        aria-label="Next banner"
        onClick={() => changeSlide(1)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="hero-indicators" role="group" aria-label="Choose a featured banner">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`hero-indicator${index === activeIndex ? ' is-active' : ''}`}
            aria-label={`Show ${slide.id} collection`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  )
}