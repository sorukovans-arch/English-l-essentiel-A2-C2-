# English Flight : code source

Ce dossier contient **tout ce qu'il faut pour modifier et republier l'appli**, sans dépendre d'un outil ou d'une IA en particulier.
L'appli publiée (GitHub Pages) est le résultat de ces fichiers : `index.html`, `sw.js`, `manifest.webmanifest`, `dict.json`, les icônes et `rappel/`, à la racine du dépôt.

## Principe

L'appli est **un seul fichier HTML** (`index.html`) qui contient tout : le contenu, le code et le style. Elle fonctionne hors ligne grâce au *service worker* (`sw.js`).
On ne modifie jamais `index.html` à la main : on modifie `source/src/`, puis on lance `build.py`, qui assemble le tout.

```
source/
├── build.py          assemble src/ → index.html, sw.js, manifest, rappels (racine du dépôt)
├── build_dict.py     construit dict.json (dictionnaire hors ligne)
├── parse_fd.py       lecture des fichiers FreeDict
├── essentials.txt    mots essentiels ajoutés au dictionnaire (format : français|anglais)
├── dictsrc/          dictionnaires FreeDict fra-eng / eng-fra (licence GPL-2.0+)
├── icons.py          génère les icônes
├── src/
│   ├── shell.html    squelette HTML + tout le CSS (/*DATA*/ et /*APP*/ sont remplacés au build)
│   ├── app.js        logique principale (écrans, exercices, correction, progression, outils)
│   ├── tools.js      verbes (conjugueur, Verbes éclair), jeux, examen blanc
│   ├── dictee.js     dictées (correction mot à mot, statistiques) et diplômes de niveau
│   ├── conj.js       conjugaison : exercices (Outils) et cours par temps (page Cours, exigés pour le diplôme)
│   ├── data_*.js     le contenu (voir plus bas)
├── tests/test_app.py tests automatiques
└── video/            générateur de la vidéo de présentation
```

## Modifier l'appli (avec Zed, VS Code ou autre)

1. Prérequis : Python 3. Pour les tests : `pip install playwright` puis `python3 -m playwright install chromium`.
2. Modifier un fichier dans `source/src/`.
3. Assembler : `python3 source/build.py`. Pour essayer sans toucher au site : `python3 source/build.py /tmp/essai`.
4. Tester : `python3 source/tests/test_app.py`. Tout doit afficher OK.
5. Essayer dans le navigateur : `python3 -m http.server 8000` à la racine, puis ouvrir http://localhost:8000.
6. Publier : `git add -A && git commit -m "…" && git push`. Le site se met à jour en 1 à 2 minutes.
   Le site est publié depuis la branche `gh-pages` : pousser aussi `git push origin main:gh-pages`, ou régler Pages sur `main` dans les paramètres du dépôt.

Chaque build change le nom du cache dans `sw.js`. Les téléphones récupèrent ainsi la nouvelle version à la prochaine ouverture avec du réseau.

## Où est le contenu ?

L'ordre de chargement est défini dans `build.py` (liste `data`).

| Fichier | Contenu |
|---|---|
| `data_a2b1.js`, `data_b2.js`, `data_c.js` | leçons de base A2 → C2 |
| `data_more.js`, `data_extra.js` | leçons supplémentaires |
| `data_a1.js` | niveau A1, mémos de toutes les leçons, schémas, ajouts divers |
| `data_test.js` | banque du test de niveau (`TESTBANK`) et niveaux (`LEVELS`) |
| `data_trans.js` | traductions françaises affichées après chaque réponse (`TRANS`) |
| `data_read.js`, `data_read2.js` | textes et dialogues « Lire & écouter » (`READS`, `READS2`) |
| `data_verbs.js` | 156 verbes irréguliers (`VERBS2`), verbes réguliers courants, règles de doublement |
| `data_vocab.js`, `data_vocab2.js`, `data_casual.js` | phrases et mots par situation (registre standard / décontracté) ; les thèmes sont déclarés dans `GROUPS` (app.js) |
| `data_res.js` | ressources externes par niveau |
| `data_plus.js`, `data_plus2.js` | v8 : exercices ajoutés à la fin des leçons (`addQ`), 4 leçons de vocabulaire (A1-15, A1-16, A2-14, B1-13), mémos traduits (`MEMOX`), explications détaillées (`XPLUS`) |
| `data_plus3.js`, `data_plus4.js` | v9 : 18 leçons complètes ajoutées en fin de niveau (`addLessons`), de A1 à C2 |
| `data_readen.js` | v10 : questions des textes en anglais (`RQEN`) ; la version française reste affichable |
| `data_dictee2.js` | v9 : 2 dictées de plus par niveau (`DICTEES.push`) |
| `data_dictee.js` | v8 : dictées par niveau (`DICTEES`) ; ne pas changer les `id` (les records y sont liés) |

### Format d'une leçon

```js
{id:"A2-12", lv:"A2", t:"Titre", s:"Sous-titre", m:20,      // m = minutes
 memo:["règle 1","règle 2"],                                  // encadré « à retenir »
 b:[ "#Titre de section", "Paragraphe", "!Astuce (HTML autorisé)",
     "*élément de liste", "=Phrase anglaise|Traduction française",
     "T:col1;col2;col3",                                      // ligne de tableau (la 1re = en-tête)
     "@tl:present" ],                                         // schéma (voir tlSvg dans app.js)
 q:[ "mc|question|réponse|explication|option1;option2;option3|phrase complète§traduction",
     "fill|phrase avec ___|réponse1;réponse2|explication|phrase complète§traduction",
     "fix|phrase fausse|correction1;correction2|explication§traduction",
     "tr|phrase française|traduction1;traduction2|explication",
     "dict||phrase à écrire en écoutant|explication§traduction" ]}
```

L'identifiant d'un exercice est `idLeçon-numéro` (à partir de 1). La progression des utilisateurs est enregistrée avec ces identifiants : **ne pas réordonner ni supprimer** les exercices existants, seulement en ajouter à la fin.

## Données des utilisateurs

Tout reste dans le navigateur (`localStorage`, clés `englishFlight.*`). Il n'y a ni serveur, ni compte, ni statistiques.
Une sauvegarde manuelle (fichier JSON) est proposée dans ⚙️ → Sauvegarde.

## Vidéo de présentation

Dans `video/` : `video.html` (animation pilotée par le temps), `music.py` (musique générée) et `seg.py` (filme la page). Il faut ffmpeg et Playwright.
```
cd source/video && python3 music.py && python3 seg.py 0 1 2 3 4 5 6 7
for i in 0 1 2 3 4 5 6 7; do echo "file 'seg$i.mp4'"; done > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy silent.mp4
ffmpeg -i silent.mp4 -i music.wav -map 0:v -map 1:a -c:v copy -c:a aac -shortest presentation.mp4
```

## Licences

Le dictionnaire provient de FreeDict (GPL-2.0+, voir `LICENCE-dictionnaire.md`). Le reste du code et du contenu n'a pas encore de licence explicite.
