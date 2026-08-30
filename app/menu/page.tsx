'use client';

import { useState, useEffect } from 'react';

export default function MenuPage() {
  const [menu, setMenu] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetch('/api/items')
      .then(res => res.json())
      .then(data => {
        setMenu(Array.isArray(data) ? data : data?.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = ['all', ...Array.from(new Set(menu.map((m: any) => m.category || 'Autre')))];
  const filtered = filter === 'all' ? menu : menu.filter((m: any) => m.category === filter);

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Hero page */}
      <section className="relative bg-[#0f172a] py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f172a]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-[#d4af37] text-xs font-semibold tracking-[0.3em] uppercase">Carte & Services</span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white mt-3">La Carte MostaPlace</h1>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">Découvrez notre sélection de plats et services, préparés avec passion.</p>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === c
                  ? 'bg-[#d4af37] text-[#0f172a] shadow-md shadow-[#d4af37]/30'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#d4af37]/40'
              }`}
            >
              {c === 'all' ? 'Tout' : c}
            </button>
          ))}
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="grid sm:grid-cols-2 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-72 bg-white rounded-2xl animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">Aucun plat dans cette catégorie pour l\'instant.</div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {filtered.map(item => (
              <div key={item.id} className="group bg-white rounded-2xl border border-gray-100 hover:shadow-gold hover:border-[#d4af37]/30 transition-all overflow-hidden">
                <div className="h-44 bg-gradient-to-br from-amber-50 to-amber-100 relative overflow-hidden flex items-center justify-center">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  ) : (
                    <svg className="w-12 h-12 text-amber-300/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                  )}
                  <div className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                    item.category === 'Boissons' ? 'bg-blue-900/70 text-blue-100' :
                    item.category === 'Vins' ? 'bg-purple-900/70 text-purple-100' :
                    'bg-[#0f172a]/70 text-[#d4af37]'
                  }`}>
                    {item.category}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-xl font-semibold">{item.name}</h3>
                      <p className="mt-2 text-gray-500 text-sm leading-relaxed">{item.description}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <div className="text-[#d4af37] font-bold text-xl">{item.price}</div>
                    </div>
                  </div>
                  {item.tag && (
                    <div className="mt-3 flex gap-2 flex-wrap">
                      {Array.isArray(item.tag) ? item.tags?.map((t: string) => (
                        <span key={t} className="text-xs bg-[#d4af37]/10 text-[#d4af37] px-2 py-0.5 rounded-full">{t}</span>
                      )) : <span className="text-xs bg-[#d4af37]/10 text-[#d4af37] px-2 py-0.5 rounded-full">{item.tag}</span>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400">
              {filtered.length} {filtered.length === 1 ? 'élément' : 'éléments'} affichés · {menu.length} au total
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
