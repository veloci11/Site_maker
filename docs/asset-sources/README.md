# Sources conservées hors du build

## Dégradés des forfaits

Le script `node docs/asset-sources/textures/sample-plan-palette.mjs`, lancé à la racine du site, échantillonne les trois WebP d’origine et régénère `src/assets/plan-pigments.json`. Le rendu « Nappes lentes » interpole les couleurs et ajoute les points fixes dans `src/components/layout/plan-flow.frag`. Les fichiers WebP restent disponibles pour le rendu statique.

Les trois images `src/assets/ink-*.webp` servent aux filtres, badges, menus et boutons du comparatif avant l’animation et quand elle est désactivée. Elles proviennent du même rendu WebGL 2. Pour les reproduire, utiliser `createPlanRenderer` et le cadrage `readPlanCrop` du forfait, sans appliquer les filtres CSS. Rendre à 216 × 150 pixels pour une largeur CSS de 108 px avec la phase initiale définie dans `src/lib/plan-clock.ts`. Convertir la première image en WebP avec Sharp, qualité 75, effort 6 et `smartSubsample`. La CSS applique ensuite la teinte et le contraste.

L’essai [Lampe à lave](textures/lampe-a-lave.html) du 19 décembre 2026 contient les trois versions de la matière et leurs programmes graphiques. Ouvrir le fichier dans un navigateur compatible WebGL 2 pour le revoir. Le site et les forfaits ne le chargent pas.

## Archives

Originaux et essais de design retirés de `public/assets` : aucun de ces fichiers n’est utilisé par l’interface actuelle. Les exports WebP actifs et la texture des cartes restent dans `public/assets`. Conserver les sources et leur provenance ici pour de futures retouches ; ne pas les recopier dans les fichiers servis.

- `atelier/provenance.json` — 1,407 octets.
- `atelier/workshop.png` — 2,138,771 octets.
- `examples/domteknika-bike.png` — 911,125 octets.
- `examples/domteknika-logo.png` — 26,575 octets.
- `examples/domteknika.png` — 1,487,000 octets.
- `examples/lactel.png` — 1,931,301 octets.
- `examples/methode-configurateur.png` — 1,785,526 octets.
- `examples/methode-contenus.png` — 1,485,417 octets.
- `examples/methode-validation.png` — 1,744,143 octets.
- `hero-atmosphere.png` — 1,624,113 octets.
- `textures/atmosphere-grain-v2.png` — 2,223,526 octets.
- `textures/atmosphere-grain-v2.webp` — 255,874 octets.
- `textures/atmosphere-grain-v3.png` — 3,185,643 octets.
- `textures/atmosphere-grain-v3.webp` — 682,226 octets.
- `textures/grain-plasma-v2.png` — 3,798,089 octets.
- `textures/grain-plasma-v2.webp` — 879,898 octets.
- `textures/provenance.json` — 885 octets.
