## Logo d’accueil en 3D permanente (19 décembre 2026)

Mathis a validé le rendu en relief et demandé de supprimer le passage par le dessin à plat. Contrôles locaux dans le navigateur intégré sur la branche de test, sans publication.

- À 1 280 px et en émulation à 390 px, les trois volumes sont visibles avant le clic automatique, après celui-ci et en position gauche. Les relevés intermédiaires pendant le glissement montrent un rendu continu. Le bouton conserve son changement de couleur, sa course et ses commandes clavier.
- En mouvement réduit, les trois zones du logo isolé donnent chacune une image identique avant et après le clic. Le rendu CSS de secours conserve aussi les trois faces visibles de chaque rectangle.
- Le serveur fournit les trois volumes CSS dès le HTML initial. Le maillage utilise directement les coordonnées 3D. `npm run check` passe avec 330 tests.

## Interrupteur de l’accueil et relief du symbole (19 décembre 2026)

Validation locale dans le navigateur intégré sur la branche `codex/test-pixelito-animations-forfaits`. Vérifications sur le serveur de développement, la compilation Express et les deux aperçus autonomes. Aucun déploiement.

- Sur écran court de 320 × 568 px, le clic attend que la scène entre dans le champ. À 390 × 844 px, la pointe touche la pastille gauche, puis le bouton se colore et le logo prend du relief. Le bouton devient utilisable à la fin du geste. Contrôle du rendu à 832 × 738 px, à 1 280 et à 1 440 px de large, avec des densités de 1 à 3.
- Glissement dans les deux sens avec mesure de positions intermédiaires, retour à la position de départ après un déplacement de 7 px, relâchement hors du bouton et clic suivant. Le toucher émulé a enregistré les contacts et les relâchements dans les deux sens ainsi qu’un appui court. Les premières séquences interrompues ont permis de vérifier l’annulation. Le défilement vertical démarré sur le bouton a conservé son état. Ces essais ne couvrent pas un téléphone physique.
- Focus visible, flèches, Début, Fin, Espace et Entrée. Tab poursuit vers « Comparer les forfaits ». Le mode de mouvement réduit laisse les deux positions disponibles sans rejouer le clic au rétablissement du mouvement. Essais de secours sur la scène isolée avec animations CSS bloquées puis avec moteur WebGL désactivé.
- Vérification des arêtes à mi-course, des ombres mates et du dégradé continu. Le maillage indexé compte 1 152 sommets, 1 764 triangles et 52 056 octets de données graphiques. Le module du rendu est chargé à la demande. Les mouvements se suspendent hors écran.
- Navigation vers les forfaits, vers la galerie puis retour par « Accueil » et le logo de navigation. Aucun avertissement ou erreur de la page dans la console lors des derniers contrôles. `npm run check` passe avec 330 tests.

## Dégradés des commandes et finition des objets (19 décembre 2026)

Contrôles locaux dans le navigateur intégré sur la branche de test `codex/test-pixelito-animations-forfaits`. Les essais couvrent le développement et la compilation servie par Express. Largeurs de 320 à 1 440 px et densités de 1 à 3, avec émulation pour les écrans mobiles. Aucun déploiement.

- Reproduction du défaut de la capture Business à 832 × 738 px, densité 2,4, carte de 737 × 466 px CSS. La texture et son grain restent dans le même arrondi après défilement. Les deux coins inférieurs restent nets sur Vitrine, Business et Premium / 3D. Le retrait et l’ajout de « Liens de paiement » conservent la largeur de rendu de 1 768 pixels et font varier le prix entre 1 490 € et 1 590 €.
- Le retour à la liste prépare l’image après la mesure du bouton. Pour 397 × 252 px CSS à densité 2, la première image utilise les 794 × 504 pixels attendus. À 390 × 844 px, le centre de Business revient à 456 px entre l’en-tête et le bas de l’écran.
- Survol des boutons, changement de forfait par le comparatif, parcours des menus « Forfaits » et « Changer » au clavier. Vérification des filtres, badges et résultats de la galerie avec 2 exemples Vitrine, 4 Business et 3 Premium / 3D. « Tous » rétablit les 9 exemples.
- Le texte blanc des boutons des cartes conserve un contraste minimal estimé à 4,71 pour 1 sur les points échantillonnés derrière le texte, avec 160 phases, 6 largeurs et 3 variantes. Cette mesure du fond est un sondage. Elle ne couvre pas toutes les combinaisons possibles d’écran et de temps.
- Vérification du geste sur l’interrupteur à 390 et 1 340 px, des trois étapes, des cinq pictogrammes de 38 px, des bulles de la FAQ et de la lettre au focus. Les 20 images WebP pèsent 173 086 octets, dont 59 234 pour les cinq images de la scène d’accueil. Les trois aperçus fixes des commandes pèsent 27 124 octets.
- La réduction du mouvement arrête les animations et retire les canevas, puis le rendu reprend au changement du réglage. Les commandes visibles partagent un tampon graphique. Le menu fermé évite le chargement du code de dessin sur les pages qui n’utilisent pas les forfaits. Aucun débordement horizontal ni erreur de console relevés sur les parcours vérifiés de la compilation.

## Forfaits « Nappes lentes » et objets Pixelito (19 décembre 2026)

Mathis a validé l’aperçu « Nappes lentes » avec les petits points fixes. La comparaison des deux fichiers autonomes avant et après correction du menu « Changer » ne montre qu’une différence de sélecteur CSS. Le mouvement, les couleurs et le grain sont identiques.

Contrôles en local dans le navigateur intégré sur la version de développement et la compilation servie par Express. Largeurs de 320 à 1 440 px et densités de 1 à 3. Téléphone et tablette émulés. Aucun déploiement ni test sur appareil physique.

- Le curseur de l’accueil actionne l’interrupteur et le bouton devient bleu. Les trois pavés gardent la vue de trois quarts. La scène s’arrête hors écran. Les objets des étapes, les bulles de la FAQ et la lettre du formulaire respectent les zones de texte.
- Survol et focus clavier sur les cartes, passage de l’accueil et du comparatif à Business, puis changement de forfait au clavier et au toucher simulé. Le libellé et la coche du forfait choisi restent blancs sur un fond sombre dans le menu « Changer ».
- Les cartes utilisent la densité de l’écran. À 390 px de large et à densité 3, chaque en-tête visible de 332 px utilise une surface de 996 pixels de large. À 1 280 px et à densité 2, le forfait Business ouvert utilise 1 138 pixels pour 569 px affichés. L’ajout d’une option révèle le bas du fond sans étirer le haut.
- L’activation de la réduction du mouvement retire les canevas et arrête les animations du symbole, du curseur et de l’interrupteur. Le retour au réglage normal réinitialise le rendu animé. Les WebP d’origine restent sous les canevas.
- Les cinq rubriques du configurateur affichent leur pictogramme. L’option « Liens de paiement » fait passer Business de 1 490 € à 1 590 €, puis l’estimation revient à 1 490 € après retrait. Le tarif flottant reste réservé au mobile.
- Filtre Vitrine, ouverture d’une réponse de FAQ, focus sur le formulaire et confirmation vérifiés. Demandes fictives dans des bases temporaires isolées, transports de messagerie désactivés. Aucune erreur de console relevée pendant le contrôle de la compilation.
- Les 20 WebP des objets pèsent au total 131 216 octets. La scène d’accueil en utilise cinq pour 42 574 octets. L’essai « Lampe à lave » est archivé hors du site.

## Accueil animé et logo de trois quarts (14 décembre 2026)

Contrôle local dans le navigateur intégré avec la version de développement et la compilation servie par Express. Largeurs contrôlées de 320 à 1 440 px, téléphone et tablette émulés. Aucun déploiement, essai sur appareil physique ou envoi de formulaire.

- L’accueil affiche le titre sur deux lignes, sans trait, et le bouton de choix du forfait avant la scène sur téléphone. Pas de débordement horizontal constaté.
- Le symbole sans support est construit en CSS 3D. Les trois faces visibles de chaque pavé changent d’angle ensemble. Le contrôle aux extrémités de la zone de survol a permis de corriger un raccord du dégradé. Les logos du menu et du pied de page restent ceux de la marque.
- Le curseur rejoint le bouton de l’interrupteur au chargement, puis repart. Ces objets décoratifs ne créent aucun arrêt au clavier. Le réglage de mouvement réduit laisse les volumes fixes et coupe le mouvement du fond, du titre et des étapes.
- Le retour du configurateur Business à 390 × 844 px recentre la carte à 456 px, entre le haut utile à 68 px et le bas de l’écran. Ancre des étapes, filtre Vitrine, survol et focus clavier de la galerie contrôlés.
- L’interrupteur est gris à gauche avant le clic et bleu à droite après le clic. La scène s’arrête quand elle sort de la zone proche de l’écran. Le symbole animé utilise les cinq couleurs du dégradé vectoriel de la marque.
- Les trois cartes conservent leurs textures, sans illustration supplémentaire. À 829 px les titres tiennent dans les cartes. Seule la texture sollicitée par la souris ou le clavier s’anime sur ordinateur. Les cinq rubriques du configurateur affichent leur pictogramme, et le prix supplémentaire flottant sur ordinateur a disparu.
- À 390 × 844 px, « Personnaliser » descend aux options. L’ajout de « Liens de paiement » fait passer Business de 1 490 € à 1 590 € dans le résumé et la barre mobile. « Continuer » atteint le formulaire. À 320 px en mouvement réduit, Premium / 3D tient dans la largeur et la texture est fixe.
- Les treize objets WebP transparents totalisent 59 836 octets. Vite ajoute une empreinte aux noms pour renouveler les images en cache. Les cinq icônes du configurateur et celles des étapes utilisent le chargement différé. La compilation et les 318 tests de `npm run check` ont réussi. Aucune erreur de console relevée sur le site compilé.
- Le curseur de « Composez votre site » présente une tranche en graphite et un liseré clair à 80 px sur ordinateur et à 54 px sur téléphone. Le curseur de la scène d’ouverture reste inchangé.
- Chaque texture est animée sur une seule surface. Le fond pastel se déplace derrière les trois cartes. Le tarif Premium reste au même emplacement pendant le mouvement. Les cartes éloignées de l’écran se mettent en pause. Le réglage de mouvement réduit arrête les ondulations.
- Un recouvrement de 1 px élimine la ligne observée sur Premium à 390 × 844 px en haute densité. Vérification avec et sans mouvement, puis sur Business après ajout de « Liens de paiement ». Pas de débordement à 320 px.
- Le curseur de la première étape est plus frontal. À 1 280 px, les deux flèches mesurent 154 px chacune et sont à la même hauteur. Les étapes restent empilées à 320 px.
- Contrôle local des trois textures, du survol de Business et de la continuité avec son bouton. À 390 px, les cartes visibles s’animent. Le passage au mouvement réduit retire les surfaces WebGL. Aucun visuel cassé ni erreur de console relevés. Aperçu HTML autonome contrôlé via un serveur temporaire, arrêté après vérification.

## Choix mobiles stables et transition plus douce — 17 novembre2026

Résumé au-dessus des choix : croissance142px reproduite et déplacement visuel113px identifié. Taille mobile finale et compensation unique avant peinture maintiennent maintenant la ligne touchée à±0,21px, y compris appuis rapides, quantité, mensuels, boutique et sélection pendant ouverture. Arrivée560ms/.2→1/18px, retour300ms sur la seule carte recentrée. IAB430/320/desktop, mouvement réduit, bandeau fixe et animations desktop contrôlés ;314 tests passent. Rapport : `docs/qa/mobile-steady-features-2026-11-17/design-qa.md`. Publié dans `20261117T064321Z-ed8a123675d6` et vérifié en HTTPS : entrée560ms réellement observée, ajout/retrait à±0,203px, retour recentré avec fondu, aucun message console. JS/CSS conformes, santé valide et localhost fermé.

## Bouton Changer lisible sur téléphone — 17 novembre2026

Fond noir opaque et texte blanc sur les trois forfaits, états ouvert/survol contrastés, cible44 px et dimensions identiques. Apparence desktop32 px et animation mobile400 ms conservées. IAB430/320 et bureau, ouverture/fermeture et changement entre les trois offres contrôlés ;314 tests passent. Publié dans `20261117T061816Z-d807806baf1d` et vérifié sur Business en HTTPS, avec client/CSS conformes et santé valide. Localhost fermé. Rapport : `docs/qa/mobile-change-contrast-2026-11-17/design-qa.md`.

## Animation mobile plus visible — 17 novembre 2026

Après validation de la fluidité, Mathis juge le mouvement200 ms trop discret. Arrivée400 ms de la carte réelle et des liens supérieurs en fondu/glissement24 px ; fonctionnalités et contenu de barre synchronisés en opacité seule. Fond de barre opaque, ancre Personnaliser immobile, zéro capture/zoom/attente. Phases réelles0,01→0,54→1 observées à430 px, menu/retour/reduced à320 et desktop760 ms conservé.314 tests passent, aucune alerte console. Rapport : `docs/qa/mobile-visible-entry-2026-11-17/design-qa.md`. Publié dans `20261117T060918Z-c6e4354605d3` et vérifié en HTTPS : arrivée .4s réellement observée, barre opaque et fixe, client/CSS conformes et santé valide. Localhost fermé après vérification.

## Comparatif dans la page et transition mobile directe — 16 novembre 2026

Reprise après retour matériel : plus de scroll interne dans le comparatif, thead collé sous la navigation, trois offres et bordures/arrondis conservés. La carte mobile réelle apparaît avec son texte en 200 ms, sans capture/zoom/recadrage ; anciens mécanismes retirés. IAB430/320/écran court568 : scroll page, entrée/sortie du sticky, remontée, détails, Changer, retours Business/Premium et retour rapide contrôlés. Réduction de mouvement et desktop760 ms conservés. Trois spécialistes, contre-relecture et314 tests réussis. Rapport : `docs/qa/mobile-page-scroll-2026-11-16/design-qa.md`. Publié dans `20261117T054057Z-8363e7e8eaae` et contrôlé en HTTPS : tableau au scroll de page, header147 px, animation réelle.2s et retour Business aligné ; client/CSS conformes, santé/catalogue inchangés et localhost fermé.

## Fluidité mobile, comparatif trois offres et logo — 16 novembre 2026

Vérifié localement : une texture à canevas fixe sur mobile, trois offres côte à côte à 320/430 px avec en-tête fixe, logo joué aux vrais changements de page uniquement et bandes SVG composées séparément. Les layouts des parcours Vitrine passent de 80–85 à 14–16 en émulation ; ce n'est pas une mesure FPS matérielle. Retours, détails, sélection/retrait, mouvement réduit et raccord desktop 760 ms vérifiés. 321 tests passent. Rapport et limites : `docs/qa/mobile-fluid-2026-11-16/design-qa.md`. Publié dans `20261117T043244Z-c128e4213fa8` et contrôlé en HTTPS : trois offres, logo stable au menu et raccord mobile .36 s à une capture ; client/CSS conformes, santé/catalogue inchangés, localhost fermé.

## Fondu blanc supérieur — 16 novembre 2026

Choix explicite de Mathis : effacer progressivement le dégradé avant la zone de l'heure. Navigation redevenue transparente, rectangle coloré supprimé, fond/grain raccordés au blanc sous la safe-area sur 180 px ; thème et manifeste blancs. Contrôles locaux 430/320/1280 et 321 tests réussis. Révision `b45c6ca` publiée dans `20261117T022813Z-b45c6ca69f0f` et contrôlée en HTTPS à 430 px avec safe-area 59/34 : fondu et navigation transparente confirmés au scroll, aucune alerte console. Client et deux CSS conformes au build, santé/catalogue inchangés ; localhost fermé. Rapport, avant/après et limites : `docs/qa/native-gradient-2026-11-16/design-qa.md`.

## Téléphone : deuxième reprise après retour iPhone — 16 novembre 2026

Publié et contrôlé en HTTPS, révision5617255 : fond dégradé porté directement par le wrapper de navigation, menu sans logo avec croix accessible, raccord limité à la carte de420ms et arrivée360ms depuis le menu, Personnaliser avant les fonctionnalités et cibles44px. 321 tests passent. Le premier essai de bande fixed a échoué selon le retour iPhone ; calque supprimé. Le tint natif derrière l'heure reste à confirmer sur l'appareil après cette dernière version. Localhost fermé. Rapport et captures : `docs/qa/mobile-polish-2026-11-16/design-qa.md`.

## Safari et téléphone — 16 novembre 2026

Final result: passed (local et HTTPS). Safe-area de 59 px, panneau burger borné animé à l'ouverture et à la fermeture, ouverture légère des cartes sur tactile, comparaison de deux offres simultanées à 320/430 px en local et 390 px en public. Desktop et retours de forfait conservés ; aucune alerte console observée. 318 tests passent. Révision `169e3a8` publiée et vérifiée. Rapport, mesures, captures et limites : `docs/qa/mobile-safari-2026-11-16/design-qa.md`.

## Logo animé et reprise mobile — 16 novembre 2026

Final result: passed (local et HTTPS). Introduction de 720 ms, chargement orbital, clavier, fond et retours mobiles contrôlés ; 316 tests passent. Le comparatif mobile présente un forfait entier, avec défilement borné. Galerie validée par toucher direct, ancres alignées sur le routeur. Révision 84f34bc publiée et vérifiée ; aucune alerte console finale. Localhost fermé. Rapport et limites : `docs/qa/mobile-2026-11-16/design-qa.md`.

# Accroche sur les agences publiée — 16 novembre 2026

Révision `1a85add`, release `20261116T214541Z-1a85add1bbbe`. À la demande explicite réitérée de Mathis, publication de « Jusqu’à 40 % moins cher qu’une agence traditionnelle » au-dessus de Choisir mon forfait. Première partie en gras, encart blanc translucide avec bordure fine, retour à la ligne sur écran étroit. Le chiffre est une accroche fournie par Mathis ; cette vérification de livraison ne constitue pas une étude de marché.

