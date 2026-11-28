import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { brand, navLinks, waLink } from '../data/site'
import { IconMenu, IconWhatsApp } from './Icons'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="announce">
        Balloon, Flower Decors & Gift Hampers in Singapore · WhatsApp {brand.whatsappDisplay}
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
            <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
              <IconWhatsApp /> Book
            </a>
            <button
              className="icon-btn menu-toggle"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      <nav className={`mobile-nav ${open ? 'open' : ''}`} aria-label="Mobile">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>
    </>
  )
}
