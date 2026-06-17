import { Link } from 'react-router-dom'

const highlights = [
  {
    img: '/images/gallery2.png',
    title: 'Produits Frais',
    desc: 'Des ingrédients soigneusement sélectionnés chaque jour pour composer des assiettes généreuses et savoureuses.',
  },
  {
    img: '/images/gallery4.png',
    title: 'La Pierrade',
    desc: 'Notre spécialité maison : magret et entrecôte tranchés à griller sur une pierre volcanique chauffée à cœur.',
  },
  {
    img: '/images/gallery5.png',
    title: 'Charcuteries & Fromages',
    desc: 'Un plateau de charcuterie et fromages fins à partager, véritable invitation au voyage gustatif.',
  },
]

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="/images/hero.png"
          alt="La Marmite"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          style={{ filter: 'brightness(0.45)' }}
        />
        <div className="relative z-10 text-center px-6">
          <img
            src="/images/logo.jpg"
            alt="Logo La Marmite"
            className="h-24 w-24 rounded-full object-cover border-2 border-gold mx-auto mb-6 shadow-2xl"
          />
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-sm mb-3">Restaurant</p>
          <h1 className="font-serif text-6xl md:text-8xl text-white mb-4 leading-tight">
            La Marmite
          </h1>
          <p className="font-light text-white/70 tracking-widest text-sm mb-10 uppercase">Toulouse</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reservation" className="btn-gold-filled">
              Réserver une table
            </Link>
            <Link to="/menu" className="btn-gold">
              Découvrir le menu
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-cream text-center px-6">
        <div className="max-w-2xl mx-auto">
          <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-4">Bienvenue</p>
          <h2 className="section-title mb-2">Une cuisine qui vous ressemble</h2>
          <div className="gold-divider">
            <span className="text-gold text-lg">✦</span>
          </div>
          <p className="text-dark/70 leading-relaxed font-light mt-4">
            Au cœur de Toulouse, La Marmite vous accueille dans un cadre chaleureux et élégant pour une expérience gastronomique authentique. Notre chef compose chaque jour une cuisine française généreuse, marquée par des produits frais et de saison.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Nos spécialités</p>
            <h2 className="section-title">L'Art de la Table</h2>
            <div className="gold-divider"><span className="text-gold text-lg">✦</span></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((h) => (
              <div key={h.title} className="group text-center">
                <div className="overflow-hidden mb-6">
                  <img
                    src={h.img}
                    alt={h.title}
                    className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-xl text-dark mb-2">{h.title}</h3>
                <p className="text-dark/60 text-sm leading-relaxed font-light">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formules CTA */}
      <section className="relative py-32 flex items-center justify-center overflow-hidden">
        <img
          src="/images/gallery1.png"
          alt="Ambiance"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.3)' }}
        />
        <div className="relative z-10 text-center px-6 max-w-xl">
          <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Nos formules</p>
          <h2 className="font-serif text-4xl text-white mb-4">Profitez de nos menus dès 37,5€</h2>
          <p className="text-white/60 font-light mb-8">
            Entrée + Plat à 37,5€ ou Entrée + Plat + Dessert à 42,5€. Profitez également de notre spécialité maison, la Pierrade, à 35€ par personne.
          </p>
          <Link to="/menu" className="btn-gold">Voir le menu complet</Link>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-24 bg-dark text-center px-6">
        <div className="max-w-lg mx-auto">
          <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Réservation</p>
          <h2 className="font-serif text-4xl text-white mb-4">Réservez votre table</h2>
          <div className="gold-divider"><span className="text-gold text-lg">✦</span></div>
          <p className="text-white/50 font-light mt-4 mb-8 text-sm">
            Pour un dîner en amoureux, un repas en famille ou un déjeuner d'affaires, nous vous accueillons chaleureusement.
          </p>
          <Link to="/reservation" className="btn-gold-filled">Réserver maintenant</Link>
        </div>
      </section>
    </main>
  )
}