TypeScript, builds client/SSR/Sites et 290 tests passent sur un export propre du commit ; travaux mobiles et de marque concurrents exclus. Contrôles IAB local puis HTTPS bureau et 320 × 740 : encart lisible, espacement de 18 px avant le bouton, document de 305 px sans débordement et bouton terminé à 544,125 px. Nouveau texte présent aussi dans le rendu serveur ; description SEO et canonical conservées, prix et ancienne liste toujours absents du hero. Aucune alerte console observée.

Captures bureau/mobile locales et publiques, `public-proof.json` et `deployment-origin.json` dans `docs/qa/agency-saving-2026-11-16/`. Sauvegarde, santé et catalogue identique vérifiés. Localhost arrêté, émulations retirées, onglets fermés et Tailscale remis à l'arrêt. Le défaut du tableau mis en file d'attente n'est pas traité dans cette release.

# Introduction corrigée et publiée — 16 novembre 2026

Révision `a056e8f`, release `20261116T213508Z-a056e8f5d7b4`. Le prix et les trois bénéfices ont été retirés du hero après clarification de Mathis : ils étaient destinés à la description SEO, qui reste conservée. La nouvelle introduction présente la conception et la création sur mesure, avec les usages activité, contact et 3D. Le titre et les liens restent identiques.

Validation sur un export propre du commit : TypeScript, builds client/SSR/Sites et 290 tests passent, sans inclure les travaux mobiles/de marque concurrents. Contrôles IAB local et HTTPS bureau puis 320 × 740 : texte présent, zéro `.home-hero__price` et `.home-hero__benefits`, description SEO et canonical conservées ; document de 305 px sans débordement, bloc des boutons terminé à 518,125 px en public. Aucune alerte console observée. Captures `desktop-local.jpg`, `mobile-local.jpg`, `desktop-public.jpg`, `mobile-public.jpg` et origine de déploiement dans `docs/qa/hero-correction-2026-11-16/`.

Sauvegarde, santé et catalogue inchangé vérifiés. Serveur 4173 arrêté, émulations retirées, onglets temporaires fermés et Tailscale remis à l'arrêt. Le texte « jusqu'à 40 % moins cher qu'une agence » reste en brouillon sans preuve équivalente. Le signalement du comparatif qui défile vers une zone blanche après « platinum » reste en file d'attente dans `docs/SUIVI_DEMANDES.md`, pas encore reproduit ni corrigé.

# Accroche commerciale publiée — 16 novembre 2026

Révision `3859453`, release `20261116T211930Z-38594530b5e1`. La description SEO présente le site personnalisé à petit prix dès 890 €, avec mobile et mise en ligne compris. L'accueil ajoute « Votre site personnalisé dès 890 € » puis trois arguments courts avant le bouton : Design personnalisé, Mobile compris, Mise en ligne comprise. Le montant provient du vrai tarif Vitrine. La description serveur, l'Open Graph et le DOM correspondent.

Contrôle IAB local puis HTTPS à 1280 px et 320 × 740 : texte lisible, trois arguments placés avant le CTA, document de 305 px sans débordement et bas du bouton à 598,98 px. Son ancre reste `#forfaits`. Aucune erreur console observée, aucun formulaire envoyé. L'image sociale existante est désormais référencée par son vrai chemin et répond 200 en PNG. Tests de catalogue modifié, CHF, montant Vitrine null et ressource sociale conservés dans la vérification complète : TypeScript, build client/SSR/Sites et 290 tests passent.

La demande de comparaison concerne des agences. Le repérage de cinq agences, ses limites et le calcul conditionnel de 40,7 % contre 1 500 € figurent dans `docs/qa/commercial-2026-11-16/comparaison-agences.html` ; aucune moyenne non établie n'est affichée. Captures `hero-desktop-public.jpg`, `hero-mobile-public.jpg` et relevé `public-proof.json` dans ce dossier. Sauvegarde, santé et catalogue inchangé vérifiés. Serveurs 4173/4185 arrêtés, émulations retirées, onglets fermés et Tailscale remis à l'arrêt.

## Favicon transparent — 16 novembre 2026

Final result: passed. Export alpha, PNG/ICO sans fond blanc, références de cache et head public vérifiés. Révision e113bf1 publiée, 290 tests passants, huit ressources HTTPS identiques au build. Localhost fermé. Rapport : `docs/qa/favicon-transparent-2026-11-16/design-qa.md`.

# SEO classique et IA publiés — 16 novembre 2026

Révision `a4fead9`, release `20261116T205204Z-a4fead9624ed`. Contrôle IAB HTTPS des neuf pages indexables : toutes répondent 200 avec un H1 et le vrai contenu dans le HTML initial. L'accueil passe de 1 929 à 45 418 caractères de HTML. Styles de route inclus et accueil lisible sans JavaScript, sur ordinateur et à 390 px ; document mobile de 375 px, sans débordement. Métadonnées et JSON-LD cohérents après navigation, retirés pour les pages légales provisoires. Liens de pied de page vers les pages dédiées vérifiés.

En local : FAQ dépliable, Business + langue à 1 590 €, sélection conservée après rechargement et formulaire ouvert sans envoi. Le formulaire public publié est activé après hydratation ; sa version sans JavaScript ne peut pas envoyer les coordonnées par GET. Aucune erreur console observée dans les parcours HTTPS. TypeScript, builds client/SSR/Sites et 290 tests passent ; les tests couvrent aussi les CSS sans JavaScript, l'isolation des tarifs concurrents et le cache anonyme.

PageSpeed mobile après publication : performances 96, accessibilité automatique 100, bonnes pratiques 100, SEO 100, LCP 0,9 s, TBT 0 ms et CLS 0. Pas de données terrain CrUX ni de validation de classement ou de citations IA. Les captures et relevés sont dans `docs/qa/seo-ai-2026-11-16/`, notamment `pagespeed-mobile-after.jpg` et `home-public-no-javascript-mobile.jpg`. Rapport complet : `docs/SEO_IA_2026-11-16.md`. Sauvegarde et santé validées ; catalogue inchangé. Émulations retirées, onglets fermés et localhost arrêté. Tailscale temporairement réactivé pour livrer puis remis à l'arrêt.

## Logo Pixelito SVG — 16 novembre 2026

Final result: passed. Logo SVG publié sur gilmathis.com, révision ca17828. Référence sélectionnée, proportions, typographie en tracés, gradient, bureau 1280 px, mobile 320 px, menu et retour à l’accueil contrôlés en local et en HTTPS. Les 284 tests passent ; seize contrôles HTTPS conformes au build. Localhost fermé. Rapport et captures : `docs/qa/brand-2026-11-16/`.

# Retour au logo orange simple — 12 novembre 2026

Révision publique `e2f568a`. Essai de compagnon annulé : x et logo d'origine, personnage orange animé sur place. Composant de promenade et feuille de styles supprimés avec les imports et effets associés. Aucun reste de `PixelitoCompanion`, des points de i personnalisés ou des changements de couleur dans les sources et le build. Sources applicatives identiques à `31a3a88`, client identique par empreinte à `340e503` ; retour en haut conservé.

Build et 284 tests passants. Vérification locale bureau/mobile et mouvement réduit ; vérification HTTPS bureau et 320 px, aucun débordement et zéro erreur console observée. Sauvegarde privée, santé et catalogue vérifiés. Viewport réinitialisé, onglets temporaires fermés et localhost arrêté. Tailscale était déjà actif et conserve cet état.

# Pixelito animé — 12 novembre 2026

Révision publique `bb5dd07`. Le logo orange choisi est affiché dans la barre publique ; son image source n'est pas modifiée. Le personnage monte et descend légèrement et sa traînée varie d'opacité sans déplacer le nom. Une version vectorielle légère est animée dans les chargements des routes et du formulaire. La préférence de mouvement réduit arrête les animations. Rendu public contrôlé sur ordinateur et à 320 px ; aucun débordement de la barre locale aux largeurs 320, 375, 380, 381, 390, 420, 421 et 500 px. Chargement ralenti du formulaire vérifié localement, puis formulaire affiché sans envoi. Build et 284 tests passent ; sauvegarde privée, catalogue et santé contrôlés. Localhost arrêté, Tailscale remis à son état initial.

# Pixelito et essai de logo — 12 novembre 2026

Le nom pixelito remplace l'ancienne marque dans les éléments publics, l'espace client et les métadonnées. Le logo sélectionné est affiché dans la barre de navigation publique pour essai ; le PNG source est conservé à l'identique, avec cadrage CSS. Lien d'accueil accessible conservé, rendu et menu vérifiés localement et rendu vérifié en HTTPS sur ordinateur et à 320 px. Le pied et le menu mobile interne conservent le mot-symbole texte.

Révision applicative `4a4c026`, build et 284 tests passants. Domaine actuel `gilmathis.com` inchangé ; aucun raccordement de `pixelito.dev`. Sauvegarde privée et catalogue contrôlés lors de la publication. Localhost arrêté et Tailscale remis dans son état initial.

# Taille de Changer et dépliage du panneau — 11 novembre 2026

Révision publique `1c5d757`, client `index-72Jt91dI.js`. Le changement de taille était mesurable : la copie décorative `span` héritait d’une hauteur de ligne de 18,6 px et mesurait 88,875 × 32,594 px ; le vrai `button` conservait `line-height:normal` et mesurait 88,875 × 29,5 px. Ils partagent désormais une hauteur de 32 px et une hauteur de ligne de 18 px, sans rétrécissement flex ni retour à la ligne. Dix échantillons locaux de l’arrivée sur Business montrent la copie visible et le bouton invisible aux mêmes dimensions ; la couche native de titre conserve `object-fit:none` et 32 px de haut une fois créée. Au repos, le vrai bouton reprend exactement la même boîte. Mesure identique en HTTPS pendant et après l’arrivée, à 1280 px puis 320 px, et lors du choix de Premium depuis le menu.

Le menu avait uniquement le `popover-in` générique en ouverture ; il était démonté immédiatement en fermeture. Son propre panneau utilise désormais un dévoilement vertical, une légère translation et un fondu en 240 ms à l’ouverture et 200 ms à la fermeture. Le texte n’est pas mis à l’échelle. En HTTPS, l’opacité de sortie passe notamment par 0,999 / 0,987 / 0,944 / 0,859 / 0,714 / 0,462 / 0,018 avant démontage ; la largeur reste 210 px et la hauteur 132 px, sans verrouillage du body. Les échantillons d’ouverture passent de 0,146 à 0,999 avec la découpe et la translation attendues. En local à 1280 × 320, Radix place le menu au-dessus et le dévoilement part bien de son bord inférieur. Avec mouvement réduit, `animation-name:none` et démontage immédiat à la fermeture.

Les nouveaux essais ont trouvé un conflit sur les clics rapides : le menu sortant encore monté pouvait traiter un clic sur le déclencheur comme une interaction extérieure et annuler la réouverture. Une référence au vrai bouton permet de laisser son propre basculement gérer ces interactions, sans ajout d’écouteur global ni temporisation de navigation. Trois clics rapides ouvrent, ferment puis rouvrent effectivement le menu, en local et sur mobile HTTPS. Le choix de Vitrine et de Premium, Escape et le clic à l’extérieur fonctionnent. Une tentative d’automatisation focalisant le conteneur de menu alors que son premier item avait le focus a échoué ; les tests clavier suivants utilisent la vraie touche Escape de l’onglet et vérifient la sortie, sans modifier l’état de l’application par script.

Relevés `../outputs/audit-ergonomie-2026-11-10/57-changer-animation-local.json` et `58-changer-animation-public.json`, capture `59-changer-menu-anime-public.jpg`. Pas de débordement horizontal sur mobile, pas d’erreur console en HTTPS. Le parcours public finit sur Vitrine de base, sans fonctionnalité ajoutée ni formulaire soumis. TypeScript, build et 284 tests passent. Pas de test miroir de CSS ajouté ; les dimensions et états natifs sont vérifiés dans l’IAB. Revue React : un ref stable, événements du composant Radix, clavier et sémantique conservés, pas de délai au clic. Mouvement réduit retiré, viewport restauré, onglet fermé. Localhost arrêté, ports 4173/4174 libres. Tailscale temporairement repris pour publier puis remis à son état arrêté initial. Contrôles natifs réalisés dans le navigateur intégré Chromium.

# Fonctionnalités et menu Changer stable — 11 novembre 2026

Révision publique `b874327`, client `index-CPErLZzs.js`. « Fonctionnalité(s) » remplace le vocabulaire d’options dans la copie courante du configurateur, son résumé et ses retours, le formulaire, la FAQ, les métadonnées, l’espace client et les erreurs API. Les anciens « en option » sont reformulés naturellement. La catégorie dédiée devient « Services en ligne », partagée avec la page de fonctionnalités. Les identifiants techniques, URL, contrats API et dossiers historiques restent conservés. Audit des littéraux/JSX et templates avec Babel, puis recherche ciblée : aucun ancien mot d’option dans la copie visible courante. Les résultats restants sont les noms techniques des champs, sélecteurs et routes.

Défaut reproduit dans la version publique précédente : ouvrir Changer ajoutait `data-scroll-locked=1`, `overflow:hidden` et `margin-right:15px` au body. Le header passait de 1265 à 1250 px ; la colonne des choix passait de x=684,664 à 676,969 px. Le menu de la carte était modal, contrairement à celui du header. Avec `modal={false}`, les trois états fermé/ouvert/fermé gardent exactement la carte à x=40, y=180, largeur 568,766 px, les choix à x=684,664, y=180, largeur 540,328 px et le header à 1265 px. Même constat en local et en HTTPS. À 320 px, carte x=20 et largeur 265 px identiques. Aucun verrouillage/marge de body ni déplacement de scroll. Mesures locales `../outputs/audit-ergonomie-2026-11-10/54-changer-mesures-local.json` et publiques `56-fonctionnalites-public.json`.

Le fond et la bordure du bouton changent en 180 ms ; son chevron tourne en 220 ms, sans changer les dimensions du bouton. Le chevron est retourné menu ouvert et revient progressivement à la fermeture. Escape ferme le menu ; le choix Business fonctionne et ouvre son forfait de base à 1490 €. Avec mouvement réduit émulé, les transitions sont ramenées à 0,01 ms par la règle globale, sans décalage. Émulation ensuite retirée.

Singulier « 1 fonctionnalité sélectionnée », pluriel « 2 fonctionnalités sélectionnées », réinitialisation et retour depuis le formulaire vérifiés. En HTTPS, Langue et Rendez-vous affichent Environ 1125 € avec le même calcul de milieu de fourchette. Aucun ancien mot d’option trouvé dans le texte visible du configurateur ou dans le contenu de la FAQ et de la page `/options`. Son titre et sa description SEO utilisent les fonctionnalités, sa catégorie les Services en ligne. Pas de débordement horizontal à 320 px, y compris dans le formulaire. La sélection publique est réinitialisée après le contrôle ; aucun formulaire soumis, aucune coordonnée saisie. Capture `55-fonctionnalites-changer-public.jpg`.

TypeScript, build et 284 tests passent ; seul l’attendu d’un message d’erreur existant est aligné sur sa nouvelle copie. Pas de nouveau test miroir de CSS. Revue React : hooks, chargement et état métier inchangés ; sémantique Radix et noms accessibles conservés ; animations CSS uniquement, sans nouvel écouteur ou boucle JS. Pas d’erreur console observée en HTTPS. Viewport restauré, onglets fermés, localhost arrêté, ports 4173/4174 libres. Premier transfert SSH bloqué par Tailscale arrêté ; connexion temporairement reprise avec les paramètres existants, publication puis état arrêté initial restauré. La comparaison de navigateur est faite dans l’IAB, aucun Chrome utilisé.

# Aperçus HD et boutons Configurer — 11 novembre 2026

Révision publique `8db44f9`, client `index-mj1vTA7w.js`. Les trois libellés visuels sous les offres sont « Configurer » ; leurs noms accessibles conservent le forfait et son prix. Contrôle HTTPS à 1 280 × 900 puis 320 × 740, sans débordement horizontal. Capture finale standard `../outputs/audit-ergonomie-2026-11-10/52-configurer-hd-public.jpg`.

Le petit export 768 × 512 était encore utilisé dans les aperçus même sur écran Retina. Le master original sans perte 1536 × 1024 est maintenant utilisé à partir de 1,5 dppx, au-dessus de 495 px de largeur de carte et au survol/focus/capture. L’export léger reste en secours. En local à DPR 1 et sans interaction ni transition, les trois aperçus utilisent bien le petit fichier. Le focus choisit le master. À DPR 2 émulé en local puis en HTTPS à 1 600 px, les trois aperçus choisissent le master, les noms accessibles restent distincts et Business ouvre une paire native avec le même miroir horizontal. Les prolongements haute densité utilisent aussi leurs sources HD. Relevés publics `53-qualite-hd-public.json`.

L’amélioration porte sur le choix de la source dans les aperçus et au début du raccord ; la grande carte utilisait déjà le master. Sa résolution native reste limitée à 1536 × 1024, donc un très grand agrandissement conserve cette limite. Un essai imagegen demandant 3072 × 2048 a de nouveau livré 1536 × 1024 avec un grain filiforme et une composition moins fidèle. Il est écarté et archivé avec son prompt dans `docs/asset-sources/textures/detail-trial-20261111/`. Aucun original public n’est modifié, aucun suréchantillonnage présenté comme de nouveaux détails.

TypeScript, build et 284 tests passent. Aucun nouveau test source-miroir pour les libellés/CSS. Revue React : hooks inchangés, nom accessible préservé, aucune attente au clic ni boucle JS ajoutée. Aucun formulaire soumis, pas d’erreur console observée pendant le contrôle public. Émulation DPR retirée, viewport restauré, onglet fermé. Localhost arrêté et ports 4173/4174 libres.

# Continuité des images et retour natif — 11 novembre 2026

Révision publique `dd28af2`, client `index-mPm5tT9H.js`. Le défaut Business associait des cadrages différents à un `scale()` invalide sur la grande carte : la valeur Y manquait, ce qui supprimait aussi son miroir horizontal. Les surfaces partagent désormais un plan d’image proportionnel à leur largeur, avec les mêmes miroirs, couleurs et voile. Les exports et originaux sont conservés ; l’aperçu léger reste sous le master HD pendant son chargement. La géométrie du cadre reste native sur 760 ms ; les bitmaps décoratifs grandissent uniformément avec leur largeur, les textes restent capturés séparément. Cette livraison remplace l’image à échelle fixe pendant le raccord décrite dans les notes précédentes.

