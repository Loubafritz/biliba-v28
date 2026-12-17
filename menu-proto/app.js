(() => {
  'use strict';

  /* ==================== GAME CATALOG ==================== */
  const GAMES = [
    {
      id: 'cs',
      name: 'Counter-Strike: Source',
      short: 'CS:Source',
      eyebrow: 'FPS Tactique · Multi P2P 2–8',
      desc: '9 cartes classiques ouvertes, 8 modes dont Scoutzknivez et Cache-Cache, forge 3D et salons P2P rapides.',
      tags: ['9 cartes', '8 modes', 'Skin Kofi', 'Multi P2P'],
      categories: ['all', 'p2p', 'fps'],
      stats: [
        { label: 'Modes', val: '8' },
        { label: 'Cartes', val: '9 + Forge' },
        { label: 'Joueurs', val: '1–8' }
      ],
      launchUrl: '../',
      launchLabel: 'Ouvrir dans BilIbA',
      palette: { bgA: '#1d1914', bgB: '#0f1113', tone: '#d99b52', tone2: '#8a6236' },
      sceneType: 'tactical',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="32" r="18"/>
        <circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/>
        <line x1="32" y1="6" x2="32" y2="18"/>
        <line x1="32" y1="46" x2="32" y2="58"/>
        <line x1="6" y1="32" x2="18" y2="32"/>
        <line x1="46" y1="32" x2="58" y2="32"/>
      </svg>`
    },
    {
      id: 'rb',
      name: 'Roulé-Boulé 3D',
      short: 'Roulé-Boulé',
      eyebrow: 'Course d\'obstacles · Nouveau Fall Guys',
      desc: '15 cartes variées, agrippe, plonge, garde-robe gratuite avec skin Kofi 3D et parties jusqu\'à 8 amis en ligne.',
      tags: ['15 cartes', 'Skin Kofi 3D', 'Garde-robe', 'Multi P2P'],
      categories: ['all', 'p2p', 'party'],
      stats: [
        { label: 'Cartes', val: '15' },
        { label: 'Modes', val: '6' },
        { label: 'Joueurs', val: '1–8 + Bots' }
      ],
      launchUrl: '../roule-boule/',
      launchLabel: 'Jouer directement',
      palette: { bgA: '#152229', bgB: '#0f1113', tone: '#38bdf8', tone2: '#f59e0b' },
      sceneType: 'obstacles',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 44h40l-4-22-10 8-6-14-6 14-10-8-4 22z"/>
        <line x1="14" y1="52" x2="50" y2="52"/>
      </svg>`
    },
    {
      id: 'tt',
      name: 'Turbo Tacot 3D',
      short: 'Turbo Tacot',
      eyebrow: 'Kart Arcade · Grand Prix P2P',
      desc: '4 circuits dont Glace-Néon Nocturne, dérapages mini-turbo, objets et fantôme du record du Hub en direct.',
      tags: ['4 circuits', 'Glace-Néon', 'Fantôme WR', 'Multi P2P'],
      categories: ['all', 'p2p', 'party'],
      stats: [
        { label: 'Circuits', val: '4' },
        { label: 'Pilotes', val: '6' },
        { label: 'Physique', val: '120 Hz' }
      ],
      launchUrl: '../',
      launchLabel: 'Ouvrir dans BilIbA',
      palette: { bgA: '#231712', bgB: '#0f1113', tone: '#f97316', tone2: '#38bdf8' },
      sceneType: 'speed',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 40h44l-5-14H22l-5 8h-7z"/>
        <circle cx="20" cy="43" r="6"/>
        <circle cx="46" cy="43" r="6"/>
        <line x1="12" y1="20" x2="26" y2="20"/>
        <line x1="8" y1="27" x2="18" y2="27"/>
      </svg>`
    },
    {
      id: 'bp',
      name: 'Bouée Prout 3D',
      short: 'Bouée Prout',
      eyebrow: 'Coop Rivière · 1 à 8 sur la même bouée',
      desc: 'Poussez la bouée ensemble à coups de Méga Prouts, évitez les rochers et battez le record live du Hub avec Kofi.',
      tags: ['7 zones', 'Skin Kofi 3D', 'Live WR', 'Coop P2P'],
      categories: ['all', 'p2p', 'party'],
      stats: [
        { label: 'Zones', val: '7' },
        { label: 'Coop', val: '1–8 J' },
        { label: 'Record', val: 'Live Δ' }
      ],
      launchUrl: '../',
      launchLabel: 'Ouvrir dans BilIbA',
      palette: { bgA: '#112220', bgB: '#0f1113', tone: '#2dd4bf', tone2: '#fb7185' },
      sceneType: 'river',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="32" r="20"/>
        <circle cx="32" cy="32" r="9"/>
        <line x1="32" y1="12" x2="32" y2="23"/>
        <line x1="32" y1="41" x2="32" y2="52"/>
        <line x1="12" y1="32" x2="23" y2="32"/>
        <line x1="41" y1="32" x2="52" y2="32"/>
      </svg>`
    },
    {
      id: 'bl',
      name: 'Breachline',
      short: 'Breachline',
      eyebrow: 'FPS Tactique · Jeu autonome',
      desc: 'Tir tactique nerveux en 5v5, 2v2, 1v1 ou Deathmatch avec entraînement de visée, bots et salons privés.',
      tags: ['Autonome', '5v5 / 2v2', 'Entraînement', 'Three.js'],
      categories: ['all', 'fps'],
      stats: [
        { label: 'Formats', val: '5v5 · 2v2 · 1v1' },
        { label: 'Moteur', val: 'Three.js' },
        { label: 'Accès', val: 'Direct' }
      ],
      launchUrl: '../breachline/',
      launchLabel: 'Jouer directement',
      palette: { bgA: '#181c22', bgB: '#0f1113', tone: '#94a3b8', tone2: '#e2e8f0' },
      sceneType: 'blueprint',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="32 8 54 20 54 44 32 56 10 44 10 20 32 8"/>
        <polyline points="22 32 30 39 43 24"/>
      </svg>`
    },
    {
      id: 'gm',
      name: 'Guimauves en bagarre',
      short: 'Guimauves',
      eyebrow: 'Bagarre Physique 3D · Solo contre IA',
      desc: 'Personnages mous qui s\'agrippent et se balancent hors de 4 arènes dynamiques, avec skin Kofi par défaut.',
      tags: ['4 arènes', 'Skin Kofi', 'Solo IA', 'Physique'],
      categories: ['all', 'party'],
      stats: [
        { label: 'Arènes', val: '4 + Tournante' },
        { label: 'Adversaires', val: '3 IA' },
        { label: 'Accès', val: 'Direct' }
      ],
      launchUrl: '../guimauves/',
      launchLabel: 'Jouer directement',
      palette: { bgA: '#221c15', bgB: '#0f1113', tone: '#eab308', tone2: '#22c55e' },
      sceneType: 'brawl',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <rect x="14" y="16" width="36" height="34" rx="14"/>
        <circle cx="26" cy="30" r="2.5" fill="currentColor" stroke="none"/>
        <circle cx="38" cy="30" r="2.5" fill="currentColor" stroke="none"/>
        <path d="M26 39c3 3 9 3 12 0"/>
      </svg>`
    }
  ];

  const BADGES = ['Aucun', 'Vétéran', 'Sniper', 'Roi Podium', 'Pilote WR', 'Kofi Team'];

  const MOCK_ONLINE = [
    { name: 'Louis', status: 'Roulé-Boulé 3D', badge: 'Fondateur', color: '#f59e0b' },
    { name: 'Maxime', status: 'CS:Source', badge: 'Sniper', color: '#38bdf8' },
    { name: 'Inès', status: 'Hub', badge: 'Kofi Team', color: '#22c55e' },
    { name: 'Théo', status: 'Turbo Tacot 3D', badge: 'Pilote WR', color: '#f97316' }
  ];

  const MOCK_ROOMS = [
    { code: '3492', host: 'Louis', gameId: 'rb', players: 3, max: 8 },
    { code: '7105', host: 'Maxime', gameId: 'cs', players: 4, max: 8 }
  ];

  const LEADERBOARDS = {
    global: {
      title: 'Classement Global BilIbA', colA: 'Score', colB: 'Spécialité',
      rows: [
        { name: 'Louis', badge: 'Fondateur', a: '2 840 pts', b: 'Roulé-Boulé · CS' },
        { name: 'Maxime', badge: 'Sniper', a: '2 410 pts', b: 'CS:Source 1 340 ELO' },
        { name: 'Inès', badge: 'Kofi Team', a: '2 195 pts', b: '14 victoires RB' },
        { name: 'Théo', badge: 'Pilote WR', a: '1 980 pts', b: '3 records Turbo Tacot' },
        { name: 'Vous', badge: '', a: '1 620 pts', b: 'Progression en cours', me: true }
      ]
    },
    cs: {
      title: 'Counter-Strike: Source', colA: 'ELO', colB: 'K/D · HS%',
      rows: [
        { name: 'Maxime', badge: 'Sniper', a: '1 340', b: '1.84 K/D · 52% HS' },
        { name: 'Louis', badge: 'Fondateur', a: '1 290', b: '1.62 K/D · 47% HS' },
        { name: 'Vous', badge: '', a: '1 040', b: '1.15 K/D · 38% HS', me: true },
        { name: 'Inès', badge: 'Kofi Team', a: '985', b: '1.08 K/D · 41% HS' }
      ]
    },
    rb: {
      title: 'Roulé-Boulé 3D', colA: 'Victoires', colB: 'Qualifications',
      rows: [
        { name: 'Inès', badge: 'Kofi Team', a: '14', b: '52 manches' },
        { name: 'Louis', badge: 'Fondateur', a: '12', b: '49 manches' },
        { name: 'Théo', badge: 'Pilote WR', a: '7', b: '31 manches' },
        { name: 'Vous', badge: '', a: '4', b: '19 manches', me: true }
      ]
    },
    tt: {
      title: 'Turbo Tacot 3D — Glace-Néon', colA: 'Temps', colB: 'Pilote / Kart',
      rows: [
        { name: 'Théo', badge: 'Pilote WR', a: '1:42.18', b: 'Turbo · Glace-Néon' },
        { name: 'Louis', badge: 'Fondateur', a: '1:44.65', b: 'Bolide · Glace-Néon' },
        { name: 'Vous', badge: '', a: '1:49.02', b: 'Classique · Glace-Néon', me: true }
      ]
    },
    bp: {
      title: 'Bouée Prout 3D — Records', colA: 'Chrono', colB: 'Équipage',
      rows: [
        { name: 'Louis & Inès', badge: 'Fondateur', a: '1:18.40', b: 'Duo 2J · 0 crevaison' },
        { name: 'Théo', badge: 'Pilote WR', a: '1:24.12', b: 'Solo 1J · Kofi' },
        { name: 'Vous', badge: '', a: '1:31.55', b: 'Solo 1J · Kofi', me: true }
      ]
    }
  };

  const CHALLENGES = [
    { label: 'Gagner une manche sur Roulé-Boulé 3D', cur: 1, goal: 1 },
    { label: 'Réussir 5 headshots sur CS:Source', cur: 3, goal: 5 },
    { label: 'Terminer un circuit sur Turbo Tacot 3D', cur: 1, goal: 1 },
    { label: 'Finir une descente en Kofi sur Bouée Prout', cur: 0, goal: 1 }
  ];

  /* ==================== PERSISTENT STATE ==================== */
  const STORAGE_KEY = 'biliba_menu_proto_v1';
  const state = {
    view: 'games',
    filter: 'all',
    selectedId: 'cs',
    lbTab: 'global',
    nick: 'Vous',
    badge: 'Kofi Team',
    room: null, // { code, vis: 'public'|'private', gameId, members: [...] }
    chat: [
      { sys: true, text: 'Bienvenue dans le prototype de salon BilIbA.' }
    ]
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.nick) state.nick = String(saved.nick).slice(0, 16);
    if (saved.badge && BADGES.includes(saved.badge)) state.badge = saved.badge;
    if (saved.selectedId && GAMES.some(g => g.id === saved.selectedId)) state.selectedId = saved.selectedId;
  } catch (_) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        nick: state.nick,
        badge: state.badge,
        selectedId: state.selectedId
      }));
    } catch (_) {}
  }

  /* ==================== HELPERS ==================== */
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const getGame = (id) => GAMES.find(g => g.id === id) || GAMES[0];
  const filteredGames = () => state.filter === 'all' ? GAMES : GAMES.filter(g => g.categories.includes(state.filter));

  function toast(msg) {
    const stack = $('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3000);
  }

  /* ==================== VIEW SWITCHING ==================== */
  function setView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + viewName));
    document.querySelectorAll('.nav-tab').forEach(t => {
      const on = t.dataset.view === viewName;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (viewName === 'salon') renderSalon();
    if (viewName === 'ranks') renderRanks();
  }

  /* ==================== HERO & GAME SHELF ==================== */
  function selectGame(id, animate = true) {
    const g = getGame(id);
    state.selectedId = g.id;
    saveState();

    const copy = $('heroCopy');
    if (animate && copy) {
      copy.style.animation = 'none';
      void copy.offsetWidth;
      copy.style.animation = 'fadeSlideUp 0.24s var(--ease)';
    }

    $('heroEyebrow').textContent = g.eyebrow;
    $('heroTitle').textContent = g.name;
    $('heroDesc').textContent = g.desc;
    $('btnPlayLabel').textContent = g.launchLabel;

    $('heroMeta').innerHTML = g.tags
      .map((t, i) => (i > 0 ? '<span class="hero-meta-dot"></span>' : '') + `<span class="hero-meta-item">${esc(t)}</span>`)
      .join('');

    $('heroStatStrip').innerHTML = g.stats
      .map(s => `<div class="hero-stat"><span class="hero-stat-label">${esc(s.label)}</span><span class="hero-stat-val">${esc(s.val)}</span></div>`)
      .join('');

    const hostBtn = $('btnHostForGame');
    if (hostBtn) {
      const canMulti = g.categories.includes('p2p');
      hostBtn.style.display = canMulti ? 'inline-flex' : 'none';
      hostBtn.textContent = state.room ? 'Changer le jeu du salon' : 'Créer un salon';
    }

    document.querySelectorAll('.game-tile').forEach(tile => {
      const on = tile.dataset.id === g.id;
      tile.classList.toggle('selected', on);
      tile.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    canvasScene.setGame(g);
  }

  function renderShelf() {
    const list = filteredGames();
    if (!list.some(g => g.id === state.selectedId) && list.length) {
      state.selectedId = list[0].id;
    }

    $('gameShelf').innerHTML = list.map(g => {
      const isSel = g.id === state.selectedId;
      const badge = g.categories.includes('p2p') ? 'P2P' : 'DIRECT';
      return `
        <button class="game-tile${isSel ? ' selected' : ''}" data-id="${g.id}" aria-pressed="${isSel}">
          <div class="tile-art" style="background: linear-gradient(145deg, ${g.palette.bgA} 0%, ${g.palette.bgB} 100%); color: ${g.palette.tone};">
            ${g.svg}
            <span class="tile-indicator">${badge}</span>
          </div>
          <div class="tile-body">
            <div class="tile-name">${esc(g.short)}</div>
            <div class="tile-sub">${esc(g.tags[0])} · ${esc(g.tags[1])}</div>
          </div>
        </button>`;
    }).join('');

    document.querySelectorAll('.game-tile').forEach(tile => {
      tile.onclick = () => selectGame(tile.dataset.id, true);
      tile.ondblclick = () => launchSelectedGame();
    });

    selectGame(state.selectedId, false);
  }

  function launchSelectedGame(gameOverride) {
    const g = gameOverride || getGame(state.selectedId);
    if (g.launchUrl === '../') {
      toast(`Ouverture de ${g.short} via le Hub BilIbA…`);
    } else {
      toast(`Lancement de ${g.short}…`);
    }
    setTimeout(() => {
      window.location.href = g.launchUrl;
    }, 180);
  }

  /* ==================== SALON PROTOTYPE ==================== */
  function createRoom(gameId) {
    const code = String(1000 + Math.floor(Math.random() * 9000));
    state.room = {
      code,
      vis: 'public',
      gameId: gameId || state.selectedId,
      members: [{ name: state.nick, isHost: true, badge: state.badge }]
    };
    state.chat.push({ sys: true, text: `Salon #${code} créé (${getGame(state.room.gameId).short}).` });
    updateNavPartyBadge();
    renderSalon();
    toast(`Salon #${code} créé`);
  }

  function leaveRoom() {
    if (!state.room) return;
    const old = state.room.code;
    state.room = null;
    state.chat.push({ sys: true, text: `Tu as quitté le salon #${old}.` });
    updateNavPartyBadge();
    renderSalon();
    toast('Tu es revenu en mode Solo');
  }

  function joinRoom(code, hostName, gameId) {
    const clean = String(code || '').replace(/\D/g, '').slice(0, 4);
    if (clean.length !== 4) {
      toast('Entre un code valide à 4 chiffres');
      return;
    }
    state.room = {
      code: clean,
      vis: 'public',
      gameId: gameId || 'rb',
      members: [
        { name: hostName || 'Hôte', isHost: true, badge: 'Hôte' },
        { name: state.nick, isHost: false, badge: state.badge }
      ]
    };
    state.chat.push({ sys: true, text: `Connecté au salon #${clean}.` });
    updateNavPartyBadge();
    renderSalon();
    toast(`Salon #${clean} rejoint`);
  }

  function inviteFriend(name) {
    if (!state.room) {
      createRoom(state.selectedId);
    }
    toast(`Invitation envoyée à ${name} (Salon #${state.room.code})`);
    if (!state.room.members.some(m => m.name === name)) {
      setTimeout(() => {
        if (!state.room) return;
        state.room.members.push({ name, isHost: false, badge: 'En ligne' });
        state.chat.push({ sys: true, text: `${name} a rejoint le salon.` });
        updateNavPartyBadge();
        renderSalon();
        toast(`${name} a rejoint le salon`);
      }, 900);
    }
  }

  function updateNavPartyBadge() {
    const el = $('navPartyCount');
    if (!el) return;
    el.textContent = state.room ? `${state.room.members.length}/8` : 'Solo';
  }

  function renderOnlineList(containerId) {
    const el = $(containerId);
    if (!el) return;
    el.innerHTML = MOCK_ONLINE.map(u => `
      <div class="list-row">
        <div class="row-main">
          <div class="avatar" style="color:${u.color}">${esc(u.name[0])}</div>
          <div style="min-width:0;">
            <div class="row-title">${esc(u.name)}</div>
            <div class="row-sub">${esc(u.status)}</div>
          </div>
        </div>
        <button class="top-btn invite-trigger" data-name="${esc(u.name)}" style="height:30px;padding:0 10px;font-size:12px;">Inviter</button>
      </div>
    `).join('');

    el.querySelectorAll('.invite-trigger').forEach(btn => {
      btn.onclick = () => inviteFriend(btn.dataset.name);
    });
  }

  function renderSalon() {
    const hasRoom = !!state.room;
    $('activeRoomPanel').style.display = hasRoom ? 'block' : 'none';
    $('joinRoomPanel').style.display = hasRoom ? 'none' : 'block';
    $('btnCreateOrLeaveRoom').textContent = hasRoom ? 'Quitter le salon' : 'Créer un salon';

    if (hasRoom) {
      $('roomCodeDisplay').textContent = state.room.code;
      $('btnVisPublic').classList.toggle('active', state.room.vis === 'public');
      $('btnVisPrivate').classList.toggle('active', state.room.vis === 'private');

      const sel = $('roomGameSelect');
      sel.innerHTML = GAMES.filter(g => g.categories.includes('p2p'))
        .map(g => `<option value="${g.id}" ${g.id === state.room.gameId ? 'selected' : ''}>${esc(g.name)}</option>`)
        .join('');

      $('roomMemberCount').textContent = `${state.room.members.length} / 8`;
      $('roomMembersList').innerHTML = state.room.members.map(m => `
        <div class="list-row">
          <div class="row-main">
            <div class="avatar">${esc(m.name[0])}</div>
            <div>
              <div class="row-title">${esc(m.name)}</div>
              <div class="row-sub">${m.isHost ? 'Hôte du salon' : 'Prêt'}</div>
            </div>
          </div>
          ${m.badge && m.badge !== 'Aucun' ? `<span class="chip">${esc(m.badge)}</span>` : ''}
        </div>
      `).join('');
    }

    $('publicRoomsCount').textContent = `${MOCK_ROOMS.length} ouverts`;
    $('publicRoomsList').innerHTML = MOCK_ROOMS.map(r => {
      const g = getGame(r.gameId);
      return `
        <div class="list-row">
          <div class="row-main">
            <div class="avatar mono" style="font-size:11px;width:44px;">#${r.code}</div>
            <div>
              <div class="row-title">${esc(g.short)} · Salon de ${esc(r.host)}</div>
              <div class="row-sub">${r.players} / ${r.max} joueurs</div>
            </div>
          </div>
          <button class="top-btn join-pub-btn" data-code="${r.code}" data-host="${esc(r.host)}" data-game="${r.gameId}" style="height:32px;">Rejoindre</button>
        </div>
      `;
    }).join('');

    document.querySelectorAll('.join-pub-btn').forEach(btn => {
      btn.onclick = () => joinRoom(btn.dataset.code, btn.dataset.host, btn.dataset.game);
    });

    renderOnlineList('salonOnlineList');
    renderChat();
  }

  function renderChat() {
    const log = $('chatLog');
    if (!log) return;
    log.innerHTML = state.chat.map(m =>
      m.sys
        ? `<div class="chat-msg sys">${esc(m.text)}</div>`
        : `<div class="chat-msg"><strong>${esc(m.author)}</strong>${esc(m.text)}</div>`
    ).join('');
    log.scrollTop = log.scrollHeight;
  }

  /* ==================== LEADERBOARD & CHALLENGES ==================== */
  function renderRanks() {
    const data = LEADERBOARDS[state.lbTab] || LEADERBOARDS.global;
    $('lbTitle').textContent = data.title;
    $('lbColA').textContent = data.colA;
    $('lbColB').textContent = data.colB;

    $('lbBody').innerHTML = data.rows.map((r, i) => {
      const displayName = r.me ? state.nick : r.name;
      const b = r.me ? state.badge : r.badge;
      return `
        <tr class="${r.me ? 'me' : ''}">
          <td class="lb-rank">${String(i + 1).padStart(2, '0')}</td>
          <td><strong>${esc(displayName)}</strong>${b && b !== 'Aucun' ? ` <span class="chip" style="margin-left:6px;">${esc(b)}</span>` : ''}</td>
          <td class="mono">${esc(r.a)}</td>
          <td style="color:var(--text-muted);">${esc(r.b)}</td>
        </tr>`;
    }).join('');

    const done = CHALLENGES.filter(c => c.cur >= c.goal).length;
    $('chCountLabel').textContent = `${done} / ${CHALLENGES.length}`;
    $('challengesList').innerHTML = CHALLENGES.map(c => {
      const pct = Math.min(100, Math.round((c.cur / c.goal) * 100));
      return `
        <div class="ch-item">
          <div class="ch-top">
            <span>${esc(c.label)}</span>
            <span class="mono" style="color:${pct === 100 ? 'var(--online)' : 'var(--text-muted)'};">${c.cur}/${c.goal}</span>
          </div>
          <div class="ch-bar"><div class="ch-fill" style="width:${pct}%;background:${pct === 100 ? 'var(--online)' : 'var(--accent)'};"></div></div>
        </div>`;
    }).join('');
  }

  /* ==================== PROCEDURAL HERO CANVAS (ZERO AI IMAGES) ==================== */
  const canvasScene = (() => {
    const cv = $('heroCanvas');
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1;
    let game = GAMES[0];
    let t = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = cv.parentElement.getBoundingClientRect();
      W = Math.max(1, Math.floor(rect.width));
      H = Math.max(1, Math.floor(rect.height));
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawBackground(pal) {
      const grad = ctx.createRadialGradient(W * 0.78, H * 0.36, 20, W * 0.65, H * 0.5, Math.max(W, H) * 0.85);
      grad.addColorStop(0, pal.bgA);
      grad.addColorStop(1, pal.bgB);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    function drawTactical() {
      // Clean isometric architectural planes & subtle warm sunbeam bands
      ctx.save();
      ctx.translate(W * 0.74, H * 0.50);
      const blocks = [
        { x: -120, y: 40, w: 120, h: 110, a: 0.10 },
        { x: 10, y: -30, w: 150, h: 170, a: 0.14 },
        { x: 130, y: 30, w: 105, h: 120, a: 0.08 },
        { x: -40, y: -90, w: 95, h: 80, a: 0.09 }
      ];
      blocks.forEach((b, i) => {
        const dy = Math.sin(t * 0.6 + i * 1.1) * 5;
        ctx.fillStyle = `rgba(217, 155, 82, ${b.a})`;
        ctx.fillRect(b.x, b.y + dy, b.w, b.h);
        ctx.strokeStyle = 'rgba(244, 243, 239, 0.08)';
        ctx.lineWidth = 1;
        ctx.strokeRect(b.x, b.y + dy, b.w, b.h);
      });
      // Subtle minimalist reticle ring
      ctx.strokeStyle = 'rgba(217, 155, 82, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(40, -10, 82 + Math.sin(t * 0.9) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawObstacles() {
      // Smooth floating rounded pills & balance arcs
      ctx.save();
      ctx.translate(W * 0.74, H * 0.48);
      for (let i = 0; i < 6; i++) {
        const ang = t * 0.4 + i * 1.05;
        const x = Math.cos(ang) * (95 + i * 24) - 20;
        const y = Math.sin(ang * 0.85) * (45 + i * 11);
        const r = 18 + (i % 3) * 14;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(56, 189, 248, 0.14)' : 'rgba(245, 158, 11, 0.14)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawSpeed() {
      // Sweeping curved racing arcs
      ctx.save();
      for (let i = 0; i < 7; i++) {
        const offset = (t * 48 + i * 52) % 360;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.18)' : 'rgba(56, 189, 248, 0.14)';
        ctx.lineWidth = 2 + (i % 3);
        ctx.beginPath();
        ctx.arc(W * 0.88, H * 1.12, 160 + offset * 1.35, Math.PI * 1.05, Math.PI * 1.62);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawRiver() {
      // Gentle flowing river curves + concentric ring
      ctx.save();
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(45, 212, 191, 0.16)' : 'rgba(251, 113, 133, 0.12)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = W * 0.35; x <= W + 40; x += 28) {
          const y = H * (0.28 + i * 0.13) + Math.sin(x * 0.008 + t * 1.2 + i) * 20;
          if (x === W * 0.35) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.25)';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(W * 0.78, H * 0.48 + Math.sin(t * 1.4) * 6, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawBlueprint() {
      // Crisp geometric elevation frames (no cliché grid background)
      ctx.save();
      ctx.translate(W * 0.75, H * 0.48);
      for (let i = 0; i < 4; i++) {
        const s = 68 + i * 44;
        ctx.strokeStyle = `rgba(226, 232, 240, ${0.18 - i * 0.03})`;
        ctx.lineWidth = 1.2;
        ctx.save();
        ctx.rotate(t * 0.08 * (i % 2 ? 1 : -1) + i * 0.2);
        ctx.strokeRect(-s / 2, -s / 2, s, s);
        ctx.restore();
      }
      ctx.restore();
    }

    function drawBrawl() {
      // Soft bouncing geometric capsules
      ctx.save();
      ctx.translate(W * 0.74, H * 0.50);
      const cols = ['rgba(34, 197, 94, 0.18)', 'rgba(234, 179, 8, 0.16)', 'rgba(244, 243, 239, 0.12)'];
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 76;
        const y = Math.abs(Math.sin(t * 1.5 + i * 0.9)) * -44 + 24;
        ctx.fillStyle = cols[i % cols.length];
        ctx.beginPath();
        ctx.roundRect(x - 26, y - 34, 52, 68, 24);
        ctx.fill();
      }
      ctx.restore();
    }

    function tick() {
      requestAnimationFrame(tick);
      if (state.view !== 'games') return;
      t += 0.016;
      drawBackground(game.palette);
      if (game.sceneType === 'tactical') drawTactical();
      else if (game.sceneType === 'obstacles') drawObstacles();
      else if (game.sceneType === 'speed') drawSpeed();
      else if (game.sceneType === 'river') drawRiver();
      else if (game.sceneType === 'blueprint') drawBlueprint();
      else drawBrawl();
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(tick);

    return {
      setGame(g) { game = g; }
    };
  })();

  /* ==================== DRAWER, MODAL & BOSS MODE ==================== */
  function toggleDrawer(open) {
    $('drawerBackdrop').classList.toggle('open', open);
    $('onlineDrawer').classList.toggle('open', open);
    if (open) renderOnlineList('drawerOnlineList');
  }

  function openAccountModal() {
    $('modalNickInput').value = state.nick;
    $('badgeChoices').innerHTML = BADGES.map(b =>
      `<button type="button" class="badge-choice${b === state.badge ? ' active' : ''}" data-badge="${esc(b)}">${esc(b)}</button>`
    ).join('');
    $('badgeChoices').querySelectorAll('.badge-choice').forEach(btn => {
      btn.onclick = () => {
        $('badgeChoices').querySelectorAll('.badge-choice').forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
      };
    });
    $('accountBackdrop').classList.add('open');
  }

  function closeAccountModal() {
    $('accountBackdrop').classList.remove('open');
  }

  function toggleBossMode() {
    const el = $('bossScreen');
    const next = !el.classList.contains('open');
    el.classList.toggle('open', next);
    el.setAttribute('aria-hidden', next ? 'false' : 'true');
    document.title = next ? 'Notes de cours — Chapitre 4' : 'BilIbA — Prototype de Menu';
  }

  /* ==================== EVENT BINDINGS ==================== */
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.onclick = () => setView(tab.dataset.view);
  });

  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.onclick = () => {
      state.filter = pill.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === pill));
      renderShelf();
    };
  });

  $('btnPlayGame').onclick = () => launchSelectedGame();
  $('btnHostForGame').onclick = () => {
    if (!state.room) createRoom(state.selectedId);
    else {
      state.room.gameId = state.selectedId;
      toast(`Jeu du salon changé : ${getGame(state.selectedId).short}`);
    }
    setView('salon');
  };

  $('btnCreateOrLeaveRoom').onclick = () => state.room ? leaveRoom() : createRoom(state.selectedId);
  $('btnVisPublic').onclick = () => { if (state.room) { state.room.vis = 'public'; renderSalon(); toast('Salon passé en Public'); } };
  $('btnVisPrivate').onclick = () => { if (state.room) { state.room.vis = 'private'; renderSalon(); toast('Salon passé en Privé'); } };
  $('roomGameSelect').onchange = (e) => {
    if (!state.room) return;
    state.room.gameId = e.target.value;
    toast(`Jeu sélectionné : ${getGame(state.room.gameId).short}`);
  };
  $('btnCopyCode').onclick = () => {
    if (!state.room) return;
    navigator.clipboard?.writeText(state.room.code).catch(() => {});
    toast(`Code #${state.room.code} copié`);
  };
  $('btnLaunchFromRoom').onclick = () => {
    if (!state.room) return;
    launchSelectedGame(getGame(state.room.gameId));
  };
  $('joinForm').onsubmit = (e) => {
    e.preventDefault();
    joinRoom($('joinCodeInput').value);
    $('joinCodeInput').value = '';
  };
  $('chatForm').onsubmit = (e) => {
    e.preventDefault();
    const txt = $('chatInput').value.trim();
    if (!txt) return;
    state.chat.push({ author: state.nick, text: txt });
    $('chatInput').value = '';
    renderChat();
  };

  document.querySelectorAll('#lbTabs .seg-btn').forEach(btn => {
    btn.onclick = () => {
      state.lbTab = btn.dataset.lb;
      document.querySelectorAll('#lbTabs .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderRanks();
    };
  });

  $('nickInput').value = state.nick;
  $('nickInput').oninput = (e) => {
    const val = e.target.value.trim() || 'Vous';
    state.nick = val;
    if (state.room && state.room.members[0]) state.room.members[0].name = val;
    saveState();
  };

  $('btnOnlineDrawer').onclick = () => toggleDrawer(true);
  $('btnCloseDrawer').onclick = () => toggleDrawer(false);
  $('drawerBackdrop').onclick = () => toggleDrawer(false);

  $('btnAccountModal').onclick = openAccountModal;
  $('btnCloseAccount').onclick = closeAccountModal;
  $('btnCancelAccount').onclick = closeAccountModal;
  $('accountBackdrop').onclick = (e) => { if (e.target === $('accountBackdrop')) closeAccountModal(); };
  $('btnSaveAccount').onclick = () => {
    const nick = $('modalNickInput').value.trim() || 'Vous';
    const activeBadge = $('badgeChoices').querySelector('.badge-choice.active');
    state.nick = nick;
    state.badge = activeBadge ? activeBadge.dataset.badge : 'Aucun';
    $('nickInput').value = nick;
    $('accountBtnLabel').textContent = state.badge !== 'Aucun' ? state.badge : 'Profil';
    saveState();
    closeAccountModal();
    if (state.view === 'ranks') renderRanks();
    if (state.view === 'salon') renderSalon();
    toast('Profil mis à jour');
  };

  $('btnBossMode').onclick = toggleBossMode;
  $('btnFullscreen').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  };

  // Native keyboard navigation (Left/Right arrows, Enter, Escape, F9)
  window.addEventListener('keydown', (e) => {
    if (e.code === 'F9') {
      e.preventDefault();
      toggleBossMode();
      return;
    }
    if (e.code === 'Escape') {
      toggleDrawer(false);
      closeAccountModal();
      return;
    }
    const activeTag = document.activeElement && document.activeElement.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
    if (state.view !== 'games') return;

    const list = filteredGames();
    const idx = list.findIndex(g => g.id === state.selectedId);
    if (e.code === 'ArrowRight' && list.length) {
      e.preventDefault();
      selectGame(list[(idx + 1) % list.length].id, true);
    } else if (e.code === 'ArrowLeft' && list.length) {
      e.preventDefault();
      selectGame(list[(idx - 1 + list.length) % list.length].id, true);
    } else if (e.code === 'Enter') {
      e.preventDefault();
      launchSelectedGame();
    }
  });

  /* ==================== INIT ==================== */
  $('accountBtnLabel').textContent = state.badge !== 'Aucun' ? state.badge : 'Profil';
  $('onlineCountLabel').textContent = String(MOCK_ONLINE.length);
  $('salonOnlineCount').textContent = `${MOCK_ONLINE.length} joueurs`;
  updateNavPartyBadge();
  renderShelf();
})();
