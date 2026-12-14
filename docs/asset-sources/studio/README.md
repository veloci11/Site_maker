# Objets flottants de Pixelito

`create.py` modélise les éléments d’interface, les pictogrammes des étapes et ceux des rubriques du configurateur. Les rendus transparents utilisent Cycles et l’éclairage `studio.exr` fourni avec Blender 5.2. Le logo de l’accueil est construit directement en CSS 3D dans `src/pages/public/studio-mark.css`. Le symbole officiel de navigation est indépendant de cette scène.

Pour générer les images depuis la racine du site, lancer Blender en arrière-plan dans une session vide, puis convertir les PNG avec `cwebp`.

```sh
blender --background --factory-startup --python-exit-code 1 --python docs/asset-sources/studio/create.py -- final
for part in arrow check code compose cursor knob message toggle content essentials features launch visibility
do
  cwebp -quiet -q 90 -m 5 -sharp_yuv "docs/asset-sources/studio/final-$part.png" -o "src/assets/studio/$part.webp"
done
```

Le mode `draft` permet de contrôler le cadrage rapidement. Pour refaire un seul objet, donner son nom après le mode. Le curseur `compose` de la première étape est plus profond que `cursor` dans la scène d’accueil. Garder le même cadrage pour `toggle` et `knob`, animés séparément sur le site.
