/* BilIbA — Arcade Pop Interactive Controller (Thème Clair & Sombre) */
(() => {
  const D = window.BILIBA_DATA;
  const user = D.loadUser();
  const THEME_KEY = 'biliba_arcade_theme';

  const RANK_SETS = {
    global: D.LEADERBOARD,
    cs: [
      { rank: 1, name: 'Louis', badge: 'AWP Pro', wins: 31, score: '6 420' },
      { rank: 2, name: 'Maxime', badge: 'Entry', wins: 24, score: '5 180' },
      { rank: 3, name: 'Vous', badge: 'Kofi Team', wins: 19, score: '4 390', isMe: true },
      { rank: 4, name: 'Inès', badge: 'Clutch', wins: 14, score: '3 720' },
      { rank: 5, name: 'Théo', badge: 'Forge', wins: 11, score: '2 980' }
    ],
    rb: [
      { rank: 1, name: 'Maxime', badge: 'Top Couronne', wins: 28, score: '5 910' },
      { rank: 2, name: 'Vous', badge: 'Kofi Team', wins: 22, score: '4 840', isMe: true },
      { rank: 3, name: 'Louis', badge: 'Agrippeur', wins: 19, score: '4 220' },
      { rank: 4, name: 'Inès', badge: 'Plongeon', wins: 16, score: '3 650' },
      { rank: 5, name: 'Théo', badge: 'Kofi 3D', wins: 12, score: '2 890' }
    ],
    tt: [
      { rank: 1, name: 'Inès', badge: 'Pro Drift', wins: 27, score: '5 640' },
      { rank: 2, name: 'Louis', badge: 'Nitro', wins: 18, score: '4 110' },
      { rank: 3, name: 'Théo', badge: 'Glace-Néon', wins: 15, score: '3 580' },
      { rank: 4, name: 'Vous', badge: 'Kofi Team', wins: 12, score: '3 040', isMe: true },
      { rank: 5, name: 'Maxime', badge: 'Turbo', wins: 9, score: '2 410' }
    ],
    bp: [
      { rank: 1, name: 'Théo', badge: 'Vague Pro', wins: 21, score: '4 720' },
      { rank: 2, name: 'Vous', badge: 'Kofi Team', wins: 16, score: '3 890', isMe: true },
      { rank: 3, name: 'Inès', badge: 'Cascade', wins: 13, score: '3 240' },
      { rank: 4, name: 'Louis', badge: 'Kofi 3D', wins: 10, score: '2 680' },
      { rank: 5, name: 'Maxime', badge: 'Rapides', wins: 8, score: '2 150' }
    ]
  };

  const QUESTS = [
    { title: 'Terminer 1 manche avec le skin Kofi 3D', cur: 1, max: 1 },
    { title: 'Gagner 5 manches sur CS:Source ou Breachline', cur: 3, max: 5 },
    { title: 'Créer ou rejoindre un Salon Express', cur: 1, max: 1 },
    { title: 'Finir dans le Top 3 de Turbo Tacot', cur: 0, max: 1 }
  ];

  const state = {
    view: 'games',
    theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
    filter: 'all',
    rankTab: 'global',
    selectedId: user.selectedId,
    selectedMode: 0,
    nick: user.nick,
    room: null // { code, vis: 'Public'|'Privé', gameId, members: [...], chat: [...] }
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let toastTimer;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ==================== THEME SWITCH (CLAIR / SOMBRE) ==================== */
  function setTheme(theme, silent = false) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    try { localStorage.setItem(THEME_KEY, state.theme); } catch (_) {}

    document.querySelectorAll('[data-theme-set]').forEach(btn => {
      const on = btn.dataset.themeSet === state.theme;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    if (!silent) {
      showToast(state.theme === 'dark' ? 'Thème Sombre activé' : 'Thème Clair activé');
    }
  }

  /* ==================== VIEW SWITCH ==================== */
  function setView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + viewName));
    document.querySelectorAll('.nav-pill[data-view]').forEach(p => {
      const on = p.dataset.view === viewName;
      p.classList.toggle('active', on);
      p.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (viewName === 'ranks') renderRanks();
  }

  /* ==================== SPOTLIGHT & GAME GRID ==================== */
  function filteredGames() {
    return state.filter === 'all' ? D.GAMES : D.GAMES.filter(g => g.categories.includes(state.filter));
  }

  function renderSpotlight() {
    const g = D.getGame(state.selectedId);
    $('spotKicker').textContent = g.eyebrow;
    $('spotKicker').style.background = g.accentSoft;
    $('spotTitle').textContent = g.name;
    $('spotDesc').textContent = g.desc;
    $('btnPlayText').textContent = g.launchLabel;
    $('btnPlay').style.background = g.accent;

    const hostBtn = $('btnQuickHost');
    hostBtn.style.display = g.categories.includes('p2p') ? 'inline-flex' : 'none';
    hostBtn.textContent = state.room ? 'Changer le jeu du salon' : '+ Créer un salon';

    $('spotModes').innerHTML = g.modes.map((m, i) =>
      `<button class="mode-btn${i === state.selectedMode ? ' active' : ''}" data-mi="${i}">${esc(m)}</button>`
    ).join('');

    $('spotModes').querySelectorAll('.mode-btn').forEach(b => {
      b.onclick = () => {
        state.selectedMode = Number(b.dataset.mi);
        renderSpotlight();
      };
    });

    $('spotArt').innerHTML = `${g.artSvg}<span class="spot-live"><span class="live-dot"></span>${g.online} en jeu</span>`;
  }

  function renderGrid() {
    const list = filteredGames();
    if (!list.some(g => g.id === state.selectedId) && list.length) {
      state.selectedId = list[0].id;
      state.selectedMode = 0;
    }

    $('gamesGrid').innerHTML = list.map(g => {
      const on = g.id === state.selectedId;
      return `
        <button class="g-card${on ? ' selected' : ''}" data-id="${g.id}" aria-pressed="${on}">
          <div class="g-thumb">
            ${g.artSvg}
            <span class="g-tag">${g.categories.includes('p2p') ? 'P2P' : 'DIRECT'}</span>
          </div>
          <div class="g-meta">
            <div>
              <div class="g-name">${esc(g.short)}</div>
              <div class="g-sub">${esc(g.genre)}</div>
            </div>
            <span class="g-online">${g.online}</span>
          </div>
        </button>`;
    }).join('');

    $('gamesGrid').querySelectorAll('.g-card').forEach(card => {
      card.onclick = () => {
        state.selectedId = card.dataset.id;
        state.selectedMode = 0;
        D.saveUser({ selectedId: state.selectedId });
        renderGrid();
        renderSpotlight();
      };
      card.ondblclick = () => launchCurrent();
    });
  }

  function launchCurrent(override) {
    const g = override || D.getGame(state.selectedId);
    showToast(`Lancement de ${g.short}…`);
    setTimeout(() => { window.location.href = g.launchUrl; }, 200);
  }

  /* ==================== SALON EXPRESS + MINI-CHAT ==================== */
  function createRoom() {
    if (state.room) {
      state.room.gameId = state.selectedId;
      state.room.chat.push({ sys: true, text: `Jeu changé pour ${D.getGame(state.selectedId).short}.` });
      renderSalon();
      renderSpotlight();
      showToast(`Jeu du salon : ${D.getGame(state.selectedId).short}`);
      return;
    }
    const code = String(1000 + Math.floor(Math.random() * 9000));
    state.room = {
      code,
      vis: 'Public',
      gameId: state.selectedId,
      members: [state.nick + ' (Hôte)'],
      chat: [{ sys: true, text: `Salon #${code} créé (${D.getGame(state.selectedId).short}).` }]
    };
    renderSalon();
    renderSpotlight();
    showToast(`Salon #${code} créé !`);
  }

  function joinRoom(code, host) {
    const c = String(code || '').replace(/\D/g, '').slice(0, 4);
    if (c.length !== 4) {
      showToast('Entre un code à 4 chiffres');
      return;
    }
    state.room = {
      code: c,
      vis: 'Public',
      gameId: state.selectedId,
      members: [host || 'Hôte', state.nick],
      chat: [{ sys: true, text: `Connecté au salon #${c}.` }]
    };
    renderSalon();
    renderSpotlight();
    showToast(`Salon #${c} rejoint !`);
  }

  function renderSalon() {
    if (!state.room) {
      $('salonBadge').textContent = 'Solo';
      $('salonBody').innerHTML = `
        <div class="code-row">
          <input class="code-input" id="joinCode" maxlength="4" placeholder="CODE" inputmode="numeric" aria-label="Code salon à 4 chiffres">
          <button class="btn-dark" id="btnJoin">Rejoindre</button>
        </div>
        <button class="btn-full" id="btnCreate">+ Créer un salon (4 chiffres)</button>
      `;
      $('btnCreate').onclick = createRoom;
      $('btnJoin').onclick = () => joinRoom($('joinCode').value);
      $('joinCode').onkeydown = (e) => { if (e.key === 'Enter') joinRoom($('joinCode').value); };
    } else {
      const g = D.getGame(state.room.gameId);
      $('salonBadge').textContent = `${state.room.members.length}/8 · ${state.room.vis}`;
      $('salonBody').innerHTML = `
        <div class="room-active-card">
          <div class="room-code-big">
            <span>#${state.room.code}</span>
            <div style="display:flex;gap:5px;">
              <button class="f-act" id="btnVis">${state.room.vis}</button>
              <button class="f-act" id="btnCopy">Copier</button>
            </div>
          </div>
          <div style="font-size:12px;font-weight:700;color:var(--muted);">Jeu : ${esc(g.short)}</div>
          <div class="room-members">
            ${state.room.members.map(m => `<span class="member-tag">${esc(m)}</span>`).join('')}
          </div>
          <div class="mini-chat-log" id="chatLog">
            ${state.room.chat.map(c => c.sys
              ? `<div style="color:var(--muted);">${esc(c.text)}</div>`
              : `<div><strong>${esc(c.from)}</strong> ${esc(c.text)}</div>`
            ).join('')}
          </div>
          <div class="mini-chat-row">
            <input id="chatInput" maxlength="100" placeholder="Message au groupe…" aria-label="Message au groupe">
            <button class="f-act" id="btnChatSend">OK</button>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn-dark" style="flex:1;height:36px;" id="btnLaunchRoom">▶ Lancer</button>
            <button class="f-act" id="btnLeaveRoom">Quitter</button>
          </div>
        </div>
      `;

      const log = $('chatLog');
      log.scrollTop = log.scrollHeight;

      const sendChat = () => {
        const val = $('chatInput').value.trim();
        if (!val) return;
        state.room.chat.push({ from: state.nick, text: val });
        renderSalon();
      };

      $('btnChatSend').onclick = sendChat;
      $('chatInput').onkeydown = (e) => { if (e.key === 'Enter') sendChat(); };
      $('btnVis').onclick = () => {
        state.room.vis = state.room.vis === 'Public' ? 'Privé' : 'Public';
        renderSalon();
        showToast(`Salon passé en ${state.room.vis}`);
      };
      $('btnCopy').onclick = () => {
        navigator.clipboard?.writeText(state.room.code).catch(() => {});
        showToast(`Code #${state.room.code} copié !`);
      };
      $('btnLaunchRoom').onclick = () => launchCurrent(g);
      $('btnLeaveRoom').onclick = () => {
        state.room = null;
        renderSalon();
        renderSpotlight();
        showToast('Tu es revenu en mode Solo');
      };
    }
  }

  /* ==================== AMIS EN LIGNE ==================== */
  function renderFriends() {
    $('friendsList').innerHTML = D.ONLINE_FRIENDS.map(f => `
      <div class="friend-row">
        <div class="friend-left">
          <div class="avatar" style="background:${f.color};">${esc(f.name[0])}</div>
          <div style="min-width:0;">
            <div class="f-name">${esc(f.name)}</div>
            <div class="f-stat">${esc(f.status)}</div>
          </div>
        </div>
        <button class="f-act" data-name="${esc(f.name)}" data-room="${esc(f.room || '')}">${f.room ? 'Rejoindre' : 'Inviter'}</button>
      </div>
    `).join('');

    $('friendsList').querySelectorAll('.f-act').forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.room) {
          joinRoom(btn.dataset.room, btn.dataset.name);
        } else {
          if (!state.room) createRoom();
          if (!state.room.members.includes(btn.dataset.name)) {
            state.room.members.push(btn.dataset.name);
            state.room.chat.push({ sys: true, text: `${btn.dataset.name} a rejoint le salon.` });
            renderSalon();
          }
          showToast(`${btn.dataset.name} a rejoint #${state.room.code} !`);
        }
      };
    });
  }

  /* ==================== CLASSEMENT & DÉFIS ==================== */
  function renderRanks() {
    const rows = RANK_SETS[state.rankTab] || RANK_SETS.global;
    $('rankBody').innerHTML = rows.map(r => `
      <tr class="${r.isMe ? 'me' : ''}">
        <td style="font-family:var(--font-mono);">0${r.rank}</td>
        <td>${esc(r.isMe ? state.nick : r.name)}</td>
        <td style="color:var(--muted);">${esc(r.badge)}</td>
        <td>${r.wins}</td>
        <td style="font-family:var(--font-mono);">${esc(r.score)}</td>
      </tr>
    `).join('');

    $('questList').innerHTML = QUESTS.map(q => {
      const pct = Math.round((q.cur / q.max) * 100);
      return `
        <div class="quest-item">
          <div class="quest-top">
            <span>${esc(q.title)}</span>
            <span style="font-family:var(--font-mono);color:var(--muted);">${q.cur}/${q.max}</span>
          </div>
          <div class="quest-bar"><div class="quest-fill" style="width:${pct}%;"></div></div>
        </div>`;
    }).join('');
  }

  /* ==================== EVENTS & KEYBOARD ==================== */
  document.querySelectorAll('[data-theme-set]').forEach(btn => {
    btn.onclick = () => setTheme(btn.dataset.themeSet, false);
  });

  document.querySelectorAll('.nav-pill[data-view]').forEach(btn => {
    btn.onclick = () => setView(btn.dataset.view);
  });

  $('brandHome').onclick = (e) => { e.preventDefault(); setView('games'); };

  $('filterRow').querySelectorAll('.filter-chip').forEach(btn => {
    btn.onclick = () => {
      $('filterRow').querySelectorAll('.filter-chip').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      state.filter = btn.dataset.filter;
      renderGrid();
      renderSpotlight();
    };
  });

  $('rankTabs').querySelectorAll('.filter-chip').forEach(btn => {
    btn.onclick = () => {
      $('rankTabs').querySelectorAll('.filter-chip').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      state.rankTab = btn.dataset.rk;
      renderRanks();
    };
  });

  $('nickInput').value = state.nick;
  $('nickInput').oninput = (e) => {
    state.nick = e.target.value.trim() || 'Vous';
    D.saveUser({ nick: state.nick });
  };

  $('btnPlay').onclick = () => launchCurrent();
  $('btnQuickHost').onclick = createRoom;

  const toggleBoss = () => $('bossScreen').classList.toggle('open');
  $('btnBoss').onclick = toggleBoss;
  $('btnBossClose').onclick = toggleBoss;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'F9') {
      e.preventDefault();
      toggleBoss();
      return;
    }
    if (e.key === 'Escape' && $('bossScreen').classList.contains('open')) {
      $('bossScreen').classList.remove('open');
      return;
    }
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (state.view !== 'games') return;

    const list = filteredGames();
    if (!list.length) return;
    const idx = list.findIndex(g => g.id === state.selectedId);
    if (e.key === 'ArrowRight') {
      state.selectedId = list[(idx + 1) % list.length].id;
      state.selectedMode = 0;
      renderGrid();
      renderSpotlight();
    } else if (e.key === 'ArrowLeft') {
      state.selectedId = list[(idx - 1 + list.length) % list.length].id;
      state.selectedMode = 0;
      renderGrid();
      renderSpotlight();
    } else if (e.key === 'Enter') {
      launchCurrent();
    }
  });

  /* ==================== INIT ==================== */
  setTheme(state.theme, true);
  renderGrid();
  renderSpotlight();
  renderSalon();
  renderFriends();
})();
