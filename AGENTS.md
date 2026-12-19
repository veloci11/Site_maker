# studio — décisions et consignes actuelles

## Interrupteur et relief du logo (19 décembre 2026)

Mathis souhaite pouvoir glisser l’interrupteur de l’accueil dans les deux sens une fois le clic de la flèche terminé. Garder la prise en main à la souris, au toucher et au clavier. Mathis a validé le rendu 3D. Garder les trois rectangles mats en relief dès la première image et dans toutes les positions du bouton. Le glissement déplace la pastille et change la couleur du rail sans modifier le logo. Préserver le défilement vertical du téléphone et l’accès immédiat au bouton quand les animations sont réduites.

## Boutons, filtres et bords des forfaits (19 décembre 2026)

Mathis souhaite le rendu « Nappes lentes » avec les petits points partout où figurait l’ancien dégradé de forfait. Le reprendre sur les boutons, dans les menus de choix, sur les filtres de la galerie et sur ses badges. Garder les boutons unis et le filtre « Tous » dans leurs couleurs habituelles. Contrôler les deux angles du bas de la carte ouverte au défilement et au zoom fractionnaire. Conserver des objets 3D mats, aux détails lisibles à leur taille réelle.

## Dégradés et objets Pixelito (19 décembre 2026)

Mathis a validé « C · Nappes lentes » avec un grain fin de petits points fixes. Conserver cette vitesse, les couleurs des trois forfaits et la finesse des points au survol comme dans le configurateur ouvert. Les couleurs glissent sous le grain. Ce choix remplace l’ancien bref déplacement du grain. Éviter les masques visibles, les spirales et les bulles. Conserver l’essai « Lampe à lave » dans `docs/asset-sources/textures/` pour plus tard.

Garder le symbole de trois quarts et les objets d’interface mats sur l’accueil. Les pictogrammes accompagnent les rubriques d’options, les étapes, la FAQ et le contact. Les forfaits restent sans illustration. Respecter la réduction du mouvement et le rendu fixe si WebGL 2 manque.

## Animation de l’accueil et symbole Pixelito (14 décembre 2026)

Mathis souhaite un fond animé dans les tons du site, sans arc-en-ciel, sélecteur de couleur ni bouton Pause. Garder « Clé en main. » sans trait. Les éléments flottants évoquent une interface avec bouton, interrupteur et curseur. Écarter l’anneau et l’astérisque en volume.

Le symbole représente trois rectangles déjà vus de trois quarts. Conserver cette perspective, le noir, le dégradé rose, lilas et cyan et le grain du logo. Le faire flotter sans plaque de fond. Mathis a rejeté le plastique, les reflets et les écarts de couleur. Garder le logo officiel de navigation intact. Respecter la réduction du mouvement et le haut blanc sur téléphone.

Mathis préfère des objets d’interface sobres, aux formes fines et aux matières mates. L’interrupteur doit prendre sa couleur au moment où le curseur l’actionne. Sur les forfaits, garder les dégradés d’origine avec un léger mouvement de lumière. Laisser les cartes sans illustration et réserver les pictogrammes 3D aux cinq rubriques d’options. Supprimer la petite fenêtre de prix sur ordinateur. Conserver les actions de la barre mobile.

Pour « Composez votre site », utiliser un curseur distinct avec une tranche épaisse et un biseau lisible à petite taille. Mathis souhaite une ondulation légère et fluide derrière les trois forfaits et dans les textures, en gardant les couleurs et le grain. Ce mouvement remplace le simple éclairage mobile.

Mathis a repéré les contours des deux masques animés et souhaite un mouvement fluide. Faire onduler une seule texture de manière continue. Le curseur de la première étape garde sa profondeur avec une inclinaison plus faible. Relier les étapes avec deux flèches fines et droites. À la fin des vérifications, arrêter les serveurs locaux.

## Résumés des forfaits — 23 novembre 2026

Présenter quatre points par carte et reprendre le même résumé dans le configurateur. Premium / 3D commence par « Tout le forfait Business inclus ». Business regroupe le référencement local et les statistiques de visites dans un point.

## Filtres et flèches de la galerie — 23 novembre 2026

Le dégradé identifie le filtre actif et le soulignement indique le focus clavier. Garder les filtres seuls au-dessus des cartes. Le filtre « Tous » inactif reprend le lavande de la FAQ au survol et au focus. Décaler la flèche de la galerie de 16 px vers l’intérieur et jouer son mouvement depuis tout le lien, titre compris.

## Ancres et flèches des boutons — 23 novembre 2026

Chaque navigation vers une section de l’accueil déclenche le défilement, même quand l’ancre est déjà dans l’adresse. Garder la restauration de position au retour d’un forfait. Faire partager aux flèches des boutons noirs, à celle du menu mobile et à celles de la galerie le glissement de 2 px de « Nous contacter », avec la préférence de mouvement réduit. La coche Premium / 3D reste dans les tons rouges pour se distinguer de Vitrine.

Ajouter chaque nouvelle remarque à la liste dans `docs/SUIVI_DEMANDES.md` et cocher après vérification en ligne.

## Classement des exemples par usage — 17 novembre 2026

Mathis demande de revoir les filtres. Utiliser le format et l’usage principal des références. GeoBoss et DOMTEKNIKA rejoignent Business avec Lactel et Aéma. Satellite Story et Tiny Heaven illustrent le format Vitrine d’une seule page, avec des effets 3D mentionnés dans les descriptions. Julie Thiam, Addiction Agency et Atlante 3D restent en Premium / 3D. Une catégorie par référence. Conserver les liens officiels, images et crédits.

## Carte centrée au retour sur téléphone — 17 novembre 2026

Mathis trouve la carte trop haute au retour et demande un glissement plus doux. Sur la liste empilée, centrer la carte choisie dans l’espace entre le header et le bas du viewport visuel. Quand elle dépasse cet espace, garder le titre à au moins 12 px sous le header. Appliquer ce réglage au bouton Retour du navigateur et au lien Tous les forfaits. Le glissement opaque reste à 560 ms, avec 16 px de déplacement et une accélération et décélération équilibrées. Le mouvement réduit et l’alignement de la rangée sur ordinateur restent applicables.

## Retour opaque des forfaits — 17 novembre 2026

Mathis valide les dégradés et signale un flash surtout au retour. Sur mobile, la vraie carte glisse de 14 px en 560 ms avec une vitesse progressive, à pleine opacité dès la première image. Recentrage du document avant peinture. Cette décision remplace le fondu de retour de .68 à 1 décrit ci-dessous. Garder le mouvement réduit immédiat, le raccord d'ouverture approuvé et le comportement ordinateur.

## Dégradé des cartes sur téléphone et retour plus doux — 17 novembre 2026

Mathis demande le dégradé permanent sur le haut des cartes de forfaits sur téléphone, avec le bouton Configurer noir au repos. Appliquer la même présentation sur fenêtre étroite ou tactile. Le retour mobile recentre la carte réelle, puis fait converger son opacité de .68 à 1 et sa translation verticale de 14 à 0 px en 560 ms. La préférence de mouvement réduit garde le recentrage immédiat. Conserver le comportement de survol et le raccord à 560 ms sur ordinateur.

## Header compact et transitions à 560 ms — 17 novembre 2026

Mathis demande 560 ms à l’aller et au retour sur téléphone et ordinateur, une navigation mobile moins haute et des cartes sans saut lorsque leur contenu change. Le header ≤760 px occupe 68 px hors safe-area, avec des commandes de 44 px. Dans le configurateur public, placer Boutique avant Liens de paiement pour garder le bouton sous le doigt pendant le repli ou la réouverture du paiement. Le compteur de pages s’ouvre sous le choix. La galerie anime les changements de filtre sans rejouer le logo. Respecter la réduction du mouvement.

## Douceur mobile et stabilité des fonctionnalités — 17 novembre 2026

Mathis juge encore l'arrivée trop directe et signale que sélectionner une fonctionnalité remonte la page. Sur le public<=760px, le résumé au-dessus des choix prend sa taille finale sans animation de hauteur, la hauteur du cadre est synchronisée dans useOptionReflow avant la correction de position et la ligne touchée conserve son haut via une compensation unique avant peinture. Pas d'observer/RAF permanent pour piloter le scroll. Annuler la remise en vue différée d'un accordéon dès qu'un choix intervient ; quantités, mensuels et masquage Paiement/Boutique compris. Aucun clone FLIP mobile ; desktop et privé conservent leurs effets.

L'arrivée réelle téléphone/tactile passe à560ms, courbe(.4,0,.6,1), opacité.2→1 et déplacement18px : pas de phase entièrement vide. Fonctionnalités et enfants du bandeau en opacité seule, fond du bandeau opaque et fixe. Au retour mobile, seule la carte recentrée apparaît en fondu.65→1/300ms, sans translation, capture ni délai d'historique. Mouvement réduit prioritaire, desktop760ms et bouton Changer contrasté conservés. Preuves : `docs/qa/mobile-steady-features-2026-11-17/`.

## Couleur du bouton Changer sur téléphone — 23 novembre 2026

Mathis demande la même couleur translucide pour Changer sur ordinateur et téléphone, au repos et à l’ouverture. Sur téléphone, garder la cible de 44 px et retirer l’apparence native. Appliquer le style au bouton et à son double décoratif.

## Arrivée mobile visible après validation de la fluidité — 17 novembre 2026

Mathis confirme que le téléphone ne saccade plus, mais perçoit le passage de 200 ms/.55→1/6px comme une coupure sans animation. L'arrivée mobile devient visible sur400 ms : carte et liens supérieurs, texte compris, en fondu0→1 et translation24px→0. Les fonctionnalités ont le même fondu, sans translation pour garder l'ancre Personnaliser immobile. Le fond de la barre de prix reste opaque et fixe ; seuls ses enfants se fondent. Toujours aucun zoom, capture native, délai de navigation ou animation globale du listing. Desktop760 ms, comparatif au scroll de page, retours et réduction du mouvement conservés. Les contrôles doivent observer plusieurs phases, pas seulement la présence d'un nom CSS. Rapport : `docs/qa/mobile-visible-entry-2026-11-17/`.