Sur Business publié à 1 280 × 900, la petite surface mesure 365 px de large, la grande 568,77 px. Les coordonnées du master divisées par cette largeur correspondent : x −0,31899, y −0,25775, largeur 1,55, hauteur 1,03333 ; écart maximal inférieur à 0,00001. Le vert reste en haut à droite. Captures `../outputs/audit-ergonomie-2026-11-10/45-business-petite-carte-public.jpg` et `46-business-grande-carte-public.jpg`, relevés `47-continuite-public.json`. Premium est également contrôlé à 1 600 × 1 000 en HTTPS, avec le même double miroir et un écart de coordonnées inférieur à 0,00004. Le bouton Vitrine du comparatif mobile de 105 × 44 px et sa grande carte gardent le même cadrage proportionnel (écart inférieur à 0,00005), sans débordement horizontal. Capture `48-vitrine-mobile-public.jpg`, relevés `49-autres-cadrages-public.json`.

En local, contrôles des trois forfaits à 1 280 px, Business à 320 px et union des deux rasters à 1 100 × 700 lorsque leurs proportions s’inversent. L’ajout de cinq options Premium porte la carte de 466,67 à 658,61 px sans déplacer ni redimensionner son master. Le prolongement reste continu ; son masque est porté par un conteneur non retourné. Les surfaces Évolution/Refonte gardent leur absence de prolongement supplémentaire. Le prix et le catalogue sont inchangés. Le mouvement réduit est contrôlé, puis son émulation est retirée.

La vérification a trouvé un second défaut réel : React Router conserve l’ordre du trajet initial lors de certains retours POP. Le hook confondait alors l’arrivée avec le départ et réinitialisait la géométrie partagée. L’ordre est normalisé avec la destination déjà acceptée dans `router.state`. Sept relevés locaux et quatre publics du retour Business montrent `direction=close`, `phase=incoming`, `shared=true`, les deux surfaces opaques et le grand bitmap au-dessus. Le recentrage sur les offres est conservé (top 96,24 px pour un header finissant à 96 px). Les huit nouveaux tests utilisent notamment le vrai routeur pour PUSH/Back/Forward, sur trois forfaits depuis les deux listings.

TypeScript, build et 284 tests passent. Pas de nouvelle erreur console pendant le parcours HTTPS (une erreur HMR locale transitoire antérieure reste dans l’historique du navigateur). La FAQ simplifiée est relue en production. Aucun formulaire soumis ni message envoyé ; les choix locaux de vérification Premium sont réinitialisés. Les tests visuels natifs concernent le navigateur intégré Chromium, sans validation Safari distincte. Viewport restauré, onglet fermé, localhost arrêté, ports 4173/4174 libres. Revue React : hooks stables, surfaces décoratives séparées de la copie, préchargement non bloquant, aucun nouvel écouteur global ni boucle d’animation JS.

# Mention de reprise simplifiée — 11 novembre 2026

Révision publique `830b1ef`, client `index-zdnoD-Km.js`. La réponse « Qui prépare les textes et les photos ? » affiche « Une option de reprise de votre ancien site est également disponible. » sans les cinq pages/quinze médias ni la distinction de rédaction. Réponse ouverte et vérifiée à 1 280 × 900 et à 320 × 740 sans débordement horizontal. Capture `../outputs/audit-ergonomie-2026-11-10/34-faq-reprise-simplifiee-public.jpg`.

TypeScript, build et 276 tests passent. Aucun formulaire soumis ni configuration modifiée. Viewport restauré, onglet fermé, localhost arrêté et ports 4173/4174 libres après cette vérification. Les limites métier du catalogue sont conservées ; cette livraison modifie uniquement la copie de FAQ.

# Bouton du comparatif et FAQ détaillée — 11 novembre 2026

Révision publique `9eb5048`, client `index-DzewHxyV.js`. Sur `/forfaits` à 1 280 × 700, clic sur Configurer Business : entrée `comparison`, surface native appariée, départ du bouton mesuré à 235,49 × 44 px. Douze relevés pendant l’agrandissement montrent notamment 237,81 × 46,95, 392,56 × 243,20 puis 522,29 × 407,73 px, avec matrice sans mise à l’échelle. Le cadre évolue et révèle les bitmaps à leur taille propre. Captures natives `../outputs/audit-ergonomie-2026-11-10/32-expansion-bouton-public-0.jpg` à `32-expansion-bouton-public-11.jpg` et relevés `32-expansion-bouton-public.json`.

En local, les trois forfaits, le clavier et le comparatif de l’accueil ont été contrôlés. Sur l’accueil, le bouton Premium de 234,52 × 44 px est bien la source, sans capture en doublon avec la carte Premium située plus haut. Un clic sur la carte Vitrine conserve une origine de 365 × 196 px ; ce comportement est également confirmé en HTTPS. Sur mobile, le bouton Vitrine de 105 × 44 px reste la source de l’agrandissement. Avec le mouvement réduit émulé localement, aucune transition de forfait n’est déclarée et la durée du groupe est de 0 s. Émulation réinitialisée.

La première FAQ est ouverte et lue en HTTPS à 1 280 px puis 320 px. Les trois puces décrivent les services respectifs à 19/39/69 €/mois ; aucun débordement horizontal. Capture `33-faq-formules-detaillees-public.jpg` dans le même dossier. Aucune erreur de console observée. Aucun formulaire soumis ni option ajoutée ; brouillon public Vitrine de base à 890 €. Viewport restauré et onglet fermé. Localhost arrêté, ports 4173/4174 libres. TypeScript, build et 276 tests passent.

Revue React : petit composant de bouton extrait pour conserver l’ordre des hooks, un seul élément décoratif apparié au clic, libellé accessible et lien conservés, préchargement sur survol/focus sans attendre au clic, aucun nouvel écouteur global en doublon ni boucle d’animation JS. Les raccourcis de colonne et le calcul des prix restent inchangés.

# Rubrique retirée, CMS conservé — 11 novembre 2026

Révision publique `5601f8b`, client `index-DunDBleH.js`. À 1 280 × 700 en HTTPS, le comparatif ouvert contient 15 lignes, sans la rubrique réalisations/tarifs/avis ni sa description. La ligne CMS reste comprise dans Business et Premium / 3D. Capture `../outputs/audit-ergonomie-2026-11-10/30-comparatif-cms-sans-rubriques-public.jpg`.

Le configurateur Business présente jusqu’à six pages et le CMS sans promettre les rubriques retirées ; son prix de base reste à 1 490 €. Premium / 3D reste à 2 490 €. À 320 × 740, le comparatif contient les mêmes 15 lignes, conserve le CMS et ne déborde pas horizontalement. Aucune erreur de console observée. Aucun formulaire soumis ni option ajoutée. Brouillon public remis sur Vitrine de base à 890 €, viewport restauré et onglet fermé. Serveur local arrêté et ports 4173/4174 libres.

TypeScript, build et 276 tests passent. Les régressions couvrent l’absence de galerie dans les nouvelles inclusions et devis, le retrait dans les brouillons publics sans perte des autres choix, ainsi que la lecture privée des anciennes configurations avec leur inclusion gratuite. Les nouveaux envois publics refusent cette ancienne option ; aucun instantané privé n’est réécrit.

# Lignes du comparatif uniformisées — 11 novembre 2026

Révision publique `c6e1a70`, client `index-C3a_SDUY.js`. À 1 280 × 700, toutes les cellules du corps du tableau ont le même fond `rgb(255, 255, 255)` et une bordure supérieure de 1 px. Une ligne réellement survolée conserve ce fond blanc. Un aller-retour de défilement garde l’en-tête à 96 px et le cadre sans clip. Capture publique `../outputs/audit-ergonomie-2026-11-10/29-tableau-fond-uniforme-public.jpg`.

À 320 × 740, mêmes fonds blancs et séparateurs de 1 px, scrollport interne conservé et défilement de 740 px atteint sans débordement horizontal de la page. Aucune erreur de console observée. Aucun formulaire soumis ni sélection modifiée. Viewport restauré et onglet fermé. TypeScript, build et 273 tests passent. Serveur local arrêté, ports 4173 et 4174 libres.

# Tableau et retour aux offres vérifiés en ligne — 11 novembre 2026

La correction précédemment locale est maintenant publiée dans `6195cb1`, client `index-11r4uc2l.js`. Sur l’accueil en HTTPS à 1 280 × 700, sortie complète du comparatif puis remontée lente de 2 476 à 1 846 px par pas de 70 px : l’en-tête reste à 96 px, bordure supérieure 1 px et arrondis 14 px conservés. Le cadre et le `thead` n’ont aucun clip. Les détails ouverts, une nouvelle sortie complète et une remontée rapide retrouvent également l’en-tête à 96 px. Preuve native `../outputs/audit-ergonomie-2026-11-10/26-tableau-remontee-public.jpg` et relevés JSON voisins.

Les retours publics depuis le comparatif, une carte et le menu en bas de page ont été contrôlés après chargement effectif du forfait. Retour du navigateur et « Tous les forfaits » affichent les offres sous la navigation au lieu de conserver l’ancienne position. À 1 280 px, le titre des offres apparaît vers 126–129 px, sous le header de 96 px. À 390 px, le retour depuis Premium présente ce titre à 106 px sous le header de 88 px. Capture `27-retour-forfaits-public.jpg` dans le même dossier.

À 320 × 740 en HTTPS, le scrollport du tableau atteint 855,5 px de défilement interne et garde son en-tête à 1 px du bord du cadre. Le raccourci Premium affiche sa colonne entière, sans débordement horizontal de la page. Capture `28-comparatif-mobile-public.jpg`. Aucune erreur de console observée. Le brouillon public est revenu à Vitrine de base à 890 €, sans sélection ajoutée ni formulaire soumis. Viewport restauré, onglet fermé, serveur local arrêté et ports 4173/4174 libres.

TypeScript, build et 273 tests passent, dont trois régressions de navigation. Les cas sans animation et après changement de forfait sont couverts par ces tests ; aucune émulation de mouvement réduit dans le contrôle public de ce lot. Les rapports historiques ci-dessous sur la correction non publiée sont remplacés par cette livraison.

# Carte aérée et reprise locale du tableau — 11 novembre 2026

La révision publique `ae40baf` sert `index-DRDi_nsE.js`. Avec les onze options de référence, la carte Vitrine mesure exactement 791,875 px de haut à 1 280 × 700 et à 1 280 × 1 100 : titre 44 px, padding 24,035 px, options 13 px avec 10 px entre les lignes. Les inclusions restent présentes. La hauteur n’active aucun mode compact ; la carte plus haute qu’une fenêtre basse reste accessible par le défilement normal. Le total reste « Environ 3 115 € » et « + 19 € / mois ». Capture publique : `../outputs/audit-ergonomie-2026-11-10/25-carte-aeree-public.jpg`.

À 1 100 px, disposition empilée contrôlée localement, avec une hauteur stabilisée identique de 713,805 px pour des fenêtres de 700 et 1 100 px de haut. Les premières mesures pendant le reflow animé sont transitoires et ne servent pas de référence. À 320 × 740 en HTTPS : carte dans le flux, inclusions présentes, aucun débordement horizontal, barre de prix fixée au bas du viewport. Aucune erreur de console observée. Le brouillon public initialement vide a été réinitialisé ; aucun formulaire soumis. Viewport restauré, onglet fermé et serveur local arrêté. TypeScript, build et 270 tests passent sur le lot publié.

Le correctif de tableau est exclu de cette publication. Il reste dans `.data/held-comparison-scroll-up.patch` et dans les deux fichiers locaux du comparatif. Il retire toute découpe du cadre et du `thead` sticky. Sur navigateur compatible, le rognage de la ligne interne du header suit la timeline native du tableau ; aucun rognage JS de cette ligne ne peut rester en retard à la remontée. Bordure supérieure 1 px et arrondis 14 px conservés sur les cellules. Mobile : scrollport natif sans découpe animée du cadre.

Contrôle local du tableau à 1 280 × 700 sur l’accueil : sortie complète, remontée lente par pas de 70 px jusqu’à son entrée, puis retour rapide avec détails ouverts. L’en-tête retrouve 96 px et sa bordure sans découpe supérieure dans les états ancrés observés. La bordure reste portée par les mêmes cellules au retour à la position normale. Aucune ligne résiduelle visible à la sortie complète dans les captures. Mobile 320 × 740 : scrollTop interne 740 px avec en-tête conservé. Preuves locales `23-tableau-remontee-local.json` et `24-tableau-retour-details-local.jpg` dans le même dossier. Typecheck, build et 270 tests passent également sur la correction locale. Ces constats ne constituent pas une validation publique de ce correctif.

# Carte responsive vérifiée en HTTPS le 10 novembre 2026

Révision publiée `8c06298`, client `index-CVKs8o1o.js`. Les onze options de la capture, avec Hébergement, affichent « Environ 3 115 € » et « + 19 € / mois ». À 1 200 × 700 dans le navigateur intégré, la carte fait 557,40 px de haut et reste entièrement visible entre 17,66 et 575,06 px en bas du configurateur. Hauteur interne identique à sa hauteur visible : aucune barre de défilement interne. Preuve : `../outputs/audit-ergonomie-2026-11-10/21-carte-fenetre-reduite.jpg`.

En fenêtre basse, le résumé conserve les intitulés et prix ; ses descriptions de périmètre se consultent dans les choix à droite. Sous 760 px de hauteur sur ordinateur, les inclusions secondaires sont également retirées du résumé compact. À 1 100 × 700, la carte est dans le flux au-dessus des options, sans débordement horizontal. À 320 × 740, même disposition, inclusions visibles et barre de prix fixée au bord inférieur de la fenêtre. Le brouillon public, initialement vide, a été remis à zéro après vérification. Aucun formulaire soumis. Viewport restauré, onglet de contrôle fermé et serveur local arrêté. TypeScript, build et 270 tests passent.

La remontée du comparatif reste un défaut signalé par Mathis malgré les contrôles historiques ci-dessous. Une nouvelle correction locale retire le masquage animé autour de l’en-tête, mais Mathis a expressément demandé de ne pas la publier. Le patch `.data/held-comparison-scroll-up.patch` et les modifications locales correspondantes sont exclus de la release `8c06298` ; aucune validation publique de cette correction n’est revendiquée.

# Remontée du comparatif et derniers retours vérifiés le 10 novembre 2026

Sur la version finale en HTTPS, le comparatif utilise les timelines natives et garde son en-tête à 96 px en remontant de 480 à 240 px de défilement. En local, les allers-retours à 240, 208 puis 240 px donnent le même masquage dans les deux sens. Les détails, la réduction du mouvement et le défilement interne mobile ont été contrôlés.

Dans le configurateur public à 1 280 px, les six choix de la capture affichent 1 820 € et 39 €/mois. La carte se termine à 674,875 px et le pied de page commence à 698,875 px. Le menu est sorti de l’écran. La page garde sa hauteur et les rubriques utilisent 372 ms à l’ouverture comme à la fermeture. Le brouillon de test, initialement vide, a été remis à zéro.

Un choix Business depuis le menu en bas de l’accueil puis Retour restaure le titre des offres sous le menu. Le retour mobile et la réduction du mouvement ont également été contrôlés en local. À 320 px en HTTPS, la première inclusion Premium tient sur une ligne et le lien de méthode affiche « Les étapes du projet ». Les 270 tests passent.

# Jonctions du cadre vérifiées le 10 novembre 2026

Le défilement réel dans le navigateur intégré a été contrôlé à l’entrée du comparatif, au milieu, près de la dernière ligne et lors de la remontée. À 1 280 px en HTTPS, les coins supérieurs suivent les cellules de l’en-tête à 96 px pendant la lecture, puis leur mouvement à la sortie du tableau. Les colonnes de l’en-tête et du corps sont alignées. La bordure basse reste visible à la dernière ligne. Les détails ouverts suivent les mêmes limites.

Le viewport du navigateur a été réglé avec sa capacité dédiée. À 800 px en local et à 320 px en HTTPS, les contrôles du tableau et ses bordures sont accessibles. Sur mobile, le défilement interne atteint les dernières lignes avec l’en-tête visible et la colonne Premium entièrement accessible. Les 270 tests passent.

# Bordure supérieure et arrondis vérifiés le 10 novembre 2026

À 1 280 px en HTTPS, l’en-tête reste à 96 px pendant le défilement de 490 à 644 px. Sa bordure supérieure et ses arrondis de 14 px suivent la même position. Les coins masquent le tableau et révèlent le fond de la page. Les détails ouverts et le retour en haut du tableau ont également été contrôlés en local.

À 320 px en HTTPS, le cadre garde ses arrondis pendant le défilement du tableau. La colonne Premium reste accessible et l’en-tête demeure ancré dans sa zone. Les 270 tests passent.

# En-tête complet du tableau vérifié le 10 novembre 2026

Sur la page Forfaits en HTTPS à 1 280 px, l’en-tête garde sa position à 96 px pendant le défilement de 480 à 656 px. Les lignes sont rognées à son bord inférieur, fixé à 235 px. Le contrôle des zones de l’en-tête et du menu ne détecte aucune cellule du corps du tableau à ces endroits. Les détails ouverts suivent la même limite.

À 320 px, le défilement interne jusqu’aux dernières lignes garde l’en-tête et la colonne Fonctions visibles. Le raccourci Premium affiche toute sa colonne. Le contrôle local de l’accueil confirme aussi le suivi et le clic Configurer. Les 270 tests passent.

# Masquage du comparatif vérifié le 10 novembre 2026

À 1 280 px sur l’accueil public, les lignes et bordures disparaissent au bord inférieur de la navigation. L’en-tête et les trois boutons restent visibles. À 320 px sur la page Forfaits, l’en-tête et la colonne Fonctions restent ancrés dans la zone du tableau, le raccourci Premium aligne la colonne et les lignes disparaissent sous le menu lors du défilement de la page.

