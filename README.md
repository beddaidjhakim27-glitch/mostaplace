# mostaplace — site complet (frontend + backend)

## Stack
- Frontend : Next.js (App Router) + Tailwind CSS
- Backend : API routes Next.js (`/api/*`)
- Aucune base de données externe : données en mémoire (array) avec persistance JSON optionnelle

## Structure
- `app/page.tsx` — page d'accueil (hero, galerie, services, infos)
- `app/menu/page.tsx` — menu / services / tarifs
- `app/contact/page.tsx` — formulaire de contact
- `app/api/items/route.ts` — API : liste des items (menu / services)
- `app/api/contact/route.ts` — API : soumission contact (en mémoire)
- `app/api/info/route.ts` — API : informations pratiques

## Lancer
```bash
npm run dev
# ou
npm run build && npm run start
```