## Comparatif dans la page et carte mobile directe — 16 novembre 2026

Mathis juge le recadrage animé mobile encore étrange et rejette le scroll interne du comparatif. Cette décision remplace le canevas natif mobile et le scrollport décrits ci-dessous. Sur téléphone/tactile/fenêtre étroite, la vraie carte complète, image et texte ensemble, apparaît sur 200 ms avec opacité .55→1 et déplacement de 6 px : pas de zoom, de capture, de recadrage ni de fondu texte séquentiel. Le listing reste stable au retour. Le filtre du routeur retire aussi les captures mémorisées par les POP desktop→tactile, sans modifier l'historique ni les bloqueurs. Le raccord desktop de 760 ms reste conservé. Anciennes branches compactes, helper de canevas et tests correspondants supprimés.

Le comparatif mobile conserve les trois offres et les critères sur toute la largeur, mais défile avec le document : aucune hauteur maximale, aucun overflow scroll ni arrêt clavier de région interne. L'en-tête colle sous la navigation. Bordure et arrondis suivent ses cellules ; seul le tr d'en-tête et les tbody sont masqués, jamais le sticky ou ses ancêtres. CSS scroll-driven quand disponible ; sinon fallback mobile passif, regroupé par requestAnimationFrame, avec lectures avant écritures et nettoyage au changement de média/démontage. Conserver le fondu blanc supérieur et le logo limité aux vrais changements de page. Rapport et limites : `docs/qa/mobile-page-scroll-2026-11-16/`.

## Fluidité mobile, trois forfaits et déclenchement du logo — 16 novembre 2026

Mathis valide le fondu blanc supérieur et demande de corriger les saccades des forfaits, d'afficher les trois offres simultanément sur téléphone et de jouer le logo uniquement à un vrai changement de page. Conserver le fondu et la navigation transparente. Le comparatif mobile présente désormais les trois colonnes, les critères sur toute la largeur, et les noms/prix/CTA fixes dans sa zone de défilement ; pas de sélecteurs ni de défilement horizontal. Ce choix remplace le comparatif à deux offres.

Sur tactile/fenêtre étroite, ne capturer que la texture : canevas de dimensions fixes, translation/échelle uniforme et recadrage sur 360 ms. Le texte reste réel, à sa taille finale, avec fondu ; pas de copie texte ni de recalcul de largeur/hauteur à chaque frame. Le raccord desktop de 760 ms, l'ordre de retour et le mouvement réduit restent conservés. Pas de mesure de hauteur sticky sur la carte mobile dans le flux. Les bandes vectorielles originales du logo se déplacent dans trois calques HTML ; ne pas réinjecter le SVG à chaque rendu. L'introduction est liée à pathname+search : ni le menu, ni une ancre, ni la sélection de fonctionnalités ne la rejouent. Rapport et mesures dans `docs/qa/mobile-fluid-2026-11-16/` ; les mesures de layout en émulation ne sont pas un benchmark FPS sur iPhone matériel.

## Fondu blanc choisi pour le haut du téléphone — 16 novembre 2026

Mathis précise que le haut est mauve uni, refuse le rectangle dégradé ajouté derrière la navigation et accepte explicitement de faire disparaître le dégradé avant la zone système. Cette décision remplace les essais de bandes fixes ou de fond opaque sur le header. Le wrapper de navigation reste transparent, avec la géométrie et le sticky existants. Le décor de la page passe progressivement du blanc au dégradé sous la safe-area, sur180px, uniquement sur téléphone/tactile/fenêtre étroite. Le grain suit ce même fondu ; les fonds HTML/body reprennent la même peinture et un fond de secours blanc. Thème et manifeste blancs, lien versionné. Sur desktop, fondu supérieur nul pour conserver la direction visuelle précédente. Ne pas promettre de forcer une image dégradée dans la barre système Safari.

## Reprise iPhone après retour matériel — 16 novembre 2026

Mathis confirme que le haut reste blanc sur son iPhone et rejette le fondu mobile presque invisible. Cette demande remplace le choix de désactiver tout raccord natif sur téléphone. Une source de carte ou de bouton de comparatif réellement visible peut désormais s'agrandir sur 420 ms avec deux couches : image et texte. Pas de capture racine/page/footer, de masque de copie desktop ni de transformation du conteneur des barres fixes. Les liens du menu, sources hors écran et navigateurs sans API reçoivent une arrivée visible de la carte réelle sur 360 ms. La ligne Votre forfait/Changer apparaît après le raccord, sans flotter au-dessus de l'image. Mouvement réduit prioritaire et desktop 760 ms conservé.

Le premier essai de bande fixed limitée à max(16px,safe-area-top) est rejeté par le retour physique de Mathis. Sa capture IMG_5897 montre le fond mauve natif pendant le rafraîchissement et le dégradé de page plus bas. Le wrapper public de navigation peint donc lui-même son dégradé opaque sur toute sa hauteur (échelle1180px). Le calque fixed ajouté a été supprimé : pas de couche persistante devant les fonctionnalités, de transform/filter/masque ni d'écouteur scroll. La barre basse reste fixée au viewport et le header configurateur sort toujours au scroll. html/body peignent aussi le fond ; manifeste actualisé. Ne pas annoncer le rendu derrière l'heure vérifié sans nouvel essai physique. Le menu ne doit pas se refermer sur un tout premier tap pendant l'hydratation : fermeture sur vraie modification de la clé de route seulement.

Mathis approuve le panneau burger compact et demande d'enlever son logo. Garder un titre Menu discret et une croix fixe, seul le corps des liens défile sur écran court. Dans le configurateur public mobile, Personnaliser amène aux fonctionnalités avant Continuer : attendre la première vraie rubrique, pas seulement le titre introductif. Cibles tactiles de 44 px, dont Changer réel/décoratif aux mêmes dimensions. Ne pas replier ou supprimer les détails du récapitulatif de sa propre initiative. Rapport dans `docs/qa/mobile-polish-2026-11-16/`.

## Safari iPhone, menu compact et comparaison simultanée — 16 novembre 2026

La capture IMG_5893 de Mathis remplace les choix mobiles du lot précédent. Étendre le viewport jusqu'aux bords (`viewport-fit=cover`) et réserver les safe-areas autour des commandes ; ne pas garder une surface blanche opaque derrière le header transparent. Le menu burger devient un panneau flottant borné sous la navigation, avec ouverture 260 ms et fermeture 220 ms, focus/clavier et défilement interne sur écran court. Il ne remplit plus toute la page.

Sur téléphone, tablette tactile ou fenêtre de 760 px maximum, ne plus déclencher les captures natives du raccord des forfaits : navigation directe et fondu léger de la carte réelle de 140 ms. Conserver le raccord de 760 ms sur ordinateur avec pointeur fin et survol. Appliquer cette politique aussi aux retours mémorisés par le routeur, sans toucher aux clés d'historique, bloqueurs ou recentrage de forfait. Mouvement réduit prioritaire.

Le comparatif mobile doit montrer deux forfaits distincts simultanément. Deux sélecteurs natifs permettent de choisir parmi les trois offres ; les intitulés occupent toute la largeur au-dessus des deux valeurs. Les noms, prix et CTA restent visibles dans l'en-tête du scrollport vertical. Aucun défilement horizontal ni affichage d'une seule offre à la fois. Les mêmes données alimentent les deux présentations ; tableau desktop inchangé. Preuves et limites dans `docs/qa/mobile-safari-2026-11-16/` ; ne pas présenter l'émulation comme une validation sur iPhone physique.

## Animation du logo et reprise mobile — 16 novembre 2026

Mathis demande maintenant l'animation proposée : au premier affichage de la navigation, les deux bandes noires sortent du dégradé avec un léger gonflement puis se stabilisent en 720 ms. Le mot reste fixe. Réutiliser les groupes du SVG choisi ; pas de compagnon ni de nouvelles formes. Le symbole est intégré depuis une copie SVG identique générée dans src/assets afin d'éviter l'attente de trois requêtes d'images. Pour les vrais chargements, les deux bandes noires tournent autour du dégradé en 1,6 s ; aucun délai artificiel ajouté. Les mouvements sont désactivés par prefers-reduced-motion.

Le lien Aller au contenu reste disponible au clavier et masqué autrement. Fond statique continu dès le HTML initial, réserve de scrollbar seulement pour pointeurs fins avec survol, défilement tactile natif et safe-area du menu préservés. La transition générale de page ne transforme plus le conteneur des barres fixes. Le comparatif mobile garde les intitulés fixes et montre un forfait entier à la fois ; onglets et glissement conservés, défilement borné au tableau et absence de calculs de clipping desktop pendant un scroll mobile.

Les ancres internes de l'accueil passent par le Link du routeur (`#forfaits`, `#fonctionnement`, `#comparer`) pour conserver les index d'historique reconnus, notamment avec le bloqueur du formulaire. Ne pas réintroduire des entrées natives de hash en parallèle de cet historique.

Retour depuis une création publique, menu ou comparatif : accueil avec carte du forfait courant sous la navigation en mode empilé, section complète sur ordinateur. Changer remplace l'entrée de configuration. Les fiches privées projet/projectId sont exclues et les positions des autres pages restent conservées. Ne pas lire la position après le remplacement du DOM pour sauvegarder l'origine. Audit et limites dans docs/qa/mobile-2026-11-16/.

## Accroche d'économie publiée — 16 novembre 2026

Mathis réitère explicitement sa demande de publier la comparaison marketing et refuse de la laisser en brouillon. Afficher « Jusqu’à 40 % moins cher qu’une agence traditionnelle » au-dessus de « Choisir mon forfait », chiffre en évidence dans un encart discret adapté au mobile. Cette instruction remplace la mise en brouillon du paragraphe suivant. Le texte est demandé par Mathis ; ne pas le présenter dans les rapports internes comme une moyenne de marché vérifiée. Conserver le texte de conception sur mesure et la description SEO, sans réintroduire le prix ni les trois bénéfices retirés du hero. Le défaut du tableau « platinum » reste en file d'attente.

