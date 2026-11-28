import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { brand, navLinks, waLink } from '../data/site'
import { IconMenu, IconWhatsApp } from './Icons'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="announce">
        <span className="announce-full">
          Balloon, Flower Decors & Gift Hampers in Singapore · WhatsApp {brand.whatsappDisplay}
        </span>
        <span className="announce-short">
          Balloons · Flowers · Hampers · SG · {brand.whatsappDisplay}
        </span>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            Dreamydecors
            <span>and hampers</span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a className="btn btn-wa header-book" href={waLink()} target="_blank" rel="noreferrer">
              <IconWhatsApp />
              <span className="header-book-label">Book</span>
            </a>
            <button
              className="icon-btn menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <button
          type="button"
          className="mobile-nav-backdrop"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      )}
      <nav className={`mobile-nav ${open ? 'open' : ''}`} aria-label="Mobile">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
        <a className="btn btn-wa btn-block" href={waLink()} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          <IconWhatsApp /> WhatsApp us
        </a>
      </nav>
    </>
  )
}