En local, le masquage a aussi été vérifié avec la réduction du mouvement et en forçant le repli prévu pour les navigateurs sans animation liée au défilement. Le clic sur Configurer ouvre le bon forfait. Les 270 tests passent.

# Navigation, rubriques et estimation vérifiées le 10 novembre 2026

Dans le navigateur intégré en HTTPS à 1 280 et 320 px, la navigation reste au sommet de la fenêtre jusqu’au pied de page. Le conteneur du menu est transparent et le tiroir mobile s’ouvre en bas de page. L’en-tête du comparatif s’ancre sous le menu à 1 280 px et dans sa zone de défilement à 320 px. Les détails restent sous le tableau. Aucune alerte ou erreur de console relevée pendant ces contrôles.

Les deux sens de l’animation présentent des hauteurs et opacités intermédiaires sur 620 ms. La rubrique fermée revient à une hauteur nulle. Les onze choix Vitrine reproduits en local affichent « Environ 3 115 € » et « + 69 € / mois » dans le résumé et le rappel de prix. Les 270 tests passent.

# Navigation et comparatif vérifiés le 10 novembre 2026

À 320 et 1 280 px, le menu défile avec la page. Les menus Forfaits affichent Vitrine, Business et Premium / 3D. Le bouton des détails se trouve sous le tableau sur toute sa largeur et ouvre puis referme les descriptions. Les en-têtes du tableau s’ancrent pendant sa lecture. La console ne remonte aucune erreur pendant les contrôles en HTTPS.

# Ergonomie et navigation fixe vérifiées en ligne le 10 novembre 2026

Le configurateur Vitrine affiche « Environ 2 540 € » et « + 39 € / mois » pour les onze options de la capture. Sur écran de bureau bas, le rappel du prix apparaît quand le total principal sort de l’écran. En revenant vers le bas de la carte, le montant principal redevient visible. À 320 px, la barre reste fixe et une option mensuelle seule donne « Environ 890 € » avec le montant mensuel séparé.

Le panneau animé se ferme progressivement et devient inerte. À 320 px, le titre d’une rubrique longue revient sous le menu quand le panneau précédent le pousse hors de la fenêtre. Le lien invalide avec `?nouveau=1` préserve les onze options en local.

À 1 280 px, le menu est fixé à 0 px et les en-têtes du comparatif à 96 px pendant le défilement. À 320 px, le menu ouvre son tiroir en bas de page et le raccourci Premium affiche toute la colonne. La galerie affiche neuf références sans le paragraphe retiré. Aucune erreur de console dans le parcours public vérifié.

# Retours UX vérifiés en ligne le 10 novembre 2026

La page publique sert le client de la révision `8ff63f3`. En HTTPS, l’accueil est aligné à gauche, le groupe de navigation est centré sur ordinateur et la FAQ est accessible aussi depuis le menu mobile. L’ancre « Comment ça se passe » mène aux trois étapes. Les deux réponses FAQ affichent leurs listes.

Les en-têtes du comparatif restent visibles à 1 280 px. À 320 px, la colonne Fonctions reste ancrée pendant le défilement vertical et horizontal. Les boutons des trois forfaits restent entièrement visibles en tabulant dans les deux sens. Vitrine affiche « Environ 1 130 € » pour rendez-vous et blog dans la carte et la barre mobile. Une seule rubrique est ouverte. Les choix restent visibles en allant au formulaire puis en revenant aux options. La remise à zéro rétablit le prix de départ.

Le dégradé Premium a été inspecté au survol de la carte et du bouton, au focus, après navigation et au chargement direct. Aucune bande observée dans le navigateur intégré à 320 ou 1 280 px, ni à 1 440 px avec densité 2 dans le configurateur. Le navigateur qui a produit la capture d’origine n’a pas été identifié. Aucune erreur de console dans les scénarios vérifiés. Les demandes de test se sont arrêtées à l’ouverture du formulaire.

# Retours UX vérifiés localement le 10 novembre 2026

À 1 280 px, l’en-tête du comparatif reste en haut de la fenêtre pendant le défilement de la page. À 320 px, les en-têtes et la colonne Fonctions restent visibles pendant le défilement du tableau dans les deux axes. La colonne Premium / 3D est entièrement accessible et la page ne déborde pas en largeur.

Vitrine avec rendez-vous et blog affiche « Environ 1 130 € » dans la carte et la barre mobile. L’ouverture au clavier d’une rubrique ferme la précédente et les choix sont conservés. « Continuer » mène au formulaire sur mobile. Les listes FAQ, l’alignement de l’accueil et l’ordre des trois étapes ont été vérifiés.

Le dégradé Premium / 3D couvre la carte et le bouton au focus clavier sur l’accueil et la grande carte du configurateur à 320 et 1 280 px dans le navigateur intégré. La bande de la capture d’origine n’était pas reproductible dans cette session. Aucune erreur ni alerte de console dans le contrôle effectué sur un nouvel onglet.

# FAQ simplifiée le 9 novembre 2026

Les huit réponses retouchées s’ouvrent et affichent le texte attendu à 320 et 1 280 px sur la FAQ publique. Aucun débordement horizontal ni erreur de console relevé pendant le contrôle.

# Réponse sur les frais après création publiée le 9 novembre 2026

La réponse mise à jour s’ouvre dans la FAQ à 1 280 px et sur l’accueil à 320 px. Texte, prix mensuels et absence de débordement vérifiés en HTTPS. La console ne signale aucune erreur pendant le contrôle.

# Textes de suivi et lien Addiction Agency publiés le 9 novembre 2026

À 1 280 px, les options mensuelles affichent les descriptions courtes et les trois tarifs. À 320 px, le configurateur sélectionne Maintenance à 39 €/mois et la FAQ décrit les trois niveaux de suivi. Les liens de la carte Addiction Agency pointent vers l’accueil de l’agence dans un nouvel onglet aux deux largeurs. Aucun débordement horizontal ni erreur de console relevé pendant ces contrôles. Le viewport a été restauré.

# Offres et étapes de l’accueil publiées le 8 novembre 2026

À 320 et 1 280 px en HTTPS, l’accueil affiche « Composez votre site », « Parlez-nous de votre projet » et « Validons les détails » sans débordement de page. Vitrine n’affiche ni CMS ni espace membres, Business affiche « CMS pour gérer vos textes et images » et propose l’espace membres, et Premium / 3D affiche 2 490 €. Comparatif et FAQ cohérents, console sans erreur. Le viewport a été restauré.

# Adresse e-mail professionnelle publiée le 8 novembre 2026

Le comparatif en HTTPS affiche l’adresse pro incluse dans Business et Premium / 3D à 320 et 1 280 px. Vitrine reste à 890 € sans cette option dans « Mise en ligne et suivi ». La FAQ distingue la mise en place comprise et l’abonnement de messagerie séparé. Aucun débordement de la page Vitrine ni erreur de console observés. Le viewport a été restauré.

# Prise de contact sur la carte publiée le 8 novembre 2026

Le paragraphe tient sur trois lignes à 320 px sur les trois forfaits et sur deux à 1 280 px sur Premium. Il se répartit sans saut forcé. Aucun débordement ni avertissement de console observé pendant le contrôle public.

# Paragraphe de prix publié le 8 novembre 2026

Les trois cartes rendent la note en un paragraphe de trois lignes à 320 px. Premium l’affiche sur deux lignes à 1 280 px. Aucun saut de ligne forcé ni débordement horizontal observé. Console publique sans erreur ni avertissement pendant le contrôle.

# Note du configurateur publiée le 8 novembre 2026

Trois lignes mesurées à 320 px sur Vitrine, Business et Premium / 3D et à 1 280 px sur Premium. La zone d’action contient « Continuer », qui ouvre le formulaire. Aucun débordement horizontal ni avertissement de console observé pendant le contrôle public.

# Survol et options publiés le 7 novembre 2026

Au survol du haut de carte, l’opacité du dégradé du bouton est à 0. Elle passe à 1 sur le bouton. Le bouton ouvre Business et le haut de carte ouvre Premium. Le focus de 3 px et l’ouverture au clavier ont été vérifiés en prévisualisation.

En sélectionnant la boutique, la ligne des liens de paiement est désactivée et se replie en 360 ms. L’estimation exclut immédiatement son supplément. À 320 px, le total Premium mixte affiche 2 899–3 249 € et sa base de calcul. Le message est sous « Continuer ». La barre occupe 119 px et la page en réserve 131 dans ce scénario. Le comparatif marque l’intégration 3D incluse et la FAQ attribue la traduction à l’équipe. Aucun débordement ni avertissement de console pendant le parcours public vérifié.

# Remise à zéro et quantité de pages publiées le 7 novembre 2026

À 1 280 et 320 px, le sélecteur de quantité est dans la case « Ajouter une page », aligné avec le prix unitaire. L’option Blog décrit l’éditeur et les articles rédigés par le client. La remise à zéro efface les quantités, les options et le mensuel. Au changement de forfait, seul « Votre site » est ouvert. Une actualisation du même forfait restaure ses choix. Aucun débordement horizontal ni avertissement de console observé.

# Forfaits cumulatifs publiés le 7 novembre 2026

Accueil et comparatif vérifiés en HTTPS à 1 280 px. Les cartes affichent le prix de départ et les inclusions cumulatives. La mention « à titre indicatif » est sous les cartes. Le comparatif affiche la reprise seulement comme inclusion Premium.

À 390 px, la reprise est incluse dans la carte Premium et absente des options payantes. La newsletter est libellée « Inscription à la newsletter ». À 320 px, ajouter une page à Vitrine affiche 950–1 010 € et la quantité, sans panneau récapitulatif de périmètre. Aucun débordement horizontal de la page ni avertissement de console observé pendant ces vérifications.

# Défilement de la navigation publié le 7 novembre 2026

La barre masquait 64 px de la carte Business avec une option sélectionnée dans une fenêtre de 1 280 × 560 px. La version publiée place la barre dans le flux et le recouvrement mesuré est de 0 px. Vérifications du comparatif et du menu sur ordinateur, du passage au formulaire à 390 px et de la largeur à 320 px. Aucun avertissement ou erreur de console observé.

L’aperçu a confirmé le retour au même niveau de la carte sur l’accueil. Le raccord protège les 96 px du header à l’ouverture du forfait et libère toute la hauteur au retour vers l’accueil déjà défilé. [Mesures et capture](docs/qa/navigation-2026-11-07/).

# Carte et comparatif publiés le 7 novembre 2026

La carte Business de base mesure 425 px en ligne à 1 280 px de largeur, contre 589 px avant retrait du paragraphe et de la hauteur minimale. La texture conserve son échelle et le récapitulatif grandit avec les choix. Le comparatif affiche 5 lignes dans le groupe Vitrine, 4 dans Business et 6 dans Premium / 3D. Le bouton développe les 15 explications dans cet ordre.

À 390 et 320 px, les largeurs de page restent égales aux largeurs disponibles. Le défilement horizontal fonctionne à l’intérieur du tableau à 320 px. L’option de langue Business porte le total à partir de 1 590 € et le récapitulatif affiche six pages avec les traductions fournies. Aucun message d’erreur ou d’avertissement observé dans la console IAB publique. [Captures et mesures](docs/qa/forfaits-2026-11-07/).

# Corrections publiées et contrôlées — 6 novembre 2026

Les deux bugs techniques sont corrigés : chargement différé avec récupération française et envoi borné à 30 s, saisie/idempotence conservées. Quantités de pages, limites des options, estimations et CMS cohérents ; prix validés conservés. Arguments renforcés et FAQ portée à 18 questions. Deux défauts supplémentaires corrigés : retour privé de cinq à une page et largeur minimale à 320 px avec scrollbar.

Application `dbcd9e3` en ligne, client `/assets/index-CcPXBE2O.js`. TypeScript, build et **268 tests** passent. Vérifications IAB ordinateur/mobile, y compris 320/390/820/1280 px ; pas d’erreur console observée. Deux enregistrements locaux seulement, aucun e-mail de test ni soumission en production. Données privées et 24 autres services inchangés. Localhost arrêté. [Rapport et preuves](docs/qa/fixes-2026-11-06/REVIEW.md).

Restent les informations réelles déjà signalées : destinataire des notifications et informations légales définitives. Les sections suivantes conservent l’historique.

# Clarté des détails et revue critique — 6 novembre 2026

Quinze fonctions expliquées dans le comparatif, « Photos de réalisations, tarifs et avis clients », CMS explicite dans Business et Premium et dans l’option Vitrine. Descriptions sans répétition des forfaits déjà indiqués par les coches. Formulaire bref et confirmation de rappel développeur dans les deux parcours, après enregistrement réussi.

TypeScript, build et 251 tests passent. Deux demandes enregistrées uniquement dans une base locale isolée, e-mail désactivé : confirmations Contact et Business observées, mobile et focus d’erreur vérifiés. Revue critique actuelle, sources primaires et captures dans `docs/qa/critical-review-2026-11-06/REVIEW.md`. Les défauts de robustesse et les décisions commerciales y sont distingués des corrections effectuées. Publié : `69a44d5`, client `/assets/index-ClTsqN9B.js`, contrôlé dans l’IAB public à 320/390/820/1280 px. Descriptions/CMS/champ bref vérifiés, aucune erreur de console observée. Données et 24 autres services inchangés ; localhost arrêté.

Les sections suivantes conservent l’historique.

# Derniers ajustements — 6 novembre 2026

Vitrine : 1 à 3 pages, à partir de 890 €. Business : 1 à 6 pages, à partir de 1 490 €, badge « Populaire », CMS mis en premier argument. Premium / 3D : 1 à 10 pages, à partir de 2 499 €, tout Business et son CMS, prestations visuelles et demandes sur mesure étudiées. Aucune mention de template, Doctolib ou formulaire avancé dans les offres. Prise de rendez-vous générique en option sur les trois forfaits, 90–180 €. FAQ portée à 17 questions ; champs de contact courts et suivis 19/39/69 € conservés.

Prix sans fourchette préfixés « À partir de » ; fourchettes et mensualités préservées. Image continue entre le haut des cartes et le bouton Configurer, Premium plus vif. TypeScript, build et 251 tests passent. Une contre-revue indépendante n’a pas trouvé de nouvelle régression métier. Révision `c4c1a64` publiée et contrôlée dans l’IAB à 320/390/820/1280 px, sans erreur de console observée. Localhost arrêté. Publication et preuves finales dans `docs/qa/cumulative-offers/review.md` et `ops/DEPLOYMENT_STATUS.md`.

Les sections suivantes conservent l’historique des décisions précédentes.

# Trois forfaits — publiés et vérifiés le 6 novembre 2026

Vitrine 890 €, Business 1 490 €, Premium / 3D 2 499 €. Douze options retenues et détaillées, prix variables et totaux en fourchette, trois suivis mensuels exclusifs, formulaire court, Cal.com retiré. Langue supplémentaire générique, fonctions incluses hors des choix payants, comparatif valorisant Business. FAQ enrichie à seize questions avec sources primaires vérifiées.

Dix spécialistes techniques/éditoriaux, puis deux spécialistes stratégie commerciale/rentabilité. Corrections supplémentaires : migration des anciens brouillons Connecté, focus après annulation de navigation, contraste des champs facultatifs, footer mobile et prolongement des très longues cartes Premium. Prix approuvés conservés.

TypeScript, build et **241 tests passent**. Contrôles locaux IAB 320/390/820/1280 px, formulaires et navigation. Révision applicative `c5f499fc55bd` publiée et contrôlée dans l’IAB public, sans erreur/alerte console observée. Les données privées et les 24 autres services sont inchangés ; localhost arrêté. Le destinataire e-mail et les informations légales restent à compléter. L’état précis de la livraison est dans `ops/DEPLOYMENT_STATUS.md` et `docs/qa/three-offers/review.md` (liens depuis la racine du dépôt). Les entrées suivantes sont historiques.

## Dernier correctif — six raccords publiés et vérifiés, 5 novembre 2026

Version applicative `b261ffa`, release `20261105T205039Z-b261ffad11fb`, sur gilmathis.com. Chaque carte et son retour ont été vérifiés dans l’IAB local et public, sur ordinateur et mobile. Image opaque, contenu masqué par le cadre mobile, résumé/total coordonnés et Changer répondant pendant l’arrivée. Écart cadre/masque inférieur à 0,31 px CSS dans les relevés publics. 213 tests passants, 13 empreintes publiques conformes, aucune erreur/alerte IAB observée. Images et choix initiaux conservés, aucun envoi, viewport réinitialisé et localhost arrêté. Rapport et capture finale : `docs/qa/card-motion-polish/`.

## Taille stable et transitions coordonnées — publiées le 5 novembre 2026

Les règles compactes selon le nombre de choix sont retirées : au cinquième choix, titre à 64 px et carte à 679,03 px, au lieu de passer de 679,55 à 580 px. Le premier choix agrandit le résumé sans zoom de page. Largeur stable jusqu’à douze options ; retrait avec glissements et fondu. Les six fiches sont contrôlées à l’ouverture et au retour, sur ordinateur et mobile : durée 760 ms, pas de relance d’entrée à la fin, retour au scroll exact, aucune image étirée ni barre interne. Le pointeur peut bouger sans couper la transition ; actions et réduction du mouvement prioritaires. Frames réellement peintes inspectées via screencast, distinctes des captures stabilisées. Preuves/revue React : `docs/qa/stable-motion/review.md`. TypeScript, build et 213 tests passent.

Version `57aacc2`, release `20261105T090925Z-57aacc2a6ad6`, vérifiée en public : six allers-retours dans les deux formats, premier/cinquième choix sans réduction, retrait animé, santé et neuf empreintes conformes. Capture native `docs/qa/stable-motion/public-final.jpg`. Choix initiaux et viewport restaurés, aucun envoi et localhost arrêté. Console locale vide ; journal public avec un abandon natif au changement de taille du banc de contrôle, documenté dans le rapport, sans échec des parcours à dimensions stables. Les 25 autres PID Ubuntu sont inchangés. GitHub run 42000019786 bloqué en deux secondes par la facturation du compte, sans runner/étape ; distinct de ces validations et à débloquer par le titulaire.

## Retrait et replacement sans saut — 5 novembre 2026

