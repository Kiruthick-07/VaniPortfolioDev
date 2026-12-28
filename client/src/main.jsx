import React from 'react'
import { createRoot } from 'react-dom/client'
import BrowseProduct from './BrowseProduct.jsx'
import Clothings4U from './Clothings4U.jsx'
import Collections from './Collections.jsx'
import Consult from './Consult.jsx'
import Footer from './Footer.jsx'
import Hero from './Hero.jsx'
import LatestArrivals from './LatestArrivals.jsx'
import Trendingnow from './Trendingnow.jsx'
import Navbar from './Navbar.jsx'
import Status from './Status.jsx'
import './style.css'

// Mount the Vāni storefront shell and its responsive landing-page sections.
function App() {
  return (
    <>
      <Navbar />
      <div className="heritage-divider" aria-hidden="true" />
      <main>
        <Hero />
        <div className="heritage-divider" aria-hidden="true" />
        <Collections />
        <LatestArrivals />
        <Status />
        <BrowseProduct />
        <Consult />
        <Trendingnow />
        {/* <Clothings4U /> */}
    
      </main>
      <Footer />
      <a
        className="whatsapp-float"
        href="https://wa.me/"
        target="_blank"
        rel="noreferrer"
        aria-label="Open WhatsApp"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.83 11.83 0 0 0 3.58 20.42L2 22l3.9-1.02a11.83 11.83 0 0 0 14.62-17.5ZM12.04 20a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-2.32.61.62-2.26-.24-.37A9.93 9.93 0 1 1 12.04 20Zm5.45-7.43c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.64.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.51-1.79-1.69-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.61-.92-2.2-.24-.57-.49-.49-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.08-.12-.28-.2-.58-.35Z" />
        </svg>
      </a>
    </>
  )
}

createRoot(document.querySelector('#app')).render(<App />)