Publié et contrôlé : `1a85add`, release `20261116T214541Z-1a85add1bbbe`, 290 tests sur export propre. Encart avant le CTA, lisible à 320 px sans débordement ; métadonnées conservées. Preuves : `docs/qa/agency-saving-2026-11-16/`.

## Correction de l'introduction — 16 novembre 2026

Mathis précise que « Votre site personnalisé dès 890 € » et les trois inclusions étaient destinés à la description SEO, pas au bloc de l'accueil. Retirer ce prix et cette liste du hero ; conserver la description SEO. Remplacer l'introduction simplifiée rejetée par une phrase centrée sur la conception et la création du site sur mesure, avec les usages activité, contact et 3D. La phrase comparative demandée « jusqu'à 40 % moins cher qu'une agence » reste en brouillon : le repérage existant ne démontre pas cet écart à prestations et fiscalité équivalentes.

Publié et contrôlé : `a056e8f`, release `20261116T213508Z-a056e8f5d7b4`, 290 tests sur export propre. Le signalement ultérieur du comparatif (« platinum », défilement à droite puis zone blanche comme une quatrième offre) est explicitement mis en file d'attente pour après dans `docs/SUIVI_DEMANDES.md`, sans correctif dans ce lot.

## Accroche commerciale et agences — 16 novembre 2026

Mathis demande une description SEO centrée sur un site personnalisé à petit prix dès 890 €, et des arguments courts au-dessus de « Choisir mon forfait ». Son hypothèse de comparaison à 40 % vise les agences, pas les freelances. Le repérage dans `docs/qa/commercial-2026-11-16/comparaison-agences.html` ne constitue pas une moyenne de marché à périmètre égal. Ne pas transformer cette hypothèse en statistique acquise. La copie publiée doit s'appuyer sur le prix réel et les inclusions : personnalisation, mobile et mise en ligne. Textes et montant partagés dans `src/content/home-copy.ts` ; montant issu du tarif serveur Vitrine, CHF et « sur devis » conservés si le catalogue change. Aucun prix, périmètre ou suivi mensuel modifié.

Publié et contrôlé sur gilmathis.com : `3859453`, release `20261116T211930Z-38594530b5e1`, 290 tests. Description SEO de 130 caractères avec le catalogue actuel, trois bénéfices courts avant le CTA, prix réel, image sociale valide. Contrôles HTTPS desktop/mobile et détails dans `ops/DEPLOYMENT_STATUS.md`.

## SEO classique et IA — 16 novembre 2026

Mathis demande des mentions sur des pages dédiées accessibles depuis le pied de page ; il fournira les identités plus tard. Il demande également le travail SEO classique et IA. Les neuf routes publiques rendent maintenant leurs vrais composants en HTML côté serveur, avec tarifs publics, CSS de route et hydratation. `npm run build` produit obligatoirement `dist/client` et `dist/ssr` en plus des fichiers Sites existants ; livrer les deux pour Express. Le worker statique Sites ne fournit pas ce rendu serveur ni l'API persistante. Les pages privées et les mentions incomplètes restent hors indexation et hors pré-rendu. Aucune identité commerciale, adresse active sur pixelito.dev, citation IA, classement ou donnée Search Console ne doit être inventé. Rapport et limites : `docs/SEO_IA_2026-11-16.md`.

Lot publié sur gilmathis.com : `a4fead9`, release `20261116T205204Z-a4fead9624ed`. 290 tests ; neuf routes HTTPS contrôlées, lecture sans JavaScript et styles vérifiés. PageSpeed mobile 96/100 performances et 100/100 au contrôle SEO, sans données terrain ni garantie de classement/citation. Search Console reste à valider avec un compte ayant accès au domaine. Mentions dédiées accessibles mais texte définitif en attente. Source de vérité de la version : `ops/DEPLOYMENT_STATUS.md`.

## Logo à trois bandes — 16 novembre 2026

Le favicon et les icônes exportées gardent un fond transparent : uniquement la bande dégradée et les deux bandes noires, sans carré blanc. Conserver l’alpha des PNG/ICO et versionner leurs liens lors d’un remplacement pour renouveler le cache navigateur.

Mathis choisit la capture du logo Pixelito à trois bandes décalées noir/lavande/bleu et son mot noir en gras. Cette capture remplace les essais de typo Geist et le personnage orange. Réutiliser l’image sélectionnée sans redessiner le signe ni la typographie. Le composant `PixelitoLogo` est partagé par la navigation publique, le menu mobile, le pied de page et l’espace privé. Le chargement utilise seulement le symbole, avec une pulsation discrète désactivée en mouvement réduit. L’icône d’onglet, les icônes mobiles et le manifeste reprennent ce symbole. Mathis demande ensuite le SVG : `logo-pixelito.svg` contient deux groupes nommés, avec des exports `logo-pixelito-symbole.svg` et `logo-pixelito-typo.svg`. La typographie est vectorisée en tracés ; le dégradé est échantillonné sur la capture et le grain reproduit en filtre SVG statique. Source et provenance dans `docs/asset-sources/brand/`, exports via `scripts/prepare-brand.mjs` (Potrace pour cette préparation uniquement). Conserver les liens et le retour en haut au clic.

## Mentions légales et deux micro-entreprises — 16 novembre 2026

Mathis précise que Pixelito réunit deux personnes ayant chacune leur micro-entreprise. Une seule facture client est émise par projet ; l'entrepreneur qui facture varie selon la personne qui a travaillé sur le dossier. Ne pas présenter Pixelito comme une société commune, ni choisir l'éditeur ou une coédition sans confirmation. Le devis doit identifier l'entrepreneur contractant. Identités, coordonnées publiques, responsable de publication et hébergeur restent à fournir ; le contenu légal définitif attend ces faits. Préparation locale et sources : `docs/MENTIONS_LEGALES.md`. Les nouveaux liens du pied de page ne prouvent ni la complétude des mentions ni une publication.

Adresse de contact souhaitée : `contact@pixelito.dev`, redirigée vers leurs deux adresses. Mathis précise que le domaine n'est pas encore acheté ; ne pas publier cette adresse comme active avant configuration et réception vérifiée.

## Logo pixelito restauré — 12 novembre 2026

Mathis annule le compagnon de navigation : restaurer le logo original avec son x pixel et le petit personnage orange à côté, animé simplement sur place. Supprimer le composant de promenade, ses effets et sa feuille de styles, les changements de couleur et les remplacements des points des i. Conserver l'animation CSS simple et le mouvement réduit. Le retour en haut au clic sur le logo reste conservé.

## Retour en haut depuis l’accueil — 12 novembre 2026

Un nouveau clic sur le logo/nom depuis l’accueil doit ramener en haut. Le logo et les liens Accueil partagent une remontée douce sur l’URL déjà ouverte, instantanée en mouvement réduit, sans ajouter d’entrée d’historique. Le menu mobile se ferme et restitue le focus sans interrompre le défilement. Conserver les navigations entre pages, les ancres et les clics modifiés natifs.

## Dimensions de Changer et dépliage du menu — 11 novembre 2026

Le bouton Changer et sa copie décorative native partagent une hauteur explicite de 32 px et une hauteur de ligne de 18 px. Ils gardent la même largeur, sans rétrécissement flex ni retour à la ligne. Ne pas laisser la différence de hauteur de ligne par défaut entre `span` et `button` provoquer un changement de taille à la fin du raccord de forfait.

Animer le panneau lui-même en ouverture (240 ms) et fermeture (200 ms), avec dévoilement vertical et légère translation, sans mettre le texte à l’échelle. Radix conserve le contenu le temps de sa vraie animation de sortie. Si le menu est placé au-dessus du déclencheur, inverser le sens de dévoilement. Le déclencheur gère son propre basculement ; empêcher que le menu sortant traite un clic sur ce déclencheur comme une interaction extérieure et annule une réouverture rapide. Préserver `modal={false}`, les commandes clavier et le mouvement réduit. Ne pas retarder la navigation pour attendre une animation.

## Fonctionnalités et menu Changer — 11 novembre 2026

Employer « fonctionnalité(s) » dans toute la copie visible pour les ajouts au forfait : résumé, compteur, réinitialisation, retour au choix, formulaire, FAQ, métadonnées, espace client et erreurs serveur. Reformuler naturellement les anciens « en option ». La catégorie auparavant appelée « Vos fonctionnalités » devient « Services en ligne » (rendez-vous, espace membres, paiements et boutique). Les prix et périmètres restent explicites. Conserver les identifiants techniques, routes, contrats API et données historiques.

Le menu Changer de la carte utilise `modal={false}` : son ouverture ne doit pas ajouter de verrouillage du défilement ni de marge de compensation et déplacer le contenu. Garder le clavier/Escape et le choix de forfait fonctionnels. Animer le fond/la bordure du bouton en 180 ms et la rotation du chevron en 220 ms, sans modifier ses dimensions ; désactiver ces transitions avec la préférence de mouvement réduit.

## Netteté et libellés des cartes — 11 novembre 2026

Les trois boutons sous les forfaits affichent seulement « Configurer ». Le nom accessible du lien garde le forfait et son prix pour distinguer les destinations.

Utiliser le master original sans perte 1536 × 1024 dans les aperçus dès 1,5 dppx, au-delà de 495 px de largeur de carte, au survol/focus et pendant une capture de transition. Conserver l’export léger en secours et les mêmes coordonnées d’image. Les prolongements haute densité gardent leurs originaux et leurs petits exports de secours. Ne pas présenter un fichier agrandi ou régénéré à la même taille comme une augmentation native de résolution. L’essai imagegen du 11 novembre n’est pas publié : pas de gain de dimensions et grain altéré.

## Continuité de l’image des forfaits — 11 novembre 2026

La petite carte, le bouton du comparatif et la grande carte partagent un même cadrage proportionnel à leur largeur, les mêmes miroirs et les mêmes traitements de couleur. Business conserve notamment son vert en haut à droite. L’image grandit sans étirement indépendant des axes pendant le raccord natif ; les textes restent sur leurs calques distincts. Le bitmap à la plus grande largeur intrinsèque reste au-dessus pour conserver la définition dans les deux sens. Cette demande remplace l’échelle fixe de l’image pendant l’agrandissement décrite plus bas.