Le placement instantané de grille est maintenant accompagné d’un vrai déplacement FLIP de 620 ms ; la copie de sortie disparaît en 420 ms et la hauteur est animée. L’alternance commence à gauche après les deux blocs de trois. La configuration et les totaux changent immédiatement.

IAB local : 67 positions horizontales intermédiaires observées pour une ligne qui change de colonne ; onze niveaux d’opacité à la sortie, aucune copie résiduelle. Mobile : 31 positions verticales intermédiaires. Dernière option, clics rapides, retrait/réajout et réduction du mouvement vérifiés. Image stable, console vide, choix initiaux et viewport restaurés. Preuves : `docs/qa/option-reflow/`. Version `ab76cb2` publiée et vérifiée dans l’IAB public : glissements réellement mesurés, fondu, zéro copie à la fin et image fixe ; recontrôle mobile complet conservé. TypeScript/build et 213 tests passent. Santé et neuf empreintes vérifiées, choix initiaux restaurés et localhost arrêté. GitHub reste empêché avant tout runner par la facturation du compte, diagnostic dans `docs/qa/option-reflow/ci-diagnosis.md`.

## Ordre des options fixé — 5 novembre 2026

Dernière précision : trois choix à gauche, trois à droite, puis droite/gauche. Grille explicite à la place du rééquilibrage CSS automatique. L’ordre de sélection est suivi dans la session, et la carte étroite utilise cette même séquence en une colonne. Les calculs, textures, défilement normal et protections du formulaire restent inchangés.

IAB local : douze sélections hors ordre du catalogue, vérification des douze états et des coordonnées CSS. Retrait/réajout, mobile 390 × 844, image fixe et absence de console/débordement contrôlés. Preuves : `docs/qa/option-order/`. Publié sur gilmathis.com : `9486538`. TypeScript/build et 213 tests passent. IAB public : douze étapes et séquence mobile correctes, sans barre interne ni erreur de console ; santé et neuf empreintes vérifiées, choix initiaux restaurés et localhost arrêté.

## Résumé des options sans défilement interne — 5 novembre 2026

Demande : retirer la barre intérieure lorsque beaucoup d’options sont choisies. Solution retenue : deux colonnes équilibrées avec une largeur minimale de 200 px, une seule sur carte étroite. La liste garde son ordre de lecture vertical dans chaque colonne et les animations de hauteur/fondu existantes. À partir de cinq choix, la présentation desktop se compacte en 620 ms.

La hauteur maximale et l’overflow interne ont été retirés. Un ResizeObserver mesure uniquement la hauteur de la carte et adapte son ancrage sticky, sans écouteur de scroll ; sur écran bas, le défilement normal de la page permet d’atteindre son bas. Les originales, la texture fixe et le prolongement existant restent intacts. Le focus artificiel de l’ancienne région défilable a été retiré.

IAB local : Vitrine et Connecté avec 12 choix : deux colonnes, carte de 672,56 px, total accessible, contenu client/scroll identiques et overflow visible. Sur mesure avec 10 choix : deux colonnes, aucun débordement. Écran 1366 × 700 : carte ancrée à 16 px après scroll, bas à 675,70 px et total visible ; retour vers le haut par la page. Mobile 390 × 844 : une colonne, hauteur naturelle 872,76 px, contenu client/scroll 825/825 et texture de 500 px. Entrée compacte : transitions de 620 ms, image constante de 580 px. Ouverture clavier depuis le comparatif : transition native observée. Console sans erreur/avertissement, choix locaux initiaux restaurés et émulation réinitialisée.

Preuves : `docs/qa/option-columns/`. TypeScript, build et 213 tests passent. Version `0cdbd93` publiée et vérifiée dans l’IAB public sur ordinateur/mobile, sans défilement interne ni erreur de console. Choix initiaux et viewport restaurés ; localhost arrêté. Empreintes et publication dans `ops/DEPLOYMENT_STATUS.md`.

# Vérification visuelle — forfaits et options, 4 novembre 2026

final result: passed

## Lot actuel : image fixe et fond prolongé — publié et vérifié

La précédente correction conservait le cadrage natif, mais le fond en `cover` pouvait encore zoomer avec la hauteur de carte. Après clarification de Mathis, image et lumière ont une hauteur fixe et la même texture se prolonge sous elles en miroir, sans nouvel export. Options ralenties à 620 ms, fondu de 420 ms et accélération douce. Ancien et nouvel instantanés de navigation à leur taille propre.

Application `3d1c08c` poussée, déployée et vérifiée. TypeScript, build et 213 tests passent. IAB local et public : carte de 580 à 973 px pour zéro à douze options, image toujours de 612,1 × 580 px et ancrée à 0. Mesures pendant l’ajout confirmées en public, retrait mesuré localement. Mobile public : carte de 873 px et image de 335 × 500 px. Aucun débordement, aucune erreur/alerte de console observée ; préférence de réduction du mouvement respectée localement, choix initiaux et réglages rétablis, aucun envoi. Client, CSS et textures publics identiques au build ; sauvegarde, Sharp et santé validés, autres services inchangés et localhost arrêté. [Rapport, mesures et captures publiques](docs/qa/fixed-texture/review.md).

## Lot précédent : fluidité après essai public — publié et vérifié

Retour utilisateur traité : texture entrante révélée sans redimensionnement, cadre et coins animés en 520 ms avec accélération progressive. Texte dans une couche distincte, à sa taille finale, dont le fondu reste visible au-dessus de la texture. Préchargement sur intention sans délai ajouté au clic. Les options se déplient et se replient en 360 ms ; premier/dernier choix, hauteur de carte, mensualité, compteurs, rubriques et passage au brief suivent le mouvement.

Application `7b50265` poussée, déployée et vérifiée sur gilmathis.com. TypeScript, build et 213 tests passent. IAB local : mesures d’ouverture et de hauteur à vitesse normale, inspection à mi-transition, six destinations, clics rapides, douze options, brief/retour et réduction dynamique des animations au clavier. IAB public : transition de 520 ms, texture entrante non redimensionnée, fondu du texte réellement visible, premier ajout et retrait progressifs, dernier retrait sans hauteur résiduelle. Options dans la carte sur ordinateur et mobile, aucun débordement. Les choix non actifs restent hors de l’arbre accessible. Textures d’origine inchangées ; client et CSS publics conformes au build. Sauvegarde, Sharp et santé vérifiés, catalogue et autres services inchangés. Sélection et réglages rétablis, aucune soumission, console sans erreur/alerte observée et localhost arrêté. [Rapport et captures publiques](docs/qa/plan-motion-refinement/review.md).

## Lot précédent : ouverture des forfaits et options visibles — publié et vérifié

Petite surface de carte reliée à la grande carte du forfait en 420 ms, contenu en fondu ; surface décorative seule capturée pour garder les contrôles et la navigation cliquables. Six destinations et clics rapides vérifiés. Les modules sont prêts avant la capture, y compris à froid. Les options choisies sont visibles dans la carte au-dessus du total ; ancien résumé replié retiré. La carte s’allonge et cesse d’être sticky si nécessaire.

Application `3e8bd12` poussée, déployée et vérifiée sur gilmathis.com. TypeScript, build et 213 tests passent. IAB et vrai build Express local : ordinateur/mobile, douze options sans débordement, clavier, Cmd+clic, reduced motion et garde du brief. IAB public : transition native de 420 ms effectivement observée ; deux options dans la carte sur ordinateur et mobile, aucun volet replié ni débordement. Images approuvées inchangées octet pour octet ; client, CSS et textures publics identiques au build. Sauvegarde, Sharp et santé vérifiés, catalogue et autres services inchangés. Aucun envoi, console sans erreur/alerte observée. Sélection et viewport rétablis, localhost arrêté, accueil public conservé. Preuves : [revue publique et captures](docs/qa/plan-transitions/public-review.md), [validation locale détaillée](docs/qa/plan-transitions/design-qa.md).

## Lot précédent : contour de sélection des options

Application `e8895ae`, poussée, déployée et vérifiée. Le contour violet de `:focus-within` entourait toute la ligne au clic ; supprimé dans options et choix du brief. Sélection : coche noire, bordure fine et aucune ombre intérieure. Au clavier uniquement, un repère sombre de 2 px entoure la petite case.

213 tests, TypeScript et build passent. IAB local/public : souris, Tab/Espace, compteurs, choix du questionnaire et mobile ; choix initiaux rétablis, aucune soumission. Capture mobile native 780 × 1688 pour viewport 390 × 844/DPR 2 ; document/client 375/375 avec scrollbar, aucun débordement. Aucun changement des cartes, matières ou animations approuvées. Aucune erreur applicative observée.

Client et deux CSS publics identiques au build par HTTPS. Sauvegarde, décodeur et santé contrôlés ; autres services inchangés. Preuves : `docs/qa/selection-focus/review.md`, `after-public.jpg` et `after-public-mobile.png`. Réglages navigateur rétablis, accueil public conservé et localhost fermé.

## Lot précédent : questionnaires et accueil

Application `82d3e3b`, poussée, déployée et contrôlée sur gilmathis.com. Cinq analyses indépendantes puis cinq relectures anonymisées et arbitrage final. Questionnaires adaptés, lien de partage facultatif, conditions partagées client/serveur et historique admin conservé ; accompagnement et engagements sécurité/RGPD ajoutés à l’accueil, sans qualification d’ingénieur non confirmée. Images, cartes, badges, prix et effets approuvés conservés.

213 tests passent avec TypeScript et build. IAB local : soumission fictive et relecture admin dans une base dédiée, zéro tentative e-mail. IAB public : nouvel accueil, six cartes, un H1, Refonte, accordéon exclusif, lien sans image, précision conditionnelle, résumé fermé et mobile. Aucune soumission ni image envoyée en production. Document/client mobile 375/375 dans un viewport 390 × 844 avec scrollbar ; aucun débordement. Aucune erreur applicative observée. Réglages temporaires réinitialisés et localhost fermé.

Client HTTPS identique au build, sauvegarde et Sharp vérifiés avant bascule ; autres services inchangés. Captures natives correctes : `docs/qa/brief-council/public-trust.jpg` et `public-refonte-mobile.jpg` ; la capture mobile déformée par le mélange des modes de viewport a été écartée. Compte rendu et limites : `docs/qa/brief-council/final-review.md`. Le retour ultérieur sur le contour à la sélection a été traité dans le lot `e8895ae` ci-dessus.

## Lot précédent : galerie et revue critique

Version applicative `099c1a1`, publiée et vérifiée sur gilmathis.com. Remarque de l’ami écartée : badges, filtres et images approuvés conservés. Galerie compacte, dix références, classement corrigé, Cal.com ajouté et scroll stable sur les cinq filtres. Trois spécialistes ont ensuite revu les parcours, les performances et le SEO. Leur revue et les corrections effectivement vérifiées sont rassemblées dans `docs/qa/gallery-review/final-review.md`.

202 tests réussis, santé et empreinte HTTPS conformes au build. Les trois textures colorées restent identiques octet pour octet. Galerie contrôlée en production sur ordinateur et mobile ; Contact protège la saisie avant navigation, sans soumission. Titres/canoniques, robots, sitemap et vraies 404 vérifiés ; corps des pages toujours rendu côté client. Le CLS initial mesuré ne reproduit plus le déplacement du footer : environ 0,00007 cache ignoré et 0 avec cache sur les trois routes. Ces échantillons ne sont pas des données terrain.

Captures natives publiques : `docs/qa/gallery-review/public-gallery-desktop.png`, 2560 × 1440 pour viewport 1280 × 720 CSS/DPR 2 ; `public-gallery-mobile.png`, 390 × 844 CSS/pixels, DPR 1. Largeur mobile document/client 390/390, zéro débordement. Aucune erreur applicative observée. Aucun formulaire ni image envoyés en production. Localhost fermé ; diagnostic cache/émulation rétabli, galerie publique conservée. Les informations légales réelles et l’adresse de réception restent à fournir, sans promesse de conformité ou de réception.

## Lot précédent : briefs V2

Version applicative `770a271`, publiée et vérifiée sur gilmathis.com. Quinze spécialistes ont contribué, sans modifier les images et effets approuvés. Six parcours revus localement ; Vitrine et Refonte également contrôlés en production, sur ordinateur et mobile. Questions conditionnelles, coordonnées distinctes obligatoires, options ciblées et pièces jointes intégrées à la même composition carte à gauche / formulaire à droite.

Le parent a soumis une demande Refonte avec PNG uniquement dans une base locale isolée, puis ouvert son dossier admin : réponses et miniature retrouvées. Pas d’envoi réel ni de demande de production. 192 tests réussis ; restauration des images et de l’historique incluse. Vérification du module natif sur Ubuntu avant bascule, santé et empreinte HTTPS identiques au build. Refonte mobile : 390 × 844 CSS, document 390, zéro champ hors largeur. Aucune erreur applicative observée ; localhost arrêté.

Preuves actuelles : `docs/qa/brief-v2/`. Capture de coordonnées publiée : `public-refonte-desktop.png` ; viewport observé 1280 × 960 CSS, DPR 2, capture native 2560 × 1920. Capture mobile : 390 × 844 CSS/DPR 1, PNG 390 × 844. Les revues détaillent leurs limites et distinguent local/production. Les sections suivantes conservent l’historique de la direction visuelle et des itérations antérieures.

La source fournie sert de référence de structure pour la grande carte colorée. Les décisions explicites de Mathis priment : carte à gauche, options à droite façon Apple, texture studio déjà approuvée, Geist unique, aucun exemple de site dans le configurateur. Il ne s’agit pas de copier les couleurs, les fonctions audio ou les promotions d’ElevenLabs.

## Sources et comparaison normalisée

- Vérité visuelle : `docs/qa/anonymous-configurator/source-structure.png`, copie de la pièce jointe sélectionnée, 3000 × 1610 px. Son viewport CSS et sa densité ne sont pas connus.
- Implémentation : `vitrine-desktop.jpg`, IAB sur `http://127.0.0.1:4173/forfaits/vitrine?nouveau=1`, Vitrine avec adaptation mobile sélectionnée, sans compte.
- Viewport CSS ordinateur observé : 1280 × 720, DPR 2 ; capture de contenu renvoyée par IAB : 1265 × 712 px. Viewport mobile : 390 × 844, DPR 1, capture 375 × 812 px. Les captures sont conservées à leur taille reçue, sans inventer la taille CSS de la source.
- Comparaison plein cadre : `comparison-full.jpg`, source et capture réunies dans la même image à 1280 px de largeur. Les différences de navigation et l’inversion des colonnes sont intentionnelles.
- Comparaison ciblée : `comparison-card.jpg`, carte source recadrée et carte studio complète, normalisées à 560 px de large. La carte studio contient davantage de texte utile ; son prix est placé sous les inclusions comme dans la carte studio approuvée.
- Les deux planches combinées ont été ouvertes et évaluées, puis le recadrage de détail ajusté pour conserver les coins de la carte entière. Aucun asset source n’a été remplacé par du dessin HTML.

## Itérations et corrections

1. P2 constaté au changement d’étape : le focus automatique faisait passer le titre des coordonnées sous le header fixe. Correction : focus sans scroll automatique, retour en haut sur ordinateur et alignement explicite sous le header sur mobile. Preuves après correction : `contact-desktop.jpg` et `contact-mobile.jpg` ; titre entièrement visible.
2. P2 ergonomique mobile : première colonne du comparatif trop large, ne laissant qu’une partie du premier forfait visible. Correction : colonne de 156 px, tableau de 764 px, libellés figés et indication de défilement sur mobile. Preuves : `comparison-mobile.jpg` / `comparison-desktop.jpg`. Mesures réelles : première colonne 156 px et aucun débordement global.
3. Revenir au même forfait depuis le menu après une confirmation ouvrait encore l’état de confirmation. Correction : clé de navigation du configurateur, brouillon conservé et état de formulaire renouvelé. Essai local complet : demande enregistrée, clic Vitrine, titre « Configurez votre site » de nouveau visible.
4. Retour aux options mobile rendu visible à côté de l’étape 02 ; clic testé, adaptation mobile toujours sélectionnée. La barre de total mobile disparaît pendant la saisie des coordonnées.

## Cinq surfaces de fidélité

- **Typographie** : Geist Variable unique pour studio, graisses 400–600, hiérarchie nom du forfait/titre de configuration/options respectée. Libellés lisibles et retours à la ligne contrôlés sur mobile. Les petits prix restent secondaires. Les marques externes conservent leur identité dans la galerie.
- **Espacement et composition** : carte importante à gauche, choix à droite, bouton de carte large, marges communes. Carte fixe quand la colonne d’options défile. Empilement mobile, formulaire une colonne au petit format et total accessible en bas. Aucun onglet redondant.
- **Couleurs et états** : texture grained studio conservée ; recadrages/teintes différenciés par forfait. Texte blanc contrasté, choix sélectionné avec coche et bordure sombre, focus visible. Fond pastel CSS progressif, racine pastel et overscroll `none`, aucune animation d’ambiance.
- **Images et matière** : grain-plasma-card.webp déjà approuvé, sans nouveau fond bitmap. Aucun aperçu ou image fictive dans les quatre configurateurs (0 image DOM vérifiée). DOMTEKNIKA et Julie Thiam présents dans la galerie. Ancien Atelier retiré et archivé hors du build.
- **Contenus** : offre de création de sites explicite, termes « forfait » et « options », comptes utilisateurs du site livré distingués du parcours sans compte. Aucun faux nombre de clients, avis ou pourcentage. Vitrine ordinateur à la base ; adaptation mobile facultative. Prix non approuvés laissés en attente.

## Interactions et comportement vérifiés dans IAB

