import { useState, FormEvent } from 'react'

export default function Reservation() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const times = ['12:00', '12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <img
          src="/images/gallery3.png"
          alt="Réservation"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.35)' }}
        />
        <div className="relative z-10 text-center">
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-3">Votre table</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Réservation</h1>
        </div>
      </section>

      <section className="py-24 bg-cream px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Réserver</p>
            <h2 className="section-title">Réservez votre table</h2>
            <div className="gold-divider"><span className="text-gold text-lg">✦</span></div>
            <p className="text-dark/55 font-light text-sm mt-4">
              Remplissez ce formulaire et nous confirmerons votre réservation dans les meilleurs délais.
            </p>
          </div>

          {sent ? (
            <div className="bg-white border border-gold/30 p-12 text-center">
              <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-6">
                <span className="text-gold text-2xl">✓</span>
              </div>
              <h3 className="font-serif text-2xl text-dark mb-3">Demande envoyée !</h3>
              <p className="text-dark/55 font-light text-sm leading-relaxed">
                Merci <strong className="font-normal">{form.name}</strong>, nous avons bien reçu votre demande pour le <strong className="font-normal">{form.date}</strong> à <strong className="font-normal">{form.time}</strong> pour <strong className="font-normal">{form.guests} personne{parseInt(form.guests) > 1 ? 's' : ''}</strong>.
                <br /><br />
                Vous recevrez une confirmation à <strong className="font-normal">{form.email}</strong> très bientôt.
              </p>
            </div>
          ) : (
            <form className="bg-white p-8 md:p-12 shadow-sm" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-dark/20 px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-dark/20 px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full border border-dark/20 px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    placeholder="06 XX XX XX XX"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">
                    Nombre de personnes *
                  </label>
                  <select
                    required
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full border border-dark/20 px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>{n} personne{n > 1 ? 's' : ''}</option>
                    ))}
                    <option value="10+">Plus de 10 personnes</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full border border-dark/20 px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">
                    Heure *
                  </label>
                  <select
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full border border-dark/20 px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors bg-white"
                  >
                    <option value="">Choisir un horaire</option>
                    {times.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">
                  Demande particulière
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-dark/20 px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Allergie, occasion spéciale, chaise haute..."
                />
              </div>

              <div className="mt-8 text-center">
                <button type="submit" className="btn-gold-filled px-16">
                  Confirmer la réservation
                </button>
                <p className="text-dark/35 text-xs mt-4 font-light">
                  * Champs obligatoires. Nous vous confirmerons par email sous 24h.
                </p>
              </div>
            </form>
          )}

          {/* Horaires rappel */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { label: 'Déjeuner', detail: 'Lun – Ven\n12h00 – 14h00' },
              { label: 'Dîner', detail: 'Lun – Sam\n19h00 – 22h30' },
              { label: 'Dimanche', detail: 'Fermé' },
            ].map((item) => (
              <div key={item.label} className="border border-gold/30 p-6 bg-white">
                <h3 className="font-serif text-gold text-lg mb-2">{item.label}</h3>
                <p className="text-dark/55 text-sm font-light whitespace-pre-line">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