Une fois la carte ouverte, l’ajout d’options révèle davantage de fond sans changer l’échelle de l’image à largeur constante. Conserver les fichiers existants, les aperçus légers au repos et leur secours sous le master HD, le prolongement sans couture et son masque porté par un conteneur non retourné. Les cartes Évolution et Refonte ne reçoivent pas de prolongement supplémentaire. Ne pas changer les prix, le comparatif sticky, le recentrage au retour ni les commandes accessibles.

Au Retour du navigateur, React Router peut réutiliser les extrémités de transition dans l’ordre du trajet initial. Normaliser leur sens avec la destination déjà acceptée dans l’état du routeur avant de calculer la phase et la géométrie. Le retour doit employer le même raccord opaque et net que l’ouverture, sans retomber sur un fondu faute de paire.

## Agrandissement depuis le comparatif et FAQ — 11 novembre 2026

Un clic sur « Configurer » dans le comparatif agrandit la surface de ce bouton vers la carte du forfait. Capturer uniquement sa surface et son libellé, sans créer de noms View Transition en doublon avec les cartes de l’accueil. Un clic sur une carte de base conserve le départ depuis cette carte. Géométrie native de 760 ms, images à échelle fixe, commandes utilisables et préférence de mouvement réduit conservées. Le retour continue de recentrer les offres.

La première FAQ sur les frais après création détaille les trois formules : Hébergement 19 €/mois (site, SSL, disponibilité), Maintenance 39 €/mois (hébergement, mises à jour, sauvegardes et petites modifications de contenus existants), Sérénité 69 €/mois (Maintenance, une heure de modifications par mois et support prioritaire). Garder l’introduction sur la mise en ligne comprise et le suivi facultatif.

Dans « Qui prépare les textes et les photos ? », remplacer les limites de la reprise et la distinction de rédaction par « Une option de reprise de votre ancien site est également disponible. ». Cette retouche concerne la réponse de FAQ ; les périmètres de l’option dans le catalogue restent inchangés.

## Inclusions Business et Premium — 11 novembre 2026

Retirer « Rubriques réalisations, tarifs et avis clients » du comparatif et de la présentation Business. La galerie de réalisations n’est plus une inclusion automatique des nouvelles configurations Business/Premium ; le CMS suffit pour les textes et images. L’ancien identifiant `portfolio-gallery` reste disponible uniquement pour lire les dossiers historiques qui le portaient déjà, sans le transformer en supplément payant. Les brouillons publics retirent cette ancienne inclusion sans perdre les autres choix. Aucun changement de prix ni retrait du CMS.

## Ergonomie du configurateur et du comparatif

La barre de navigation reste visible au défilement sur les pages publiques hors configurateur. Dans le configurateur, elle défile avec la page. Son conteneur est transparent autour du menu arrondi. L’en-tête du comparatif reste ancré avec sa bordure supérieure et ses coins arrondis, portés par les cellules. Les lignes sont rognées à son bord inférieur dès qu’elles passent dessous. Sur ordinateur, aucun masquage ne doit découper le cadre ou le `thead` sticky ; seuls le corps et la ligne interne de l’en-tête sont rognés, avec les timelines natives quand le navigateur les permet. Sur mobile, conserver le scrollport et son en-tête natifs. Le menu Forfaits présente les trois forfaits. Le lien « Comparer les forfaits » figure sur l’accueil et dans le pied de page. Le bouton « Afficher plus de détails » occupe toute la largeur sous le tableau.

Le corps du comparatif garde un fond blanc uniforme, y compris au survol et sur la première ligne de chaque groupe. Les séparateurs entre lignes ont tous la même épaisseur fine. Conserver les intitulés de groupes sans bande colorée.

La barre de prix mobile reste fixe. Sur ordinateur, un rappel compact reprend le montant quand l’estimation de la grande carte sort de l’écran pendant la configuration. La carte suit jusqu’à 24 px du pied de page en utilisant l’espacement existant. Les rubriques s’ouvrent et se ferment en 372 ms, et les options fermées restent hors de la navigation clavier. Sur écran étroit, les boutons Vitrine, Business et Premium / 3D défilent jusqu’à la colonne correspondante.

Un forfait ouvert depuis une carte, le comparatif ou le menu revient à la section des offres sous la navigation. Même comportement avec Retour du navigateur et « Tous les forfaits », y compris sans animation et après changement de forfait. Ne pas rétablir la position partielle d’une carte. Le menu mobile se ferme au choix du forfait. Le lien et le titre « Les étapes du projet » mènent à `#fonctionnement`. La première inclusion Premium affiche « Business inclus · pages à définir » sur une ligne, avec une taille adaptée aux petits écrans.

La carte de configuration garde une présentation intermédiaire et aérée sur ordinateur, identique en plein écran et en fenêtre. La hauteur du viewport ne change ni sa densité ni ses inclusions. Les intitulés et prix des options restent dans le résumé ; les descriptions détaillées sont dans les choix à droite. La carte suit le défilement normal sans barre interne. Sous 1 200 px de largeur, elle passe au-dessus des options.

Le 11 novembre, Mathis demande de publier la reprise du masquage du comparatif et le recentrage commun des retours. Cette instruction remplace la mise en attente de publication du 10 novembre. Arrêter le serveur local après vérification.

## Retours sur les forfaits et l’accueil — 10 novembre 2026

Vitrine affiche jusqu’à 3 pages, Business jusqu’à 6. Le nombre de pages de Premium / 3D est défini selon le projet. Le comparatif garde ses en-têtes visibles pendant le défilement. Sur mobile, le tableau défile dans sa zone avec les intitulés des lignes ancrés à gauche.

Dans le configurateur public, une seule rubrique d’options peut être ouverte à la fois. Dès qu’une option est sélectionnée, le total de création affiche « Environ ». Il additionne le prix du forfait, le milieu des fourchettes des options ponctuelles et les tarifs affichés des options à prix fixe ou sans borne haute. Le suivi mensuel s’affiche séparément. Seul le forfait de base affiche « À partir de ». Un total non chiffrable affiche « Sur devis ». Les devis conservent leurs bornes.

L’introduction de l’accueil est alignée à gauche. Les trois étapes ont leur bloc dédié, séparé des engagements de sécurité et de protection des données. La FAQ rejoint la navigation principale sur ordinateur. Les réponses sur les frais récurrents et le choix du forfait présentent leurs formules en liste.

## Prix Premium et fonctions à partir de Business — 8 novembre 2026

Premium / 3D démarre à 2 490 €. Le CMS est compris dans Business et Premium / 3D, et l’espace membres est une option réservée à ces deux forfaits. Sur Business, utiliser « CMS pour gérer vos textes et images ». Vitrine propose son formulaire de contact, avec les autres options validées. Les anciens brouillons publics Vitrine retirent ces deux choix à la reprise. Les configurations et devis privés historiques sont conservés.

L’accueil explique en trois étapes comment composer son site, envoyer sa demande avec les choix, puis confirmer les prestations, le prix et le calendrier avec un développeur.

## Adresse e-mail professionnelle — 8 novembre 2026

La mise en place d’une boîte sur le domaine du client et son raccordement au formulaire sont réservés à Business et Premium / 3D, où la prestation est comprise. L’abonnement éventuel à la messagerie est séparé et la reprise d’anciens messages est sur devis.

## Zone « Continuer » — 8 novembre 2026

Retirer le texte de recommandation placé sous « Continuer » sur ordinateur et dans la barre mobile. Sous le prix de la carte du configurateur, préciser que le prix est indicatif et qu’un expert contactera le client pour adapter l’offre à ses besoins. Présenter l’information dans un paragraphe de trois lignes maximum, sans saut de ligne forcé ni mention de devis.

## Survol, traduction et estimation — 7 novembre 2026

Le bouton « Configurer » révèle son morceau d’image au survol du bouton. Le haut de carte et le bouton partagent la même image. La carte entière reste un lien et garde son retour au clavier. Premium / 3D affiche la 3D interactive comme incluse pour l’intégration d’un modèle fourni. La traduction de la langue supplémentaire est réalisée par l’équipe, avec les mêmes limites de pages. Les descriptions de paiement et de boutique expliquent leur usage. La sélection de la boutique replie le choix « Liens de paiement » avec une animation et retire immédiatement son supplément.

Dans le configurateur public, une option à prix de départ peut être comptée à ce prix pour montrer la variation des options à deux bornes. Indiquer ce calcul à côté du total. Les estimations enregistrées conservent l’absence de plafond réel. Si la sélection ne comporte aucune variation chiffrée, afficher son prix de départ.

## Options et changement de forfait — 7 novembre 2026

Business affiche « Tout le forfait Vitrine inclus » et Premium / 3D « Tout le forfait Business inclus ». L’option Blog comprend la rubrique et son éditeur. Le client rédige et publie ses articles. Le sélecteur de quantité des pages supplémentaires reste dans la même case que le prix unitaire. « Réinitialiser les options » efface les ajouts dans le configurateur public. Un changement de forfait repart de ses inclusions de base, avec les rubriques d’options dans leur état initial. Sur un même forfait, le brouillon public conserve ses choix. Les dossiers privés gardent leur parcours actuel.

## Forfaits cumulatifs et devis à périmètre égal — 7 novembre 2026

Business reprend Vitrine avec 1 à 6 pages. Premium / 3D reprend Business avec 1 à 10 pages et inclut la reprise de 5 pages et 15 médias au maximum. Cette reprise reste une option à 100–250 € sur Vitrine et Business. Lors d’un changement de forfait, la reprise incluse ne redevient pas payante sans choix explicite. Retirer la direction artistique des arguments publics. Employer « Inscription à la newsletter ». Afficher les limites près de chaque option et conserver le périmètre dans les estimations. Sous les prix, préciser qu’ils sont donnés à titre indicatif et qu’un expert confirme le devis après étude de la demande.

