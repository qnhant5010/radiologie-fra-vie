# Radiologie Français – Académie Médicale

## Démarrer
Ouvrez `index.html` dans un navigateur récent (Chrome, Edge, Safari ou Firefox). Le site utilise des fichiers JavaScript classiques pour ses données, donc il fonctionne sans serveur local ni étape de compilation.

## Fonctions
- Dictionnaire français–vietnamien avec recherche et catégories
- Prononciation française via la synthèse vocale du navigateur (bouton 🔊)
- Modèles pédagogiques de comptes rendus
- Favoris et révision
- Sauvegarde locale dans le navigateur (localStorage)
- Données vocabulaire et modèles typées dans `data.js`
- JavaScript organisé par fonctionnalité (`dictionary.js`, `report.js`, `favorites.js`, `review.js`)

## Publier sur Internet
Ce dossier reste un site statique, sans backend ni étape de compilation.

### GitHub Pages
1. Poussez le dépôt sur GitHub. Le workflow `.github/workflows/pages.yml` déploie automatiquement les changements poussés sur `main`.
2. Dans le dépôt GitHub, ouvrez **Settings → Pages** et sélectionnez **GitHub Actions** comme source de publication.
3. Si le dépôt utilise une branche par défaut autre que `main`, modifiez le filtre de branche dans `.github/workflows/pages.yml`.
4. Pour publier manuellement, ouvrez l'onglet **Actions**, sélectionnez **Deploy static site to GitHub Pages**, puis lancez **Run workflow**.

Après la première publication, GitHub affiche l'URL dans **Settings → Pages** et dans l'exécution réussie du workflow.
