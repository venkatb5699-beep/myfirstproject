import { useMemo, useState } from 'react'
import { galleryItems, occasions } from '../data/site'
import { IconClose } from '../components/Icons'

export function Gallery() {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState<(typeof galleryItems)[number] | null>(null)

  const items = useMemo(() => {
    if (filter === 'all') return galleryItems
    return galleryItems.filter((item) => item.occasion === filter)
  }, [filter])

  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="section-head">
          <h2>Gallery</h2>
          <p>Balloon setups, hampers and styling details from recent celebrations.</p>
        </div>

        <div className="chip-row">
          <button
            type="button"
            className={`chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          {occasions.map((o) => (
            <button
              key={o.id}
              type="button"
              className={`chip ${filter === o.id ? 'active' : ''}`}
              onClick={() => setFilter(o.id)}
            >
              {o.name}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tile"
              onClick={() => setActive(item)}
              style={{ border: 0, padding: 0, textAlign: 'left' }}
            >
              <img src={item.thumb} alt={item.title} loading="lazy" />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <button
            className="icon-btn lightbox-close"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            <IconClose />
          </button>
          <img
            src={active.src}
            alt={active.title}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