Le forfait doit coûter moins cher qu’un devis à la carte pour les mêmes prestations. Pour établir ce devis, compter le CMS sur toutes les pages concernées, le référencement local et les rubriques Business, ainsi que les animations avancées, la fluidité et l’accompagnement Premium. Les pages et l’intégration 3D simple seules ne couvrent pas ces prestations. Les chiffrer dans le devis et comparer les deux montants sur le même périmètre avant de proposer une formule. Les prix des forfaits et des options déjà tarifées restent ceux validés.

## Défilement de la navigation — 7 novembre 2026

La barre de navigation publique défile avec la page pour libérer le contenu. Sur ordinateur, la carte du configurateur reste ancrée avec un retrait de 24 px quand sa hauteur le permet. Le raccord animé réserve la portion visible du header au moment de la navigation.

## Langue, comparatif et carte de configuration — 7 novembre 2026

L’option Langue supplémentaire à 100 € couvre cinq pages sur Vitrine et six sur Business et Premium / 3D avec les textes traduits fournis. Le lot reste borné au-delà de cette limite. Réutiliser le périmètre partagé dans les libellés, les estimations et les nouveaux dossiers. Les instantanés antérieurs gardent leurs conditions.

Le comparatif présente les fonctions dans l’ordre Vitrine, Business, Premium / 3D. Les descriptions détaillées se déplient dans cet ordre. La carte du configurateur affiche ses points clés, ses options et son prix sans le paragraphe descriptif. Sa hauteur suit le contenu et la texture conserve son échelle.

## Robustesse, pages et marketing — 6 novembre 2026

Les deux chemins d’échec sont corrigés : frontière React Router française pour les routes différées et délai total de 30 s pour le formulaire (en-têtes et JSON), sans perte de saisie ni changement de requestId lors d’une reprise identique. Aucun rechargement automatique.

Les pages supplémentaires ont une quantité explicite à 60–120 € par page. L’absence de quantité dans un ancien dossier signifie une page ; ne pas recalculer les instantanés historiques. Langue 100 €/5 pages maximum, CMS Vitrine 300 €/5 pages maximum et reprise 100–250 €/5 pages +15 médias restent des lots, jamais multipliés arbitrairement. Le CMS Business/Premium couvre les pages du forfait ; la gestion de pages ajoutées est à confirmer. Les unités figurent dans les résumés, nouveaux dossiers et notifications. Les nouvelles estimations simples affichent « À partir de », les fourchettes approuvées restent visibles.

Les arguments expliquent l’usage de chaque offre, le référencement local apparaît au premier niveau du comparatif, les rubriques Business se distinguent des textes/photos simples possibles dans Vitrine. La galerie précise le rôle d’inspiration de ses références externes. FAQ : 18 questions, dont une sur le calcul des pages et les limites indépendantes des options. Prix, inclusions, images et animations validés conservés. Publication et preuves : `docs/qa/fixes-2026-11-06/`.

## Clarté client et revue critique — 6 novembre 2026

« Photos de réalisations, tarifs et avis clients » remplace « Galerie, tarifs et témoignages ». Chaque ligne du comparatif reçoit une explication fonctionnelle accessible avec les détails ; ne pas répéter dans ces descriptions les inclusions et options que les coches indiquent déjà. Expliquer explicitement l’espace de gestion (CMS) dans les descriptions Business et Premium. L’option Vitrine nomme aussi le CMS. Prix, pages, inclusions et textures restent inchangés.

Formulaire commun : « Décrivez brièvement votre projet », aide courte. Après succès de l’enregistrement uniquement : « Votre demande a bien été enregistrée. Un développeur vous contactera au plus vite pour échanger sur votre projet. » Même message dans Contact et configurateur, sans promettre une livraison e-mail ni un délai chiffré. La notification et le traitement effectif restent à suivre côté exploitation.

La revue critique complète est dans `docs/qa/critical-review-2026-11-06/`. Distinguer les retouches demandées et vérifiées des recommandations, décisions commerciales ou informations réelles encore à fournir. Ne pas présenter la revue comme une certification juridique, accessibilité ou sécurité.

## Derniers arbitrages confirmés — 6 novembre 2026

Cette section prévaut sur toutes les anciennes répartitions. **Vitrine : site personnalisé de 1 à 3 pages, à partir de 890 €. Business : site personnalisé de 1 à 6 pages, à partir de 1 490 €. Premium / 3D : de 1 à 10 pages, à partir de 2 499 €.** Badge Business : **« Populaire »**, sans « Plus ». CMS mis au premier plan dans Business : « CMS inclus : modifiez textes et images » ; CMS également inclus Premium, option Vitrine. Premium reprend toutes les fonctions Business et ajoute direction artistique, animations/interactions, 3D si pertinente, performances/accompagnement renforcés et **demandes sur mesure étudiées**. Le périmètre est confirmé et chiffré avant démarrage, sans promettre des développements illimités.

Ne pas parler de template, de Doctolib ni de formulaire avancé dans les offres publiques. La réservation est désormais une **option indépendante sur les trois forfaits** : « Prise de rendez-vous en ligne », 90–180 € pour la configuration, l’intégration autorisée et les tests d’un outil compatible ; abonnement externe séparé. Treize options ponctuelles et trois suivis mensuels exclusifs. Les anciens brouillons Business contenant une réservation automatiquement incluse ne doivent pas devenir payants ; migration dédiée et versionnée, sans réécrire les dossiers privés. Les unités des autres options (langue 100 €/5 pages, CMS Vitrine 300 €/5 pages, etc.) restent celles validées.

Les cartes et le comparatif affichent « À partir de ». Le configurateur public préfixe ses totaux sans fourchette ; les fourchettes existantes et tarifs mensuels restent explicites. Premium reprend des couleurs plus vives (saturation 1,2, luminosité grande carte 1,12) sans modifier les fichiers d’image. Les hauts de cartes et leurs boutons Configurer sont deux fenêtres sur une image continue, cadrée sur leur hauteur commune incluant le séparateur ; le survol révèle les deux ensemble. Un quatrième argument Premium est autorisé. Les boutons isolés du comparatif gardent leur propre cadrage. FAQ : dix-sept questions, dont le CMS et la prise de rendez-vous.

## Dernière correction — gamme cumulative, 6 novembre 2026

Mathis demande « Plus populaire » sur Business, à la place d’« Offre principale ». Retirer des offres et du comparatif publics les mentions Template personnalisé, Doctolib/outil de réservation et Formulaire avancé. Les anciens IDs restent pour les dossiers historiques, sans les proposer ni les inclure dans les nouvelles configurations publiques.

**Premium / 3D comprend désormais toutes les prestations Business** : jusqu’à 6 pages, gestion des textes/images, référencement local, galerie/tarifs/témoignages, statistiques et le socle commun mobile/contact/SEO technique/mise en production. S’y ajoutent direction artistique, animations/interactions avancées, 3D si pertinente, optimisation et accompagnement renforcés. Les statistiques ne sont plus un supplément Premium. Un changement de forfait ne doit pas rendre payante une ancienne inclusion. Prix inchangés : 890 / 1 490 / 2 499 €. Cette correction remplace les descriptions antérieures contradictoires, notamment la distinction de Premium comme offre qui ne reprendrait pas Business.

## Dernière décision — trois forfaits, 6 novembre 2026

Cette demande de Mathis remplace les consignes historiques contradictoires ci-dessous. Public : **Vitrine 890 €**, **Business 1 490 €**, **Premium / 3D 2 499 €**, noms et montants confirmés dans le chat. Retirer les offres publiques Sur mesure, Évolution et Refonte. `publicOffers` / `PUBLIC_OFFER_IDS` portent les trois offres ; `offers` et les quatre IDs historiques restent disponibles pour les anciens dossiers. Les slugs connecte et immersif-3d sont conservés. Les anciennes routes publiques redirigent proprement.

Vitrine comprend 1–3 pages sur template, responsive mobile/tablette/ordinateur, contact, SEO technique de base et mise en production. Business : jusqu’à 6 pages, template personnalisé, formulaire avancé, Doctolib/outil de réservation compatible, SEO local, galerie/tarifs/témoignages, analytics adapté. Premium : direction artistique personnalisée, animations/interactions avancées, Three.js/WebGL si pertinent, optimisation et accompagnement renforcés ; pas de nombre de pages inventé. CMS inclus Business/Premium, option Vitrine. Ne pas transformer une ancienne inclusion en option payante au changement de forfait : utiliser `changePublicOffer` pour les transitions publiques.

Conserver seulement les douze options surlignées dans les captures de Mathis, avec les prix validés dans `shared/catalog.ts` : langue supplémentaire 100 €, CMS 300 €, intégration 3D supplémentaire 250–600 €, espace membres 300–600 €, liens de paiement 100 €, boutique 600–1 100 €, blog 150 €, page supplémentaire 60–120 €, reprise de contenu 100–250 €, modèle 3D à partir de 150 €, statistiques 60 €, newsletter à partir de 90 €. Périmètres explicités ; boutique comprend paiement/gestion produits, blog son éditeur, CMS général distinct. Création du modèle et intégration 3D sont distinctes. Les options variables affichent leurs fourchettes. Les nouveaux totaux, demandes, e-mails et dossiers affichent la plage agrégée quand toutes les bornes sont connues ; sinon « À partir de » avec le minimum connu. Les anciens instantanés ne sont pas recalculés. Ne pas présenter une estimation comme un montant ferme.

Les fonctions déjà comprises restent hors des choix payants ; sélectionner la boutique masque les liens de paiement qu’elle comprend. Le comparatif montre immédiatement la gestion des contenus, la réservation et les statistiques pour expliciter la valeur de Business. Tous les prix approuvés sont conservés. Les petites modifications de Maintenance concernent les contenus existants, périmètre à convenir ; pages et fonctionnalités nouvelles chiffrées séparément.

Trois formules mensuelles facultatives et exclusives : Hébergement 19 € (hébergement, SSL, monitoring), Maintenance 39 € (hébergement, mises à jour, sauvegardes, petites modifications), Sérénité 69 € (Maintenance + 1 h de modifications/mois + support prioritaire). Une sélection remplace la précédente. La mise en production est incluse dans les trois forfaits, jamais une option ponctuelle publique.

