import { Link } from 'react-router-dom'
import { services, waLink } from '../data/site'

export function Services() {
  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="section-head">
          <h2>Services & packages</h2>
          <p>
            Choose a starting package, then we’ll customise colours, lettering and
            extras for your venue and date.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <div className="card-media">
                <img src={service.image} alt="" loading="lazy" />
              </div>
              <h3>{service.name}</h3>
              <p>{service.summary}</p>
              <div className="price">From ${service.priceFrom}</div>
              <a
                className="btn btn-primary"
                href={waLink(`Hi! I’m interested in ${service.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                Enquire
              </a>
            </article>
          ))}
        </div>

        <div className="about-panel" style={{ marginTop: '1.5rem' }}>
          <h3 style={{ marginTop: 0 }}>What’s usually included</h3>
          <p className="muted">
            Theme consultation, balloon styling, personalised lettering options,
            setup guidance, and WhatsApp updates through planning. Delivery or
            on-site setup can be arranged based on location and package.
          </p>
          <div className="cta-row" style={{ marginTop: '1rem' }}>
            <Link className="btn btn-outline" to="/catalog">
              Browse catalog
            </Link>
            <Link className="btn btn-primary" to="/book">
              Book a date
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
