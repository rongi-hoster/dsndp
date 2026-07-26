import { useState } from 'react'
import { galleryItems } from '../data/schoolData'

function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <div className="page gallery-page">
      <section className="page-intro">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1>Life on campus</h1>
          <p className="lede">
            A look at classrooms, studios, fields, and celebrations at Notre Dame de la Paix Cyanika.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container gallery-grid">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="gallery-tile animate-rise"
              style={{ animationDelay: `${0.05 * index}s` }}
              onClick={() => setActive(item)}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
              <span className="gallery-caption">
                <strong>{item.title}</strong>
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </section>

      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <figure className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <img src={active.src} alt={active.title} />
            <figcaption>
              <strong>{active.title}</strong>
              <span>{active.caption}</span>
            </figcaption>
            <button type="button" className="lightbox-close" onClick={() => setActive(null)}>
              Close
            </button>
          </figure>
        </div>
      )}
    </div>
  )
}

export default Gallery
