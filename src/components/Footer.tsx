import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/images/logo.jpg" alt="La Marmite" className="h-12 w-12 rounded-full object-cover border border-gold" />
            <span className="font-serif text-gold text-xl tracking-wider">La Marmite</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed font-light">
            Restaurant gastronomique au cœur de Toulouse. Une cuisine française raffinée, des produits frais et une ambiance chaleureuse.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-gold text-lg mb-4">Navigation</h4>
          <ul className="space-y-2">
            {[
              { label: 'Accueil', to: '/' },
              { label: 'Le Restaurant', to: '/restaurant' },
              { label: 'Menu', to: '/menu' },
              { label: 'Galerie', to: '/galerie' },
              { label: 'Contact', to: '/contact' },
              { label: 'Réservation', to: '/reservation' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/60 text-sm hover:text-gold transition-colors font-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-gold text-lg mb-4">Contact</h4>
          <ul className="space-y-3 text-white/60 text-sm font-light">
            <li className="flex items-start gap-2">
              <span className="text-gold mt-0.5">📍</span>
              <span>Toulouse, France</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold">📞</span>
              <a href="tel:+33XXXXXXXXX" className="hover:text-gold transition-colors">Nous appeler</a>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold mt-0.5">🕐</span>
              <div>
                <p>Lun – Ven : 12h–14h / 19h–22h</p>
                <p>Sam : 19h–22h30</p>
                <p>Dim : Fermé</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center">
        <p className="text-white/30 text-xs tracking-wider">
          © {new Date().getFullYear()} La Marmite – Toulouse. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
