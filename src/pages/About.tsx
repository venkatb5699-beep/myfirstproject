import { Link } from 'react-router-dom'
import { brand, galleryItems, waLink } from '../data/site'

export function About() {
  const collage = galleryItems.slice(0, 4)

  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container book-layout">
        <div>
          <div className="section-head">
            <h2>About Dreamydecors</h2>
            <p>
              {brand.name} creates balloon artistry and thoughtful hampers for
              celebrations that feel soft, personal and photo-ready.
            </p>
          </div>
          <div className="about-panel">
            <h3 style={{ marginTop: 0 }}>What we love making</h3>
            <p>
              From pastel first-birthday backdrops to organic milestone arches and
              bubble balloon hampers, every piece is styled around your colours,
              message and moment.
            </p>
            <p className="muted">
              Based in Singapore, we work closely with you over WhatsApp to plan
              the look, confirm details and deliver a celebration that feels
              dreamy from the first balloon to the final finish.
            </p>
            <div className="cta-row" style={{ marginTop: '1rem' }}>
              <Link className="btn btn-outline" to="/gallery">
                See the gallery
              </Link>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="gallery-grid">
          {collage.map((item) => (
            <div key={item.id} className="tile">
              <img src={item.thumb} alt={item.title} loading="lazy" />
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