- Cartes d’accueil et effet de survol conservés : `cards-hover-desktop.jpg` ; carte entière ouvre le forfait.
- Quatre forfaits : Vitrine, Connecté, Immersif 3D et Sur mesure ouvrent le configurateur, sans aperçu de site. Captures `vitrine-desktop.jpg`, `immersif-desktop.jpg`, `custom-desktop.jpg`.
- Sélection/désélection d’options, sections dépliables, modification de forfait, capacités comprises non refacturées.
- Contrôle local de calcul avec tarifs strictement temporaires : base 800 €, mobile 150 €, bilingue 150 € → 1 100 € ; maintenance +49 €/mois séparément. Preuve `price-test-only.jpg`. Ces montants sont des données de test, pas des prix commerciaux. L’ancien catalogue local a été restauré ; aucune donnée locale ne part en production.
- Coordonnées sans compte, retour aux options, succès d’un envoi local à données fictives. Réponse `unavailable` présentée comme « enregistrée », sans prétendre à l’envoi d’un mail.
- Menu mobile sans connexion, filtres de galerie : 3D affiche Julie Thiam et Tiny Heaven ; `gallery-mobile.jpg`.
- Comparatif base/détails, coches/tirets, aucun « En option » répétitif ni note supprimée par Mathis.
- Journal navigateur : aucune erreur ni avertissement applicatif observé. Aucune animation permanente au repos. Mesure locale de peinture du grain : environ 0,1 ms sur cette machine, pas une garantie universelle de performance.
- `npm run check` : TypeScript, build et 113 tests passants. `git diff --check` propre.

## Limites factuelles

- Le contrôle visuel est passé. L’adresse destinataire demandée à Mathis manque encore ; le domaine Resend est vérifié et la clé d’envoi est installée, mais aucun envoi réel ni réception n’est affirmé.
- Prix, identité commerciale et conditions définitives restent à arrêter. Aucun paiement n’est demandé dans ce parcours.
- Captures publiques après déploiement et révision déployée consignées dans `ops/DEPLOYMENT_STATUS.md`.

Aucun P0/P1/P2 ouvert à l’issue de la comparaison. Aucun écart de marque d’ElevenLabs n’est traité comme une erreur : le rendu studio approuvé reste la référence de couleur et de police.

## Contrôle public après livraison

Révision `f60622a6376652e0bb5d4997203073c26d70052d` active sur https://gilmathis.com/. Empreinte HTTP du client final contrôlée. Dans IAB public : mobile sélectionné, passage aux coordonnées sans inscription, réouverture de Vitrine avec option conservée ; aucune erreur de console. Capture : `docs/qa/deployment-gilmathis/configurator-anonymous-public.jpg`. Aucun envoi réel soumis ; l’adresse destinataire Resend reste attendue. Le localhost a été arrêté après les essais.

## Correction après le retour de Mathis — définition des grandes cartes

Le retour utilisateur rouvre une erreur de fidélité que la précédente revue avait manquée : le grain de la grande carte Vitrine était trop grossi et flou. **P1 corrigé** : la texture de 768 × 512 était affichée à 155 % / 145 %, soit environ 1762 × 1537 pixels physiques sur une carte de 568 × 530 CSS à DPR 2. L’agrandissement était aussi différent sur chaque axe.

La source studio originale de 1536 × 1024 est maintenant utilisée en 2x avec `image-set` et un cadrage `cover` qui conserve le ratio. À DPR 1, la ressource légère reste suffisante sans le zoom excessif. Aucun changement des mini-cartes d’accueil, de leurs fichiers ou de leur effet. Aucune nouvelle animation, aucun changement du fond de page.

- Source visuelle et matière : `docs/asset-sources/textures/grain-plasma-v2.png`, original 1536 × 1024 ; copie WebP 2x identique au fichier source archivé.
- Avant public : `docs/qa/card-definition/before-public.jpg` ; après local : `after-desktop.jpg`.
- Même état : Vitrine, adaptation mobile choisie, étape options, viewport 1280 × 720 CSS, DPR 2. Deux captures de contenu 1265 × 712. Géométrie de la carte conservée.
- Comparaison plein cadre réunie : `comparison-full.jpg` ; comparaison ciblée du grain réunie : `comparison-grain.png`.
- Les détails du grain sont capturés dans le navigateur à résolution réelle, PNG 1137 × 1060 pour chaque carte (`before-card@2x.png`, `after-card@2x.png`), sans interpolation ni redimensionnement dans la planche ciblée. Les deux planches combinées ont été ouvertes et évaluées.
- Typographie, espacement et contenu : mêmes positions, tailles, textes, boutons et choix. La carte reste à gauche, les options à droite.
- Couleurs : même source, mêmes teintes par forfait ; le cadrage montre davantage de la composition originale, conséquence voulue de la suppression du zoom.
- Qualité : grain fin et distinct, sans les gros amas interpolés de l’avant. Source 2x effectivement chargée à DPR 2, confirmée par les ressources réseau du navigateur.
- Connecté, Immersif 3D et Sur mesure inspectés. Mobile 390 × 844 CSS / DPR 1 vérifié après stabilisation : source légère seule, aucun débordement, barre de total visible. Capture valide : `after-mobile.jpg`.
- Aucune erreur de console observée, aucune animation permanente au repos. Le viewport temporaire a été réinitialisé.

final result: passed

L’adresse de réception Resend est reportée à la demande explicite de Mathis ; aucune modification ni envoi d’e-mail pendant cette correction.

Vérification de première visite publique : la source 2x a mis environ 985 ms à charger sur cette connexion. La version légère préchargée est conservée sous la couche 2x pour éviter un aplat vide pendant ce chargement. Aucun délai n’est ajouté aux options ni aux boutons. Les captures publiques finales sont prises après la fin de chargement de la source 2x.

Contrôle public final de cette correction : révision `e2d7d435e98f48c1268d818263a1d4af410fecf0` sur gilmathis.com, ressource HD HTTP 200 et digest identique au fichier prévu. Le navigateur à DPR 2 charge bien la version HD et conserve la couche légère de repli. Preuves après chargement : `docs/qa/card-definition/after-public.jpg` et `after-public-card@2x.png`. Aucune erreur de console ; localhost fermé.

Capture de contexte finale sans compression destructive : `docs/qa/card-definition/after-public-retina.png`, 2560 × 1440 pixels pour le viewport 1280 × 720 CSS à DPR 2. Elle évite que la capture JPEG 1x du navigateur masque la finesse du rendu réel.

## Nouvelle amélioration demandée — grain indépendant de l’agrandissement

Le retour « on peut encore améliorer la qualité » prolonge la correction précédente. La résolution de la source HD ne suffisait pas à rendre sa matière assez fine dans une grande carte. Les couleurs et le grain sont maintenant deux couches indépendantes : composition studio légère lissée, puis grain procédural à la densité réelle de l’écran. Aucun changement de layout, de texte ou de mini-carte.

- Source de comparaison : état public déployé `e2d7d435e98f`, Vitrine avec adaptation mobile choisie. Avant et après local capturés au même viewport 1280 × 720 CSS, DPR 2, carte 568,3 × 530 CSS, étape options.
- Dossier : `docs/qa/card-grain-native/`. Cartes PNG natives 1137 × 1060 : `before-card@2x.png` et `after-card@2x.png`. Elles sont réunies, sans interpolation, dans `comparison-full.png` ; les extraits de grain à l’échelle 1:1 sont réunis dans `comparison-grain.png`. Les deux planches ont été ouvertes et évaluées ensemble.
- Contexte complet avant/après réuni et évalué dans `comparison-context.jpg`, à partir de deux captures Retina 2560 × 1440 normalisées à 1280 × 720 chacune : composition de page et contrôles identiques.
- **Typographie** : textes et contrôles toujours nets, hors du filtre et du grain ; aucune modification de police, taille, graisse ni alignement.
- **Composition et espacement** : mêmes dimensions, marges, rayons, position gauche/options droite, et empilement mobile. Aucun changement de contenu ni de navigation.
- **Couleurs et états** : palette, compositions et variantes préservées. Masses colorées plus douces ; pas d’aplat gris ni de voile sur le texte. Bouton, focus, sélection et boîte de changement de forfait fonctionnels.
- **Matière** : les amas de grain agrandi disparaissent ; le nouveau grain est fin et homogène à résolution native. Source légère 162 744 octets seule observée dans le réseau à DPR 2 ; la ressource HD de 879 898 octets n’est plus téléchargée par le configurateur.
- **Contenus** : offre, inclusions, prix en attente et options strictement conservés ; aucun aperçu de site ajouté au configurateur.
- Quatre variantes inspectées : `variants-desktop.jpg` et captures individuelles. Changement Sur mesure → Vitrine testé via la boîte de choix.
- Mobile 390 × 844 CSS, DPR 1 : `vitrine-mobile.png`, carte entière lisible, total fixe en bas, aucun débordement global. Canvas 335 × 420 pour une carte 335 × 419,3 CSS ; sélection mobile testée. Viewport réinitialisé après l’essai.
- Une seule peinture à l’ouverture puis au changement de taille/densité ; aucun écouteur de scroll, de pointeur ou boucle d’animation. Initialisation observée à environ 0,3 ms sur cette machine, sans garantie universelle. Aucune animation active au repos ni erreur/avertissement applicatif observé.
- `npm run check` : TypeScript, build et 113 tests passants ; `git diff --check` propre. La livraison publique sera contrôlée séparément.

final result: passed

Cette itération conserve les sources et captures de l’essai HD précédent. Aucun e-mail ni changement de catalogue pendant cette correction.

Contrôle public final de l’itération : révision `f768c46c96e56ec34e2a50aa27b935ab321681b9`, release `20261103T000640Z-f768c46c96e5`, client `index-D48NNVRJ.js` observés sur gilmathis.com. À DPR 2, le canvas est bien 1137 × 1060 ; seule la texture légère de 162 744 octets est chargée. Initialisation mesurée environ 1,1 ms en production sur cette machine ; aucune animation active au repos ni erreur/avertissement applicatif. `after-public-retina.png` est une capture PNG sans perte 2560 × 1440 du site réellement en ligne, ouverte et vérifiée. État de l’option mobile conservé au rechargement. Sauvegarde effectuée, autres projets inchangés, localhost et onglet local fermés.

## Correction de fidélité après rejet du lissage — 2 novembre 2026

**Constat P1 rouvert par Mathis.** La conclusion de l’itération précédente sur le lissage et le grain procédural est invalidée par son retour : « c’était mieux avant », « juste de meilleure qualité comme les petits ». La demande porte sur la qualité de la matière originale, pas sur un nouveau style. Le flou et le composant PlanGrain sont supprimés. La grande carte reprend la source originale en export sans perte ; teinte, luminosité, vignette et cadrage reviennent à ceux de l’état HD précédent.

### Vérité visuelle, échelle et comparaison

- Matière et couleurs : `docs/asset-sources/textures/grain-plasma-v2.png`, source studio originale 1536 × 1024 ; petite carte approuvée capturée au focus dans `docs/qa/card-texture-fidelity/reference-small-vitrine@2x.png`. La texture mini n’est pas modifiée.
- Référence supplémentaire inspectée en direct : https://elevenlabs.io/pricing, carte Creator du calculateur. Capture native `reference-elevenlabs@2x.png`, 1007 × 1007 pixels pour une carte 503,5 × 503,5 CSS à DPR 2. La référence montre une matière présente et contrastée, sans exiger les couleurs ou la composition exactes d’ElevenLabs. Aucun asset ElevenLabs n’est utilisé dans le site.
- Implémentation : `vitrine-desktop@2x.png`, 2560 × 1440 pour un viewport CSS 1280 × 720 / DPR 2 ; Vitrine, adaptation mobile choisie, étape options. Capture après fin de la transition, carte 568,3 × 530 CSS.
- Contexte complet : `comparison-context.jpg`, état rejeté et état corrigé réunis à 1280 × 720 chacun. Détail : `comparison-native.png`, ancien HD compressé et export sans perte, cartes PNG à l’échelle native 1137 × 1060 chacune.
- Grain à l’échelle physique : `comparison-grain-reference.png`, extraits de 450 × 300 pixels d’ElevenLabs, du précédent studio HD et du nouveau studio. Aucun agrandissement des détails. Ces planches ont été ouvertes et comparées dans le même résultat, puis les captures intermédiaires prises pendant une transition ont été remplacées par les captures stabilisées.

### Cinq surfaces et comportement

- **Typographie** : Geist, tailles, graisses, interlignages et textes identiques. Aucun flou, bruit ou image ne recouvre les glyphes ou les contrôles. Les retours à la ligne restent identiques au contexte de référence.
- **Espacement** : même carte, rayon, marges, grille gauche/droite et empilement mobile. Aucun onglet, bouton ou section ajouté.
- **Couleurs et états** : compositions, variantes, luminosité et vignette de l’état d’avant restaurées. Focus de la petite carte Vitrine testé ; l’effet est celui du code approuvé, sans changement des octets de sa texture.
- **Image et matière** : `grain-plasma-master.webp`, export WebP sans perte du PNG ; contrôle RGB décodé nul sur les trois canaux, dimensions identiques, preuve `lossless-verification.json`. Grain original conservé, aucune retouche de style, aucun grain artificiel ni interpolation de fichier. L’ancien WebP HD compressé présentait un écart moyen d’environ 4,16 / 2,26 / 3,56 niveaux sur les canaux RGB par rapport au PNG.
- **Contenus** : forfaits, inclusions, options et tarifs en attente conservés ; aucune modification fonctionnelle, aucun e-mail envoyé, aucun aperçu de site ajouté.
- Quatre variantes inspectées : `variants-desktop.jpg`, captures individuelles Connecté/Immersif/Sur mesure. Choix d’option et navigation carte/forfait fonctionnels.
- Mobile 390 × 844 CSS, DPR 1 : `vitrine-mobile.png`. Client et document 375 px de large, aucun débordement ; barre du total à y = 766, hauteur 78, visible jusqu’à 844. Seule la texture légère est demandée sur cette visite mobile.
- Le canvas de la grande carte est absent. Console après rechargement final : aucune erreur/alerte ; preuve `console-final.json`. Un message Vite pendant la suppression de l’ancien composant a disparu au rechargement, et ne constitue pas une erreur du build livré. Aucune animation permanente au repos ; viewport réinitialisé.
- `npm run check` : TypeScript, build et 113 tests passants. `git diff --check` contrôlé avant commit.

### Limites et livraison

La source conserve sa résolution réelle de 1536 × 1024 : ce n’est pas une image 4K ni une restauration de détails absents du PNG. L’export sans perte pèse 2 636 656 octets contre 879 898 pour l’ancien HD compressé. Ce poids supplémentaire est réservé à la grande carte à haute densité ; source légère dessous pendant son chargement, aucune attente imposée aux options ou à la navigation. Aucun fichier de texture ou effet des petites cartes ne change. La validation porte sur la fidélité retrouvée à la matière originale ; elle ne prétend pas garantir une préférence esthétique de Mathis.

P1 de dérive de matière corrigé ; aucun autre écart P0/P1/P2 constaté dans ce périmètre. Vérification publique consignée après déploiement.

final result: passed

Contrôle public final de la correction de fidélité : révision `e4d247a473821d2c5c16952fc34752dc34044789`, release `20261103T013839Z-e4d247a47382`, client `index-DOYv62n_.js`. Santé publique et digest du master sans perte identiques au build prévu. Le navigateur DPR 2 charge bien 2 636 656 octets pour le master et conserve la couche légère. Temps observé du master : environ 1 094 ms sur cette visite ; aucune attente ajoutée aux contrôles. Pas de flou ni de canvas de remplacement, aucune erreur/alerte de console. Capture finale native `docs/qa/card-texture-fidelity/after-public-retina.png` ouverte et inspectée après fin du téléchargement. Sauvegarde faite, autres projets inchangés, localhost fermé.

## Navigation et contenu — simplification après les corrections de Mathis

Périmètre de cette validation : navigation, textes et FAQ. Les points commerciaux et la réception e-mail déjà différés restent ouverts dans `docs/AUDIT_SITE_2026-11-02.md` ; cette validation visuelle ne déclare pas l’offre prête à être commercialisée.

- Vérité visuelle : site public au début de cette revue, `docs/qa/navigation-content-review/01-home-before.jpg` et `05-faq-before.jpg`, avec les modifications explicites de Mathis comme cible. Implémentation : `07-home-after.jpg`, `08-faq-after.jpg` et les captures mobiles 10 à 12.
- Même viewport ordinateur 1280 × 720 CSS / DPR 2 ; captures du navigateur 1265 × 712 reçues, sans présenter ces fichiers JPEG comme des captures Retina natives. Avant et après réunis sans changement d’échelle dans `comparison-home.jpg` et `comparison-faq.jpg`, ouverts et comparés.
- État FAQ : première question ouverte. Les captures prises pendant un chargement de route ou d’aperçu ont été rejetées et remplacées après stabilisation et contrôle du H1 de la route.
- **Typographie :** Geist, graisses, tailles, interlignages et styles de liens/accordéons conservés. Questions mobiles longues sur deux lignes, sans troncature. Les quatre destinations du menu mobile ont désormais une présentation homogène.
- **Espacement :** la suppression des badges réduit naturellement la hauteur de l’introduction ; aucune marge vide ajoutée à leur place. Navigation centrée, capsule et bouton de contact conservés. Grilles, cartes et formulaire restent aux mêmes dimensions.
- **Couleurs et états :** mêmes pastels, bordures, texte et matière. Le lien Forfaits reste actif sur un configurateur. Les liens mobiles ferment le panneau après navigation ; focus visible et états des accordéons conservés.
- **Images :** aucun changement d’asset public. Un essai de texture plus définie a été comparé par le spécialiste, inspecté par le parent et rejeté : sortie 1536 × 1024 malgré une demande 3072 × 2048, sans gain réel et avec dérive de grain. Original sans perte conservé.
- **Contenu :** suppression des trois badges, de toutes les mentions « Sans compte » et « Aucun compte à créer » dans les sources publiques, et des questions rejetées. FAQ entière remplacée par six questions concrètes ; trois reprises sur l’accueil. Pas de prix, délai, nombre de pages ou témoignage inventé.
- Interactions vérifiées : navigation vers Forfaits, choix Immersif 3D depuis son comparatif, passage aux coordonnées sans envoi ; FAQ ouverte/fermée ; menu mobile quatre destinations, fermeture après clic Accueil ; ancre Choisir mon forfait avec titre visible sous le header. Galerie publique filtre 3D : deux références chargées.
- Mobile 390 × 844 CSS / DPR 1 : zone client et document 375 px, aucun débordement. Captures `10-mobile-menu.jpg`, `11-mobile-home.jpg`, `12-mobile-faq.jpg`. Viewport réinitialisé.
- `npm run check` : TypeScript, build et 113 tests passent ; une dernière vérification TypeScript/build inclut les ultimes retouches de rédaction. Aucune erreur/alerte de console locale finale. `git diff --check` contrôlé avant commit.

