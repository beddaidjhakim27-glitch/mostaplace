import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MostaPlace — Votre lieu de référence',
  description: 'Découvrez MostaPlace : gastronomie, espace et ambiance inédite.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/90 backdrop-blur-md border-b border-[#d4af37]/30">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <a href="/" className="flex items-center gap-2 group">
                <span className="text-2xl font-bold font-serif gold-gradient">M</span>
                <span className="text-[#d4af37] font-semibold tracking-wide hidden sm:inline">OSTAPLACE</span>
              </a>
              <div className="flex items-center gap-6">
                <a href="/" className="text-sm text-white/80 hover:text-[#d4af37] transition-colors">Accueil</a>
                <a href="/menu" className="text-sm text-white/80 hover:text-[#d4af37] transition-colors">Menu / Services</a>
                <a href="/contact" className="text-sm text-white/80 hover:text-[#d4af37] transition-colors">Contact</a>
                <a href="/contact#reserve" className="bg-[#d4af37] text-[#0f172a] text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#e5c04a] transition-colors">Réserver</a>
              </div>
            </div>
          </nav>
        </header>
        <main className="pt-16">{children}</main>
        <footer className="bg-[#0f172a] text-white/60 mt-24">
          <div className="max-w-7xl mx-auto px-4 pb-8 text-center text-sm">
            &copy; {new Date().getFullYear()} MostaPlace — Tous droits réservés.
          </div>
        </footer>
      </body>
    </html>
  );
}
