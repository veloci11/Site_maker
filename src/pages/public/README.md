Dernière clarification : retirer la rubrique « réalisations, tarifs et avis clients » des offres publiques. Le CMS de Business et Premium / 3D reste inclus. Chaque ligne restante du comparatif possède une description fonctionnelle dépliée avec les détails, sans répéter les inclusions indiquées dans les colonnes.

# Pages publiques

L’accueil anime le dégradé, le symbole et les étapes du projet. Les autres pages conservent le fond statique. Les textes partagés et règles commerciales vivent dans `shared/` et `src/content/`.

Les menus de forfaits, les boutons du comparatif, les filtres de forfaits et les badges de la galerie utilisent `PlanInk`. Les surfaces visibles partagent un seul rendu WebGL et la même horloge par forfait que les cartes. La réduction du mouvement et l’absence de WebGL laissent apparaître les images fixes. Le filtre « Tous » garde son traitement neutre.

## Fichiers

- `StudioMark.tsx` orchestre l’introduction, la visibilité et l’inclinaison du symbole. Seul l’interrupteur de `StudioSwitch.tsx` est interactif et annoncé aux lecteurs d’écran. Le glissement horizontal déplace la pastille et change la couleur du rail. Le clic, Espace, Entrée ou les flèches permettent aussi de basculer. La réduction du mouvement donne accès au bouton immédiatement.
- `studio-solid.ts` charge le maillage de `src/lib/studio-geometry.ts` quand la scène devient visible. Les programmes `studio-solid.vert` et `studio-solid.frag` assurent la projection et l’éclairage mat. Le symbole garde ses trois volumes dès le chargement, indépendamment du bouton. Les faces de `studio-mark.css` le montrent en relief avant le premier dessin WebGL ou si WebGL 2 est indisponible.
- `StudioScenes.tsx` et `studio-scenes.css` superposent les deux bulles de la FAQ et les trois éléments du courrier sur Contact. La lettre sort de l’enveloppe quand un champ du formulaire prend le focus.
- `docs/asset-sources/studio/create.py` conserve les modèles et les caméras des objets. Les éléments sous la ligne de flottaison de l’accueil sont chargés à la demande.
- `src/assets/pixelito-band.svg` reprend les cinq couleurs et le grain de `logo-pixelito-symbole.svg` sur une surface rectangulaire. Garder ces deux matières synchronisées si la charte change.
- `index.tsx` : accueil, pages de forfaits/options, galerie, FAQ et contact.
- `OfferComparison.tsx` : tableau à en-tête fixe au défilement, avec détails repliables. Les colonnes suivent les trois offres de `publicOffers`.
- `FaqList.tsx` : accordéon FAQ partagé par l’accueil et `/faq`. Les réponses restent dans le DOM ; celles qui sont fermées sont inaccessibles au clavier et aux lecteurs d’écran.
- `pricing.ts` : lecture du catalogue tarifaire validé, libellés de départ et liens de configuration. Aucun montant commercial en dur.
- `../public.css` : mise en page et états visuels propres aux pages publiques.

## Parcours et invariants

Les trois cartes partagent `PricingCard` et ouvrent le configurateur commun dans `../configurator/index.tsx`. Après les options, `ProjectBriefForm` affiche coordonnées et message à droite de `SelectedPlanCard`, sans calendrier ni fichiers. Les anciennes offres quittent le parcours public tout en restant lisibles dans les historiques privés.

La navigation propose Accueil, un menu Forfaits, Exemples de sites, FAQ et Nous contacter. Les étapes sont sur l’accueil (`#fonctionnement`) ; `/methode` y redirige. Les anciennes routes `/formules` restent compatibles.

La galerie contient neuf références externes créditées. Un seul badge et une seule catégorie par site, filtrée par `offerId`. Image, titre et action ouvrent directement la référence dans un nouvel onglet. Aucun aperçu externe embarqué ni relation client revendiquée. Atlante est archivé ; les captures et crédits sont documentés dans `docs/ASSETS_REFERENCES.md`.

Les prix proviennent du serveur, avec les prix validés de `defaultPricing` comme repli si le catalogue manque ou est invalide. Les inclusions et totaux sont calculés dans `shared/catalog.ts` et les options visibles dans `shared/offer-options.ts`. Les prix de départ sont donnés à titre indicatif. Business reprend Vitrine et Premium / 3D reprend Business. La reprise de 5 pages et 15 médias est comprise dans Premium / 3D. Le configurateur public affiche un seul montant à partir des bornes basses. Les devis conservent les fourchettes calculées. Les trois abonnements mensuels 19/39/69 € se remplacent sans se cumuler.

Les demandes sont enregistrées dans l’API privée ; une notification dépend de la configuration du transport. Les essais locaux désactivent ce transport. Ne jamais soumettre une demande fictive en production.

Pour les modifications et vérifications, suivre `docs/MODIFIER_LE_SITE.md` et les dernières décisions de `AGENTS.md`.

Vitrine comprend jusqu’à 3 pages et Business jusqu’à 6. Pour Premium / 3D, le nombre de pages est défini selon le projet. Le CMS est inclus dans Business et Premium / 3D. La prise de rendez-vous est proposée séparément sur les trois forfaits. Les hauts des cartes et leurs boutons partagent un canevas de texture continu. La carte Premium affiche quatre arguments.