Après Continuer, le formulaire court remplace les options à droite de la grande carte. Le formulaire commun avec Nous contacter exige prénom, nom, e-mail et message. Téléphone, entreprise et activité sont facultatifs. Retirer calendrier, fichiers et questionnaire détaillé du parcours public. Envoi V2 avec `briefFormat: 'contact'` ; validation serveur dédiée, anti-doublon, protection du brouillon et lecture des anciens messages/instantanés conservés. Aucun mail externe de test.

Accueil et comparateur à trois forfaits. Business identifié « Offre principale ». Galerie : Cal.com retiré ; DOMTEKNIKA en Vitrine ; Lactel et Aéma en Business ; six références créatives/3D en Premium. Filtres, badges, menus et boutons suivent les mêmes noms et variantes. Premium reprend la composition de l’ancien Sur mesure, avec une teinte légèrement ajustée et une saturation plus sobre en CSS ; fichiers d’image originaux, prolongements et animations approuvées conservés. Le prolongement haut doit suivre le retournement vertical de cette composition.

La FAQ comporte désormais seize questions pertinentes, dont les trois premières restent affichées sur l’accueil. Sources primaires et périmètre : `docs/qa/three-offers/faq-research.md`. Les textes ne promettent aucun délai chiffré, résultat SEO, droit ou prestation non confirmé. L’option publique est « Langue supplémentaire », 100 € pour cinq pages maximum, traductions fournies.

Mathis a ensuite explicitement autorisé la publication sur gilmathis.com et demandé une vérification publique ordinateur/mobile. Voir `ops/DEPLOYMENT_STATUS.md`, `design-qa.md` et `docs/qa/three-offers/` pour l’état vérifié de la livraison. Le passage Vitrine/Business vers Premium retire aussi le supplément de première intégration 3D devenue incluse, tout en conservant la création du modèle.


Les dernières corrections de Mathis remplacent les maquettes et demandes antérieures contradictoires. Références internes : `docs/DIRECTION_RETENUE.md`, `docs/CHARTE_INTERFACE.md`, `docs/CONTRACTS.md`. Dépôt prévu : https://github.com/veloci11/Site_maker.

Les nouvelles demandes rejoignent une file : finir et vérifier le lot en cours avant de publier le suivant. Tenir `docs/SUIVI_DEMANDES.md` à jour, distinguer codé localement, poussé et vérifié en ligne. Une nouvelle correction ne doit pas laisser la précédente à moitié terminée. Garder un code simple, lisible et modifiable à la main.

## Produit et textes

- Création de sites internet clé en main : Vitrine, Connecté, Immersif 3D, Sur mesure.
- Employer « forfait(s) ». Menu : Accueil, déclencheur Forfaits avec un petit sous-menu, Exemples de sites, puis FAQ et bouton noir « Nous contacter » à droite. Les quatre créations sont dans le sous-menu, pas dans quatre onglets de la barre. Après séparation, deux entrées distinctes Évolution et Refonte. Même organisation sur mobile, dans une liste dépliable. Le déclencheur Forfaits reste neutre : la texture colorée apparaît sur chacun des six liens `.public-offer-link` du sous-menu, au survol, au focus visible ou à la sélection clavier Radix, selon sa variante.
- Évolution et Refonte réutilisent le même composant `PricingCard`, les mêmes dimensions et la même anatomie que les quatre créations, sans motifs CSS spécifiques. Les trois points de chaque service viennent de `src/content/existing-site.ts` ; les variantes `evolution` et `refonte` déclinent la texture commune. Placées sous les créations de l’accueil et après le comparatif, elles occupent les deux colonnes centrales de la grille de quatre sur grand écran. Ce sont deux prestations sur devis : `/contact?besoin=evolution` et `/contact?besoin=refonte`, avec sujets et textes propres, URL facultative du site actuel. Leurs fiches utilisent maintenant la même grande carte `SelectedPlanCard` à gauche et un formulaire dédié à droite, avec prix « Sur devis » ; le sujet est fixé par la fiche, sans sélecteur redondant. Les quatre OfferId de création restent stables ; `projet` reste réservé aux dossiers privés.
- Ne pas afficher « Sans compte » / « Aucun compte à créer » dans le parcours public. Les phrases « Un interlocuteur direct » et « Un périmètre validé ensemble » sont retirées ; ne pas remplacer ces badges par d’autres promesses génériques.
- FAQ de dix questions : frais après création, contenus à fournir, modifications après livraison, domaine/hébergement existants, mobile/tablette, évolution ou refonte, calendrier, référencement Google, choix du forfait et réorientation en cas de mauvais choix. Les deux dernières questions ont été demandées directement par Mathis et rassurent sur la vérification du besoin par nos développeurs avant démarrage. Les huit thèmes initiaux sont éclairés par la recherche qualitative Reddit de `docs/FAQ_RECHERCHE_REDDIT.md`, sans portée statistique ; les réponses reflètent le catalogue STUDIO. Pas de questions évidentes sur « À partir de » ou le cumul d’options, ni de formulation « Je n’y connais rien ». Ne pas inventer de délai chiffré, de nombre de pages, de retouches, de transfert de droits, de classement Google ou d’inclusion non validés.
- Aucun aperçu de site à l’arrivée sur l’accueil. Titres directs et textes utiles ; supprimer les phrases décoratives comme « À chaque projet, son point de départ ».
- Dans le configurateur, « Changer » est un petit `DropdownMenu` ancré au bouton, pas un dialogue centré. Quatre créations puis Évolution/Refonte après séparation ; ces deux liens gardent les demandes contextualisées existantes. La création courante porte une coche, les options compatibles sont conservées. Le menu partagé par `SelectedPlanCard` est compact (210 px), sombre et translucide, avec flou statique de 12 px et variantes colorées au survol/clavier. Aucune fenêtre blanche ni contour de focus supplémentaire autour de Changer ; son focus clavier est souligné. Les services ont aussi leur coche de sélection. Le déclencheur Forfaits du header n’a plus de contour violet ; son focus clavier reste visible par un soulignement noir renforcé.
- Une fiche standard est le configurateur : grande carte texturée du forfait choisi à gauche avec le total, options façon Apple à droite. Aucun aperçu de site ni onglet Présentation/Exemple dans ce parcours. Le bouton Continuer en doublon a été retiré de la carte : une seule action de progression est visible après les options, « Décrire mon projet » sur ordinateur et mobile. Le retour aux options reste disponible et conserve les réponses et images du brief. La carte commune est dans `src/components/layout/SelectedPlanCard.tsx` ; les styles des fiches et du configurateur sont partagés dans `src/components/layout/project.css`.
- Sélection des options et choix multiples du brief : pas de contour violet autour de toute la ligne au clic. Conserver la coche noire et une bordure fine neutre ; le focus clavier se dessine uniquement autour de la petite case, en noir et sur deux pixels. Ne pas réintroduire `:focus-within` sur les lignes de choix ni d’ombre intérieure qui épaissit leur sélection.
- La galerie « Exemples de sites » contient dix références externes créditées. Une seule catégorie par site, filtrée uniquement par `offerId` : DOMTEKNIKA, Lactel et Aéma Groupe en Vitrine ; GeoBoss et Cal.com en Connecté ; Tiny Heaven, Satellite Story et Atlante en 3D ; Julie Thiam et Addiction Agency en Sur mesure. Cal.com est une référence ajoutée avec sa vraie page de connexion vérifiée et une capture native de son accueil, sans compte créé. GeoBoss illustre une application interactive, sans lui inventer une authentification. Aucun tag secondaire ne doit faire réapparaître un site dans une autre catégorie. Atlante est archivé et mène vers son README GitHub. Aucune revendication de relation client ni scène externe chargée automatiquement.
- Mathis a explicitement annulé la remarque de son ami sur les couleurs unies : conserver les badges texturés et les filtres blancs au repos puis colorés au survol/sélection, exactement dans la matière approuvée. Le grand bloc d’introduction au-dessus des filtres est retiré, avec un H1 accessible discret conservé. Les changements de paramètres de filtre gardent le scroll ; `ScrollTop` réagit au chemin et au hash, pas à la clé de navigation.
- Image, titre et action de la galerie ouvrent directement le site ou la présentation archivée dans un nouvel onglet, sans route intermédiaire ni sous-fenêtre. Les anciennes routes `/exemples/:slug` restent compatibles : `ExampleDetailPage` redirige vers l’URL externe avec `window.location.replace` dans un effet, avec lien de repli ; `ExamplePreview` est retiré. Retirer les flèches diagonales des pages publiques, y compris Comment ça se passe ; Configurer n’a pas de flèche.
- Les rubriques d’options du configurateur utilisent un accordéon simple et refermable : une seule rubrique ouverte à la fois. Une rubrique fermée affiche les intitulés de tous ses choix actifs, avec « (inclus) » pour les fonctions comprises ; le résumé suit directement la configuration, sans état dupliqué. La galerie garde sa structure ; ses liens image/titre/action portent `target="_blank"` et `rel="noopener noreferrer"`. Un seul badge par site : il reprend la matière et la variante couleur de sa carte forfait, comme les quatre filtres de catégorie. Les filtres sont blancs au repos ; la matière apparaît uniquement au survol réel, au focus clavier ou à la sélection, avec un fondu de 300 ms comme les cartes. « Tous » reste neutre, le filtre actif garde un contour lisible. Les badges de site conservent leur matière visible. Les liens actifs du menu mobile restent noirs et soulignés, sans violet. Aucun badge de contenu ou d’archive supplémentaire ; la mention Projet archivé reste en texte dans la description. Cette dernière correction remplace les badges pastel précédents. Cette demande remplace l’ancienne ouverture dans le même onglet.
- Déploiement ponctuel et maintenance mensuelle sont facultatifs, avec totaux distincts. Comparatif des quatre forfaits avec coches ; le bouton « Afficher plus de détails » sous le tableau devient « Masquer les détails » à l’ouverture, avec un chevron, sans case à cocher. Ouverture/fermeture fluide, désactivée avec la préférence de réduction des animations.
- Parcours sans compte : choix du forfait, options, coordonnées, demande envoyée au studio via Resend. Conserver les données historiques privées et l’administration ; ne plus diriger les visiteurs vers une inscription ou un paiement.
- Connecté couvre les comptes utilisateurs et les fonctions interactives du site livré. Le CMS n’est pas son seul argument. Vitrine : ordinateur seul à la base, adaptation mobile facultative (choix explicite de Mathis).
- Prix non arrêtés : « À partir de… », aucun montant ou rabais inventé. Les calculs ponctuels et mensuels s’actualisent selon le catalogue. Aucun chiffre client, avis fictif ou « 50 % moins cher » sans preuve : Mathis a confirmé préférer des arguments concrets.
- Comparatif des fonctions de base : coches, tirets et détails utiles. Supprimer la légende « Inclus », les cellules répétitives « En option » et la note sur l’ajout des options ; garder visibles les montants mensuels réels dans le configurateur.

