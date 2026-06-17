import { useState } from 'react'

const photos = [
  { src: '/images/gallery1.png', alt: 'Ambiance La Marmite' },
  { src: '/images/gallery2.png', alt: 'Entrée crevettes' },
  { src: '/images/gallery3.png', alt: 'Table du restaurant' },
  { src: '/images/gallery4.png', alt: 'La Pierrade' },
  { src: '/images/gallery5.png', alt: 'Plateau de charcuterie' },
  { src: '/images/gallery6.png', alt: 'Soirée conviviale' },
  { src: '/images/menu-entree1.jpg', alt: 'Carte entrées' },
  { src: '/images/menu-entree2.jpg', alt: 'Carte entrées suite' },
  { src: '/images/menu-plats.jpg', alt: 'Carte plats' },
  { src: '/images/menu-salades.jpg', alt: 'Carte salades' },
  { src: '/images/menu-formules.jpg', alt: 'Formules' },
  { src: '/images/menu-boissons.jpg', alt: 'Boissons' },
]

export default function Galerie() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const prev = () => setLightbox((n) => (n !== null ? (n - 1 + photos.length) % photos.length : null))
  const next = () => setLightbox((n) => (n !== null ? (n + 1) % photos.length : null))

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <img
          src="/images/gallery5.png"
          alt="Galerie"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.35)' }}
        />
        <div className="relative z-10 text-center">
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-3">Découvrez</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Notre Galerie</h1>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Photos</p>
            <h2 className="section-title">Un aperçu de La Marmite</h2>
            <div className="gold-divider"><span className="text-gold text-lg">✦</span></div>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {photos.map((p, i) => (
              <div
                key={i}
                className="break-inside-avoid overflow-hidden cursor-pointer group"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl"
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
          <button
            className="absolute left-4 text-white/60 hover:text-white text-4xl px-4 py-2"
            onClick={(e) => { e.stopPropagation(); prev() }}
          >
            ‹
          </button>
          <img
            src={photos[lightbox].src}
            alt={photos[lightbox].alt}
            className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 text-white/60 hover:text-white text-4xl px-4 py-2"
            onClick={(e) => { e.stopPropagation(); next() }}
          >
            ›
          </button>
          <p className="absolute bottom-6 text-white/40 text-sm font-light">
            {lightbox + 1} / {photos.length}
          </p>
        </div>
      )}
    </main>
  )
}
