# Objets flottants de Pixelito

`create.py` modélise les éléments d’interface, les pictogrammes des étapes et ceux des rubriques du configurateur. Les rendus transparents utilisent Cycles, la transformation colorimétrique `Khronos PBR Neutral` et l’éclairage `studio.exr` fourni avec Blender 5.2. Le symbole officiel de navigation est indépendant de cette scène.

Le relief du logo est calculé dans le navigateur. Les trois rectangles de `src/lib/studio-geometry.ts` utilisent le repère du SVG de 228 × 217, centré dans un carré de 254 unités. Conserver les trois volumes à chaque instant, y compris au chargement et pendant le glissement de la pastille. La traverse centrale reprend les cinq couleurs de `src/assets/logo-pixelito-symbole.svg`. Vérifier les deux positions du bouton, la mi-course et les inclinaisons extrêmes après toute modification. Maintenir les dimensions de secours dans `src/pages/public/studio-mark.css` en accord avec le maillage.

Pour générer les images depuis la racine du site, lancer Blender en arrière-plan dans une session vide, puis convertir les PNG avec `cwebp`.

```sh
blender --background --factory-startup --python-exit-code 1 --python docs/asset-sources/studio/create.py -- final
for part in arrow check code compose cursor knob message toggle content essentials features launch visibility shield privacy question reply lining letter envelope
do
  cwebp -quiet -q 90 -m 5 -sharp_yuv "docs/asset-sources/studio/final-$part.png" -o "src/assets/studio/$part.webp"
done
```

Le mode `draft` permet de contrôler le cadrage rapidement. Pour refaire un seul objet, donner son nom après le mode. Les PNG de travail restent dans ce dossier. Seuls les rendus utilisés sont exportés en WebP vers `src/assets/studio`.

- Le curseur `compose` conserve sa tranche en titane et son inclinaison modérée. Le curseur d’accueil utilise la même découpe et un biseau teinté aux cinq couleurs de la marque.
- Les profils de `shell` décrivent le retrait du contour, la hauteur et le matériau de chaque tranche. Conserver les faces mates et limiter la bande colorée aux arêtes et aux détails.
- Utiliser la même caméra pour `toggle` et `knob`. La course du bouton suit l’axe projeté du rail. Le pivot du curseur est sa pointe à 20,8 % de la largeur et 13,2 % de la hauteur. Vérifier le contact à 1 240 ms dans `studio-mark.css` après un changement de cadrage.
- Les trois couches `lining`, `letter` et `envelope` partagent la vue `envelope_view`. Conserver tout le transparent autour de chaque objet pour que le courrier passe derrière le rabat.
- Les bulles `question` et `reply` sont composées séparément dans `studio-scenes.css`. Les autres rendus illustrent la sécurité, les données personnelles, les étapes du projet, la confirmation et les rubriques du configurateur.
