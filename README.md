# Arcade Hub 3D — CS:Source, Fall Guys 3D XL, Turbo Tacot 3D & Bouée Prout 3D Online (`v26.1`)

> **Plateforme Multi-Jeux WebGL 3D en ligne** — Accès officiel exclusivement sur **`https://loubafritz.github.io/arcade-hub-3d/`** (protégé par accès sécurisé, comptes joueurs sans email, Salon Multi P2P partagé pour les 4 jeux 3D Online !).

- **Version actuelle** : `v26.1` (*Accès exclusif en ligne sur `https://loubafritz.github.io/arcade-hub-3d/`, améliorations de confidentialité & sécurité du système de comptes.*)
- **Site officiel** : `https://loubafritz.github.io/arcade-hub-3d/`
- **Dépôt GitHub** : `Loubafritz/arcade-hub-3d`
- **Modules inclus (tous 100 % compatibles avec le Salon Multi P2P du Hub)** :
  - **Accès Sécurisé & Domaine Officiel (`#hubDomainGate`, `#hubSecurityGate`)** : exécution restreinte exclusivement à `https://loubafritz.github.io`, accès protégé par authentification chiffrée, mode discret `F9`.
  - **Comptes Joueurs Unifiés (`#hubAcctModal`)** : création et connexion par **Pseudo + Mot de passe uniquement (sans email)**, profil unifié (rang ELO, stats, skins, couronnes) sur les 4 jeux.
  - **Vérificateur de MÀJ (`window.HUB_UPDATER`, `#hubUpdateBanner`)** : vérifie automatiquement `version.json` et propose le rechargement instantané vers la dernière version en ligne.
  - **Counter-Strike: Source** : WebGL 2 (fallback WebGL 1) + Shadow Map 2048×2048 PCF 3×3 + Ciel volumétrique + post-processing HDR/Bloom/FXAA/MSAA/Godrays + Web Audio API + WebRTC P2P (2–8 humains, bots réglables, Free-Cam Spectateur / Caster).
  - **Fall Guys 3D — 8 Grandes Maps XL + Physique Réelle + Ultra HD (`FGWebGL`)** : 8 Épreuves XL jusqu'à 250 m + Grand Show 5 Manches + 4 Difficultés dont `💀 Extrême` + toggle `🤖 Bots IA ON/OFF` + physique Client-Autoritaire 60 Hz sans rollback + WebRTC P2P (2–8 humains).
  - **Turbo Tacot 3D Online (`TURBO_TACOT` / `TT_NET`)** : Three.js + Cannon-es Physique 3D en sandbox isolée + transport WebRTC P2P temps réel (physique locale 120 Hz, zéro rollback, Grand Prix 2–8 joueurs).
  - **Bouée Prout 3D Online (`BOUEE_PROUT` / `BP_NET`)** : Three.js 3D optimisé 60–144 FPS + rochers de *Les Rochers* 100 % passables + mode Coop Multi P2P 2–8 joueurs sur la même bouée (prédiction locale 120 Hz + pause Client indépendante).
- **Dernière mise à jour** : `v26.1` (**Accès exclusif en ligne `loubafritz.github.io` + confidentialité comptes/notes**).

---

## ⚠️ Règles impératives pour la prochaine IA (Contrat de continuité)

Avant toute modification du projet, **respecte strictement ces 8 règles** :

1. **Incrémenter `GAME_VERSION` à chaque modification** :
   - Mettre à jour `const GAME_VERSION = 'vXX.Y';`, `UNLOCKED_TITLE`, `.css-logo-sub`, `#pauseMapLabel`, le sous-titre `#gameHub`, les cartes Hub et le logo `#fgRoot`.
2. **Mettre à jour ce `README.md` à chaque version** :
   - Ajouter une entrée dans le **Journal des versions (Changelog)**, mettre à jour les compteurs et documenter toute nouvelle mécanique, touche ou message P2P.
3. **Ne JAMAIS écrire de mot de passe en clair dans `index.html` ou `README.md`** :
   - Conserver le bloc `/*__HUB_LOCK_CFG_START__*/const HUB_LOCK_DEFAULT = { v: 1, iter: 10000, salt: "...", hash: "..." };/*__HUB_LOCK_CFG_END__*/` unique dans `index.html` (pour l'export 1-clic d'un `index.html` verrouillé personnalisé).
