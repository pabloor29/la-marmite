import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Accueil', to: '/' },
  { label: 'Le Restaurant', to: '/restaurant' },
  { label: 'Menu', to: '/menu' },
  { label: 'Galerie', to: '/galerie' },
  { label: 'Contact', to: '/contact' },
  { label: 'Réservation', to: '/reservation' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const transparent = isHome && !scrolled

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent ? 'bg-transparent' : 'bg-dark shadow-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/images/logo.jpg"
            alt="La Marmite"
            className="h-12 w-12 rounded-full object-cover border border-gold"
          />
          <span className="font-serif text-gold text-xl tracking-wider hidden sm:block">
            La Marmite
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                pathname === l.to
                  ? 'text-gold'
                  : 'text-white hover:text-gold'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="lg:hidden text-white focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-dark border-t border-gold/20">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`block px-6 py-4 font-sans text-xs tracking-widest uppercase border-b border-white/5 ${
                pathname === l.to ? 'text-gold' : 'text-white hover:text-gold'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
