# SoluTech TD

Site vitrine de SoluTech TD : drones agricoles, gestion scolaire, hospitalière, domaniale et douanière, intelligence artificielle et cloud souverain pour le Tchad.

Next.js 16 (App Router), React 19, Tailwind CSS 4, Motion et ui-sdk.

## Démarrer

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm test       # tests Vitest
pnpm typecheck
pnpm build && pnpm start
```

## Avant la mise en ligne

Remplacez les valeurs provisoires :

- `src/content/site.ts` : adresse e-mail (`contact@solutech.example`), téléphone (`null` masque la ligne) et ville.
- Variable d'environnement `NEXT_PUBLIC_SITE_URL` : l'adresse publique du site, par exemple `https://www.votre-domaine.td`. Elle sert au sitemap, au fichier robots et aux images de partage.

Les captures d'écran des plateformes portent la mention « Données fictives » : elles illustrent les interfaces, sans chiffres réels.

## Ajouter des photos

Les fichiers de `public/` sont servis à la racine du site : `public/images/drones.jpg` devient `/images/drones.jpg`. Seules les images sous `/images/` sont optimisées (voir `next.config.ts`).

Pour afficher une photo sur une solution (carte de l'accueil et haut de sa page), ajoutez-la dans `public/images/`, puis renseignez `image` dans `src/content/solutions.ts` :

```ts
image: { src: "/images/drones-agricoles.jpg", alt: "Drone de pulvérisation au-dessus d'un champ de sorgho" },
```

Sans photo, l'illustration animée de la solution s'affiche. Format conseillé : JPG ou WebP, au moins 1600 × 1000 pixels, sans texte incrusté.

## Icônes

`src/app/favicon.ico`, `src/app/icon.svg` et `src/app/apple-icon.png` sont l'icône du site : Next.js ajoute lui-même les balises. Pour changer de logo, remplacez ces trois fichiers et le composant `src/components/logo.tsx`.
