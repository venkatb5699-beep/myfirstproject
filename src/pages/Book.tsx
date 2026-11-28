import { useState, type FormEvent } from 'react'
import { brand, occasions, services, waLink } from '../data/site'

export function Book() {
  const [name, setName] = useState('')
  const [occasion, setOccasion] = useState(occasions[0]?.name ?? 'Birthday')
  const [service, setService] = useState(services[0]?.name ?? '')
  const [date, setDate] = useState('')
  const [notes, setNotes] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const message = [
      `Hi Dreamydecors!`,
      `Name: ${name || 'Customer'}`,
      `Occasion: ${occasion}`,
      `Service: ${service}`,
      date ? `Date: ${date}` : null,
      notes ? `Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container book-layout">
        <div>
          <div className="section-head">
            <h2>Book / enquire</h2>
            <p>
              Share a few details and we’ll continue on WhatsApp to confirm the
              look, timing and quote.
            </p>
          </div>

          <form className="form-card form-grid" onSubmit={onSubmit}>
            <label>
              Your name
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
            </label>
            <label>
              Occasion
              <select value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                {occasions.map((o) => (
                  <option key={o.id} value={o.name}>
                    {o.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Service interest
              <select value={service} onChange={(e) => setService(e.target.value)}>
                {services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Preferred date
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label>
              Notes / colour ideas
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Venue, colours, balloon preferences, budget range…"
              />
            </label>
            <button className="btn btn-wa btn-block" type="submit">
              Continue on WhatsApp
            </button>
          </form>
        </div>

        <div className="book-panel">
          <h3 style={{ marginTop: 0 }}>Prefer to message directly?</h3>
          <p className="muted">
            WhatsApp {brand.whatsappDisplay}. Send photos of your venue or
            inspiration and we’ll help shape the setup.
          </p>
          <a className="btn btn-primary btn-block" href={waLink()} target="_blank" rel="noreferrer">
            Open WhatsApp chat
          </a>
          <p className="muted" style={{ marginTop: '1rem' }}>
            Tip: book early for weekend dates and milestone birthdays.
          </p>
        </div>
      </div>
    </section>
  )
}