4. **Préserver 100 % du Portail Sécurisé, du Hub Unifié & des 4 Jeux 3D Online** :
   - **Portail Sécurisé (`#hubSecurityGate` / `window.HUB_LOCK` / `#hubPwdModal`)** : `<title>` furtif avant déverrouillage, `<body class="hub-locked">`, PBKDF2-HMAC-SHA256 pur JS compatible `file://`, watchdog anti-DevTools, blocage anti-bruteforce persistant, garde-fous `HUB_LOCK.isUnlocked()` sur tous les lanceurs, et `#bossOverlay` (`z-index: 250000`) au-dessus du portail pour `F9` Discret.
   - **Arcade Hub (`#gameHub`)** (`window.ACTIVE_GAME = 'hub'`), **Compte CS:GO directement accessible dans le Hub (`#hubAcctPill` / `#hubAcctModal`)**, **Salon Multi P2P partagé dans le Hub** (ne pas appeler `NET.reset()` lors des transitions Hub ↔ CS ↔ Fall Guys ↔ Turbo Tacot ↔ Bouée Prout tant que le salon est actif !), pseudo partagé, toast réseau global (`#globalNetToast`) et `F9` Mode Discret global.
   - **Counter-Strike: Source** : skin Kofi, couronne de Louis, visualiseur de son Fortnite, `F5` 3e personne, surbrillance rouge ennemis, skin aléatoire par défaut, auto-export de profil, clic droit vendre, `Ctrl+Clic` drop, bouclier `Ctrl+D`, viseur AWP, fumigènes opaques, mécaniques utilitaires CS + Molotov, Ping 3D, Killcam, StatTrak™, Éditeur 3D Forge, Spectateur Pro & Free-Cam (`specCasterMode` + `SPEC_CASTER`).
   - **Fall Guys 3D XL** : 8 Épreuves XL (`course`, `whirligig`, `doordash`, `tiptoe`, `slimeclimb`, `jumpclub`, `hexagone`, `mountain`) + Grand Show 5 Manches, 4 Difficultés (`chill`, `normal`, `pro`, `extreme`), Physique réelle v22 + Client-Authoritative v24.2 + Moteur Ultra HD v20, 11 skins dont Kofi & Louis, Emotes `1/2/3`, Spectateur live, Multi P2P 2–8 joueurs, Bots IA ON/OFF.
   - **Turbo Tacot 3D Online** : `#ttRoot` (`z-index: 7500`), `#ttBundleData` (`type="text/plain"`, Base64 UTF-8 avec `window.__TT_LS__` ET moteur `window.TT_NET`), `TURBO_TACOT` + `window.TT_BRIDGE` (`onHostInput`, `onHostEvent`, `onClientEvent`, `onClientState`, `onPeerLeft`), routage `NET` (`_tt`, `TT_EVENT`) et `CS_BRIDGE` (`broadcastTtState`, `sendTtInputToHost`).
   - **Bouée Prout 3D Online** : `#bpRoot` (`z-index: 7500`), `#bpBundleData` (`type="text/plain"`, Base64 UTF-8 avec `window.__BP_LS__`, correctif `buildRocks` + moteur `window.BP_NET` 120 Hz + `clientPaused`), `BOUEE_PROUT` + `window.BP_BRIDGE` (`onHostInput`, `onHostEvent`, `onClientEvent`, `onClientState`, `onPeerLeft`), routage `NET` (`_bp`, `BP_EVENT`) et `CS_BRIDGE` (`broadcastBpState`, `sendBpInputToHost`).
5. **Garder le projet 100 % mono-fichier et compatible `file://`** (zéro dépendance externe bloquante, crypto PBKDF2 pur JS sans `crypto.subtle`).
6. **Maintenir la parité Solo / Hôte / Client P2P** sur **les 4 jeux** (CS:Source, Fall Guys 3D XL, Turbo Tacot 3D Online et Bouée Prout 3D Online) et le lancement Hub (`HUB_LAUNCH` / `HUB_RETURN`).
7. **Vérifier tous les blocs `<script>` en Node.js** (syntaxe + bundles Base64 Turbo Tacot & Bouée Prout + BFS rochers + PBKDF2-SHA256 & anti-tamper watchdog).
8. **Livrer en `.zip`** : `counter_strike_source_vXX.Y.zip` contenant `index.html` + `README.md`.

