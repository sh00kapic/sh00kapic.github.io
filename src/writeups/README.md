# Publier un write-up CTF

1. Sur la branche `main`, copie [`_modele.md`](_modele.md) dans ce dossier. Nomme la copie `AAAA-MM-JJ-nom-du-challenge.md`, par exemple `2026-12-11-mon-challenge.md`. Utilise la date de publication et un nom en minuscules sans accents, séparé par des tirets.
2. Mets le titre sur la première ligne avec `# Titre du challenge`. Rédige le reste en Markdown et utilise `##` pour les titres de section. Les blocs de code, tableaux, liens et images sont pris en charge.
3. Pour ajouter une capture, place-la dans `public/assets/writeups/` et utilise un lien comme `![Description de la capture](/assets/writeups/capture.png)`.
4. Enregistre l’article sur `main`. Le déploiement GitHub Pages existant met à jour le site. La rubrique classe les articles du plus récent au plus ancien et donne un lien permanent à chacun.

Pour publier la version anglaise, utilise la même date et le même nom avec le suffixe `.en.md`, par exemple `2026-12-11-mon-challenge.en.md`. Les deux versions partagent le même lien permanent. Si une seule version existe, le site l’affiche dans les deux langues de navigation.

`_modele.md` reste disponible comme brouillon à copier. Pour prévisualiser un article en local, lance `npm ci`, puis `npm run dev` depuis la racine du dépôt.