## Design et performance — approuvés après essai

- **Dernière clarification : conserver exactement nos images.** Aucun remplacement, lissage, recadrage ni nouvel export des images colorées. Cartes, inclusions, CTA, filtres et géométrie conservés. Le reflet diagonal et le liseré sont retirés ; aucun halo ni lumière autour ou derrière les cartes.
- Sur les six petites cartes, les couleurs apparaissent par un fondu d’opacité de 300 ms, texte de 150 ms. Un calque de grain indépendant `.pricing-card__grain` utilise notre texture WebP précalculée, répétée à 128 px CSS en overlay, opacité 0,32. Seul ce grain se déplace de quelques pixels pendant 360 ms à l’entrée du survol/focus, une seule fois, puis s’arrête. Pas de suivi du pointeur, filtre animé, boucle ou mouvement de la carte/image. Réduction des animations respectée. Cette demande remplace les anciens essais de reflet et les consignes interdisant ce bref mouvement du grain.
- **Les essais antérieurs de lissage/remplacement de matière restent rejetés.** La grande carte garde le master original sans perte 1536×1024 `grain-plasma-master.webp`, en `cover`, avec source légère dessous et à DPR 1. Les fichiers `grain-plasma-card.webp`, `grain-plasma-master.webp` et `grain-plasma-detail.webp` restent identiques octet pour octet. Le nouveau grain est seulement ajouté par-dessus dans les petites cartes ; aucune modification du configurateur. Source du grain dans `docs/asset-sources/textures/card-grain.svg` et PNG exporté ; seul `card-grain.webp` est servi.
- Mathis fournira plus tard l’adresse de réception Resend : ne pas la redemander pendant les corrections visuelles.
- Fond pastel visible en CSS : plages lavande, pêche, ciel et crème, grain procédural fin en lumière douce sans voile gris. **Pas d’image d’ambiance ni d’animation de fond.** Le fond doit continuer jusqu’au bord supérieur, y compris au rebond du scroll, et s’estomper sans coupure. Cette décision remplace la demande initiale de couleurs mobiles.
- Fondu des hauts de carte de 300 ms avec les images WebP existantes ; CTA et menu gardent leur fondu de 120 ms. Pas de suivi de pointeur, filtre animé, transition circulaire, attente de préchargement ou contenu masqué avant observation.
- Les boutons de l’accueil et du comparatif partagent `.plan-cta` : noirs au repos, matière du forfait au survol/focus. Conserver la texture des cartes principales. Le configurateur explique clairement les inclusions avant les options ; les textes sont dans `src/content/configurator-copy.ts`.
- Navigation sans délai artificiel. Entrées ordinaires de 160–180 ms, désactivées avec la préférence de réduction des animations. Dernière demande de Mathis : l’ouverture d’un forfait relie la surface de la petite carte à celle de la grande en 420 ms, avec apparition douce du contenu. Seule la surface décorative est capturée par View Transitions ; navigation et contrôles restent réellement cliquables. Le routeur charge le module avant de capturer sa fiche, sans animer un écran de chargement. Pas de changement des images ou des effets de survol approuvés.
- Dernière demande de Mathis : les options choisies sont directement visibles **dans** la grande carte, au-dessus du total, avec leurs libellés et prix ponctuels/mensuels. Aucun résumé replié sous la carte. Une longue sélection agrandit la carte ; si elle dépasse le viewport disponible, elle cesse d’être sticky pour garder tous ses éléments accessibles.
- Retour suivant, remplaçant les timings et la capture précédents : le mouvement accueil → forfait doit être plus fluide et la texture ne doit pas se déformer pendant l’agrandissement. La grande texture est révélée à sa taille finale dans un cadre animé de 520 ms ; le petit instantané sortant conserve son ratio. Texte capturé séparément à sa taille finale au-dessus de la surface, avec fondu : il ne doit pas apparaître brutalement à la fin, caché jusque-là par l’image animée. Header et liens restent actifs. Les options se déplient et se replient en 360 ms, avec fondu, hauteur progressive et inversion immédiate sur clics rapides ; les lignes cachées restent hors de l’arbre accessible. Totaux, rubriques et passage au brief suivent des transitions courtes. Respecter reduced motion, conserver les fichiers d’images et ne pas ajouter de délai à l’action.
- Clarification suivante de Mathis : l’image doit garder exactement sa taille quand la carte s’allonge ; ajouter du fond en bas, comme un canevas plus haut. Le `cover` sur toute la hauteur variable est donc abandonné. La texture et sa lumière sont portées par des bandes de hauteur fixe selon le breakpoint, prolongées en miroir vertical pour raccorder les mêmes pixels aux jonctions. L’ajout d’options révèle les bandes suivantes, sans zoom, translation ou nouvel export de l’original. Même les deux instantanés natifs restent à leur taille propre. Options ralenties à 620 ms, fondu à 420 ms et accélération plus douce ; la préférence de réduction du mouvement reste prioritaire.
- Derniers retours : le miroir est trop visible. Mathis a ensuite demandé de tester directement en ligne l’image générée sur le premier forfait, Vitrine uniquement ; les trois originaux restent conservés. Essai `grain-plasma-vitrine-trial.webp`, dérivé non destructif de la génération, cadré sur sa partie centrale et prolongé naturellement vers le bas à échelle fixe. Les autres variantes gardent leur matière. Voile noir de configuration allégé et assombrissement de l’image retiré pour retrouver les couleurs, avec ombre de texte discrète pour la lisibilité.
- Dernière demande précédente : sur ordinateur la grande carte reste sticky à gauche, même avec une longue sélection ; son contenu était défilable à l’intérieur pour garder toutes les options accessibles. Sur mobile elle reste dans le flux. Plusieurs rubriques d’options peuvent rester ouvertes simultanément (`Accordion type="multiple"`) ; cette demande remplace l’accordéon exclusif. Reprendre ensuite les transitions d’ouverture et de retour pour les six forfaits, sans modifier l’anatomie des cartes approuvées.
- Correction du 5 novembre : Mathis rejette le défilement interne de la carte quand beaucoup d’options sont choisies. Le résumé utilise jusqu’à deux colonnes équilibrées selon la largeur, revient à une colonne sur carte étroite et se compacte progressivement au-delà de quatre choix sur ordinateur. Aucune hauteur maximale ni barre interne : le contenu reste entièrement dans le flux. La carte reste sticky ; sur écran bas, son ancrage tient compte de sa hauteur réelle pour laisser accéder au bas par le défilement normal de la page. Image fixe, matière HD et animations conservées. Cette correction remplace explicitement le défilement interne précédent.
- Précision suivante du 5 novembre : le rééquilibrage automatique des colonnes est rejeté, car il déplace les choix. Remplissage déterministe : choix 1–3 à gauche, 4–6 à droite, puis 7 à droite, 8 à gauche et ainsi de suite. L’ordre de choix est suivi dans la session de configuration ; un dossier déjà sélectionné démarre dans l’ordre canonique du catalogue. La carte étroite affiche la même séquence en une colonne. Sans barre interne, avec les animations et matières conservées.
- Dernière correction du 5 novembre : après les blocs de trois à gauche puis trois à droite, l’alternance commence à gauche (7 gauche, 8 droite). Lors du retrait, les options restantes doivent glisser vers leurs nouvelles cases, sans téléportation ; la ligne retirée reste brièvement en sortie visuelle, hors du calcul de grille et de l’arbre accessible. Capture des positions avant action, déplacements FLIP interruptibles de 620 ms, fondu de sortie de 420 ms et hauteur animée. Réduction du mouvement prioritaire ; pas de retard des calculs, ni de données du brief dans le mécanisme d’animation.
- Dernier retour du 5 novembre : l’ajout d’options ne doit jamais compacter la carte ou la page. Supprimer la réduction des titres, espacements et textes déclenchée par le nombre de choix ; seul le résumé grandit. Réserver la place de la barre de défilement publique. Reprendre les six allers-retours accueil/fiche sur 760 ms : seule la page sortante est capturée, les contrôles entrants restent utilisables, la copie et l’image ne sont pas étirées. Un simple déplacement de souris ne termine plus la transition ; clic, clavier et défilement reprennent immédiatement la main. Après l’arrivée, ne pas rejouer l’animation ordinaire de la page. Image fixe, ordre gauche d’abord, retrait animé, sticky et rubriques multiples conservés.
- Nouveau raffinement du 5 novembre : garder une image opaque sous tout raccord apparié ; sans miniature correspondante, utiliser le fondu de sortie normal. Le masque animé est porté par le groupe natif (quatre bords signés), pas par son bitmap remplacé. Résumé et total suivent le même contenu ; les deux tailles de titre sont séquencées au retour. Changer conserve son vrai déclencheur hors du sous-arbre capturé et une apparence décorative inaccessible pour le raccord ; ne pas capturer le vrai bouton, ce qui absorberait son premier clic. Géométrie de 760 ms et images inchangées.
- Pas de barre de progression décorative ni d’écouteur de scroll dans le header. Le configurateur est chargé à l’ouverture du forfait ; le menu reste présent pendant ce chargement. Pas de filtres de FAQ ; filtres de galerie rétablis à la demande de Mathis. Les étapes sont sur l’accueil, `/methode` redirige vers `/#fonctionnement`.
- Geist Sans unique dans l’interface, Lucide, primitives shadcn/Radix. Les marques des aperçus gardent leur typographie. La charte reste interne, sans route publique.

