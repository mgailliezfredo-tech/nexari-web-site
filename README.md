# Nexari Web

Site marketing & plateforme de réservation pour Nexari — copropriété de véhicules d'exception.

## Stack

- **Next.js 15** (App Router, React Server Components)
- **React 19** + TypeScript strict
- **Tailwind CSS 3** (tokens custom : graphite / red / playfair)
- **Three.js** + `@react-three/fiber` / `drei` / `postprocessing` pour la scène 3D
- **GSAP** + `@gsap/react` & **Framer Motion** pour les animations DOM
- **Lenis** pour le scroll fluide
- **Zustand** (state global léger)
- **react-hook-form** + **Zod 4** (validation formulaires)
- **Resend** (emailing transactionnel)

## Scripts

Le projet utilise **pnpm**.

```bash
pnpm install        # installer les dépendances
pnpm dev            # serveur de dev sur http://localhost:3000
pnpm build          # build de production
pnpm start          # démarre le build de prod
pnpm lint           # linting (next lint / eslint 9)
pnpm tsc --noEmit   # vérification TypeScript
```

## Variables d'environnement

Créer un fichier `.env.local` à la racine :

```bash
# URL publique du site (utilisée par next-sitemap, OG, canonical, etc.)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Resend — emailing transactionnel
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_TO_EMAIL=contact@nexari.com
```

### Setup Resend

1. Aller sur [https://resend.com](https://resend.com) et créer un compte.
2. Vérifier votre domaine d'envoi (DNS : SPF, DKIM, DMARC).
3. Générer une API key dans **API Keys** → **Create API Key**.
4. Copier la clé dans `.env.local` sous `RESEND_API_KEY`.
5. Définir l'adresse de réception sous `CONTACT_TO_EMAIL`.

## Structure des dossiers

```
nexari-web/
├── public/
│   └── vehicles/              # photos optimisées (.webp / .avif)
├── src/
│   ├── app/                   # App Router (routes, layouts, API)
│   │   ├── (legal)/           # pages légales (CGU, mentions, etc.)
│   │   ├── api/               # routes API (contact, reservation, vehicles, health)
│   │   ├── flotte/            # page liste + détail [slug]
│   │   ├── layout.tsx         # root layout
│   │   └── page.tsx           # landing page
│   ├── components/
│   │   ├── canvas/            # composants Three.js / R3F
│   │   └── dom/               # composants DOM (Navbar, ContactForm, ReservationModal…)
│   ├── content/               # données statiques (vehicles, manifesto, stats, steps)
│   └── lib/                   # helpers (seo, email, rate-limit, store, validation, hooks)
├── next.config.ts
├── middleware.ts              # CSP / sécurité / rate-limit
├── tailwind.config.ts
└── package.json
```

## Notes

- Le site est conçu **mobile first** avec dégradation gracieuse de la scène 3D selon le tier GPU détecté (`useDeviceTier`).
- Les budgets de performance sont documentés dans `PERF_BUDGET.md` et vérifiés via `lighthouserc.json`.
- Politique de sécurité dans `SECURITY.md`.
