import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { catalog, formatPrice, getCatalogItem, waLink } from '../data/site'

export function Catalog() {
  const [filter, setFilter] = useState<'all' | 'setups' | 'hampers'>('all')
  const items = useMemo(() => {
    if (filter === 'all') return catalog
    return catalog.filter((item) => item.category === filter)
  }, [filter])

  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="section-head">
          <h2>Light catalog</h2>
          <p>
            Starting packages for popular setups and hampers. Final pricing depends
            on size, venue and custom details.
          </p>
        </div>

        <div className="chip-row">
          {([
            ['all', 'All'],
            ['setups', 'Setups'],
            ['hampers', 'Hampers'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`chip ${filter === id ? 'active' : ''}`}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="catalog-grid">
          {items.map((item) => (
            <Link key={item.id} to={`/catalog/${item.slug}`} className="product-card">
              <div className="card-media">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="price">{formatPrice(item.price)}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CatalogDetail() {
  const { slug } = useParams()
  const item = slug ? getCatalogItem(slug) : undefined

  if (!item) {
    return (
      <section className="section">
        <div className="container">
          <p className="muted">Item not found.</p>
          <Link className="btn btn-outline" to="/catalog">
            Back to catalog
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container book-layout">
        <div className="card-media" style={{ aspectRatio: '4 / 5' }}>
          <img src={item.image} alt={item.name} />
        </div>
        <div className="about-panel">
          <h2 style={{ marginTop: 0 }}>{item.name}</h2>
          <div className="price" style={{ fontSize: '1.2rem' }}>
            {formatPrice(item.price)}
          </div>
          <p>{item.description}</p>
          <p className="muted">
            Share your date, venue, colour palette and any personalisation. We’ll
            confirm availability and send a tailored quote on WhatsApp.
          </p>
          <div className="cta-row">
            <a
              className="btn btn-wa"
              href={waLink(`Hi! I’m interested in ${item.name}.`)}
              target="_blank"
              rel="noreferrer"
            >
              Enquire on WhatsApp
            </a>
            <Link className="btn btn-outline" to="/catalog">
              Back to catalog
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
