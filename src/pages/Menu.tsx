import { useState } from 'react'

type Item = { name: string; desc?: string; price: string; note?: string }
type Category = { id: string; label: string; img: string; items: Item[] }

const categories: Category[] = [
  {
    id: 'formules',
    label: 'Formules',
    img: '/images/menu-formules.jpg',
    items: [
      { name: 'Menu à 42,5€', desc: 'Entrée + Plat + Dessert (voir carte)', price: '42,5 €' },
      { name: 'Menu à 37,5€', desc: 'Entrée + Plat au choix (voir carte)', price: '37,5 €' },
      { name: 'Menu Enfant', desc: 'Plat + Dessert + Boisson – jusqu\'à 12 ans (Burger ou Aiguillettes de poulet panées + accompagnement)', price: '15 €' },
    ],
  },
  {
    id: 'entrees',
    label: 'Entrées',
    img: '/images/menu-entree1.jpg',
    items: [
      { name: 'Galette de Saumon Fumé et sa Crème de Légumes', price: '17,5 €' },
      { name: 'Tartiflette Savoyarde', price: '16,5 €' },
      { name: 'Moules Gratinée Persillade', price: '18,5 €', note: 'Supplément menu 3€' },
      { name: 'Escargots à la Bourguignonne', price: '18,5 €', note: 'Supplément menu 3€' },
      { name: 'Plateau de Charcuterie et Fromage à Partager', price: '27 €', note: 'Hors menus' },
      { name: 'Demi Camembert Rôti avec ses Lardons', price: '14,5 €' },
      { name: 'Oeuf Cocotte', desc: 'Œuf cuit au four avec sa crème de foie gras et ses toastinettes grillées', price: '16,5 €', note: 'Supplément Menu 2€' },
      { name: 'Foie Gras Maison', desc: 'Médaillon de foie gras, toastinettes grillées, jeunes pousses, confiture de figue', price: '20 €', note: 'Supplément Menu 3€' },
      { name: 'Burrata di Bufala', desc: 'Burrata, jeunes pousses, tomates cerises, pesto, toast', price: '15,5 €' },
      { name: 'Croustillant Crevette – Saint Jacques', desc: 'Julienne de légumes, crevettes et Saint Jacques sautés, sauce LaMarmite, herbes fraîches', price: '17,5 €' },
    ],
  },
  {
    id: 'salades',
    label: 'Salades',
    img: '/images/menu-salades.jpg',
    items: [
      { name: 'Salade César', desc: 'Romaine & iceberg, œuf mollet, tomates cerises, poulet croustillant, copeaux de parmesan, oignons rouges, sauce césar', price: '16,5 €' },
      { name: 'Salade Chèvre Miel', desc: 'Mélange jeunes pousses, herbes fraîches, chèvre frais et miel sur toast grillé', price: '15 €' },
      { name: 'Salade de Gésier Confit', desc: 'Mélange jeunes pousses, tomates cerises, gésier confit, herbes fraîches', price: '16,5 €' },
      { name: 'Salade Gourmande', desc: 'Tomates cerises, gésier, magret de canard séché, toast de foie gras', price: '20 €', note: 'Supplément Menu 3€' },
    ],
  },
  {
    id: 'plats',
    label: 'Plats',
    img: '/images/menu-plats.jpg',
    items: [
      { name: 'Emincé de Suprême de Volaille', desc: 'Avec sa sauce morilles', price: '25 €' },
      { name: 'Emincé de Magret de Canard', desc: 'Avec sa sauce aux figues', price: '27,5 €' },
      { name: 'Filet de Bœuf', price: '29,5 €' },
      { name: 'Entrecôte Grillée à la Fleur de Sel de Guérande 300g', price: '27,5 €' },
      { name: 'Cassoulet de Fèvettes', desc: 'Souris d\'agneau ou confit de canard', price: '30 €' },
      { name: 'Souris d\'Agneau au Miel', desc: 'Et son jus de cuisson réduit', price: '30 €' },
      { name: 'Poisson du Jour', desc: 'Selon arrivage', price: '25 €' },
    ],
  },
  {
    id: 'pierrade',
    label: 'Spécialité',
    img: '/images/gallery4.png',
    items: [
      {
        name: 'La Pierrade',
        desc: 'Magret et entrecôte tranchés à griller soi-même sur une pierre volcanique, accompagnés de pommes de terres salardaises, de salade et de ses sauces',
        price: '35 € / personne',
        note: 'Hors menus',
      },
    ],
  },
  {
    id: 'boissons',
    label: 'Boissons',
    img: '/images/menu-boissons.jpg',
    items: [
      { name: 'Boissons diverses', desc: 'Coca Cola, Ice Tea, Orangina, Schwepps tonic, Limonade', price: '3,5 €' },
      { name: 'Red Bull', price: '5 €' },
      { name: 'Jus de Fruits', desc: 'Orange, Pomme, Poire, Ananas, Fraise, Banane, Ace', price: '3,5 €' },
      { name: 'Eau Plate 75cl', price: '4,5 €' },
      { name: 'Eau Gazeuse 75cl', price: '5 €' },
      { name: 'Eau Gazeuse 33cl', price: '3,5 €' },
      { name: 'Sirop à l\'Eau', price: '2,5 €' },
      { name: 'Supplément Sirop', price: '0,5 €' },
    ],
  },
]

export default function Menu() {
  const [active, setActive] = useState('formules')
  const current = categories.find((c) => c.id === active)!

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <img
          src="/images/gallery1.png"
          alt="Menu"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.35)' }}
        />
        <div className="relative z-10 text-center">
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-3">Restaurant La Marmite</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Notre Carte</h1>
        </div>
      </section>

      {/* Note sauces */}
      <div className="bg-cream text-center py-5 px-6">
        <p className="text-dark/60 text-sm font-light italic">
          Toutes nos viandes sont servies avec une sauce au choix : <strong className="font-normal text-dark/80">sauce au bleu, sauce aux poivres, sauce aux cèpes</strong>
          <span className="mx-2">·</span>
          Accompagnement au choix : Pommes de terres salardaises, purée maison ou Pâtes fraîches
          <span className="text-gold ml-2">(+5€)</span>
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-dark sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto gap-1 py-1">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`flex-shrink-0 px-5 py-3 font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                active === c.id
                  ? 'text-dark bg-gold'
                  : 'text-white/60 hover:text-gold'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
            {/* Image */}
            <div className="md:sticky md:top-36">
              <img
                src={current.img}
                alt={current.label}
                className="w-full h-80 object-cover shadow-lg"
              />
              <div className="border border-gold/30 p-6 mt-4 bg-cream">
                <h2 className="font-serif text-2xl text-dark mb-1">{current.label}</h2>
                <div className="flex items-center gap-3 mt-2">
                  <span className="block h-px w-10 bg-gold"></span>
                  <span className="text-gold text-sm">✦</span>
                  <span className="block h-px w-10 bg-gold"></span>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-6">
              {current.items.map((item) => (
                <div
                  key={item.name}
                  className="border-b border-dark/10 pb-6 last:border-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-lg text-dark leading-snug">{item.name}</h3>
                    <span className="font-sans text-gold font-semibold text-sm whitespace-nowrap flex-shrink-0">
                      {item.price}
                    </span>
                  </div>
                  {item.desc && (
                    <p className="text-dark/55 text-sm font-light mt-1 leading-relaxed">{item.desc}</p>
                  )}
                  {item.note && (
                    <p className="text-gold/70 text-xs mt-1 italic">{item.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