Les changements intentionnels ci-dessus remplacent les anciens choix de navigation et de FAQ ; aucun écart P0/P1/P2 sur ce périmètre d’interface après comparaison. Les points de lancement du rapport d’audit ne sont pas présentés comme résolus.

final result: passed

Vérification publique finale de la navigation et de la FAQ : révision `d892e663fcb744d485f0e1621efaa560cf4dc738`, release `20261103T021319Z-d892e663fcb7`, empreinte client `index-DNlyX7rP.js`. Navigation observée Accueil / Forfaits / Exemples de sites, mentions retirées absentes de l’accueil et de la FAQ, six nouvelles questions, première réponse ouverte avec aria-expanded=true. Aucun message réel soumis ni erreur/alerte de console. Captures PNG natives publiques 2560 × 1440 ouvertes et inspectées : `docs/qa/navigation-content-review/after-public-home-retina.png` et `after-public-faq-retina.png`. Onglet public conservé ; prévisualisation et ports 4173/4174 fermés. Les points commerciaux ouverts du rapport d’audit restent explicitement hors de cette validation d’interface.


## Menu Forfaits, boutons et refonte — 2 novembre 2026

Périmètre demandé : petit sous-menu Forfaits, contact noir, boutons Configurer avec survol coloré, inclusions expliquées, prestation de refonte séparée et nouvel aperçu Addiction Agency. Les trois agents ont traité navigation, lisibilité des pages et revue indépendante. Le catalogue et les JSX concernés sont indentés ; les textes réutilisés sont dans `shared/catalog.ts` et `src/content/`. Le guide `docs/MODIFIER_LE_SITE.md` indique précisément quoi modifier.

Référence d’effet : `https://elevenlabs.io/pricing`, observée dans le navigateur. La couleur se révèle par opacité (0,3 s), le texte change en 0,15 s et le grain reste statique en overlay. Preuves : `docs/qa/offers-menu-buttons/elevenlabs-effect.json` et `reference-elevenlabs-hover.jpg`. Studio conserve sa matière originale et son fondu de 120 ms approuvé ; aucun asset ElevenLabs ni suivi du pointeur ajouté.

Comparaison au même viewport : `before-public-comparison.jpg` est l’ancienne version publique ; `comparison-buttons-hover.jpg` est la nouvelle version locale. Vue juxtaposée `comparison-context.jpg`, détails `comparison-detail-before.png` et `comparison-detail-after.png`, dans `docs/qa/offers-menu-buttons/`.

- Composition : une seule entrée Forfaits, quatre offres et une entrée Refonte séparée ; contact noir. Les quatre cartes principales et le fond restent identiques. Refonte figure sous les cartes sur l’accueil et après le comparatif.
- Typographie : Geist et tailles conservées, pas de nouvelle police. Les inclusions sont expliquées avant les options, sans panneau supplémentaire.
- Espacements : sous-menu compact ; boutons du comparatif de 44 px minimum. Mobile 390 × 844 CSS : aucun débordement de page ; bouton observé 119 × 44 px, largeur de contenu identique. Tableau défilant conservé.
- Couleurs et états : Configurer noir au repos, texture de son forfait au survol/focus, durée observée 0,12 s. Focus visible, Échap ferme le menu et rend le focus au déclencheur ; navigation ferme menu et panneau mobile. Réduction des animations conservée.
- Images : véritable capture Addiction Agency 2560 × 1440 exportée en WebP ; provenance et crédit consignés dans `docs/ASSETS_REFERENCES.md`. L’ancien aperçu est archivé hors du public. Textures des cartes approuvées inchangées.

Parcours Refonte local : sujet prérempli, URL facultative distincte du honeypot, message trop long refusé ; une demande fictive enregistrée une seule fois avec son URL dans SQLite. Envoi explicitement désactivé, aucun e-mail émis. Preuve synthétique `refit-verification.json`. Les quatre forfaits et 26 options restent inchangés ; aucun nouveau prix ni inclusion commerciale arbitraire.

Vérification intégrée : `npm run check` passe (TypeScript, build, 113 tests), `git diff --check` passe. Revue indépendante : aucun blocage sur ce périmètre ; noms accessibles spécifiques ajoutés aux boutons. Contrôle navigateur après mise en forme du code : menu, boutons, explication Vitrine et contact Refonte conformes, aucune erreur/alerte applicative observée.

Statut de ce compte rendu : vérifications locales ; preuve de publication ajoutée après bascule de la release.


Publication du lot menu/inclusions/refonte : révision `6adfae1ad67f19dee184120fa9eaf87889c36534`, release `20261103T032149Z-6adfae1ad67f`, client `index-D7l4zL1X.js`. Santé HTTPS et empreinte publique confirmées. Dans le navigateur public : contact noir (RGB 17/17/17, texte blanc), cinq entrées du menu, sujet Refonte prérempli, URL facultative, capture Addiction chargée en 2560 × 1440. Mobile 390 × 844 CSS : cinq sous-liens, contact noir, fermeture après choix Vitrine, largeur 375/375 px. Captures `after-public-menu-retina.png`, `after-public-mobile-menu.jpg`, `after-public-agency.jpg`. Aucun formulaire soumis en production. Le lot précédent est terminé et vérifié ; la nouvelle demande de dépliage reste séparée jusqu’à sa validation.


## Dépliage sous le comparatif — lot suivant

La case à cocher du haut est remplacée par un bouton pleine largeur sous le tableau, avec chevron. Le tableau reste natif et unique ; les lignes complémentaires et les aides se déplient en CSS (grille 0fr/1fr, 280 ms), sans mesure JavaScript. La préférence de réduction des animations supprime la transition.

Contrôle local : aucun checkbox dans le comparatif ; 6 lignes accessibles replié, hauteur du tbody détaillé 0 ; ouverture à 420,5 px, aria-hidden=false ; fermeture avec Entrée, retour à 0 et focus conservé. Des transitions de 280 ms ont été observées pendant l’ouverture ; avec réduction du mouvement, aucune animation active. Viewport mobile 390 × 844 CSS : largeur client/document 375/375, bouton 335 × 52, fermeture complète sans lignes vides. Captures locales `details-collapsed-local.jpg` et `details-expanded-local.jpg`.

TypeScript, build et 113 tests passent après ce lot. Les cartes, boutons Configurer, menu et offres précédemment livrés sont conservés. Publication et contrôle public suivis séparément.


Publication du dépliage : révision `7d40317f149868db1606e956a4fcded6d1c0b930`, release `20261103T033748Z-7d40317f1498`, rechargée et contrôlée dans le navigateur public. Zéro case à cocher, bouton sous le tableau, aria-expanded=true et hauteur 420,5 px à l’ouverture, aucune erreur/alerte de console. Capture native `after-public-disclosure-retina.png`. Une session déjà ouverte affichait encore l’ancien client ; le rechargement a bien chargé le nouveau bouton. Aucun formulaire soumis.

## Six cartes, liens directs et léger halo — lots suivants contrôlés dans l’ordre

Navigation/cartes/galerie terminées et vérifiées localement avant l’ajout du halo :

- Quatre créations conservées ; Évolution et Refonte sont deux cartes distinctes et entièrement cliquables, avec motifs CSS propres, sujets et textes de contact différents. Aucune base de prix ni inclusion commerciale ajoutée. Les quatre OfferId restent stables.
- CTA partagés `.plan-cta` sur cartes/comparatif, sans flèche dans Configurer. Vrai survol observé sur le CTA Vitrine : opacité de matière 1, même filtre hue/saturation/luminosité que le comparatif. Aucun ArrowUpRight dans le public.
- Menu Forfaits coloré à l’interaction, six entrées. FAQ à droite avant Nous contacter ; FAQ aussi dans le panneau mobile. Contacts Évolution puis Refonte contrôlés : bons sujets, textes différents, URL facultative, formulaire renouvelé en changeant de service.
- Galerie : dix liens image/nom pointent directement vers leurs cinq sites réels, sans target ; clic effectif DOMTEKNIKA arrivé sur https://domteknika.ch/fr dans le même onglet, puis retour à la galerie. Crédits conservés.
- Mobile 390 × 844 CSS : client/document 375/375 px, menu six entrées et FAQ ; navigation Refonte ferme le panneau. Cartes largeur utile 333 px, aucune largeur excédentaire ; CTA mesurés 175 et 154 px sans texte dépassant. Captures `six-offers-mobile-local.jpg`, `two-services-mobile-local.jpg` et `two-services-local.jpg`.

Comparaison ElevenLabs supplémentaire par l’agent dédié : https://elevenlabs.io/pricing/agents, carte Free réellement observée. Image colorée et grain statiques, révélation 300 ms, texte 150 ms ; aucun déplacement de matière, canvas ou filtre animé constaté, aucune animation vers 500 et 1 000 ms. Mesures `elevenlabs-free-observation.json`. Aucun asset de cette référence n’est copié.

Le halo original studio est ensuite ajouté dans le haut des cartes de création : élément décoratif aria-hidden, opacité 0 vers 0,24 et petit déplacement de 550 ms, texture et recadrage conservés. Échantillons réels `studio-hover-glow.json` : variation de transform pendant le survol, état stabilisé vers 581 ms et zéro animation au repos. Capture `glow-local.jpg`. Pas de boucle, de filtre animé, de suivi de souris ni de nouvelle image.

Revue indépendante : aucun blocage du formulaire, de l’API, du tableau, du focus ou des liens détecté. JSX et catalogue lisibles, textes partagés dans src/content/, guide manuel mis à jour. Vérification intégrée finale : TypeScript, build et 113 tests passants, diff whitespace propre. La préférence de réduction des animations et le fond statique restent en place. Publication finale et contrôle public consignés ci-après après bascule.


## Publication finale vérifiée

Révision applicative `7c5550c67402246a656c534a54d0954fbc2afd9a`, release `20261103T040155Z-7c5550c67402`, client public `index-DGJoTYdQ.js` et archive SHA-256 `7c49eb1894f2c035b7d96431a46d7294c305721a5bf50b55dd6f3b5f776e591d` confirmés. Sauvegarde avant bascule ; états et PID des autres projets identiques, GP Park 200.

Contrôles du navigateur public après chargement complet : quatre créations et deux services distincts ; six entrées de menu avec déclencheur coloré, contact noir et FAQ à droite ; zéro flèche diagonale ou icône dans Configurer ; sujets Évolution/Refonte différents, URL facultative ; liens d’images et titres directement externes dans le même onglet ; filtre 3D montrant Julie Thiam et Tiny Heaven ; six questions pertinentes. Aucun message soumis.

Comparatif ouvert puis fermé au clavier : hauteur complémentaire 420,5 px puis 0, bouton sous le tableau, sans case à cocher. Mobile : largeur client/document 375/375, bouton 335 × 52, menu six entrées avec FAQ et fermeture à la navigation. Halo réel public à opacité 0,24 et transform stable, zéro animation au repos. Aucune erreur/alerte applicative dans les journaux de la visite finale.

Captures publiques réelles, après chargement complet : `final-public-menu-retina.png`, `final-public-cards-retina.png`, `final-public-services-retina.png` (PNG natives 2560 × 1440) ; `final-public-mobile-menu.jpg` et `final-public-mobile-details.jpg`. Le rendu des cartes distinctes a été ouvert et inspecté. Matière, typographie, espacements et états restent cohérents ; les modifications intentionnelles correspondent aux dernières demandes. Aucun écart bloquant constaté sur ce périmètre.

Localhost et onglet local fermés, ports 4173/4174 sans écoute, onglet public conservé. Le code est sur GitHub ; les comptes rendus peuvent être plus récents que la révision applicative en ligne. Prix, destinataire Resend et documents commerciaux restent explicitement reportés. Le présent contrôle ne revendique pas une réception d’e-mail réelle.

final result: passed


## Dernier lot — cartes alignées, sous-menu, FAQ et références

Vérification locale terminée après les corrections explicites de Mathis. Les sections antérieures décrivent leurs versions historiques ; les motifs CSS particuliers d’Évolution/Refonte et le survol coloré du déclencheur sont remplacés par les choix ci-dessous.

- **Source visuelle** : cartes studio déjà approuvées, pas une nouvelle proposition. Avant public : `docs/qa/card-alignment-faq-portfolio/before-public.jpg`. Après local : `aligned-cards-local.jpg`. Les services utilisent maintenant le même composant et la même matière que les quatre créations.
- **Géométrie desktop** : six cartes de 285,75 × 407,25 CSS ; Évolution et Refonte commencent aux colonnes 2 et 3 de la même grille à quatre colonnes. À 1024 px, six cartes de 454,5 × 407,25 CSS sur deux colonnes. À 390 px, six cartes de 335 × 407,25 CSS sur une colonne. Aucun agrandissement artificiel des deux dernières cartes.
- **Typographie et contenu** : Geist/Lucide et trois inclusions par carte conservés. Deux prestations distinctes sur devis, URL facultative et sujet propre dans les contacts. Aucun prix, délai, nombre de clients ou promesse inventé.
- **Matière et animation** : texture source d’origine et halo préexistants conservés sur les quatre créations. Deux variantes colorées pour les services, mêmes CTA et mêmes états de focus. Fond pastel statique inchangé.
- **Menu** : déclencheur neutre (`::before` absent), texture sur chacun des six liens. Survol réel de Connecté : texte blanc, opacité de texture 1 ; focus clavier Vitrine : mêmes états. Touche Fin vers Refonte, Échap ferme et restitue le focus. Captures `menu-offer-hover-local.jpg`, `keyboard-menu-local.jpg`, `mobile-menu-local.jpg`.
- **Comparatif** : libellé « Afficher plus de détails », `aria-expanded=true` à l’ouverture ; « Masquer les détails » à la fermeture. Tableau unique, aucune case à cocher. Réduction du mouvement vérifiée : durée effective 0,00001 s, imposée par la règle globale. Capture `comparison-details-local.jpg`.
- **FAQ** : huit questions et réponses, sources qualitatives Reddit documentées dans `docs/FAQ_RECHERCHE_REDDIT.md`. Frais récurrents, préparation des contenus, autonomie, domaine/hébergement, mobile, site existant, calendrier et référencement. Première réponse dépliée et inspectée ; `faq-local.jpg`.
- **Galerie** : neuf références, filtre 3D = cinq (Julie Thiam, Tiny Heaven, GeoBoss, Satellite Story, Atlante), Vitrine = deux (DOMTEKNIKA, Aéma). Images vérifiées chargées avec leurs dimensions natives. Aperçus GeoBoss/Aéma/Satellite capturés dans l’IAB depuis les vrais sites ; Atlante reprend le poster original. Provenance, SHA et dimensions dans `portfolio-assets.json`.
- **Liens** : image, titre et action des exemples restent de vrais liens dans le même onglet. Atlante porte le badge d’archive et pointe vers la présentation de l’auteur, pas vers un site actif fictif. Ancienne route `/exemples/atlante-3d` testée : arrivée au README GitHub exact dans le même onglet ; `atlante-archive-redirect.jpg`. Suppression du composant d’aperçu/dialogue et de ses styles sans usage.
- **Mobile** : menu déplié avec six offres et FAQ, clic Refonte arrivé au contact contextualisé et fermeture du panneau. Vue galerie et filtres à 390 × 844 CSS, document 375 px sans débordement ; à 1024 × 768, document 1009 px sans débordement. Captures `mobile-home-local.jpg`, `mobile-gallery-local.jpg`, `mobile-refonte-local.jpg`, `tablet-home-local.jpg`. Viewport et émulation de mouvement réinitialisés après contrôle.
- **ElevenLabs** : référence Free examinée dans l’IAB sur `/pricing`, opacité de l’image mesurée jusqu’à 1 avec transition CSS de 300 ms, `transform:none`, `filter:none`. Grain séparé et maintien de la dernière carte survolée observés ; le JSON de chronométrage documente uniquement l’entrée et ses styles, pas tous ces constats. Aucune texture ElevenLabs copiée dans studio. Voir `docs/EFFET_CARTES_ELEVENLABS.md` et `elevenlabs-iab-timeline.json`.
- **Code et validation** : données de service dans `src/content/existing-site.ts`, références/FAQ dans `shared/catalog.ts`, réutilisation du composant de carte, zéro nouvelle dépendance. Revue indépendante ayant repéré puis validé les deux corrections Atlante. `npm run check` final : TypeScript, build et 113 tests passent ; `git diff --check` propre. Aucun formulaire soumis ni e-mail réel émis.

Résultat final : passé. Révision applicative `6133f1e47ab998d59b4b1ecd3682e45fc9ce8020` publiée dans la release `20261103T045550Z-6133f1e47ab9`, client HTTPS `index-uoRXqwKE.js` exactement conforme au build. Santé publique et digest des quatre nouveaux WebP identiques aux fichiers locaux.

Contrôles publics IAB : six cartes de mêmes dimensions et centrage confirmé, survol Refonte, texture sur Connecté dans le sous-menu et déclencheur neutre, neuf références, filtre 3D avec cinq projets et lien d’archive exact, huit FAQ et première réponse dépliée. Mobile 390 × 844 CSS : document/client 375/375 px, six entrées du menu, bouton de détails ouvert et zéro case à cocher. Aucune erreur ni alerte applicative observée. Captures finales : `services-public-retina.png`, `menu-public-retina.png`, `cards-public.jpg`, `faq-public.jpg`, `faq-mobile-public.jpg`, `menu-mobile-public.jpg`, `details-mobile-public.jpg` dans le même dossier de preuves.

Les captures Retina natives PNG conservent 2560 × 1440 pixels pour le viewport desktop habituel de 1280 × 720 CSS ; aucun redimensionnement du navigateur pour améliorer artificiellement le rendu. Le PNG des services a été ouvert et inspecté. Les overrides temporaires ont été réinitialisés, l’onglet local fermé et les ports 4173/4174 vérifiés libres. Seul l’onglet public reste dans l’IAB. Sauvegarde privée avant bascule ; états/PID des autres projets Ubuntu inchangés, GP Park HTTP 200. Aucun formulaire soumis ni e-mail réel envoyé. Les prix et le destinataire Resend restent reportés conformément aux décisions utilisateur.


