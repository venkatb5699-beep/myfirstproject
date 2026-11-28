import { Link } from 'react-router-dom'
import { galleryItems, occasions, waLink } from '../data/site'

export function Occasions() {
  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="section-head">
          <h2>Occasions</h2>
          <p>Every celebration gets its own colour story, balloon style and finishing details.</p>
        </div>

        <div style={{ display: 'grid', gap: '2.5rem' }}>
          {occasions.map((occasion) => {
            const photos = galleryItems.filter((g) => g.occasion === occasion.id).slice(0, 4)
            const fallback = galleryItems.slice(0, 4)
            const show = photos.length ? photos : fallback
            return (
              <section key={occasion.id} id={occasion.id}>
                <div className="section-head">
                  <h2 style={{ fontSize: '1.7rem' }}>{occasion.name}</h2>
                  <p>{occasion.blurb}</p>
                </div>
                <div className="gallery-grid">
                  {show.map((item) => (
                    <Link key={item.id} to="/gallery" className="tile">
                      <img src={item.thumb} alt={item.title} loading="lazy" />
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
                <div className="cta-row" style={{ marginTop: '1rem' }}>
                  <a
                    className="btn btn-outline"
                    href={waLink(`Hi Dreamydecors! I’m planning a ${occasion.name} celebration and would like ideas.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Enquire for {occasion.name}
                  </a>
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
