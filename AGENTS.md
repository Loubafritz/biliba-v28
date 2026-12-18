# Règles pour les IA (et humains) qui travaillent sur Biliba

Plusieurs personnes font travailler leur IA sur ce dépôt **en même temps**.
Le danger n°1 : une IA qui part d'une **vieille copie** d'un fichier et la réécrit
par-dessus le travail des autres (jeux effacés, correctifs perdus).
Ces règles sont vérifiées automatiquement par la CI (`Biliba Guard`) : une PR qui
les enfreint ne peut pas être fusionnée.

## 1. Toujours partir de la dernière version de `main`

Avant de commencer **et** avant chaque push :

```bash
git fetch origin main
git merge origin/main
```

- En cas de conflit : **garde le travail des deux côtés**. Ne choisis jamais
  « ma version » en bloc sur `index.html`, `hub/`, `cs-source/` ou `README.md`.
- Ne colle jamais un fichier entier venant d'une conversation, d'un zip ou d'une
  ancienne branche : **relis le fichier actuel** et fais des modifications ciblées.
- Une branche = une PR courte. Fusionne vite, ne garde pas une branche des jours.

## 2. Un nouveau jeu = un nouveau dossier `games/<id>/` (sans toucher au cœur)

- Copie `games/_template/` vers `games/<id>/` (id : minuscules, chiffres, tirets).
- Remplis `games/<id>/game.json` (`"id"` = nom du dossier) et écris le jeu dans
  `games/<id>/index.html` en incluant `../_sdk/biliba-game.js`.
- Le hub le découvre **tout seul** une fois fusionné dans `main` : il ne faut
  **PAS** modifier `index.html`, `hub/hub-controller.js`, `cs-source/cs-engine.js`,
  `hub/style.css`, ni la version du hub. Mode d'emploi : `games/README.md`.
- Tester en local : ouvrir le site avec `?bgdev=<id>` (le jeu apparaît dans le menu).

## 3. Modifier le cœur (hub, salon, CS:Source, jeux historiques)

- Modifications **ciblées** uniquement (jamais de réécriture complète d'un gros fichier).
- Change la version avec l'outil (il met à jour tous les fichiers d'un coup) :
  `node tools/bump-version.js v28.XX "Titre"` puis complète l'entrée du changelog
  dans `README.md`.
- Ne supprime aucun jeu, aucun fichier, aucune entrée de changelog.
  Suppression voulue → l'ajouter dans `tools/allowed-deletions.txt` et l'expliquer.
- Nouveau jeu ajouté au cœur (déconseillé) → l'ajouter dans `tools/protected.json`.

## 4. Avant de pousser / d'ouvrir une PR

```bash
git fetch origin main && git merge origin/main
node tools/biliba-check.js --base origin/main
```

Le contrôle doit afficher ✅. Il vérifie : branche à jour, syntaxe JS de tous les
scripts, versions cohérentes, jeux et blocs protégés toujours présents, fichiers
non supprimés, fichiers cœur non « rétrécis », changelog intact, jeux plugins
valides, aucun secret en clair.

## 5. Sécurité

- **Ne JAMAIS écrire de mot de passe, clé ou secret en clair** dans le dépôt
  (`index.html`, `hub/`, `cs-source/`, `games/`, `version.json`, `README.md`, Releases).
- Garder intact le bloc chiffré `/*__HUB_LOCK_CFG_START__*/ … /*__HUB_LOCK_CFG_END__*/`.
- Pas d'information privée (pseudos réels, emails, URL internes) dans le changelog.

## 6. Le reste du contrat

Les règles détaillées du projet (parité Solo / Hôte / Client, architecture,
jeux à préserver) sont dans `README.md`, section « Contrat de continuité ».
