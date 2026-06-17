import { useState, FormEvent } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <img
          src="/images/gallery6.png"
          alt="Contact"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.35)' }}
        />
        <div className="relative z-10 text-center">
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-3">Nous écrire</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Contact</h1>
        </div>
      </section>

      <section className="py-24 bg-cream px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Infos */}
          <div>
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Informations</p>
            <h2 className="section-title mb-2">Retrouvez-nous</h2>
            <div className="flex items-center gap-3 my-4">
              <span className="text-gold text-lg">✦</span>
              <span className="block h-px w-16 bg-gold"></span>
            </div>

            <div className="space-y-6 mt-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5">📍</span>
                <div>
                  <h3 className="font-serif text-dark mb-1">Adresse</h3>
                  <p className="text-dark/60 font-light text-sm">Toulouse, Haute-Garonne<br />France</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5">🕐</span>
                <div>
                  <h3 className="font-serif text-dark mb-1">Horaires d'ouverture</h3>
                  <p className="text-dark/60 font-light text-sm">
                    Lundi – Vendredi : 12h–14h / 19h–22h<br />
                    Samedi : 19h–22h30<br />
                    Dimanche : Fermé
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5">📞</span>
                <div>
                  <h3 className="font-serif text-dark mb-1">Téléphone</h3>
                  <p className="text-dark/60 font-light text-sm">Disponible sur demande</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5">✉️</span>
                <div>
                  <h3 className="font-serif text-dark mb-1">Email</h3>
                  <p className="text-dark/60 font-light text-sm">Via le formulaire ci-contre</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div>
            <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-3">Message</p>
            <h2 className="section-title mb-2">Écrivez-nous</h2>
            <div className="flex items-center gap-3 my-4">
              <span className="text-gold text-lg">✦</span>
              <span className="block h-px w-16 bg-gold"></span>
            </div>

            {sent ? (
              <div className="bg-white border border-gold/30 p-8 text-center mt-6">
                <span className="text-3xl">✓</span>
                <p className="font-serif text-xl text-dark mt-3">Message envoyé</p>
                <p className="text-dark/55 text-sm font-light mt-2">Nous vous répondrons dans les meilleurs délais.</p>
              </div>
            ) : (
              <form className="space-y-5 mt-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">Nom</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-dark/20 bg-white px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-dark/20 bg-white px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs tracking-widest uppercase text-dark/60 mb-2">Message</label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-dark/20 bg-white px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Votre message..."
                  />
                </div>
                <button type="submit" className="btn-gold-filled w-full text-center">
                  Envoyer
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
