import { Navigate, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { IconWhatsApp } from './components/Icons'
import { Home } from './pages/Home'
import { Gallery } from './pages/Gallery'
import { Videos } from './pages/Videos'
import { Occasions } from './pages/Occasions'
import { Services } from './pages/Services'
import { Catalog, CatalogDetail } from './pages/Catalog'
import { About } from './pages/About'
import { Book } from './pages/Book'
import { waLink } from './data/site'

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/occasions" element={<Occasions />} />
          <Route path="/services" element={<Services />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:slug" element={<CatalogDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<Book />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <a
        className="wa-fab"
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <IconWhatsApp />
      </a>
    </div>
  )
}