## Dernière correction — halo visible et deux réponses d’aide au choix

Retour de Mathis : le halo précédent n’était pas suffisamment visible. Le nouveau lot a été terminé et vérifié avant l’ajout des deux FAQ demandé pendant le travail.

- **Avant/après** : `docs/qa/visible-halo/before-public-retina.png` puis `after-local-retina.png`, même carte Connecté, même viewport desktop 1280 × 720 CSS à DPR 2 et même zone de la page. Captures natives PNG 2560 × 1440, sans interpolation. Une différence de quelques pixels de position verticale liée à l’arrivée sur l’ancre ne modifie pas les dimensions des cartes.
- **Aspect** : lueur colorée visible autour du contour ; source et cadrage de la texture conservés, mêmes titres, prix, boutons et inclusions. Halo interne augmenté de 0,24 à 0,55, placé plus à droite pour garder la lecture. Aucune translation de la carte elle-même ni changement des voisins.
- **Animation mesurée** : ombres et filtre de teinte fixes. Opacité extérieure 0→1 en 220 ms, expansion 420 ms ; lumière intérieure en déplacement 620 ms. `hover-timeline.json` contient dix échantillons réels de transformation entre 4 et 629 ms, puis zéro animation active après stabilisation. C’est une mesure de cette visite, pas une garantie universelle de performance.
- **Clavier/mouvement réduit** : focus-visible Connecté confirmé, lueur extérieure 1/intérieure 0,55 et contour de focus de 3 px préservé ; durée réduite effective 0,00001 s. Preuves `focus-reduced-motion.json`, `focus-local.jpg`. Émulation remise à zéro après l’essai.
- **Mobile** : six cartes 335 × 407,25 CSS, document/client 375/375 à viewport 390 px ; aucun débordement. Clic carte Vitrine arrivé au configurateur réel (titre Vitrine, options visibles). `mobile-layout.json`, `mobile-local.jpg`. Viewport temporaire réinitialisé.
- **FAQ** : deux entrées ajoutées en positions 9 et 10, les trois de l’accueil préservées. Questions « Comment savoir quel forfait choisir ? » et « Et si je choisis le mauvais forfait ? ». Panneaux ouverts et réponses inspectées sur ordinateur, puis mauvais choix sur mobile. Aide au choix et réorientation avec le client avant démarrage, sans nouveau tarif, délai ou remboursement promis. Captures `faq-choice-local.jpg`, `faq-correction-local.jpg`, `faq-correction-mobile-local.jpg`. Origine : demande directe de Mathis, distincte de l’étude Reddit.
- **Qualité** : revue CSS puis revue de copie par un agent, aucune anomalie bloquante constatée. `npm run check` : TypeScript, build et 113 tests passent. `git diff --check` propre. Aucune erreur ni alerte applicative observée dans l’IAB.
- **Nom du style** : grainy gradient / dégradé granuleux, source primaire CSS-Tricks consultée et liée dans `docs/EFFET_CARTES_ELEVENLABS.md`. Aucun asset supplémentaire ni dépendance de production.

Résultat final : passé. Révision applicative `8c497b4c5019f55f8c89b29adc256e0f5da437ee`, release `20261103T055310Z-8c497b4c5019` et client HTTPS `index-D32bwwWH.js` conformes au build. Santé publique valide. Dans l’IAB public, halo Connecté à opacités 1/0,55 avec transitions 220/420/620 ms et zéro animation après stabilisation. Capture native PNG 2560 × 1440 `after-public-retina.png` ouverte et inspectée ; métriques dans `public-halo.json`.

Dix FAQ publiques observées ; les deux réponses demandées ont été ouvertes et lues. Captures `faq-choice-public.jpg` et `faq-correction-mobile-public.jpg`. À 390 × 844 CSS, document/client 375/375 sans débordement. Aucune erreur ni alerte applicative observée. Viewport et émulation temporaires réinitialisés ; localhost arrêté, ports 4173/4174 libres. Seul l’onglet public est conservé dans l’IAB. Sauvegarde privée préalable, autres services Ubuntu/PID inchangés et GP Park HTTP 200. Aucun formulaire soumis ni e-mail réel envoyé.


## Dernier correctif — retrait du halo, reflet fixe dans le dégradé

Les essais de halo documentés ci-dessus sont rejetés par Mathis. Le pseudo-élément extérieur et le span `.pricing-card__glow` sont supprimés avec leurs styles. Les six cartes gardent leur géométrie et leur source, le survol de couleur et le focus. Le brillant demandé ensuite est un reflet diagonal fixe dans `.pricing-card__top::after`, avec un fin liseré intérieur ; saturation 1,04 et luminosité 0,94. Aucun déplacement de carte ni de lumière, aucun halo extérieur.

IAB local : `local-hover.json` confirme `halo:none`, `shadow:none`, zéro élément de glow, `cardTransform:none` et texture visible à opacité 1. Capture native 2560 × 1440 `local-retina.png`, inspectée. Au clavier : focus-visible et contour 3 px conservés. Mobile 390 × 844 CSS : document/client 375/375, six cartes et zéro glow ; `mobile-local.jpg`. Dix questions de FAQ restent présentes. Aucune erreur ni alerte applicative observée. Viewport temporaire réinitialisé.

Preuves dans `docs/qa/cards-without-halo/`. Résultat final : passé. `npm run check` après la version finale : TypeScript, build et 113 tests passent ; `git diff --check` propre. Révision `2c9ba4612055e752926c4a7320dc9d3bef37bd17`, release `20261103T064320Z-2c9ba4612055`, client `index-DHpQH5oY.js`, santé HTTPS conformes.

Contrôle public IAB : mêmes valeurs sans halo dans `public-hover.json` ; capture native PNG 2560 × 1440 `public-retina.png` ouverte et inspectée. Mobile public : document/client 375/375, six cartes et zéro glow ; `mobile-public.jpg`. Aucune erreur ni alerte applicative. Viewport réinitialisé et onglet de recherche temporaire fermé. Localhost arrêté, ports 4173/4174 libres. Sauvegarde privée et isolement des autres projets contrôlés par le déploiement. Aucun formulaire soumis ni e-mail réel envoyé.

Après ce correctif, nouvelle inspection ElevenLabs `/pricing` : `elevenlabs-recheck.json` consigne le PNG de couleur, l’image de bruit séparée en overlay et le fondu de 300 ms. Le fichier source Free a été ouvert directement, avec titre confirmant 786 × 600 ; `elevenlabs-source-image.jpg`. Le reflet diagonal STUDIO est notre traitement fixe, distinct de ce mécanisme observé.


## Dernier lot — images inchangées, reflet retiré, bref mouvement du grain

Clarification prioritaire : « nos images sont bien ». Les trois textures colorées sont comparées octet pour octet à Git et conservées, avec sources/cadrages/filtres inchangés. `original-images.json` garde les empreintes. Le reflet diagonal et son liseré sont retirés ; aucun halo extérieur. Le grain ajouté est une couche indépendante, limitée au bloc supérieur et précalculée en WebP pour éviter un filtre SVG à l’interaction.

IAB local : `local-timeline.json` montre dix échantillons réels de 0 à 443 ms. Couleur de 0 à 1 en 300 ms ; grain de 0 à 0,32, quelques changements de translation jusqu’à 350 ms puis transform:none. Matrices de carte et d’image constantes ; aucune animation active après stabilisation. Le fondu s’appuie sur la durée mesurée sur ElevenLabs ; le mouvement du grain est notre implémentation de la demande utilisateur, pas une reproduction revendiquée de leur code.

`interaction-checks.json` confirme l’absence de redémarrage en passant du haut au CTA, la disparition à la sortie et une nouvelle entrée après sortie réelle. Avec mouvement réduit : durée 0,00001 s, grain visible mais immobile et contour de focus 3 px. Mobile 390 × 844 : six cartes de 335 × 407,25, document/client 375/375 sans débordement, grain au repos invisible ; clic Vitrine arrivé au configurateur réel. Dix FAQ conservées. Aucune erreur ni alerte applicative observée. Viewport et émulation réinitialisés.

Capture native PNG 2560 × 1440 `local-retina.png` et mobile `mobile-local.jpg` dans `docs/qa/grain-entry/`. Revue indépendante par lecture sans blocage. `npm run check` final : TypeScript, build et 113 tests passent. `git diff --check` propre. Résultat final : passé. Révision applicative `34aa797bcb9a41004c598808049b675b4c2c789a`, release `20261103T071117Z-34aa797bcb9a` et client `index-68FeVs8c.js` contrôlés en HTTPS. Santé valide ; digest exact des trois textures colorées et du grain. Les trois textures d’origine restent identiques octet pour octet à la version précédente.

IAB public : `public-timeline.json` contient neuf relevés entre 1 et 457 ms. Grain en translation de faible amplitude jusqu’à 352 ms, transform:none à 404 ms puis zéro animation ; image révélée en environ 300 ms, carte immobile. Reflet diagonal et liseré absents, aucun halo. Capture native 2560 × 1440 `public-retina.png` ouverte et inspectée. Mobile : `mobile-public.json`, document/client 375/375 et six cartes, grain invisible au repos après stabilisation ; `mobile-public.jpg`. Aucune erreur ni alerte applicative. Viewport et émulation temporaires réinitialisés ; onglet de rasterisation fermé, seul le site public conservé. Localhost arrêté, ports 4173/4174 libres, autres projets Ubuntu/PID inchangés après sauvegarde préalable. Aucun formulaire soumis ni e-mail réel envoyé.

## Accordéon exclusif et galerie — 3 novembre, publié

Révision `3e740d6`, release `20261103T163209Z-3e740d63a275`. Une seule rubrique d’options ouverte, fermeture possible, choix résumés sous les titres fermés. Les inclusions sont identifiées et comptées ; réouverture et retrait d’une option contrôlés. Galerie conservée, liens externes dans un nouvel onglet avec noopener/noreferrer ; clic DOMTEKNIKA public vérifié, galerie toujours présente et opener nul confirmé par CDP. Six teintes de badges pastel, contraste minimal 5,86:1.

TypeScript/build/113 tests passants. Contrôles IAB publics desktop et 390 × 844 CSS : document/client égaux sur mobile (377/377, scrollbar exclue). Le navigateur possède un zoom de 120 % ; la taille de test a été ajustée pour vérifier la largeur CSS réelle. Les premières captures émises pendant le redimensionnement sont exploratoires ; `public-gallery-final.png` est la capture native finale après rechargement, sans redimensionnement. Aucun formulaire soumis, choix de contrôle publics retirés, ancien brouillon préservé, aucune alerte applicative. Localhost fermé. Preuves dans `docs/qa/accordion-gallery/`.

## Couleurs des forfaits et badge unique — 3 novembre, publié

Dernière clarification appliquée après clôture du lot précédent : un seul badge par référence, texture et variantes identiques aux cartes de forfait, reprises aussi dans les filtres. Les pastels spécifiques sont remplacés. Le filtre actif porte un contour indépendant de sa couleur ; « Tous » reste neutre. Aucun nouveau visuel ni mouvement supplémentaire. « Projet archivé » est conservé dans la description.

Révision `0aeb90d`, release `20261103T164107Z-0aeb90d5a7a8`, client `index-Bdlv6znL.js`. TypeScript/build/113 tests passent. HTTPS et IAB public : neuf références et neuf badges ; filtres 9/2/1/5/2, 36 liens externes conservés. Aucun débordement à 390 × 844 CSS (document/client 377/377), aucune alerte applicative observée. Preuve native finale : `docs/qa/gallery-plan-colors/public-final.png` ; mesures dans le même dossier. Les captures locales faites pendant l’émulation sont exploratoires. Viewport réinitialisé, localhost fermé, autres projets Ubuntu inchangés.

## Filtres, menu mobile et changement de forfait — 3 novembre, publiés

Ordre de la file respecté : filtres blancs avec texture au survol/focus/sélection puis menu mobile noir et accordéon recontrôlé, publication `99f4eaf` vérifiée ; ensuite menu Changer à six entrées et retrait du contour violet Forfaits, publication `db50490` (release `20261103T170055Z-db504905a1d5`, client `index-CPw93N-F.js`). Aucun nouveau prix ou périmètre, aucune image modifiée.

Changer réutilise le DropdownMenu du site : menu de 224 px attaché au bouton, zéro dialogue, quatre créations et deux demandes contextualisées Évolution/Refonte. Les six parcours sont vérifiés localement et les deux sujets de demande en ligne. Options compatibles conservées, Échap rend le focus au bouton. Le focus du header est un trait noir de 2 px ; aucun contour violet. Mobile public 390 × 844 CSS : menu de six entrées dans la largeur du document, 390/390 ; pas de débordement.

TypeScript/build/113 tests passent. HTTPS et client identiques au build, aucune alerte applicative observée, aucun formulaire soumis. Émulation retirée, onglet de contrôle temporaire fermé, onglet public conservé, localhost arrêté et autres projets Ubuntu inchangés. Preuves : `docs/qa/filter-hover-mobile-menu/` et `docs/qa/inline-plan-chooser/`. Capture native finale du menu : `docs/qa/inline-plan-chooser/public-menu.png`. Les contrôles finaux utilisent un onglet intégré séparé pour laisser Mathis tester dans son onglet.

## Carte commune et menu translucide — 3 novembre, publiés

Dernière correction de Mathis : suppression du contour supplémentaire autour de Changer, menu dans la matière du bouton avec transparence et textures au survol ; Évolution/Refonte dans le même dessin de fiche. Les six offres partagent maintenant `SelectedPlanCard` et `project.css`. Sur devis et formulaire contextualisé pour les deux services, un seul H1, aucun sélecteur de sujet redondant. Les images et filtres de la grande carte restent exactement ceux déjà approuvés.

Continuer servait à ouvrir les coordonnées et était affiché en double. Le bouton de la carte est supprimé ; Ajouter mes coordonnées reste après les options sur ordinateur, Mes coordonnées dans la barre mobile. Le parcours et le retour aux options ont été testés avec sélection conservée.

Un débordement du séparateur du menu a été constaté lors du premier contrôle puis corrigé : contenu/client 208/208 dans un menu de 210 px, sans barre horizontale. Fond translucide rgba(22,20,26,.64), flou statique de 12 px limité à la petite surface du menu ouvert ; aucune animation permanente ajoutée. Hover de l’item Évolution vérifié à opacité 1 et focus du déclencheur sans contour, avec soulignement. La capture locale antérieure à la correction est conservée hors de Git dans `.data/qa/`.

Publication `8187d38`, release `20261103T173638Z-8187d38f889b`, client `index-ddtJu-_H.js`. TypeScript/build/113 tests passent. IAB public desktop et mobile 390 × 844 CSS : carte de 350 px au-dessus du formulaire, document/client 390/390 et menu dans la largeur ; aucune alerte applicative observée. HTTPS et client identiques au build, aucun formulaire soumis, localhost fermé, autres projets Ubuntu inchangés. Preuve native finale : `docs/qa/shared-project-cards/public-refonte-glass.png` ; mesures et autres captures dans le même dossier. Onglet temporaire de contrôle fermé, Refonte publique laissée ouverte.
# Retour en haut depuis l’accueil — 12 novembre 2026

Correction locale du logo/nom, des liens Accueil et du nom en pied de page : un clic sur l’URL d’accueil déjà ouverte remonte doucement sans navigation supplémentaire. Le mouvement réduit utilise un défilement instantané. Clics modifiés laissés au lien natif. La fermeture du menu mobile restaure le focus avec `preventScroll` pour ne pas interrompre la remontée.

Navigateur intégré : logo et Accueil sur ordinateur, logo au clavier et au clic sur mobile, menu mobile fermé puis position finale `scrollY=0`. Mouvement réduit émulé : passage immédiat de 1688 à 0 px ; émulation et viewport restaurés. TypeScript, build et 284 tests passent.

Révision `340e503` publiée, release `20261113T011206Z-340e50320037`, client `index-emgLuvKH.js`. En HTTPS : logo et Accueil de 1440 à 0 px sur ordinateur ; logo et menu Accueil de 1688 à 0 px sur mobile. Menu fermé et focus restauré. FAQ → logo rejoint l’accueil en haut. Aucune erreur/alerte console observée. Capture `../outputs/retour-haut-2026-11-12/accueil-public.jpg`. Sauvegarde privée vérifiée, santé et catalogue conformes ; viewport restauré, onglet fermé, localhost arrêté et Tailscale remis à l’arrêt.
# Liens légaux préparés localement — 16 novembre 2026

Serveur de prévisualisation arrêté après contrôle ; ports 4173 et 4174 libres.

Les liens Mentions légales et Confidentialité sont ajoutés au pied de page. Le titre et les métadonnées de `/mentions-legales` utilisent « Mentions légales » ; `/conditions` affiche « Conditions ». Le texte légal définitif reste en attente des identités et rôles des deux micro-entrepreneurs, des coordonnées publiques et de l'hébergeur. Projet de rédaction et sources : `docs/MENTIONS_LEGALES.md`. Aucune publication de ce lot et aucune présentation de `contact@pixelito.dev` comme adresse active : Mathis précise que ce domaine n'est pas encore acheté.

`npm run check` passe : TypeScript, build et 284 tests. Contrôle dans le navigateur intégré à 1 280 × 800 et 320 × 740 : navigation par les deux liens, titres corrects, six cibles du pied de page de 44 px de haut ; sur mobile, largeur du document 305 px pour un viewport de 320 px, sans débordement. Les liens reviennent à la ligne et restent alignés à gauche sur mobile. Métadonnée `noindex, nofollow` conservée pour les pages incomplètes. Aucun avertissement ni erreur console observé. Aucun formulaire soumis, aucune notification envoyée ; données locales isolées dans `/tmp/pixelito-legal-preview-20261116`. Captures : `docs/qa/legal-2026-11-16/footer-desktop-local.jpg` et `footer-mobile-local.jpg`. Viewport restauré et onglets de contrôle fermés.