---

## 🔐 Portail Sécurisé & Gestionnaire de Mot de Passe (`#hubSecurityGate`, `#hubPwdModal`, `v25.1`)

- **Chiffrement PBKDF2-HMAC-SHA256 pur JS (10 000 itérations)** : 100 % fonctionnel sur `file://` (sans dépendre de `crypto.subtle`), comparaison en temps constant (`ctEqual`), sel aléatoire 128 bits, **zéro mot de passe stocké en clair**.
- **Mode Furtif & Anti-Contournement DevTools** :
  - Avant déverrouillage, `<title>` affiche `Portail Sécurisé — Authentification` et `<body class="hub-locked">` masque intégralement le Hub et les 4 jeux via `!important`.
  - Un `MutationObserver` + watchdog 250 ms restaure immédiatement `#hubSecurityGate` et `body.hub-locked` en cas de suppression/modification via F12.
  - `window.HUB_LOCK` est gelé (`Object.freeze`, non modifiable/configurable) et tous les lanceurs (`ARCADE_HUB.launch*`, `CS_BRIDGE.enter`, `onHostLaunchedGame`, `keydown`) vérifient `HUB_LOCK.isUnlocked()`.
- **Anti-Bruteforce persistant (`arcade_hub_bf_v1`)** : 5 tentatives erronées déclenchent un blocage progressif **30 s → 2 min → 5 min** conservé même après rechargement de la page.
- **Session 24h optionnelle** : décochée par défaut (re-verrouille dès fermeture/rechargement) ; si cochée, jeton HMAC-SHA256 (`arcade_hub_sess_v1`) automatiquement invalidé dès changement de mot de passe ou clic sur `🔒 Verrouiller`.
- **Gestionnaire intégré (`🔐 Mot de passe` → `#hubPwdModal`)** : exige le mot de passe actuel, propose un indicateur de force, l'enregistrement local (`arcade_hub_lock_v1`), la réinitialisation au MDP intégré, et le **téléchargement en 1 clic d'un nouvel `index.html` autonome verrouillé avec ton propre mot de passe haché** !

---

## 🕹️ Arcade Hub Unifié (`#gameHub`), Comptes CS:GO & Salon Multi P2P

- **Compte CS:GO directement dans le Hub (`#hubAcctPill` & `#hubAcctModal`)** : Connexion / Création / Accès rapide comptes locaux / Profil unifié (ELO CS + Kills + K/D + 👑 Couronnes & 🏅 Qualifications Fall Guys) / Export `.json` / Code `CSSP1` / Import / Auto-Export dossier (`PROFILE_AUTO_SYNC`).
- **Salon Multi P2P partagé dans le Hub (`.hub-party-panel`)** : Créer un Salon (code 4 chiffres + MDP privé optionnel), Rejoindre, Roster connecté avec badges de rang & ping, Chat du groupe, **alertes de départ/déconnexion temps réel (`LEAVE`, `PEER_LEFT`, `HOST_LEFT`, `beforeunload`, `#globalNetToast`)**. L'Hôte lance **Counter-Strike: Source**, **Fall Guys 3D XL**, **Turbo Tacot 3D Online** ou **Bouée Prout 3D Online** et tous les potes suivent automatiquement (`HUB_LAUNCH` / `HUB_RETURN`) et jouent ensemble sans jamais perdre la room !

