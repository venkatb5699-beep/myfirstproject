import { videoItems, waLink } from '../data/site'

export function Videos() {
  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="section-head">
          <h2>Sample videos</h2>
          <p>
            Short samples from real balloon setups and styling sessions so you can
            feel the vibe before booking.
          </p>
        </div>

        {videoItems.length === 0 ? (
          <p className="muted">Videos are being prepared. Please check back soon.</p>
        ) : (
          <div className="service-grid">
            {videoItems.map((video) => (
              <article key={video.id} className="video-card">
                <div className="video-frame">
                  <video src={video.src} controls preload="metadata" playsInline />
                </div>
                <h3>{video.title}</h3>
                <p>{video.blurb}</p>
              </article>
            ))}
          </div>
        )}

        <div className="cta-row" style={{ marginTop: '1.5rem' }}>
          <a className="btn btn-wa" href={waLink('Hi! I watched your sample videos and would like to book.')} target="_blank" rel="noreferrer">
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
