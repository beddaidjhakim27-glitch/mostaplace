import { NextResponse } from 'next/server';

// Catalogue alimenté côté serveur (Backend)
// En mémoire — persisté via un fichier JSON dans un vrai déploiement.
const CATALOG: Array<{
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image?: string;
  tag?: string | string[];
}> = [
  // Entrées
  { id: 1, name: 'Tartare de saumon', description: 'Filet de saumon frais, avocat, sésame, sauce soja au wasabi.', price: '380 DA', category: 'Entrées', image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&q=80', tag: 'Saveur' },
  { id: 2, name: 'Burrata & tomates confites', description: 'Burrata maison, tomates cuites au thym, huile d\'olive, basilic.', price: '290 DA', category: 'Entrées', image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&q=80', tag: 'Végétal' },
  { id: 3, name: 'Soupe du jour', description: 'Soupes du marché locales, servies avec pain grillé et herbes.', price: '120 DA', category: 'Entrées', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80', tag: 'Chaud' },

  // Plats
  { id: 4, name: 'Côte de bœuf grillée', description: 'Côte de bœuf AôA, grillée aux herbes, accompagnée de pommes fondantes et légumes du jour.', price: '950 DA', category: 'Plats', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', tag: 'Premium' },
  { id: 5, name: 'Paella marocaine', description: 'Riz saffroné, fruits de mer, poulet, piments doux, coriandre.', price: '520 DA', category: 'Plats', image: 'https://images.unsplash.com/photo-1534080564763-74926263ee82?w=600&q=80', tag: 'Partage' },
  { id: 6, name: 'Tagine d\'agneau aux pruneaux', description: 'Agneau braisé, pruneaux, amandes, épices douces.', price: '480 DA', category: 'Plats', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', tag: 'Tradition' },
  { id: 7, name: 'Ceviche péruvien', description: 'Poisson blanc mariné au limon, coriandre, piment, maïs.', price: '360 DA', category: 'Plats', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80', tag: 'Frais' },
  { id: 8, name: 'Bassin de salade & légumes grillés', description: 'Assortiment de salades, légumes grillés, vinaigrette aux herbes.', price: '180 DA', category: 'Plats', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80', tag: 'Végétal' },

  // Desserts
  { id: 9, name: 'Tiramisu classique', description: 'Mascarpone, café espresso, cacao — préparation maison.', price: '220 DA', category: 'Desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80', tag: 'Fait maison' },
  { id: 10, name: 'Cheesecake aux framboises', description: 'Base sablée, crème au fromage, coulis de framboise.', price: '240 DA', category: 'Desserts', image: 'https://images.unsplash.com/photo-1488477181946-6428a0a25c29?w=600&q=80', tag: 'Indulgence' },
  { id: 11, name: 'Mousse au chocolat noir', description: 'Chocolat 70%, crème légère, servie avec crème chantilly.', price: '200 DA', category: 'Desserts', image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80', tag: 'Chocolat' },

  // Boissons
  { id: 12, name: 'Cocktail Signature — Midnight', description: 'Gin, suite, citron, basilic, glace pilée.', price: '280 DA', category: 'Boissons', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', tag: 'Signature' },
  { id: 13, name: 'Jus de pressoir', description: 'Pressé à la demande : pomme/orange/concombre, avec ou sans pulpe.', price: '120 DA', category: 'Boissons', image: 'https://images.unsplash.com/photo-1544145945-f90425340ac7?w=600&q=80', tag: 'Nature' },
  { id: 14, name: 'Thé des montagnes', description: 'Thé vert aux herbes des montagnes, miel local, citron.', price: '90 DA', category: 'Boissons', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80', tag: 'Local' },

  // Services / Événementielle
  { id: 15, name: 'Location salle — Soirée privée', description: 'Salle principale pour 40 à 120 personnes, cuisine sur place, service inclus.', price: 'Sur demande', category: 'Événementielle', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a17e?w=600&q=80', tag: 'Événement' },
  { id: 16, name: 'Lunch d\'entreprise', description: 'Formules entre 15 et 50 couverts, menus adaptés, service rapide.', price: 'À partir de 350 DA/pers.', category: 'Événementielle', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80', tag: 'Pro' },
];

export async function GET() {
  // Simulation d'un backend : retourne le catalogue.
  // Ici on pourrait lire un fichier JSON, une BDD, etc.
  return NextResponse.json({ items: CATALOG, count: CATALOG.length, updated: new Date().toISOString() });
}
