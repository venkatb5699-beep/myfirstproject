import { Link } from 'react-router-dom'
import {
  catalog,
  galleryItems,
  occasions,
  services,
  videoItems,
  waLink,
} from '../data/site'

export function Home() {
  const heroImage = galleryItems.find((g) => g.id === 'bliss-by-jyothi')?.src
    ?? galleryItems[0]?.src
  const featured = galleryItems.filter((g) => g.kind === 'setup').slice(0, 8)
  const hamperPreview = galleryItems.filter((g) => g.kind === 'hamper').slice(0, 4)

  return (
    <>
      <section
        className="hero"
        style={{ ['--hero-image' as string]: `url('${heroImage}')` }}
      >
        <div className="hero-media" aria-hidden />
        <div className="hero-copy">
          <span className="eyebrow">Singapore balloon artistry</span>
          <h1>Dreamydecors and hampers</h1>
          <p>
            Custom balloon setups, soft backdrops and gift-ready hampers —
            styled for birthdays, milestones and surprise moments.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/gallery">
              View gallery
            </Link>
            <a className="btn btn-soft" href={waLink()} target="_blank" rel="noreferrer">
              WhatsApp to book
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Recent setups</h2>
            <p>Real celebrations styled by Dreamydecors — soft pastels to bold milestones.</p>
          </div>
          <div className="gallery-grid">
            {featured.map((item) => (
              <Link key={item.id} to="/gallery" className="tile">
                <img src={item.thumb} alt={item.title} loading="lazy" />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'rgba(183,199,179,0.18)' }}>
        <div className="container">
          <div className="section-head">
            <h2>Browse by occasion</h2>
            <p>Tell us the celebration — we’ll match colours, balloons and hampers.</p>
          </div>
          <div className="occasion-grid">
            {occasions.map((o) => {
              const cover =
                galleryItems.find((g) => g.occasion === o.id)?.thumb ??
                galleryItems[0]?.thumb
              return (
                <Link key={o.id} to={`/occasions#${o.id}`} className="tile">
                  <img src={cover} alt="" loading="lazy" />
                  <strong>{o.name}</strong>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Services & packages</h2>
            <p>Light catalog pricing to help you plan — final quotes via WhatsApp.</p>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <article key={s.id} className="service-card">
                <div className="card-media">
                  <img src={s.image} alt="" loading="lazy" />
                </div>
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <div className="price">From ${s.priceFrom}</div>
              </article>
            ))}
          </div>
          <div className="cta-row" style={{ marginTop: '1.25rem' }}>
            <Link className="btn btn-outline" to="/services">
              See all services
            </Link>
            <Link className="btn btn-primary" to="/catalog">
              Browse catalog
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Hampers & gifting</h2>
            <p>Bubble balloons, florals and chocolates — ready for surprise deliveries.</p>
          </div>
          <div className="gallery-grid">
            {hamperPreview.map((item) => (
              <Link key={item.id} to="/catalog" className="tile">
                <img src={item.thumb} alt={item.title} loading="lazy" />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'rgba(243,210,201,0.28)' }}>
        <div className="container">
          <div className="section-head">
            <h2>Sample videos</h2>
            <p>Peek at real styling moments before you book.</p>
          </div>
          <div className="service-grid">
            {videoItems.slice(0, 2).map((video) => (
              <article key={video.id} className="video-card">
                <div className="video-frame">
                  <video src={video.src} controls preload="metadata" playsInline />
                </div>
                <h3>{video.title}</h3>
                <p>{video.blurb}</p>
              </article>
            ))}
          </div>
          <div className="cta-row" style={{ marginTop: '1.25rem' }}>
            <Link className="btn btn-outline" to="/videos">
              Watch more samples
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Popular catalog picks</h2>
            <p>Starting points for setups and hampers — customise colours and messages.</p>
          </div>
          <div className="catalog-grid">
            {catalog.slice(0, 4).map((item) => (
              <Link key={item.id} to={`/catalog/${item.slug}`} className="product-card">
                <div className="card-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <h3>{item.name}</h3>
                <div className="price">From ${item.price}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
