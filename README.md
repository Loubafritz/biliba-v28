# BilIbA — CS:Source, Fall Guys 3D XL, Turbo Tacot 3D & Bouée Prout 3D Online (`v28.0`)

> **Plateforme Multi-Jeux WebGL 3D en ligne** — Accès officiel exclusivement sur **`https://loubafritz.github.io/BilIbA/`** (Hub plein écran, invitations d'amis en 1 clic, Défis du jour & Badges déblocables, accès sécurisé, présence en ligne en direct, vérification de version P2P, comptes joueurs sans email synchronisés en temps réel, Classement & Records globaux, Salons Multi P2P Publics & Privés pour les 4 jeux 3D Online !).

- **Version actuelle** : `v28.0` (*Hub plein écran, invitations d'amis 1-clic, Défis & Badges, 8 modes CS:Source dont **Scoutzknivez** & **Cache-Cache (Prop Hunt)**, 13 maps Fall Guys 3D + **Hoop Daisy** / **See Saw XL** / Podium 3D / Boutique Couronnes, 4e circuit **Glace-Néon Nocturne** + Fantôme WR sur Turbo Tacot, comparaison WR live sur Bouée Prout et Mode Perf auto intelligent 2 s.*)
- **Site officiel** : `https://loubafritz.github.io/BilIbA/`
- **Dépôt GitHub** : `Loubafritz/BilIbA`
- **Modules inclus (tous 100 % compatibles avec le Salon Multi P2P de BilIbA)** :
  - **Accès Sécurisé & Domaine Officiel (`#hubDomainGate`, `#hubSecurityGate`)** : exécution restreinte exclusivement à `https://loubafritz.github.io`, accès protégé par authentification chiffrée, mode discret `F9`.
  - **Hub Plein Écran, Comptes Unifiés, Invitations 1-Clic, Défis & Classement Temps Réel (`#hubAcctModal`, `#hubOnlineUsersList`, `#hubLeaderboardPanel`, `#hubChallengesSection`, `#hubInviteToast`, `#hubBannedOverlay`)** : création et connexion par **Pseudo + Mot de passe uniquement (sans email)**, liste en direct des personnes connectées avec bouton **📩 Inviter en 1 clic**, Défis quotidiens & Badges équipables sur les 4 jeux, profil unifié, blocage strict des salons en cas d'écart de version, et synchronisation temps réel (`EventSource` SSE + fallback polling) sans recharger la page.
  - **Vérificateur de MÀJ (`window.HUB_UPDATER`, `#hubUpdateBanner`)** : vérifie automatiquement `version.json` et propose le rechargement instantané vers la dernière version en ligne.
  - **Counter-Strike: Source** : WebGL 2 (fallback WebGL 1) + Shadow Map 2048×2048 PCF 3×3 + Ciel volumétrique + post-processing HDR/Bloom/FXAA/MSAA/Godrays + rigging hiérarchique 3D des armes + fumée de canon, douilles/impacts augmentés, No-Scope (`⚡NS`) & Wallbang (`🧱WB`), MVP enrichis + **8 Modes** dont **🌙 Scoutzknivez** & **📦 Cache-Cache (Prop Hunt)** + détection Perf auto 2 s + Web Audio API + WebRTC P2P (2–8 humains, bots réglables, Free-Cam Spectateur / Caster).
  - **Fall Guys 3D — 13 Grandes Maps XL + Équipes 2v2/Amis + Podium 3D + Boutique Couronnes (`FGWebGL`)** : 13 Épreuves XL dont **5 modes Équipes / Nouveaux** (*Fall Ball*, *Chasse à la Queue*, *Guerre des Dalles*, *Hoop Daisy 2v2*, *See Saw XL*) + Grand Show & Tournoi Équipes + choix libre d'équipe en salon P2P + Podium 3D animé + Boutique Couronnes (6 cosmétiques 3D) + 4 Difficultés dont `💀 Extrême` + toggle `🤖 Bots IA ON/OFF` + physique Client-Autoritaire 60 Hz sans rollback + détection Perf auto 2 s + WebRTC P2P (2–8 humains).
  - **Turbo Tacot 3D Online (`TURBO_TACOT` / `TT_NET`)** : Three.js + Cannon-es Physique 3D en sandbox isolée + **4 Circuits** dont **❄️ Glace-Néon Nocturne** (arches néon cyan/magenta + charge de drift glace) + **Fantôme du Record du Hub** & HUD Δ temps réel + transport WebRTC P2P temps réel (physique locale 120 Hz, zéro rollback, Grand Prix 2–8 joueurs).
  - **Bouée Prout 3D Online (`BOUEE_PROUT` / `BP_NET`)** : Three.js 3D optimisé 60–144 FPS + rochers de *Les Rochers* 100 % passables + **comparaison live au Record du Hub (`#bpWrPill`)** + mode Coop Multi P2P 2–8 joueurs sur la même bouée (prédiction locale 120 Hz + pause Client indépendante).
- **Dernière mise à jour** : `v28.0` (**Hub Plein Écran, Invitations 1-Clic, Défis & Badges, Nouveaux Modes 4 Jeux & Perf Auto 2 s**).

---

## ⚠️ Règles impératives pour la prochaine IA (Contrat de continuité)

Avant toute modification du projet, **respecte strictement ces 7 règles** :

1. **Incrémenter `GAME_VERSION` à chaque modification** :
   - Mettre à jour `const GAME_VERSION = 'vXX.Y';`, `UNLOCKED_TITLE`, `.css-logo-sub`, `#pauseMapLabel`, le sous-titre `#gameHub`, les cartes Hub, le logo `#fgRoot`, `version.json` et `README.md`.
2. **Mettre à jour ce `README.md` et `version.json` à chaque version** :
   - Ajouter une entrée dans le **Journal des versions (Changelog)** sans divulguer aucune information privée (mots de passe, règles internes d'administration, URL de base de données).
3. **Ne JAMAIS écrire de mot de passe ou secret en clair dans `index.html`, `version.json`, `README.md` ou les Releases GitHub** :
   - Conserver le bloc `/*__HUB_LOCK_CFG_START__*/const HUB_LOCK_DEFAULT = { ... };/*__HUB_LOCK_CFG_END__*/` chiffré (PBKDF2-HMAC-SHA256).
4. **Préserver 100 % du Portail Sécurisé, du Hub BilIbA & des 4 Jeux 3D Online** :
   - **Domaine Officiel & Portail Sécurisé (`#hubDomainGate` / `#hubSecurityGate` / `window.HUB_LOCK` / `#hubPwdModal`)** : exécution en ligne uniquement sur `https://loubafritz.github.io`, `<title>` furtif avant déverrouillage, `<body class="hub-locked">`, PBKDF2-HMAC-SHA256, watchdog anti-DevTools sans boucle infinie (`observer.takeRecords()`), blocage anti-bruteforce persistant, et `#bossOverlay` (`z-index: 250000`) au-dessus du portail pour `F9` Discret.
   - **Hub BilIbA (`#gameHub`)** (`window.ACTIVE_GAME = 'hub'`), **layout plein écran**, **invitations d'amis 1-clic (`#hubInviteToast`)**, **Défis & Badges (`#hubChallengesSection`)**, **Compte unifié temps réel (`#hubAcctPill` / `#hubAcctModal` / `#hubBannedOverlay`)**, **Salon Multi P2P partagé** (ne pas appeler `NET.reset()` lors des transitions Hub ↔ CS ↔ Fall Guys ↔ Turbo Tacot ↔ Bouée Prout tant que le salon est actif !), pseudo partagé, toast réseau global (`#globalNetToast`) et `F9` Mode Discret global.
   - **Counter-Strike: Source** : maps ouvertes d'origine (`de_dust2`, `de_mirage`, `de_inferno`, etc.), rigging hiérarchique 3D des armes (`mat4TRS`), fumée de canon, No-Scope (`⚡NS`) & Wallbang (`🧱WB`), MVP enrichis, **8 modes** (dont `scoutz` & `prophunt` Cache-Cache), auto-perf 2 s respectant `gfxUserPinned`, skin Kofi, couronne de Louis, visualiseur de son Fortnite, `F5` 3e personne, surbrillance rouge ennemis, skin aléatoire par défaut, auto-export de profil, clic droit vendre, `Ctrl+Clic` drop, bouclier `Ctrl+D`, viseur AWP, fumigènes opaques, mécaniques utilitaires CS + Molotov, Ping 3D, Killcam, StatTrak™, Éditeur 3D Forge, Spectateur Pro & Free-Cam (`specCasterMode` + `SPEC_CASTER`).
   - **Fall Guys 3D XL** : **13 Épreuves XL** (`course`, `whirligig`, `doordash`, `tiptoe`, `slimeclimb`, `jumpclub`, `hexagone`, `mountain`, `fallball`, `tailtag`, `powerpaint`, `hoopdaisy`, `seesaw`) + Grand Show & Tournoi Équipes 2v2/3v3/4v4, choix libre d'équipe en salon P2P (`TEAM_PREF` / `TEAM_ROSTER`), Podium 3D animé, **Boutique Couronnes (`FG_CROWN_SHOP`)**, auto-perf 2 s respectant `fgStats.gfxPinned`, 4 Difficultés (`chill`, `normal`, `pro`, `extreme`), Physique réelle v22 + Client-Authoritative v24.2 + Moteur Ultra HD v20, 11 skins dont Kofi & Louis, Emotes `1/2/3`, Spectateur live, Multi P2P 2–8 joueurs, Bots IA ON/OFF.
   - **Turbo Tacot 3D Online** : `#ttRoot` (`z-index: 7500`), `#ttBundleData` (`type="text/plain"`, Base64 UTF-8 avec `window.__TT_LS__`, 4e circuit `neonice`, arches néon, Fantôme WR Hub & moteur `window.TT_NET`), `TURBO_TACOT` + `window.TT_BRIDGE` (`onHostInput`, `onHostEvent`, `onClientEvent`, `onClientState`, `onPeerLeft`), routage `NET` (`_tt`, `TT_EVENT`) et `CS_BRIDGE` (`broadcastTtState`, `sendTtInputToHost`).
   - **Bouée Prout 3D Online** : `#bpRoot` (`z-index: 7500`), `#bpBundleData` (`type="text/plain"`, Base64 UTF-8 avec `window.__BP_LS__`, correctif `buildRocks`, badge live WR Hub `#bpWrPill` + moteur `window.BP_NET` 120 Hz + `clientPaused`), `BOUEE_PROUT` + `window.BP_BRIDGE` (`onHostInput`, `onHostEvent`, `onClientEvent`, `onClientState`, `onPeerLeft`), routage `NET` (`_bp`, `BP_EVENT`) et `CS_BRIDGE` (`broadcastBpState`, `sendBpInputToHost`).
5. **Conserver la structure mono-fichier (`index.html`) déployée sur GitHub Pages (`Loubafritz/BilIbA`)**.
6. **Maintenir la parité Solo / Hôte / Client P2P** sur **les 4 jeux** (CS:Source, Fall Guys 3D XL, Turbo Tacot 3D Online et Bouée Prout 3D Online) et le lancement Hub (`HUB_LAUNCH` / `HUB_RETURN`).
7. **Vérifier tous les blocs `<script>` en Node.js** avant de pousser sur `Loubafritz/BilIbA` (syntaxe + bundles Base64 + comportement temps réel des comptes + vérification GitHub Pages `HTTP 200`).

---

## 🔐 Portail Sécurisé & Comptes Temps Réel (`#hubSecurityGate`, `#hubAcctModal`, `#hubBannedOverlay`)

- **Exécution En Ligne Uniquement (`#hubDomainGate`)** : BilIbA fonctionne exclusivement sur `https://loubafritz.github.io/BilIbA/`.
- **Chiffrement PBKDF2-HMAC-SHA256 (10 000 itérations)** : comparaison en temps constant (`ctEqual`), sel aléatoire 128 bits, **zéro mot de passe stocké en clair**.
- **Anti-Bruteforce & Mode Furtif** : avant déverrouillage, `<title>` affiche `Portail Sécurisé — Authentification` et `<body class="hub-locked">` masque intégralement le Hub et les 4 jeux ; 5 tentatives erronées déclenchent un blocage progressif **30 s → 2 min → 5 min**.
- **Synchronisation Temps Réel (`EventSource` SSE + fallback polling)** : toute modification de statut (suspension, suppression, changement de rôle ou de politique d'accès) est appliquée **immédiatement** sur tous les clients connectés sans recharger la page, avec expulsion instantanée hors partie et affichage de l'écran dédié `#hubBannedOverlay`.

---

## 🕹️ Hub BilIbA Unifié (`#gameHub`), Comptes & Salon Multi P2P

- **Compte unifié dans BilIbA (`#hubAcctPill` & `#hubAcctModal`)** : Connexion / Création (Pseudo + Mot de passe sans email) / Profil unifié (ELO CS + Kills + K/D + 👑 Couronnes & 🏅 Qualifications Fall Guys + Records Turbo Tacot & Bouée Prout + Badges débloqués) / Export `.json` / Code `CSSP1` / Import / Auto-Export dossier (`PROFILE_AUTO_SYNC`).
- **Hub Plein Écran, Invitations 1-Clic & Défis/Badges (`#hubChallengesSection`, `#hubInviteToast`)** : interface plein écran sans marges latérales vides, bouton `📩 Inviter` sur chaque joueur en ligne avec toast temps réel (Rejoindre / Refuser), et 6 Défis du jour communs aux 4 jeux qui débloquent des badges équipables visibles dans le profil, la liste en ligne et le Classement.
- **Salon Multi P2P partagé (`.hub-party-panel`)** : Créer un Salon (Public ou Code privé 4 chiffres), Rejoindre, Roster connecté avec badges de rang & ping, Chat du groupe, **alertes de départ/déconnexion temps réel (`LEAVE`, `PEER_LEFT`, `HOST_LEFT`, `beforeunload`, `#globalNetToast`)**. L'Hôte lance **Counter-Strike: Source**, **Fall Guys 3D XL**, **Turbo Tacot 3D Online** ou **Bouée Prout 3D Online** et tous les potes suivent automatiquement (`HUB_LAUNCH` / `HUB_RETURN`) et jouent ensemble sans jamais perdre la room !

### Bridges inter-jeux exposés sur `window`
- **`window.HUB_LOCK`** *(gelé)* : `isUnlocked()`, `lockNow()`, `openPwdModal()`, `onPolicyUpdated()`
- **`window.ACTIVE_GAME`** : `'hub' | 'cs' | 'fallguys' | 'turbotacot' | 'boueeprout'`
- **`window.ARCADE_HUB`** : `openHub(notifyParty)`, `launchCS()`, `launchFallGuys()`, `launchTurboTacot()`, `launchBoueeProut()`, `onHostLaunchedGame(ev)`, `onHostReturnedHub()`, `refreshAll()`, `refreshStats()`, `refreshAccountUI()`, `refreshPartyUI()`, `bumpChallenge(id, n)`, `refreshChallengesUI()`, `onIncomingInvite(inv)`
- **`window.CS_BRIDGE`** : Navigation, Comptes unifiés, Invitations 1-clic (`sendInvite`, `clearMyInvite`, `setAccountBadge`, `showToast`), Salon P2P & Transport Multi (`broadcastHubEvent`, `sendToHostEvent`, `sendToPeerEvent`, `broadcastFgState`, `sendFgInputToHost`, `broadcastTtState`, `sendTtInputToHost`, `broadcastBpState`, `sendBpInputToHost`, `getConnectedPeers`).
- **`window.FG_BRIDGE`** : `{ FG, fgStats, FGSFX, onHostInput, onHostEvent, onClientEvent, onClientState, onPeerLeft }`.
- **`window.TT_BRIDGE`** : `{ TURBO_TACOT, onHostInput, onHostEvent, onClientEvent, onClientState, onPeerLeft }`.
- **`window.BP_BRIDGE`** : `{ BOUEE_PROUT, onHostInput, onHostEvent, onClientEvent, onClientState, onPeerLeft }`.

---

## 🛟 Bouée Prout 3D Online — Parcours Coop Multi P2P (`#bpRoot`, `v28.0`)

- **Base originale 100 % préservée + Correctif des rochers bloquants (`v25.0`) + Zéro Lag & Fix Pause Client (`v25.1`–`v25.2`) + Comparaison WR Live (`v28.0`)** :
  - Dans la section **Les Rochers**, `buildRocks(s)` conserve le slalom fun sur 9 rochers tout en garantissant mathématiquement un **couloir navigable `>= 8,3 m`** sur toute la rivière (vérifié par BFS 2D jusqu'à `7,70 m` de diamètre).
  - **Badge live de comparaison au Record du Hub (`#bpWrPill`)** : affiche le Record BilIbA en cours et ton écart Δ en direct, avec message dédié si tu le bats et progression du défi quotidien.
  - **Physique Client prédite 120 Hz (`BP_NET.stepClientPhysicsStep`)** : le Client simule localement la bouée + réconciliation élastique douce (`1 - Math.exp(-7.5 * dt)`) vers l'Hôte (entrées Client 40 Hz, snapshots Hôte 33 Hz) pour une fluidité identique à l'Hôte !
  - **Pause Client indépendante (`BP_NET.clientPaused`)** : `Échap` ou `P` ouvre/ferme proprement `#pause` côté Client sans jamais se faire écraser par les snapshots de l'Hôte.
- **100 % Compatible avec le Salon Multi P2P de BilIbA** :
  - **En Solo / Local** : 1 à 4 joueurs sur le même clavier ou manettes.
  - **En Coop Multi P2P (2–8 joueurs sur la même bouée !)** : 8 personnages colorés, touches propres (`ZQSD` / Flèches + `Espace` ou manette), Méga Prouts, pseudos 3D flottants (`#bpNameLayer`), bulles haricots, checkpoints et temps records synchronisés (`window.__BP_LS__`).

---

## 🏎️ Turbo Tacot 3D Online — Course de Karts Multi P2P (`#ttRoot`, `v28.0`)

- **100 % Compatible avec la Room de BilIbA** :
  - **En Solo** : Course Simple, Grand Prix **4 circuits**, Contre-la-montre + Fantôme + Records.
  - **En Multi P2P (Hôte + Clients, 2 à 8 joueurs + bots IA ON/OFF)** :
    - Lobby synchronisé, choix Pilote/Kart libre avant départ (`TT_EVENT / PICK_LOADOUT`), Course Simple & Grand Prix Online (`racerKey` par joueur).
    - **Physique Locale Client-Autoritaire 120 Hz & Zéro Rollback (`_tt: 1`)** : chaque Client simule son propre kart localement dans Cannon-es à 120 Hz et envoie sa pose à l'Hôte à 30 Hz.
    - **Pseudos flottants 3D (`#ttNameLayer`)** + résultats finaux et Podium Grand Prix synchronisés.
- **4 Circuits 3D** (*Prairie Pépère*, *Dunes Dorées*, *Col Givré* et **❄️ Glace-Néon Nocturne** avec arches néon cyan/magenta & charge de drift glace accélérée), **Fantôme du Record du Hub (`#ttWrBadge`)** en course avec Δ temps réel, **6 Pilotes & 4 Karts**, `F9` Discret & retour Hub intégré.

---

## 👑 Fall Guys 3D XL — 13 Grandes Maps, Équipes 2v2, Podium 3D & Boutique (`#fgRoot`, Script 2)

- **13 Grandes Épreuves XL (+ Grand Show 5 Manches & Tournoi Équipes 2v2/3v3/4v4)** :
  - *Course Folle XL* (`250 m`), *Tourbillon Géant XL* (`245 m`), *Portes Folles XL* (`225 m`), *Pont de Verre / Tip Toe XL* (`145 m`), *Montée de Slime XL* (`215 m`), *Saut de la Mort XL* (`r = 16,5 m`, 3e poutre en Tryhard/Extrême), *Hex-A-Gone XL* (5 étages = **285 dalles**), *Montagne Couronne XL* (`210 m`), **⚽ Fall Ball** (Foot Géant 2v2+), **🦊 Chasse à la Queue**, **🎨 Guerre des Dalles**, **⭕ Hoop Daisy** (anneaux lumineux 2v2, +1 / Or +5) et **⚖️ See Saw XL** (7 bascules physiques inclinables).
- **Choix libre d'équipe entre amis en salon P2P** (`🔵 Bleus` / `🩷 Roses` / `🎲 Auto`, aperçu en direct dans `#fgTeamRosterLive`), **Podium 3D animé** (Or / Argent / Bronze + Top 3 qui dansent sous les confettis), **🛍️ Boutique Couronnes** (6 cosmétiques 3D rendus sur ton haricot), **4 Difficultés (`Chill`, `Normal`, `Tryhard`, `💀 Extrême`)**, **détection FPS auto 2 s**, **Physique Vrai Fall Guys (`v22.0`)**, **Moteur Ultra HD (`v20.0`)** & **Multi P2P 2–8 joueurs**.

---

## 🔫 Counter-Strike: Source — WebGL 3D Edition (Script 1)

- **9 Maps ouvertes** (`de_dust2`, `de_mirage`, `de_inferno`, `de_aztec`, `fy_iceworld`, `aim_map`, `aim_botz`, `awp_lego_2`, `custom_forge`) + **8 Modes** (`5v5`, `2v2`, `1v1_inf`, `dm`, `gungame`, `zombie`, **`🌙 scoutz` Scoutzknivez** gravité lunaire, **`📦 prophunt` Cache-Cache** avec déguisement en objets 3D).
- **Rigging hiérarchique 3D des armes (`v27.5`)** : zéro dislocation en tir, rechargement, inspection, Karambit, Papillon et Dual Elites (1re & 3e personne).
- **Game Feel & MVP (`v28.0`)** : fumée de canon, douilles/impacts augmentés, détection **No-Scope (`⚡NS`)** & **Wallbang (`🧱WB`)**, raisons **MVP** enrichies (Clutch, Ninja Defuse, Headshots, ACE, Cache-Cache) et **détection Perf auto sur 2 s** (respecte les choix manuels).
- **Forge 3D (`#forgeOverlay`)** & **Spectateur Pro** (Free-Cam `Espace`, X-Ray WebGL `X`, Trajectoires grenades `G`).
- **Mécaniques CS** : Molotov (\$400) + extinction smoke (CS2), Ping 3D (`H`/Clic Milieu), Killcam `0.48×`, 8 Succès & StatTrak™ 3D, Menu d'achat (Clic G acheter, Clic D vendre, `Ctrl+Clic` drop pote), AWP scope, fumigènes opaques, Kofi, Couronne Louis, Visualiseur Fortnite, `F5` 3e personne, surbrillance ennemie rouge, bouclier `Ctrl+D`, Auto-Export profil.

---

## ⌨️ Contrôles globaux

| Contexte / Touche | Action |
| :--- | :--- |
| **Global** : `F9` | Mode Discret (Boss Screen) actif partout (Hub BilIbA, CS, Fall Guys, Turbo Tacot & Bouée Prout) |
| **Bouée Prout 3D Online** : `ZQSD` ou Flèches / `Espace` ou `F` / `Retour arrière` / `Échap` ou `P` / `M` | Se placer autour de la bouée / Prouter (propulsion + Méga Prout coop) / Réapparaître / Pause / Son |
| **Turbo Tacot 3D Online** : `ZQSD` ou Flèches / `Espace` / `E` ou `Maj` / `C` / `R` / `P` ou `Échap` / `M` / `N` | Conduire / Déraper (Mini-Turbo) / Utiliser Objet (`S` = derrière) / Rétroviseur / Respawn piste / Pause / Son / Musique |
| **Fall Guys 3D XL** : `ZQSD` / `Espace` / `Shift` ou `Clic D` ou `Ctrl` / **Maintenir `E` ou `Clic G`** / `1 2 3` / `M` / `Échap` | Courir / Sauter (Jump Buffer) / Plonger (Jump-Dive + Glissade ventre) / Attraper (Hold-Grab + POP) & Rebord / Emotes / Musique / Pause |
| **CS:Source** : `ZQSD` / `Ctrl` / `Espace` / `B` / `F` / `E` / `F1` / `F2` / `H` / `F5` / `²` | Déplacement / Accroupir (`Ctrl+D` bloqué) / Saut / Achat / Inspecter (ou changer d'objet en Cache-Cache) / Utiliser (ou verrouiller en Cache-Cache) / Autobuy / Rebuy / Ping 3D / 3e personne / Console |

---

## 📜 Journal des versions (Changelog)

- **`v28.0` (Actuelle — Hub Plein Écran, Invitations 1-Clic, Défis & Badges, Nouveaux Modes 4 Jeux & Perf Auto 2 s)** :
  - **Hub plein écran & Social** : suppression des marges vides latérales, panneaux CS:Source et Fall Guys élargis, **invitations d'amis en 1 clic (`📩 Inviter`)** avec toast temps réel (`#hubInviteToast`), et **Défis du jour + Badges déblocables** (`#hubChallengesSection`) partagés sur les 4 jeux et affichés dans le profil, la liste en ligne et le Classement.
  - **Counter-Strike: Source** : fumée de canon, limites douilles & impacts augmentées, détection **No-Scope (`⚡NS`)** & **Wallbang (`🧱WB`)**, raisons **MVP** enrichies (Clutch, Ninja Defuse, Headshots, ACE, Cache-Cache), et **2 nouveaux modes** (**🌙 Scoutzknivez** gravité lunaire & **📦 Cache-Cache / Prop Hunt**). *(Les maps ouvertes d'origine sont intégralement conservées.)*
  - **Fall Guys 3D XL** : **2 nouvelles épreuves** (**⭕ Hoop Daisy 2v2** & **⚖️ See Saw XL** — 13 maps au total), **choix libre d'équipe entre amis** en salon P2P (`TEAM_PREF` / `TEAM_ROSTER`), **Podium 3D animé** (Or / Argent / Bronze + Top 3 qui dansent sous les confettis) et **🛍️ Boutique Couronnes** (6 cosmétiques 3D rendus sur ton haricot).
  - **Turbo Tacot 3D & Bouée Prout 3D** : 4e circuit **❄️ Glace-Néon Nocturne** (arches néon cyan/magenta + drift glace) + **Fantôme du Record du Hub** et HUD Δ live (`#ttWrBadge`) sur Turbo Tacot ; **badge live de comparaison au Record du Hub (`#bpWrPill`)** sur Bouée Prout.
  - **Mode Lycée / Perf auto intelligent** : mesure des vrais FPS sur **2 secondes continues** en jeu dans CS:Source et Fall Guys (ne baisse d'un cran que si < 28 FPS constants et respecte toujours les réglages manuels).
- **`v27.5` (Correction Animations Armes CS:Source & Modes Équipes 2v2 Fall Guys)** :
  - **Counter-Strike: Source** : refonte du rigging hiérarchique 3D des armes (`mat4TRS`, 1re & 3e personne) — zéro dislocation en tir, rechargement, inspection, Karambit, Papillon et Dual Elites.
  - **Fall Guys 3D** : ajout de **3 modes en équipe 2v2/3v3/4v4** (*Fall Ball Foot Géant*, *Chasse à la Queue*, *Guerre des Dalles*) + Tournoi Équipes, sélection de format/camp (Auto / Bleu / Rose), ceintures & badges d'équipe et jeu entre amis sans bots.
- **`v27.4` (Joueurs En Ligne, Sécurité de Version & Collisions Boulets Fall Guys)** :
  - **Joueurs « En ligne maintenant » dans le menu de droite** (`#hubOnlineUsersList`, `ACCOUNTS.publishPresence`, `CS_BRIDGE.getOnlineUsers`, flux temps réel SSE) : affiche en direct toutes les personnes connectées sur BilIbA avec leur jeu en cours (`Hub`, `🔫 CS`, `👑 FG`, `🏎️ TT`, `🛟 BP`), badge admin/toi et alerte de version si différente.
  - **Blocage multi entre versions différentes** (`NET.showVersionMismatchError`, `VERSION_MISMATCH`) : impossible de rejoindre ou d'héberger un joueur sur une version différente (salons publics, code privé, signalisation WebRTC et DataChannel `HELLO`/`LOBBY_UPDATE`), avec message d'erreur explicite indiquant les deux versions et déclenchement automatique du vérificateur de MÀJ.
  - **Collisions physiques des boulets dans Fall Guys 3D** (*Montagne Couronne XL* & *Montée de Slime XL*) : simulation sous-steppée contre bumpers, pistons mobiles, piliers/bras de sweepers/hammers/fan4, trampolines, murs latéraux et collisions entre boulets + rotation visuelle réelle et anti-blocage.
- **`v27.3` (Classement & Records Temps Réel dans le Hub)** :
  - **Panneau `🏆 Classement & Records BilIbA` intégré directement dans le Hub** (`#hubLeaderboardPanel`, `ARCADE_HUB.refreshLeaderboardUI`) :
    - **Mur des 4 Records Absolus** (Top ELO CS:Source, Roi Fall Guys, Record Turbo Tacot, Record Bouée Prout) toujours visible en un coup d'œil.
    - **5 onglets de classement** : `🏆 Global` (score unifié sur les 4 jeux), `🔫 CS:Source` (ELO, Kills, K/D, Victoires, HS %), `👑 Fall Guys` (Couronnes & Qualifications), `🏎️ Turbo Tacot` (records des 3 circuits *Prairie Pépère*, *Dunes Dorées*, *Col Givré* + classement joueurs) et `🛟 Bouée Prout` (records Solo 1J / Duo 2J / Squad 3–8J + classement).
  - **Synchronisation automatique en temps réel** des nouveaux scores & chronos (CS, Fall Guys, Turbo Tacot, Bouée Prout) via flux temps réel sans recharger la page, avec exclusion automatique des comptes bannis.
- **`v27.2` (Salons Publics & Privés en Temps Réel, Sans Mot de Passe)** :
  - **Suppression totale des mots de passe de salon** : un simple code à 4 chiffres suffit pour les salons privés.
  - **Choix `🌐 Public` / `🔒 Privé`** à la création du salon + bascule instantanée Public ↔ Privé pour l'Hôte directement depuis le salon actif (`#hubToggleVisBtn`).
  - **Liste temps réel des salons publics ouverts** (`#hubPublicRoomsList`, synchronisée via flux SSE + heartbeat 10 s + suppression auto à la fermeture) avec affichage de l'hôte, du jeu en cours, du nombre de joueurs et bouton **Rejoindre en 1 clic**.
- **`v27.1` (Nouveau Menu d'Accueil BilIbA)** :
  - **Refonte visuelle du menu principal (`#gameHub`)** : barre supérieure compacte (pilule compte, pseudo, boutons icônes responsives), bannières d'état sur une seule ligne (`.hub-strip`), **grille 2×2** des 4 jeux avec couleurs d'accent dédiées et **barre latérale sticky « Salon entre potes »** dotée d'onglets *Créer / Rejoindre* + roster + chat intégrés.
  - Conservation 100 % intacte de toutes les fonctionnalités (Comptes unifiés temps réel, Salon Multi P2P 4 jeux, Portail Sécurisé, Vérificateur de MÀJ, Mode Discret `F9`).
- **`v27.0` (BilIbA + Synchronisation Temps Réel des Comptes & Modération)** :
  - **Renommage intégral en `BilIbA`** : toute l'interface, la documentation, le dépôt GitHub (`Loubafritz/BilIbA`) et le site officiel (`https://loubafritz.github.io/BilIbA/`) portent désormais le nom **BilIbA**.
  - **Application instantanée des bannissements & suppressions de compte** : écoute temps réel (`EventSource` SSE + fallback polling rapide) qui déconnecte immédiatement un compte banni ou supprimé, le sort de toute partie en cours et affiche aussitôt la fenêtre plein écran `#hubBannedOverlay` avec le motif exact — **sans avoir besoin de recharger la page**.
- **`v26.5` (Synchronisation Propre des Comptes)** :
  - Réinitialisation propre de la base de comptes en ligne et amélioration de la cohérence multi-appareils.
- **`v26.4` (Base de Comptes En Ligne)** :
  - Connexion à la base de données temps réel en ligne et synchronisation asynchrone fiable des connexions/inscriptions.
- **`v26.3` (Paramètres d'Accès & Politiques Hub)** :
  - Contrôles dynamiques d'accès au Hub, connexion obligatoire au compte et ouverture/fermeture des inscriptions.
- **`v26.2` (Correctif Chargement En Ligne)** :
  - Suppression d'une boucle microtask du watchdog DOM qui pouvait figer le chargement sur navigateur.
- **`v26.1` (Accès Exclusif En Ligne & Confidentialité)** :
  - Exécution exclusivement en ligne sur `https://loubafritz.github.io`, suppression des exports locaux `index.html` et nettoyage des notes publiques.
- **`v26.0` (Système de Comptes Unifié sans Email)** :
  - Nouveau système de comptes (Pseudo + Mot de passe uniquement, sans email, chiffré) avec profil unifié sur les 4 jeux, gestion avancée des rôles et modération.
- **`v25.2` (Bouée Prout 3D Ultra-Fluide 60–144 FPS + Système de MÀJ Auto)** :
  - Correction critique du lag sur Bouée Prout 3D Online (`BP_NET.init()` déplacé au boot) + optimisations GPU/CPU (ombres 1024, DPR ≤ 1.5, nameplates GPU `translate3d`).
  - Ajout du détecteur automatique de mises à jour (`window.HUB_UPDATER`, `version.json`).
- **`v25.1` (Bouée Prout 3D Zéro Lag 120 Hz + Fix Pause Client + Portail Sécurisé)** :
  - Prédiction physique locale 120 Hz + réconciliation douce + fix blocage menu Pause Client sur Bouée Prout 3D Online.
  - Mise en place du portail d'accès sécurisé au Hub.
- **`v25.0` (4e Jeu : Bouée Prout 3D Online Coop P2P + Correctif des Rochers)** :
  - Intégration de 🛟 Bouée Prout 3D Online (1–4 local ou 2–8 Coop P2P) + fix mathématique des rochers bloquants (`buildRocks`, couloir `>= 8,3 m`).
- **`v24.3`** : Correctif hotfix Turbo Tacot 3D Online Client (`q.sampleIndex` + fallback recherche globale + checkpoints locaux).
- **`v24.2`** : Zéro Rollback sur **Fall Guys 3D** & **Turbo Tacot 3D Online** (Client-Autoritaire 60/120 Hz) + Messages instantanés quand un joueur quitte/se déconnecte + Correctif complet de la Free-Cam Spectateur CS:Source.
- **`v24.1`** : Correctif Caméra Client Turbo Tacot Online + Toggle `🤖 Bots IA ON/OFF` dans Turbo Tacot 3D et Fall Guys 3D.
- **`v24.0`** : Intégration complète du Multi P2P Online dans **Turbo Tacot 3D** compatible avec le Salon du Hub.
- **`v23.0`** : Fall Guys 3D XL Edition (8 Grandes Maps jusqu'à 250 m, Difficulté `💀 Extrême`, 3e poutre Jump Showdown).
- **`v22.0`** : Refonte totale des mouvements & de la physique Fall Guys 3D.
- **`v21.0`** : Intégration de **🏎️ Turbo Tacot 3D** comme 3e jeu 3D complet.
- **`v20.0`** : Fall Guys 3D Ultra HD (Shadow Map 2048×2048, Ciel Volumétrique, ACES Filmic, MSAA/FXAA + Bloom).
- **`v19.0`** : Fall Guys 3D *Roi Absolu* (5 épreuves, 11 Skins 3D, Emotes, Stade TV 3D, Spectateur Amis).
- **`v18.0`** : Textures HD Fall Guys, Salon Multi P2P dans le Hub, Comptes unifiés dans le Hub.
- **`v17.0`** : Hub Multi-Jeux (`#gameHub`) + lancement Fall Guys 3D.
- **`v16.0`** : Éditeur de Map 3D Forge + Mode Spectateur Pro.
- **`v15.0`** : Molotov + extinction smoke, Ping 3D, `de_mirage` + `aim_botz`, Killcam, Achat+Drop, Succès & StatTrak™.
- **`v1.0` → `v14.1`** : Moteur CS:Source WebGL, WebRTC P2P, comptes/ELO, post-processing Ultra HD, AWP, smokes opaques, Kofi, Couronne Louis, Visualiseur Fortnite, `F5` TPS, clic droit vendre.
