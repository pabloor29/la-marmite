export default function Restaurant() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-80 flex items-center justify-center overflow-hidden">
        <img
          src="/images/gallery3.png"
          alt="Le restaurant"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.4)' }}
        />
        <div className="relative z-10 text-center">
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-3">Découvrez</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Le Restaurant</h1>
        </div>
      </section>

      {/* Histoire */}
      <section className="py-24 bg-cream px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Notre histoire</p>
            <h2 className="section-title mb-2">Une passion pour la gastronomie</h2>
            <div className="gold-divider justify-start before:hidden">
              <span className="text-gold text-lg">✦</span>
              <span className="block h-px w-16 bg-gold"></span>
            </div>
            <p className="text-dark/70 font-light leading-relaxed mt-4 mb-4">
              Installé au cœur de Toulouse, La Marmite est né de la passion d'une équipe dédiée à l'art culinaire français. Ici, chaque plat raconte une histoire : celle des producteurs locaux, des saisons et d'un savoir-faire transmis avec amour.
            </p>
            <p className="text-dark/70 font-light leading-relaxed">
              Notre cuisine valorise les produits frais du terroir, les cuissons précises et les associations de saveurs inattendues. Des entrées généreuses aux desserts délicats, chaque moment à table est pensé pour vous offrir une expérience mémorable.
            </p>
          </div>
          <div className="overflow-hidden">
            <img
              src="/images/gallery4.png"
              alt="Notre cuisine"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Chef */}
      <section className="py-24 bg-dark px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 overflow-hidden">
            <img
              src="/images/chef.png"
              alt="Notre chef"
              className="w-full h-[500px] object-cover object-top"
            />
          </div>
          <div className="order-1 md:order-2 text-white">
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">L'équipe</p>
            <h2 className="font-serif text-4xl mb-2">Notre Chef</h2>
            <div className="flex items-center gap-3 my-4">
              <span className="text-gold text-lg">✦</span>
              <span className="block h-px w-16 bg-gold"></span>
            </div>
            <p className="text-white/60 font-light leading-relaxed mb-4">
              Formé aux grandes tables françaises, notre chef apporte à La Marmite une cuisine sincère et créative, ancrée dans la tradition mais résolument contemporaine. Il sélectionne personnellement les meilleurs produits pour composer une carte qui évolue au fil des saisons.
            </p>
            <p className="text-white/60 font-light leading-relaxed">
              Sa philosophie : des plats généreux, des saveurs affirmées et un service chaleureux qui fait de chaque repas un moment d'exception.
            </p>
          </div>
        </div>
      </section>

      {/* Ambiance */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">L'espace</p>
            <h2 className="section-title">Une ambiance chaleureuse</h2>
            <div className="gold-divider"><span className="text-gold text-lg">✦</span></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              '/images/gallery1.png',
              '/images/gallery2.png',
              '/images/gallery3.png',
              '/images/gallery4.png',
              '/images/gallery5.png',
              '/images/gallery6.png',
            ].map((src, i) => (
              <div key={i} className="overflow-hidden">
                <img
                  src={src}
                  alt={`Ambiance ${i + 1}`}
                  className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="py-20 bg-cream px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            {
              icon: '🕐',
              title: 'Horaires',
              lines: ['Lun – Ven : 12h–14h / 19h–22h', 'Samedi : 19h–22h30', 'Dimanche : Fermé'],
            },
            {
              icon: '📍',
              title: 'Adresse',
              lines: ['Toulouse', 'Haute-Garonne, France'],
            },
            {
              icon: '📞',
              title: 'Réservations',
              lines: ['Sur appel ou via notre formulaire', 'en ligne'],
            },
          ].map((item) => (
            <div key={item.title}>
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-serif text-xl text-gold mb-2">{item.title}</h3>
              {item.lines.map((l, i) => (
                <p key={i} className="text-dark/60 text-sm font-light">{l}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