### Bridges inter-jeux exposés sur `window`
- **`window.HUB_LOCK`** *(gelé)* : `isUnlocked()`, `lockNow()`, `openPwdModal()`
- **`window.ACTIVE_GAME`** : `'hub' | 'cs' | 'fallguys' | 'turbotacot' | 'boueeprout'`
- **`window.ARCADE_HUB`** : `openHub(notifyParty)`, `launchCS()`, `launchFallGuys()`, `launchTurboTacot()`, `launchBoueeProut()`, `onHostLaunchedGame(ev)`, `onHostReturnedHub()`, `refreshAll()`, `refreshStats()`, `refreshAccountUI()`, `refreshPartyUI()`
- **`window.CS_BRIDGE`** : Navigation, Comptes unifiés, Salon P2P & Transport Multi (`broadcastHubEvent`, `sendToHostEvent`, `sendToPeerEvent`, `broadcastFgState`, `sendFgInputToHost`, `broadcastTtState`, `sendTtInputToHost`, `broadcastBpState`, `sendBpInputToHost`, `getConnectedPeers`).
- **`window.FG_BRIDGE`** : `{ FG, fgStats, FGSFX, onHostInput, onHostEvent, onClientEvent, onClientState, onPeerLeft }`.
- **`window.TT_BRIDGE`** : `{ TURBO_TACOT, onHostInput, onHostEvent, onClientEvent, onClientState, onPeerLeft }`.
- **`window.BP_BRIDGE`** : `{ BOUEE_PROUT, onHostInput, onHostEvent, onClientEvent, onClientState, onPeerLeft }`.

---

## 🛟 Bouée Prout 3D Online — Parcours Coop Multi P2P (`#bpRoot`, `v25.1`)

