'use client';

import { useState, useEffect } from 'react';

const GALLERY = [
  { id: 1, url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', label: 'Salle principale', color: 'from-amber-900/40 to-slate-900/60' },
  { id: 2, url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', label: 'Bar & Lounge', color: 'from-amber-900/40 to-slate-900/60' },
  { id: 3, url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', label: 'Gastronomie', color: 'from-amber-900/40 to-slate-900/60' },
  { id: 4, url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80', label: 'Ambiance', color: 'from-amber-900/40 to-slate-900/60' },
  { id: 5, url: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80', label: 'Terrasse', color: 'from-amber-900/40 to-slate-900/60' },
  { id: 6, url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80', label: 'Événement', color: 'from-amber-900/40 to-slate-900/60' },
];

const SERVICES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
    title: 'Accueil 7j/7',
    desc: 'Ouvert tous les jours de 11h à 23h, avec service jusqu\'à 22h.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Carte dynamique',
    desc: 'Nos plats et services sont actualisés en temps réel depuis notre backend.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Réservation en ligne',
    desc: 'Réservez une table ou un événement en quelques clics.',
  },
];

const STATS = [
  { value: '150+', label: 'Couvert·e·s par service' },
  { value: '4.8', label: 'Note moyenne Google' },
  { value: '12', label: 'Ans d\'expérience' },
];

export default function HomePage() {
  const [menu, setMenu] = useState<any[]>([]);
  const [info, setInfo] = useState<any>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/api/items').then(r => r.json()),
      fetch('/api/info').then(r => r.json()),
    ]).then(([items, infos]) => {
      setMenu(items);
      setInfo(infos);
      setLoaded(true);
    }).catch(() => setLoaded(true));
  }, []);

  const [active, setActive] = useState<number | null>(null);
  const [like, setLike] = useState<Set<number>>(new Set());
  const [likedMsg, setLikedMsg] = useState(false);

  const toggleLike = (id: number) => {
    const next = new Set(like);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLike(next);
    setLikedMsg(true);
    setTimeout(() => setLikedMsg(false), 1500);
  };

  const [likeCount, setLikeCount] = useState(84);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/70 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 border border-[#d4af37]/40 rounded-full text-[#d4af37] text-xs font-semibold tracking-widest uppercase bg-[#0f172a]/60 backdrop-blur">
            Événementielle & Gastronomie
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
            Bienvenue à
            <span className="block gold-gradient mt-2">MostaPlace</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-white/70 text-lg sm:text-xl leading-relaxed">
            Un lieu où l\'art de la table rencontre l\'élégance des lieux.
            Découvrez une expérience unique, du service à la saveur.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/menu" className="bg-[#d4af37] text-[#0f172a] font-semibold px-8 py-3.5 rounded-full text-lg hover:bg-[#e5c04a] transition-all shadow-lg shadow-[#d4af37]/25">
              Voir la carte
            </a>
            <a href="/contact#reserve" className="border border-white/30 text-white px-8 py-3.5 rounded-full text-lg hover:bg-white/10 transition-all">
              Réserver une table
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#faf7f2] to-transparent" />
      </section>

      {/* Stats */}
      {loaded && (
        <section className="bg-[#0f172a] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-8 text-center">
              {STATS.map((s, i) => (
                <div key={i}>
                  <div className="text-3xl sm:text-4xl font-serif gold-gradient font-bold">{s.value}</div>
                  <div className="mt-2 text-white/60 text-sm uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#d4af37] text-sm font-semibold tracking-widest uppercase">Pourquoi nous choisir</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-2">L\'expérience MostaPlace</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {SERVICES.map((s, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-100 bg-[#faf7f2] hover:shadow-gold hover:border-[#d4af37]/30 transition-all group">
                <div className="w-14 h-14 rounded-full bg-[#d4af37]/10 text-[#d4af37] flex items-center justify-center mb-4 group-hover:bg-[#d4af37] group-hover:text-[#0f172a] transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold">{s.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[#d4af37] text-sm font-semibold tracking-widest uppercase">Galerie</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-1">L\'atmosphère en images</h2>
            </div>
            <button
              onClick={() => { const n = Math.floor(Math.random() * GALLERY.length); setActive(n); }}
              className="hidden sm:flex items-center gap-2 text-sm text-[#d4af37] border border-[#d4af37]/40 rounded-full px-4 py-2 hover:bg-[#d4af37]/10 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              Au hasard
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY.map((img) => (
              <button
                key={img.id}
                onClick={() => setActive(active === img.id ? null : img.id)}
                className="relative h-56 sm:h-72 rounded-2xl overflow-hidden group cursor-pointer border border-transparent hover:border-[#d4af37]/40 transition-all"
              >
                <img
                  src={img.url}
                  alt={img.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${img.color} flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <span className="text-white text-sm font-medium">{img.label}</span>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/40 backdrop-blur text-white text-xs px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-3.5 h-3.5 text-[#d4af37]" fill={like.has(img.id) ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {like.has(img.id) ? 'Aimé' : 'Aimer'}
                </div>
              </button>
            ))}
          </div>

          {likedMsg && (
            <div className="mt-6 text-center text-sm text-[#d4af37] animate-pulse">Merci pour votre coup de cœur !</div>
          )}
        </div>
      </section>

      {/* Menu preview (chargé depuis le backend) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#d4af37] text-sm font-semibold tracking-widest uppercase">Carte & Services</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-2">Nos offres du moment</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">Actualisées en direct depuis notre backend.</p>
          </div>

          {!loaded ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
              {[1,2,3].map(i => <div key={i} className="h-32 bg-[#faf7f2] rounded-2xl animate-pulse" />)}
            </div>
          ) : menu.length === 0 ? (
            <div className="text-center py-12 text-gray-400">Chargement de la carte…</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {menu.map((item) => (
                <div key={item.id} className="group p-5 rounded-2xl bg-[#faf7f2] border border-gray-100 hover:shadow-gold hover:border-[#d4af37]/30 transition-all">
                  <div className="h-28 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center mb-4 border border-amber-100/60 overflow-hidden">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <svg className="w-10 h-10 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    )}
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif font-semibold text-lg">{item.name}</h3>
                      <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.description}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <div className="text-[#d4af37] font-bold text-lg">{item.price}</div>
                      {item.tag && <span className="mt-1 inline-block text-[10px] uppercase tracking-wider text-[#d4af37]/70 bg-[#d4af37]/10 px-2 py-0.5 rounded-full">{item.tag}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <a href="/menu" className="inline-flex items-center gap-2 text-[#d4af37] font-semibold border-b-2 border-[#d4af37] hover:text-[#b8962e] hover:border-[#b8962e] transition-colors">
              Voir la carte complète
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* Infos pratiques (backend) */}
      {loaded && info && (
        <section className="py-16 bg-[#0f172a] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center sm:text-left">
              <div className="text-center sm:text-left">
                <div className="text-3xl mb-1">📍</div>
                <h4 className="text-[#d4af37] font-semibold">Adresse</h4>
                <p className="mt-1 text-white/70 text-sm">{info.address}</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl mb-1">🕐</div>
                <h4 className="text-[#d4af37] font-semibold">Horaires</h4>
                <p className="mt-1 text-white/70 text-sm">{info.hours}</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl mb-1">📞</div>
                <h4 className="text-[#d4af37] font-semibold">Contact</h4>
                <p className="mt-1 text-white/70 text-sm">{info.phone}</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl mb-1">✉️</div>
                <h4 className="text-[#d4af37] font-semibold">Email</h4>
                <p className="mt-1 text-white/70 text-sm">{info.email}</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
