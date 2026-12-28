import kidsImage from './assets/Smiling Children in Traditional Indian Attire.png'
import mensImage from './assets/Emerald Temple Elegance.png'
import womensImage from './assets/Emerald Heritage_ Woman in Silk Saree.png'

const collections = [
  {
    id: 'sarees',
    name: 'Sarees',
    image: womensImage,
    imageAlt: 'Model wearing a traditional emerald silk saree',
    imagePosition: '78% center',
    background: '#c4dfcf',
  },
  {
    id: 'dhothis',
    name: 'Dhothis',
    image: mensImage,
    imageAlt: 'Model wearing a traditional white dhothi',
    imagePosition: '77% center',
    background: '#ead8b8',
  },
  {
    id: 'kids',
    name: 'Kids',
    image: kidsImage,
    imageAlt: 'Children in traditional festive clothing',
    imagePosition: '77% center',
    background: '#efc8c8',
  },
  {
    id: 'others',
    name: 'Others',
    image: womensImage,
    imageAlt: 'Traditional Indian attire from Vāni’s other collections',
    imagePosition: '86% center',
    background: '#d4d9c0',
  },
]

// Show the four curated shopping categories in a responsive collection grid.
export default function Collections() {
  return (
    <section id="collection" className="collections-section" aria-labelledby="collections-heading">
      <div className="collections-intro">
        <h2 id="collections-heading">Shop By<br />Collection</h2>
        <span className="collections-rule" aria-hidden="true" />
        <p>Discover something<br className="collections-desktop-break" /> beautiful for everyone.</p>
      </div>

      <div className="collections-row">
        {collections.map((collection) => (
          <article className="collection-card" id={collection.id} key={collection.id}>
            <a className="collection-card-link" href={`#${collection.id}`} aria-label={`Explore ${collection.name} collection`}>
              <span className="collection-picture" style={{ backgroundColor: collection.background }}>
                <img
                  src={collection.image}
                  alt={collection.imageAlt}
                  style={{ objectPosition: collection.imagePosition }}
                />
              </span>
              <span className="collection-name">{collection.name}</span>
              <span className="collection-explore">
                Explore Collection <span aria-hidden="true">→</span>
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}