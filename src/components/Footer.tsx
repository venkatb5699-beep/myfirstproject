import { Link } from 'react-router-dom'
import { brand, waLink } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            Dreamydecors
            <span style={{ color: 'rgba(255,255,255,0.65)' }}>and hampers</span>
          </div>
          <p style={{ marginTop: '0.8rem', maxWidth: '34ch' }}>
            Balloon artistry, dreamy party setups and thoughtful hampers crafted
            for celebrations across Singapore.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/gallery">Gallery</Link>
          <Link to="/videos">Sample videos</Link>
          <Link to="/catalog">Catalog</Link>
          <Link to="/services">Services</Link>
        </div>
        <div>
          <h4>Plan</h4>
          <Link to="/occasions">Occasions</Link>
          <Link to="/about">About</Link>
          <Link to="/book">Book / enquire</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={waLink()} target="_blank" rel="noreferrer">
            WhatsApp {brand.whatsappDisplay}
          </a>
          <p style={{ margin: '0.4rem 0 0' }}>{brand.location}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} Dreamydecors and hampers.
      </div>
    </footer>
  )
}