- **Base originale 100 % préservée + Correctif des rochers bloquants (`v25.0`) + Zéro Lag & Fix Pause Client (`v25.1`)** :
  - Dans la section **Les Rochers**, le nouveau `buildRocks(s)` conserve le slalom fun sur 9 rochers tout en garantissant mathématiquement un **couloir navigable `>= 8,3 m`** sur toute la rivière (vérifié par BFS 2D jusqu'à `7,70 m` de diamètre).
  - **Physique Client prédite 120 Hz (`BP_NET.stepClientPhysicsStep`)** : le Client simule localement la bouée (poussée des pets instantanée, courants, tourbillons, pads turbo, murs, rebonds rochers/boules/moulinets) + réconciliation élastique douce (`1 - Math.exp(-7.5 * dt)`) vers l'Hôte (entrées Client 40 Hz, snapshots Hôte 33 Hz) pour une fluidité identique à l'Hôte !
  - **Pause Client indépendante (`BP_NET.clientPaused`)** : appuyer sur `Échap` ou `P` ouvre/ferme proprement `#pause` côté Client sans jamais se faire écraser par les snapshots de l'Hôte (`!$('pause').classList.contains('hidden')`, bouton `Reprendre` toujours fonctionnel).
- **100 % Compatible avec le Salon Multi P2P du Hub** :
  - **En Solo / Local** : identique à l'original (`1`, `2`, `3` ou `4` joueurs en local sur le même clavier ou manettes).
  - **En Coop Multi P2P (2–8 joueurs sur la même bouée !)** : 8 personnages colorés (`Pruneau`, `Moussaka`, `Flageolet`, `Radis`, `Choucroute`, `Cassoulet`, `Brocoli`, `Oignon`), chaque joueur en ligne utilise ses propres touches (`ZQSD` / Flèches + `Espace` ou manette), Méga Prouts, pseudos 3D flottants (`#bpNameLayer`, avec `👑` pour **Louis**), bulles haricots, checkpoints et temps records synchronisés (`window.__BP_LS__`).

---

## 🏎️ Turbo Tacot 3D Online — Course de Karts Multi P2P (`#ttRoot`, `v24.3`)

- **100 % Compatible avec la Room du Menu Arcade** :
  - **En Solo** : 100 % identique à l'original (Course Simple, Grand Prix 3 circuits, Contre-la-montre + Fantôme + Records).
  - **En Multi P2P (Hôte + Clients, 2 à 8 joueurs + bots IA ON/OFF)** :
    - L'Hôte crée le salon dans l'Arcade Hub, les amis rejoignent avec le code à 4 chiffres, puis l'Hôte clique sur **« Lancer Turbo Tacot 3D »** : tout le groupe entre automatiquement dans Turbo Tacot 3D !
    - **Lobby synchronisé** : bandeau bleu/or dans le menu de Turbo Tacot affichant le code du salon et les joueurs connectés. Chaque Client peut librement choisir son **Pilote** (6 persos) et son **Kart** (4 karts) avant le départ (`TT_EVENT / PICK_LOADOUT`) !
    - **Course Simple & Grand Prix Online** : l'Hôte choisit le mode, la difficulté des bots, **Bots IA ON/OFF**, et le circuit, puis lance la course (`LAUNCH_RACE`). Les points du Grand Prix sont suivis par joueur (`racerKey`), donc deux potes peuvent prendre le même pilote sans conflit !
    - **Physique Locale Client-Autoritaire 120 Hz & Zéro Rollback (`_tt: 1`, `v24.2`)** : chaque Client simule son propre kart localement dans Cannon-es à 120 Hz (direction, dérapages mini-turbo, plaques boost, respawn `R` instantanés à 0 ms de latence) et envoie sa pose à l'Hôte à 30 Hz (`x, y, z, vx, vy, vz, h, ma, spd, dd, dl, sv, fl`). L'Hôte ne renvoie jamais d'écrasement de position sur le kart local du Client (zéro rollback !) tout en arbitrant les bots IA, les caisses d'objets, les boulons, les flaques d'huile, les tours et le classement !
    - **Pseudos flottants 3D (`#ttNameLayer`)** : le pseudo Arcade Hub de chaque ami s'affiche au-dessus de son kart (avec `👑` pour **Louis**) + résultats finaux et Podium Grand Prix synchronisés pour toute la room !
- **3 Circuits 3D** (*Prairie Pépère*, *Dunes Dorées*, *Col Givré*), **6 Pilotes & 4 Karts**, bridge `window.__TT_LS__` compatible `file://`, `F9` Discret & retour Hub intégré.

---

## 👑 Fall Guys 3D XL — 8 Grandes Maps, Difficulté Extrême & Ultra HD (`#fgRoot`, Script 2)

- **8 Grandes Épreuves XL (+ Grand Show 5 Manches)** :
  - *Course Folle XL* (`250 m`, 5 zones, tapis inversés, 5 pistons, 3 plateformes mobiles, 3 ponts + 4 Big Yeetus),
  - *Tourbillon Géant XL* (`245 m`, 12 hélices 4 pales `fan4`, plateformes mobiles, mur de 6 pales sur 3 couloirs),
  - *Portes Folles XL* (`225 m`, 9 rangées = 45 portes jusqu'à 1 seule vraie porte + double trampoline),
  - *Pont de Verre / Tip Toe XL* (`145 m`, 60 dalles, tremblement subtil sur fausses dalles, chemin doré garanti & Jump-Dive final),
  - *Montée de Slime XL* (`215 m`, 4 étages, slime qui monte non-stop `slimeRise`, 0 respawn, poutres 2,8 m & 4 boulets),
  - *Saut de la Mort XL* (`r = 16,5 m`, jusqu'à `5,4 rad/s`, **3e poutre** en Tryhard/Extrême),
  - *Hex-A-Gone XL* (5 étages = **285 dalles**, 16 joueurs),
  - *Montagne Couronne XL* (`210 m`, 30 m d'ascension, 10 boulets & Couronne mobile).
- **4 Difficultés (`Chill`, `Normal`, `Tryhard`, `💀 Extrême`)**, **Physique Vrai Fall Guys (`v22.0`)**, **Moteur Ultra HD (`v20.0`)** & **Multi P2P 2–8 joueurs**.

---

## 🔫 Counter-Strike: Source — WebGL 3D Edition (Script 1)

- **9 Maps** (`de_dust2`, `de_mirage`, `de_inferno`, `de_aztec`, `fy_iceworld`, `aim_map`, `aim_botz`, `awp_lego_2`, `custom_forge`) + **6 Modes** (`5v5`, `2v2`, `1v1_inf`, `dm`, `gungame`, `zombie`).
- **Forge 3D (`#forgeOverlay`)** & **Spectateur Pro** (Free-Cam `Espace`, X-Ray WebGL `X`, Trajectoires grenades `G`).
- **Toutes les mécaniques CS préservées** : Molotov (\$400) + extinction smoke (CS2), Ping 3D (`H`/Clic Milieu), Killcam `0.48×`, 8 Succès & StatTrak™ 3D, Menu d'achat (Clic G acheter, Clic D vendre, `Ctrl+Clic` drop pote), AWP scope, fumigènes opaques, Kofi, Couronne Louis, Visualiseur Fortnite, `F5` 3e personne, surbrillance ennemie rouge, bouclier `Ctrl+D`, Auto-Export profil.

---

## ⌨️ Contrôles globaux

| Contexte / Touche | Action |
| :--- | :--- |
| **Global** : `F9` | Mode Discret (Boss Screen) actif partout (Hub, CS, Fall Guys, Turbo Tacot & Bouée Prout) |
| **Bouée Prout 3D Online** : `ZQSD` ou Flèches / `Espace` ou `F` / `Retour arrière` / `Échap` ou `P` / `M` | Se placer autour de la bouée / Prouter (propulsion + Méga Prout coop) / Réapparaître / Pause / Son |
| **Turbo Tacot 3D Online** : `ZQSD` ou Flèches / `Espace` / `E` ou `Maj` / `C` / `R` / `P` ou `Échap` / `M` / `N` | Conduire / Déraper (Mini-Turbo) / Utiliser Objet (`S` = derrière) / Rétroviseur / Respawn piste / Pause / Son / Musique |
| **Fall Guys 3D XL** : `ZQSD` / `Espace` / `Shift` ou `Clic D` ou `Ctrl` / **Maintenir `E` ou `Clic G`** / `1 2 3` / `M` / `Échap` | Courir / Sauter (Jump Buffer) / Plonger (Jump-Dive + Glissade ventre) / Attraper (Hold-Grab + POP) & Rebord / Emotes / Musique / Pause |
| **CS:Source** : `ZQSD` / `Ctrl` / `Espace` / `B` / `F1` / `F2` / `H` / `F5` / `²` | Déplacement / Accroupir (`Ctrl+D` bloqué) / Saut / Achat (Clic D vendre, Ctrl+Clic drop) / Autobuy / Rebuy / Ping 3D / 3e personne / Console |

---

## 📜 Journal des versions (Changelog)

- **`v26.1` (Actuelle — Accès Exclusif En Ligne & Confidentialité)** :
  - **Exécution exclusivement en ligne sur `https://loubafritz.github.io/arcade-hub-3d/`** : suppression des téléchargements locaux `index.html` et blocage strict de l'ouverture en local (`#hubDomainGate`).
  - **Confidentialité renforcée** : nettoyage des notes publiques et de l'interface de création de compte.
- **`v26.0` (Système de Comptes Unifié sans Email)** :
  - Nouveau système de comptes (Pseudo + Mot de passe uniquement, sans email, chiffré) avec profil unifié sur les 4 jeux, gestion avancée des rôles et modération.
- **`v25.2` (Bouée Prout 3D Ultra-Fluide 60–144 FPS + Système de MÀJ Auto)** :
  - Correction critique du lag sur Bouée Prout 3D Online (`BP_NET.init()` déplacé au boot) + optimisations GPU/CPU (ombres 1024, DPR ≤ 1.5, nameplates GPU `translate3d`).
  - Ajout du détecteur automatique de mises à jour (`window.HUB_UPDATER`, `version.json`).
- **`v25.1` (Bouée Prout 3D Zéro Lag 120 Hz + Fix Pause Client + Portail Sécurisé)** :
  - Prédiction physique locale 120 Hz + réconciliation douce + fix blocage menu Pause Client sur Bouée Prout 3D Online.
  - Mise en place du portail d'accès sécurisé au Hub.
- **`v25.0` (4e Jeu : Bouée Prout 3D Online Coop P2P + Correctif des Rochers)** :
  - **Intégration de 🛟 Bouée Prout 3D Online** : embarqué dans l'Arcade Hub (`#bpRoot`, `#bpBundleData`, `BOUEE_PROUT`, `window.BP_BRIDGE`, `window.BP_NET`), 100 % compatible avec le Salon Multi P2P du Hub (`_bp: 1`, `BP_EVENT`, `HUB_LAUNCH 'boueeprout'`). Jouable de **1 à 4 en local** ou de **2 à 8 en Coop Online sur la même bouée** (chaque joueur utilise `ZQSD`/Flèches + `Espace` ou manette, prédiction locale sur le rebord, synchro 30 Hz, Méga Prouts, pseudos 3D flottants, records sauvegardés via `window.__BP_LS__`, `F9` Discret & alertes départ joueur).
  - **Fix mathématique des rochers bloquants (`buildRocks`)** : dans *Les Rochers*, l'ancien placement créait un bouchon infranchissable à `z = -97` (espaces < `6,10 m`). Nouveau slalom de 9 rochers garantissant un couloir navigable `>= 8,3 m` sur toute la rivière (validé par BFS 2D).
- **`v24.3`** : Correctif hotfix Turbo Tacot 3D Online Client (`q.sampleIndex` + fallback recherche globale + checkpoints locaux pour supprimer le ralentissement terre/herbe tout le tour).
- **`v24.2`** : Zéro Rollback sur **Fall Guys 3D** & **Turbo Tacot 3D Online** (Client-Autoritaire 60/120 Hz) + Messages instantanés quand un joueur quitte/se déconnecte (`#globalNetToast`, `LEAVE`, `PEER_LEFT`, `HOST_LEFT`) + Correctif complet de la Free-Cam Spectateur CS:Source (`specCasterMode`, `SPEC_CASTER`, `Espace` = monter, Clic Gauche ne quitte plus, glisser-souris).
- **`v24.1`** : Correctif Caméra Client Turbo Tacot Online (`moveAngle` + `angleDiff` + `spinAngle`) + Toggle `🤖 Bots IA ON/OFF` dans **Turbo Tacot 3D** (`turbo-tacot-bots`, podium 1v1 sécurisé) et **Fall Guys 3D** (`#fgBotsRow`).
- **`v24.0`** : Intégration complète du Multi P2P Online dans **Turbo Tacot 3D** compatible avec le Salon du Menu Arcade Hub (`NET` + `CS_BRIDGE` + `TT_BRIDGE` + `window.TT_NET`, choix Pilote/Kart Client, Course Simple & Grand Prix 2–8 humains + bots, synchro 25 Hz, pseudos 3D flottants, podium synchronisé).
- **`v23.0`** : Fall Guys 3D XL Edition (8 Grandes Maps jusqu'à 250 m, +3 nouvelles épreuves *Tourbillon Géant XL*, *Pont de Verre / Tip Toe XL*, *Montée de Slime XL*, Grand Show 5 manches, Difficulté `💀 Extrême`, 3e poutre Jump Showdown).
- **`v22.0`** : Refonte totale des mouvements & de la physique Fall Guys 3D (pivot/banking, freinage sec, Apex Hang, Jump-Dive 3 phases, Hold-Grab + POP, Ledge Mantle, Ragdoll 360°, Head-Bonk, caméra Spring).
- **`v21.0`** : Intégration de **🏎️ Turbo Tacot 3D** comme 3e jeu 3D complet dans l'Arcade Hub (sandbox `srcdoc` isolée, bridge `localStorage` compatible `file://`, `F9`, retour Hub, records live).
- **`v20.0`** : Fall Guys 3D Ultra HD (Shadow Map 2048×2048 PCF 3×3 doux, Ciel Volumétrique, 12 textures 16× Aniso, ACES Filmic, MSAA 4× / FXAA + Bloom, `#fgGfxRow`).
- **`v19.0`** : Fall Guys 3D *Roi Absolu* (5 épreuves, Trampolines & Boosts, 11 Skins 3D, Emotes `1/2/3`, Stade TV 3D, Particules 3D, Spectateur Amis, audio 3 pistes).
- **`v18.0`** : Textures HD 512×512 Fall Guys, physique blindée sub-steppée, Salon Multi P2P dans le Hub, Fall Guys Multi P2P temps réel, Comptes CS:GO unifiés dans le Hub.
- **`v17.0`** : Arcade Hub Multi-Jeux (`#gameHub`) + lancement Fall Guys 3D (3 manches).
- **`v16.0`** : Éditeur de Map 3D Forge + Mode Spectateur Pro (Free-Cam, X-Ray, trajectoires grenades).
- **`v15.0`** : Molotov + extinction smoke, Ping 3D, `de_mirage` + `aim_botz`, Killcam, Achat+Drop, Succès & StatTrak™.
- **`v1.0` → `v14.1`** : Moteur CS:Source WebGL, WebRTC P2P, comptes/ELO, post-processing Ultra HD, AWP, smokes opaques, Kofi, Couronne Louis, Visualiseur Fortnite, `F5` TPS, clic droit vendre.
