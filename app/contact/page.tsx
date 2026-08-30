'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '', type: 'reservation' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setMsg(data.message || 'Votre message a bien été envoyé !');
        setForm({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '', type: 'reservation' });
      } else {
        setStatus('error');
        setMsg(data.error || 'Une erreur est survenue.');
      }
    } catch {
      setStatus('error');
      setMsg('Impossible de contacter le serveur. Réessayez.');
    }
  };

  const info = [
    { icon: '📍', label: 'Adresse', value: 'MostaPlace — Quartier Centre, Oran, Algérie' },
    { icon: '🕐', label: 'Horaires', value: 'Lun–Sam : 11h–23h · Dim : 12h–22h' },
    { icon: '📞', label: 'Téléphone', value: '+213 555 00 00 00' },
    { icon: '✉️', label: 'Email', value: 'contact@mostaplace.dz' },
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Hero */}
      <section className="relative bg-[#0f172a] py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f172a]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <span className="text-[#d4af37] text-xs font-semibold tracking-[0.3em] uppercase">Contact & Réservation</span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white mt-3">Contactez-nous</h1>
          <p className="mt-4 text-white/60">Réservation, événement, question ? On vous répond rapidement.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-5 gap-10">
        {/* Formulaire */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-gold shadow-[#d4af37]/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 text-[#d4af37] flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h2 className="text-2xl font-serif font-semibold">Envoyez-nous un message</h2>
          </div>

          {status === 'success' && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-start gap-3">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              <span>{msg}</span>
            </div>
          )}
          {status === 'error' && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              <span>{msg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de demande</label>
              <select name="type" value={form.type} onChange={handleChange} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-white focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors">
                <option value="reservation">Réservation de table</option>
                <option value="event">Événement / Événementielle</option>
                <option value="question">Question générale</option>
                <option value="other">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
              <input name="name" required value={form.name} onChange={handleChange} placeholder="Votre nom" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="vous@exemple.com" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
              <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+213 555 00 00 00" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date souhaitée</label>
              <input name="date" type="date" value={form.date} onChange={handleChange} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Heure</label>
              <input name="time" type="time" value={form.time} onChange={handleChange} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de personnes</label>
              <select name="guests" value={form.guests} onChange={handleChange} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-white focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors">
                {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? 'personne' : 'personnes'}</option>)}
                <option value="10+">+ de 10</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea name="message" rows={4} value={form.message} onChange={handleChange} placeholder="Votre demande, vos souhaits…" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-none transition-colors resize-none" />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-[#d4af37] text-[#0f172a] font-semibold py-3.5 rounded-xl hover:bg-[#e5c04a] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    Envoyer la demande
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Infos */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 className="text-lg font-serif font-semibold mb-4">Nos coordonnées</h3>
            {info.map((i, idx) => (
              <div key={idx} className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
                <span className="text-xl">{i.icon}</span>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">{i.label}</div>
                  <div className="text-sm text-gray-700 mt-0.5">{i.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div id="reserve" className="bg-[#0f172a] rounded-2xl p-6 text-white">
            <h3 className="text-lg font-serif font-semibold text-[#d4af37]">Réservez en direct</h3>
            <p className="text-white/60 text-sm mt-2">Remplissez le formulaire et nous vous confirmerons sous 24h.</p>
            <div className="mt-5 flex gap-3">
              <a href="tel:+213555000000" className="flex-1 bg-[#d4af37] text-[#0f172a] text-center text-sm font-semibold py-2.5 rounded-xl hover:bg-[#e5c04a] transition-colors">📞 Appeler</a>
              <a href="mailto:contact@mostaplace.dz" className="flex-1 border border-white/20 text-white text-center text-sm font-semibold py-2.5 rounded-xl hover:bg-white/10 transition-colors">✉️ Ecrire</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