## Construction et données

### Revue critique du 5 novembre — options et prix

Mathis demande cinq critiques spécialisés, deux chercheurs de bugs, un spécialiste animations et une contre-revue globale. Le lot réexpose Statistiques de visites et Inscription à la newsletter, rend Une autre langue et Référencement local disponibles sur les quatre créations et ouvre la galerie à Connecté. Les 26 identifiants historiques restent stables. Les précisions newsletter, mesure, langues et zone locale sont facultatives et conditionnelles ; les réponses ne choisissent jamais une option. Frais des outils et portée des prestations explicités. Les prix révisés de l'étude restent des propositions : aucun montant publié ni arbitrage mobile/mise en ligne modifié. Distinguer un petit lot natif moins cher d'une baisse à périmètre égal. Les FAQ restent montées pour le référencement ; contenu fermé `inert`/`aria-hidden`, repli/fondu de 160 ms interruptible et mouvement réduit sans transition. Conserver les animations des cartes approuvées.

Mathis a autorisé une équipe de quinze spécialistes par vagues pour les briefs publics, puis des revues critiques en parallèle. React 19, Vite, TypeScript, React Router ; API Express 5 / Node 24, SQLite persistant. Comptes, contenus et fichiers privés réels, jamais simulés par localStorage. Données privées et sauvegardes hors de `public/`, `dist/` et Git. Aucun message ou e-mail de test à un tiers.

Les nouvelles demandes publiques suivent le schéma V2 de `docs/BRIEF_CONTRACT.md` : prénom, nom et e-mail obligatoires, téléphone facultatif, brief propre au forfait, questions techniques conditionnelles avec possibilité d’incertitude et images jointes facultatives privées. Refonte et Évolution ont de vraies questions sur l’existant, les changements et les éléments à conserver. La liste publique d’options est ciblée par offre ; les réponses du brief n’ajoutent jamais une option payante. Les questions et validations se modifient dans `shared/brief.ts`, les coordonnées dans `shared/inquiry-contact.ts`. Ne pas demander de mots de passe ou de clés API. Les anciens dossiers restent lisibles, sans réécriture de leurs noms, états ou instantanés.

Les anciennes routes `/formules` redirigent vers `/forfaits`. Les modifications de contenu utilisent `expectedUpdatedAt` et gardent le brouillon local en cas de conflit. Les calculs de prix appartiennent au serveur et au catalogue partagé.

Les originaux d’images et essais inutilisés sont conservés dans `docs/asset-sources`, hors des fichiers copiés dans le build public. Ne servir que les exports actifs et garder la texture validée `grain-plasma-card.webp`.

Pour les retouches manuelles, suivre `docs/MODIFIER_LE_SITE.md`. Garder les textes et paramètres partagés dans `shared/catalog.ts` et `src/content/`, les composants en JSX indenté, et les règles métier dans le catalogue/serveur. Ne pas dupliquer les liens des forfaits dans le header ni ajouter une abstraction pour un simple texte.

Respecter les contrats et les périmètres attribués aux spécialistes. Le parent coordonne les fichiers communs ; aucun commit par les sous-agents. Ne pas écraser les modifications d’un autre spécialiste.

## Vérification et livraison

À la demande de Mathis du 5 novembre, `Check application` est uniquement manuel (`workflow_dispatch`) : pas de déclenchement sur push ni pull request, pour arrêter les échecs et notifications automatiques GitHub. Conserver les vérifications locales ; ne pas rétablir ces déclenchements de sa propre initiative.

Instance publique : `https://gilmathis.com/`, application Ubuntu dans `/home/mathis/site-maker/` ; chaque projet doit garder ses propres chemins, données, runtimes et services. Pour cette instance, se référer à `ops/README.md` et `ops/DEPLOYMENT_STATUS.md`. Cloudflare est administré via le MCP demandé par Mathis. Ne pas modifier les tunnels/services GP Park, Encar ou trading pour déployer studio. Le localhost a été arrêté à sa demande ; ne pas le laisser tourner après livraison.

Démarrer le serveur local et ouvrir la prévisualisation soi-même. **Utiliser exclusivement le navigateur intégré pour les recherches et contrôles du site ; ne pas utiliser Google Chrome.** Vérifier les interactions, les formats desktop/mobile et les erreurs. Le rapport visuel final est `design-qa.md`. Exécuter `npm run check` après les modifications fonctionnelles nécessaires ; ne pas confondre validation locale et production.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`. The static worker does not supply the persistent Express API.

Before substantial visual changes, use the Product Design plugin’s get-context skill if the source is unclear or no longer matches the goal. Record durable user feedback here. When implementing a selected mock, follow its layout and anatomy except where the explicit later decisions above supersede it.

## Revue critique galerie / interface / performances / SEO — 3 novembre 2026

Trois spécialistes ont audité après les corrections initiales, dans l’IAB uniquement. Les rapports et limites sont dans `docs/qa/gallery-review/`. Fondations SEO centralisées dans `shared/seo.ts`, `server/seo.mjs` et `RouteMetadata` : head par route, canoniques, robots/sitemap, redirections connues et vraies 404 ; espaces privés et informations légales incomplètes hors indexation. Aucun classement Google promis et pas de chiffres Search Console inventés. Le corps des pages reste rendu côté client.

La FAQ garde ses réponses dans le DOM dès le rendu, même fermées ; le masquage et les animations restent propres aux FAQ. Le formulaire public est chargé à la demande ; les deux premières images de galerie sont immédiates, les suivantes différées. La hauteur du contenu réserve le viewport pour éviter le déplacement initial du footer ; une carte trop haute sur un écran bas cesse d’être sticky pour garder ses actions accessibles. Ne pas modifier nos matières pour économiser ce coût visuel explicitement approuvé.

Le routeur utilise `createBrowserRouter` pour protéger les briefs avec `BriefNavigationGuard` (`useBlocker` + `useBeforeUnload`). La saisie reste uniquement en mémoire, sans coordonnées ni pièces jointes dans localStorage. Une navigation peut être annulée ou confirmée ; le retour aux options reste interne et garde les réponses. Changer un forfait public navigue avant toute mutation de configuration : un refus de quitter ne doit rien modifier. Confidentialité ouvre un autre onglet. Les informations réelles de l’éditeur restent à fournir, sans les inventer.

## Questionnaires et conseil croisé — dernier lot du 3 novembre 2026

Mathis a demandé cinq conseillers indépendants, puis une relecture des cinq avis anonymisés par chacun, avec arbitrage final du parent. Méthode retrouvée dans « Retrouver la prochaine publication », réellement appliquée et documentée dans `docs/qa/brief-council/`. Les cinq avis initiaux scellés ne doivent pas être réécrits pour faire apparaître un consensus après coup.

La rubrique « Vos fichiers · facultatif » accepte un lien HTTPS de partage et une description facultative, aussi pour PDF/vidéo/modèle 3D sous 20 Mio. URL bornée à 2048 caractères, sans identifiants ; aucune requête, résolution, prévisualisation ou récupération automatique. Liens et réponses restent dans le dossier privé, repris dans le récapitulatif ; les images gardent leurs bornes de six fichiers, cinq Mio chacun et vingt Mio ensemble. Ne pas mettre ces références privées dans localStorage, les analytics ou les logs.

`shared/brief.ts` conserve les textes et règles. `showForOption` borne Réservation/Boutique à la configuration réellement choisie, vérifiée aussi côté serveur ; `showWhenAnswered` contrôle la précision d’un lien. Les réponses ne choisissent ni ne facturent une option. Incertitude exclusive dans les nouveaux envois, accès à récupérer compatible avec certains accès disponibles. Détails 3D et SEO facultatifs, Sur mesure créatif possible sans données métier, budgets facultatifs uniquement sur devis. Lire l’historique avec `summarizeBrief(..., { historical: true })`, sans lui appliquer les nouvelles conditions ni réécrire les snapshots.

L’accueil décrit l’accompagnement et le vrai questionnaire. La clarification de Mathis sur RGPD concerne les sites livrés : revue de sécurité avant livraison et conception tenant compte du RGPD, pas un badge sur nos seuls formulaires. Son « je pense » ne confirme pas encore l’intervention systématique d’un ingénieur spécialisé : la formulation avec cette qualification est préparée dans `docs/TEXTE_SECURITE_A_CONFIRMER.md`, sans fausse certification publiée. Ne pas inventer de diplôme ou d’audit effectué.

L’étude de prix France est dans `docs/ETUDE_MARCHE_PRIX_FRANCE_2026-11-03.md`. Fourchettes proposées, pas des prix approuvés : ne pas remplir le catalogue ou annoncer −50 % par déduction. Garder la Vitrine ordinateur de base avec mobile facultatif, et comparer le coût complet aux offres qui l’incluent. Les informations légales et la destination Resend restent à renseigner ultérieurement.

## Revue Astra — lisibilité et prix modulaires

Mathis demande des prix fondés sur de vraies offres publiées, en comprenant le principe base + modules réutilisables. Le rapport `docs/PRIX_ASTRA_2026-11-05.md` distingue petits lots, variantes spécifiques, coût complet et prix recommandés. Il ne remplit pas le catalogue. Ne pas annoncer une économie universelle ni la disponibilité d’une bibliothèque de modules non démontrée. Le configurateur ne gère pas encore de quantités ni de tarifs différents par type de site pour un même ID.

Le comparatif public, l’accordéon FAQ et les helpers de prix vivent maintenant dans `src/pages/public/OfferComparison.tsx`, `FaqList.tsx` et `pricing.ts`. La chorégraphie des cartes reste dans `plan-motion.css` ; les anciennes règles natives surchargées de `styles.css` ont été retirées. Préserver les effets et images approuvés.
