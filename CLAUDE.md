# English Flight — consignes pour l'agent

Appli web (PWA, hors ligne) pour apprendre l'anglais **à partir du français**, de A1 à C2. Gratuite, sans compte, sans serveur.
Toute l'interface et les explications sont en **français** ; le contenu à apprendre est en anglais britannique.

## Où travailler
- On modifie uniquement `source/` (voir `source/README.md` : structure, format des leçons et des exercices).
- `index.html`, `sw.js`, `manifest.webmanifest` et `rappel/` à la racine sont **générés** : ne jamais les modifier à la main.
- `dict.json` est généré par `source/build_dict.py` (à relancer seulement si `essentials.txt` ou `dictsrc/` changent).

## Commandes
- Assembler : `python source/build.py` (écrit à la racine du dépôt)
- Tester : `python source/tests/test_app.py` → tout doit être OK avant un commit
- Prévisualiser : `python -m http.server 8000` puis http://localhost:8000
- Publier : `git push origin main` **et** `git push origin main:gh-pages` (le site GitHub Pages est servi depuis `gh-pages`)

## Règles importantes
- **Ne jamais réordonner ni supprimer** les exercices (`q:[...]`), les leçons, les textes (`READS`) ou les cartes (`PH`) existants : les identifiants dépendent de la position et la progression des utilisateurs y est liée. On ajoute **à la fin**.
- Chaque nouvel exercice doit avoir une traduction française (`§traduction` en fin de ligne, ou une entrée dans `TRANS`) et une explication courte et simple.
- En mode « Choix », une seule option doit être correcte : le test le vérifie.
- Contenu neutre et impersonnel (pas de références à la vie privée de l'auteur), compréhensible sans connaissances grammaticales.
- Garder l'appli légère : un seul fichier HTML, pas de framework, pas de dépendance réseau (sauf la page Ressources, signalée « connexion nécessaire »).
- Après une modification : build, tests, puis résumer en français ce qui a changé.
