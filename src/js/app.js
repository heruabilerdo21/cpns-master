(function () {
  const CPNS = window.CPNS;
  const Storage = CPNS.Storage;
  const Cloud = CPNS.Cloud;
  const Visuals = CPNS.Visuals;
  const Avatar = CPNS.Avatar;
  const MiniGames = CPNS.MiniGames;
  const YT = CPNS.YTPlayer;
  const Extras = CPNS.Extras;
  const FX = CPNS.FX || { isSoundOn: () => false, toggleSound: () => false, play: () => {}, confetti: () => {}, floatBadge: () => {} };

  function getProfileAvatar(prof) {
    return Avatar ? Avatar.normalizeAvatar(prof && prof.avatar) : null;
  }
  function getProfileCoins(prof) {
    return typeof (prof && prof.coins) === 'number' ? prof.coins : 60;
  }
  function getProfileOwnedRods(prof) {
    return Array.isArray(prof && prof.ownedRods) && prof.ownedRods.length > 0 ? prof.ownedRods : ['bamboo'];
  }
  function getProfileRod(prof) {
    const id = (prof && prof.equippedRod) || 'bamboo';
    return Avatar ? Avatar.getRod(id) : { id: 'bamboo', name: 'Joran Bambu', emoji: '🎋', luckBonus: 0, timeBonus: 0, coinMult: 1, maxLines: 3 };
  }
  function getProfileIslands(prof) {
    return Array.isArray(prof && prof.unlockedIslands) && prof.unlockedIslands.length > 0 ? prof.unlockedIslands : ['teluk'];
  }
  function getActiveIsland(prof) {
    const id = (prof && prof.activeIsland) || 'teluk';
    return Avatar ? Avatar.getIsland(id) : { id: 'teluk', name: 'Teluk Pemula', emoji: '🏝️', tier: 1, diffLabel: 'Lv.1 Dasar', diffColor: '#4ade80', themeCls: 'island-teluk', coinMult: 1, timeAdj: 4 };
  }
  function getProfileOwnedPickaxes(prof) {
    return Array.isArray(prof && prof.ownedPickaxes) && prof.ownedPickaxes.length > 0 ? prof.ownedPickaxes : ['wood'];
  }
  function getProfilePickaxe(prof) {
    const id = (prof && prof.equippedPickaxe) || 'wood';
    return Avatar && Avatar.getPickaxe ? Avatar.getPickaxe(id) : { id: 'wood', name: 'Beliung Kayu', emoji: '🪵', color: '#a16207', headCol: '#78716c', accent: '#fde68a', luckBonus: 0, timeBonus: 0, coinMult: 1, maxStamina: 3 };
  }
  function getProfileCaves(prof) {
    return Array.isArray(prof && prof.unlockedCaves) && prof.unlockedCaves.length > 0 ? prof.unlockedCaves : ['gua_batu'];
  }
  function getActiveCave(prof) {
    const id = (prof && prof.activeCave) || 'gua_batu';
    return Avatar && Avatar.getCave ? Avatar.getCave(id) : { id: 'gua_batu', name: 'Gua Batu Pemula', emoji: '🪨', tier: 1, diffLabel: 'Lv.1 Dasar', diffColor: '#4ade80', themeCls: 'cave-batu', coinMult: 1, timeAdj: 4 };
  }
  function applyWebTheme(prof) {
    if (typeof document === 'undefined' || !document.body) return;
    const t = (prof && prof.webTheme) || 'obsidian';
    document.body.classList.remove('theme-obsidian', 'theme-sakura', 'theme-ocean', 'theme-cyber', 'theme-golden');
    if (t !== 'obsidian') document.body.classList.add('theme-' + t);
  }
  function renderRewardTargetStrip(prof) {
    if (!Avatar || !Avatar.getNextRewardTarget) return '';
    const rt = Avatar.getNextRewardTarget(prof);
    return `
      <div class="reward-target-strip">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:.77rem">
          <strong style="color:#fef08a">🎯 Target Hadiah: ${esc(rt.label)}</strong>
          <span style="color:#e4e4e7;font-weight:800">${rt.current} / ${rt.target} Poin Arcade ${rt.remain > 0 ? `(kurang ${rt.remain})` : '✅'}</span>
        </div>
        <div class="prog-track" style="height:7px"><div class="prog-fill" style="width:${rt.pct}%;background:linear-gradient(90deg,#facc15,#fb923c,#f472b6)"></div></div>
      </div>
    `;
  }
  function buildShareAchText(prof, ach) {
    const rpg = Avatar ? Avatar.getRpgProgress(prof) : { level: 1, title: 'Pejuang NIP', xp: 0 };
    const allAch = Avatar ? Avatar.evaluateAchievements(prof) : [];
    const unlocked = allAch.filter(a => a.unlocked);
    const fishCnt = Object.keys(prof.fishDex || {}).length;
    const bossCnt = (prof.bossBadges || []).length;
    const islCnt = getProfileIslands(prof).length;
    if (ach) {
      return `🏆 ACHIEVEMENT UNLOCKED di CPNS Master 2026!\n\n${ach.emoji} *${ach.title}*\n"${ach.desc}"\n\n👤 ${prof.name} • Lv.${rpg.level} ${rpg.title}\n🏅 Pencapaian: ${unlocked.length}/${allAch.length} | 🐟 Ikan: ${fishCnt}/24 | ⚔️ Boss: ${bossCnt}/3\n\nAyo main RPG & latihan SKD CPNS 2026 bareng di:\nhttps://heruabilerdo21.github.io/cpns-master/`;
    }
    const topList = unlocked.slice(0, 5).map(a => `${a.emoji} ${a.title}`).join('\n') || '🌱 Baru memulai petualangan!';
    return `🏆 KARTU ACHIEVEMENT RPG • CPNS Master 2026\n\n👤 ${prof.name} (Lv.${rpg.level} ${rpg.title} • ${rpg.xp} XP)\n🏅 Pencapaian: ${unlocked.length}/${allAch.length}\n🐟 Koleksi Ikan: ${fishCnt}/24 • 🏝️ Pulau: ${islCnt}/4\n⚔️ Boss Takluk: ${bossCnt}/3 • 🪙 Koin: ${getProfileCoins(prof)}\n\nLencana Terbuka:\n${topList}\n\nMain & latihan SKD CPNS 2026 gratis di:\nhttps://heruabilerdo21.github.io/cpns-master/`;
  }

  const ALL_QUESTIONS = [
    ...(CPNS.TWK_QUESTIONS || []),
    ...(CPNS.TIU_QUESTIONS || []),
    ...(CPNS.TKP_QUESTIONS || [])
  ];

  const QUESTION_MAP = {};
  const FAST_TIPS = CPNS.FAST_TIPS || {};
  ALL_QUESTIONS.forEach(q => {
    if (!q.fastTip && FAST_TIPS[q.id]) q.fastTip = FAST_TIPS[q.id];
    QUESTION_MAP[q.id] = q;
  });

  function renderDiffBadge(diff) {
    const meta = CPNS.Tiered ? CPNS.Tiered.getDifficultyMeta(diff) : { short: '🟡 Medium', cls: 'diff-medium' };
    return `<span class="diff-badge ${meta.cls}">${meta.short}</span>`;
  }

  function renderDualExplanation(q, statusLabel, isGood) {
    const built = CPNS.Tiered
      ? CPNS.Tiered.buildQuestionSteps(q)
      : {
          fastSteps: [q.fastTip || 'Identifikasi kata kunci inti soal, eliminasi opsi yang menyimpang.'],
          normalSteps: [q.explanation || '']
        };
    return `
      <div class="dual-explain-wrap">
        ${statusLabel ? `<div class="explain-status-head ${isGood ? 'explain-status-ok' : 'explain-status-bad'}">
          <span>${esc(statusLabel)}</span>
          <span style="font-size:.74rem;opacity:.85">Step-by-Step • 2 Cara</span>
        </div>` : ''}
        <div class="dual-cards-grid">
          <div class="fast-track-box">
            <div class="fast-track-title">⚡ CARA CEPAT (STEP-BY-STEP)</div>
            <ol class="step-explain-list fast-steps">
              ${built.fastSteps.map((s, i) => `
                <li><span class="step-num-dot fast">${i + 1}</span><span>${esc(s)}</span></li>
              `).join('')}
            </ol>
          </div>
          <div class="normal-track-box">
            <div class="normal-track-title">📖 PEMBAHASAN LENGKAP (STEP-BY-STEP)</div>
            <ol class="step-explain-list normal-steps">
              ${built.normalSteps.map((s, i) => `
                <li><span class="step-num-dot normal">${i + 1}</span><span>${esc(s)}</span></li>
              `).join('')}
            </ol>
          </div>
        </div>
      </div>
    `;
  }

  function renderCompanionStrip(mood, category, label, message) {
    const prof = Storage.getActiveProfile();
    const myAv = Avatar ? getProfileAvatar(prof) : null;
    const avPose = mood === 'happy' ? 'happy' : mood === 'encourage' ? 'hurt' : mood === 'flag' ? 'battle' : 'idle';
    const buddyHtml = Avatar && myAv
      ? `<div class="companion-avatar-box">${Avatar.renderAvatarSVG(myAv, { portrait: true, size: 64, pose: avPose })}</div>`
      : Visuals.companionMascotSVG(mood, category);
    return `
      <div class="companion-strip mood-${mood}">
        ${buddyHtml}
        <div class="companion-bubble">
          <div class="companion-name">${esc(label)}</div>
          <div class="companion-msg">${esc(message)}</div>
        </div>
      </div>
    `;
  }

  const TRYOUT_PACKAGES = {
    full: {
      id: 'full',
      name: 'Full SKD 2026',
      short: '110 Soal',
      minutes: 100,
      counts: { TWK: 30, TIU: 35, TKP: 45 },
      pg: { TWK: 65, TIU: 80, TKP: 166 },
      maxTotal: 550,
      desc: 'Standar resmi Kepmen PANRB 674/2026'
    },
    medium: {
      id: 'medium',
      name: 'Simulasi Sedang',
      short: '55 Soal',
      minutes: 50,
      counts: { TWK: 15, TIU: 18, TKP: 22 },
      pg: { TWK: 35, TIU: 45, TKP: 82 },
      maxTotal: 275,
      desc: 'Latihan setengah durasi dengan PG proporsional'
    },
    quick: {
      id: 'quick',
      name: 'Tryout Kilat',
      short: '25 Soal',
      minutes: 25,
      counts: { TWK: 8, TIU: 8, TKP: 9 },
      pg: { TWK: 20, TIU: 20, TKP: 34 },
      maxTotal: 125,
      desc: 'Pemanasan cepat 25 menit'
    }
  };

  // Global UI State
  const ui = {
    tab: 'home', // 'home' | 'tryout' | 'learn' | 'insight'
    learnSub: 'practice', // 'practice' | 'materials' | 'flashcards'
    selectedPkg: 'full',
    // Active Tryout State
    tryoutSession: null, // { pkgId, questionIds, answers:{}, flags:{}, currentIndex, remainingSec, startedAt }
    tryoutNavFilter: 'all', // 'all' | 'unanswered' | 'flagged'
    viewingResult: null, // Tryout result object
    reviewFilter: 'all', // 'all' | 'wrong' | 'TWK' | 'TIU' | 'TKP'
    // Practice State
    practiceConfig: { category: 'ALL', difficulty: 'ALL', subtopic: 'ALL', count: 10, shuffle: true },
    practiceSession: null, // { questionIds, currentIndex, answers:{}, submitted:{} }
    recentPracticeIds: [],
    // Material & Flashcard State
    matFilter: 'ALL',
    matSearch: '',
    openMaterialId: null,
    matStep: 1, // 1..4 step-by-step study mode
    matShowAll: false,
    matTierTab: 'pemula', // 'pemula' | 'medium' | 'hard'
    matRevealIds: {},
    fcFilter: 'ALL',
    fcIndex: 0,
    fcFlipped: false,
    // Insight Calendar State
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    // Modals & Toast
    modal: null, // null | 'profile' | 'avatar' | 'pgInfo' | 'confirmFinish' | 'cloud' | 'about'
    avatarDraft: null,
    toastMsg: '',
    toastTimer: null,
    animateNext: true,
    // Arcade Mini Games state
    arcadeFilter: 'ALL', // 'ALL' | 'TWK' | 'TIU' | 'TKP' | 'FUN'
    game: null, // { type:'math'|'trap'|'matrix'|'typo'|'tkp5'|'memory'|'boss'|'logic'|'fishing', ... }
    // Hybrid Online + Offline Friends Leaderboard state
    boardMetric: 'tryout', // 'tryout' | 'arcade'
    boardScope: 'all', // 'all' | 'group' | 'local'
    cloudItems: (CPNS.Cloud && CPNS.Cloud.getCachedBoard()) || [],
    cloudLoading: false,
    cloudSource: 'local',
    // Extras UI state (Lucky Spin & Target NIP Wallpaper)
    spinDeg: 0,
    spinBusy: false,
    spinResult: null,
    musicTab: 'radio', // 'radio' | 'local' | 'youtube'
    nipDraft: { themeId: 'aurora', instansi: '', formasi: 'Calon ASN 2026', quoteIdx: 0 }
  };

  async function refreshCloudBoard(pushMine) {
    if (!Cloud) return;
    const prof = Storage.getActiveProfile();
    ui.cloudLoading = true;
    render();
    if (pushMine && Cloud.isConfigured() && Cloud.isOnline()) {
      await Cloud.syncProfile(prof);
    }
    const filterGroup = ui.boardScope === 'group' ? (prof.groupCode || 'UMUM') : 'ALL';
    const res = await Cloud.fetchLeaderboard(filterGroup);
    ui.cloudItems = res.items || [];
    ui.cloudSource = res.source;
    ui.cloudLoading = false;
    render();
  }

  let countdownInterval = null;
  let gameInterval = null;
  let gameNextTimeout = null;

  // Helpers
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 11) return 'Selamat pagi';
    if (h < 15) return 'Selamat siang';
    if (h < 18) return 'Selamat sore';
    return 'Selamat malam';
  }

  function initials(name) {
    return (name || 'PN').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'PN';
  }

  function showToast(msg) {
    ui.toastMsg = msg;
    clearTimeout(ui.toastTimer);
    render();
    ui.toastTimer = setTimeout(() => {
      ui.toastMsg = '';
      const el = document.querySelector('.toast');
      if (el) el.remove();
    }, 2600);
  }

  function getCategoryAccuracy(prof, cat) {
    const stats = prof.subtopicStats || {};
    let earned = 0, max = 0;
    Object.keys(stats).forEach(k => {
      if (stats[k].category === cat) {
        earned += stats[k].earned || 0;
        max += stats[k].max || 0;
      }
    });
    return max > 0 ? Math.round((earned / max) * 100) : 0;
  }

  function getOverallAccuracy(prof) {
    const stats = prof.subtopicStats || {};
    let earned = 0, max = 0;
    Object.keys(stats).forEach(k => {
      earned += stats[k].earned || 0;
      max += stats[k].max || 0;
    });
    return max > 0 ? Math.round((earned / max) * 100) : 0;
  }

  // Icons (crisp inline SVGs, 100% offline)
  const ICONS = {
    home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
    timer: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9 2h6"/></svg>`,
    book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>`,
    play: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>`,
    back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    bookmark: (filled) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="${filled ? '#f59e0b' : 'none'}" stroke="${filled ? '#f59e0b' : 'currentColor'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    flag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    game: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13.5" r="1" fill="currentColor"/></svg>`,
    info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    refresh: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`
  };

  // ==================== TRYOUT ENGINE ====================
  function startTryout(pkgId) {
    const pkg = TRYOUT_PACKAGES[pkgId] || TRYOUT_PACKAGES.full;
    const twk = shuffleArr(CPNS.TWK_QUESTIONS).slice(0, pkg.counts.TWK);
    const tiu = shuffleArr(CPNS.TIU_QUESTIONS).slice(0, pkg.counts.TIU);
    const tkp = shuffleArr(CPNS.TKP_QUESTIONS).slice(0, pkg.counts.TKP);
    const questionIds = [...twk, ...tiu, ...tkp].map(q => q.id);

    const session = {
      pkgId: pkg.id,
      questionIds,
      answers: {},
      flags: {},
      currentIndex: 0,
      remainingSec: pkg.minutes * 60,
      startedAt: Date.now()
    };
    ui.tryoutSession = session;
    ui.viewingResult = null;
    ui.tryoutNavFilter = 'all';
    ui.tab = 'tryout';
    saveActiveTryoutToProfile();
    startCountdown();
    render(true);
  }

  function resumeTryout() {
    const prof = Storage.getActiveProfile();
    if (prof.activeTryout && prof.activeTryout.questionIds && prof.activeTryout.questionIds.length > 0) {
      ui.tryoutSession = prof.activeTryout;
      ui.viewingResult = null;
      ui.tab = 'tryout';
      startCountdown();
      render();
    }
  }

  function saveActiveTryoutToProfile() {
    Storage.mutateActiveProfile(prof => {
      prof.activeTryout = ui.tryoutSession;
    });
  }

  function stopCountdown() {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  function startCountdown() {
    stopCountdown();
    let tickCount = 0;
    countdownInterval = setInterval(() => {
      if (!ui.tryoutSession) {
        stopCountdown();
        return;
      }
      ui.tryoutSession.remainingSec -= 1;
      tickCount++;
      const timerEl = document.getElementById('live-timer');
      if (timerEl) {
        timerEl.textContent = '⏱️ ' + formatTime(ui.tryoutSession.remainingSec);
        timerEl.className = 'timer-pill' + (ui.tryoutSession.remainingSec <= 180 ? ' danger' : ui.tryoutSession.remainingSec <= 600 ? ' warn' : '');
      }
      if (tickCount % 5 === 0) {
        saveActiveTryoutToProfile();
      }
      if (ui.tryoutSession.remainingSec <= 0) {
        finishTryout(true);
      }
    }, 1000);
  }

  function finishTryout(isAuto) {
    stopCountdown();
    const sess = ui.tryoutSession;
    if (!sess) return;
    const pkg = TRYOUT_PACKAGES[sess.pkgId] || TRYOUT_PACKAGES.full;

    const scores = { TWK: 0, TIU: 0, TKP: 0 };
    const correctCount = { TWK: 0, TIU: 0, TKP: 0 };
    const totalCount = { TWK: 0, TIU: 0, TKP: 0 };

    const durationSec = Math.max(1, pkg.minutes * 60 - Math.max(0, sess.remainingSec));

    Storage.mutateActiveProfile(prof => {
      sess.questionIds.forEach(qid => {
        const q = QUESTION_MAP[qid];
        if (!q) return;
        totalCount[q.category]++;
        const ans = sess.answers[qid];
        const { earned, isGood } = Storage.recordQuestionOutcome(prof, q, ans);
        scores[q.category] += earned;
        if (isGood) correctCount[q.category]++;
      });

      const passTWK = scores.TWK >= pkg.pg.TWK;
      const passTIU = scores.TIU >= pkg.pg.TIU;
      const passTKP = scores.TKP >= pkg.pg.TKP;
      const passedAll = passTWK && passTIU && passTKP;
      const totalScore = scores.TWK + scores.TIU + scores.TKP;

      const resultObj = {
        id: 'to_' + Date.now(),
        date: new Date().toISOString(),
        pkgId: pkg.id,
        pkgName: pkg.name,
        scores,
        pg: pkg.pg,
        correctCount,
        totalCount,
        totalScore,
        maxTotal: pkg.maxTotal,
        passTWK,
        passTIU,
        passTKP,
        passedAll,
        durationSec,
        questionIds: sess.questionIds,
        answers: sess.answers
      };

      prof.tryouts.push(resultObj);
      prof.practiceStats.totalMinutes = (prof.practiceStats.totalMinutes || 0) + Math.max(1, Math.round(durationSec / 60));
      prof.activeTryout = null;
      Storage.recordActivity(prof, {
        sessions: 1,
        questions: sess.questionIds.length,
        minutes: Math.max(1, Math.round(durationSec / 60)),
        mood: passedAll ? 'green' : 'orange'
      });

      ui.viewingResult = resultObj;
    });

    ui.tryoutSession = null;
    ui.modal = null;
    ui.reviewFilter = 'all';
    if (ui.viewingResult && ui.viewingResult.passedAll) {
      FX.play('win');
      FX.confetti(42);
    } else {
      FX.play('tap');
    }
    if (Cloud && Cloud.isConfigured() && Cloud.isOnline()) {
      Cloud.syncProfile(Storage.getActiveProfile()).catch(() => {});
    }
    if (isAuto) showToast('Waktu habis! Jawaban otomatis dinilai.');
    render(true);
  }

  // ==================== PRACTICE ENGINE ====================
  function startPractice(opts) {
    const prof = Storage.getActiveProfile();
    const cfg = Object.assign({}, ui.practiceConfig, opts || {});
    ui.practiceConfig = cfg;

    let pool = ALL_QUESTIONS.slice();
    if (cfg.category === 'BOOKMARK') {
      pool = pool.filter(q => (prof.bookmarks || []).includes(q.id));
    } else if (cfg.category === 'MISSED') {
      pool = pool.filter(q => (prof.missedIds || []).includes(q.id));
    } else if (cfg.category !== 'ALL') {
      pool = pool.filter(q => q.category === cfg.category);
    }

    if (cfg.subtopic && cfg.subtopic !== 'ALL' && cfg.category !== 'BOOKMARK' && cfg.category !== 'MISSED') {
      pool = pool.filter(q => q.subtopic === cfg.subtopic);
    }

    if (cfg.difficulty && cfg.difficulty !== 'ALL') {
      pool = pool.filter(q => (q.difficulty || 'medium') === cfg.difficulty);
    }

    if (pool.length === 0) {
      showToast('Belum ada soal pada kombinasi kategori & level tersebut! Coba pilih "Semua Sub-topik" atau level lain.');
      return;
    }

    // Smart Anti-Repeat: utamakan soal yang belum pernah muncul di sesi latihan sebelumnya!
    const limit = cfg.count === 'ALL' ? pool.length : Math.min(pool.length, Number(cfg.count) || 10);
    let chosen;
    if (cfg.shuffle) {
      const fresh = shuffleArr(pool.filter(q => !ui.recentPracticeIds.includes(q.id)));
      const seen = shuffleArr(pool.filter(q => ui.recentPracticeIds.includes(q.id)));
      chosen = [...fresh, ...seen].slice(0, limit);
    } else {
      chosen = pool.slice(0, limit);
    }
    ui.recentPracticeIds.push(...chosen.map(q => q.id));
    if (ui.recentPracticeIds.length >= ALL_QUESTIONS.length - 10) {
      ui.recentPracticeIds = chosen.map(q => q.id);
    }

    ui.practiceSession = {
      questionIds: chosen.map(q => q.id),
      currentIndex: 0,
      answers: {},
      submitted: {},
      earnedTotal: 0,
      finished: false
    };
    ui.tab = 'learn';
    ui.learnSub = 'practice';
    render(true);
  }

  function answerPractice(qid, optIdx) {
    const sess = ui.practiceSession;
    if (!sess || sess.submitted[qid]) return;
    const q = QUESTION_MAP[qid];
    if (!q) return;

    sess.answers[qid] = optIdx;
    sess.submitted[qid] = true;

    Storage.mutateActiveProfile(prof => {
      const { earned } = Storage.recordQuestionOutcome(prof, q, optIdx);
      sess.earnedTotal += earned;
      FX.play(earned >= 4 ? 'correct' : 'wrong');
      if (FX.hitFlash) FX.hitFlash(earned >= 4 ? 'rgba(74,222,128,0.22)' : 'rgba(244,63,94,0.22)');
      if (earned >= 4) FX.floatBadge(`+${earned} Poin`, '#4ade80');
      Storage.recordActivity(prof, {
        questions: 1,
        minutes: 1,
        mood: earned >= 4 ? 'pink' : 'blue'
      });
      if (Extras) Extras.addDailyQuestProgress(prof, 'dq_quiz', 1);
    });

    render();
  }

  function toggleBookmark(qid) {
    let added = false;
    Storage.mutateActiveProfile(prof => {
      if (!prof.bookmarks) prof.bookmarks = [];
      if (prof.bookmarks.includes(qid)) {
        prof.bookmarks = prof.bookmarks.filter(id => id !== qid);
      } else {
        prof.bookmarks.push(qid);
        added = true;
      }
    });
    showToast(added ? 'Soal disimpan ke Bookmark' : 'Bookmark dihapus');
  }

  // ==================== VIEWS ====================
  function renderTopbar(state, prof) {
    const onlineNow = Cloud ? Cloud.isOnline() : true;
    const cloudReady = Cloud ? Cloud.isConfigured() : false;
    const netLabel = !onlineNow ? 'Offline' : cloudReady ? 'Online Sync' : 'Online';
    const netColor = !onlineNow ? 'rgba(251,146,60,0.18);color:#fdba74;border-color:rgba(251,146,60,0.35)' : '';
    const dotColor = !onlineNow ? '#fb923c' : '#4ade80';

    if (ui.tab === 'home') {
      const avMini = Avatar ? `<span class="avatar-mini-badge">${Avatar.renderAvatarSVG(getProfileAvatar(prof), { portrait: true, size: 34 })}</span>` : `<span class="avatar-dot" style="background:${esc(prof.color)}">${esc(initials(prof.name))}</span>`;
      return `<div class="topbar">
        <button class="topbar-profile-pill" data-action="open-profile" title="Profil & Studio Karakter 3D">
          ${avMini}
          <span>${esc(prof.name)}</span>
          <span style="opacity:.55;font-size:.75rem">▾</span>
        </button>
        <div style="display:flex;align-items:center;gap:8px">
          <button class="offline-chip" style="background:rgba(250,204,21,0.16);color:#fde047;border-color:rgba(250,204,21,0.34)" data-action="open-avatar" title="Kustomisasi Karakter 3D & Lihat Koin">
            🎨 <span style="font-weight:800">🪙 ${getProfileCoins(prof)}</span>
          </button>
          <button class="offline-chip" style="${netColor}" data-action="open-cloud" title="Mode Hybrid Online/Offline & Skor Teman">
            <span class="offline-dot" style="background:${dotColor}"></span>${netLabel}
          </button>
          <button class="icon-circle-btn ${YT && YT.getActive() ? 'music-btn-yt-live' : ''}" data-action="open-music" title="Musik Belajar & YouTube Player">${YT && YT.getActive() ? '🎬' : (FX.isBgmOn && FX.isBgmOn() ? '🎵' : '🔕')}</button>
          <button class="icon-circle-btn" data-action="toggle-sound" title="Suara Efek (SFX)">${FX.isSoundOn() ? '🔊' : '🔇'}</button>
        </div>
      </div>`;
    }

    const gameTitles = {
      math: '⚡ Hitung Kilat',
      trap: '🔥 Benar / Jebakan',
      matrix: '🧩 Tebak Matriks',
      typo: '✍️ Detektif Typo EYD',
      tkp5: '🎯 Radar Poin 5',
      memory: '🃏 Cocokkan Kartu',
      boss: '⚔️ Boss Battle SKD',
      logic: '🔗 Logika Kilat',
      fishing: '🎣 Mancing SKD',
      mining: '⛏️ Tambang Permata'
    };
    const titles = {
      tryout: ui.tryoutSession ? 'Ujian CAT SKD' : ui.viewingResult ? 'Hasil Tryout' : 'Simulasi Tryout CAT',
      learn: ui.learnSub === 'materials' ? 'Materi SKD 2026' : ui.learnSub === 'flashcards' ? 'Kartu Hafalan' : 'Latihan Soal',
      arcade: ui.game ? (gameTitles[ui.game.type] || 'Arcade Mini Games') : 'Arcade Mini Games (10)',
      insight: 'Insight Progres'
    };

    return `<div class="topbar">
      <button class="icon-circle-btn" data-action="go-back" aria-label="Kembali">${ICONS.back}</button>
      <div class="topbar-title">${titles[ui.tab] || 'CPNS Master'}</div>
      <div style="display:flex;gap:7px">
        <button class="icon-circle-btn ${YT && YT.getActive() ? 'music-btn-yt-live' : ''}" data-action="open-music" title="Musik Belajar & YouTube Player">${YT && YT.getActive() ? '🎬' : (FX.isBgmOn && FX.isBgmOn() ? '🎵' : '🔕')}</button>
        <button class="icon-circle-btn" data-action="toggle-sound" title="Suara Efek (SFX)">${FX.isSoundOn() ? '🔊' : '🔇'}</button>
        <button class="icon-circle-btn" data-action="open-profile" aria-label="Profil">${ICONS.users}</button>
      </div>
    </div>`;
  }

  function renderHome(prof) {
    const streak = Storage.getStreakDays(prof);
    const sessionsCount = (prof.tryouts || []).length + Math.floor((prof.practiceStats.totalAnswered || 0) / 5);
    const totalAnswered = prof.practiceStats.totalAnswered || 0;
    const twkPct = getCategoryAccuracy(prof, 'TWK');
    const tiuPct = getCategoryAccuracy(prof, 'TIU');
    const tkpPct = getCategoryAccuracy(prof, 'TKP');
    const readiness = Math.round((twkPct + tiuPct + tkpPct) / 3);
    const readinessLabel = totalAnswered === 0 ? 'Mulai Yuk' : readiness >= 75 ? 'Siap SKD!' : readiness >= 55 ? 'Menanjak' : 'Fokus Latihan';

    // Build 7-day capsules ending today (or 1..7 days window like reference)
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const act = prof.dailyActivity || {};
    const capsules = [];
    const barValues = [];
    const now = new Date();
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const k = Storage.todayKey(d);
      const entry = act[k];
      const mood = entry ? (entry.mood || 'pink') : 'empty';
      barValues.push(entry ? Math.max(15, entry.questions * 4) : 10);
      capsules.push(`
        <div class="day-capsule ${offset === 0 ? 'is-today' : ''}" title="${k}: ${entry ? entry.questions + ' soal' : 'Belum latihan'}">
          ${Visuals.faceBadge(mood, 32)}
          <div class="day-num">${d.getDate()}</div>
          <div class="day-lbl">${dayNames[d.getDay()]}</div>
        </div>
      `);
    }

    const lastTO = prof.tryouts.length > 0 ? prof.tryouts[prof.tryouts.length - 1] : null;
    const bookmarkCount = (prof.bookmarks || []).length;
    const missedCount = (prof.missedIds || []).length;
    const readCount = (prof.readMaterials || []).length;
    const myAv = getProfileAvatar(prof);
    const rpgLv = Avatar ? Avatar.getRpgProgress(prof) : { level: 1, title: 'Pejuang NIP', pct: 0, inLevel: 0, need: 100 };
    const homePet = Extras ? Extras.getActivePet(prof) : null;
    const unlockedAchCount = Avatar ? Avatar.evaluateAchievements(prof).filter(a => a.unlocked).length : 0;
    const totalAchCount = Avatar ? Avatar.ACHIEVEMENTS.length : 0;

    return `
      <section class="hero-greeting">
        <h1>
          ${getGreeting()}, ${esc(prof.name)}!<br/>
          Kamu sudah menuntaskan <span class="hl-pill hl-peach">${sessionsCount} sesi belajar</span>
          dan membangun <span class="hl-pill hl-lavender">${streak} hari streak</span>.
        </h1>
      </section>

      ${Avatar ? `
      <section class="home-toon-hero">
        <div class="home-toon-stage" data-action="open-avatar" role="button" tabindex="0" title="Klik untuk ganti gaya & pakaian karakter!">
          <div class="home-toon-halo"></div>
          ${Avatar.renderAvatarSVG(myAv, { size: 94, pose: 'idle' })}
          ${homePet && homePet.id !== 'none' ? `<div class="home-toon-pet">${Extras.renderPet3DSVG(homePet.id, 44)}</div>` : ''}
        </div>
        <div class="home-toon-info">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
            <span class="home-toon-lv">Lv.${rpgLv.level} ${esc(rpgLv.title)}</span>
            <span class="home-toon-coin">🪙 ${getProfileCoins(prof)}</span>
          </div>
          <div style="font-weight:900;font-size:1rem;color:#ffffff;margin-bottom:4px">${esc(prof.name)} <span style="font-size:.75rem;color:#c4b5fd;font-weight:700">• ${esc(prof.target || 'CPNS 2026')}</span></div>
          <div class="home-toon-xpbar">
            <div class="home-toon-xpfill" style="width:${rpgLv.pct}%"></div>
          </div>
          <div style="font-size:.71rem;color:#d4d4d8;margin-top:3px">XP RPG ${rpgLv.inLevel}/${rpgLv.need} • 🏆 ${unlockedAchCount}/${totalAchCount} Achievement</div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:9px">
            <button class="btn-accent" style="padding:7px 13px;font-size:.76rem" data-action="open-avatar">🎨 Studio & Pakaian</button>
            <button class="btn-soft-dark" style="padding:7px 11px;font-size:.76rem" data-action="open-achievements">🏆 Achievement</button>
          </div>
        </div>
      </section>` : ''}

      <section class="streak-strip" aria-label="Aktivitas 7 hari terakhir">
        ${capsules.join('')}
      </section>

      <section class="bento-grid">
        <!-- Left Tall Purple Card -->
        <div class="bento-card bento-purple" data-action="nav-tab" data-tab="tryout" role="button" tabindex="0">
          <div>
            <div class="bento-title">Tryout CAT 2026</div>
            <div class="bento-sub">Simulasi resmi Kepmen 674/2026 • 110 Soal (TWK, TIU, TKP).</div>
          </div>
          <div class="bento-mascot-wrap">
            ${Visuals.purpleMascotSVG()}
            <div class="bento-play-overlay">
              <span class="glass-mini-pill">${prof.activeTryout ? 'Lanjutkan Sesi' : lastTO ? 'Skor: ' + lastTO.totalScore : '100 Menit'}</span>
              <span class="play-circle-dark">${ICONS.play}</span>
            </div>
          </div>
        </div>

        <!-- Right Stack: Royal Blue + Bubblegum Pink -->
        <div class="bento-right-stack">
          <div class="bento-card bento-blue" data-action="quick-practice" data-cat="ALL" role="button" tabindex="0">
            <div>
              <div class="bento-sub" style="opacity:.85">⚡ Soal Terjawab</div>
              ${Visuals.miniPillBarsSVG(barValues)}
            </div>
            <div>
              <div class="bento-big-stat">${totalAnswered} Soal</div>
              <div class="bento-sub" style="opacity:.82">Bank soal: ${ALL_QUESTIONS.length} soal SKD</div>
            </div>
          </div>

          <div class="bento-card bento-pink" data-action="nav-tab" data-tab="insight" role="button" tabindex="0">
            <div>
              <div class="bento-sub" style="color:#831843;font-weight:700">🎯 Kesiapan Passing Grade</div>
              ${Visuals.miniMeterSVG(twkPct, tiuPct, tkpPct)}
            </div>
            <div>
              <div class="bento-big-stat" style="color:#ffffff">${readinessLabel}</div>
              <div class="bento-sub" style="color:#fff1f2">Akurasi rata-rata ${getOverallAccuracy(prof)}%</div>
            </div>
          </div>
        </div>
      </section>

      ${Extras ? (() => {
        const unclaimed = Extras.countUnclaimedDaily(prof);
        const freeSpin = Extras.canFreeSpinToday(prof);
        const cd = Extras.getCountdownInfo(prof);
        const weakList = Extras.getWeakSubtopics(prof);
        const activePet = Extras.getActivePet(prof);
        return `
          <div class="quick-hub-strip">
            <button class="quick-hub-btn" data-action="open-daily">
              ${unclaimed > 0 ? `<span class="quick-hub-badge">${unclaimed}</span>` : ''}
              <span style="font-size:1.25rem">🎁</span>
              <span style="font-weight:800;font-size:.82rem">Absen & Misi</span>
              <span style="font-size:.69rem;color:var(--text-muted)">Hadiah 7 Hari</span>
            </button>
            <button class="quick-hub-btn" data-action="open-spin">
              ${freeSpin ? `<span class="quick-hub-badge" style="background:#16a34a">GRATIS</span>` : ''}
              <span style="font-size:1.25rem">🎡</span>
              <span style="font-weight:800;font-size:.82rem">Spin Hoki</span>
              <span style="font-size:.69rem;color:var(--text-muted)">Koin & Umpan</span>
            </button>
            <button class="quick-hub-btn" data-action="open-duel-hub">
              <span style="font-size:1.25rem">⚔️</span>
              <span style="font-weight:800;font-size:.82rem">Duel 1v1 WA</span>
              <span style="font-size:.69rem;color:var(--text-muted)">Tantang Teman</span>
            </button>
            <button class="quick-hub-btn" data-action="open-nip-card">
              <span style="font-size:1.25rem">🖼️</span>
              <span style="font-weight:800;font-size:.82rem">Kartu NIP</span>
              <span style="font-size:.69rem;color:var(--text-muted)">Wallpaper PNG</span>
            </button>
          </div>

          <div class="countdown-radar-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
              <div style="display:flex;align-items:center;gap:10px">
                ${activePet && activePet.id !== 'none' ? Extras.renderPet3DSVG(activePet.id, 46) : '<span style="font-size:1.7rem">📅</span>'}
                <div>
                  <div style="font-size:.71rem;color:#c4b5fd;font-weight:800;letter-spacing:.03em">${esc(cd.instansi)}</div>
                  <div style="font-family:var(--font-serif);font-size:1.12rem;font-weight:700;color:#fde047">${cd.daysLeft > 0 ? `⏳ H-${cd.daysLeft} Menuju Tes SKD 2026` : '🔥 Waktunya Tempur SKD 2026!'}</div>
                </div>
              </div>
              <button class="btn-soft-dark" style="padding:6px 11px;font-size:.73rem" data-action="open-exam-date">⚙️ Atur Target</button>
            </div>
            <div style="font-size:.74rem;color:#d4d4d8;font-weight:700;margin-bottom:6px">🧠 Radar Subtopik Prioritas Hari Ini:</div>
            <div style="display:flex;gap:7px;flex-wrap:wrap">
              ${weakList.map(w => `
                <button class="pkg-pill" style="font-size:.73rem;padding:6px 11px;border-color:rgba(250,204,21,.38)" data-action="practice-subtopic" data-cat="${w.category}" data-sub="${esc(w.subtopic)}">
                  ⚡ ${esc(w.subtopic)}${w.pct !== null ? ` (${w.pct}%)` : ' (Baru 2026)'} →
                </button>
              `).join('')}
            </div>
          </div>
        `;
      })() : ''}

      <div class="section-head">
        <div class="section-title">Rutinitas Belajar Harian</div>
        <button class="section-link" data-action="nav-tab" data-tab="learn">Lihat semua →</button>
      </div>

      <section class="routine-list">
        <button class="routine-card" data-action="quick-practice" data-cat="TWK">
          <div class="routine-left">
            <div class="routine-icon" style="background:#ede9fe">🏛️</div>
            <div>
              <div class="routine-name">Latihan Cepat TWK</div>
              <div class="routine-desc">Empat Konsensus, Integritas, EYD V</div>
            </div>
          </div>
          <span class="routine-badge">${(CPNS.TWK_QUESTIONS || []).length} Soal</span>
        </button>

        <button class="routine-card" data-action="quick-practice" data-cat="TIU">
          <div class="routine-left">
            <div class="routine-icon" style="background:#dbeafe">🧠</div>
            <div>
              <div class="routine-name">Latihan Cepat TIU 2026</div>
              <div class="routine-desc">Induktif, Silogisme, Numerik, Matriks</div>
            </div>
          </div>
          <span class="routine-badge">${(CPNS.TIU_QUESTIONS || []).length} Soal</span>
        </button>

        <button class="routine-card" data-action="quick-practice" data-cat="TKP">
          <div class="routine-left">
            <div class="routine-icon" style="background:#fce7f3">🤝</div>
            <div>
              <div class="routine-name">Latihan Cepat TKP</div>
              <div class="routine-desc">Pelayanan, Adaptasi TIK, Anti Radikalisme</div>
            </div>
          </div>
          <span class="routine-badge">${(CPNS.TKP_QUESTIONS || []).length} Soal</span>
        </button>

        <button class="routine-card" data-action="nav-tab" data-tab="arcade">
          <div class="routine-left">
            <div class="routine-icon" style="background:#fef08a">🎮</div>
            <div>
              <div class="routine-name">Arcade 10 Mini Games CPNS</div>
              <div class="routine-desc">Mancing SKD, Tambang Permata 3D, Boss Battle & lainnya!</div>
            </div>
          </div>
          <span class="routine-badge" style="background:#7c3aed">10 Game!</span>
        </button>

        <button class="routine-card" data-action="open-materials">
          <div class="routine-left">
            <div class="routine-icon" style="background:#ffedd5">📚</div>
            <div>
              <div class="routine-name">Materi & Flashcard 2026</div>
              <div class="routine-desc">${readCount}/${CPNS.STUDY_MATERIALS.length} modul selesai dibaca</div>
            </div>
          </div>
          <span class="routine-badge">Kisi-Kisi</span>
        </button>

        ${missedCount > 0 ? `
        <button class="routine-card" data-action="quick-practice" data-cat="MISSED">
          <div class="routine-left">
            <div class="routine-icon" style="background:#fee2e2">🎯</div>
            <div>
              <div class="routine-name">Perbaiki Soal Pernah Salah</div>
              <div class="routine-desc">Fokus ke soal yang masih perlu dikuasai</div>
            </div>
          </div>
          <span class="routine-badge" style="background:#dc2626">${missedCount} Soal</span>
        </button>` : ''}

        ${bookmarkCount > 0 ? `
        <button class="routine-card" data-action="quick-practice" data-cat="BOOKMARK">
          <div class="routine-left">
            <div class="routine-icon" style="background:#fef3c7">⭐</div>
            <div>
              <div class="routine-name">Soal Tersimpan (Bookmark)</div>
              <div class="routine-desc">Ulas kembali soal penting pilihanmu</div>
            </div>
          </div>
          <span class="routine-badge" style="background:#d97706">${bookmarkCount} Soal</span>
        </button>` : ''}
      </section>

      <div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">
        <a class="creator-footer-pill" style="text-decoration:none;border-color:rgba(244,114,182,.38);background:linear-gradient(135deg,rgba(236,72,153,.14),rgba(124,58,237,.16))" href="https://instagram.com/heruabilerd" target="_blank" rel="noopener noreferrer">
          <div style="display:flex;align-items:center;gap:12px;min-width:0">
            <span class="avatar-dot" style="width:38px;height:38px;font-size:1.1rem;background:linear-gradient(135deg,#f59e0b,#ec4899,#7c3aed)">💡</span>
            <div style="min-width:0;text-align:left">
              <div style="font-size:.73rem;color:#fbcfe8;font-weight:700">Punya Saran, Ide Fitur, atau Lapor Bug?</div>
              <div style="font-weight:800;font-size:.88rem;color:#ffffff">Hubungi IG Creator <span style="color:#fde047">@heruabilerd</span></div>
            </div>
          </div>
          <span class="btn-accent" style="padding:6px 12px;font-size:.74rem;flex-shrink:0">DM IG ↗️</span>
        </a>

        <button class="creator-footer-pill" data-action="open-about">
          <div style="display:flex;align-items:center;gap:12px;min-width:0">
            <span class="avatar-dot" style="width:38px;height:38px;font-size:.86rem;background:linear-gradient(135deg,#b692f6,#f472b6);color:#161618">HA</span>
            <div style="min-width:0">
              <div style="font-size:.72rem;color:var(--text-muted);font-weight:600">Tentang Pembuat Aplikasi</div>
              <div style="font-weight:700;font-size:.9rem;color:#fafafa">Heru Abilerdo • <span style="color:#f9a8d4">@heruabilerd</span></div>
            </div>
          </div>
          <span class="btn-soft-dark" style="padding:6px 12px;font-size:.76rem">About →</span>
        </button>
      </div>
    `;
  }

  function renderTryoutTab(prof) {
    if (ui.tryoutSession) return renderActiveTryout(prof);
    if (ui.viewingResult) return renderTryoutResult(prof, ui.viewingResult);

    const pkg = TRYOUT_PACKAGES[ui.selectedPkg] || TRYOUT_PACKAGES.full;
    const dialPct = pkg.id === 'full' ? 88 : pkg.id === 'medium' ? 58 : 34;

    return `
      <div class="pkg-pills">
        ${Object.values(TRYOUT_PACKAGES).map(p => `
          <button class="pkg-pill ${ui.selectedPkg === p.id ? 'active' : ''}" data-action="select-pkg" data-pkg="${p.id}">
            ${esc(p.name)} (${p.short})
          </button>
        `).join('')}
      </div>

      ${prof.activeTryout ? `
        <div class="dark-panel" style="max-width:520px;margin:0 auto 16px;border-color:rgba(251,146,60,.45);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-weight:700;color:#fdba74">⏸️ Sesi Tryout Tersimpan</div>
            <div style="font-size:.82rem;color:var(--text-muted)">Sisa waktu ${formatTime(prof.activeTryout.remainingSec)} • ${Object.keys(prof.activeTryout.answers || {}).length}/${prof.activeTryout.questionIds.length} terjawab</div>
          </div>
          <button class="btn-accent" data-action="resume-tryout">Lanjutkan</button>
        </div>
      ` : ''}

      <section class="dial-stage">
        <div class="dial-subtitle">${esc(pkg.desc)}</div>
        <div class="dial-big-time">${pkg.minutes} Menit</div>

        ${Visuals.orangeDialMascotSVG(dialPct, pkg.short)}

        <div class="dial-panel">
          <div class="dial-cards-row">
            <div class="dial-white-card">
              <div class="dial-white-label">📝 Komposisi Soal</div>
              <div class="dial-white-val">${pkg.counts.TWK} TWK • ${pkg.counts.TIU} TIU • ${pkg.counts.TKP} TKP</div>
            </div>
            <div class="dial-white-card">
              <div class="dial-white-label">🎯 Ambang Batas</div>
              <div class="dial-white-val">${pkg.pg.TWK} / ${pkg.pg.TIU} / ${pkg.pg.TKP}</div>
            </div>
          </div>

          <div class="dial-controls">
            <button class="dial-side-btn" data-action="open-pg-info" title="Ketentuan Ambang Batas 2026">${ICONS.info}</button>
            <button class="dial-play-btn" data-action="start-tryout" title="Mulai Tryout Sekarang">${ICONS.play}</button>
            <button class="dial-side-btn" data-action="cycle-pkg" title="Ganti Paket Tryout">${ICONS.refresh}</button>
          </div>
          <div style="margin-top:10px;font-size:.78rem;font-weight:700;color:#7c2d12">Tekan tombol ▶ untuk memulai CAT SKD</div>
        </div>
      </section>
    `;
  }

  function renderActiveTryout(prof) {
    const sess = ui.tryoutSession;
    const pkg = TRYOUT_PACKAGES[sess.pkgId] || TRYOUT_PACKAGES.full;
    const qid = sess.questionIds[sess.currentIndex];
    const q = QUESTION_MAP[qid];
    const chosen = sess.answers[qid];
    const isFlagged = !!sess.flags[qid];
    const isBookmarked = (prof.bookmarks || []).includes(qid);
    const letters = ['A', 'B', 'C', 'D', 'E'];

    const answeredCount = Object.keys(sess.answers).length;
    const flaggedCount = Object.keys(sess.flags).filter(k => sess.flags[k]).length;

    const timerClass = sess.remainingSec <= 180 ? 'danger' : sess.remainingSec <= 600 ? 'warn' : '';
    const progPct = Math.round(((sess.currentIndex + 1) / sess.questionIds.length) * 100);
    const toMood = isFlagged ? 'flag' : sess.remainingSec <= 300 ? 'encourage' : 'thinking';
    const toMsg = isFlagged
      ? 'Soal ini kamu tandai Ragu-ragu. Kamu bisa lanjut dulu lalu cek lagi di panel navigasi nanti!'
      : sess.remainingSec <= 300
        ? 'Waktu kurang dari 5 menit! Pastikan tidak ada soal TKP yang dibiarkan kosong ya!'
        : q.category === 'TWK'
          ? 'Fokus TWK! Cari kata kunci konstitusi, integritas, atau kaidah EYD V pada soal.'
          : q.category === 'TIU'
            ? 'Fokus TIU! Cari pola cepat, pecahan istimewa, atau eliminasi opsi untuk hemat waktu.'
            : 'Fokus TKP! Ingat tidak ada poin 0 jika dijawab — pilih yang paling proaktif, empati & taat SOP!';

    const navButtons = sess.questionIds.map((id, idx) => {
      const hasAns = sess.answers[id] !== undefined;
      const flg = !!sess.flags[id];
      if (ui.tryoutNavFilter === 'unanswered' && hasAns) return '';
      if (ui.tryoutNavFilter === 'flagged' && !flg) return '';
      const cls = ['nav-num', hasAns ? 'answered' : '', flg ? 'flagged' : '', idx === sess.currentIndex ? 'current' : ''].filter(Boolean).join(' ');
      return `<button class="${cls}" data-action="jump-tryout" data-idx="${idx}">${idx + 1}</button>`;
    }).join('');

    return `
      <div class="exam-header-bar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="cat-badge cat-${q.category}">${q.category}</span>
          <span style="font-size:.86rem;font-weight:700">Soal ${sess.currentIndex + 1} / ${sess.questionIds.length}</span>
          <span style="font-size:.78rem;color:var(--text-muted)">(${answeredCount} dijawab)</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <button class="btn-soft-dark" data-action="open-scratch" title="Buka Kertas Coret-Coretan">✏️ Coretan</button>
          <span id="live-timer" class="timer-pill ${timerClass}">⏱️ ${formatTime(sess.remainingSec)}</span>
          <button class="btn-accent" data-action="open-confirm-finish">Selesai</button>
        </div>
      </div>

      <div class="session-prog-wrap"><div class="session-prog-fill" style="width:${progPct}%"></div></div>

      <div class="exam-layout">
        <div>
          ${renderCompanionStrip(toMood, q.category, `Teman CAT • ${q.category}`, toMsg)}
          <div class="q-card">
          <div class="q-meta-row">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="cat-badge cat-${q.category}">${q.category}</span>
              ${renderDiffBadge(q.difficulty)}
              <span class="subtopic-tag">${esc(q.subtopic)}</span>
            </div>
            <button class="btn-soft" data-action="toggle-bookmark" data-qid="${q.id}" title="Simpan soal ke Bookmark">
              ${ICONS.bookmark(isBookmarked)} ${isBookmarked ? 'Tersimpan' : 'Simpan'}
            </button>
          </div>

          <div class="q-text">${esc(q.question)}</div>
          ${q.figureSvg ? q.figureSvg : ''}

          <div class="options-list">
            ${q.options.map((opt, idx) => `
              <button class="opt-btn ${chosen === idx ? 'selected' : ''}" data-action="pick-tryout-opt" data-idx="${idx}">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join('')}
          </div>

          <div class="exam-actions-bar">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn-soft" data-action="prev-tryout" ${sess.currentIndex === 0 ? 'disabled style="opacity:.45"' : ''}>← Sebelumnya</button>
              <button class="btn-soft ${isFlagged ? 'amber-active' : ''}" data-action="toggle-flag">
                ${ICONS.flag} ${isFlagged ? 'Ragu-ragu' : 'Tandai Ragu'}
              </button>
            </div>
            ${sess.currentIndex < sess.questionIds.length - 1
              ? `<button class="btn-dark" data-action="next-tryout">Simpan & Lanjut →</button>`
              : `<button class="btn-accent" data-action="open-confirm-finish">Kumpulkan Ujian ✓</button>`}
          </div>
          </div>
        </div>

        <aside class="nav-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
            <strong style="font-size:.88rem">Navigasi Nomor (${pkg.short})</strong>
          </div>
          <div style="display:flex;gap:6px;margin-bottom:8px">
            <button class="pkg-pill ${ui.tryoutNavFilter === 'all' ? 'active' : ''}" style="padding:5px 10px;font-size:.73rem" data-action="nav-filter" data-filter="all">Semua</button>
            <button class="pkg-pill ${ui.tryoutNavFilter === 'unanswered' ? 'active' : ''}" style="padding:5px 10px;font-size:.73rem" data-action="nav-filter" data-filter="unanswered">Kosong (${sess.questionIds.length - answeredCount})</button>
            <button class="pkg-pill ${ui.tryoutNavFilter === 'flagged' ? 'active' : ''}" style="padding:5px 10px;font-size:.73rem" data-action="nav-filter" data-filter="flagged">Ragu (${flaggedCount})</button>
          </div>
          <div class="nav-grid">${navButtons || '<div style="grid-column:1/-1;text-align:center;font-size:.8rem;color:var(--text-muted);padding:16px">Tidak ada nomor di filter ini.</div>'}</div>
          <div class="legend-row">
            <span><i class="legend-dot" style="background:#16a34a"></i>Dijawab</span>
            <span><i class="legend-dot" style="background:#f59e0b"></i>Ragu</span>
            <span><i class="legend-dot" style="background:#2c2c34"></i>Belum</span>
          </div>
          <div style="margin-top:12px;font-size:.73rem;color:var(--text-muted)">Tips: Tekan keyboard A–E untuk memilih jawaban, panah ← / → pindah nomor.</div>
        </aside>
      </div>
    `;
  }

  function renderTryoutResult(prof, res) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const filteredIds = (res.questionIds || []).filter(qid => {
      const q = QUESTION_MAP[qid];
      if (!q) return false;
      const ans = res.answers ? res.answers[qid] : undefined;
      if (ui.reviewFilter === 'TWK' || ui.reviewFilter === 'TIU' || ui.reviewFilter === 'TKP') {
        return q.category === ui.reviewFilter;
      }
      if (ui.reviewFilter === 'wrong') {
        if (q.category === 'TKP') return ans === undefined || (q.scores[ans] || 0) < 4;
        return ans !== q.answer;
      }
      return true;
    });

    return `
      <div class="${res.passedAll ? 'status-banner-pass' : 'status-banner-fail'}">
        <div style="font-size:.82rem;font-weight:700;opacity:.92;margin-bottom:4px">${esc(res.pkgName)} • Durasi ${formatTime(res.durationSec)}</div>
        <h2 style="font-family:var(--font-serif);font-size:1.7rem;margin-bottom:6px">
          ${res.passedAll ? '🎉 LULUS AMBANG BATAS SKD!' : '💪 BELUM LULUS PASSING GRADE'}
        </h2>
        <div style="font-size:1.05rem;font-weight:800">Total Skor: ${res.totalScore} / ${res.maxTotal}</div>
      </div>

      <div class="score-trio">
        <div class="score-box">
          <span class="cat-badge cat-TWK">TWK</span>
          <div style="font-family:var(--font-serif);font-size:1.8rem;font-weight:700;margin:6px 0 2px">${res.scores.TWK}</div>
          <div style="font-size:.76rem;color:${res.passTWK ? '#16a34a' : '#dc2626'};font-weight:700">
            ${res.passTWK ? '✓ Lulus' : '✕ Belum'} (PG ≥ ${res.pg.TWK})
          </div>
        </div>
        <div class="score-box">
          <span class="cat-badge cat-TIU">TIU</span>
          <div style="font-family:var(--font-serif);font-size:1.8rem;font-weight:700;margin:6px 0 2px">${res.scores.TIU}</div>
          <div style="font-size:.76rem;color:${res.passTIU ? '#16a34a' : '#dc2626'};font-weight:700">
            ${res.passTIU ? '✓ Lulus' : '✕ Belum'} (PG ≥ ${res.pg.TIU})
          </div>
        </div>
        <div class="score-box">
          <span class="cat-badge cat-TKP">TKP</span>
          <div style="font-family:var(--font-serif);font-size:1.8rem;font-weight:700;margin:6px 0 2px">${res.scores.TKP}</div>
          <div style="font-size:.76rem;color:${res.passTKP ? '#16a34a' : '#dc2626'};font-weight:700">
            ${res.passTKP ? '✓ Lulus' : '✕ Belum'} (PG ≥ ${res.pg.TKP})
          </div>
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:20px">
        <button class="btn-white" data-action="close-result">← Kembali ke Menu Tryout</button>
        <button class="btn-accent" data-action="nav-tab" data-tab="insight">Lihat Grafik Progres →</button>
      </div>

      <div class="section-head">
        <div class="section-title">Pembahasan Lengkap (${filteredIds.length} Soal)</div>
      </div>

      <div class="tab-pills">
        ${[['all', 'Semua'], ['wrong', 'Salah / Poin < 4'], ['TWK', 'TWK'], ['TIU', 'TIU'], ['TKP', 'TKP']].map(([f, lbl]) => `
          <button class="tab-pill ${ui.reviewFilter === f ? 'active' : ''}" data-action="review-filter" data-filter="${f}">${lbl}</button>
        `).join('')}
      </div>

      <div style="display:flex;flex-direction:column;gap:14px">
        ${filteredIds.map(qid => {
          const q = QUESTION_MAP[qid];
          const num = res.questionIds.indexOf(qid) + 1;
          const ans = res.answers ? res.answers[qid] : undefined;
          const isBM = (prof.bookmarks || []).includes(qid);
          let badge = '';
          if (q.category === 'TKP') {
            const pts = ans !== undefined ? (q.scores[ans] || 0) : 0;
            badge = `<span class="tkp-pts-chip ${pts === 5 ? 'p5' : pts === 4 ? 'p4' : pts === 3 ? 'p3' : ''}">Poin Anda: ${pts}/5</span>`;
          } else {
            const ok = ans === q.answer;
            badge = `<span class="tkp-pts-chip ${ok ? 'p5' : ''}" style="${ok ? '' : 'background:#fee2e2;color:#b91c1c'}">${ok ? '✓ Benar (+5)' : ans === undefined ? 'Kosong (0)' : '✕ Salah (0)'}</span>`;
          }

          return `<div class="q-card">
            <div class="q-meta-row">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <strong>#${num}</strong>
                <span class="cat-badge cat-${q.category}">${q.category}</span>
                ${renderDiffBadge(q.difficulty)}
                <span class="subtopic-tag">${esc(q.subtopic)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${badge}
                <button class="btn-soft" style="padding:6px 10px" data-action="toggle-bookmark" data-qid="${q.id}">${ICONS.bookmark(isBM)}</button>
              </div>
            </div>
            <div class="q-text">${esc(q.question)}</div>
            ${q.figureSvg ? q.figureSvg : ''}
            <div class="options-list">
              ${q.options.map((opt, idx) => {
                let cls = 'opt-btn';
                let ptsBadge = '';
                if (q.category === 'TKP') {
                  const pt = q.scores[idx];
                  if (pt === 5) cls += ' correct';
                  else if (ans === idx && pt < 4) cls += ' wrong';
                  else if (ans === idx) cls += ' selected';
                  ptsBadge = `<span class="tkp-pts-chip ${pt === 5 ? 'p5' : pt === 4 ? 'p4' : ''}">${pt} pt</span>`;
                } else {
                  if (idx === q.answer) cls += ' correct';
                  else if (ans === idx) cls += ' wrong';
                }
                return `<div class="${cls}">
                  <span class="opt-letter">${letters[idx]}</span>
                  <span>${esc(opt)} ${ans === idx ? '<strong>(Pilihanmu)</strong>' : ''}</span>
                  ${ptsBadge}
                </div>`;
              }).join('')}
            </div>
            ${renderDualExplanation(
              q,
              q.category === 'TKP'
                ? `🎯 Poin Pilihanmu: ${ans !== undefined ? (q.scores[ans] || 0) : 0}/5`
                : ans === q.answer ? '✅ Jawaban Kamu Benar (+5)' : `❌ Jawaban Belum Tepat (Kunci: ${letters[q.answer]})`,
              q.category === 'TKP' ? (ans !== undefined && (q.scores[ans] || 0) >= 4) : ans === q.answer
            )}
          </div>`;
        }).join('') || '<div class="dark-panel" style="text-align:center;color:var(--text-muted)">Hebat! Tidak ada soal salah pada filter ini.</div>'}
      </div>
    `;
  }

  // ==================== LEARN TAB (PRACTICE + MATERIALS + FLASHCARDS) ====================
  function renderLearnTab(prof) {
    const subTabs = `
      <div class="tab-pills" style="justify-content:center">
        <button class="tab-pill ${ui.learnSub === 'practice' ? 'active' : ''}" data-action="learn-sub" data-sub="practice">📝 Latihan Soal</button>
        <button class="tab-pill ${ui.learnSub === 'materials' ? 'active' : ''}" data-action="learn-sub" data-sub="materials">📚 Materi SKD 2026</button>
        <button class="tab-pill ${ui.learnSub === 'flashcards' ? 'active' : ''}" data-action="learn-sub" data-sub="flashcards">⚡ Flashcard Cepat</button>
      </div>
    `;

    if (ui.learnSub === 'materials') return subTabs + renderMaterialsView(prof);
    if (ui.learnSub === 'flashcards') return subTabs + renderFlashcardsView(prof);
    return subTabs + renderPracticeView(prof);
  }

  function renderPracticeView(prof) {
    if (ui.practiceSession) {
      return renderActivePractice(prof);
    }

    const cfg = ui.practiceConfig;
    const catPool = ALL_QUESTIONS.filter(q => {
      if (cfg.category === 'BOOKMARK') return (prof.bookmarks || []).includes(q.id);
      if (cfg.category === 'MISSED') return (prof.missedIds || []).includes(q.id);
      return cfg.category === 'ALL' || q.category === cfg.category;
    });
    const subtopics = Array.from(new Set(catPool.map(q => q.subtopic)));
    const diffCounts = {
      ALL: catPool.length,
      pemula: catPool.filter(q => (q.difficulty || 'medium') === 'pemula').length,
      medium: catPool.filter(q => (q.difficulty || 'medium') === 'medium').length,
      hard: catPool.filter(q => (q.difficulty || 'medium') === 'hard').length
    };
    const diffHints = {
      ALL: 'Campuran semua tingkatan (Pemula, Medium & Hard) secara acak.',
      pemula: '🟢 Standar tes CPNS normal (TIDAK terlalu gampang) — pas untuk pemula yang baru mulai belajar agar paham pola dasar tanpa kewalahan!',
      medium: '🟡 Soal menengah terapan butuh 2 langkah analisis, cocok untuk melatih kecepatan & ketelitian.',
      hard: '🔴 Soal HOTS tingkat tinggi (kecukupan data, penalaran kompleks & opsi pengecoh mirip) untuk kejar skor 400+!'
    };

    return `
      <div class="app-narrow" style="max-width:640px">
        <div class="study-hero-banner">
          <div class="study-hero-copy">
            <span class="hl-pill hl-lavender" style="font-size:.74rem;margin-bottom:8px">✨ Belajar Step-by-Step + 3 Level</span>
            <h2 style="font-family:var(--font-serif);font-size:1.45rem;margin-bottom:5px">Latihan Bertingkat & Cara Cepat</h2>
            <p style="font-size:.83rem;color:#d4d4d8">Pilih level <strong>Pemula (Normal)</strong>, <strong>Medium</strong>, atau <strong>Hard</strong> — langsung dapat <strong>⚡ Cara Cepat Step-by-Step</strong> & <strong>📖 Pembahasan Lengkap</strong>!</p>
          </div>
          ${Visuals.studyTrioBannerSVG()}
        </div>

        <div class="dark-panel">

        <div style="margin-bottom:14px">
          <div style="font-size:.78rem;color:var(--text-muted);font-weight:700;margin-bottom:8px">1. Pilih Kategori</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            ${[
              ['ALL', `Campuran (${ALL_QUESTIONS.length})`],
              ['TWK', `TWK (${(CPNS.TWK_QUESTIONS || []).length})`],
              ['TIU', `TIU (${(CPNS.TIU_QUESTIONS || []).length})`],
              ['TKP', `TKP (${(CPNS.TKP_QUESTIONS || []).length})`],
              ['BOOKMARK', `⭐ Bookmark (${(prof.bookmarks || []).length})`],
              ['MISSED', `🎯 Pernah Salah (${(prof.missedIds || []).length})`]
            ].map(([val, lbl]) => `
              <button class="pkg-pill ${cfg.category === val ? 'active' : ''}" data-action="set-prac-cat" data-val="${val}">${lbl}</button>
            `).join('')}
          </div>
        </div>

        <div style="margin-bottom:14px">
          <div style="font-size:.78rem;color:var(--text-muted);font-weight:700;margin-bottom:8px">2. Pilih Tingkatan Soal (Pemula • Medium • Hard)</div>
          <div class="diff-picker-grid">
            ${[
              ['ALL', `🌟 Semua`, `${diffCounts.ALL} soal`],
              ['pemula', `🟢 Pemula`, `${diffCounts.pemula} soal`],
              ['medium', `🟡 Medium`, `${diffCounts.medium} soal`],
              ['hard', `🔴 Hard`, `${diffCounts.hard} soal`]
            ].map(([val, lbl, cnt]) => `
              <button class="diff-pick-btn ${cfg.difficulty === val ? 'active is-' + val : ''}" data-action="set-prac-diff" data-val="${val}">
                <span style="font-weight:800;font-size:.84rem">${lbl}</span>
                <span style="font-size:.7rem;opacity:.8">${cnt}</span>
              </button>
            `).join('')}
          </div>
          <div style="margin-top:7px;font-size:.75rem;color:#d4d4d8;background:rgba(255,255,255,.05);padding:8px 11px;border-radius:12px;line-height:1.45">
            ${diffHints[cfg.difficulty || 'ALL']}
          </div>
        </div>

        ${cfg.category !== 'BOOKMARK' && cfg.category !== 'MISSED' ? `
        <div style="margin-bottom:14px">
          <label style="font-size:.78rem;color:var(--text-muted);font-weight:700;display:block">3. Fokus Sub-topik (Kisi-Kisi 2026)</label>
          <select class="input-field" id="prac-subtopic">
            <option value="ALL">Semua Sub-topik</option>
            ${subtopics.map(st => `<option value="${esc(st)}" ${cfg.subtopic === st ? 'selected' : ''}>${esc(st)}</option>`).join('')}
          </select>
        </div>` : ''}

        <div style="margin-bottom:18px">
          <div style="font-size:.78rem;color:var(--text-muted);font-weight:700;margin-bottom:8px">4. Jumlah Soal</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            ${[5, 10, 15, 'ALL'].map(n => `
              <button class="pkg-pill ${String(cfg.count) === String(n) ? 'active' : ''}" data-action="set-prac-count" data-val="${n}">${n === 'ALL' ? 'Semua' : n + ' Soal'}</button>
            `).join('')}
          </div>
        </div>

        <button class="btn-accent" style="width:100%;justify-content:center;padding:13px" data-action="start-practice">
          ${ICONS.play} Mulai Latihan Sekarang
        </button>
        </div>
      </div>
    `;
  }

  function renderActivePractice(prof) {
    const sess = ui.practiceSession;
    if (sess.finished) {
      const maxPts = sess.questionIds.length * 5;
      const pct = Math.round((sess.earnedTotal / maxPts) * 100);
      return `
        <div class="dark-panel app-narrow" style="text-align:center">
          <div style="margin-bottom:10px">${Visuals.faceBadge(pct >= 75 ? 'green' : pct >= 55 ? 'pink' : 'orange', 64)}</div>
          <h2 style="font-family:var(--font-serif);font-size:1.6rem;margin-bottom:6px">Latihan Selesai!</h2>
          <p style="color:var(--text-muted);font-size:.9rem;margin-bottom:16px">Kamu meraih <strong style="color:#fff">${sess.earnedTotal} / ${maxPts} poin (${pct}%)</strong> dari ${sess.questionIds.length} soal.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn-white" data-action="exit-practice">Atur Latihan Baru</button>
            <button class="btn-accent" data-action="start-practice">Latihan Lagi ↻</button>
          </div>
        </div>
      `;
    }

    const qid = sess.questionIds[sess.currentIndex];
    const q = QUESTION_MAP[qid];
    const chosen = sess.answers[qid];
    const isSubmitted = !!sess.submitted[qid];
    const isBM = (prof.bookmarks || []).includes(qid);
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const progPct = Math.round(((sess.currentIndex + 1) / sess.questionIds.length) * 100);

    let isGoodAns = false;
    let compMood = 'thinking';
    let compTitle = `Teman Belajar • ${q.category}`;
    let compMsg = q.category === 'TWK'
      ? 'Baca baik-baik kata kunci soalnya ya! Setelah dijawab, aku kasih Jalan Cepat & Cara Normalnya.'
      : q.category === 'TIU'
        ? 'Coba cari pola atau trik hitungnya dulu! Nanti kita bandingkan Cara Normal vs Jalan Cepat.'
        : 'Soal TKP! Pilih jawaban yang paling proaktif, berempati, solutif, dan tetap sesuai SOP.';

    if (isSubmitted) {
      if (q.category === 'TKP') {
        const pt = q.scores[chosen] || 0;
        isGoodAns = pt >= 4;
        compMood = pt === 5 ? 'happy' : pt === 4 ? 'happy' : 'encourage';
        compTitle = pt === 5 ? '🎉 Sempurna! Poin 5!' : pt === 4 ? '👍 Bagus! Poin 4' : '💡 Yuk Cek Poin 5-nya!';
        compMsg = pt === 5
          ? 'Mantap banget! Insting TKP kamu sudah sejalan dengan standar ASN BerAKHLAK!'
          : 'Gapapa! Lihat perbedaan kata kunci Poin 5 di kotak Jalan Cepat bawah ini ya.';
      } else {
        isGoodAns = chosen === q.answer;
        compMood = isGoodAns ? 'happy' : 'encourage';
        compTitle = isGoodAns ? '🎉 Tepat Sekali! (+5 Poin)' : '💪 Semangat, Pelajari Triknya!';
        compMsg = isGoodAns
          ? 'Keren! Cek juga kotak ⚡ Jalan Cepat di bawah supaya makin ngebut pas ujian CAT nanti!'
          : 'Salah di latihan justru bikin ingat pas ujian! Yuk simak ⚡ Jalan Cepat & 📖 Cara Normal di bawah.';
      }
    }

    return `
      <div class="app-narrow" style="max-width:680px">
        <div class="exam-header-bar">
          <span style="font-size:.85rem;font-weight:700">Latihan ${sess.currentIndex + 1} / ${sess.questionIds.length}</span>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="btn-soft-dark" data-action="open-scratch" title="Buka Kertas Coret-Coretan">✏️ Coretan</button>
            <span class="glass-mini-pill" style="background:rgba(182,146,246,.22);color:#e9d5ff">Skor: ${sess.earnedTotal}</span>
            <button class="btn-soft-dark" data-action="exit-practice">Keluar</button>
          </div>
        </div>
        <div class="session-prog-wrap"><div class="session-prog-fill" style="width:${progPct}%"></div></div>
        ${renderCompanionStrip(compMood, q.category, compTitle, compMsg)}

        <div class="q-card">
          <div class="q-meta-row">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="cat-badge cat-${q.category}">${q.category}</span>
              ${renderDiffBadge(q.difficulty)}
              <span class="subtopic-tag">${esc(q.subtopic)}</span>
            </div>
            <button class="btn-soft" style="padding:6px 11px" data-action="toggle-bookmark" data-qid="${q.id}">
              ${ICONS.bookmark(isBM)} ${isBM ? 'Tersimpan' : 'Simpan'}
            </button>
          </div>

          <div class="q-text">${esc(q.question)}</div>
          ${q.figureSvg ? q.figureSvg : ''}

          <div class="options-list">
            ${q.options.map((opt, idx) => {
              let cls = 'opt-btn';
              let extra = '';
              if (isSubmitted) {
                if (q.category === 'TKP') {
                  const pt = q.scores[idx];
                  if (pt === 5) cls += ' correct';
                  else if (chosen === idx && pt < 4) cls += ' wrong';
                  else if (chosen === idx) cls += ' selected';
                  extra = `<span class="tkp-pts-chip ${pt === 5 ? 'p5' : pt === 4 ? 'p4' : pt === 3 ? 'p3' : ''}">${pt} poin</span>`;
                } else {
                  if (idx === q.answer) cls += ' correct';
                  else if (chosen === idx) cls += ' wrong';
                }
              }
              return `<button class="${cls}" ${isSubmitted ? 'disabled' : ''} data-action="answer-practice" data-qid="${q.id}" data-idx="${idx}">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${esc(opt)}</span>
                ${extra}
              </button>`;
            }).join('')}
          </div>

          ${isSubmitted ? renderDualExplanation(
            q,
            q.category === 'TKP'
              ? `🎯 Poin Pilihanmu: ${q.scores[chosen]}/5`
              : chosen === q.answer ? '✅ Jawaban Benar (+5 Poin)' : `❌ Kurang Tepat (Kunci: ${letters[q.answer]})`,
            isGoodAns
          ) : ''}

          <div class="exam-actions-bar">
            <button class="btn-soft" data-action="prev-practice" ${sess.currentIndex === 0 ? 'disabled style="opacity:.45"' : ''}>← Sebelumnya</button>
            ${sess.currentIndex < sess.questionIds.length - 1
              ? `<button class="btn-dark" data-action="next-practice">Soal Berikutnya →</button>`
              : `<button class="btn-accent" data-action="finish-practice">Lihat Ringkasan ✓</button>`}
          </div>
        </div>
      </div>
    `;
  }

  function pickTierExamplesForMaterial(mat) {
    const catQs = ALL_QUESTIONS.filter(q => q.category === mat.category);
    // Coba cocokkan kata kunci judul modul ke subtopik soal agar contoh soal sangat relevan
    const kws = (mat.title + ' ' + mat.summary).toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length >= 4);
    const scoreQ = (q) => {
      const hay = ((q.subtopic || '') + ' ' + (q.question || '')).toLowerCase();
      let sc = Array.isArray(q.stepsNormal) ? 4 : 0; // Prioritaskan soal yang punya step-by-step eksplisit!
      kws.forEach(w => { if (hay.includes(w)) sc += 2; });
      return sc;
    };
    const pick = (diff) => {
      const list = catQs.filter(q => (q.difficulty || 'medium') === diff).sort((a, b) => scoreQ(b) - scoreQ(a));
      return list[0] || catQs[0] || null;
    };
    return {
      pemula: pick('pemula'),
      medium: pick('medium'),
      hard: pick('hard')
    };
  }

  function renderMaterialsView(prof) {
    if (ui.openMaterialId) {
      const mat = CPNS.STUDY_MATERIALS.find(m => m.id === ui.openMaterialId);
      if (mat) {
        const isRead = (prof.readMaterials || []).includes(mat.id);
        const noteText = (prof.notes && prof.notes[mat.id]) || '';
        const step = ui.matStep || 1;
        const showAll = !!ui.matShowAll;
        const tierEx = pickTierExamplesForMaterial(mat);
        const curTier = ui.matTierTab || 'pemula';
        const activeEx = tierEx[curTier];
        const letters = ['A', 'B', 'C', 'D', 'E'];

        const stepTitles = [
          { n: 1, label: 'Konsep & Materi' },
          { n: 2, label: 'Contoh 3 Level' },
          { n: 3, label: 'Cara Cepat CAT' },
          { n: 4, label: 'Latihan & Catatan' }
        ];

        const renderExampleCard = (q, diffKey) => {
          if (!q) return '';
          const revealed = !!(ui.matRevealIds && ui.matRevealIds[q.id]);
          const meta = CPNS.Tiered ? CPNS.Tiered.getDifficultyMeta(diffKey) : { label: diffKey, desc: '' };
          return `
            <div class="mat-tier-example-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${renderDiffBadge(diffKey)}
                  <span class="subtopic-tag">${esc(q.subtopic)}</span>
                </div>
                <span style="font-size:.72rem;color:#64748b;font-weight:700">${esc(meta.desc)}</span>
              </div>
              <div style="font-weight:700;font-size:.94rem;color:#18181b;line-height:1.58;margin-bottom:10px;white-space:pre-line">${esc(q.question)}</div>
              ${q.figureSvg ? q.figureSvg : ''}
              <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
                ${q.options.map((opt, idx) => {
                  const isBest = q.category === 'TKP' ? (q.scores && q.scores[idx] === 5) : idx === q.answer;
                  return `<div class="mat-ex-opt ${revealed && isBest ? 'is-key' : ''}">
                    <span class="opt-letter" style="width:24px;height:24px;font-size:.76rem">${letters[idx]}</span>
                    <span style="flex:1">${esc(opt)}</span>
                    ${revealed && q.category === 'TKP' && q.scores ? `<span class="tkp-pts-chip ${q.scores[idx] === 5 ? 'p5' : q.scores[idx] === 4 ? 'p4' : ''}">${q.scores[idx]} pt</span>` : ''}
                    ${revealed && q.category !== 'TKP' && isBest ? `<span class="tkp-pts-chip p5">✓ Kunci</span>` : ''}
                  </div>`;
                }).join('')}
              </div>
              <button class="${revealed ? 'btn-soft' : 'btn-accent'}" style="width:100%;justify-content:center;padding:10px" data-action="mat-reveal-ex" data-qid="${q.id}">
                ${revealed ? '🙈 Sembunyikan Pembahasan Step-by-Step' : '👁️ Lihat Pembahasan & ⚡ Cara Cepat Step-by-Step'}
              </button>
              ${revealed ? renderDualExplanation(
                q,
                q.category === 'TKP'
                  ? `🎯 Kunci Poin 5: Opsi ${letters[q.scores.indexOf(5)]}`
                  : `✅ Kunci Jawaban: Opsi ${letters[q.answer]}`,
                true
              ) : ''}
            </div>
          `;
        };

        const fastTipSteps = CPNS.Tiered
          ? CPNS.Tiered.buildQuestionSteps({
              category: mat.category,
              subtopic: mat.title,
              fastTip: mat.tips,
              explanation: mat.example ? `${mat.example.q} → ${mat.example.a}` : mat.summary
            })
          : { fastSteps: [mat.tips], normalSteps: [mat.summary] };

        return `
          <div class="app-narrow" style="max-width:720px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px">
              <button class="btn-soft-dark" data-action="close-material">← Semua Materi</button>
              <button class="btn-soft-dark" style="font-size:.76rem" data-action="mat-toggle-all">
                ${showAll ? '🎯 Mode Step-by-Step' : '📋 Tampilkan Semua Sekaligus'}
              </button>
            </div>

            <div class="q-card">
              <div class="q-meta-row">
                <span class="cat-badge cat-${mat.category}">${mat.category} • Modul ${mat.number}</span>
                <span class="subtopic-tag">⏱️ ${mat.duration} • Step-by-Step</span>
              </div>
              <h2 style="font-family:var(--font-serif);font-size:1.48rem;margin-bottom:8px">${esc(mat.title)}</h2>
              <p style="color:#52525b;font-size:.91rem;margin-bottom:14px">${esc(mat.summary)}</p>

              <!-- Stepper Bar 4 Langkah -->
              <div class="study-stepper-bar">
                ${stepTitles.map(st => `
                  <button class="study-step-pill ${!showAll && step === st.n ? 'active' : ''} ${step > st.n ? 'done' : ''}" data-action="mat-set-step" data-step="${st.n}">
                    <span class="study-step-num">${step > st.n && !showAll ? '✓' : st.n}</span>
                    <span>${st.label}</span>
                  </button>
                `).join('')}
              </div>

              ${(showAll || step === 1) ? `
                <div class="study-step-section">
                  <div class="study-step-head">📘 Langkah 1: Pahami Konsep & Poin Inti Secara Urut</div>
                  <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:14px">
                    ${mat.keyPoints.map((pt, idx) => `
                      <div class="study-point-card">
                        <span class="step-num-dot normal">${idx + 1}</span>
                        <div style="flex:1;line-height:1.6">${esc(pt)}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${(showAll || step === 2) ? `
                <div class="study-step-section">
                  <div class="study-step-head">🎯 Langkah 2: Contoh Soal Bertingkat (Pemula Normal • Medium • Hard)</div>
                  <p style="font-size:.82rem;color:#52525b;margin-bottom:10px">Coba baca soalnya dulu dari level <strong>Pemula (Standar CPNS Normal)</strong>, naik ke <strong>Medium</strong>, lalu uji di <strong>Hard (HOTS)</strong> — klik tombol di bawah soal untuk buka pembahasan & cara cepat step-by-step!</p>
                  <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px">
                    ${[
                      ['pemula', '🟢 Contoh Pemula (Normal)'],
                      ['medium', '🟡 Contoh Medium'],
                      ['hard', '🔴 Contoh Hard (HOTS)']
                    ].map(([k, lbl]) => `
                      <button class="pkg-pill ${curTier === k ? 'active' : ''}" style="color:#18181b;border-color:${curTier === k ? '#7c3aed' : '#d4d4d8'};background:${curTier === k ? '#ede9fe' : '#f4f4f6'}" data-action="mat-tier-tab" data-val="${k}">${lbl}</button>
                    `).join('')}
                  </div>
                  ${renderExampleCard(activeEx, curTier)}
                </div>
              ` : ''}

              ${(showAll || step === 3) ? `
                <div class="study-step-section">
                  <div class="study-step-head">⚡ Langkah 3: Cara Cepat Step-by-Step & Bedah Soal Kunci</div>
                  ${mat.example ? `
                  <div style="background:#ecfdf5;border:1.5px solid #a7f3d0;border-radius:18px;padding:15px 16px;margin-bottom:14px;color:#064e3b;font-size:.9rem;line-height:1.6">
                    <strong style="display:block;margin-bottom:5px;color:#047857">🎯 Studi Kasus Inti Modul</strong>
                    <div style="margin-bottom:6px"><em>"${esc(mat.example.q)}"</em></div>
                    <div><strong>Jawaban & Alasan:</strong> ${esc(mat.example.a)}</div>
                  </div>` : ''}

                  <div class="fast-track-box" style="margin-bottom:14px">
                    <div class="fast-track-title">⚡ LANGKAH CARA CEPAT CAT (STEP-BY-STEP)</div>
                    <ol class="step-explain-list fast-steps">
                      ${fastTipSteps.fastSteps.map((s, i) => `
                        <li><span class="step-num-dot fast">${i + 1}</span><span>${esc(s)}</span></li>
                      `).join('')}
                    </ol>
                  </div>
                </div>
              ` : ''}

              ${(showAll || step === 4) ? `
                <div class="study-step-section">
                  <div class="study-step-head">🚀 Langkah 4: Catatan Pribadi & Latihan Bertingkat</div>
                  <div style="margin-bottom:14px">
                    <label style="font-size:.82rem;font-weight:700;color:#52525b;display:block;margin-bottom:6px">📝 Catatan Pribadimu (Tersimpan Offline)</label>
                    <textarea id="mat-note-input" rows="3" style="width:100%;padding:11px;border-radius:14px;border:1.5px solid #e4e4e7;font-size:.88rem" placeholder="Tulis rumus atau poin hafalanmu di sini...">${esc(noteText)}</textarea>
                    <button class="btn-soft" style="margin-top:8px" data-action="save-note" data-id="${mat.id}">Simpan Catatan</button>
                  </div>

                  <div style="background:#f5f3ff;border:1.5px solid #ddd6fe;border-radius:18px;padding:14px;margin-bottom:14px">
                    <div style="font-weight:800;font-size:.86rem;color:#4c1d95;margin-bottom:8px">🎮 Uji Pemahaman ${mat.category} Sesuai Levelmu:</div>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
                      <button class="btn-soft" style="justify-content:center;background:#dcfce7;color:#166534;font-size:.78rem" data-action="quick-practice" data-cat="${mat.category}" data-diff="pemula">🟢 Pemula</button>
                      <button class="btn-soft" style="justify-content:center;background:#fef3c7;color:#92400e;font-size:.78rem" data-action="quick-practice" data-cat="${mat.category}" data-diff="medium">🟡 Medium</button>
                      <button class="btn-soft" style="justify-content:center;background:#fee2e2;color:#991b1b;font-size:.78rem" data-action="quick-practice" data-cat="${mat.category}" data-diff="hard">🔴 Hard</button>
                    </div>
                  </div>
                </div>
              ` : ''}

              <div class="exam-actions-bar">
                ${!showAll && step > 1
                  ? `<button class="btn-soft" data-action="mat-set-step" data-step="${step - 1}">← Langkah ${step - 1}</button>`
                  : `<button class="${isRead ? 'btn-soft' : 'btn-dark'}" data-action="toggle-read" data-id="${mat.id}">${isRead ? '✅ Sudah Dipelajari' : 'Tandai Selesai'}</button>`}
                ${!showAll && step < 4
                  ? `<button class="btn-accent" data-action="mat-set-step" data-step="${step + 1}">Lanjut Langkah ${step + 1} →</button>`
                  : `<button class="btn-accent" data-action="quick-practice" data-cat="${mat.category}" data-diff="pemula">Mulai Latihan ${mat.category} →</button>`}
              </div>
            </div>
          </div>
        `;
      }
    }

    const q = ui.matSearch.trim().toLowerCase();
    const list = CPNS.STUDY_MATERIALS.filter(m => {
      if (ui.matFilter !== 'ALL' && m.category !== ui.matFilter) return false;
      if (q && !(m.title.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q) || m.keyPoints.join(' ').toLowerCase().includes(q))) return false;
      return true;
    });

    const syl = CPNS.SYLLABUS_2026;
    const totalMat = CPNS.STUDY_MATERIALS.length;
    const doneMat = (prof.readMaterials || []).filter(id => CPNS.STUDY_MATERIALS.some(m => m.id === id)).length;
    const matPct = totalMat ? Math.round((doneMat / totalMat) * 100) : 0;

    return `
      <div class="study-hero-banner">
        <div class="study-hero-copy">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <span class="hl-pill hl-lavender" style="font-size:.74rem">✨ ${esc(syl.regulation)}</span>
            <span style="font-size:.76rem;color:#d4d4d8">PG: 65 / 80 / 166</span>
          </div>
          <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:6px">Pusat Materi SKD CPNS 2026</h3>
          <div style="display:flex;flex-direction:column;gap:4px;font-size:.8rem;color:#d4d4d8;margin-bottom:12px">
            ${syl.changes2026.map(c => `<div><strong style="color:#fdba74">${c.cat}:</strong> ${esc(c.text)}</div>`).join('')}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:.76rem;margin-bottom:5px">
            <span style="color:#e4e4e7;font-weight:700">📚 Progres Belajar Materi</span>
            <span style="color:#86efac;font-weight:800">${doneMat}/${totalMat} Modul (${matPct}%)</span>
          </div>
          <div class="prog-track"><div class="prog-fill" style="width:${matPct}%;background:linear-gradient(90deg,#a78bfa,#4ade80)"></div></div>
        </div>
        ${Visuals.studyTrioBannerSVG()}
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:14px">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${['ALL', 'TWK', 'TIU', 'TKP'].map(f => `
            <button class="pkg-pill ${ui.matFilter === f ? 'active' : ''}" data-action="mat-filter" data-val="${f}">${f === 'ALL' ? 'Semua' : f}</button>
          `).join('')}
        </div>
        <input class="input-field" id="mat-search-input" style="max-width:240px;margin-top:0" placeholder="🔍 Cari materi / pasal / rumus..." value="${esc(ui.matSearch)}" />
      </div>

      <div class="material-grid">
        ${list.map(m => {
          const isRead = (prof.readMaterials || []).includes(m.id);
          return `<div class="material-card" data-action="open-material" data-id="${m.id}">
            <div class="mat-card-top mat-top-${m.category}">
              <span style="font-weight:800;font-size:.78rem;letter-spacing:.03em">${m.category} • MODUL ${m.number}</span>
              <span style="font-size:.74rem;font-weight:800;background:rgba(22,22,24,.28);padding:3px 10px;border-radius:99px">${isRead ? '✓ Selesai' : '⏱️ ' + m.duration}</span>
            </div>
            <div class="mat-card-body">
              <div>
                <h3 style="font-family:var(--font-serif);font-size:1.12rem;margin-bottom:6px;color:#161618">${esc(m.title)}</h3>
                <p style="font-size:.83rem;color:#52525b;line-height:1.5">${esc(m.summary)}</p>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:.8rem;font-weight:700;color:#161618;padding-top:8px;border-top:1px solid #f0f0f3">
                <span>${m.keyPoints.length} poin + contoh soal</span>
                <span style="color:#7c3aed">Pelajari →</span>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  function renderFlashcardsView(prof) {
    const cards = CPNS.FLASHCARDS.filter(c => ui.fcFilter === 'ALL' || c.cat === ui.fcFilter);
    if (ui.fcIndex >= cards.length) ui.fcIndex = 0;
    const card = cards[ui.fcIndex];
    const mastered = (prof.masteredCards || []).includes(card.id);

    const masteredCount = (prof.masteredCards || []).length;
    const totalCards = CPNS.FLASHCARDS.length;
    const fcPct = Math.round((masteredCount / totalCards) * 100);

    return `
      <div class="app-narrow">
        ${renderCompanionStrip(mastered ? 'happy' : 'thinking', card.cat, `Kartu Hafalan • ${masteredCount}/${totalCards} Hafal (${fcPct}%)`, ui.fcFlipped ? 'Mantap! Kalau sudah nempel di kepala, klik "Tandai Hafal" ya!' : 'Coba jawab di dalam hati dulu sebelum ketuk kartunya!')}
        <div class="session-prog-wrap"><div class="session-prog-fill" style="width:${fcPct}%"></div></div>
        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:16px">
          ${['ALL', 'TWK', 'TIU', 'TKP'].map(f => `
            <button class="pkg-pill ${ui.fcFilter === f ? 'active' : ''}" data-action="fc-filter" data-val="${f}">${f === 'ALL' ? 'Semua' : f}</button>
          `).join('')}
        </div>

        <div class="flashcard-box ${ui.fcFlipped ? 'flipped' : ''}" data-action="flip-card">
          <div style="display:flex;width:100%;justify-content:space-between;align-items:center;font-size:.78rem;font-weight:700;opacity:.85">
            <span>${card.cat} • Kartu ${ui.fcIndex + 1}/${cards.length}</span>
            <span>${ui.fcFlipped ? 'JAWABAN / RUMUS' : 'PERTANYAAN'}</span>
          </div>
          <div class="flashcard-content">${esc(ui.fcFlipped ? card.back : card.front)}</div>
          <div style="font-size:.76rem;opacity:.8">${ui.fcFlipped ? 'Klik kartu untuk kembali ke pertanyaan' : 'Ketuk kartu untuk melihat jawaban'}</div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
          <button class="btn-soft-dark" data-action="fc-prev">← Sebelumnya</button>
          <button class="${mastered ? 'btn-accent' : 'btn-white'}" data-action="fc-master" data-id="${card.id}">
            ${mastered ? '✅ Sudah Hafal' : 'Tandai Hafal'}
          </button>
          <button class="btn-soft-dark" data-action="fc-next">Berikutnya →</button>
        </div>
      </div>
    `;
  }

  // ==================== ARCADE MINI GAMES ENGINE ====================
  let fishingTimingRaf = null;
  function stopGameTimers() {
    if (gameInterval) { clearInterval(gameInterval); gameInterval = null; }
    if (gameNextTimeout) { clearTimeout(gameNextTimeout); gameNextTimeout = null; }
    if (fishingTimingRaf) { cancelAnimationFrame(fishingTimingRaf); fishingTimingRaf = null; }
  }

  function saveGameHighScore(type, score, answered) {
    let isNewRecord = false;
    let unlockedMocaci = false;
    let xpAdd = 0;
    let coinAdd = 0;
    let newAchs = [];
    Storage.mutateActiveProfile(prof => {
      const prevLv = Avatar ? Avatar.getRpgProgress(prof).level : 1;
      if (!prof.highScores) prof.highScores = { math: 0, trap: 0, matrix: 0, typo: 0, tkp5: 0, memory: 0, boss: 0, logic: 0, fishing: 0 };
      if (score > (prof.highScores[type] || 0)) {
        prof.highScores[type] = score;
        isNewRecord = score > 0;
      }
      // Give RPG XP & Coin bonus from other minigames too so EVERY game is rewarding!
      if (type !== 'fishing' && type !== 'boss' && score > 0) {
        xpAdd = Math.max(15, Math.min(90, Math.round(score * 0.3)));
        coinAdd = Math.max(15, Math.min(100, Math.round(score * 0.25)));
        prof.xp = (prof.xp || 0) + xpAdd;
        prof.coins = getProfileCoins(prof) + coinAdd;
      }
      const nextLv = Avatar ? Avatar.getRpgProgress(prof).level : 1;
      if (prevLv < 2 && nextLv >= 2) unlockedMocaci = true;
      if (Avatar && Avatar.claimNewAchievementCoins) {
        newAchs = Avatar.claimNewAchievementCoins(prof);
      }
      if (answered > 0) {
        Storage.recordActivity(prof, { sessions: 1, questions: answered, minutes: 1, mood: isNewRecord ? 'green' : 'pink' });
      }
      if (Extras) {
        Extras.addDailyQuestProgress(prof, 'dq_game', 1);
        if (answered > 0) Extras.addDailyQuestProgress(prof, 'dq_quiz', answered);
      }
    });
    if (ui.game) {
      ui.game.rewardEarned = { xp: xpAdd, coins: coinAdd, newAchs };
    }
    if (unlockedMocaci) {
      FX.play('levelup');
      if (FX.sparkleBurst) FX.sparkleBurst('💖', 18);
      FX.confetti(45);
      showToast('💖 Achievement "mocacimocil" (Lv.2) TERBUKA! Effect Love bisa dipakai di Studio Karakter!');
    } else if (newAchs.length > 0) {
      FX.play('unlock');
      FX.confetti(38);
      const a0 = newAchs[0];
      showToast(`🏆 Achievement "${a0.emoji} ${a0.title}" TERBUKA! Bonus +${a0.coinBonus} 🪙!`);
    }
    if (isNewRecord && Cloud && Cloud.isConfigured() && Cloud.isOnline()) {
      Cloud.syncProfile(Storage.getActiveProfile()).catch(() => {});
    }
    return isNewRecord;
  }

  function sumArcadeScores(h) {
    const x = h || {};
    return (x.math || 0) + (x.trap || 0) + (x.matrix || 0) +
      (x.typo || 0) + (x.tkp5 || 0) + (x.memory || 0) +
      (x.boss || 0) + (x.logic || 0) + (x.fishing || 0) + (x.mining || 0);
  }

  function startMathGame() {
    stopGameTimers();
    ui.game = {
      type: 'math',
      score: 0,
      streak: 0,
      maxStreak: 0,
      correct: 0,
      total: 0,
      timeLeft: 60,
      maxTime: 60,
      q: MiniGames.generateMathQuestion(1),
      picked: null,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    gameInterval = setInterval(() => {
      if (!ui.game || ui.game.type !== 'math' || ui.game.over) { stopGameTimers(); return; }
      ui.game.timeLeft = Math.max(0, ui.game.timeLeft - 1);
      const tEl = document.getElementById('game-time-lbl');
      const bEl = document.getElementById('game-time-bar');
      if (tEl) tEl.textContent = `⏱️ ${ui.game.timeLeft}d`;
      if (bEl) {
        bEl.style.width = `${Math.min(100, (ui.game.timeLeft / ui.game.maxTime) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (ui.game.timeLeft <= 12 ? ' danger' : '');
      }
      if (ui.game.timeLeft <= 0) {
        stopGameTimers();
        ui.game.over = true;
        ui.game.newRecord = saveGameHighScore('math', ui.game.score, ui.game.total);
        if (ui.game.newRecord) { FX.play('win'); FX.confetti(38); }
        render(true);
      }
    }, 1000);
    render(true);
  }

  function answerMathGame(idx) {
    const g = ui.game;
    if (!g || g.type !== 'math' || g.over || g.picked !== null) return;
    g.picked = idx;
    g.total++;
    const isOk = idx === g.q.answer;
    if (isOk) {
      g.correct++;
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const mult = g.streak >= 10 ? 5 : g.streak >= 5 ? 3 : g.streak >= 3 ? 2 : 1;
      const pts = 10 * mult;
      g.score += pts;
      FX.play(mult >= 2 ? 'combo' : 'correct');
      FX.floatBadge(mult >= 2 ? `+${pts} 🔥 ×${mult}` : `+${pts}`, mult >= 2 ? '#fb923c' : '#4ade80');
      if (g.streak % 5 === 0) {
        g.timeLeft = Math.min(g.maxTime, g.timeLeft + 3);
        FX.confetti(24);
        showToast(`🔥 Combo ${g.streak}! Bonus +3 detik!`);
      }
    } else {
      g.streak = 0;
      FX.play('wrong');
    }
    render();
    gameNextTimeout = setTimeout(() => {
      if (!ui.game || ui.game.type !== 'math' || ui.game.over) return;
      ui.game.q = MiniGames.generateMathQuestion(1 + Math.floor(ui.game.correct / 3));
      ui.game.picked = null;
      render();
    }, isOk ? 320 : 620);
  }

  function startTrapGame() {
    stopGameTimers();
    const deck = MiniGames.shuffle(MiniGames.TRAP_CARDS);
    ui.game = {
      type: 'trap',
      deck,
      idx: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      lives: 3,
      answered: 0,
      cardTime: 90, // 9.0 seconds in tenths
      feedback: null, // { ok, note }
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    startTrapCardTimer();
    render(true);
  }

  function startTrapCardTimer() {
    stopGameTimers();
    gameInterval = setInterval(() => {
      const g = ui.game;
      if (!g || g.type !== 'trap' || g.over || g.feedback) return;
      g.cardTime -= 1;
      const bEl = document.getElementById('game-time-bar');
      if (bEl) {
        bEl.style.width = `${Math.max(0, (g.cardTime / 90) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (g.cardTime <= 30 ? ' danger' : '');
      }
      if (g.cardTime <= 0) {
        answerTrapGame(null);
      }
    }, 100);
  }

  function answerTrapGame(choiceBool) {
    const g = ui.game;
    if (!g || g.type !== 'trap' || g.over || g.feedback) return;
    stopGameTimers();
    const card = g.deck[g.idx];
    g.answered++;
    const isOk = choiceBool !== null && choiceBool === card.isTrue;
    if (isOk) {
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const mult = g.streak >= 6 ? 3 : g.streak >= 3 ? 2 : 1;
      const pts = 15 * mult;
      g.score += pts;
      FX.play(mult >= 2 ? 'combo' : 'correct');
      FX.floatBadge(mult >= 2 ? `+${pts} 🔥 ×${mult}` : `+${pts}`, '#4ade80');
      g.feedback = { ok: true, note: card.note };
    } else {
      g.streak = 0;
      g.lives--;
      FX.play('wrong');
      g.feedback = { ok: false, note: (choiceBool === null ? 'Waktu habis! ' : '') + card.note };
    }
    render();
  }

  function nextTrapCard() {
    const g = ui.game;
    if (!g || g.type !== 'trap') return;
    if (g.lives <= 0) {
      g.over = true;
      g.newRecord = saveGameHighScore('trap', g.score, g.answered);
      if (g.newRecord) { FX.play('win'); FX.confetti(38); }
      render(true);
      return;
    }
    g.idx++;
    if (g.idx >= g.deck.length) {
      g.deck = MiniGames.shuffle(MiniGames.TRAP_CARDS);
      g.idx = 0;
    }
    g.feedback = null;
    g.cardTime = 90;
    startTrapCardTimer();
    render();
  }

  function startMatrixGame() {
    stopGameTimers();
    ui.game = {
      type: 'matrix',
      level: 1,
      score: 0,
      streak: 0,
      maxStreak: 0,
      lives: 3,
      solved: 0,
      puzzle: MiniGames.generateMatrixPuzzle(1),
      picked: null,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    render(true);
  }

  function answerMatrixGame(idx) {
    const g = ui.game;
    if (!g || g.type !== 'matrix' || g.over || g.picked !== null) return;
    g.picked = idx;
    const isOk = idx === g.puzzle.answer;
    if (isOk) {
      g.solved++;
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const pts = 20 + g.level * 5;
      g.score += pts;
      g.level++;
      FX.play(g.streak >= 3 ? 'combo' : 'correct');
      FX.floatBadge(`+${pts} ✨ Lv.${g.level}`, '#d8b4fe');
    } else {
      g.streak = 0;
      g.lives--;
      FX.play('wrong');
    }
    render();
    gameNextTimeout = setTimeout(() => {
      if (!ui.game || ui.game.type !== 'matrix') return;
      if (ui.game.lives <= 0) {
        ui.game.over = true;
        ui.game.newRecord = saveGameHighScore('matrix', ui.game.score, ui.game.solved);
        if (ui.game.newRecord) { FX.play('win'); FX.confetti(38); }
        render(true);
      } else {
        ui.game.puzzle = MiniGames.generateMatrixPuzzle(ui.game.level);
        ui.game.picked = null;
        render();
      }
    }, isOk ? 420 : 850);
  }

  // ==================== GAME 4: DETEKTIF TYPO EYD V ====================
  function startTypoGame() {
    stopGameTimers();
    ui.game = {
      type: 'typo',
      deck: MiniGames.shuffle(MiniGames.TYPO_CASES),
      idx: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      lives: 3,
      answered: 0,
      cardTime: 120,
      picked: null,
      feedback: null,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    startTypoTimer();
    render(true);
  }

  function startTypoTimer() {
    stopGameTimers();
    gameInterval = setInterval(() => {
      const g = ui.game;
      if (!g || g.type !== 'typo' || g.over || g.feedback) return;
      g.cardTime -= 1;
      const bEl = document.getElementById('game-time-bar');
      if (bEl) {
        bEl.style.width = `${Math.max(0, (g.cardTime / 120) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (g.cardTime <= 35 ? ' danger' : '');
      }
      if (g.cardTime <= 0) answerTypoGame(null);
    }, 100);
  }

  function answerTypoGame(idx) {
    const g = ui.game;
    if (!g || g.type !== 'typo' || g.over || g.feedback) return;
    stopGameTimers();
    const card = g.deck[g.idx];
    g.picked = idx;
    g.answered++;
    const isOk = idx === card.wrongIdx;
    if (isOk) {
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const mult = g.streak >= 6 ? 3 : g.streak >= 3 ? 2 : 1;
      const pts = 20 * mult;
      g.score += pts;
      FX.play(mult >= 2 ? 'combo' : 'correct');
      FX.floatBadge(mult >= 2 ? `+${pts} ✍️ ×${mult}` : `+${pts}`, '#fbbf24');
      g.feedback = { ok: true, note: `"${card.tokens[card.wrongIdx]}" → seharusnya "${card.correct}". ${card.rule}` };
    } else {
      g.streak = 0;
      g.lives--;
      FX.play('wrong');
      g.feedback = { ok: false, note: `${idx === null ? 'Waktu habis! ' : ''}Kata yang salah adalah "${card.tokens[card.wrongIdx]}" → baku: "${card.correct}". ${card.rule}` };
    }
    render();
  }

  function nextTypoCard() {
    const g = ui.game;
    if (!g || g.type !== 'typo') return;
    if (g.lives <= 0) {
      g.over = true;
      g.newRecord = saveGameHighScore('typo', g.score, g.answered);
      if (g.newRecord) { FX.play('win'); FX.confetti(38); }
      render(true);
      return;
    }
    g.idx++;
    if (g.idx >= g.deck.length) { g.deck = MiniGames.shuffle(MiniGames.TYPO_CASES); g.idx = 0; }
    g.picked = null;
    g.feedback = null;
    g.cardTime = 120;
    startTypoTimer();
    render();
  }

  // ==================== GAME 5: RADAR POIN 5 (DUEL TKP) ====================
  function startTkp5Game() {
    stopGameTimers();
    ui.game = {
      type: 'tkp5',
      deck: MiniGames.shuffle(MiniGames.TKP5_DUELS),
      idx: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      lives: 3,
      answered: 0,
      cardTime: 140,
      order5First: Math.random() < 0.5,
      pickedIs5: null,
      feedback: null,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    startTkp5Timer();
    render(true);
  }

  function startTkp5Timer() {
    stopGameTimers();
    gameInterval = setInterval(() => {
      const g = ui.game;
      if (!g || g.type !== 'tkp5' || g.over || g.feedback) return;
      g.cardTime -= 1;
      const bEl = document.getElementById('game-time-bar');
      if (bEl) {
        bEl.style.width = `${Math.max(0, (g.cardTime / 140) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (g.cardTime <= 40 ? ' danger' : '');
      }
      if (g.cardTime <= 0) answerTkp5Game(null);
    }, 100);
  }

  function answerTkp5Game(pickedIs5) {
    const g = ui.game;
    if (!g || g.type !== 'tkp5' || g.over || g.feedback) return;
    stopGameTimers();
    const card = g.deck[g.idx];
    g.pickedIs5 = pickedIs5;
    g.answered++;
    const isOk = pickedIs5 === true;
    if (isOk) {
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const mult = g.streak >= 6 ? 3 : g.streak >= 3 ? 2 : 1;
      const pts = 20 * mult;
      g.score += pts;
      FX.play(mult >= 2 ? 'combo' : 'correct');
      FX.floatBadge(mult >= 2 ? `+${pts} 🎯 ×${mult}` : `+${pts} Poin 5!`, '#4ade80');
      g.feedback = { ok: true, note: card.reason };
    } else {
      g.streak = 0;
      g.lives--;
      FX.play('wrong');
      g.feedback = { ok: false, note: (pickedIs5 === null ? 'Waktu habis! ' : 'Itu baru Poin 4! ') + card.reason };
    }
    render();
  }

  function nextTkp5Card() {
    const g = ui.game;
    if (!g || g.type !== 'tkp5') return;
    if (g.lives <= 0) {
      g.over = true;
      g.newRecord = saveGameHighScore('tkp5', g.score, g.answered);
      if (g.newRecord) { FX.play('win'); FX.confetti(38); }
      render(true);
      return;
    }
    g.idx++;
    if (g.idx >= g.deck.length) { g.deck = MiniGames.shuffle(MiniGames.TKP5_DUELS); g.idx = 0; }
    g.order5First = Math.random() < 0.5;
    g.pickedIs5 = null;
    g.feedback = null;
    g.cardTime = 140;
    startTkp5Timer();
    render();
  }

  // ==================== GAME 6: COCOKKAN KARTU (MEMORY MATCH) ====================
  function startMemoryGame(deckId) {
    stopGameTimers();
    const chosenDeck = deckId || 'uud';
    const board = MiniGames.createMemoryBoard(chosenDeck);
    ui.game = {
      type: 'memory',
      deckId: chosenDeck,
      board,
      flipped: [],
      mismatchPair: null,
      moves: 0,
      matchedCount: 0,
      elapsedSec: 0,
      score: 0,
      stars: 3,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    gameInterval = setInterval(() => {
      if (!ui.game || ui.game.type !== 'memory' || ui.game.over) { stopGameTimers(); return; }
      ui.game.elapsedSec++;
      const tEl = document.getElementById('game-time-lbl');
      if (tEl) tEl.textContent = `⏱️ ${ui.game.elapsedSec}d`;
    }, 1000);
    render(true);
  }

  function flipMemoryCard(idx) {
    const g = ui.game;
    if (!g || g.type !== 'memory' || g.over || g.mismatchPair) return;
    const card = g.board.cards[idx];
    if (!card || card.matched || g.flipped.includes(idx) || g.flipped.length >= 2) return;
    FX.play('flip');
    g.flipped.push(idx);
    if (g.flipped.length < 2) {
      render();
      return;
    }
    g.moves++;
    const [a, b] = g.flipped;
    const ca = g.board.cards[a], cb = g.board.cards[b];
    if (ca.pairId === cb.pairId) {
      ca.matched = true;
      cb.matched = true;
      g.matchedCount++;
      g.flipped = [];
      FX.play('correct');
      FX.floatBadge('✨ Cocok!', '#818cf8');
      if (g.matchedCount >= 6) {
        stopGameTimers();
        g.score = Math.max(120, 620 - g.moves * 18 - g.elapsedSec * 3);
        g.stars = g.moves <= 9 ? 3 : g.moves <= 13 ? 2 : 1;
        g.over = true;
        g.newRecord = saveGameHighScore('memory', g.score, 6);
        FX.play('win');
        FX.confetti(40);
        render(true);
        return;
      }
      render();
    } else {
      g.mismatchPair = [a, b];
      FX.play('wrong');
      render();
      gameNextTimeout = setTimeout(() => {
        if (!ui.game || ui.game.type !== 'memory') return;
        ui.game.flipped = [];
        ui.game.mismatchPair = null;
        render();
      }, 680);
    }
  }

  // ==================== GAME 7: BOSS BATTLE SKD ====================
  function startBossSelect() {
    stopGameTimers();
    ui.game = {
      type: 'boss',
      phase: 'select',
      over: false
    };
    ui.tab = 'arcade';
    render(true);
  }

  function startBossFight(bossId) {
    stopGameTimers();
    const prof = Storage.getActiveProfile();
    const rpg = Avatar ? Avatar.getRpgProgress(prof) : { level: 1, bonusHp: 0, bonusAtk: 0 };
    const boss = MiniGames.BOSS_ROSTER.find(b => b.id === bossId) || MiniGames.BOSS_ROSTER[0];
    const m1 = boss.minions[0];
    const usedIds = [];
    const q = MiniGames.pickQuestionByTier(ALL_QUESTIONS, m1.tier || 1, boss.category, usedIds);
    usedIds.push(q.id);
    const activePet = Extras ? Extras.getActivePet(prof) : { hp: 0, atk: 0, coinPct: 0 };
    const pMax = 100 + (rpg.bonusHp || 0) + (activePet.hp || 0);

    ui.game = {
      type: 'boss',
      phase: 'battle',
      boss,
      stageIdx: 0, // 0 = Minion 1, 1 = Minion 2, 2 = FINAL BOSS
      enemy: { ...m1, isBoss: false },
      playerHp: pMax,
      playerMaxHp: pMax,
      atkBonus: (rpg.bonusAtk || 0) + (activePet.atk || 0),
      bossHp: m1.maxHp,
      bossMaxHp: m1.maxHp,
      q,
      usedQIds: usedIds,
      score: 0,
      coinsEarned: 0,
      xpEarned: 0,
      streak: 0,
      maxStreak: 0,
      answered: 0,
      turnTime: 240,
      turnMaxTime: 240,
      picked: null,
      hurtTarget: null,
      turnMsg: m1.taunt,
      turnTip: '',
      victory: false,
      newBadge: false,
      over: false,
      newRecord: false
    };
    startBossTurnTimer();
    render(true);
  }

  function startBossTurnTimer() {
    stopGameTimers();
    gameInterval = setInterval(() => {
      const g = ui.game;
      if (!g || g.type !== 'boss' || g.phase !== 'battle' || g.over || g.picked !== null) return;
      g.turnTime -= 1;
      const bEl = document.getElementById('game-time-bar');
      if (bEl) {
        bEl.style.width = `${Math.max(0, (g.turnTime / (g.turnMaxTime || 220)) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (g.turnTime <= 60 ? ' danger' : '');
      }
      if (g.turnTime <= 0) answerBossTurn(null);
    }, 100);
  }

  function answerBossTurn(idx) {
    const g = ui.game;
    if (!g || g.type !== 'boss' || g.phase !== 'battle' || g.over || g.picked !== null) return;
    stopGameTimers();
    const q = g.q;
    g.picked = idx === null ? -1 : idx;
    g.answered++;

    let isHit = false;
    let isPerfect = false;
    if (idx !== null) {
      if (q.category === 'TKP') {
        const pt = (q.scores && q.scores[idx]) || 0;
        isHit = pt >= 4;
        isPerfect = pt === 5;
      } else {
        isHit = idx === q.answer;
        isPerfect = isHit && g.turnTime >= (g.turnMaxTime || 220) * 0.58;
      }
    }

    if (isHit) {
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const isCrit = isPerfect || g.streak >= 2;
      const dmg = (isCrit ? 35 : 24) + (g.atkBonus || 0);
      g.bossHp = Math.max(0, g.bossHp - dmg);
      g.hurtTarget = 'boss';
      g.lastDmg = dmg;
      g.lastCrit = isCrit;
      g.score += isCrit ? 65 : 40;
      g.turnMsg = isCrit
        ? `⚡ CRITICAL HIT! Karaktermu memberi ${dmg} DMG ke ${g.enemy.name}!`
        : `⚔️ Tepat! Seranganmu mengenai ${g.enemy.name} (-${dmg} HP)!`;
      FX.play(isCrit ? 'crit' : 'sword');
      if (navigator.vibrate) navigator.vibrate(isCrit ? [35, 25, 45] : 22);
      if (FX.screenShake) FX.screenShake(isCrit);
      if (FX.hitFlash) FX.hitFlash(isCrit ? 'rgba(250,204,21,0.38)' : 'rgba(74,222,128,0.28)');
      if (isCrit && FX.sparkleBurst) FX.sparkleBurst('⚡', 10);
      FX.floatBadge(isCrit ? `-${dmg} CRIT! ⚡` : `-${dmg} HIT! ⚔️`, '#fde047');
    } else {
      g.streak = 0;
      const dmg = g.enemy.isBoss ? 26 : 18;
      g.playerHp = Math.max(0, g.playerHp - dmg);
      g.hurtTarget = 'player';
      g.lastDmg = dmg;
      g.lastCrit = false;
      g.turnMsg = idx === null
        ? `⏰ Waktu habis! ${g.enemy.name} menyerang balik (-${dmg} HP)!`
        : `💥 Meleset! ${g.enemy.name} membalas serangan (-${dmg} HP)!`;
      FX.play('bossHit');
      if (navigator.vibrate) navigator.vibrate([55, 35, 55]);
      if (FX.screenShake) FX.screenShake(true);
      if (FX.hitFlash) FX.hitFlash('rgba(244,63,94,0.38)');
      FX.floatBadge(`-${dmg} HP! 💥`, '#f43f5e');
    }
    g.turnTip = q.fastTip || q.explanation;
    render();
  }

  function nextBossTurn() {
    const g = ui.game;
    if (!g || g.type !== 'boss' || g.phase !== 'battle') return;

    if (g.playerHp <= 0) {
      g.victory = false;
      g.over = true;
      g.newRecord = saveGameHighScore('boss', g.score, g.answered);
      render(true);
      return;
    }

    if (g.bossHp <= 0) {
      // Defeated current enemy!
      if (g.stageIdx < 2) {
        // Defeated Minion 1 or Minion 2 -> Reward + Heal + Advance Stage!
        const rewardCoins = g.enemy.coins || 25;
        const rewardXp = g.enemy.xp || 30;
        g.coinsEarned += rewardCoins;
        g.xpEarned += rewardXp;
        g.score += 75;
        g.playerHp = Math.min(g.playerMaxHp, g.playerHp + 25);

        Storage.mutateActiveProfile(prof => {
          prof.coins = getProfileCoins(prof) + rewardCoins;
          prof.xp = (prof.xp || 0) + rewardXp;
          prof.minionsDefeated = (prof.minionsDefeated || 0) + 1;
        });

        g.stageIdx++;
        if (g.stageIdx === 1) {
          const m2 = g.boss.minions[1];
          g.enemy = { ...m2, isBoss: false };
          g.bossHp = m2.maxHp;
          g.bossMaxHp = m2.maxHp;
          g.turnMaxTime = 220;
          g.turnMsg = `🎉 Anak Buah 1 kalah (+${rewardCoins}🪙, +25 HP)! Kini hadapi ${m2.name}!`;
        } else {
          g.enemy = { id: g.boss.id, name: g.boss.name, title: g.boss.title, maxHp: g.boss.maxHp, tier: 3, isBoss: true };
          g.bossHp = g.boss.maxHp;
          g.bossMaxHp = g.boss.maxHp;
          g.turnMaxTime = 200;
          g.turnMsg = `🔥 SEMUA ANAK BUAH KALAH (+${rewardCoins}🪙, +25 HP)! FINAL BOSS ${g.boss.name.toUpperCase()} MUNCUL!`;
        }
        const tier = g.stageIdx === 1 ? 2 : 3;
        g.q = MiniGames.pickQuestionByTier(ALL_QUESTIONS, tier, g.boss.category, g.usedQIds);
        g.usedQIds.push(g.q.id);
        g.picked = null;
        g.hurtTarget = null;
        g.turnTime = g.turnMaxTime;
        g.turnTip = '';
        FX.play('win');
        FX.confetti(22);
        startBossTurnTimer();
        render(true);
        return;
      }

      // Stage 2 (FINAL BOSS) defeated!
      const isRaid = !!g.boss.isRaid;
      const activePet = Extras ? Extras.getActivePet(Storage.getActiveProfile()) : { coinPct: 0, xpPct: 0 };
      const finalCoins = Math.round((isRaid ? 300 : 100) * (1 + (activePet.coinPct || 0) / 100));
      const finalXp = Math.round((isRaid ? 250 : 120) * (1 + (activePet.xpPct || 0) / 100));
      g.victory = true;
      g.score += (isRaid ? 320 : 180) + g.playerHp;
      g.coinsEarned += finalCoins;
      g.xpEarned += finalXp;
      g.over = true;
      let unlocked = false;
      Storage.mutateActiveProfile(prof => {
        if (!Array.isArray(prof.bossBadges)) prof.bossBadges = [];
        if (!prof.bossBadges.includes(g.boss.id)) {
          prof.bossBadges.push(g.boss.id);
          unlocked = true;
        }
        prof.coins = getProfileCoins(prof) + finalCoins;
        prof.xp = (prof.xp || 0) + finalXp;
      });
      g.newBadge = unlocked;
      g.newRecord = saveGameHighScore('boss', g.score, g.answered);
      FX.play('levelup');
      if (FX.sparkleBurst) FX.sparkleBurst('🪙', 14);
      FX.confetti(52);
      render(true);
      return;
    }

    const tier = g.stageIdx === 0 ? 1 : g.stageIdx === 1 ? 2 : 3;
    g.q = MiniGames.pickQuestionByTier(ALL_QUESTIONS, tier, g.boss.category, g.usedQIds);
    g.usedQIds.push(g.q.id);
    g.picked = null;
    g.hurtTarget = null;
    g.turnTime = g.turnMaxTime || 220;
    g.turnMsg = g.enemy.isBoss
      ? g.boss.taunts[g.answered % g.boss.taunts.length]
      : g.enemy.taunt;
    g.turnTip = '';
    startBossTurnTimer();
    render();
  }

  // ==================== GAME 8: LOGIKA KILAT (TIU SILOGISME & INDUKTIF) ====================
  function startLogicGame() {
    stopGameTimers();
    ui.game = {
      type: 'logic',
      deck: MiniGames.shuffle(MiniGames.LOGIC_CASES),
      idx: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      lives: 3,
      answered: 0,
      cardTime: 130,
      feedback: null,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    startLogicTimer();
    render(true);
  }

  function startLogicTimer() {
    stopGameTimers();
    gameInterval = setInterval(() => {
      const g = ui.game;
      if (!g || g.type !== 'logic' || g.over || g.feedback) return;
      g.cardTime -= 1;
      const bEl = document.getElementById('game-time-bar');
      if (bEl) {
        bEl.style.width = `${Math.max(0, (g.cardTime / 130) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (g.cardTime <= 38 ? ' danger' : '');
      }
      if (g.cardTime <= 0) answerLogicGame(null);
    }, 100);
  }

  function answerLogicGame(verdict) {
    const g = ui.game;
    if (!g || g.type !== 'logic' || g.over || g.feedback) return;
    stopGameTimers();
    const card = g.deck[g.idx];
    g.answered++;
    const isOk = verdict !== null && verdict === card.verdict;
    if (isOk) {
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const mult = g.streak >= 6 ? 3 : g.streak >= 3 ? 2 : 1;
      const pts = 20 * mult;
      g.score += pts;
      FX.play(mult >= 2 ? 'combo' : 'correct');
      FX.floatBadge(mult >= 2 ? `+${pts} 🔗 ×${mult}` : `+${pts}`, '#38bdf8');
      g.feedback = { ok: true, note: card.note };
    } else {
      g.streak = 0;
      g.lives--;
      FX.play('wrong');
      const vLabel = card.verdict === 'valid' ? 'SAH' : card.verdict === 'fallacy' ? 'SALAH / SESAT' : 'TIDAK DAPAT DISIMPULKAN';
      g.feedback = { ok: false, note: `${verdict === null ? 'Waktu habis! ' : ''}Status yang tepat: ${vLabel}. ${card.note}` };
    }
    render();
  }

  function nextLogicCard() {
    const g = ui.game;
    if (!g || g.type !== 'logic') return;
    if (g.lives <= 0) {
      g.over = true;
      g.newRecord = saveGameHighScore('logic', g.score, g.answered);
      if (g.newRecord) { FX.play('win'); FX.confetti(38); }
      render(true);
      return;
    }
    g.idx++;
    if (g.idx >= g.deck.length) { g.deck = MiniGames.shuffle(MiniGames.LOGIC_CASES); g.idx = 0; }
    g.feedback = null;
    g.cardTime = 130;
    startLogicTimer();
    render();
  }

  // ==================== GAME 9: MANCING SKD 3D (FISHING + QUIZ + ROD SHOP!) ====================
  function startFishingGame() {
    stopGameTimers();
    const prof = Storage.getActiveProfile();
    const rod = getProfileRod(prof);
    ui.game = {
      type: 'fishing',
      phase: 'idle', // 'idle' | 'waiting' | 'bite' | 'quiz' | 'caught' | 'escaped'
      catFilter: 'ALL',
      lines: rod.maxLines || 3,
      maxLines: rod.maxLines || 3,
      score: 0,
      coinsSession: 0,
      streak: 0,
      maxStreak: 0,
      catches: [],
      answered: 0,
      hookedFish: null,
      q: null,
      qTime: 250,
      qMaxTime: 250,
      usedQIds: [],
      lastPts: 0,
      lastCoins: 0,
      lastJumbo: false,
      lastMsg: '',
      lastTip: '',
      showDex: false,
      showShop: false,
      showMap: false,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    render(true);
  }

  function selectOrUnlockIsland(islandId) {
    if (!Avatar) return;
    const isl = Avatar.getIsland(islandId);
    let status = '';
    Storage.mutateActiveProfile(prof => {
      const unlocked = getProfileIslands(prof);
      if (unlocked.includes(isl.id)) {
        prof.activeIsland = isl.id;
        status = 'switched';
        return;
      }
      const fishSpeciesCnt = Object.keys(prof.fishDex || {}).length;
      const coins = getProfileCoins(prof);
      if (fishSpeciesCnt >= isl.unlockFish) {
        prof.unlockedIslands = [...unlocked, isl.id];
        prof.activeIsland = isl.id;
        status = 'unlocked_free';
      } else if (coins >= isl.unlockCoins) {
        prof.coins = coins - isl.unlockCoins;
        prof.unlockedIslands = [...unlocked, isl.id];
        prof.activeIsland = isl.id;
        status = 'unlocked_coins';
      } else {
        status = 'locked';
      }
    });
    if (status === 'locked') {
      FX.play('wrong');
      showToast(`🔒 Butuh ${isl.unlockFish} spesies ikan ATAU ${isl.unlockCoins} 🪙 untuk buka ${isl.name}!`);
    } else if (status === 'unlocked_free' || status === 'unlocked_coins') {
      if (ui.game && ui.game.type === 'fishing') ui.game.showMap = false;
      FX.play('unlock');
      if (FX.sparkleBurst) FX.sparkleBurst('✨', 14);
      FX.confetti(34);
      showToast(`🗺️ Pulau Baru Terbuka: ${isl.emoji} ${isl.name} (${isl.diffLabel})!`);
    } else {
      if (ui.game && ui.game.type === 'fishing') ui.game.showMap = false;
      FX.play('tap');
      showToast(`⛵ Berlayar ke ${isl.emoji} ${isl.name}!`);
    }
  }

  function buyFishingRod(rodId) {
    if (!Avatar) return;
    const rod = Avatar.getRod(rodId);
    let result = '';
    Storage.mutateActiveProfile(prof => {
      const owned = getProfileOwnedRods(prof);
      const coins = getProfileCoins(prof);
      if (owned.includes(rod.id)) {
        prof.equippedRod = rod.id;
        result = 'equipped';
        return;
      }
      if (coins < rod.price) {
        result = 'poor';
        return;
      }
      prof.coins = coins - rod.price;
      prof.ownedRods = [...owned, rod.id];
      prof.equippedRod = rod.id;
      result = 'bought';
    });
    if (result === 'poor') {
      FX.play('wrong');
      showToast(`🪙 Koin belum cukup! Butuh ${rod.price} koin.`);
    } else if (result === 'bought') {
      if (ui.game && ui.game.type === 'fishing') {
        ui.game.maxLines = rod.maxLines || 3;
        if (ui.game.lines < ui.game.maxLines) ui.game.lines = ui.game.maxLines;
      }
      FX.play('unlock');
      if (FX.sparkleBurst) FX.sparkleBurst('✨', 12);
      FX.confetti(32);
      showToast(`🎉 Berhasil membeli & memakai ${rod.emoji} ${rod.name}!`);
    } else {
      FX.play('correct');
      showToast(`${rod.emoji} ${rod.name} dipakai!`);
    }
  }

  function equipFishingRod(rodId) {
    if (!Avatar) return;
    const rod = Avatar.getRod(rodId);
    Storage.mutateActiveProfile(prof => {
      const owned = getProfileOwnedRods(prof);
      if (owned.includes(rod.id)) prof.equippedRod = rod.id;
    });
    if (ui.game && ui.game.type === 'fishing') {
      ui.game.maxLines = rod.maxLines || 3;
      ui.game.lines = Math.min(ui.game.maxLines, Math.max(ui.game.lines, 1));
    }
    FX.play('tap');
    showToast(`${rod.emoji} ${rod.name} aktif!`);
  }

  function castFishingLine() {
    const g = ui.game;
    if (!g || g.type !== 'fishing' || g.phase !== 'idle') return;
    stopGameTimers();
    g.phase = 'casting';
    g.showDex = false;
    g.showShop = false;
    g.showMap = false;
    g.showMarket = false;
    FX.play('cast');
    if (navigator.vibrate) navigator.vibrate(25);
    render();

    // Splash sound right when the parabolic bobber hits the water (~640ms)
    setTimeout(() => {
      if (!ui.game || ui.game.type !== 'fishing' || ui.game.phase !== 'casting') return;
      FX.play('tap');
      if (navigator.vibrate) navigator.vibrate(15);
    }, 640);

    // Finish 920ms cast animation -> smoothly enter waiting -> fish bite!
    gameNextTimeout = setTimeout(() => {
      if (!ui.game || ui.game.type !== 'fishing' || ui.game.phase !== 'casting') return;
      ui.game.phase = 'waiting';
      render();

      const waitMs = MiniGames.randInt(1300, 2700);
      gameNextTimeout = setTimeout(() => {
        if (!ui.game || ui.game.type !== 'fishing' || ui.game.phase !== 'waiting') return;
        ui.game.phase = 'bite';
        FX.play('bite');
        if (navigator.vibrate) navigator.vibrate([45, 35, 80]);
        if (FX.screenShake) FX.screenShake(false);
        if (FX.hitFlash) FX.hitFlash('rgba(250,204,21,0.34)');
        render();
        // Give 3.2s reaction window to strike!
        gameNextTimeout = setTimeout(() => {
          if (!ui.game || ui.game.type !== 'fishing' || ui.game.phase !== 'bite') return;
          ui.game.phase = 'idle';
          showToast('😅 Telat tarik! Ikannya kabur, tapi tali aman. Lempar lagi!');
        }, 3200);
      }, waitMs);
    }, 920);
  }

  function startFishingTimingLoop() {
    if (fishingTimingRaf) { cancelAnimationFrame(fishingTimingRaf); fishingTimingRaf = null; }
    let lastTs = performance.now();
    function tick(now) {
      const g = ui.game;
      if (!g || g.type !== 'fishing' || g.phase !== 'timing' || g.timingLocked) {
        fishingTimingRaf = null;
        return;
      }
      const dt = Math.min(48, Math.max(4, now - lastTs)) / 16.6667; // 60fps-normalized delta time (smooth on 60Hz/90Hz/120Hz!)
      lastTs = now;
      g.timingPos += g.timingDir * g.timingSpeed * dt;
      if (g.timingPos >= 97) { g.timingPos = 97; g.timingDir = -1; }
      else if (g.timingPos <= 3) { g.timingPos = 3; g.timingDir = 1; }
      const nEl = document.getElementById('roblox-needle');
      if (nEl) nEl.style.left = g.timingPos.toFixed(2) + '%';
      fishingTimingRaf = requestAnimationFrame(tick);
    }
    fishingTimingRaf = requestAnimationFrame(tick);
  }

  function reelHookedFish() {
    const g = ui.game;
    if (!g || g.type !== 'fishing' || g.phase !== 'bite') return;
    stopGameTimers();
    const prof = Storage.getActiveProfile();
    const isl = getActiveIsland(prof);
    g.phase = 'timing';
    g.timingPos = 8;
    g.timingDir = 1;
    g.timingSpeed = 1.42 + ((isl.tier || 1) - 1) * 0.24;
    g.timingLocked = false;
    g.timingQuality = null;
    FX.play('flip');
    if (navigator.vibrate) navigator.vibrate(25);
    render();
    startFishingTimingLoop();
  }

  function lockFishingTiming() {
    const g = ui.game;
    if (!g || g.type !== 'fishing' || g.phase !== 'timing' || g.timingLocked) return;
    if (fishingTimingRaf) { cancelAnimationFrame(fishingTimingRaf); fishingTimingRaf = null; }
    g.timingLocked = true;
    const p = g.timingPos;
    let quality = 'miss';
    if (p >= 44 && p <= 56) quality = 'perfect';
    else if (p >= 28 && p <= 72) quality = 'good';
    g.timingQuality = quality;

    if (quality === 'perfect') {
      FX.play('crit');
      FX.confetti(28);
      if (navigator.vibrate) navigator.vibrate([25, 20, 45]);
      if (FX.hitFlash) FX.hitFlash('rgba(74,222,128,0.34)');
      FX.floatBadge('🌟 PERFECT! Ikan Bagus + Soal Nyaman!', '#4ade80');
    } else if (quality === 'good') {
      FX.play('correct');
      if (navigator.vibrate) navigator.vibrate(25);
      FX.floatBadge('👍 GOOD TIMING!', '#38bdf8');
    } else {
      FX.play('wrong');
      if (FX.screenShake) FX.screenShake(true);
      if (FX.hitFlash) FX.hitFlash('rgba(244,63,94,0.34)');
      if (navigator.vibrate) navigator.vibrate([60, 35, 60]);
      FX.floatBadge('💥 MISS! Ikan Biasa + Soal Susah!', '#f43f5e');
    }
    render();

    gameNextTimeout = setTimeout(() => {
      if (!ui.game || ui.game.type !== 'fishing' || ui.game.phase !== 'timing') return;
      launchFishingQuizAfterTiming(quality);
    }, 850);
  }

  function launchFishingQuizAfterTiming(quality) {
    const g = ui.game;
    if (!g || g.type !== 'fishing') return;
    stopGameTimers();
    const prof = Storage.getActiveProfile();
    const rod = getProfileRod(prof);
    const isl = getActiveIsland(prof);
    const activePet = Extras ? Extras.getActivePet(prof) : { luck: 0 };
    let baitLuck = 0;
    if (g.activeBait && prof.baits && (prof.baits[g.activeBait] || 0) > 0) {
      baitLuck = g.activeBait === 'mythic' ? 11 : 5;
      Storage.mutateActiveProfile(p => {
        if (Extras) Extras.ensureDailyState(p);
        p.baits[g.activeBait] = Math.max(0, (p.baits[g.activeBait] || 0) - 1);
      });
      if (((Storage.getActiveProfile().baits || {})[g.activeBait] || 0) <= 0) g.activeBait = null;
    }
    const luckTotal = g.streak + (rod.luckBonus || 0) + (activePet.luck || 0) + baitLuck + (quality === 'perfect' ? 8 : 0);
    const fish = MiniGames.rollFishByIsland(isl.id, luckTotal, quality);
    const q = MiniGames.pickQuestionByTiming
      ? MiniGames.pickQuestionByTiming(ALL_QUESTIONS, isl.tier || 1, g.catFilter, g.usedQIds, quality)
      : MiniGames.pickQuestionByTier(ALL_QUESTIONS, isl.tier || 1, g.catFilter, g.usedQIds);
    g.usedQIds.push(q.id);
    if (g.usedQIds.length > 60) g.usedQIds = g.usedQIds.slice(-30);
    g.hookedFish = fish;
    g.q = q;
    const timingTimeAdj = quality === 'perfect' ? 4 : quality === 'miss' ? -2 : 0;
    const totalSec = Math.max(11, fish.timeSec + (isl.timeAdj || 0) + (rod.timeBonus || 0) + timingTimeAdj);
    g.qMaxTime = totalSec * 10;
    g.qTime = g.qMaxTime;
    g.phase = 'quiz';
    FX.play('flip');
    render();

    gameInterval = setInterval(() => {
      if (!ui.game || ui.game.type !== 'fishing' || ui.game.phase !== 'quiz') { stopGameTimers(); return; }
      ui.game.qTime -= 1;
      const bEl = document.getElementById('game-time-bar');
      const tEl = document.getElementById('game-time-lbl');
      if (bEl) {
        bEl.style.width = `${Math.max(0, (ui.game.qTime / ui.game.qMaxTime) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (ui.game.qTime <= 55 ? ' danger' : '');
      }
      if (tEl) tEl.textContent = `⏱️ ${Math.ceil(ui.game.qTime / 10)}d`;
      if (ui.game.qTime <= 0) answerFishingQuiz(null);
    }, 100);
  }

  function answerFishingQuiz(idx) {
    const g = ui.game;
    if (!g || g.type !== 'fishing' || g.phase !== 'quiz') return;
    stopGameTimers();
    const q = g.q;
    const fish = g.hookedFish;
    const profNow = Storage.getActiveProfile();
    const rod = getProfileRod(profNow);
    g.answered++;

    let caught = false;
    let isJumbo = false;
    if (idx !== null) {
      if (q.category === 'TKP') {
        const pt = (q.scores && q.scores[idx]) || 0;
        caught = pt >= 4;
        isJumbo = pt === 5;
      } else {
        caught = idx === q.answer;
        isJumbo = caught && g.qTime >= g.qMaxTime * 0.6;
      }
    }

    if (caught) {
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const isl = getActiveIsland(profNow);
      const streakMult = 1 + Math.min(g.streak - 1, 5) * 0.1;
      const pts = Math.round(fish.points * (isJumbo ? 1.25 : 1) * streakMult);
      const coinsGain = Math.max(15, Math.round(pts * (rod.coinMult || 1) * (isl.coinMult || 1) * 0.55));
      const xpGain = Math.max(15, Math.round(pts * 0.25));
      g.score += pts;
      g.coinsSession += coinsGain;
      g.lastPts = pts;
      g.lastCoins = coinsGain;
      g.lastXp = xpGain;
      g.lastJumbo = isJumbo;
      g.catches.push({ fish, pts, jumbo: isJumbo });
      g.phase = 'reeling';
      g.lastMsg = isJumbo
        ? `🌟 TANGKAPAN JUMBO! Kamu mendaratkan ${fish.name} (+${coinsGain} 🪙 & +${xpGain} XP)!`
        : `🎉 Berhasil! ${fish.name} masuk ember (+${coinsGain} 🪙 & +${xpGain} XP)!`;
      g.lastTip = q.fastTip || q.explanation;

      let unlockedMocaci = false;
      Storage.mutateActiveProfile(prof => {
        const prevLv = Avatar ? Avatar.getRpgProgress(prof).level : 1;
        if (!prof.fishDex) prof.fishDex = {};
        if (!prof.fishBag) prof.fishBag = {};
        prof.fishDex[fish.id] = (prof.fishDex[fish.id] || 0) + 1;
        prof.fishBag[fish.id] = (prof.fishBag[fish.id] || 0) + 1;
        const pet = Extras ? Extras.getActivePet(prof) : { coinPct: 0, xpPct: 0 };
        const finalC = Math.round(coinsGain * (1 + (pet.coinPct || 0) / 100));
        const finalX = Math.round(xpGain * (1 + (pet.xpPct || 0) / 100));
        prof.coins = getProfileCoins(prof) + finalC;
        prof.xp = (prof.xp || 0) + finalX;
        if (fish.rarity === 'Diamond' || fish.rarity === 'Rose') prof.mythicCaught = true;
        if (Extras) {
          Extras.addDailyQuestProgress(prof, 'dq_fish', 1);
          Extras.addDailyQuestProgress(prof, 'dq_quiz', 1);
        }
        const nextLv = Avatar ? Avatar.getRpgProgress(prof).level : 1;
        if (prevLv < 2 && nextLv >= 2) unlockedMocaci = true;
      });
      if (unlockedMocaci) {
        setTimeout(() => {
          FX.play('levelup');
          if (FX.sparkleBurst) FX.sparkleBurst('💖', 18);
          showToast('💖 Achievement "mocacimocil" (Lv.2) TERBUKA! Effect Love bisa dipakai di Studio Karakter!');
        }, 1450);
      }

      FX.play('reel');
      if (navigator.vibrate) navigator.vibrate([30, 25, 65]);
      setTimeout(() => FX.play('coin'), 380);
      if (FX.hitFlash) FX.hitFlash('rgba(56,189,248,0.34)');
      if (FX.sparkleBurst) FX.sparkleBurst(fish.rarity === 'Rose' ? '🌹' : fish.rarity === 'Diamond' ? '💎' : '🪙', 12);
      if (fish.rarity === 'Rose' || fish.rarity === 'Diamond' || fish.rarity === 'Gold') FX.confetti(36);
      FX.floatBadge(`🪝 TARIK! ${fish.emoji} +${coinsGain}🪙`, fish.rColor);
      render();

      // Play 1.35s 3D Reel-In Leap Animation on the wide lake before showing the Caught card!
      gameNextTimeout = setTimeout(() => {
        if (!ui.game || ui.game.type !== 'fishing' || ui.game.phase !== 'reeling') return;
        ui.game.phase = 'caught';
        render(true);
      }, 1350);
      return;
    } else {
      g.streak = 0;
      g.lines--;
      g.phase = 'escaped';
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const keyInfo = q.category === 'TKP'
        ? `Kunci Poin 5: Opsi ${letters[q.scores.indexOf(5)]}.`
        : `Kunci benar: Opsi ${letters[q.answer]}.`;
      g.lastMsg = (idx === null ? '⏰ Waktu habis! ' : '💦 Jawaban belum tepat! ') + `${fish.name} memutus tali & kabur! (${keyInfo})`;
      g.lastTip = q.fastTip || q.explanation;
      FX.play('wrong');
    }
    render();
  }

  // ==================== DUEL 1v1 TANTANG TEMAN ENGINE ====================
  function startDuelGame(catOrData) {
    stopGameTimers();
    let qIds = [];
    let opponent = null;
    if (catOrData && typeof catOrData === 'object' && Array.isArray(catOrData.qIds)) {
      qIds = catOrData.qIds.filter(id => !!QUESTION_MAP[id]);
      opponent = catOrData;
    } else {
      const cat = typeof catOrData === 'string' ? catOrData : 'ALL';
      const pool = MiniGames.shuffle(ALL_QUESTIONS.filter(q => cat === 'ALL' || q.category === cat));
      qIds = pool.slice(0, 8).map(q => q.id);
    }
    if (qIds.length === 0) { showToast('Soal duel tidak ditemukan.'); return; }
    ui.modal = null;
    ui.tab = 'arcade';
    ui.game = {
      type: 'duel',
      qIds,
      idx: 0,
      score: 0,
      correct: 0,
      picked: null,
      startedAt: Date.now(),
      elapsedSec: 0,
      opponent,
      duelCode: '',
      wonDuel: false,
      over: false
    };
    FX.play('tap');
    render(true);
  }

  function answerDuelQ(optIdx) {
    const g = ui.game;
    if (!g || g.type !== 'duel' || g.over || g.picked !== null) return;
    const q = QUESTION_MAP[g.qIds[g.idx]];
    if (!q) return;
    g.picked = optIdx;
    let pts = 0;
    let ok = false;
    if (q.category === 'TKP') {
      pts = ((q.scores && q.scores[optIdx]) || 0) * 4;
      ok = pts >= 16;
    } else {
      ok = optIdx === q.answer;
      pts = ok ? 20 : 0;
    }
    g.score += pts;
    if (ok) { g.correct++; FX.play('correct'); FX.floatBadge(`+${pts}`, '#4ade80'); }
    else FX.play('wrong');
    render();

    gameNextTimeout = setTimeout(() => {
      if (!ui.game || ui.game.type !== 'duel') return;
      if (ui.game.idx < ui.game.qIds.length - 1) {
        ui.game.idx++;
        ui.game.picked = null;
        render();
      } else {
        ui.game.over = true;
        ui.game.elapsedSec = Math.max(1, Math.round((Date.now() - ui.game.startedAt) / 1000));
        const prof = Storage.getActiveProfile();
        if (Extras) {
          ui.game.duelCode = Extras.encodeDuelCode({
            hostName: prof.name,
            qIds: ui.game.qIds,
            hostScore: ui.game.score,
            hostCorrect: ui.game.correct,
            hostSec: ui.game.elapsedSec
          });
        }
        let won = false;
        if (ui.game.opponent) {
          won = ui.game.score > ui.game.opponent.hostScore ||
            (ui.game.score === ui.game.opponent.hostScore && ui.game.elapsedSec <= (ui.game.opponent.hostSec || 999));
          ui.game.wonDuel = won;
        }
        Storage.mutateActiveProfile(p => {
          const cAdd = won ? 80 : 35;
          const xAdd = won ? 55 : 25;
          p.coins = getProfileCoins(p) + cAdd;
          p.xp = (p.xp || 0) + xAdd;
          if (won) p.duelWins = (p.duelWins || 0) + 1;
          if (Extras) {
            Extras.addDailyQuestProgress(p, 'dq_game', 1);
            Extras.addDailyQuestProgress(p, 'dq_quiz', ui.game.qIds.length);
          }
          if (Avatar && Avatar.claimNewAchievementCoins) Avatar.claimNewAchievementCoins(p);
        });
        FX.play(won || !ui.game.opponent ? 'win' : 'tap');
        if (won || !ui.game.opponent) FX.confetti(38);
        render(true);
      }
    }, 650);
  }

  function finishFishingGame() {
    const g = ui.game;
    if (!g || g.type !== 'fishing') return;
    stopGameTimers();
    g.over = true;
    g.newRecord = saveGameHighScore('fishing', g.score, g.answered);
    if (g.newRecord) { FX.play('win'); FX.confetti(40); }
    render(true);
  }

  // ==================== GAME 10: TAMBANG PERMATA SKD RPG 3D (MINING + ROBLOX TIMING + QUIZ!) ====================
  function startMiningGame() {
    stopGameTimers();
    const prof = Storage.getActiveProfile();
    const pk = getProfilePickaxe(prof);
    ui.game = {
      type: 'mining',
      phase: 'idle', // 'idle' | 'timing' | 'swinging' | 'quiz' | 'cracking' | 'mined' | 'crumbled'
      catFilter: 'ALL',
      stamina: pk.maxStamina || 3,
      maxStamina: pk.maxStamina || 3,
      score: 0,
      coinsSession: 0,
      streak: 0,
      maxStreak: 0,
      minedList: [],
      answered: 0,
      foundOre: null,
      q: null,
      qTime: 250,
      qMaxTime: 250,
      usedQIds: [],
      timingPos: 8,
      timingDir: 1,
      timingSpeed: 1.5,
      timingLocked: false,
      timingQuality: null,
      lastPts: 0,
      lastCoins: 0,
      lastXp: 0,
      lastBonus: false,
      lastMsg: '',
      lastTip: '',
      showMap: false,
      showShop: false,
      showMarket: false,
      showDex: false,
      over: false,
      newRecord: false
    };
    ui.tab = 'arcade';
    render(true);
  }

  function selectOrUnlockCave(caveId) {
    if (!Avatar || !Avatar.getCave) return;
    const cv = Avatar.getCave(caveId);
    let status = '';
    Storage.mutateActiveProfile(prof => {
      const unlocked = getProfileCaves(prof);
      if (unlocked.includes(cv.id)) {
        prof.activeCave = cv.id;
        status = 'switched';
        return;
      }
      const oreCnt = Object.keys(prof.oreDex || {}).length;
      const coins = getProfileCoins(prof);
      if (oreCnt >= cv.unlockOres) {
        prof.unlockedCaves = [...unlocked, cv.id];
        prof.activeCave = cv.id;
        status = 'unlocked_free';
      } else if (coins >= cv.unlockCoins) {
        prof.coins = coins - cv.unlockCoins;
        prof.unlockedCaves = [...unlocked, cv.id];
        prof.activeCave = cv.id;
        status = 'unlocked_coins';
      } else {
        status = 'locked';
      }
    });
    if (status === 'locked') {
      FX.play('wrong');
      showToast(`🔒 Butuh ${cv.unlockOres} jenis permata ATAU ${cv.unlockCoins} 🪙 untuk buka ${cv.name}!`);
    } else if (status === 'unlocked_free' || status === 'unlocked_coins') {
      if (ui.game && ui.game.type === 'mining') ui.game.showMap = false;
      FX.play('unlock');
      FX.confetti(34);
      showToast(`🗺️ Gua Baru Terbuka: ${cv.emoji} ${cv.name} (${cv.diffLabel})!`);
    } else {
      if (ui.game && ui.game.type === 'mining') ui.game.showMap = false;
      FX.play('tap');
      showToast(`⛏️ Turun ke ${cv.emoji} ${cv.name}!`);
    }
  }

  function buyOrEquipPickaxe(pkId) {
    if (!Avatar || !Avatar.getPickaxe) return;
    const pk = Avatar.getPickaxe(pkId);
    let res = '';
    Storage.mutateActiveProfile(prof => {
      const owned = getProfileOwnedPickaxes(prof);
      const coins = getProfileCoins(prof);
      if (owned.includes(pk.id)) {
        prof.equippedPickaxe = pk.id;
        res = 'equipped';
        return;
      }
      if (coins < pk.price) { res = 'poor'; return; }
      prof.coins = coins - pk.price;
      prof.ownedPickaxes = [...owned, pk.id];
      prof.equippedPickaxe = pk.id;
      res = 'bought';
    });
    if (res === 'poor') {
      FX.play('wrong');
      showToast(`🪙 Koin belum cukup! Butuh ${pk.price} Koin.`);
    } else if (res === 'bought') {
      if (ui.game && ui.game.type === 'mining') {
        ui.game.maxStamina = pk.maxStamina || 3;
        if (ui.game.stamina < ui.game.maxStamina) ui.game.stamina = ui.game.maxStamina;
      }
      FX.play('unlock');
      FX.confetti(32);
      showToast(`🎉 Berhasil membeli & memakai ${pk.emoji} ${pk.name}!`);
    } else {
      if (ui.game && ui.game.type === 'mining') {
        ui.game.maxStamina = pk.maxStamina || 3;
        ui.game.stamina = Math.min(ui.game.maxStamina, Math.max(1, ui.game.stamina));
      }
      FX.play('correct');
      showToast(`${pk.emoji} ${pk.name} dipakai!`);
    }
  }

  function startMiningTiming() {
    const g = ui.game;
    if (!g || g.type !== 'mining' || g.phase !== 'idle') return;
    stopGameTimers();
    const prof = Storage.getActiveProfile();
    const cv = getActiveCave(prof);
    g.phase = 'timing';
    g.showMap = false; g.showShop = false; g.showMarket = false; g.showDex = false;
    g.timingPos = 8;
    g.timingDir = 1;
    g.timingSpeed = 1.48 + ((cv.tier || 1) - 1) * 0.25;
    g.timingLocked = false;
    g.timingQuality = null;
    FX.play('flip');
    render();

    let lastTs = performance.now();
    function tick(now) {
      const gm = ui.game;
      if (!gm || gm.type !== 'mining' || gm.phase !== 'timing' || gm.timingLocked) {
        fishingTimingRaf = null;
        return;
      }
      const dt = Math.min(48, Math.max(4, now - lastTs)) / 16.6667;
      lastTs = now;
      gm.timingPos += gm.timingDir * gm.timingSpeed * dt;
      if (gm.timingPos >= 97) { gm.timingPos = 97; gm.timingDir = -1; }
      else if (gm.timingPos <= 3) { gm.timingPos = 3; gm.timingDir = 1; }
      const nEl = document.getElementById('mine-needle');
      if (nEl) nEl.style.left = gm.timingPos.toFixed(2) + '%';
      fishingTimingRaf = requestAnimationFrame(tick);
    }
    fishingTimingRaf = requestAnimationFrame(tick);
  }

  function lockMiningTiming() {
    const g = ui.game;
    if (!g || g.type !== 'mining' || g.phase !== 'timing' || g.timingLocked) return;
    if (fishingTimingRaf) { cancelAnimationFrame(fishingTimingRaf); fishingTimingRaf = null; }
    g.timingLocked = true;
    const p = g.timingPos;
    let quality = 'miss';
    if (p >= 44 && p <= 56) quality = 'perfect';
    else if (p >= 28 && p <= 72) quality = 'good';
    g.timingQuality = quality;
    g.phase = 'swinging';

    if (quality === 'perfect') {
      FX.play('crit');
      FX.confetti(26);
      if (FX.screenShake) FX.screenShake(false);
      if (FX.hitFlash) FX.hitFlash('rgba(250,204,21,0.34)');
      if (navigator.vibrate) navigator.vibrate([30, 20, 50]);
      FX.floatBadge('🌟 PERFECT HIT! Permata Langka!', '#4ade80');
    } else if (quality === 'good') {
      FX.play('sword');
      if (navigator.vibrate) navigator.vibrate(25);
      FX.floatBadge('⛏️ GOOD STRIKE!', '#38bdf8');
    } else {
      FX.play('wrong');
      if (FX.screenShake) FX.screenShake(true);
      if (FX.hitFlash) FX.hitFlash('rgba(244,63,94,0.32)');
      if (navigator.vibrate) navigator.vibrate([55, 35, 55]);
      FX.floatBadge('💥 MISS! Batu Biasa + Soal Susah!', '#f43f5e');
    }
    render();

    // 900ms visual pickaxe swing & rock-crack sparks animation -> enter CPNS quiz!
    gameNextTimeout = setTimeout(() => {
      if (!ui.game || ui.game.type !== 'mining' || ui.game.phase !== 'swinging') return;
      launchMiningQuiz(quality);
    }, 900);
  }

  function launchMiningQuiz(quality) {
    const g = ui.game;
    if (!g || g.type !== 'mining') return;
    stopGameTimers();
    const prof = Storage.getActiveProfile();
    const pk = getProfilePickaxe(prof);
    const cv = getActiveCave(prof);
    const activePet = Extras ? Extras.getActivePet(prof) : { luck: 0 };
    const totalLuck = g.streak + (pk.luckBonus || 0) + (activePet.luck || 0) + (quality === 'perfect' ? 8 : 0);
    const ore = MiniGames.rollOreByCave(cv.id, totalLuck, quality);
    const q = MiniGames.pickQuestionByTiming
      ? MiniGames.pickQuestionByTiming(ALL_QUESTIONS, cv.tier || 1, g.catFilter, g.usedQIds, quality)
      : MiniGames.pickQuestionByTier(ALL_QUESTIONS, cv.tier || 1, g.catFilter, g.usedQIds);
    g.usedQIds.push(q.id);
    if (g.usedQIds.length > 60) g.usedQIds = g.usedQIds.slice(-30);
    g.foundOre = ore;
    g.q = q;
    const timingTimeAdj = quality === 'perfect' ? 4 : quality === 'miss' ? -2 : 0;
    const totalSec = Math.max(11, ore.timeSec + (cv.timeAdj || 0) + (pk.timeBonus || 0) + timingTimeAdj);
    g.qMaxTime = totalSec * 10;
    g.qTime = g.qMaxTime;
    g.phase = 'quiz';
    FX.play('flip');
    render();

    gameInterval = setInterval(() => {
      if (!ui.game || ui.game.type !== 'mining' || ui.game.phase !== 'quiz') { stopGameTimers(); return; }
      ui.game.qTime -= 1;
      const bEl = document.getElementById('game-time-bar');
      const tEl = document.getElementById('game-time-lbl');
      if (bEl) {
        bEl.style.width = `${Math.max(0, (ui.game.qTime / ui.game.qMaxTime) * 100)}%`;
        bEl.className = 'game-timer-bar-fill' + (ui.game.qTime <= 55 ? ' danger' : '');
      }
      if (tEl) tEl.textContent = `⏱️ ${Math.ceil(ui.game.qTime / 10)}d`;
      if (ui.game.qTime <= 0) answerMiningQuiz(null);
    }, 100);
  }

  function answerMiningQuiz(idx) {
    const g = ui.game;
    if (!g || g.type !== 'mining' || g.phase !== 'quiz') return;
    stopGameTimers();
    const q = g.q;
    const ore = g.foundOre;
    const profNow = Storage.getActiveProfile();
    const pk = getProfilePickaxe(profNow);
    const cv = getActiveCave(profNow);
    g.answered++;

    let ok = false;
    let isPure = false;
    if (idx !== null) {
      if (q.category === 'TKP') {
        const pt = (q.scores && q.scores[idx]) || 0;
        ok = pt >= 4;
        isPure = pt === 5;
      } else {
        ok = idx === q.answer;
        isPure = ok && g.qTime >= g.qMaxTime * 0.58;
      }
    }

    if (ok) {
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      const streakMult = 1 + Math.min(g.streak - 1, 5) * 0.12;
      const pts = Math.round(ore.points * (isPure ? 1.25 : 1) * streakMult);
      const coinsGain = Math.max(18, Math.round(pts * (pk.coinMult || 1) * (cv.coinMult || 1) * 0.58));
      const xpGain = Math.max(16, Math.round(pts * 0.25));
      g.score += pts;
      g.coinsSession += coinsGain;
      g.lastPts = pts;
      g.lastCoins = coinsGain;
      g.lastXp = xpGain;
      g.lastBonus = isPure;
      g.minedList.push({ ore, pts, isPure });
      g.phase = 'cracking';
      g.lastMsg = isPure
        ? `✨ KUALITAS MURNI +25%! Berhasil menambang ${ore.name} (+${coinsGain} 🪙 & +${xpGain} XP)!`
        : `⛏️ Mantap! ${ore.name} masuk kantong tambang (+${coinsGain} 🪙 & +${xpGain} XP)!`;
      g.lastTip = q.fastTip || q.explanation;

      Storage.mutateActiveProfile(prof => {
        if (!prof.oreDex) prof.oreDex = {};
        if (!prof.oreBag) prof.oreBag = {};
        prof.oreDex[ore.id] = (prof.oreDex[ore.id] || 0) + 1;
        prof.oreBag[ore.id] = (prof.oreBag[ore.id] || 0) + 1;
        const pet = Extras ? Extras.getActivePet(prof) : { coinPct: 0, xpPct: 0 };
        prof.coins = getProfileCoins(prof) + Math.round(coinsGain * (1 + (pet.coinPct || 0) / 100));
        prof.xp = (prof.xp || 0) + Math.round(xpGain * (1 + (pet.xpPct || 0) / 100));
        if (Extras) {
          Extras.addDailyQuestProgress(prof, 'dq_quiz', 1);
          Extras.addDailyQuestProgress(prof, 'dq_game', 1);
        }
        if (Avatar && Avatar.claimNewAchievementCoins) Avatar.claimNewAchievementCoins(prof);
      });

      FX.play('crit');
      setTimeout(() => FX.play('coin'), 360);
      if (navigator.vibrate) navigator.vibrate([35, 25, 65]);
      if (FX.hitFlash) FX.hitFlash('rgba(250,204,21,0.34)');
      if (ore.rarity === 'Rose' || ore.rarity === 'Diamond' || ore.rarity === 'Gold') FX.confetti(38);
      FX.floatBadge(`💎 PECAH! ${ore.emoji} +${coinsGain}🪙`, ore.rColor);
      render();

      gameNextTimeout = setTimeout(() => {
        if (!ui.game || ui.game.type !== 'mining' || ui.game.phase !== 'cracking') return;
        ui.game.phase = 'mined';
        render(true);
      }, 1150);
      return;
    } else {
      g.streak = 0;
      g.stamina--;
      g.phase = 'crumbled';
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const keyInfo = q.category === 'TKP'
        ? `Kunci Poin 5: Opsi ${letters[q.scores.indexOf(5)]}.`
        : `Kunci benar: Opsi ${letters[q.answer]}.`;
      g.lastMsg = (idx === null ? '⏰ Waktu habis! ' : '🪨 Jawaban belum tepat! ') + `Batu runtuh, ${ore.name} hancur! (${keyInfo})`;
      g.lastTip = q.fastTip || q.explanation;
      FX.play('wrong');
      if (FX.screenShake) FX.screenShake(true);
      if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
    }
    render();
  }

  function finishMiningGame() {
    const g = ui.game;
    if (!g || g.type !== 'mining') return;
    stopGameTimers();
    g.over = true;
    g.newRecord = saveGameHighScore('mining', g.score, g.answered);
    if (g.newRecord) { FX.play('win'); FX.confetti(40); }
    render(true);
  }

  function renderArcadeTab(state, prof) {
    if (ui.game) return renderActiveGame(prof);

    const hs = prof.highScores || {};
    const bossBadges = Array.isArray(prof.bossBadges) ? prof.bossBadges : [];
    const fishDex = prof.fishDex || {};
    const fishCaughtSpecies = Object.keys(fishDex).length;
    const totalFishSpecies = MiniGames.FISH_SPECIES.length;

    const leaderboard = state.profiles.map(p => {
      const h = p.highScores || {};
      const total = sumArcadeScores(h);
      return { name: p.name, color: p.color, total, h, active: p.id === prof.id };
    }).sort((a, b) => b.total - a.total);

    const allCards = [
      {
        id: 'fishing', action: 'start-game-fishing', cls: 'arcade-ocean', cats: ['ALL', 'FUN', 'TWK', 'TIU', 'TKP'],
        emoji: '🎣', title: 'Mancing RPG 4 Pulau', isNew: true,
        desc: 'Jelajahi 4 Pulau 3D + Timing Bar ala Roblox, tangkap 24 spesies ikan langka, kumpulkan koin & beli 6 Joran 3D!',
        tag: `🐟 ${fishCaughtSpecies}/${totalFishSpecies} Ikan • 🏝️ ${getProfileIslands(prof).length}/4 Pulau`
      },
      {
        id: 'mining', action: 'start-game-mining', cls: 'arcade-mining', cats: ['ALL', 'FUN', 'TWK', 'TIU', 'TKP'],
        emoji: '⛏️', title: 'Tambang Permata 3D', isNew: true,
        desc: 'Ayunkan beliung + Timing Bar Roblox di 4 Lapisan Gua! Pecahkan batu kristal, koleksi 16 permata langka & jual jadi 🪙 Koin!',
        tag: `💎 ${Object.keys(prof.oreDex || {}).length}/${(MiniGames.ORE_SPECIES || []).length} Permata • 🗺️ ${getProfileCaves(prof).length}/4 Gua`
      },
      {
        id: 'typo', action: 'start-game-typo', cls: 'arcade-amber', cats: ['ALL', 'TWK'],
        emoji: '✍️', title: 'Detektif Typo EYD V', isNew: true,
        desc: 'Tap kata tidak baku di dalam kalimat resmi sebelum waktu habis! Latih insting KBBI & EYD V super cepat.',
        tag: 'TWK Bahasa Indonesia 2026'
      },
      {
        id: 'tkp5', action: 'start-game-tkp5', cls: 'arcade-emerald', cats: ['ALL', 'TKP'],
        emoji: '🎯', title: 'Radar Poin 5', isNew: true,
        desc: 'Duel 2 opsi TKP yang sama-sama terlihat baik! Pilih mana Poin 5 sejati vs jebakan Poin 4 dalam 14 detik.',
        tag: 'TKP HOTS • Poin 5 vs 4'
      },
      {
        id: 'boss', action: 'start-game-boss', cls: 'arcade-crimson', cats: ['ALL', 'FUN', 'TWK', 'TIU', 'TKP'],
        emoji: '⚔️', title: 'Dungeon Boss RPG 3D', isNew: true,
        desc: 'Kalahkan 2 Anak Buah penjaga dulu sebelum hadapi Final Boss 3D! Naikkan Level RPG, koin & buka Trofi Penakluk.',
        tag: `🏅 Trofi ${bossBadges.length}/3 • 3 Stage RPG`
      },
      {
        id: 'memory', action: 'start-game-memory', cls: 'arcade-indigo', cats: ['ALL', 'FUN', 'TWK', 'TIU'],
        emoji: '🃏', title: 'Cocokkan Kartu', isNew: true,
        desc: 'Memory Match hafalan Pasal UUD 1945, pecahan istimewa TIU & Kisi-Kisi 2026! Kejar rating ⭐⭐⭐.',
        tag: 'Hafalan Cepat • 3 Tema'
      },
      {
        id: 'logic', action: 'start-game-logic', cls: 'arcade-sky', cats: ['ALL', 'TIU'],
        emoji: '🔗', title: 'Logika Kilat', isNew: true,
        desc: 'Tentukan cepat: Sah, Sesat Pikir, atau Tidak Dapat Disimpulkan! Latih Silogisme & Penalaran Induktif 2026.',
        tag: 'TIU Verbal Baru 2026'
      },
      {
        id: 'math', action: 'start-game-math', cls: 'arcade-orange', cats: ['ALL', 'TIU'],
        emoji: '⚡', title: 'Hitung Kilat & Deret', isNew: false,
        desc: '60 detik Time Attack TIU Numerik tak terbatas! Pecahan istimewa, a²−b², deret & P vs Q dengan Combo ×5.',
        tag: 'TIU Numerik • Tak Terbatas'
      },
      {
        id: 'trap', action: 'start-game-trap', cls: 'arcade-pink', cats: ['ALL', 'TWK', 'TIU', 'TKP'],
        emoji: '🔥', title: 'Benar atau Jebakan?', isNew: false,
        desc: '3 Nyawa ❤️❤️❤️ • 9 detik per kartu! Tebak cepat fakta UUD 1945, EYD V, Silogisme & jebakan TKP.',
        tag: 'TWK + TIU + TKP'
      },
      {
        id: 'matrix', action: 'start-game-matrix', cls: 'arcade-purple', cats: ['ALL', 'TIU'],
        emoji: '🧩', title: 'Tebak Matriks 2026', isNew: false,
        desc: 'Puzzle visual 3×3 khusus kisi-kisi BARU SKD 2026 (Penalaran Matriks)! Level makin tinggi makin seru.',
        tag: 'TIU Figural Baru 2026'
      }
    ];

    const visibleCards = allCards.filter(c => ui.arcadeFilter === 'ALL' || c.cats.includes(ui.arcadeFilter));

    return `
      <div class="hero-greeting" style="margin-bottom:14px">
        <h1>
          Latih refleks SKD lewat <span class="hl-pill hl-peach">10 Mini Games</span>
          & raih <span class="hl-pill hl-lavender">Kostum & Aura 3D</span>!
        </h1>
      </div>

      ${renderRewardTargetStrip(prof)}

      <div class="tab-pills" style="margin-bottom:14px">
        ${[
          ['ALL', '🎮 Semua (10)'],
          ['FUN', '🎣 Mancing, Tambang & RPG'],
          ['TWK', '🏛️ TWK'],
          ['TIU', '🧠 TIU'],
          ['TKP', '🤝 TKP']
        ].map(([k, lbl]) => `
          <button class="tab-pill ${ui.arcadeFilter === k ? 'active' : ''}" data-action="arcade-filter" data-val="${k}">${lbl}</button>
        `).join('')}
      </div>

      <section class="arcade-grid">
        ${visibleCards.map(c => {
          const achEval = Avatar ? Avatar.evaluateAchievements(prof) : [];
          const gAch = achEval.find(a => a.gameId === c.id);
          const missionStrip = gAch
            ? (gAch.unlocked
                ? `<div style="font-size:.7rem;font-weight:800;padding:4px 9px;border-radius:10px;background:rgba(34,197,94,.22);border:1px solid rgba(74,222,128,.4);color:#dcfce7">✅ ${esc(gAch.title)} Terbuka! (${esc(gAch.reward)})</div>`
                : `<div style="font-size:.7rem;font-weight:700;padding:4px 9px;border-radius:10px;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.16);color:#fef08a">🎯 Misi (${esc(gAch.progress)}): ${esc(gAch.reward)}</div>`)
            : `<div style="font-size:.7rem;font-weight:700;padding:4px 9px;border-radius:10px;background:rgba(0,0,0,.26);border:1px solid rgba(255,255,255,.15);color:#fef08a">🪙 Dapat Koin SKD + ⭐ XP RPG + 🏆 Achievement!</div>`;
          return `
          <div class="arcade-card ${c.cls}" data-action="${c.action}" role="button" tabindex="0">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                <span class="arcade-highscore">🏆 ${hs[c.id] || 0}</span>
                ${c.isNew ? `<span class="arcade-highscore" style="background:rgba(250,204,21,.28);color:#fef08a">✨ BARU</span>` : ''}
              </div>
              <span style="font-size:1.55rem">${c.emoji}</span>
            </div>
            <div>
              <h3 style="font-family:var(--font-serif);font-size:1.26rem;margin-bottom:4px">${c.title}</h3>
              <p style="font-size:.81rem;opacity:.93;line-height:1.45">${c.desc}</p>
            </div>
            ${missionStrip}
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:.74rem;font-weight:700;opacity:.92">${c.tag}</span>
              <span class="play-circle-dark" style="width:38px;height:38px">${ICONS.play}</span>
            </div>
          </div>`;
        }).join('')}
      </section>

      <div class="rpg-banner-bar">
        <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1">
          ${Avatar ? `<span class="avatar-mini-badge" style="width:46px;height:46px">${Avatar.renderAvatarSVG(getProfileAvatar(prof), { portrait: true, size: 46 })}</span>` : ''}
          <div style="flex:1;min-width:160px">
            ${(() => {
              const rpg = Avatar ? Avatar.getRpgProgress(prof) : { level: 1, title: 'Calon Pejuang', pct: 0, xp: 0, inLevel: 0, need: 100 };
              const allAch = Avatar ? Avatar.evaluateAchievements(prof) : [];
              const unl = allAch.filter(a => a.unlocked).length;
              return `
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                  <strong style="font-size:.94rem">Lv.${rpg.level} ${esc(rpg.title)}</strong>
                  <span style="font-size:.73rem;color:#fde047;font-weight:800">🪙 ${getProfileCoins(prof)}</span>
                  <span style="font-size:.73rem;color:#86efac;font-weight:800">🏆 ${unl}/${allAch.length}</span>
                </div>
                <div class="prog-track" style="height:7px"><div class="prog-fill" style="width:${rpg.pct}%;background:linear-gradient(90deg,#a78bfa,#f472b6,#facc15)"></div></div>
              `;
            })()}
          </div>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          <button class="btn-accent" style="padding:8px 13px;font-size:.77rem" data-action="open-achievements">🏆 Pencapaian & Share</button>
          <button class="btn-soft-dark" style="padding:8px 12px;font-size:.77rem" data-action="open-avatar">🎨 Karakter 3D</button>
        </div>
      </div>

      <div class="dark-panel" style="margin-bottom:14px">
        <div class="section-head" style="margin-bottom:10px;flex-wrap:wrap;gap:6px">
          <div class="section-title" style="font-size:1.02rem">🏅 Koleksi Trofi, Ikan & Pulau</div>
          <button class="section-link" data-action="open-achievements">📤 Bagikan Pencapaian →</button>
        </div>
        <div class="arcade-badge-strip">
          ${MiniGames.BOSS_ROSTER.map(b => {
            const has = bossBadges.includes(b.id);
            return `<span class="trophy-pill ${has ? '' : 'locked'}">${has ? b.badgeName : '🔒 ' + b.name}</span>`;
          }).join('')}
          <span class="trophy-pill ${fishCaughtSpecies >= 6 ? '' : 'locked'}">🐟 ${fishCaughtSpecies}/${totalFishSpecies} Ikan</span>
          <span class="trophy-pill ${Object.keys(prof.oreDex || {}).length >= 5 ? '' : 'locked'}">💎 ${Object.keys(prof.oreDex || {}).length}/${(MiniGames.ORE_SPECIES || []).length} Permata</span>
          <span class="trophy-pill ${getProfileIslands(prof).length >= 2 ? '' : 'locked'}">🏝️ ${getProfileIslands(prof).length}/4 Pulau</span>
        </div>
      </div>

      <div class="dark-panel">
        <div class="section-head" style="margin-bottom:10px">
          <div class="section-title" style="font-size:1.05rem">🏆 Papan Rekor Lokal (Total 10 Game)</div>
          <div style="display:flex;gap:8px">
            <button class="section-link" data-action="open-cloud">🌍 Skor Teman →</button>
          </div>
        </div>
        ${leaderboard.map((row, i) => `
          <div class="leader-row" style="${row.active ? 'border:1px solid rgba(182,146,246,.45);background:#221e31' : ''}">
            <div style="display:flex;align-items:center;gap:10px">
              <strong style="width:22px;text-align:center;color:${i === 0 ? '#facc15' : '#a1a1aa'}">#${i + 1}</strong>
              <span class="avatar-dot" style="background:${esc(row.color)}">${esc(initials(row.name))}</span>
              <div>
                <div style="font-weight:700;font-size:.88rem">${esc(row.name)} ${row.active ? '<span style="font-size:.72rem;color:#c4b5fd">(Kamu)</span>' : ''}</div>
                <div style="font-size:.72rem;color:var(--text-muted)">🎣 ${row.h.fishing || 0} • ⚔️ ${row.h.boss || 0} • ✍️ ${row.h.typo || 0} • 🎯 ${row.h.tkp5 || 0} • ⚡ ${row.h.math || 0}</div>
              </div>
            </div>
            <div style="font-family:var(--font-serif);font-size:1.15rem;font-weight:700;color:#fb923c">${row.total}</div>
          </div>
        `).join('')}
      </div>

      <a class="creator-footer-pill" style="text-decoration:none;margin-top:12px;border-color:rgba(244,114,182,.38)" href="https://instagram.com/heruabilerd" target="_blank" rel="noopener noreferrer">
        <div style="display:flex;align-items:center;gap:12px;min-width:0">
          <span class="avatar-dot" style="width:38px;height:38px;font-size:1.1rem;background:linear-gradient(135deg,#f59e0b,#ec4899,#7c3aed)">💡</span>
          <div style="min-width:0;text-align:left">
            <div style="font-size:.73rem;color:#fbcfe8;font-weight:700">Punya ide Mini Game, Kostum, atau Soal baru?</div>
            <div style="font-weight:800;font-size:.86rem;color:#ffffff">Kirim saran langsung ke IG Creator <span style="color:#fde047">@heruabilerd</span></div>
          </div>
        </div>
        <span class="btn-accent" style="padding:6px 12px;font-size:.74rem;flex-shrink:0">DM IG ↗️</span>
      </a>
    `;
  }

  function renderActiveGame(prof) {
    const g = ui.game;
    const replayMap = {
      math: 'start-game-math',
      trap: 'start-game-trap',
      matrix: 'start-game-matrix',
      typo: 'start-game-typo',
      tkp5: 'start-game-tkp5',
      memory: 'start-game-memory',
      boss: 'start-game-boss',
      logic: 'start-game-logic',
      fishing: 'start-game-fishing',
      mining: 'start-game-mining'
    };

    if (g.type === 'duel') {
      if (g.over) {
        const opp = g.opponent;
        const myWin = opp ? g.wonDuel : true;
        return `
          <div class="dark-panel app-narrow" style="text-align:center;padding:24px 18px">
            <div style="margin-bottom:8px"><span class="hl-pill hl-peach">${opp ? (myWin ? '🏆 KAMU MENANG DUEL 1v1!' : '💪 KALAH TIPIS — COBA BALAS!') : '⚔️ TANTANGAN SIAP DIKIRIM!'}</span></div>
            <h2 style="font-family:var(--font-serif);font-size:1.6rem;margin-bottom:8px">${opp ? 'Hasil Duel 1v1 SKD' : 'Skor Tantanganmu: ' + g.score}</h2>
            ${opp ? `
              <div class="duel-vs-grid">
                <div class="duel-side-box ${myWin ? 'winner' : ''}">
                  <div style="font-size:.73rem;color:#c4b5fd;font-weight:800">KAMU</div>
                  <div style="font-weight:800;font-size:.95rem;margin-bottom:4px">${esc(prof.name)}</div>
                  <div style="font-family:var(--font-serif);font-size:1.75rem;color:#fde047">${g.score}</div>
                  <div style="font-size:.72rem;color:var(--text-muted)">${g.correct}/${g.qIds.length} benar • ${g.elapsedSec}d</div>
                </div>
                <div style="font-weight:900;font-size:1.2rem;color:#f472b6">VS</div>
                <div class="duel-side-box ${!myWin ? 'winner' : ''}">
                  <div style="font-size:.73rem;color:#fca5a5;font-weight:800">LAWAN</div>
                  <div style="font-weight:800;font-size:.95rem;margin-bottom:4px">${esc(opp.hostName)}</div>
                  <div style="font-family:var(--font-serif);font-size:1.75rem;color:#fde047">${opp.hostScore}</div>
                  <div style="font-size:.72rem;color:var(--text-muted)">${opp.hostCorrect}/${g.qIds.length} benar • ${opp.hostSec}d</div>
                </div>
              </div>
              <div style="font-size:.82rem;color:#86efac;font-weight:700;margin-bottom:14px">Hadiah Duel: +${myWin ? 80 : 35} 🪙 Koin & +${myWin ? 55 : 25} XP!</div>
            ` : `
              <p style="font-size:.86rem;color:#d4d4d8;margin-bottom:12px">Benar <strong>${g.correct}/${g.qIds.length}</strong> dalam <strong>${g.elapsedSec} detik</strong> (+35 🪙 & +25 XP)!<br/>Kirim kode di bawah ke WA temanmu agar dia mengerjakan <strong>8 soal yang sama persis</strong>!</p>
              <textarea id="duel-code-out" class="input-field" rows="2" readonly style="font-size:.72rem;color:#fde047;margin-bottom:10px">${esc(g.duelCode)}</textarea>
            `}
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
              <button class="btn-accent" data-action="duel-share-wa">📤 ${opp ? 'Bagikan Hasil ke WA' : 'Kirim Tantangan ke WA'}</button>
              <button class="btn-white" data-action="duel-copy-code">📋 Salin Kode</button>
              <button class="btn-soft-dark" data-action="exit-game">← Kembali</button>
            </div>
          </div>
        `;
      }
      const q = QUESTION_MAP[g.qIds[g.idx]];
      const letters = ['A', 'B', 'C', 'D', 'E'];
      return `
        <div class="app-narrow" style="max-width:680px">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="hud-pill">⚔️ Duel ${g.idx + 1}/${g.qIds.length}</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              ${g.opponent ? `<span class="hud-pill" style="color:#fda4af">vs ${esc(g.opponent.hostName)} (${g.opponent.hostScore})</span>` : ''}
            </div>
            <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
          </div>
          ${Extras ? Extras.renderMiniGameScene('duel', prof, {
            mood: g.picked === null ? 'idle' : ((q.category === 'TKP' ? ((q.scores && q.scores[g.picked]) >= 4) : (g.picked === q.answer)) ? 'happy' : 'hurt')
          }) : ''}
          <div class="q-card">
            <div class="q-meta-row">
              <span class="cat-badge cat-${q.category}">${q.category} • ${esc(q.subtopic)}</span>
              <span style="font-size:.74rem;color:#52525b;font-weight:700">${q.category === 'TKP' ? 'Poin 5 = 20 pts' : 'Benar = 20 pts'}</span>
            </div>
            <div class="q-text">${esc(q.question)}</div>
            ${q.figureSvg ? q.figureSvg : ''}
            <div class="options-list">
              ${q.options.map((opt, i) => {
                let cls = 'opt-btn';
                if (g.picked !== null) {
                  const isBest = q.category === 'TKP' ? (q.scores && q.scores[i] === 5) : (i === q.answer);
                  if (isBest) cls += ' correct';
                  else if (i === g.picked) cls += ' wrong';
                }
                return `<button class="${cls}" ${g.picked !== null ? 'disabled' : ''} data-action="ans-duel" data-idx="${i}">
                  <span class="opt-letter">${letters[i]}</span>
                  <span>${esc(opt)}</span>
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (g.over) {
      let summaryText = '';
      if (g.type === 'math') summaryText = `Benar ${g.correct} dari ${g.total} soal • Combo Tertinggi ×${g.maxStreak}`;
      else if (g.type === 'trap') summaryText = `Menjawab ${g.answered} kartu • Combo Tertinggi ${g.maxStreak}`;
      else if (g.type === 'matrix') summaryText = `Menyelesaikan ${g.solved} puzzle matriks • Mencapai Level ${g.level}`;
      else if (g.type === 'typo') summaryText = `Memeriksa ${g.answered} kalimat EYD V • Combo Tertinggi ${g.maxStreak}`;
      else if (g.type === 'tkp5') summaryText = `Menyelesaikan ${g.answered} duel Poin 5 • Combo Tertinggi ${g.maxStreak}`;
      else if (g.type === 'memory') summaryText = `${'⭐'.repeat(g.stars)} Selesai dalam ${g.moves} langkah & ${g.elapsedSec} detik!`;
      else if (g.type === 'boss') summaryText = g.victory
        ? `🏆 MENANG DUNGEON! Kamu menaklukkan Anak Buah + ${g.boss.name} (+${g.coinsEarned || 100} 🪙 & +${g.xpEarned || 120} XP)!`
        : `💪 Kalah di Stage ${g.stageIdx + 1}/3 (${g.enemy ? g.enemy.name : g.boss.name}). Dapat +${g.coinsEarned || 0} 🪙 dari anak buah. Coba lagi!`;
      else if (g.type === 'logic') summaryText = `Menjawab ${g.answered} kartu logika • Combo Tertinggi ${g.maxStreak}`;
      else if (g.type === 'fishing') summaryText = `🎣 Menangkap ${g.catches.length} ikan (+${g.coinsSession || 0} 🪙) dari ${g.answered} soal • Streak Tertinggi ${g.maxStreak}`;

      const fishSummaryHtml = g.type === 'fishing' && g.catches.length > 0
        ? `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:16px">
            ${g.catches.map(c => `<span class="hud-pill" style="font-size:.76rem;border:1px solid ${c.fish.rColor}">${c.fish.emoji} ${esc(c.fish.name)} (+${c.pts})</span>`).join('')}
          </div>`
        : '';

      return `
        <div class="dark-panel app-narrow" style="text-align:center;padding:28px 20px">
          <div class="studio-char-pet-row" style="margin-bottom:10px">
            ${Avatar ? Avatar.renderAvatarSVG(getProfileAvatar(prof), { size: 112, pose: g.newRecord || g.victory ? 'attack' : 'idle' }) : Visuals.faceBadge(g.newRecord || g.victory ? 'green' : 'pink', 72)}
            ${Extras && Extras.getActivePet(prof).id !== 'none' ? `<div style="margin-left:-14px;margin-bottom:6px">${Extras.renderPet3DSVG(Extras.getActivePet(prof).id, 46)}</div>` : ''}
          </div>
          ${g.newRecord ? `<div style="margin-bottom:8px"><span class="hl-pill hl-peach">🎉 REKOR BARU!</span></div>` : ''}
          ${g.newBadge ? `<div style="margin-bottom:8px"><span class="hl-pill hl-lavender">🏅 TROFI BARU: ${esc(g.boss.badgeName)}</span></div>` : ''}
          <h2 style="font-family:var(--font-serif);font-size:1.75rem;margin-bottom:6px">Skor Akhir: ${g.score}</h2>
          <p style="color:var(--text-muted);font-size:.9rem;margin-bottom:10px">${summaryText}</p>
          ${g.rewardEarned && (g.rewardEarned.coins > 0 || g.rewardEarned.xp > 0) ? `
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:12px">
              <span class="hud-pill" style="color:#fde047;border:1px solid rgba(250,204,21,.4)">+${g.rewardEarned.coins} 🪙 Koin SKD</span>
              <span class="hud-pill" style="color:#c4b5fd;border:1px solid rgba(167,139,250,.4)">+${g.rewardEarned.xp} ⭐ XP RPG</span>
            </div>
          ` : ''}
          ${g.rewardEarned && g.rewardEarned.newAchs && g.rewardEarned.newAchs.length > 0 ? `
            <div style="background:linear-gradient(135deg,rgba(250,204,21,.18),rgba(236,72,153,.2));border:1px solid rgba(250,204,21,.48);border-radius:16px;padding:10px 14px;margin-bottom:12px">
              <div style="font-weight:800;font-size:.84rem;color:#fde047;margin-bottom:4px">🎉 ACHIEVEMENT BARU TERBUKA!</div>
              ${g.rewardEarned.newAchs.map(na => `<div style="font-size:.8rem;color:#ffffff">${na.emoji} <strong>${esc(na.title)}</strong> → Hadiah: ${esc(na.reward)}</div>`).join('')}
            </div>
          ` : ''}
          ${fishSummaryHtml}
          <div style="text-align:left;margin-bottom:14px">${renderRewardTargetStrip(prof)}</div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn-white" data-action="exit-game">← Pilih Game Lain</button>
            <button class="btn-soft-dark" data-action="open-avatar">🎨 Cek Kostum/Aura</button>
            <button class="btn-soft-dark" data-action="open-achievements">📤 Share Achievement</button>
            <button class="btn-accent" data-action="${replayMap[g.type] || 'exit-game'}">Main Lagi ↻</button>
          </div>
        </div>
      `;
    }

    if (g.type === 'math') {
      const mult = g.streak >= 10 ? 5 : g.streak >= 5 ? 3 : g.streak >= 3 ? 2 : 1;
      return `
        <div class="app-narrow">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center">
              <span class="hud-pill">🏆 ${g.score}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">🔥 ${g.streak} (×${mult})</span>` : ''}
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              <span id="game-time-lbl" class="hud-pill">⏱️ ${g.timeLeft}d</span>
              <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
            </div>
          </div>
          <div class="game-timer-bar-wrap">
            <div id="game-time-bar" class="game-timer-bar-fill ${g.timeLeft <= 12 ? 'danger' : ''}" style="width:${(g.timeLeft / g.maxTime) * 100}%"></div>
          </div>

          ${Extras ? Extras.renderMiniGameScene('math', prof, {
            streak: g.streak,
            mood: g.picked !== null ? (g.picked === g.q.answer ? 'happy' : 'hurt') : (g.streak >= 3 ? 'happy' : 'idle')
          }) : ''}

          <div class="math-prompt-box">
            <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:10px">
              <span class="hl-pill hl-lavender" style="font-size:.75rem">⚡ ${esc(g.q.tag)}</span>
              <span class="hud-pill" style="font-size:.72rem;padding:4px 10px">Multiplier ×${mult}</span>
            </div>
            <div class="math-prompt-text">${esc(g.q.prompt)}</div>
            <div class="combo-meter-strip" title="5 benar beruntun = Bonus +3 detik!">
              ${[1, 2, 3, 4, 5].map(n => `<span class="combo-pip ${(g.streak % 5 >= n || (g.streak > 0 && g.streak % 5 === 0)) ? 'lit' : ''}"></span>`).join('')}
            </div>
            <div style="font-size:.7rem;color:#fdba74;margin-top:6px;font-weight:700">🔥 Tiap 5 combo = Bonus +3 Detik!</div>
          </div>

          <div class="math-opts-grid">
            ${g.q.options.map((opt, idx) => {
              let cls = 'math-opt-btn';
              if (g.picked !== null) {
                if (idx === g.q.answer) cls += ' correct';
                else if (idx === g.picked) cls += ' wrong';
              }
              return `<button class="${cls}" ${g.picked !== null ? 'disabled' : ''} data-action="ans-math" data-idx="${idx}">${esc(opt)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (g.type === 'trap') {
      const card = g.deck[g.idx];
      const hearts = '❤️'.repeat(Math.max(0, g.lives)) + '🖤'.repeat(Math.max(0, 3 - g.lives));
      return `
        <div class="app-narrow">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center">
              <span class="hud-pill">${hearts}</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">🔥 ${g.streak}</span>` : ''}
            </div>
            <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
          </div>
          <div class="game-timer-bar-wrap">
            <div id="game-time-bar" class="game-timer-bar-fill ${g.cardTime <= 30 ? 'danger' : ''}" style="width:${(g.cardTime / 90) * 100}%"></div>
          </div>

          ${Extras ? Extras.renderMiniGameScene('trap', prof, {
            streak: g.streak,
            mood: g.feedback ? (g.feedback.ok ? 'happy' : 'hurt') : 'idle'
          }) : ''}

          <div class="trap-card-stage">
            <div style="margin-bottom:12px">
              ${Visuals.faceBadge(g.feedback ? (g.feedback.ok ? 'green' : 'orange') : 'pink', 44)}
            </div>
            <div style="margin-bottom:10px"><span class="cat-badge cat-${card.cat}">${card.cat}</span></div>
            <p style="font-family:var(--font-serif);font-size:1.18rem;line-height:1.55;color:#161618">${esc(card.stmt)}</p>

            ${g.feedback ? `
              <div class="explanation-box" style="text-align:left;background:${g.feedback.ok ? '#dcfce7' : '#fee2e2'};border-color:${g.feedback.ok ? '#86efac' : '#fca5a5'};color:#18181b">
                <strong style="color:${g.feedback.ok ? '#166534' : '#991b1b'}">${g.feedback.ok ? '✅ Tepat Sekali!' : '❌ Terjebak!'}</strong>
                ${esc(g.feedback.note)}
              </div>
              <button class="btn-dark" style="margin-top:14px;width:100%;justify-content:center" data-action="next-trap">
                ${g.lives <= 0 ? 'Lihat Skor Akhir →' : 'Kartu Berikutnya →'}
              </button>
            ` : ''}
          </div>

          ${!g.feedback ? `
          <div class="trap-actions">
            <button class="trap-btn trap-btn-false" data-action="ans-trap" data-val="false">✕ JEBAKAN</button>
            <button class="trap-btn trap-btn-true" data-action="ans-trap" data-val="true">✓ BENAR</button>
          </div>` : ''}
        </div>
      `;
    }

    if (g.type === 'typo') {
      const card = g.deck[g.idx];
      const hearts = '❤️'.repeat(Math.max(0, g.lives)) + '🖤'.repeat(Math.max(0, 3 - g.lives));
      return `
        <div class="app-narrow">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center">
              <span class="hud-pill">${hearts}</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">🔥 ${g.streak}</span>` : ''}
            </div>
            <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
          </div>
          <div class="game-timer-bar-wrap">
            <div id="game-time-bar" class="game-timer-bar-fill ${g.cardTime <= 35 ? 'danger' : ''}" style="width:${(g.cardTime / 120) * 100}%"></div>
          </div>

          ${Extras ? Extras.renderMiniGameScene('typo', prof, {
            streak: g.streak,
            mood: g.feedback ? (g.feedback.ok ? 'happy' : 'hurt') : 'idle'
          }) : ''}

          <div class="typo-sentence-stage">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">
              <span class="cat-badge cat-TWK">🔍 KASUS EYD #${g.answered + 1}</span>
              <span style="font-size:.74rem;font-weight:800;color:#b45309">✍️ Detektif Typo EYD V</span>
            </div>
            <div style="font-size:.82rem;color:#52525b;font-weight:600">Ketuk 1 kata yang TIDAK BAKU / salah ejaan dalam berkas resmi ini:</div>
            <div class="typo-words-wrap">
              ${card.tokens.map((tok, i) => {
                let cls = 'typo-word-chip';
                if (g.feedback) {
                  if (i === card.wrongIdx) cls += ' correct';
                  else if (i === g.picked) cls += ' wrong';
                }
                return `<button class="${cls}" ${g.feedback ? 'disabled' : ''} data-action="ans-typo" data-idx="${i}">${esc(tok)}</button>`;
              }).join('')}
            </div>

            ${g.feedback ? `
              <div class="explanation-box" style="text-align:left;background:${g.feedback.ok ? '#dcfce7' : '#fee2e2'};border-color:${g.feedback.ok ? '#86efac' : '#fca5a5'};color:#18181b">
                <strong style="color:${g.feedback.ok ? '#166534' : '#991b1b'}">${g.feedback.ok ? '✅ Mata Elang EYD!' : '❌ Kurang Tepat!'}</strong>
                ${esc(g.feedback.note)}
              </div>
              <button class="btn-dark" style="margin-top:14px;width:100%;justify-content:center" data-action="next-typo">
                ${g.lives <= 0 ? 'Lihat Skor Akhir →' : 'Kalimat Berikutnya →'}
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }

    if (g.type === 'tkp5') {
      const card = g.deck[g.idx];
      const hearts = '❤️'.repeat(Math.max(0, g.lives)) + '🖤'.repeat(Math.max(0, 3 - g.lives));
      const choices = g.order5First
        ? [{ text: card.opt5, is5: true }, { text: card.opt4, is5: false }]
        : [{ text: card.opt4, is5: false }, { text: card.opt5, is5: true }];
      return `
        <div class="app-narrow" style="max-width:660px">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center">
              <span class="hud-pill">${hearts}</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">🔥 ${g.streak}</span>` : ''}
            </div>
            <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
          </div>
          <div class="game-timer-bar-wrap">
            <div id="game-time-bar" class="game-timer-bar-fill ${g.cardTime <= 40 ? 'danger' : ''}" style="width:${(g.cardTime / 140) * 100}%"></div>
          </div>

          ${Extras ? Extras.renderMiniGameScene('tkp5', prof, {
            streak: g.streak,
            mood: g.feedback ? (g.feedback.ok ? 'happy' : 'hurt') : 'idle'
          }) : ''}

          <div class="dark-panel tkp5-radar-stage" style="margin-bottom:12px">
            <div class="radar-ping-ring"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;position:relative;z-index:2">
              <span class="cat-badge cat-TKP">📡 RADAR POIN 5 • ${esc(card.aspect)}</span>
              <span style="font-size:.76rem;color:#6ee7b7;font-weight:800">Deteksi mana yang POIN 5!</span>
            </div>
            <p style="font-family:var(--font-serif);font-size:1.12rem;line-height:1.5;color:#ffffff;position:relative;z-index:2">${esc(card.scenario)}</p>
          </div>

          <div class="tkp5-duel-grid">
            ${choices.map((ch, idx) => {
              let cls = 'tkp5-choice-card';
              if (g.feedback) {
                if (ch.is5) cls += ' correct';
                else if (g.pickedIs5 === false) cls += ' wrong';
              }
              return `<button class="${cls}" ${g.feedback ? 'disabled' : ''} data-action="ans-tkp5" data-is5="${ch.is5}">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span class="opt-letter">${idx === 0 ? 'A' : 'B'}</span>
                  ${g.feedback ? `<span class="tkp-pts-chip ${ch.is5 ? 'p5' : 'p4'}">${ch.is5 ? '🏆 POIN 5' : '👍 POIN 4'}</span>` : ''}
                </div>
                <div style="font-size:.92rem;line-height:1.5;font-weight:600">${esc(ch.text)}</div>
              </button>`;
            }).join('')}
          </div>

          ${g.feedback ? `
            <div class="explanation-box" style="margin-top:12px;background:${g.feedback.ok ? '#dcfce7' : '#fee2e2'};border-color:${g.feedback.ok ? '#86efac' : '#fca5a5'};color:#18181b">
              <strong style="color:${g.feedback.ok ? '#166534' : '#991b1b'}">${g.feedback.ok ? '✅ Insting Poin 5 Tajam!' : '💡 Bedanya Tipis Banget!'}</strong>
              ${esc(g.feedback.note)}
            </div>
            <button class="btn-accent" style="margin-top:12px;width:100%;justify-content:center" data-action="next-tkp5">
              ${g.lives <= 0 ? 'Lihat Skor Akhir →' : 'Duel Berikutnya →'}
            </button>
          ` : ''}
        </div>
      `;
    }

    if (g.type === 'memory') {
      return `
        <div class="app-narrow" style="max-width:620px">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="hud-pill">🃏 ${g.matchedCount}/6 Pasang</span>
              <span class="hud-pill">👣 ${g.moves} Langkah</span>
              <span id="game-time-lbl" class="hud-pill">⏱️ ${g.elapsedSec}d</span>
            </div>
            <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:10px">
            ${Object.keys(MiniGames.MEMORY_DECKS).map(dk => {
              const info = MiniGames.MEMORY_DECKS[dk];
              return `<button class="pkg-pill ${g.deckId === dk ? 'active' : ''}" data-action="mem-deck" data-deck="${dk}">${info.emoji} ${info.name}</button>`;
            }).join('')}
          </div>

          ${Extras ? Extras.renderMiniGameScene('memory', prof, {
            mood: g.mismatchPair ? 'hurt' : (g.matchedCount > 0 ? 'happy' : 'idle')
          }) : ''}

          <div class="dark-panel" style="padding:14px">
            <div class="memory-star-bar">
              <span>${g.moves <= 9 ? '⭐⭐⭐ Target 3 Bintang!' : g.moves <= 13 ? '⭐⭐☆ Target 2 Bintang' : '⭐☆☆ Selesaikan cepat!'}</span>
            </div>
            <div style="text-align:center;font-size:.8rem;color:var(--text-muted);margin-bottom:6px">
              Balik 2 kartu untuk mencocokkan pasangan materi <strong>${esc(g.board.deckName)}</strong>!
            </div>
            <div class="memory-grid">
              ${g.board.cards.map((c, idx) => {
                const isOpen = g.flipped.includes(idx);
                const isMismatch = g.mismatchPair && g.mismatchPair.includes(idx);
                let cls = 'memory-card';
                if (c.matched) cls += ' matched';
                else if (isMismatch) cls += ' mismatch';
                else if (isOpen) cls += ' open';
                return `<button class="${cls}" ${c.matched ? 'disabled' : ''} data-action="flip-mem" data-idx="${idx}">
                  ${c.matched || isOpen || isMismatch
                    ? `<span>${esc(c.text)}</span>`
                    : `<span style="font-size:1.45rem;opacity:.85">${g.board.emoji}</span><span style="font-size:.66rem;opacity:.65;margin-top:2px">TAP</span>`}
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (g.type === 'boss') {
      const myAv = getProfileAvatar(prof);
      const rpg = Avatar ? Avatar.getRpgProgress(prof) : { level: 1, title: 'Calon Pejuang', bonusHp: 0, bonusAtk: 0 };
      if (g.phase === 'select') {
        const badges = Array.isArray(prof.bossBadges) ? prof.bossBadges : [];
        return `
          <div class="app-narrow" style="max-width:700px">
            <div class="game-hud">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <span class="hud-pill">⚔️ Dungeon Boss RPG 3D</span>
                <span class="hud-pill" style="color:#fde047">🪙 ${getProfileCoins(prof)}</span>
              </div>
              <div style="display:flex;gap:6px">
                <button class="btn-soft-dark" data-action="open-avatar">🎨 Karakter</button>
                <button class="btn-soft-dark" data-action="exit-game">← Kembali</button>
              </div>
            </div>
            <div class="dark-panel" style="text-align:center">
              <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:14px;background:rgba(16,16,24,.6);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:12px">
                ${Avatar ? Avatar.renderAvatarSVG(myAv, { size: 78, pose: 'battle', facing: 'right' }) : ''}
                <div style="text-align:left">
                  <div style="font-family:var(--font-serif);font-size:1.22rem;font-weight:700">${esc(prof.name)} • Lv.${rpg.level} ${esc(rpg.title)}</div>
                  <div style="font-size:.78rem;color:#86efac;font-weight:700">❤️ HP ${100 + rpg.bonusHp} • ⚔️ Bonus ATK +${rpg.bonusAtk}</div>
                  <div style="font-size:.76rem;color:var(--text-muted)">Tiap Dungeon terdiri dari <strong>2 Anak Buah + 1 Final Boss</strong> (+160 🪙 & +195 XP)!</div>
                </div>
              </div>
              <div class="boss-select-grid">
                ${MiniGames.BOSS_ROSTER.map(b => {
                  const beaten = badges.includes(b.id);
                  return `<button class="boss-select-card" style="background:${b.bgGrad}" data-action="pick-boss" data-id="${b.id}">
                    <div style="width:110px;height:122px;display:flex;align-items:center;justify-content:center">${Avatar ? Avatar.renderBoss3DSVG(b.id, 'idle') : MiniGames.bossAvatarSVG(b.id, false)}</div>
                    <div style="font-family:var(--font-serif);font-size:1.1rem;font-weight:700">${esc(b.dungeonName || b.name)}</div>
                    <div style="font-size:.73rem;opacity:.92">Stage 1: ${esc(b.minions[0].name)} → Stage 2: ${esc(b.minions[1].name)} → 👑 Boss</div>
                    <span class="arcade-highscore" style="margin-top:4px">${beaten ? '✅ ' + b.badgeName : '⚔️ Mulai 3 Stage!'}</span>
                  </button>`;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      }

      const q = g.q;
      const enemy = g.enemy || g.boss;
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const pPct = Math.round((g.playerHp / g.playerMaxHp) * 100);
      const bPct = Math.round((g.bossHp / g.bossMaxHp) * 100);
      const charPose = g.hurtTarget === 'boss' ? 'attack' : g.hurtTarget === 'player' ? 'hurt' : 'battle';
      const enemyPose = g.hurtTarget === 'boss' ? 'hurt' : g.hurtTarget === 'player' ? 'attack' : 'idle';
      const stages = [
        { lbl: `1. ${g.boss.minions[0].name}` },
        { lbl: `2. ${g.boss.minions[1].name}` },
        { lbl: `3. 👑 BOSS` }
      ];
      return `
        <div class="app-narrow" style="max-width:700px">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="hud-pill">Stage ${g.stageIdx + 1}/3</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">⚡ CRIT READY ×${g.streak}</span>` : ''}
            </div>
            <button class="btn-soft-dark" data-action="exit-game">Kabur</button>
          </div>
          <div class="stage-stepper">
            ${stages.map((st, i) => `
              <span class="stage-node ${i < g.stageIdx ? 'done' : i === g.stageIdx ? 'current' : ''}">
                ${i < g.stageIdx ? '✓ ' : ''}${esc(st.lbl)}
              </span>
            `).join('')}
          </div>
          <div class="game-timer-bar-wrap">
            <div id="game-time-bar" class="game-timer-bar-fill ${g.turnTime <= 60 ? 'danger' : ''}" style="width:${(g.turnTime / (g.turnMaxTime || 220)) * 100}%"></div>
          </div>

            ${(() => {
            const sc = Avatar && Avatar.renderEnemySceneSVG ? Avatar.renderEnemySceneSVG(enemy.id) : { bg: g.boss.bgGrad, svg: '' };
            return `<div class="boss-arena-3d ${g.hurtTarget ? 'is-shaking' : ''}" style="background:${sc.bg}">
            ${sc.svg}
            <div class="arena-godrays-shader"></div>
            <div class="arena-sky-glow"></div>
            <div class="arena-embers-layer" aria-hidden="true">
              <span style="--ex:14%;--ed:4.2s;--edl:0s"></span>
              <span style="--ex:32%;--ed:3.6s;--edl:-1.2s"></span>
              <span style="--ex:54%;--ed:4.8s;--edl:-2.1s"></span>
              <span style="--ex:72%;--ed:3.9s;--edl:-0.7s"></span>
              <span style="--ex:86%;--ed:4.5s;--edl:-1.8s"></span>
            </div>
            <div class="arena-floor-3d"></div>`;
          })()}
            ${g.hurtTarget ? `
              <div class="damage-pop-3d ${g.hurtTarget === 'boss' ? 'on-boss' : 'on-player'}">
                ${g.hurtTarget === 'boss' ? `-${g.lastDmg || 25}${g.lastCrit ? ' CRIT!' : ''}` : `-${g.lastDmg || 20} HP!`}
              </div>
              <div class="arena-slash-fx ${g.hurtTarget === 'player' ? 'boss-hit' : ''}"></div>
              <svg class="battle-slash-svg ${g.hurtTarget === 'player' ? 'is-boss-atk' : 'is-hero-atk'}" viewBox="0 0 200 160" aria-hidden="true">
                <path d="M22 130 Q105 70 182 22" fill="none" stroke="${g.hurtTarget === 'player' ? '#f43f5e' : '#38bdf8'}" stroke-width="10" stroke-linecap="round"/>
                <path d="M26 126 Q105 68 178 26" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
                <circle cx="${g.hurtTarget === 'player' ? 42 : 162}" cy="${g.hurtTarget === 'player' ? 114 : 38}" r="22" fill="none" stroke="${g.hurtTarget === 'player' ? '#fda4af' : '#fde047'}" stroke-width="4" class="battle-impact-ring"/>
              </svg>
            ` : ''}

            <div class="arena-hp-header">
              <div class="hp-card-3d">
                <div style="display:flex;justify-content:space-between;font-size:.73rem;font-weight:800">
                  <span>${esc(prof.name)} Lv.${rpg.level}</span>
                  <span style="color:#86efac">${g.playerHp}/${g.playerMaxHp}</span>
                </div>
                <div class="hp-bar-track"><div class="hp-bar-fill" style="width:${pPct}%;background:linear-gradient(90deg,#16a34a,#4ade80)"></div></div>
              </div>
              <div style="font-size:.68rem;font-weight:900;color:#fde047;letter-spacing:.05em">${enemy.isBoss ? '👑 BOSS' : '⚔️ MINION'}</div>
              <div class="hp-card-3d">
                <div style="display:flex;justify-content:space-between;font-size:.73rem;font-weight:800">
                  <span style="color:#fca5a5">${g.bossHp}/${g.bossMaxHp}</span>
                  <span>${esc(enemy.name)}</span>
                </div>
                <div class="hp-bar-track"><div class="hp-bar-fill" style="width:${bPct}%;background:linear-gradient(90deg,#f43f5e,#fb923c)"></div></div>
              </div>
            </div>

            <div class="arena-stage-3d">
              <div class="fighter-stand-3d">
                <div style="display:flex;align-items:flex-end;justify-content:center">
                  ${Extras && Extras.getActivePet(prof).id !== 'none' ? `<div style="margin-right:-16px;margin-bottom:8px;z-index:4">${Extras.renderPet3DSVG(Extras.getActivePet(prof).id, 52)}</div>` : ''}
                  ${Avatar ? Avatar.renderAvatarSVG(myAv, { pose: charPose, facing: 'right' }) : Visuals.companionMascotSVG('thinking', g.boss.category)}
                </div>
                <div class="fighter-pad-3d fighter-pad-player"></div>
              </div>
              <div class="arena-vs-orb">VS</div>
              <div class="fighter-stand-3d">
                ${Avatar
                  ? (enemy.isBoss ? Avatar.renderBoss3DSVG(g.boss.id, enemyPose) : Avatar.renderMinion3DSVG(enemy.id, enemyPose))
                  : MiniGames.bossAvatarSVG(g.boss.id, g.hurtTarget === 'boss')}
                <div class="fighter-pad-3d fighter-pad-boss"></div>
              </div>
            </div>

            <div style="position:relative;z-index:4;margin-top:8px;background:rgba(12,12,20,.72);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:8px 12px;font-size:.82rem;text-align:center;color:#fef08a;font-weight:700">
              ${esc(g.turnMsg)}
            </div>
          </div>

          <div class="q-card">
            <div class="q-meta-row">
              <span class="cat-badge cat-${q.category}">${q.category} • ${esc(q.subtopic)}</span>
              <span style="font-size:.74rem;color:#52525b;font-weight:700">${enemy.isBoss ? '🔥 Soal Boss HOTS' : `Stage ${g.stageIdx + 1} • Soal Lv.${g.stageIdx + 1}`}</span>
            </div>
            <div class="q-text" style="font-size:.98rem">${esc(q.question)}</div>
            ${q.figureSvg ? q.figureSvg : ''}
            <div class="options-list">
              ${q.options.map((opt, idx) => {
                let cls = 'opt-btn';
                let extra = '';
                if (g.picked !== null) {
                  if (q.category === 'TKP') {
                    const pt = q.scores[idx];
                    if (pt === 5) cls += ' correct';
                    else if (idx === g.picked && pt < 4) cls += ' wrong';
                    extra = `<span class="tkp-pts-chip ${pt === 5 ? 'p5' : pt === 4 ? 'p4' : ''}">${pt} pt</span>`;
                  } else {
                    if (idx === q.answer) cls += ' correct';
                    else if (idx === g.picked) cls += ' wrong';
                  }
                }
                return `<button class="${cls}" ${g.picked !== null ? 'disabled' : ''} data-action="ans-boss" data-idx="${idx}">
                  <span class="opt-letter">${letters[idx]}</span>
                  <span>${esc(opt)}</span>
                  ${extra}
                </button>`;
              }).join('')}
            </div>

            ${g.picked !== null ? `
              <div class="fast-track-box" style="margin-top:12px">
                <div class="fast-track-title">⚡ TRIK CEPAT</div>
                <div>${esc(g.turnTip)}</div>
              </div>
              <button class="btn-accent" style="margin-top:12px;width:100%;justify-content:center" data-action="next-boss-turn">
                ${g.playerHp <= 0 ? 'Lihat Hasil Pertarungan →'
                  : g.bossHp <= 0 && g.stageIdx < 2 ? `🎉 Menang Stage ${g.stageIdx + 1}! Lanjut Stage ${g.stageIdx + 2} →`
                  : g.bossHp <= 0 ? '🏆 Klaim Kemenangan Boss! →'
                  : 'Lanjut Serang ⚔️ →'}
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }

    if (g.type === 'logic') {
      const card = g.deck[g.idx];
      const hearts = '❤️'.repeat(Math.max(0, g.lives)) + '🖤'.repeat(Math.max(0, 3 - g.lives));
      return `
        <div class="app-narrow" style="max-width:620px">
          <div class="game-hud">
            <div style="display:flex;gap:8px;align-items:center">
              <span class="hud-pill">${hearts}</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">🔥 ${g.streak}</span>` : ''}
            </div>
            <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
          </div>
          <div class="game-timer-bar-wrap">
            <div id="game-time-bar" class="game-timer-bar-fill ${g.cardTime <= 38 ? 'danger' : ''}" style="width:${(g.cardTime / 130) * 100}%"></div>
          </div>

          ${Extras ? Extras.renderMiniGameScene('logic', prof, {
            streak: g.streak,
            mood: g.feedback ? (g.feedback.ok ? 'happy' : 'hurt') : 'idle'
          }) : ''}

          <div class="trap-card-stage">
            <div style="margin-bottom:10px"><span class="cat-badge cat-TIU">🔗 ${esc(card.tag)}</span></div>
            ${card.premises.map((p, i) => `
              <div class="logic-premise-box"><strong>Premis ${i + 1}:</strong> ${esc(p)}</div>
            `).join('')}
            <div class="logic-arrow-connector">⬇</div>
            <div class="logic-conclusion-box">💡 Kesimpulan: "${esc(card.conclusion)}"</div>

            ${g.feedback ? `
              <div class="explanation-box" style="text-align:left;background:${g.feedback.ok ? '#dcfce7' : '#fee2e2'};border-color:${g.feedback.ok ? '#86efac' : '#fca5a5'};color:#18181b">
                <strong style="color:${g.feedback.ok ? '#166534' : '#991b1b'}">${g.feedback.ok ? '✅ Logika Tajam!' : '❌ Hati-Hati Sesat Pikir!'}</strong>
                ${esc(g.feedback.note)}
              </div>
              <button class="btn-dark" style="margin-top:14px;width:100%;justify-content:center" data-action="next-logic">
                ${g.lives <= 0 ? 'Lihat Skor Akhir →' : 'Premis Berikutnya →'}
              </button>
            ` : ''}
          </div>

          ${!g.feedback ? `
            <div class="logic-verdict-grid">
              <button class="trap-btn logic-btn-valid" style="font-size:.86rem;padding:14px 10px" data-action="ans-logic" data-val="valid">✅ SAH</button>
              <button class="trap-btn logic-btn-fallacy" style="font-size:.86rem;padding:14px 10px" data-action="ans-logic" data-val="fallacy">❌ SALAH / SESAT</button>
              <button class="trap-btn logic-btn-undec" style="font-size:.86rem;padding:14px 10px" data-action="ans-logic" data-val="undecidable">❓ TAK BISA DISIMPULKAN</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (g.type === 'fishing') {
      const maxL = g.maxLines || 3;
      const linesIcons = '🧵'.repeat(Math.max(0, g.lines)) + '✖️'.repeat(Math.max(0, maxL - g.lines));
      const fishDex = prof.fishDex || {};
      const dexCount = Object.keys(fishDex).length;
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const myAv = getProfileAvatar(prof);
      const myCoins = getProfileCoins(prof);
      const myRod = getProfileRod(prof);
      const ownedRods = getProfileOwnedRods(prof);
      const curIsland = getActiveIsland(prof);
      const unlockedIslands = getProfileIslands(prof);
      const tierOf = (r) => (MiniGames.FISH_TIERS && MiniGames.FISH_TIERS[r]) || { label: r, cls: 'tier-bronze', color: '#e59a5c' };
      const showLakeScene = g.phase === 'idle' || g.phase === 'casting' || g.phase === 'waiting' || g.phase === 'bite' || g.phase === 'timing' || g.phase === 'reeling';
      const curRodBend = g.phase === 'timing' ? 2
        : g.phase === 'reeling' ? ((g.hookedFish && (g.hookedFish.rarity === 'Rose' || g.hookedFish.rarity === 'Diamond')) ? 3 : 2)
        : g.phase === 'casting' ? 1 : 0;

      return `
        <div class="fishing-wide-wrap">
          <div class="game-hud">
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="hud-pill" title="Tali Pancing Tersisa">${linesIcons}</span>
              <span class="hud-pill">🪣 ${g.catches.length}</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              <span class="hud-pill" style="color:#fde047">🪙 ${myCoins}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">🔥 ${g.streak}</span>` : ''}
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              ${g.score > 0 && g.phase === 'idle' ? `<button class="btn-accent" style="padding:7px 11px;font-size:.75rem" data-action="fish-bank">🪣 Simpan</button>` : ''}
              <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
            </div>
          </div>

          ${showLakeScene ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:8px">
              <button class="pkg-pill ${g.showMap ? 'active' : ''}" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="fish-toggle-map">🗺️ Pulau (${unlockedIslands.length}/4)</button>
              <button class="pkg-pill ${g.showShop ? 'active' : ''}" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="fish-toggle-shop">🏪 Joran</button>
              <button class="pkg-pill ${g.showMarket ? 'active' : ''}" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="fish-toggle-market">💰 Pasar & Umpan</button>
              <button class="pkg-pill ${g.showDex ? 'active' : ''}" ${g.phase === 'reeling' ? 'disabled' : ''} data-action="fish-toggle-dex">📖 Ikan (${dexCount}/${MiniGames.FISH_SPECIES.length})</button>
              <button class="pkg-pill" ${g.phase === 'reeling' ? 'disabled' : ''} data-action="open-avatar">🎨 Karakter</button>
            </div>

            <div class="fishing-3d-stage ${curIsland.themeCls} ${g.phase === 'bite' ? 'is-bite' : ''} ${g.phase === 'reeling' ? 'is-reeling' : ''}">
              <div class="pond-sun"></div>
              <div class="fish-sunrays-shader"></div>
              <svg class="fish-clouds fish-clouds-drift" viewBox="0 0 800 70" preserveAspectRatio="none" aria-hidden="true">
                <g fill="#ffffff">
                  <ellipse cx="130" cy="30" rx="54" ry="13"/><ellipse cx="164" cy="22" rx="34" ry="12"/>
                  <ellipse cx="440" cy="36" rx="64" ry="12"/><ellipse cx="478" cy="26" rx="36" ry="11"/>
                  <ellipse cx="690" cy="28" rx="46" ry="11"/>
                </g>
              </svg>
              <svg class="fish-mountains" viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="0,100 140,26 280,100" fill="#1e1b4b" opacity="0.62"/>
                <polygon points="210,100 400,16 580,100" fill="#312e81" opacity="0.54"/>
                <polygon points="490,100 660,30 800,100" fill="#1e1b4b" opacity="0.68"/>
              </svg>
              <div class="fish-water-3d"></div>
              <div class="fish-caustics-shader"></div>
              <div class="pond-waves"></div>
              <div class="fish-bubbles-layer" aria-hidden="true">
                <span style="--bx:32%;--bd:3.8s;--bdl:0s"></span>
                <span style="--bx:52%;--bd:4.4s;--bdl:-1.4s"></span>
                <span style="--bx:68%;--bd:3.2s;--bdl:-0.8s"></span>
                <span style="--bx:82%;--bd:4.1s;--bdl:-2.1s"></span>
              </div>
              <span class="pond-swim-fish pond-swim-1">${curIsland.tier >= 3 ? '🦈' : '🐟'}</span>
              <span class="pond-swim-fish pond-swim-2">${curIsland.tier >= 4 ? '🐉' : curIsland.tier === 2 ? '🐙' : '🐠'}</span>

              <!-- Elevated 3D Wooden Pier cleanly above water -->
              <div class="fish-pier-3d">
                <div class="fish-pier-post" style="left:36px"></div>
                <div class="fish-pier-post" style="left:142px"></div>
                <div class="fish-pier-deck"></div>
              </div>

              <!-- Full Custom 3D Character + Pet Companion on the Pier -->
              <div class="fish-angler-wrap ${g.phase === 'casting' ? 'is-casting' : ''} ${g.phase === 'bite' || g.phase === 'timing' ? 'is-bite' : ''} ${g.phase === 'reeling' ? 'is-reeling' : ''}">
                <div style="display:flex;align-items:flex-end">
                  ${Extras && Extras.getActivePet(prof).id !== 'none' ? `<div style="margin-right:-18px;margin-bottom:6px;z-index:4">${Extras.renderPet3DSVG(Extras.getActivePet(prof).id, 46)}</div>` : ''}
                  ${Avatar ? Avatar.renderAvatarSVG(myAv, { pose: g.phase === 'casting' ? 'cast' : (g.phase === 'reeling' || g.phase === 'timing') ? 'reel' : 'fishing', facing: 'right', rod: myRod, rodBend: curRodBend }) : ''}
                </div>
              </div>

              <!-- Animated Fishing Cast Arc + Unspooling Line + Water Splash! -->
              ${g.phase === 'casting' ? `
                <svg class="fish-line-svg" viewBox="0 0 800 365" preserveAspectRatio="none" aria-hidden="true">
                  <path class="fish-cast-line-path" d="M 152 84 Q 420 26 625 276" fill="none" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round"/>
                </svg>
                <div class="fish-bobber-cast-fly">
                  <div class="fishing-bobber-3d"></div>
                </div>
                <div class="fish-cast-ripple"></div>
                <div class="fish-cast-splash">
                  <span class="fish-splash-drop" style="left:16px;--sx:-26px;--sy:-42px"></span>
                  <span class="fish-splash-drop" style="left:36px;--sx:-4px;--sy:-56px"></span>
                  <span class="fish-splash-drop" style="left:54px;--sx:20px;--sy:-44px"></span>
                  <span class="fish-splash-drop" style="left:66px;--sx:30px;--sy:-30px"></span>
                </div>
              ` : ''}

              <!-- Sweeping 3D Fishing Line & Bobber / Reeling Leap Fish -->
              ${g.phase === 'waiting' || g.phase === 'bite' || g.phase === 'timing' ? `
                <svg class="fish-line-svg" viewBox="0 0 800 365" preserveAspectRatio="none" aria-hidden="true">
                  <path d="${g.phase === 'bite' || g.phase === 'timing' ? 'M 146 92 L 625 280' : 'M 146 92 Q 370 218 625 276'}" fill="none" stroke="${g.phase === 'bite' || g.phase === 'timing' ? '#fde047' : '#e0f2fe'}" stroke-width="${g.phase === 'bite' || g.phase === 'timing' ? '2.8' : '1.7'}" stroke-dasharray="${g.phase === 'bite' || g.phase === 'timing' ? 'none' : '5 3'}"/>
                </svg>
                <div class="fish-bobber-3d-pos">
                  <div class="fishing-bobber-3d"></div>
                  <div class="bobber-ripple-3d"></div>
                </div>
              ` : ''}

              ${g.phase === 'reeling' && g.hookedFish ? `
                <svg class="fish-line-svg" viewBox="0 0 800 365" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M 140 82 Q 300 120 440 165" fill="none" stroke="${g.hookedFish.rColor}" stroke-width="3.4"/>
                </svg>
                <div class="fish-reel-beam" style="--beam-color:${g.hookedFish.rColor}"></div>
                <div class="fish-splash-burst">
                  <span class="fish-splash-drop" style="left:12px;--sx:-38px;--sy:-68px"></span>
                  <span class="fish-splash-drop" style="left:24px;--sx:-20px;--sy:-84px"></span>
                  <span class="fish-splash-drop" style="left:40px;--sx:-4px;--sy:-92px"></span>
                  <span class="fish-splash-drop" style="left:56px;--sx:16px;--sy:-82px"></span>
                  <span class="fish-splash-drop" style="left:70px;--sx:34px;--sy:-66px"></span>
                  <span class="fish-splash-drop" style="left:82px;--sx:44px;--sy:-46px"></span>
                </div>
                <div class="fish-leap-wrap">
                  ${MiniGames.renderFish3DSVG(g.hookedFish, 100, { scaleByRarity: true })}
                </div>
              ` : ''}

              <!-- Top Camera HUD Strip -->
              <div style="position:relative;z-index:7;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
                <span class="arcade-highscore" style="background:rgba(15,23,42,.78)">
                  ${g.phase === 'reeling' && g.hookedFish
                    ? `🪝 MENARIK ${esc(g.hookedFish.name.toUpperCase())}!`
                    : g.phase === 'bite'
                      ? '⚡ STRIKE!! ADA YANG MENYAMBAR!'
                      : `${curIsland.emoji} ${esc(curIsland.name)} • <span style="color:${curIsland.diffColor}">${esc(curIsland.diffLabel)}</span>`}
                </span>
                <span class="arcade-highscore" style="background:rgba(15,23,42,.78);color:${myRod.accent}">
                  ${myRod.emoji} ${esc(myRod.name)}
                </span>
              </div>
            </div>

            <!-- ROBLOX PRECISION PERFECT TIMING BAR (SEBELUM MASUK SOAL!) -->
            ${g.phase === 'timing' ? `
              <div class="roblox-timing-overlay">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <strong style="font-size:.92rem;color:#fde047">🎯 UKURAN TARIKAN ALA ROBLOX!</strong>
                  <span style="font-size:.72rem;color:#cbd5e1;font-weight:700">★ Tengah = Ikan Langka + Soal Bagus | Merah = Ikan Biasa + Soal Susah</span>
                </div>
                <div class="roblox-meter-track">
                  <div class="roblox-zone-miss"></div>
                  <div class="roblox-zone-good"></div>
                  <div class="roblox-zone-perfect"></div>
                  <div class="roblox-zone-good"></div>
                  <div class="roblox-zone-miss"></div>
                  <div id="roblox-needle" class="roblox-needle" style="left:${(g.timingPos || 8).toFixed(2)}%"></div>
                </div>
                ${g.timingLocked
                  ? `<div class="roblox-timing-result is-${g.timingQuality}">
                      ${g.timingQuality === 'perfect'
                        ? '🌟 PERFECT!! Peluang Ikan Langka (Gold/Diamond/Rose) + Soal Bagus (+4d)!'
                        : g.timingQuality === 'good'
                          ? '👍 GOOD TIMING! Ikan Standar-Bagus + Soal Sesuai Pulau!'
                          : '💥 MISS!! Ikan Biasa Aja + Hati-Hati Kemungkinan Besar Soal HARD!'}
                    </div>`
                  : `<button class="roblox-stop-btn" data-action="fish-stop-timing">🎯 STOP TEPAT DI TENGAH! <span style="font-size:.76rem;opacity:.85">(atau Spasi)</span></button>`}
              </div>
            ` : ''}

            <!-- Clean Action Controls Bar BELOW the 3D Wide Camera -->
            ${g.phase !== 'timing' ? `
            <div class="fish-controls-bar">
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
                ${[['ALL', '🌊 Campuran'], ['TWK', '🏛️ TWK'], ['TIU', '🧠 TIU'], ['TKP', '🤝 TKP']].map(([k, lbl]) => `
                  <button class="pkg-pill ${g.catFilter === k ? 'active' : ''}" style="padding:5px 10px;font-size:.73rem" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="fish-cat" data-val="${k}">${lbl}</button>
                `).join('')}
              </div>
              <div>
                ${g.phase === 'idle'
                  ? `<button class="btn-accent" style="padding:11px 24px;font-size:.94rem" data-action="fish-cast">🎣 Lempar Kail!</button>`
                  : g.phase === 'casting'
                    ? `<span class="hud-pill" style="background:rgba(56,189,248,.28);color:#bae6fd">🎣 Melempar kail ke danau...</span>`
                    : g.phase === 'waiting'
                      ? `<span class="hud-pill" style="background:rgba(8,47,73,.85);color:#7dd3fc">🌊 Menunggu ikan menyambar...</span>`
                      : g.phase === 'bite'
                        ? `<button class="fish-strike-btn" data-action="fish-reel">🪝 TARIK SEKARANG!</button>`
                        : `<span class="hud-pill" style="background:rgba(56,189,248,.22);color:#7dd3fc">🪝 Sedang menarik ikan ke dermaga...</span>`}
              </div>
            </div>` : ''}

            ${g.showMap && Avatar ? `
              <div class="dark-panel" style="margin-bottom:12px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;flex-wrap:wrap;gap:6px">
                  <div style="font-weight:800;font-size:.95rem">🗺️ Peta 4 Pulau Mancing RPG</div>
                  <span style="font-size:.75rem;color:var(--text-muted)">Pulau lebih tinggi = Soal CPNS makin menantang & Koin berlipat!</span>
                </div>
                <div class="island-map-grid">
                  ${Avatar.ISLANDS.map(isl => {
                    const isOpen = unlockedIslands.includes(isl.id);
                    const isCur = curIsland.id === isl.id;
                    const freeReady = !isOpen && dexCount >= isl.unlockFish;
                    const coinReady = !isOpen && myCoins >= isl.unlockCoins;
                    const localFish = MiniGames.FISH_SPECIES.filter(f => f.island === isl.id);
                    const localCaught = localFish.filter(f => (fishDex[f.id] || 0) > 0).length;
                    return `<div class="island-card ${isCur ? 'active' : isOpen ? '' : 'locked'}">
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                          <span style="font-size:1.35rem">${isl.emoji}</span>
                          <span style="font-size:.7rem;font-weight:800;color:${isl.diffColor}">${esc(isl.diffLabel)}</span>
                        </div>
                        <div style="font-weight:800;font-size:.9rem;margin-bottom:3px">${esc(isl.name)}</div>
                        <div style="font-size:.73rem;color:var(--text-muted);line-height:1.4;margin-bottom:6px">${esc(isl.desc)}</div>
                        <div style="font-size:.72rem;color:#cbd5e1">🐟 Ikan lokal: <strong>${localCaught}/${localFish.length}</strong> • 🪙 ×${isl.coinMult}</div>
                      </div>
                      <div>
                        ${isCur
                          ? `<button class="btn-soft-dark" style="width:100%;justify-content:center;font-size:.76rem;color:#38bdf8" disabled>⛵ Sedang di Pulau Ini</button>`
                          : isOpen
                            ? `<button class="btn-white" style="width:100%;justify-content:center;font-size:.78rem" data-action="select-island" data-id="${isl.id}">⛵ Berlayar ke Sini</button>`
                            : freeReady
                              ? `<button class="btn-accent" style="width:100%;justify-content:center;font-size:.78rem" data-action="select-island" data-id="${isl.id}">🔓 Buka Gratis (${dexCount}/${isl.unlockFish} Ikan)!</button>`
                              : `<button class="${coinReady ? 'btn-accent' : 'btn-soft-dark'}" style="width:100%;justify-content:center;font-size:.75rem;${coinReady ? '' : 'opacity:.65'}" data-action="select-island" data-id="${isl.id}">🔒 ${isl.unlockFish} Ikan atau 🪙 ${isl.unlockCoins}</button>`}
                      </div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            ${g.showShop && Avatar ? `
              <div class="dark-panel" style="margin-bottom:12px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;flex-wrap:wrap;gap:6px">
                  <div style="font-weight:800;font-size:.95rem">🏪 Toko Pancingan 3D</div>
                  <span class="hud-pill" style="color:#fde047">🪙 Koinmu: ${myCoins}</span>
                </div>
                <div style="font-size:.76rem;color:var(--text-muted)">Tangkap ikan atau kalahkan Anak Buah & Boss untuk mengumpulkan 🪙 Koin SKD, lalu upgrade joranmu!</div>
                <div class="rod-shop-grid">
                  ${Avatar.RODS.map(r => {
                    const isOwned = ownedRods.includes(r.id);
                    const isEquipped = myRod.id === r.id;
                    const canAfford = myCoins >= r.price;
                    return `<div class="rod-card ${isEquipped ? 'equipped' : ''}">
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                          <span style="font-size:1.35rem">${r.emoji}</span>
                          <span style="font-size:.72rem;font-weight:800;color:${isEquipped ? '#4ade80' : '#fde047'}">
                            ${isEquipped ? '✅ DIPAKAI' : isOwned ? 'MILIKMU' : `🪙 ${r.price}`}
                          </span>
                        </div>
                        <div class="rod-preview-bar" style="background:linear-gradient(90deg,${r.color},${r.accent});box-shadow:0 0 12px ${r.glow};margin-bottom:7px"></div>
                        <div style="font-weight:800;font-size:.86rem;margin-bottom:3px">${esc(r.name)}</div>
                        <div style="font-size:.73rem;color:var(--text-muted);line-height:1.4">${esc(r.desc)}</div>
                      </div>
                      <div>
                        ${isEquipped
                          ? `<button class="btn-soft-dark" style="width:100%;justify-content:center;font-size:.76rem;color:#86efac" disabled>Sedang Digunakan</button>`
                          : isOwned
                            ? `<button class="btn-white" style="width:100%;justify-content:center;font-size:.78rem" data-action="equip-rod" data-id="${r.id}">Pakai Joran Ini</button>`
                            : `<button class="${canAfford ? 'btn-accent' : 'btn-soft-dark'}" style="width:100%;justify-content:center;font-size:.78rem;${canAfford ? '' : 'opacity:.6'}" data-action="buy-rod" data-id="${r.id}">Beli • 🪙 ${r.price}</button>`}
                      </div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            ${g.showMarket && Extras ? (() => {
              Extras.ensureDailyState(prof);
              const hotR = Extras.getDailyHotRarity();
              const bagEntries = MiniGames.FISH_SPECIES
                .filter(sp => (prof.fishBag[sp.id] || 0) > 0)
                .map(sp => ({ sp, qty: prof.fishBag[sp.id], unit: Extras.getFishSellPrice(sp) }));
              const totalBagVal = bagEntries.reduce((s, x) => s + x.qty * x.unit, 0);
              const baits = prof.baits || { gold: 0, mythic: 0 };
              return `
                <div class="dark-panel" style="margin-bottom:12px">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                    <div>
                      <div style="font-weight:800;font-size:.95rem">💰 Pasar Ikan Harian & 🪱 Toko Umpan</div>
                      <div style="font-size:.73rem;color:#fde047">🔥 Harga Naik ×1.5 Hari Ini: Tier <strong>${hotR}</strong>! (Ensiklopedia Ikan tetap aman)</div>
                    </div>
                    ${totalBagVal > 0 ? `<button class="btn-accent" style="padding:7px 14px;font-size:.78rem" data-action="sell-fish-all">💰 Jual Semua (+${totalBagVal} 🪙)</button>` : ''}
                  </div>

                  ${bagEntries.length === 0
                    ? `<div style="font-size:.78rem;color:var(--text-muted);padding:10px;background:rgba(255,255,255,.04);border-radius:12px;margin-bottom:12px">Ember jual masih kosong — tangkap ikan dulu di danau untuk dijual jadi 🪙 Koin!</div>`
                    : `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-bottom:12px">
                        ${bagEntries.map(({ sp, qty, unit }) => `
                          <div style="background:#16161b;border:1px solid ${sp.rColor};border-radius:14px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:6px">
                            <div style="min-width:0">
                              <div style="font-weight:800;font-size:.79rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sp.name)} ×${qty}</div>
                              <div style="font-size:.7rem;color:#fde047">🪙 ${unit}/ekor ${sp.rarity === hotR ? '🔥' : ''}</div>
                            </div>
                            <button class="btn-white" style="padding:5px 9px;font-size:.72rem;flex-shrink:0" data-action="sell-fish-one" data-id="${sp.id}">Jual</button>
                          </div>
                        `).join('')}
                      </div>`}

                  <div style="font-weight:800;font-size:.86rem;margin-bottom:6px">🪱 Umpan Spesial (Tingkatkan Peluang Diamond & Rose!)</div>
                  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">
                    ${Extras.BAITS.map(b => {
                      const qty = baits[b.id] || 0;
                      const isOn = g.activeBait === b.id;
                      return `<div style="background:#16161b;border:1px solid ${isOn ? '#fde047' : 'rgba(255,255,255,.12)'};border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:6px">
                        <div style="display:flex;justify-content:space-between;align-items:center">
                          <strong style="font-size:.84rem">${b.emoji} ${esc(b.name)}</strong>
                          <span style="font-size:.72rem;color:#fde047;font-weight:800">Stok: ${qty}</span>
                        </div>
                        <div style="font-size:.72rem;color:var(--text-muted)">${esc(b.desc)}</div>
                        <div style="display:flex;gap:6px">
                          <button class="btn-soft-dark" style="flex:1;justify-content:center;padding:6px 8px;font-size:.73rem" data-action="buy-bait" data-id="${b.id}">Beli (${b.price} 🪙)</button>
                          ${qty > 0 ? `<button class="${isOn ? 'btn-accent' : 'btn-white'}" style="flex:1;justify-content:center;padding:6px 8px;font-size:.73rem" data-action="toggle-bait" data-id="${b.id}">${isOn ? '✅ Dipakai' : 'Pasang'}</button>` : ''}
                        </div>
                      </div>`;
                    }).join('')}
                  </div>
                </div>
              `;
            })() : ''}

            ${g.showDex ? `
              <div class="dark-panel">
                <div style="font-weight:800;font-size:.92rem;margin-bottom:4px">📖 Ensiklopedia 24 Ikan SKD (${dexCount}/${MiniGames.FISH_SPECIES.length})</div>
                <div style="font-size:.76rem;color:var(--text-muted);margin-bottom:8px">Tier warna ikan: <span class="tier-badge tier-bronze">🥉 Bronze</span> <span class="tier-badge tier-silver">🥈 Silver</span> <span class="tier-badge tier-gold">🥇 Gold</span> <span class="tier-badge tier-diamond">💎 Diamond</span> <span class="tier-badge tier-rose">🌹 Rose</span></div>
                <div class="fishdex-grid">
                  ${MiniGames.FISH_SPECIES.map(sp => {
                    const cnt = fishDex[sp.id] || 0;
                    const spIsl = Avatar ? Avatar.getIsland(sp.island) : { emoji: '🏝️', name: 'Teluk' };
                    const ti = tierOf(sp.rarity);
                    return `<div class="fishdex-cell ${cnt > 0 ? '' : 'locked'}" style="${cnt > 0 ? `border-color:${sp.rColor}` : ''}">
                      <div style="display:flex;justify-content:center;align-items:center;min-height:66px">${MiniGames.renderFish3DSVG(sp, 68, { dexScale: true })}</div>
                      <div style="font-weight:700;margin-top:2px">${cnt > 0 ? esc(sp.name) : '???'}</div>
                      <div style="margin-top:3px"><span class="tier-badge ${ti.cls}" style="font-size:.58rem;padding:2px 7px">${ti.label}${cnt > 0 ? ` ×${cnt}` : ''}</span></div>
                      <div style="font-size:.6rem;color:#a1a1aa;margin-top:2px">${ti.sizeTag || ''} • ${spIsl.emoji} ${esc(spIsl.name.split(' ')[0])}</div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          ` : ''}

          ${g.phase === 'quiz' ? `
            <div class="fish-hooked-banner" style="border-color:${g.hookedFish.rColor}">
              <div style="flex-shrink:0">${MiniGames.renderFish3DSVG(g.hookedFish, 72, { scaleByRarity: true })}</div>
              <div style="flex:1">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
                  ${g.timingQuality ? `<span class="arcade-highscore" style="background:${g.timingQuality === 'perfect' ? 'rgba(34,197,94,.28);color:#86efac' : g.timingQuality === 'miss' ? 'rgba(239,68,68,.28);color:#fca5a5' : 'rgba(56,189,248,.25);color:#7dd3fc'}">${g.timingQuality === 'perfect' ? '🌟 PERFECT' : g.timingQuality === 'miss' ? '💥 MISS' : '👍 GOOD'}</span>` : ''}
                  <span class="tier-badge ${tierOf(g.hookedFish.rarity).cls}">${tierOf(g.hookedFish.rarity).label}</span>
                  <span class="fish-size-badge">📏 ${esc(tierOf(g.hookedFish.rarity).sizeTag || 'Standar')}</span>
                  <span style="font-size:.72rem;font-weight:800;color:${curIsland.diffColor}">${curIsland.emoji} ${esc(curIsland.diffLabel)}</span>
                </div>
                <div style="font-family:var(--font-serif);font-size:1.15rem;font-weight:700">${esc(g.hookedFish.name)} Tersangkut!</div>
                <div style="font-size:.78rem;color:#cbd5e1">Jawab soal CPNS di bawah untuk menarik ikannya ke dermaga!</div>
              </div>
              <span id="game-time-lbl" class="hud-pill">⏱️ ${Math.ceil(g.qTime / 10)}d</span>
            </div>
            <div class="game-timer-bar-wrap">
              <div id="game-time-bar" class="game-timer-bar-fill ${g.qTime <= 55 ? 'danger' : ''}" style="width:${(g.qTime / g.qMaxTime) * 100}%"></div>
            </div>

            <div class="q-card">
              <div class="q-meta-row">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="cat-badge cat-${g.q.category}">${g.q.category} • ${esc(g.q.subtopic)}</span>
                  ${renderDiffBadge(g.q.difficulty)}
                </div>
                <span style="font-size:.74rem;color:#52525b;font-weight:700">${g.q.category === 'TKP' ? 'Poin 4–5 = Tangkap!' : 'Benar = Tangkap!'}</span>
              </div>
              <div class="q-text" style="font-size:.98rem">${esc(g.q.question)}</div>
              ${g.q.figureSvg ? g.q.figureSvg : ''}
              <div class="options-list">
                ${g.q.options.map((opt, idx) => `
                  <button class="opt-btn" data-action="ans-fish" data-idx="${idx}">
                    <span class="opt-letter">${letters[idx]}</span>
                    <span>${esc(opt)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${g.phase === 'caught' || g.phase === 'escaped' ? `
            <div class="dark-panel" style="text-align:center;border-color:${g.phase === 'caught' ? g.hookedFish.rColor : 'rgba(244,63,94,.45)'}">
              <div style="display:flex;justify-content:center;align-items:center;min-height:110px;margin-bottom:8px">
                ${g.phase === 'caught' ? MiniGames.renderFish3DSVG(g.hookedFish, 112, { scaleByRarity: true }) : '<div style="font-size:3.4rem">💦</div>'}
              </div>
              ${g.phase === 'caught'
                ? `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px">
                    <span class="tier-badge ${tierOf(g.hookedFish.rarity).cls}">${tierOf(g.hookedFish.rarity).label}</span>
                    <span class="fish-size-badge">📏 ${esc(tierOf(g.hookedFish.rarity).sizeTag || 'Standar')}</span>
                    ${g.lastJumbo ? `<span class="arcade-highscore" style="background:rgba(250,204,21,.22);color:#fef08a">🌟 JUMBO +25%</span>` : ''}
                    <span class="arcade-highscore">+${g.lastPts} POIN • +${g.lastCoins} 🪙</span>
                  </div>`
                : `<div style="margin-bottom:6px"><span class="arcade-highscore" style="background:rgba(239,68,68,.22);color:#fca5a5">Tali Putus! Sisa: ${g.lines}</span></div>`}
              <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:6px">${g.phase === 'caught' ? esc(g.hookedFish.name) + ' Tertangkap!' : 'Ikannya Kabur!'}</h3>
              <p style="font-size:.86rem;color:#d4d4d8;margin-bottom:12px">${esc(g.lastMsg)}</p>
              <div class="fast-track-box" style="text-align:left;margin-bottom:14px">
                <div class="fast-track-title">⚡ JALAN CEPAT SOAL TADI</div>
                <div>${esc(g.lastTip)}</div>
              </div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                ${g.lines <= 0
                  ? `<button class="btn-accent" data-action="fish-bank">Lihat Hasil Mancing →</button>`
                  : `<button class="btn-accent" data-action="fish-continue">🎣 Lempar Kail Lagi!</button>
                     ${g.score > 0 ? `<button class="btn-soft-dark" data-action="fish-bank">🪣 Simpan Skor & Selesai</button>` : ''}`}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (g.type === 'mining') {
      const maxSt = g.maxStamina || 3;
      const stamIcons = '⛏️'.repeat(Math.max(0, g.stamina)) + '✖️'.repeat(Math.max(0, maxSt - g.stamina));
      const oreDex = prof.oreDex || {};
      const oreBag = prof.oreBag || {};
      const dexCount = Object.keys(oreDex).length;
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const myAv = getProfileAvatar(prof);
      const myCoins = getProfileCoins(prof);
      const myPk = getProfilePickaxe(prof);
      const ownedPks = getProfileOwnedPickaxes(prof);
      const curCave = getActiveCave(prof);
      const unlockedCaves = getProfileCaves(prof);
      const tierOf = (r) => (MiniGames.FISH_TIERS && MiniGames.FISH_TIERS[r]) || { label: r, cls: 'tier-bronze', color: '#e59a5c' };
      const showCaveScene = g.phase === 'idle' || g.phase === 'timing' || g.phase === 'swinging' || g.phase === 'cracking';
      const isSwinging = g.phase === 'swinging' || g.phase === 'cracking';

      return `
        <div class="fishing-wide-wrap">
          <div class="game-hud">
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="hud-pill" title="Stamina Beliung">${stamIcons}</span>
              <span class="hud-pill">💎 ${g.minedList.length}</span>
              <span class="hud-pill">🏆 ${g.score}</span>
              <span class="hud-pill" style="color:#fde047">🪙 ${myCoins}</span>
              ${g.streak >= 2 ? `<span class="hud-pill hud-combo">🔥 ${g.streak}</span>` : ''}
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              ${g.score > 0 && g.phase === 'idle' ? `<button class="btn-accent" style="padding:7px 11px;font-size:.75rem" data-action="mine-bank">💎 Simpan</button>` : ''}
              <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
            </div>
          </div>

          ${showCaveScene ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:8px">
              <button class="pkg-pill ${g.showMap ? 'active' : ''}" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="mine-toggle-map">🗺️ Gua (${unlockedCaves.length}/4)</button>
              <button class="pkg-pill ${g.showShop ? 'active' : ''}" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="mine-toggle-shop">⛏️ Beliung</button>
              <button class="pkg-pill ${g.showMarket ? 'active' : ''}" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="mine-toggle-market">💰 Jual Permata</button>
              <button class="pkg-pill ${g.showDex ? 'active' : ''}" ${isSwinging ? 'disabled' : ''} data-action="mine-toggle-dex">📖 Museum (${dexCount}/${MiniGames.ORE_SPECIES.length})</button>
              <button class="pkg-pill" ${isSwinging ? 'disabled' : ''} data-action="open-avatar">🎨 Karakter</button>
            </div>

            <div class="mining-3d-stage ${curCave.themeCls} ${isSwinging ? 'is-shaking' : ''}">
              <!-- Bold-Ink 3D Cave Stalactites, Crystals & Lantern Rays -->
              <svg class="mine-cave-bg-svg" viewBox="0 0 800 350" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="0,0 800,0 800,68 740,42 670,84 590,36 510,74 420,28 330,78 240,34 150,76 70,38 0,66" fill="#0f172a" stroke="#141418" stroke-width="3"/>
                <polygon points="84,48 106,18 124,56" fill="${curCave.diffColor}" opacity="0.55"/>
                <polygon points="642,56 672,16 696,62" fill="${curCave.diffColor}" opacity="0.6"/>
                <!-- Cahaya Lentera Gua -->
                <polygon points="360,30 440,30 560,310 240,310" fill="rgba(253,224,71,0.1)"/>
                <circle cx="400" cy="36" r="14" fill="#fde047" stroke="#141418" stroke-width="2.5"/>
                <!-- Lantai Gua Berbatu -->
                <path d="M0,256 Q200,242 400,254 Q600,266 800,248 L800,350 L0,350 Z" fill="#1e293b" stroke="#141418" stroke-width="3"/>
                <path d="M0,288 Q260,276 520,290 Q680,298 800,284 L800,350 L0,350 Z" fill="#0f172a"/>
              </svg>
              <div class="arena-embers-layer" aria-hidden="true">
                <span style="--ex:22%;--ed:4.5s;--edl:0s"></span>
                <span style="--ex:52%;--ed:3.8s;--edl:-1.1s"></span>
                <span style="--ex:78%;--ed:4.2s;--edl:-2s"></span>
              </div>

              <!-- Custom Bold-Ink Character with Pickaxe + Active Pet inside the Cave! -->
              <div class="mine-miner-wrap ${isSwinging ? 'is-swinging' : ''}">
                <div style="display:flex;align-items:flex-end">
                  ${Extras && Extras.getActivePet(prof).id !== 'none' ? `<div style="margin-right:-16px;margin-bottom:8px;z-index:4">${Extras.renderPet3DSVG(Extras.getActivePet(prof).id, 46)}</div>` : ''}
                  ${Avatar ? Avatar.renderAvatarSVG(myAv, { pose: isSwinging ? 'mine_swing' : 'mine', facing: 'right', pickaxe: myPk }) : ''}
                </div>
              </div>

              <!-- Giant Bold-Ink Crystal Vein Boulder + Crack & Sparks VFX! -->
              <div class="mine-boulder-wrap ${g.phase === 'swinging' ? 'is-hit' : ''} ${g.phase === 'cracking' ? 'is-shattered' : ''}">
                <svg viewBox="0 0 210 185" width="188" height="166" aria-hidden="true">
                  <ellipse cx="105" cy="172" rx="76" ry="12" fill="rgba(0,0,0,0.48)"/>
                  <!-- Kristal Menjorok dari Batu -->
                  <polygon points="56,64 42,20 76,46" fill="${curCave.diffColor}" stroke="#141418" stroke-width="3.2" stroke-linejoin="round"/>
                  <polygon points="142,58 170,18 164,74" fill="${curCave.diffColor}" stroke="#141418" stroke-width="3.2" stroke-linejoin="round"/>
                  <polygon points="104,48 118,8 134,54" fill="#fde047" stroke="#141418" stroke-width="3.2" stroke-linejoin="round"/>
                  <!-- Bongkahan Batu Besar Bold-Ink -->
                  <path d="M26,162 L18,108 L52,58 L112,44 L172,66 L192,122 L176,166 Z" fill="#475569" stroke="#141418" stroke-width="4" stroke-linejoin="round"/>
                  <path d="M112,44 L172,66 L192,122 L176,166 L118,164 L126,96 Z" fill="#334155" opacity="0.65"/>
                  <!-- Kilau Urat Permata di Batu -->
                  <polygon points="62,92 84,82 94,106 72,118" fill="${curCave.diffColor}" stroke="#141418" stroke-width="2.4"/>
                  <polygon points="124,102 150,94 156,120 132,128" fill="#fde047" stroke="#141418" stroke-width="2.4"/>
                  ${isSwinging ? `
                    <!-- Retakan Petir Saat Dihantam Beliung! -->
                    <polyline points="86,52 104,88 88,116 112,152" fill="none" stroke="#fef08a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <polyline points="104,88 138,98 152,130" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
                  ` : ''}
                </svg>

                ${isSwinging ? `
                  <div class="mine-spark-burst">
                    <span class="mine-spark-dot" style="--sx:-54px;--sy:-62px;background:#fde047"></span>
                    <span class="mine-spark-dot" style="--sx:-24px;--sy:-84px;background:#ffffff"></span>
                    <span class="mine-spark-dot" style="--sx:18px;--sy:-78px;background:${curCave.diffColor}"></span>
                    <span class="mine-spark-dot" style="--sx:52px;--sy:-56px;background:#fb923c"></span>
                    <span class="mine-spark-dot" style="--sx:-40px;--sy:-22px;background:#94a3b8"></span>
                    <span class="mine-spark-dot" style="--sx:42px;--sy:-18px;background:#fde047"></span>
                  </div>
                ` : ''}

                ${g.phase === 'cracking' && g.foundOre ? `
                  <div class="mine-ore-pop">
                    ${MiniGames.renderOre3DSVG(g.foundOre, 108)}
                  </div>
                ` : ''}
              </div>

              <!-- Top Cave HUD -->
              <div style="position:relative;z-index:7;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
                <span class="arcade-highscore" style="background:rgba(15,23,42,.82)">
                  ${g.phase === 'cracking' && g.foundOre
                    ? `💎 MENAMBANG ${esc(g.foundOre.name.toUpperCase())}!`
                    : g.phase === 'swinging'
                      ? '⛏️ HANTAMAN BELIUNG!!'
                      : `${curCave.emoji} ${esc(curCave.name)} • <span style="color:${curCave.diffColor}">${esc(curCave.diffLabel)}</span>`}
                </span>
                <span class="arcade-highscore" style="background:rgba(15,23,42,.82);color:${myPk.accent}">
                  ${myPk.emoji} ${esc(myPk.name)}
                </span>
              </div>
            </div>

            <!-- ROBLOX TIMING BAR UNTUK HANTAMAN BELIUNG! -->
            ${g.phase === 'timing' ? `
              <div class="roblox-timing-overlay">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                  <strong style="font-size:.92rem;color:#fde047">⛏️ UKURAN HANTAMAN BELIUNG!</strong>
                  <span style="font-size:.72rem;color:#cbd5e1;font-weight:700">★ Tengah = Permata Langka + Soal Bagus | Merah = Batu Biasa + Soal Susah</span>
                </div>
                <div class="roblox-meter-track">
                  <div class="roblox-zone-miss"></div>
                  <div class="roblox-zone-good"></div>
                  <div class="roblox-zone-perfect"></div>
                  <div class="roblox-zone-good"></div>
                  <div class="roblox-zone-miss"></div>
                  <div id="mine-needle" class="roblox-needle" style="left:${(g.timingPos || 8).toFixed(2)}%"></div>
                </div>
                <button class="roblox-stop-btn" data-action="mine-stop-timing">⛏️ HANTAM TEPAT DI TENGAH! <span style="font-size:.76rem;opacity:.85">(atau Spasi)</span></button>
              </div>
            ` : `
            <div class="fish-controls-bar">
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
                ${[['ALL', '💎 Campuran'], ['TWK', '🏛️ TWK'], ['TIU', '🧠 TIU'], ['TKP', '🤝 TKP']].map(([k, lbl]) => `
                  <button class="pkg-pill ${g.catFilter === k ? 'active' : ''}" style="padding:5px 10px;font-size:.73rem" ${g.phase !== 'idle' ? 'disabled style="opacity:.5"' : ''} data-action="mine-cat" data-val="${k}">${lbl}</button>
                `).join('')}
              </div>
              <div>
                ${g.phase === 'idle'
                  ? `<button class="btn-accent" style="padding:11px 24px;font-size:.94rem" data-action="mine-start-timing">⛏️ Ayun Beliung!</button>`
                  : g.phase === 'swinging'
                    ? `<span class="hud-pill" style="background:rgba(250,204,21,.22);color:#fde047">💥 Menghantam batu kristal...</span>`
                    : `<span class="hud-pill" style="background:rgba(56,189,248,.22);color:#7dd3fc">💎 Membuka permata dari batu...</span>`}
              </div>
            </div>`}

            ${g.showMap && Avatar ? `
              <div class="dark-panel" style="margin-bottom:12px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;flex-wrap:wrap;gap:6px">
                  <div style="font-weight:800;font-size:.95rem">🗺️ Peta 4 Lapisan Gua Tambang</div>
                  <span style="font-size:.75rem;color:var(--text-muted)">Gua makin dalam = Permata Diamond/Rose & Koin berlipat!</span>
                </div>
                <div class="island-map-grid">
                  ${Avatar.CAVES.map(cv => {
                    const isOpen = unlockedCaves.includes(cv.id);
                    const isCur = curCave.id === cv.id;
                    const freeReady = !isOpen && dexCount >= cv.unlockOres;
                    const coinReady = !isOpen && myCoins >= cv.unlockCoins;
                    const localOres = MiniGames.ORE_SPECIES.filter(o => o.cave === cv.id);
                    const localFound = localOres.filter(o => (oreDex[o.id] || 0) > 0).length;
                    return `<div class="island-card ${isCur ? 'active' : isOpen ? '' : 'locked'}">
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                          <span style="font-size:1.35rem">${cv.emoji}</span>
                          <span style="font-size:.7rem;font-weight:800;color:${cv.diffColor}">${esc(cv.diffLabel)}</span>
                        </div>
                        <div style="font-weight:800;font-size:.9rem;margin-bottom:3px">${esc(cv.name)}</div>
                        <div style="font-size:.73rem;color:var(--text-muted);line-height:1.4;margin-bottom:6px">${esc(cv.desc)}</div>
                        <div style="font-size:.72rem;color:#cbd5e1">💎 Permata: <strong>${localFound}/${localOres.length}</strong> • 🪙 ×${cv.coinMult}</div>
                      </div>
                      <div>
                        ${isCur
                          ? `<button class="btn-soft-dark" style="width:100%;justify-content:center;font-size:.76rem;color:#38bdf8" disabled>⛏️ Sedang di Gua Ini</button>`
                          : isOpen
                            ? `<button class="btn-white" style="width:100%;justify-content:center;font-size:.78rem" data-action="select-cave" data-id="${cv.id}">⛏️ Turun ke Gua Ini</button>`
                            : freeReady
                              ? `<button class="btn-accent" style="width:100%;justify-content:center;font-size:.78rem" data-action="select-cave" data-id="${cv.id}">🔓 Buka Gratis (${dexCount}/${cv.unlockOres} Permata)!</button>`
                              : `<button class="${coinReady ? 'btn-accent' : 'btn-soft-dark'}" style="width:100%;justify-content:center;font-size:.75rem;${coinReady ? '' : 'opacity:.65'}" data-action="select-cave" data-id="${cv.id}">🔒 ${cv.unlockOres} Permata atau 🪙 ${cv.unlockCoins}</button>`}
                      </div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            ${g.showShop && Avatar ? `
              <div class="dark-panel" style="margin-bottom:12px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;flex-wrap:wrap;gap:6px">
                  <div style="font-weight:800;font-size:.95rem">⛏️ Toko 6 Beliung 3D</div>
                  <span class="hud-pill" style="color:#fde047">🪙 Koinmu: ${myCoins}</span>
                </div>
                <div class="rod-shop-grid">
                  ${Avatar.PICKAXES.map(pk => {
                    const isOwned = ownedPks.includes(pk.id);
                    const isEq = myPk.id === pk.id;
                    const canBuy = myCoins >= pk.price;
                    return `<div class="rod-card ${isEq ? 'equipped' : ''}">
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                          <span style="font-size:1.35rem">${pk.emoji}</span>
                          <span style="font-size:.72rem;font-weight:800;color:${isEq ? '#4ade80' : '#fde047'}">${isEq ? '✅ DIPAKAI' : isOwned ? 'MILIKMU' : `🪙 ${pk.price}`}</span>
                        </div>
                        <div class="rod-preview-bar" style="background:linear-gradient(90deg,${pk.color},${pk.headCol},${pk.accent});margin-bottom:7px"></div>
                        <div style="font-weight:800;font-size:.86rem;margin-bottom:3px">${esc(pk.name)}</div>
                        <div style="font-size:.73rem;color:var(--text-muted);line-height:1.4">${esc(pk.desc)}</div>
                      </div>
                      <div>
                        ${isEq
                          ? `<button class="btn-soft-dark" style="width:100%;justify-content:center;font-size:.76rem;color:#86efac" disabled>Sedang Digunakan</button>`
                          : isOwned
                            ? `<button class="btn-white" style="width:100%;justify-content:center;font-size:.78rem" data-action="buy-pickaxe" data-id="${pk.id}">Pakai Beliung Ini</button>`
                            : `<button class="${canBuy ? 'btn-accent' : 'btn-soft-dark'}" style="width:100%;justify-content:center;font-size:.78rem;${canBuy ? '' : 'opacity:.6'}" data-action="buy-pickaxe" data-id="${pk.id}">Beli • 🪙 ${pk.price}</button>`}
                      </div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            ${g.showMarket ? (() => {
              const bagList = MiniGames.ORE_SPECIES
                .filter(o => (oreBag[o.id] || 0) > 0)
                .map(o => ({ o, qty: oreBag[o.id], unit: o.sellVal || 20 }));
              const totalVal = bagList.reduce((s, x) => s + x.qty * x.unit, 0);
              return `
                <div class="dark-panel" style="margin-bottom:12px">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                    <div>
                      <div style="font-weight:800;font-size:.95rem">💰 Pasar Jual Permata & Fosil</div>
                      <div style="font-size:.73rem;color:#fde047">Jual hasil tambangmu jadi 🪙 Koin SKD! (Koleksi Museum tetap aman tersimpan)</div>
                    </div>
                    ${totalVal > 0 ? `<button class="btn-accent" style="padding:7px 14px;font-size:.78rem" data-action="sell-ore-all">💰 Jual Semua (+${totalVal} 🪙)</button>` : ''}
                  </div>
                  ${bagList.length === 0
                    ? `<div style="font-size:.78rem;color:var(--text-muted);padding:10px;background:rgba(255,255,255,.04);border-radius:12px">Kantong tambang masih kosong — ayunkan beliung & tambang permata dulu!</div>`
                    : `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px">
                        ${bagList.map(({ o, qty, unit }) => `
                          <div style="background:#16161b;border:1px solid ${o.rColor};border-radius:14px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:6px">
                            <div style="min-width:0">
                              <div style="font-weight:800;font-size:.79rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.emoji} ${esc(o.name)} ×${qty}</div>
                              <div style="font-size:.7rem;color:#fde047">🪙 ${unit}/pcs</div>
                            </div>
                            <button class="btn-white" style="padding:5px 9px;font-size:.72rem;flex-shrink:0" data-action="sell-ore-one" data-id="${o.id}">Jual</button>
                          </div>
                        `).join('')}
                      </div>`}
                </div>
              `;
            })() : ''}

            ${g.showDex ? `
              <div class="dark-panel">
                <div style="font-weight:800;font-size:.92rem;margin-bottom:4px">📖 Museum 16 Permata & Fosil SKD (${dexCount}/${MiniGames.ORE_SPECIES.length})</div>
                <div class="fishdex-grid">
                  ${MiniGames.ORE_SPECIES.map(o => {
                    const cnt = oreDex[o.id] || 0;
                    const ti = tierOf(o.rarity);
                    return `<div class="fishdex-cell ${cnt > 0 ? '' : 'locked'}" style="${cnt > 0 ? `border-color:${o.rColor}` : ''}">
                      <div style="display:flex;justify-content:center;align-items:center;min-height:64px">${MiniGames.renderOre3DSVG(o, 62)}</div>
                      <div style="font-weight:700;margin-top:2px">${cnt > 0 ? esc(o.name) : '???'}</div>
                      <div style="margin-top:3px"><span class="tier-badge ${ti.cls}" style="font-size:.58rem;padding:2px 7px">${ti.label}${cnt > 0 ? ` ×${cnt}` : ''}</span></div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          ` : ''}

          ${g.phase === 'quiz' ? `
            <div class="fish-hooked-banner" style="border-color:${g.foundOre.rColor}">
              <div style="flex-shrink:0">${MiniGames.renderOre3DSVG(g.foundOre, 72)}</div>
              <div style="flex:1">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
                  ${g.timingQuality ? `<span class="arcade-highscore" style="background:${g.timingQuality === 'perfect' ? 'rgba(34,197,94,.28);color:#86efac' : g.timingQuality === 'miss' ? 'rgba(239,68,68,.28);color:#fca5a5' : 'rgba(56,189,248,.25);color:#7dd3fc'}">${g.timingQuality === 'perfect' ? '🌟 PERFECT' : g.timingQuality === 'miss' ? '💥 MISS' : '👍 GOOD'}</span>` : ''}
                  <span class="tier-badge ${tierOf(g.foundOre.rarity).cls}">${tierOf(g.foundOre.rarity).label}</span>
                  <span style="font-size:.72rem;font-weight:800;color:${curCave.diffColor}">${curCave.emoji} ${esc(curCave.diffLabel)}</span>
                </div>
                <div style="font-family:var(--font-serif);font-size:1.15rem;font-weight:700">${esc(g.foundOre.name)} Ditemukan!</div>
                <div style="font-size:.78rem;color:#cbd5e1">Jawab soal CPNS di bawah untuk memecahkan batunya & mengambil permata!</div>
              </div>
              <span id="game-time-lbl" class="hud-pill">⏱️ ${Math.ceil(g.qTime / 10)}d</span>
            </div>
            <div class="game-timer-bar-wrap">
              <div id="game-time-bar" class="game-timer-bar-fill ${g.qTime <= 55 ? 'danger' : ''}" style="width:${(g.qTime / g.qMaxTime) * 100}%"></div>
            </div>
            <div class="q-card">
              <div class="q-meta-row">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="cat-badge cat-${g.q.category}">${g.q.category} • ${esc(g.q.subtopic)}</span>
                  ${renderDiffBadge(g.q.difficulty)}
                </div>
                <span style="font-size:.74rem;color:#52525b;font-weight:700">${g.q.category === 'TKP' ? 'Poin 4–5 = Tambang!' : 'Benar = Tambang!'}</span>
              </div>
              <div class="q-text" style="font-size:.98rem">${esc(g.q.question)}</div>
              ${g.q.figureSvg ? g.q.figureSvg : ''}
              <div class="options-list">
                ${g.q.options.map((opt, idx) => `
                  <button class="opt-btn" data-action="ans-mine" data-idx="${idx}">
                    <span class="opt-letter">${letters[idx]}</span>
                    <span>${esc(opt)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${g.phase === 'mined' || g.phase === 'crumbled' ? `
            <div class="dark-panel" style="text-align:center;border-color:${g.phase === 'mined' ? g.foundOre.rColor : 'rgba(244,63,94,.45)'}">
              <div style="display:flex;justify-content:center;align-items:center;min-height:110px;margin-bottom:8px">
                ${g.phase === 'mined' ? MiniGames.renderOre3DSVG(g.foundOre, 112) : '<div style="font-size:3.4rem">🪨</div>'}
              </div>
              ${g.phase === 'mined'
                ? `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px">
                    <span class="tier-badge ${tierOf(g.foundOre.rarity).cls}">${tierOf(g.foundOre.rarity).label}</span>
                    ${g.lastBonus ? `<span class="arcade-highscore" style="background:rgba(250,204,21,.22);color:#fef08a">✨ MURNI +25%</span>` : ''}
                    <span class="arcade-highscore">+${g.lastPts} POIN • +${g.lastCoins} 🪙</span>
                  </div>`
                : `<div style="margin-bottom:6px"><span class="arcade-highscore" style="background:rgba(239,68,68,.22);color:#fca5a5">Batu Runtuh! Sisa Stamina: ${g.stamina}</span></div>`}
              <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:6px">${g.phase === 'mined' ? esc(g.foundOre.name) + ' Berhasil Ditambang!' : 'Permata Hancur!'}</h3>
              <p style="font-size:.86rem;color:#d4d4d8;margin-bottom:12px">${esc(g.lastMsg)}</p>
              <div class="fast-track-box" style="text-align:left;margin-bottom:14px">
                <div class="fast-track-title">⚡ JALAN CEPAT SOAL TADI</div>
                <div>${esc(g.lastTip)}</div>
              </div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                ${g.stamina <= 0
                  ? `<button class="btn-accent" data-action="mine-bank">Lihat Hasil Tambang →</button>`
                  : `<button class="btn-accent" data-action="mine-continue">⛏️ Tambang Batu Lagi!</button>
                     ${g.score > 0 ? `<button class="btn-soft-dark" data-action="mine-bank">💎 Simpan Skor & Selesai</button>` : ''}`}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // Matrix 2026 Game
    const hearts = '❤️'.repeat(Math.max(0, g.lives)) + '🖤'.repeat(Math.max(0, 3 - g.lives));
    return `
      <div class="app-narrow">
        <div class="game-hud">
          <div style="display:flex;gap:8px;align-items:center">
            <span class="hud-pill">${hearts}</span>
            <span class="hud-pill">Lv.${g.level}</span>
            <span class="hud-pill">🏆 ${g.score}</span>
          </div>
          <button class="btn-soft-dark" data-action="exit-game">Keluar</button>
        </div>

        ${Extras ? Extras.renderMiniGameScene('matrix', prof, {
          mood: g.picked !== null ? (g.picked === g.puzzle.answer ? 'happy' : 'hurt') : 'idle'
        }) : ''}

        <div class="dark-panel matrix-holo-stage" style="text-align:center">
          <div style="margin-bottom:8px"><span class="hl-pill hl-lavender" style="font-size:.73rem">🧪 LAB MATRIKS 3×3 • LEVEL ${g.level}</span></div>
          <div style="font-size:.82rem;color:#f9a8d4;font-weight:700;margin-bottom:10px">${esc(g.puzzle.ruleHint)}</div>
          ${g.puzzle.boardSvg}
          <div style="font-size:.8rem;color:var(--text-muted);margin-bottom:10px">Pilih ubin yang tepat untuk tanda tanya (?):</div>
          <div class="matrix-choices">
            ${g.puzzle.options.map((opt, idx) => {
              let cls = 'matrix-choice-btn';
              if (g.picked !== null) {
                if (idx === g.puzzle.answer) cls += ' correct';
                else if (idx === g.picked) cls += ' wrong';
              }
              return `<button class="${cls}" ${g.picked !== null ? 'disabled' : ''} data-action="ans-matrix" data-idx="${idx}">
                ${g.puzzle.tileSVG(opt)}
                <span style="font-size:.72rem;font-weight:800;color:#d4d4d8">${['A', 'B', 'C', 'D'][idx]}</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderFriendLeaderboardCard(state, prof) {
    const myGroup = (prof.groupCode || 'UMUM').toUpperCase();
    const mySnap = Cloud ? Cloud.computeProfileSnapshot(prof) : null;
    const localSnaps = state.profiles.map(p => Cloud.computeProfileSnapshot(p));
    const waFriends = Cloud ? Cloud.getImportedFriends() : [];
    const cloudList = ui.cloudItems || [];

    // Merge unique entries by profile_key depending on scope
    const byKey = {};
    if (ui.boardScope === 'local') {
      [...localSnaps, ...waFriends].forEach(it => { byKey[it.profile_key] = it; });
    } else {
      [...cloudList, ...waFriends, ...localSnaps].forEach(it => {
        const existing = byKey[it.profile_key];
        if (!existing || (it.updated_at || '') >= (existing.updated_at || '')) {
          byKey[it.profile_key] = it;
        }
      });
    }

    let rows = Object.values(byKey);
    if (ui.boardScope === 'group') {
      rows = rows.filter(r => (r.group_code || 'UMUM').toUpperCase() === myGroup);
    }

    rows.sort((a, b) => {
      if (ui.boardMetric === 'arcade') return (b.arcade_total || 0) - (a.arcade_total || 0);
      if ((b.passed_pg ? 1 : 0) !== (a.passed_pg ? 1 : 0)) return (b.passed_pg ? 1 : 0) - (a.passed_pg ? 1 : 0);
      return (b.best_tryout || 0) - (a.best_tryout || 0);
    });

    const isCloudLinked = Cloud && Cloud.isConfigured();
    const medals = ['🥇', '🥈', '🥉'];

    return `
      <div class="dark-panel" style="border-color:rgba(182,146,246,.32)">
        <div class="section-head" style="margin-bottom:10px;flex-wrap:wrap;gap:8px">
          <div>
            <div class="section-title" style="font-size:1.08rem">🌍 Papan Skor Teman (Online & Offline)</div>
            <div style="font-size:.74rem;color:var(--text-muted)">
              ${isCloudLinked
                ? (ui.cloudSource === 'online' ? '🟢 Tersinkron Online (Cloud)' : '🟠 Menampilkan cache offline + lokal')
                : '💡 Mode Lokal & Kode WA aktif — hubungkan Supabase untuk sync otomatis antar HP'}
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${isCloudLinked ? `<button class="btn-soft-dark" style="padding:6px 11px;font-size:.75rem" data-action="sync-cloud">${ui.cloudLoading ? '⏳...' : '🔄 Sync'}</button>` : ''}
            <button class="btn-accent" style="padding:6px 12px;font-size:.75rem" data-action="open-cloud">👥 Grup / Bagikan</button>
          </div>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
          <button class="pkg-pill ${ui.boardMetric === 'tryout' ? 'active' : ''}" style="padding:6px 12px;font-size:.76rem" data-action="board-metric" data-val="tryout">🏆 Tryout SKD</button>
          <button class="pkg-pill ${ui.boardMetric === 'arcade' ? 'active' : ''}" style="padding:6px 12px;font-size:.76rem" data-action="board-metric" data-val="arcade">🎮 Mini Games</button>
          <span style="flex:1"></span>
          <button class="pkg-pill ${ui.boardScope === 'all' ? 'active' : ''}" style="padding:6px 10px;font-size:.74rem" data-action="board-scope" data-val="all">Semua</button>
          <button class="pkg-pill ${ui.boardScope === 'group' ? 'active' : ''}" style="padding:6px 10px;font-size:.74rem" data-action="board-scope" data-val="group">Grup ${esc(myGroup)}</button>
          <button class="pkg-pill ${ui.boardScope === 'local' ? 'active' : ''}" style="padding:6px 10px;font-size:.74rem" data-action="board-scope" data-val="local">Lokal/WA</button>
        </div>

        <div>
          ${rows.slice(0, 15).map((r, i) => {
            const isMe = mySnap && r.profile_key === mySnap.profile_key;
            const scoreMain = ui.boardMetric === 'arcade' ? (r.arcade_total || 0) : (r.best_tryout || 0);
            const subInfo = ui.boardMetric === 'arcade'
              ? `⚡ ${r.arcade_math || 0} • 🔥 ${r.arcade_trap || 0} • 🧩 ${r.arcade_matrix || 0}`
              : (r.best_tryout > 0
                ? `TWK ${r.best_twk} | TIU ${r.best_tiu} | TKP ${r.best_tkp} ${r.passed_pg ? '• <strong style="color:#4ade80">Lulus PG</strong>' : ''}`
                : 'Belum ada Tryout');
            return `<div class="leader-row" style="${isMe ? 'border-color:rgba(182,146,246,.55);background:rgba(46,35,74,.65)' : ''}">
              <div style="display:flex;align-items:center;gap:10px;min-width:0">
                <strong style="width:24px;text-align:center;font-size:.9rem">${medals[i] || '#' + (i + 1)}</strong>
                <span class="avatar-dot" style="background:${esc(r.color)}">${esc(initials(r.name))}</span>
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:.87rem;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span>${esc(r.name)}</span>
                    ${isMe ? '<span style="font-size:.68rem;color:#c4b5fd">(Kamu)</span>' : ''}
                    <span style="font-size:.65rem;background:rgba(255,255,255,.09);padding:1px 6px;border-radius:99px;color:#d4d4d8">${esc(r.group_code || 'UMUM')}</span>
                  </div>
                  <div style="font-size:.73rem;color:var(--text-muted)">${subInfo}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0">
                <div style="font-family:var(--font-serif);font-size:1.15rem;font-weight:800;color:${r.passed_pg && ui.boardMetric === 'tryout' ? '#4ade80' : '#fb923c'}">${scoreMain}</div>
                <div style="font-size:.65rem;color:var(--text-muted)">${ui.boardMetric === 'arcade' ? 'poin' : '/ 550'}</div>
              </div>
            </div>`;
          }).join('') || '<div class="empty-chart">Belum ada data skor di filter ini.</div>'}
        </div>
      </div>
    `;
  }

  // ==================== INSIGHT / ANALYTICS TAB (Matches Right Reference Screen!) ====================
  function renderInsightTab(state, prof) {
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const y = ui.calYear, m = ui.calMonth;
    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const act = prof.dailyActivity || {};

    let activeDaysThisMonth = 0;
    let cells = '';
    for (let b = 0; b < firstDay; b++) {
      cells += `<div></div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const k = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const entry = act[k];
      if (entry) activeDaysThisMonth++;
      const mood = entry ? (entry.mood || 'pink') : 'empty';
      cells += `<div class="cal-cell" title="${k}${entry ? ': ' + entry.questions + ' soal' : ''}">
        ${Visuals.faceBadge(mood, 30)}
        <span class="cal-day-num">${d}</span>
      </div>`;
    }

    const totalTO = prof.tryouts.length;
    const passedTO = prof.tryouts.filter(t => t.passedAll).length;
    const avgAcc = getOverallAccuracy(prof);

    const summaryTitle = activeDaysThisMonth >= 10 ? 'Luar Biasa!' : activeDaysThisMonth >= 3 ? 'Konsisten!' : 'Ayo Mulai!';
    const summaryDesc = activeDaysThisMonth > 0
      ? `Kamu aktif belajar ${activeDaysThisMonth} hari di bulan ${monthNames[m]}. Pertahankan ritmenya!`
      : `Belum ada catatan di ${monthNames[m]}. Yuk kerjakan 5 soal latihan hari ini!`;

    // Build Subtopic Weakness List
    const subEntries = Object.keys(prof.subtopicStats || {}).map(st => {
      const s = prof.subtopicStats[st];
      const pct = s.max > 0 ? Math.round((s.earned / s.max) * 100) : 0;
      return { subtopic: st, category: s.category, attempts: s.attempts, pct };
    }).sort((a, b) => a.pct - b.pct);

    return `
      <div class="app-narrow" style="max-width:680px">
        <div class="section-head">
          <div class="section-title">Kalender Belajar</div>
          <div style="display:flex;align-items:center;gap:6px">
            <button class="pkg-pill" style="padding:5px 11px" data-action="cal-prev">‹</button>
            <span class="pkg-pill active" style="padding:5px 13px">${monthNames[m]} ${y}</span>
            <button class="pkg-pill" style="padding:5px 11px" data-action="cal-next">›</button>
          </div>
        </div>

        <div class="calendar-white-card">
          <div class="cal-weekdays">
            <span>Min</span><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span>
          </div>
          <div class="cal-days">${cells}</div>
        </div>

        <div class="pink-summary-banner">
          <div class="pink-summary-text">
            <small>Ringkasan Bulan ${monthNames[m]}</small>
            <h2>${summaryTitle}</h2>
            <p>${summaryDesc}</p>
          </div>
          ${Visuals.pinkCloudMascotSVG()}
        </div>

        <div class="kpi-twin">
          <div class="kpi-white-card">
            <div class="kpi-label">🏆 Tryout Lulus PG</div>
            <div class="kpi-big">${passedTO}/${totalTO}</div>
            <div class="kpi-sub">${totalTO} total simulasi</div>
          </div>
          <div class="kpi-white-card">
            <div class="kpi-label">🎯 Stabilitas Akurasi</div>
            <div class="kpi-big">${avgAcc}%</div>
            <div class="kpi-sub">${prof.practiceStats.totalAnswered || 0} soal dijawab</div>
          </div>
        </div>

        ${renderFriendLeaderboardCard(state, prof)}

        <div class="dark-panel">
          <div class="section-head" style="margin-bottom:8px">
            <div class="section-title" style="font-size:1.05rem">📈 Tren Skor Tryout</div>
            <span style="font-size:.75rem;color:var(--text-muted)">Skala 550 (PG 311)</span>
          </div>
          ${Visuals.trendChartSVG(prof.tryouts)}
        </div>

        <div class="dark-panel">
          <div class="section-head" style="margin-bottom:6px">
            <div class="section-title" style="font-size:1.05rem">🔍 Analisis Kelemahan Sub-topik</div>
            <span style="font-size:.75rem;color:var(--text-muted)">Urutan terlemah dulu</span>
          </div>
          ${subEntries.length === 0
            ? `<div class="empty-chart">Kerjakan latihan atau tryout dulu agar aplikasi bisa mendeteksi sub-topik terlemahmu secara otomatis.</div>`
            : subEntries.map(item => {
                const barColor = item.pct >= 75 ? '#22c55e' : item.pct >= 55 ? '#fb923c' : '#ef4444';
                return `<div class="weak-row">
                  <div class="weak-top">
                    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
                      <span class="cat-badge cat-${item.category}" style="padding:2px 8px;font-size:.68rem">${item.category}</span>
                      <span style="font-weight:600">${esc(item.subtopic)}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px">
                      <span style="font-weight:700;color:${barColor}">${item.pct}%</span>
                      <button class="btn-soft-dark" style="padding:4px 10px;font-size:.73rem" data-action="practice-subtopic" data-cat="${item.category}" data-sub="${esc(item.subtopic)}">Latih</button>
                    </div>
                  </div>
                  <div class="prog-track"><div class="prog-fill" style="width:${item.pct}%;background:${barColor}"></div></div>
                </div>`;
              }).join('')}
        </div>

        <div class="section-head">
          <div class="section-title">Riwayat Tryout</div>
          <span style="font-size:.78rem;color:var(--text-muted)">${totalTO} rekaman</span>
        </div>

        ${totalTO === 0
          ? `<div class="dark-panel" style="text-align:center;color:var(--text-muted);font-size:.86rem">Belum ada riwayat Tryout. Mulai Tryout pertamamu sekarang!</div>`
          : `<div class="routine-list" style="grid-template-columns:1fr">
              ${prof.tryouts.slice().reverse().map(t => {
                const dt = new Date(t.date);
                const dateStr = dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
                return `<div class="routine-card" style="cursor:pointer" data-action="open-history-result" data-id="${t.id}">
                  <div class="routine-left">
                    <div class="routine-icon" style="background:${t.passedAll ? '#dcfce7' : '#ffedd5'}">${t.passedAll ? '🏆' : '📝'}</div>
                    <div>
                      <div class="routine-name">${esc(t.pkgName)} • Skor ${t.totalScore}/${t.maxTotal}</div>
                      <div class="routine-desc">${dateStr} • TWK ${t.scores.TWK} | TIU ${t.scores.TIU} | TKP ${t.scores.TKP}</div>
                    </div>
                  </div>
                  <span class="routine-badge" style="background:${t.passedAll ? '#16a34a' : '#ea580c'}">${t.passedAll ? 'Lulus PG' : 'Belum PG'}</span>
                </div>`;
              }).join('')}
            </div>`}
      </div>
    `;
  }

  // ==================== MODALS & FLOATING DOCK ====================
  function renderModals(state, prof) {
    if (!ui.modal) return '';

    if (ui.modal === 'pgInfo') {
      const syl = CPNS.SYLLABUS_2026;
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:6px">Nilai Ambang Batas SKD 2026</h3>
          <p style="font-size:.82rem;color:var(--text-muted);margin-bottom:14px">Mengacu pada ${esc(syl.regulation)} (Kebutuhan Umum).</p>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
            ${['TWK', 'TIU', 'TKP'].map(k => {
              const t = syl.thresholds[k];
              return `<div style="background:#161618;padding:12px 14px;border-radius:16px;display:flex;justify-content:space-between;align-items:center">
                <div><strong>${k}</strong> <span style="font-size:.8rem;color:var(--text-muted)">(${t.count} soal)</span></div>
                <div style="font-weight:700;color:#86efac">Min ${t.pass} <span style="color:var(--text-muted);font-weight:400">/ ${t.max}</span></div>
              </div>`;
            }).join('')}
          </div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:16px">Pembobotan: TWK & TIU benar +5, salah/kosong 0. TKP bernilai 1–5 per opsi, kosong 0. Durasi resmi 100 menit (total maks 550).</p>
          <button class="btn-white" style="width:100%;justify-content:center" data-action="close-modal">Mengerti</button>
        </div>
      </div>`;
    }

    if (ui.modal === 'confirmFinish') {
      const sess = ui.tryoutSession;
      const answered = Object.keys(sess.answers || {}).length;
      const total = sess.questionIds.length;
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:8px">Kumpulkan Ujian Sekarang?</h3>
          <p style="font-size:.88rem;color:var(--text-muted);margin-bottom:18px">
            Kamu sudah menjawab <strong style="color:#fff">${answered} dari ${total} soal</strong>.
            ${answered < total ? `Masih ada ${total - answered} soal yang belum dijawab.` : 'Semua soal sudah terjawab!'}
          </p>
          <div style="display:flex;gap:10px;justify-content:flex-end">
            <button class="btn-soft-dark" data-action="close-modal">Periksa Lagi</button>
            <button class="btn-accent" data-action="confirm-finish-tryout">Ya, Nilai Sekarang</button>
          </div>
        </div>
      </div>`;
    }

    if (ui.modal === 'achievements' && Avatar) {
      const rpg = Avatar.getRpgProgress(prof);
      const list = Avatar.evaluateAchievements(prof);
      const unlockedCnt = list.filter(a => a.unlocked).length;
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:560px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="font-family:var(--font-serif);font-size:1.35rem">🏆 Achievement & Share RPG</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>

          <div style="background:linear-gradient(135deg,rgba(124,58,237,.32),rgba(24,24,34,.9));border:1px solid rgba(216,180,254,.38);border-radius:22px;padding:14px;margin-bottom:12px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
              ${Avatar.renderAvatarSVG(getProfileAvatar(prof), { portrait: true, size: 58 })}
              <div style="flex:1;min-width:0">
                <div style="font-weight:800;font-size:1rem">${esc(prof.name)} • <span style="color:#fde047">Lv.${rpg.level} ${esc(rpg.title)}</span></div>
                <div style="font-size:.76rem;color:#d4d4d8;margin-bottom:5px">XP: ${rpg.xp} (${rpg.inLevel}/${rpg.need}) • Pencapaian: <strong>${unlockedCnt}/${list.length}</strong></div>
                <div class="prog-track" style="height:7px"><div class="prog-fill" style="width:${rpg.pct}%;background:linear-gradient(90deg,#a78bfa,#facc15)"></div></div>
              </div>
            </div>
            <div style="display:flex;gap:7px;flex-wrap:wrap">
              <button class="btn-accent" style="flex:1;justify-content:center;font-size:.78rem" data-action="share-ach-png">🖼️ Simpan Kartu PNG</button>
              <button class="btn-white" style="flex:1;justify-content:center;font-size:.78rem" data-action="share-ach-wa">📤 Share ke WA</button>
              <button class="btn-soft-dark" style="padding:8px 12px;font-size:.78rem" data-action="share-ach-copy">📋 Salin</button>
            </div>
            <button class="btn-soft-dark" style="width:100%;justify-content:center;margin-top:8px;font-size:.78rem;color:#e9d5ff;border:1px solid rgba(182,146,246,.35)" data-action="open-avatar">🎨 Pakai Hadiah Kostum, Aura & Tema Web di Studio Karakter</button>
          </div>

          <div class="ach-grid">
            ${list.map(a => `
              <div class="ach-card ${a.unlocked ? 'unlocked' : ''}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                    <span style="font-size:1.45rem">${a.emoji}</span>
                    <span style="font-size:.68rem;font-weight:800;color:${a.unlocked ? '#4ade80' : '#a1a1aa'}">${a.unlocked ? '✅ TERBUKA' : esc(a.progress)}</span>
                  </div>
                  <div style="font-weight:800;font-size:.86rem;margin-bottom:2px">${esc(a.title)}</div>
                  <div style="font-size:.73rem;color:var(--text-muted);line-height:1.4">${esc(a.desc)}</div>
                  ${a.reward ? `<div style="margin-top:6px;padding:4px 8px;border-radius:10px;font-size:.69rem;font-weight:700;background:${a.unlocked ? 'rgba(250,204,21,.16)' : 'rgba(168,85,247,.12)'};color:${a.unlocked ? '#fde047' : '#d8b4fe'};border:1px solid ${a.unlocked ? 'rgba(250,204,21,.3)' : 'rgba(168,85,247,.2)'}">🎁 Hadiah: ${esc(a.reward)}</div>` : ''}
                </div>
                ${a.unlocked ? `
                  <div style="display:flex;gap:6px;margin-top:4px">
                    <button class="btn-soft-dark" style="flex:1;justify-content:center;padding:5px 8px;font-size:.71rem;color:#fde047" data-action="share-ach-png" data-ach="${a.id}">🖼️ PNG</button>
                    <button class="btn-soft-dark" style="flex:1;justify-content:center;padding:5px 8px;font-size:.71rem;color:#86efac" data-action="share-ach-wa" data-ach="${a.id}">📤 WA</button>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>`;
    }

    if (ui.modal === 'avatar' && Avatar) {
      const av = Avatar.normalizeAvatar(ui.avatarDraft || getProfileAvatar(prof));
      const genderHairs = Avatar.HAIR_STYLES.filter(h => h.gender === av.gender);
      const genderOutfits = Avatar.OUTFITS.filter(o => o.gender === av.gender);
      const freeOrAchOutfits = genderOutfits.filter(o => !o.price);
      const paidOutfits = genderOutfits.filter(o => o.price > 0);
      const myCoins = getProfileCoins(prof);
      const activeTheme = prof.webTheme || 'obsidian';
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:540px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px">
            <h3 style="font-family:var(--font-serif);font-size:1.3rem">🎨 Studio Karakter HD & Toko Kostum</h3>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="hud-pill" style="color:#fde047;font-size:.76rem">🪙 ${myCoins}</span>
              <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
            </div>
          </div>

          <div class="avatar-studio-stage">
            <div class="studio-char-pet-row">
              ${Avatar.renderAvatarSVG(av, { size: 152, pose: 'idle' })}
              ${Extras && Extras.getActivePet(prof).id !== 'none' ? `<div style="margin-left:-14px;margin-bottom:10px">${Extras.renderPet3DSVG(Extras.getActivePet(prof).id, 62)}</div>` : ''}
            </div>
            <div class="studio-pedestal-3d"></div>
            <div style="display:flex;gap:8px;margin-top:14px;z-index:3">
              <button class="btn-soft-dark" style="padding:7px 14px;font-size:.78rem" data-action="av-random">🎲 Acak Gaya</button>
              <button class="btn-accent" style="padding:7px 18px;font-size:.8rem" data-action="av-save">💾 Simpan Karakter</button>
            </div>
          </div>

          ${renderRewardTargetStrip(prof)}

          <div style="font-size:.77rem;color:var(--text-muted);margin-bottom:6px">Karakter HD & Effect animasimu tampil di <strong>Profil</strong>, <strong>⚔️ Boss Battle 3D</strong>, dan <strong>🎣 Mancing SKD 3D</strong>! Naik ke <strong>Lv.2 RPG</strong> untuk buka Achievement <strong>💖 mocacimocil</strong> & Effect Love!</div>

          <div class="studio-section-lbl">1. Karakter (Cowok / Cewek — Wajah, Rambut & Kostum Terpisah!)</div>
          <div class="studio-chips">
            <button class="pkg-pill ${av.gender === 'male' ? 'active' : ''}" data-action="av-set" data-k="gender" data-v="male">👦 Cowok</button>
            <button class="pkg-pill ${av.gender === 'female' ? 'active' : ''}" data-action="av-set" data-k="gender" data-v="female">👧 Cewek</button>
          </div>

          <!-- Katalog 3 Bundle Mythic 1-Set Lengkap (Cesil, Garuda Emas & Mutiara Senja!) -->
          <div class="studio-section-lbl">✨ Koleksi 1 Set Bundle Mythic (1× Beli = Wajah + Rambut + Kostum + Aksesori + Aura!)</div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:8px">
            ${(Avatar.BUNDLE_SETS || []).map(b => {
              const owned = Avatar.isSetOwned ? Avatar.isSetOwned(b.id, prof) : false;
              return `<div class="cesil-set-banner" style="margin-top:0;background:${b.grad}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1">
                  <div style="font-size:1.7rem;flex-shrink:0">${b.emoji}</div>
                  <div style="min-width:0">
                    <div style="font-size:.68rem;font-weight:900;color:#fde68a;letter-spacing:.03em">${b.badge} • ${owned ? '✅ SUDAH DIMILIKI' : '🪙 ' + b.price.toLocaleString('id-ID') + ' KOIN'}</div>
                    <div style="font-weight:900;font-size:.9rem;color:#ffffff">${esc(b.name)}</div>
                    <div style="font-size:.71rem;color:#f4f4f5;opacity:.92;line-height:1.35">${esc(b.desc)}</div>
                  </div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;flex-shrink:0">
                  ${owned
                    ? `<button class="btn-accent" style="padding:7px 12px;font-size:.74rem;background:linear-gradient(135deg,#f472b6,#facc15);color:#141418" data-action="equip-bundle-set" data-set="${b.id}">${b.emoji} Pakai 1 Set</button>`
                    : `<button class="btn-soft-dark" style="padding:7px 10px;font-size:.73rem" data-action="preview-bundle-set" data-set="${b.id}">👀 Preview</button>
                       <button class="btn-accent" style="padding:7px 11px;font-size:.73rem;background:linear-gradient(135deg,#f472b6,#facc15);color:#141418" data-action="equip-bundle-set" data-set="${b.id}">🛍️ 🪙 ${b.price.toLocaleString('id-ID')}</button>`}
                </div>
              </div>`;
            }).join('')}
          </div>

          <div class="studio-section-lbl">2. Bentuk Tubuh</div>
          <div class="studio-chips">
            ${Avatar.BODIES.map(b => `<button class="pkg-pill ${av.body === b.id ? 'active' : ''}" data-action="av-set" data-k="body" data-v="${b.id}">${b.name}</button>`).join('')}
          </div>

          <div class="studio-section-lbl">3. Warna Kulit</div>
          <div class="studio-chips">
            ${Avatar.SKINS.map(s => `<button class="studio-swatch ${av.skin === s.id ? 'active' : ''}" style="background:radial-gradient(circle at 35% 30%, ${s.hi}, ${s.mid}, ${s.lo})" title="${s.name}" data-action="av-set" data-k="skin" data-v="${s.id}"></button>`).join('')}
          </div>

          <div class="studio-section-lbl">4. ${av.gender === 'female' ? 'Gaya Rambut & Hijab 👧 Cewek' : 'Gaya Rambut 👦 Cowok'}</div>
          <div class="studio-chips">
            ${genderHairs.map(h => {
              const unlocked = Avatar.isCosmeticUnlocked(h, prof);
              return `<button class="pkg-pill ${av.hair === h.id ? 'active' : ''} ${unlocked ? '' : 'cosmetic-btn-paid'}" data-action="av-set" data-k="hair" data-v="${h.id}">${unlocked ? h.name : '🔒 ' + h.name + ' <span style="font-size:.66rem;font-weight:900">• 🪙 ' + (h.price || 5000).toLocaleString('id-ID') + '</span>'}</button>`;
            }).join('')}
          </div>

          <div class="studio-section-lbl">5. Warna Rambut</div>
          <div class="studio-chips">
            ${Avatar.HAIR_COLORS.map(hc => `<button class="studio-swatch ${av.hairColor === hc.id ? 'active' : ''}" style="background:radial-gradient(circle at 35% 30%, ${hc.hi}, ${hc.mid}, ${hc.lo})" title="${hc.name}" data-action="av-set" data-k="hairColor" data-v="${hc.id}"></button>`).join('')}
          </div>

          <div class="studio-section-lbl">6A. Kostum ${av.gender === 'female' ? '👧 Cewek' : '👦 Cowok'} (Gratis & Hadiah Poin/Achievement)</div>
          <div class="studio-chips">
            ${freeOrAchOutfits.map(o => {
              const unlocked = Avatar.isCosmeticUnlocked(o, prof);
              return `<button class="pkg-pill ${av.outfit === o.id ? 'active' : ''} ${unlocked ? '' : 'cosmetic-btn-locked'}" title="${unlocked ? o.name : 'Terkunci: ' + o.unlockLabel}" data-action="av-set" data-k="outfit" data-v="${o.id}">${unlocked ? o.name : '🔒 ' + o.name + ' <span style="font-size:.66rem;opacity:.85">(' + esc(o.unlockLabel) + ')</span>'}</button>`;
            }).join('')}
          </div>

          <div class="studio-section-lbl">6B. 🛍️ Toko Kostum Premium ${av.gender === 'female' ? '👧 Cewek' : '👦 Cowok'} (Beli Pakai 🪙 Koin SKD)</div>
          <div class="studio-chips">
            ${paidOutfits.map(o => {
              const owned = Avatar.isCosmeticUnlocked(o, prof);
              return `<button class="pkg-pill ${av.outfit === o.id ? 'active' : ''} ${owned ? '' : 'cosmetic-btn-paid'}" title="${owned ? o.name + ' (Sudah dimiliki)' : 'Klik untuk beli seharga ' + o.price + ' Koin SKD'}" data-action="av-set" data-k="outfit" data-v="${o.id}">${owned ? '✅ ' + o.name : o.name + ' <span style="font-size:.68rem;font-weight:900">• 🪙 ' + o.price + '</span>'}</button>`;
            }).join('')}
          </div>

          <div class="studio-section-lbl">7. Warna Aksen Baju ${av.gender === 'female' ? '/ Hijab' : ''}</div>
          <div class="studio-chips">
            ${Avatar.OUTFIT_COLORS.map(oc => `<button class="studio-swatch ${av.outfitColor === oc.id ? 'active' : ''}" style="background:radial-gradient(circle at 35% 30%, ${oc.hi}, ${oc.mid}, ${oc.lo})" title="${oc.name}" data-action="av-set" data-k="outfitColor" data-v="${oc.id}"></button>`).join('')}
          </div>

          <div class="studio-section-lbl">8. Aksesori</div>
          <div class="studio-chips">
            ${Avatar.ACCESSORIES.filter(a => !a.gender || a.gender === av.gender).map(a => {
              const unlocked = Avatar.isCosmeticUnlocked(a, prof);
              return `<button class="pkg-pill ${av.acc === a.id ? 'active' : ''} ${unlocked ? '' : 'cosmetic-btn-paid'}" data-action="av-set" data-k="acc" data-v="${a.id}">${unlocked ? a.name : '🔒 ' + a.name + ' <span style="font-size:.66rem;font-weight:900">• 🪙 ' + (a.price || 5000).toLocaleString('id-ID') + '</span>'}</button>`;
            }).join('')}
          </div>

          <div class="studio-section-lbl">9. ✨ Effect & Aura Karakter Beranimasi (Termasuk 💖 mocacimocil & 🪶 Cesil!)</div>
          <div class="studio-chips">
            ${Avatar.AURAS.map(ar => {
              const unlocked = Avatar.isCosmeticUnlocked(ar, prof);
              const isPaidSet = !unlocked && ar.price > 0;
              return `<button class="pkg-pill ${av.aura === ar.id ? 'active' : ''} ${unlocked ? '' : isPaidSet ? 'cosmetic-btn-paid' : 'cosmetic-btn-locked'}" title="${unlocked ? ar.name : 'Terkunci: ' + ar.unlockLabel}" data-action="av-set" data-k="aura" data-v="${ar.id}">${unlocked ? ar.emoji + ' ' + ar.name : (isPaidSet ? '🛍️ ' : '🔒 ') + ar.emoji + ' ' + ar.name + ' <span style="font-size:.66rem;opacity:.88">(' + esc(ar.unlockLabel) + ')</span>'}</button>`;
            }).join('')}
          </div>

          <div class="studio-section-lbl">10. 🌌 Tema Background Web Animasi (Langsung Aktif!)</div>
          <div class="theme-picker-grid" style="margin-bottom:14px">
            ${Avatar.WEB_THEMES.map(t => {
              const unlocked = Avatar.isCosmeticUnlocked(t, prof);
              const isAct = activeTheme === t.id;
              return `<button class="theme-card-btn ${isAct ? 'active' : ''} ${unlocked ? '' : 'cosmetic-btn-locked'}" data-action="set-web-theme" data-id="${t.id}">
                <div class="theme-card-swatch" style="background:${t.preview}"></div>
                <div class="theme-card-name">${unlocked ? t.emoji : '🔒'} ${esc(t.name)}</div>
                <div class="theme-card-sub">${isAct ? '✅ Sedang Dipakai' : unlocked ? 'Ketuk untuk pakai' : esc(t.unlockLabel)}</div>
              </button>`;
            }).join('')}
          </div>

          ${Extras ? (() => {
            const curPet = Extras.getActivePet(prof);
            return `
              <div class="studio-section-lbl">11. 🐣 Pet Pendamping 3D (Ikut di Profil, Mancing & Boss Battle!)</div>
              <div class="theme-picker-grid" style="margin-bottom:16px">
                ${Extras.PETS.map(pt => {
                  const unlocked = Extras.isPetUnlocked(pt, prof);
                  const isAct = curPet.id === pt.id;
                  const canBuy = !unlocked && pt.price > 0;
                  return `<button class="theme-card-btn ${isAct ? 'active' : ''} ${unlocked ? '' : canBuy ? 'cosmetic-btn-paid' : 'cosmetic-btn-locked'}" data-action="pick-pet" data-id="${pt.id}">
                    <div style="display:flex;justify-content:center;align-items:center;height:46px">${pt.id === 'none' ? '<span style="font-size:1.4rem">⚪</span>' : Extras.renderPet3DSVG(pt.id, 46)}</div>
                    <div class="theme-card-name">${unlocked ? pt.emoji : canBuy ? '🛍️' : '🔒'} ${esc(pt.name)}</div>
                    <div class="theme-card-sub">${isAct ? '✅ Mendampingimu' : unlocked ? esc(pt.bonusText) : esc(pt.unlockLabel)}</div>
                  </button>`;
                }).join('')}
              </div>
            `;
          })() : ''}

          <button class="btn-accent" style="width:100%;justify-content:center" data-action="av-save">✅ Simpan & Pakai Karakter HD</button>
        </div>
      </div>`;
    }

    if (ui.modal === 'profile') {
      const colors = ['#b692f6', '#fb923c', '#f472b6', '#38bdf8', '#4ade80'];
      const myAv = getProfileAvatar(prof);
      const myCoins = getProfileCoins(prof);
      const myRod = getProfileRod(prof);
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h3 style="font-family:var(--font-serif);font-size:1.35rem">Profil & Karakter 3D</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>

          ${Avatar ? `
          <div style="display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,rgba(124,58,237,.28),rgba(22,22,28,.85));border:1px solid rgba(182,146,246,.38);border-radius:22px;padding:12px 14px;margin-bottom:14px">
            <div style="flex-shrink:0">${Avatar.renderAvatarSVG(myAv, { size: 78, pose: 'idle' })}</div>
            <div style="flex:1;min-width:0">
              <div style="font-weight:800;font-size:.98rem;margin-bottom:3px">${esc(prof.name)}</div>
              <div style="font-size:.76rem;color:#fde047;font-weight:700;margin-bottom:6px">🪙 ${myCoins} Koin SKD • ${myRod.emoji} ${esc(myRod.name)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button class="btn-accent" style="padding:7px 12px;font-size:.76rem" data-action="open-avatar">🎨 Karakter 3D</button>
                <button class="btn-soft-dark" style="padding:7px 12px;font-size:.76rem;color:#fde047" data-action="open-achievements">🏆 Achievement</button>
              </div>
            </div>
          </div>` : ''}

          <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:12px">Beberapa orang bisa belajar di perangkat ini dengan progres & karakter 3D masing-masing secara offline.</p>

          <div style="margin-bottom:16px">
            ${state.profiles.map(p => `
              <div class="profile-item ${p.id === prof.id ? 'active' : ''}">
                <div style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1" data-action="switch-profile" data-id="${p.id}">
                  ${Avatar ? `<span class="avatar-mini-badge">${Avatar.renderAvatarSVG(getProfileAvatar(p), { portrait: true, size: 34 })}</span>` : `<span class="avatar-dot" style="background:${esc(p.color)}">${esc(initials(p.name))}</span>`}
                  <div>
                    <div style="font-weight:700;font-size:.9rem">${esc(p.name)} ${p.id === prof.id ? '<span style="font-size:.72rem;color:#c4b5fd">(Aktif)</span>' : ''}</div>
                    <div style="font-size:.75rem;color:var(--text-muted)">${esc(p.target)} • ${p.tryouts.length} Tryout • 🪙 ${getProfileCoins(p)}</div>
                  </div>
                </div>
                ${state.profiles.length > 1 ? `<button class="btn-soft-dark" style="padding:5px 9px;font-size:.75rem;color:#fca5a5" data-action="delete-profile" data-id="${p.id}">Hapus</button>` : ''}
              </div>
            `).join('')}
          </div>

          <div style="border-top:1px solid var(--border-subtle);padding-top:14px;margin-bottom:16px">
            <div style="font-weight:700;font-size:.86rem;margin-bottom:8px">➕ Tambah Profil Pengguna Baru</div>
            <input id="new-prof-name" class="input-field" placeholder="Nama pengguna (mis. Budi / Sinta)" />
            <input id="new-prof-target" class="input-field" placeholder="Target formasi (mis. Kemenkeu / Pemda)" />
            <div style="display:flex;gap:8px;margin:10px 0 12px">
              ${colors.map((c, i) => `<button class="avatar-dot color-pick" data-color="${c}" style="background:${c};outline:${i === 0 ? '2px solid #fff' : 'none'};outline-offset:2px"></button>`).join('')}
            </div>
            <button class="btn-white" style="width:100%;justify-content:center" data-action="create-profile">Buat & Pakai Profil</button>
          </div>

          <div style="border-top:1px solid var(--border-subtle);padding-top:14px">
            <div style="font-weight:700;font-size:.86rem;margin-bottom:8px">💾 Backup & Pindah Perangkat Offline</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
              <button class="btn-soft-dark" style="flex:1;justify-content:center" data-action="export-json">Ekspor JSON</button>
              <label class="btn-soft-dark" style="flex:1;justify-content:center;cursor:pointer">
                Impor JSON
                <input type="file" id="import-json-input" accept=".json" style="display:none" />
              </label>
            </div>
            <button class="btn-soft-dark" style="width:100%;justify-content:center;color:#f9a8d4" data-action="open-about">✨ Tentang Pembuat (Heru Abilerdo)</button>
          </div>
        </div>
      </div>`;
    }

    if (ui.modal === 'cloud') {
      const cfg = Cloud.getConfig();
      const myGroup = prof.groupCode || 'UMUM';
      const myCode = Cloud.encodeScoreCode(prof);
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="font-family:var(--font-serif);font-size:1.3rem">🌍 Skor Teman & Cloud Sync</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:14px">
            Bisa dipakai <strong>Offline</strong> (tukar kode skor lewat WA) maupun <strong>Online Real-Time</strong> (otomatis lihat skor teman via Supabase gratis!).
          </p>

          <div style="background:#161618;border-radius:18px;padding:13px;margin-bottom:12px">
            <div style="font-weight:700;font-size:.84rem;margin-bottom:6px">👥 Kode Grup Temanmu</div>
            <div style="display:flex;gap:8px">
              <input id="group-code-input" class="input-field" style="margin-top:0;text-transform:uppercase" value="${esc(myGroup)}" placeholder="Mis. HERU26 atau UMUM" />
              <button class="btn-white" data-action="save-group-code">Simpan</button>
            </div>
            <div style="font-size:.73rem;color:var(--text-muted);margin-top:5px">Pakai kode grup yang sama dengan temanmu agar bisa adu skor khusus grup!</div>
          </div>

          <div style="background:#161618;border-radius:18px;padding:13px;margin-bottom:12px">
            <div style="font-weight:700;font-size:.84rem;margin-bottom:6px">📤 Bagikan & Tambah Skor Teman (Jalan Meski Offline!)</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
              <button class="btn-accent" style="flex:1;justify-content:center;font-size:.8rem" data-action="share-score-wa">📤 Kirim ke WA</button>
              <button class="btn-soft-dark" style="flex:1;justify-content:center;font-size:.8rem" data-action="copy-score-code">📋 Salin Kode Skor</button>
            </div>
            <textarea id="friend-code-input" class="input-field" rows="2" placeholder="Tempel kode CPNS26-... dari teman di sini untuk melihat skornya"></textarea>
            <button class="btn-white" style="width:100%;justify-content:center;margin-top:8px;font-size:.82rem" data-action="import-friend-code">📥 Tambah Skor Teman ke Papan</button>
          </div>

          <div style="background:#161618;border-radius:18px;padding:13px">
            <div style="font-weight:700;font-size:.84rem;margin-bottom:4px">☁️ Auto-Sync Online Real-Time (Supabase Gratis)</div>
            <div style="font-size:.74rem;color:var(--text-muted);margin-bottom:8px">
              Status: <strong style="color:${Cloud.isConfigured() ? '#4ade80' : '#fdba74'}">${Cloud.isConfigured() ? 'Terhubung ✅' : 'Belum dihubungkan'}</strong>
            </div>
            ${cfg.fromCode
              ? `<button class="btn-accent" style="width:100%;justify-content:center" data-action="sync-cloud">🔄 Sinkronkan Skor Sekarang</button>`
              : `<input id="sb-url-input" class="input-field" value="${esc(cfg.url)}" placeholder="Supabase Project URL (https://xxx.supabase.co)" />
                 <input id="sb-key-input" class="input-field" value="${esc(cfg.anonKey)}" placeholder="Supabase Anon Public Key" />
                 <button class="btn-white" style="width:100%;justify-content:center;margin-top:8px;font-size:.82rem" data-action="save-cloud-cfg">Simpan & Sinkronkan Online</button>`}
          </div>
        </div>
      </div>`;
    }

    if (ui.modal === 'music' && YT) {
      const bgmOn = FX.isBgmOn && FX.isBgmOn();
      const ytActive = YT.getActive();
      const saved = YT.getSavedTracks();
      const localList = YT.getLocalTracks ? YT.getLocalTracks() : [];
      const isOnlineNow = YT.isOnline();
      const canEmbed = YT.canTryEmbed();
      const mTab = ui.musicTab || 'radio';
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:560px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="font-family:var(--font-serif);font-size:1.32rem">🎧 Studio Musik Dalam Web</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>

          <!-- Backsound Offline Bawaan -->
          <div style="background:#16161b;border:1px solid rgba(255,255,255,.09);border-radius:16px;padding:10px 13px;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div>
              <div style="font-weight:800;font-size:.84rem">🎹 Backsound Offline Bawaan</div>
              <div style="font-size:.71rem;color:var(--text-muted)">Musik adaptif (Lo-Fi / Mancing / Boss) — 100% tanpa kuota!</div>
            </div>
            <button class="${bgmOn ? 'btn-accent' : 'btn-soft-dark'}" style="padding:6px 12px;font-size:.75rem" data-action="toggle-bgm">${bgmOn ? '🎵 Aktif' : '🔕 Mati'}</button>
          </div>

          ${ytActive ? `
            <div style="background:linear-gradient(135deg,rgba(124,58,237,.28),rgba(225,29,72,.22));border:1px solid rgba(244,114,182,.5);border-radius:16px;padding:10px 13px;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <div style="min-width:0;flex:1">
                <div style="font-size:.67rem;color:#fde047;font-weight:800">🔊 SEDANG BERPUTAR DI DALAM WEB</div>
                <div style="font-weight:800;font-size:.85rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(ytActive.title)}</div>
              </div>
              <div style="display:flex;gap:6px">
                ${ytActive.kind !== 'youtube' ? `<button class="btn-white" style="padding:5px 10px;font-size:.74rem" data-action="music-toggle-pause">${ytActive.paused ? '▶ Lanjut' : '⏸️ Jeda'}</button>` : ''}
                ${ytActive.watchUrl ? `<a class="btn-white" style="padding:5px 10px;font-size:.73rem;text-decoration:none" href="${esc(ytActive.watchUrl)}" target="_blank" rel="noopener noreferrer">↗️ YT</a>` : ''}
                <button class="btn-soft-dark" style="padding:5px 10px;font-size:.73rem;color:#fca5a5" data-action="yt-stop">⏹️ Stop</button>
              </div>
            </div>
          ` : ''}

          <!-- 3 Mode Pemutar Dalam Web -->
          <div class="tab-pills" style="margin-bottom:12px">
            <button class="tab-pill ${mTab === 'radio' ? 'active' : ''}" data-action="music-tab" data-val="radio">📻 Radio Lo-Fi</button>
            <button class="tab-pill ${mTab === 'local' ? 'active' : ''}" data-action="music-tab" data-val="local">📂 MP3 HP/Laptop</button>
            <button class="tab-pill ${mTab === 'youtube' ? 'active' : ''}" data-action="music-tab" data-val="youtube">🎬 YouTube</button>
          </div>

          ${mTab === 'radio' ? `
            <div style="background:${isOnlineNow ? 'rgba(34,197,94,.14)' : 'rgba(251,146,60,.16)'};border:1px solid ${isOnlineNow ? 'rgba(74,222,128,.4)' : 'rgba(251,146,60,.48)'};border-radius:14px;padding:8px 12px;margin-bottom:10px;font-size:.75rem;color:${isOnlineNow ? '#bbf7d0' : '#fed7aa'}">
              ${isOnlineNow
                ? '📻 <strong>Langsung putar di dalam web tanpa buka YouTube!</strong> Tetap nyala sambil Tryout, Mancing, & Boss Battle (bebas iklan).'
                : '📴 <strong>Kuota sedang mati.</strong> Nyalakan internet untuk Radio Live, atau pindah ke tab <strong>📂 MP3 HP/Laptop</strong> (100% offline!).'}
            </div>
            <div class="yt-preset-grid" style="opacity:${isOnlineNow ? '1' : '.65'}">
              ${YT.RADIO_STATIONS.map(st => {
                const isNow = ytActive && ytActive.kind === 'radio' && ytActive.id === st.id;
                return `<div class="yt-preset-card ${isNow ? 'playing' : ''}">
                  <div>
                    <div style="font-weight:800;font-size:.84rem;margin-bottom:2px">${st.emoji} ${esc(st.title)}</div>
                    <div style="font-size:.71rem;color:var(--text-muted)">${esc(st.mood)}</div>
                  </div>
                  <button class="${isNow ? 'btn-white' : 'btn-accent'}" style="width:100%;justify-content:center;padding:6px 10px;font-size:.75rem" data-action="radio-play" data-id="${st.id}">
                    ${isNow ? '🔊 Sedang Diputar' : '▶ Putar di Dalam Web'}
                  </button>
                </div>`;
              }).join('')}
            </div>
          ` : ''}

          ${mTab === 'local' ? `
            <div style="background:rgba(124,58,237,.16);border:1px solid rgba(182,146,246,.38);border-radius:16px;padding:13px 14px;margin-bottom:12px;text-align:center">
              <div style="font-weight:800;font-size:.9rem;margin-bottom:4px">📂 Putar Lagu MP3 / Audio dari HP atau Laptopmu</div>
              <div style="font-size:.74rem;color:#d4d4d8;margin-bottom:10px"><strong>100% OFFLINE tanpa kuota & tanpa YouTube!</strong> Pilih 1 atau banyak lagu sekaligus untuk jadi playlist otomatis sambil belajar.</div>
              <label class="btn-accent" style="display:inline-flex;cursor:pointer;padding:9px 18px;font-size:.84rem">
                ➕ Pilih Lagu dari Perangkat (MP3/M4A/WAV)
                <input type="file" id="local-mp3-input" accept="audio/*,.mp3,.m4a,.wav,.ogg" multiple style="display:none" />
              </label>
            </div>
            ${localList.length > 0 ? `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <div class="studio-section-lbl" style="margin:0">🎶 Playlist Lagu Perangkatmu (${localList.length})</div>
                <button class="btn-soft-dark" style="padding:4px 9px;font-size:.7rem;color:#fca5a5" data-action="local-clear">Hapus Semua</button>
              </div>
              <div>
                ${localList.map((tr, i) => {
                  const isNow = ytActive && ytActive.kind === 'local' && ytActive.id === tr.id;
                  return `<div class="yt-saved-row" style="${isNow ? 'border-color:#4ade80' : ''}">
                    <div style="min-width:0;flex:1;font-weight:700;font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${isNow ? '🔊' : '🎵'} ${esc(tr.title)}</div>
                    <button class="${isNow ? 'btn-white' : 'btn-accent'}" style="padding:5px 10px;font-size:.72rem;flex-shrink:0" data-action="local-play-idx" data-idx="${i}">${isNow ? 'Diputar' : '▶ Putar'}</button>
                  </div>`;
                }).join('')}
              </div>
            ` : `<div style="text-align:center;font-size:.78rem;color:var(--text-muted);padding:12px">Belum ada file lagu dipilih. Ketuk tombol di atas untuk memilih lagu dari memori HP/laptopmu!</div>`}
          ` : ''}

          ${mTab === 'youtube' ? `
            <div style="background:${canEmbed ? 'rgba(34,197,94,.14)' : 'rgba(251,146,60,.16)'};border:1px solid ${canEmbed ? 'rgba(74,222,128,.4)' : 'rgba(251,146,60,.48)'};border-radius:14px;padding:8px 12px;margin-bottom:10px;font-size:.74rem;color:${canEmbed ? '#bbf7d0' : '#fed7aa'};line-height:1.45">
              ${!isOnlineNow
                ? '📴 <strong>Kuota mati.</strong> Nyalakan internet untuk YouTube, atau pakai tab <strong>📂 MP3 HP/Laptop</strong>.'
                : canEmbed
                  ? '🌐 <strong>Mode Web Online Aktif!</strong> Ketuk <strong>▶ Putar di Web</strong> agar YouTube langsung berputar di Mini-Player pojok bawah tanpa keluar aplikasi!'
                  : 'ℹ️ Kamu membuka dari file offline lokal (YouTube memblokir embed di file lokal). Untuk putar langsung di dalam web tanpa buka YouTube, pakai tab <strong>📻 Radio Lo-Fi</strong> atau <strong>📂 MP3</strong>, atau buka web GitHub!'}
            </div>

            <div style="background:#16161b;border:1px solid rgba(244,63,94,.3);border-radius:16px;padding:12px 13px;margin-bottom:10px;opacity:${isOnlineNow ? '1' : '.65'}">
              <div style="font-weight:800;font-size:.85rem;margin-bottom:6px">🔗 Tempel Link YouTube Favoritmu</div>
              <input id="yt-url-input" class="input-field" style="margin-top:0" placeholder="Tempel link YouTube (contoh: https://youtu.be/...)" />
              <input id="yt-title-input" class="input-field" placeholder="Nama lagu (opsional)" />
              <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px">
                ${canEmbed ? `<button class="btn-accent" style="flex:1;justify-content:center;font-size:.77rem" data-action="yt-embed-custom">▶ Putar di Web</button>` : ''}
                <button class="${canEmbed ? 'btn-soft-dark' : 'btn-accent'}" style="flex:1;justify-content:center;font-size:.77rem" data-action="yt-open-custom">↗️ Buka YouTube</button>
                <button class="btn-white" style="padding:7px 11px;font-size:.77rem" data-action="yt-save-custom">💾</button>
              </div>
            </div>

            <div class="yt-preset-grid" style="margin-bottom:10px;opacity:${isOnlineNow ? '1' : '.65'}">
              ${YT.PRESETS.map(p => {
                const isNow = ytActive && ytActive.kind === 'youtube' && ytActive.videoId === p.videoId;
                return `<div class="yt-preset-card ${isNow ? 'playing' : ''}">
                  <div>
                    <div style="font-weight:800;font-size:.82rem;margin-bottom:2px">${p.emoji} ${esc(p.title)}</div>
                    <div style="font-size:.7rem;color:var(--text-muted)">${esc(p.mood)}</div>
                  </div>
                  <div style="display:flex;gap:6px">
                    ${canEmbed ? `<button class="btn-accent" style="flex:1;justify-content:center;padding:6px 8px;font-size:.72rem" data-action="yt-embed-preset" data-id="${p.id}">▶ Putar di Web</button>` : ''}
                    <button class="${canEmbed ? 'btn-soft-dark' : 'btn-accent'}" style="${canEmbed ? 'padding:6px 9px' : 'flex:1;justify-content:center;padding:6px 8px'};font-size:.72rem" data-action="yt-open-preset" data-id="${p.id}">↗️ YT</button>
                  </div>
                </div>`;
              }).join('')}
            </div>

            <div style="display:flex;gap:7px;margin-bottom:8px">
              <input id="yt-search-input" class="input-field" style="margin-top:0" placeholder="Cari lagu di YouTube..." />
              <button class="btn-white" style="flex-shrink:0;font-size:.76rem" data-action="yt-search-go">🔍 Cari ↗️</button>
            </div>

            ${saved.length > 0 ? `
              <div class="studio-section-lbl">💾 Link YouTube Tersimpan (${saved.length})</div>
              <div>
                ${saved.map(tr => `
                  <div class="yt-saved-row">
                    <div style="min-width:0;flex:1;font-weight:700;font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${tr.emoji || '🎵'} ${esc(tr.title)}</div>
                    <div style="display:flex;gap:5px;flex-shrink:0">
                      <button class="btn-accent" style="padding:5px 9px;font-size:.72rem" data-action="yt-play-saved" data-id="${tr.id}">${canEmbed ? '▶ Web' : '↗️ YT'}</button>
                      <button class="btn-soft-dark" style="padding:5px 8px;font-size:.72rem;color:#fca5a5" data-action="yt-del-saved" data-id="${tr.id}">🗑️</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          ` : ''}
        </div>
      </div>`;
    }

    if (ui.modal === 'daily' && Extras) {
      Extras.ensureDailyState(prof);
      const canCheckin = Extras.canCheckinToday(prof);
      const streak = prof.dailyCheckin.streak || 0;
      const nextDay = canCheckin ? (streak % 7) + 1 : streak;
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:540px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="font-family:var(--font-serif);font-size:1.35rem">🎁 Absen 7 Hari & Misi Harian</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>

          <div style="background:#16161b;border:1px solid rgba(250,204,21,.34);border-radius:18px;padding:13px 14px;margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div>
                <div style="font-weight:800;font-size:.9rem">📅 Absen Login 7 Hari</div>
                <div style="font-size:.73rem;color:var(--text-muted)">Login rutin untuk panen Koin, XP & Umpan Mythic Hari ke-7!</div>
              </div>
              <span class="hud-pill" style="color:#fde047">Hari ke-${streak}/7</span>
            </div>
            <div class="checkin-7-grid">
              ${Extras.CHECKIN_REWARDS.map(r => {
                const done = !canCheckin ? r.day <= streak : r.day <= (streak % 7);
                const isToday = canCheckin && r.day === nextDay;
                return `<div class="checkin-day-pill ${done ? 'done' : isToday ? 'today' : ''}">
                  <div style="font-weight:900">H${r.day}</div>
                  <div style="font-size:.82rem;margin:2px 0">${done ? '✅' : r.bait ? '🌹' : '🪙'}</div>
                  <div style="font-weight:800;color:#fde047">+${r.coins}</div>
                </div>`;
              }).join('')}
            </div>
            <button class="${canCheckin ? 'btn-accent' : 'btn-soft-dark'}" style="width:100%;justify-content:center;font-size:.84rem" ${canCheckin ? '' : 'disabled'} data-action="claim-checkin">
              ${canCheckin ? `🎁 Klaim Hadiah Absen Hari ke-${nextDay} (${Extras.CHECKIN_REWARDS[nextDay - 1].label})` : '✅ Absen Hari Ini Sudah Diklaim! Kembali Besok ya!'}
            </button>
          </div>

          <div class="studio-section-lbl">🔥 3 Misi Harian (Reset Otomatis Setiap Hari)</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${Extras.DAILY_QUESTS.map(q => {
              const cur = Math.min(q.target, (prof.dailyQuests.prog[q.id] || 0));
              const claimed = prof.dailyQuests.claimed.includes(q.id);
              const ready = !claimed && cur >= q.target;
              const pct = Math.round((cur / q.target) * 100);
              return `<div style="background:#16161b;border:1px solid ${ready ? '#fde047' : 'rgba(255,255,255,.1)'};border-radius:16px;padding:11px 13px">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px">
                  <div>
                    <div style="font-weight:800;font-size:.86rem">${q.emoji} ${esc(q.title)}</div>
                    <div style="font-size:.72rem;color:var(--text-muted)">${esc(q.desc)}</div>
                  </div>
                  ${claimed
                    ? `<span style="font-size:.74rem;font-weight:800;color:#4ade80;flex-shrink:0">✅ Selesai</span>`
                    : ready
                      ? `<button class="btn-accent" style="padding:6px 12px;font-size:.75rem;flex-shrink:0" data-action="claim-dquest" data-id="${q.id}">Klaim +${q.coins}🪙</button>`
                      : `<span style="font-size:.74rem;font-weight:800;color:#fde047;flex-shrink:0">${cur}/${q.target}</span>`}
                </div>
                <div class="prog-track" style="height:6px"><div class="prog-fill" style="width:${pct}%;background:linear-gradient(90deg,#a78bfa,#facc15)"></div></div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>`;
    }

    if (ui.modal === 'spin' && Extras) {
      const freeSpin = Extras.canFreeSpinToday(prof);
      const myCoins = getProfileCoins(prof);
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:460px;text-align:center">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h3 style="font-family:var(--font-serif);font-size:1.35rem">🎡 Roda Hoki Harian</h3>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="hud-pill" style="color:#fde047;font-size:.75rem">🪙 ${myCoins}</span>
              <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
            </div>
          </div>
          <p style="font-size:.78rem;color:var(--text-muted);margin-bottom:6px">Gratis 1× setiap hari! Menangkan <strong>💎 Jackpot 250 Koin</strong>, XP RPG, atau <strong>🌹 Umpan Mythic</strong>!</p>
          ${Extras.renderSpinWheelSVG(ui.spinDeg)}
          ${ui.spinResult ? `<div style="background:rgba(250,204,21,.16);border:1px solid #fde047;border-radius:14px;padding:8px 12px;margin-bottom:10px;font-weight:800;color:#fef08a">🎉 Selamat! Kamu dapat: ${esc(ui.spinResult.label)}!</div>` : ''}
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
            ${freeSpin
              ? `<button class="btn-accent" style="flex:1;justify-content:center" ${ui.spinBusy ? 'disabled' : ''} data-action="do-spin" data-paid="0">🎡 PUTAR GRATIS HARI INI!</button>`
              : `<button class="btn-accent" style="flex:1;justify-content:center" ${ui.spinBusy ? 'disabled' : ''} data-action="do-spin" data-paid="1">🎡 Putar Lagi (40 🪙)</button>`}
          </div>
        </div>
      </div>`;
    }

    if (ui.modal === 'duelHub' && Extras) {
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:520px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="font-family:var(--font-serif);font-size:1.35rem">⚔️ Mode Duel 1v1 Tantang Teman</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:12px">Adu cepat <strong>8 soal SKD yang sama persis</strong> dengan temanmu lewat kode WA! 100% jalan offline & online — pemenang dapat <strong>+80 🪙, +55 XP & Achievement Juara Duel!</strong></p>

          <div style="background:#16161b;border:1px solid rgba(182,146,246,.32);border-radius:18px;padding:13px 14px;margin-bottom:12px">
            <div style="font-weight:800;font-size:.88rem;margin-bottom:8px">🔥 1. Buat Tantangan Baru (Main Duluan & Kirim ke WA)</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <button class="btn-accent" style="justify-content:center;font-size:.8rem" data-action="start-duel-new" data-cat="ALL">⚡ Campuran SKD (8 Soal)</button>
              <button class="btn-soft-dark" style="justify-content:center;font-size:.8rem" data-action="start-duel-new" data-cat="TWK">🏛️ Duel TWK</button>
              <button class="btn-soft-dark" style="justify-content:center;font-size:.8rem" data-action="start-duel-new" data-cat="TIU">🧠 Duel TIU</button>
              <button class="btn-soft-dark" style="justify-content:center;font-size:.8rem" data-action="start-duel-new" data-cat="TKP">🤝 Duel TKP</button>
            </div>
          </div>

          <div style="background:#16161b;border:1px solid rgba(250,204,21,.32);border-radius:18px;padding:13px 14px">
            <div style="font-weight:800;font-size:.88rem;margin-bottom:6px">📥 2. Terima Tantangan dari Teman (Tempel Kode WA)</div>
            <textarea id="duel-join-input" class="input-field" rows="2" placeholder="Tempel kode DUEL26-... dari WA teman di sini"></textarea>
            <button class="btn-white" style="width:100%;justify-content:center;margin-top:8px" data-action="start-duel-join">⚔️ Terima Tantangan & Mulai Duel!</button>
          </div>
        </div>
      </div>`;
    }

    if (ui.modal === 'nipCard' && Extras) {
      const nd = ui.nipDraft || { themeId: 'aurora', instansi: '', formasi: 'Calon ASN 2026', quoteIdx: 0 };
      const th = Extras.NIP_THEMES.find(t => t.id === nd.themeId) || Extras.NIP_THEMES[0];
      const instVal = nd.instansi || prof.target || 'Kementerian Impian 2026';
      const quoteVal = Extras.NIP_QUOTES[nd.quoteIdx || 0] || Extras.NIP_QUOTES[0];
      const cd = Extras.getCountdownInfo(prof);
      const activePet = Extras.getActivePet(prof);
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:520px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="font-family:var(--font-serif);font-size:1.3rem">🖼️ Kartu Wallpaper Target NIP 2026</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>

          <div class="nip-preview-card" style="background:linear-gradient(155deg,${th.c1},${th.c2},${th.c3});border-color:${th.accent}">
            <span class="hl-pill hl-peach" style="font-size:.7rem;margin-bottom:8px">🎯 TARGET NIP CPNS 2026</span>
            <div class="studio-char-pet-row" style="margin:6px 0">
              ${Avatar ? Avatar.renderAvatarSVG(getProfileAvatar(prof), { size: 112, pose: 'idle' }) : ''}
              ${activePet && activePet.id !== 'none' ? `<div style="margin-left:-12px;margin-bottom:6px">${Extras.renderPet3DSVG(activePet.id, 46)}</div>` : ''}
            </div>
            <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:700">${esc(prof.name)}</div>
            <div style="font-size:.84rem;font-weight:800;color:#fde047;margin-top:2px">${esc(instVal)}</div>
            <div style="font-size:.74rem;color:${th.accent};margin-bottom:6px">${esc(nd.formasi || 'Calon ASN 2026')} • ${cd.daysLeft > 0 ? 'H-' + cd.daysLeft : 'SIAP SKD!'}</div>
            <div style="font-size:.76rem;font-style:italic;color:#f4f4f5">"${esc(quoteVal)}"</div>
          </div>

          <div class="studio-section-lbl">Pilih Tema Wallpaper</div>
          <div class="studio-chips" style="margin-bottom:8px">
            ${Extras.NIP_THEMES.map(t => `<button class="pkg-pill ${th.id === t.id ? 'active' : ''}" data-action="nip-set-theme" data-id="${t.id}">${t.name}</button>`).join('')}
          </div>

          <input id="nip-instansi-in" class="input-field" value="${esc(instVal)}" placeholder="Instansi impian (mis. Kemenkeu / Kejaksaan / Pemda)" />
          <input id="nip-formasi-in" class="input-field" value="${esc(nd.formasi || 'Calon ASN 2026')}" placeholder="Formasi jabatan (mis. Analis Kebijakan)" />

          <div class="studio-section-lbl">Pilih Quote Pejuang NIP</div>
          <div class="studio-chips" style="margin-bottom:14px">
            ${Extras.NIP_QUOTES.map((q, idx) => `<button class="pkg-pill ${(nd.quoteIdx || 0) === idx ? 'active' : ''}" style="font-size:.72rem" data-action="nip-set-quote" data-idx="${idx}">Quote #${idx + 1}</button>`).join('')}
          </div>

          <button class="btn-accent" style="width:100%;justify-content:center;font-size:.9rem" data-action="nip-download">📥 Download Wallpaper PNG HD (1080×1920)</button>
        </div>
      </div>`;
    }

    if (ui.modal === 'examDate' && Extras) {
      const cd = Extras.getCountdownInfo(prof);
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="max-width:440px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="font-family:var(--font-serif);font-size:1.3rem">📅 Target Ujian SKD 2026</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>
          <div class="studio-section-lbl">Instansi / Formasi Impian</div>
          <input id="exam-instansi-in" class="input-field" value="${esc(cd.instansi)}" placeholder="Contoh: Kemenkeu / Pemprov / Kejaksaan" />
          <div class="studio-section-lbl">Perkiraan Tanggal Tes SKD</div>
          <input id="exam-date-in" type="date" class="input-field" value="${esc(cd.targetStr)}" style="margin-bottom:14px" />
          <button class="btn-accent" style="width:100%;justify-content:center" data-action="save-exam-date">✅ Simpan Target Countdown</button>
        </div>
      </div>`;
    }

    if (ui.modal === 'about') {
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="text-align:center">
          <div style="display:flex;justify-content:flex-end;margin-bottom:4px">
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>
          <div style="display:flex;justify-content:center;margin-bottom:10px">
            ${Visuals.companionMascotSVG('happy', 'TWK')}
          </div>
          <span class="hl-pill hl-lavender" style="font-size:.73rem;margin-bottom:8px">CPNS Master 2026 • SKD Offline</span>
          <h3 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:4px">Heru Abilerdo</h3>
          <p style="font-size:.82rem;color:var(--text-muted);margin-bottom:14px">Pembuat & Pengembang Aplikasi</p>

          <div style="background:#161618;border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:14px 16px;margin-bottom:12px;font-size:.84rem;color:#d4d4d8;line-height:1.6">
            Aplikasi belajar, Tryout CAT, dan 9 Mini Games RPG persiapan <strong style="color:#fff">SKD CPNS 2026</strong> (Kepmen PANRB 674/2026) yang ringan, interaktif, dan 100% bisa digunakan secara offline.
          </div>

          <div style="background:linear-gradient(135deg,rgba(236,72,153,.16),rgba(124,58,237,.18));border:1px solid rgba(244,114,182,.38);border-radius:18px;padding:12px 14px;margin-bottom:14px;font-size:.82rem;color:#fce7f3;line-height:1.55">
            💡 <strong>Punya saran fitur baru, request soal kisi-kisi, ide kostum/game, atau menemukan bug?</strong><br/>
            Langsung hubungi & DM Instagram Creator di bawah ini!
          </div>

          <div style="display:flex;flex-direction:column;gap:10px">
            <a class="ig-btn" href="https://instagram.com/heruabilerd" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              💌 Kirim Saran via IG @heruabilerd
            </a>
            <button class="btn-soft-dark" style="width:100%;justify-content:center" data-action="copy-ig">📋 Salin @heruabilerd</button>
          </div>
        </div>
      </div>`;
    }
    return '';
  }

  function renderDock() {
    if (ui.tryoutSession || ui.game) return ''; // Hide bottom dock during active exam/game
    const items = [
      { id: 'home', label: 'Beranda', icon: ICONS.home },
      { id: 'tryout', label: 'Tryout', icon: ICONS.timer },
      { id: 'learn', label: 'Belajar', icon: ICONS.book },
      { id: 'arcade', label: 'Arcade', icon: ICONS.game },
      { id: 'insight', label: 'Insight', icon: ICONS.chart }
    ];
    return `
      <nav class="floating-dock-wrap" aria-label="Navigasi Utama">
        <div class="floating-dock">
          ${items.map(it => `
            <button class="dock-item ${ui.tab === it.id ? 'active' : ''}" data-action="nav-tab" data-tab="${it.id}">
              ${it.icon}
              <span>${it.label}</span>
            </button>
          `).join('')}
        </div>
      </nav>
    `;
  }

  // ==================== MAIN RENDER ====================
  let selectedProfileColor = '#b692f6';

  function render(withAnim) {
    const state = Storage.loadState();
    const prof = Storage.getActiveProfile(state);
    const root = document.getElementById('app');

    applyWebTheme(prof);

    const shouldAnim = withAnim === true || ui.animateNext;
    ui.animateNext = false;

    // Adaptive Offline Backsound Mode
    if (FX && FX.setBgmMode) {
      if (ui.game && ui.game.type === 'fishing') FX.setBgmMode('fishing');
      else if (ui.game && (ui.game.type === 'boss' || ui.game.type === 'math')) FX.setBgmMode('battle');
      else FX.setBgmMode('chill');
    }

    let content = '';
    if (ui.tab === 'home') content = renderHome(prof);
    else if (ui.tab === 'tryout') content = renderTryoutTab(prof);
    else if (ui.tab === 'learn') content = renderLearnTab(prof);
    else if (ui.tab === 'arcade') content = renderArcadeTab(state, prof);
    else if (ui.tab === 'insight') content = renderInsightTab(state, prof);

    root.innerHTML = `
      ${ui.toastMsg ? `<div class="toast">${esc(ui.toastMsg)}</div>` : ''}
      ${renderTopbar(state, prof)}
      <main class="${shouldAnim ? 'view-animate' : ''}">${content}</main>
      ${renderDock()}
      ${renderModals(state, prof)}
    `;
  }

  // ==================== EVENTS ====================
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) {
      const colorBtn = e.target.closest('.color-pick');
      if (colorBtn) {
        selectedProfileColor = colorBtn.dataset.color;
        document.querySelectorAll('.color-pick').forEach(b => b.style.outline = 'none');
        colorBtn.style.outline = '2px solid #fff';
      }
      return;
    }

    const action = el.dataset.action;

    if (action === 'nav-tab') {
      FX.play('tap');
      stopGameTimers();
      ui.game = null;
      ui.tab = el.dataset.tab;
      if (ui.tab !== 'tryout') ui.viewingResult = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render(true);
      if (ui.tab === 'insight' && Cloud && Cloud.isConfigured() && Cloud.isOnline()) {
        refreshCloudBoard(false);
      }
    } else if (action === 'go-back') {
      if (ui.game) {
        stopGameTimers();
        ui.game = null;
      } else if (ui.tryoutSession) {
        saveActiveTryoutToProfile();
        stopCountdown();
        ui.tryoutSession = null;
        showToast('Sesi Tryout dijeda & tersimpan otomatis');
      } else if (ui.viewingResult) {
        ui.viewingResult = null;
      } else if (ui.openMaterialId) {
        ui.openMaterialId = null;
      } else if (ui.practiceSession) {
        ui.practiceSession = null;
      } else {
        ui.tab = 'home';
      }
      render(true);
    } else if (action === 'open-daily') {
      FX.play('tap');
      ui.modal = 'daily';
      render();
    } else if (action === 'claim-checkin' && Extras) {
      let rew = null;
      Storage.mutateActiveProfile(p => { rew = Extras.claimDailyCheckin(p); });
      if (rew) {
        FX.play('levelup');
        FX.confetti(34);
        showToast(`🎁 Absen Hari ke-${rew.day} diklaim! ${rew.label}`);
      }
    } else if (action === 'claim-dquest' && Extras) {
      let q = null;
      Storage.mutateActiveProfile(p => { q = Extras.claimDailyQuest(p, el.dataset.id); });
      if (q) {
        FX.play('coin');
        FX.confetti(26);
        showToast(`✅ Misi "${q.title}" diklaim! +${q.coins} 🪙 & +${q.xp} XP!`);
      }
    } else if (action === 'open-spin') {
      FX.play('tap');
      ui.spinResult = null;
      ui.modal = 'spin';
      render();
    } else if (action === 'do-spin' && Extras) {
      if (ui.spinBusy) return;
      const isPaid = el.dataset.paid === '1';
      let res = null;
      Storage.mutateActiveProfile(p => { res = Extras.rollLuckySpin(p, isPaid); });
      if (!res || !res.ok) {
        FX.play('wrong');
        showToast((res && res.error) || 'Gagal memutar roda.');
        return;
      }
      ui.spinBusy = true;
      ui.spinResult = null;
      const step = 360 / Extras.SPIN_PRIZES.length;
      const targetAngle = 360 - (res.idx * step + step / 2);
      const baseSpins = Math.floor(ui.spinDeg / 360) * 360 + 1800;
      ui.spinDeg = baseSpins + targetAngle;
      FX.play('reel');
      render();
      setTimeout(() => {
        ui.spinBusy = false;
        ui.spinResult = res.prize;
        FX.play(res.prize.id === 'jackpot' ? 'levelup' : 'win');
        FX.confetti(res.prize.id === 'jackpot' ? 50 : 30);
        showToast(`🎡 Dapat ${res.prize.label}!`);
      }, 3300);
    } else if (action === 'open-duel-hub') {
      FX.play('tap');
      ui.modal = 'duelHub';
      render();
    } else if (action === 'start-duel-new') {
      startDuelGame(el.dataset.cat || 'ALL');
    } else if (action === 'start-duel-join' && Extras) {
      const val = (document.getElementById('duel-join-input') || {}).value || '';
      try {
        const parsed = Extras.decodeDuelCode(val);
        startDuelGame(parsed);
      } catch (err) {
        FX.play('wrong');
        showToast(err.message || 'Kode Duel tidak valid!');
      }
    } else if (action === 'ans-duel') {
      answerDuelQ(Number(el.dataset.idx));
    } else if (action === 'duel-share-wa') {
      const g = ui.game;
      const prof = Storage.getActiveProfile();
      if (!g || g.type !== 'duel') return;
      const txt = g.opponent
        ? `⚔️ Hasil Duel 1v1 SKD CPNS 2026!\n${prof.name}: ${g.score} pts (${g.elapsedSec}d) VS ${g.opponent.hostName}: ${g.opponent.hostScore} pts!\nStatus: ${g.wonDuel ? '🏆 AKU MENANG!' : '💪 Kalah tipis, rematch yuk!'}\n\nAyo duel balik di CPNS Master 2026:\nhttps://heruabilerdo21.github.io/cpns-master/`
        : `⚔️ TANTANGAN DUEL 1v1 SKD CPNS 2026!\n${prof.name} mencetak skor ${g.score}/160 dalam ${g.elapsedSec} detik!\nBerani kalahkan skorku di 8 soal yang sama?\n\nBuka https://heruabilerdo21.github.io/cpns-master/ → Duel 1v1 WA → Tempel kode ini:\n${g.duelCode}`;
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    } else if (action === 'duel-copy-code') {
      const g = ui.game;
      if (g && g.duelCode && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(g.duelCode).then(() => showToast('📋 Kode Duel disalin! Kirim ke WA temanmu!'));
      } else if (g && g.duelCode) {
        prompt('Salin Kode Duel:', g.duelCode);
      }
    } else if (action === 'open-nip-card') {
      FX.play('tap');
      const p = Storage.getActiveProfile();
      if (!ui.nipDraft.instansi) ui.nipDraft.instansi = p.target || 'Kementerian Impian 2026';
      ui.modal = 'nipCard';
      render();
    } else if (action === 'nip-set-theme') {
      ui.nipDraft.themeId = el.dataset.id;
      const iEl = document.getElementById('nip-instansi-in');
      const fEl = document.getElementById('nip-formasi-in');
      if (iEl) ui.nipDraft.instansi = iEl.value;
      if (fEl) ui.nipDraft.formasi = fEl.value;
      FX.play('tap');
      render();
    } else if (action === 'nip-set-quote') {
      ui.nipDraft.quoteIdx = Number(el.dataset.idx);
      const iEl = document.getElementById('nip-instansi-in');
      const fEl = document.getElementById('nip-formasi-in');
      if (iEl) ui.nipDraft.instansi = iEl.value;
      if (fEl) ui.nipDraft.formasi = fEl.value;
      FX.play('tap');
      render();
    } else if (action === 'nip-download' && Extras) {
      const iEl = document.getElementById('nip-instansi-in');
      const fEl = document.getElementById('nip-formasi-in');
      const inst = (iEl && iEl.value) || ui.nipDraft.instansi;
      const form = (fEl && fEl.value) || ui.nipDraft.formasi;
      ui.nipDraft.instansi = inst;
      ui.nipDraft.formasi = form;
      Extras.downloadTargetNipCard(Storage.getActiveProfile(), {
        themeId: ui.nipDraft.themeId,
        instansi: inst,
        formasi: form,
        quote: Extras.NIP_QUOTES[ui.nipDraft.quoteIdx || 0]
      }).then(() => {
        FX.play('win');
        FX.confetti(28);
        showToast('🖼️ Wallpaper Target NIP 2026 HD berhasil diunduh!');
      });
    } else if (action === 'open-exam-date') {
      FX.play('tap');
      ui.modal = 'examDate';
      render();
    } else if (action === 'save-exam-date') {
      const inst = ((document.getElementById('exam-instansi-in') || {}).value || '').trim();
      const dt = ((document.getElementById('exam-date-in') || {}).value || '').trim();
      Storage.mutateActiveProfile(p => {
        if (inst) p.target = inst;
        if (dt) p.examDate = dt;
      });
      ui.modal = null;
      FX.play('correct');
      showToast('📅 Target Ujian & Countdown tersimpan!');
    } else if (action === 'pick-pet' && Extras) {
      const prof = Storage.getActiveProfile();
      const pet = Extras.PETS.find(x => x.id === el.dataset.id);
      if (!pet) return;
      const sheet = document.querySelector('.modal-sheet');
      const prevScroll = sheet ? sheet.scrollTop : 0;
      const unlocked = Extras.isPetUnlocked(pet, prof);
      if (!unlocked) {
        if (pet.price > 0) {
          const coins = getProfileCoins(prof);
          if (coins < pet.price) {
            FX.play('wrong');
            showToast(`🪙 Koin belum cukup! Butuh ${pet.price} 🪙 (koinmu: ${coins}).`);
            return;
          }
          Storage.mutateActiveProfile(p => {
            p.coins = getProfileCoins(p) - pet.price;
            if (!Array.isArray(p.ownedPets)) p.ownedPets = [];
            if (!p.ownedPets.includes(pet.id)) p.ownedPets.push(pet.id);
            p.activePet = pet.id;
          });
          FX.play('unlock');
          FX.confetti(30);
          showToast(`🐣 Berhasil mengadopsi ${pet.name}!`);
        } else {
          FX.play('wrong');
          showToast('🔒 Pet terkunci! Syarat: ' + pet.unlockLabel);
          return;
        }
      } else {
        Storage.mutateActiveProfile(p => { p.activePet = pet.id; });
        FX.play('tap');
        showToast(pet.id === 'none' ? 'Pet dilepas.' : `🐣 ${pet.name} kini mendampingimu!`);
      }
      const nextSheet = document.querySelector('.modal-sheet');
      if (nextSheet) nextSheet.scrollTop = prevScroll;
    } else if (action === 'fish-toggle-market') {
      if (ui.game && ui.game.type === 'fishing' && ui.game.phase === 'idle') {
        ui.game.showMarket = !ui.game.showMarket;
        if (ui.game.showMarket) { ui.game.showShop = false; ui.game.showDex = false; ui.game.showMap = false; }
        render();
      }
    } else if (action === 'sell-fish-one' && Extras) {
      const sp = MiniGames.FISH_SPECIES.find(f => f.id === el.dataset.id);
      if (!sp) return;
      let earned = 0;
      Storage.mutateActiveProfile(p => {
        Extras.ensureDailyState(p);
        const qty = p.fishBag[sp.id] || 0;
        if (qty > 0) {
          earned = qty * Extras.getFishSellPrice(sp);
          p.fishBag[sp.id] = 0;
          p.coins = getProfileCoins(p) + earned;
        }
      });
      if (earned > 0) { FX.play('coin'); showToast(`💰 Menjual ${sp.name} dapat +${earned} 🪙!`); }
    } else if (action === 'sell-fish-all' && Extras) {
      let total = 0;
      Storage.mutateActiveProfile(p => {
        Extras.ensureDailyState(p);
        for (const sp of MiniGames.FISH_SPECIES) {
          const qty = p.fishBag[sp.id] || 0;
          if (qty > 0) {
            total += qty * Extras.getFishSellPrice(sp);
            p.fishBag[sp.id] = 0;
          }
        }
        if (total > 0) p.coins = getProfileCoins(p) + total;
      });
      if (total > 0) { FX.play('win'); FX.confetti(24); showToast(`💰 Semua ikan terjual! Dapat +${total} 🪙 Koin SKD!`); }
    } else if (action === 'buy-bait' && Extras) {
      const bait = Extras.BAITS.find(b => b.id === el.dataset.id);
      if (!bait) return;
      const prof = Storage.getActiveProfile();
      if (getProfileCoins(prof) < bait.price) {
        FX.play('wrong');
        showToast(`🪙 Koin belum cukup! Butuh ${bait.price} 🪙.`);
        return;
      }
      Storage.mutateActiveProfile(p => {
        Extras.ensureDailyState(p);
        p.coins = getProfileCoins(p) - bait.price;
        p.baits[bait.id] = (p.baits[bait.id] || 0) + bait.qty;
      });
      if (ui.game && ui.game.type === 'fishing') ui.game.activeBait = bait.id;
      FX.play('unlock');
      showToast(`🪱 Membeli ${bait.name} & langsung dipasang!`);
    } else if (action === 'toggle-bait') {
      if (ui.game && ui.game.type === 'fishing') {
        ui.game.activeBait = ui.game.activeBait === el.dataset.id ? null : el.dataset.id;
        FX.play('tap');
        render();
      }
    } else if (action === 'open-music') {
      FX.play('tap');
      ui.modal = 'music';
      render();
    } else if (action === 'music-tab') {
      ui.musicTab = el.dataset.val;
      FX.play('tap');
      render();
    } else if (action === 'radio-play' && YT) {
      const res = YT.playRadio(el.dataset.id);
      if (!res.ok) { FX.play('wrong'); showToast(res.error); }
      else { FX.play('tap'); showToast(`📻 Memutar ${res.station.title} di dalam web!`); }
    } else if (action === 'music-toggle-pause' && YT) {
      YT.toggleAudioPause();
      render();
    } else if (action === 'local-play-idx' && YT) {
      const res = YT.playLocalIndex(Number(el.dataset.idx));
      if (res.ok) { FX.play('tap'); showToast(`🎵 Memutar "${res.track.title}"!`); }
    } else if (action === 'local-clear' && YT) {
      YT.clearLocalTracks();
      FX.play('tap');
      showToast('Playlist perangkat dibersihkan.');
    } else if (action === 'yt-open-preset' && YT) {
      const p = YT.PRESETS.find(x => x.id === el.dataset.id);
      if (p) {
        const res = YT.playTrack(p.url, p.title, { external: true });
        if (!res.ok) { FX.play('wrong'); showToast(res.error); }
        else { FX.play('tap'); showToast(`↗️ Membuka "${p.title}" di YouTube!`); }
      }
    } else if (action === 'yt-embed-preset' && YT) {
      const p = YT.PRESETS.find(x => x.id === el.dataset.id);
      if (p) {
        const res = YT.playTrack(p.url, p.title, { embed: true });
        if (!res.ok) { FX.play('wrong'); showToast(res.error); }
        else { FX.play('tap'); showToast(res.mode === 'embed' ? `🎬 Memutar "${p.title}" di Mini-Player!` : `↗️ Membuka "${p.title}" di YouTube!`); }
      }
    } else if (action === 'yt-open-custom' && YT) {
      const urlVal = (document.getElementById('yt-url-input') || {}).value || '';
      const titleVal = (document.getElementById('yt-title-input') || {}).value || '';
      const res = YT.playTrack(urlVal, titleVal || 'Lagu YouTube', { external: true });
      if (!res.ok) {
        FX.play('wrong');
        showToast(res.error);
      } else {
        FX.play('tap');
        showToast('↗️ Membuka link YouTube langsung di aplikasi / tab YouTube!');
      }
    } else if (action === 'yt-embed-custom' && YT) {
      const urlVal = (document.getElementById('yt-url-input') || {}).value || '';
      const titleVal = (document.getElementById('yt-title-input') || {}).value || '';
      const res = YT.playTrack(urlVal, titleVal || 'Lagu YouTube Pilihanmu', { embed: true });
      if (!res.ok) {
        FX.play('wrong');
        showToast(res.error);
      } else {
        FX.play('correct');
        ui.modal = null;
        showToast(res.mode === 'embed' ? '🎬 Diputar di Mini-Player Web!' : '↗️ Membuka langsung di YouTube!');
      }
    } else if (action === 'yt-save-custom' && YT) {
      const urlVal = (document.getElementById('yt-url-input') || {}).value || '';
      const titleVal = (document.getElementById('yt-title-input') || {}).value || '';
      const res = YT.saveCustomTrack(titleVal, urlVal);
      if (!res.ok) {
        FX.play('wrong');
        showToast(res.error);
      } else {
        FX.play('correct');
        showToast(`💾 "${res.track.title}" disimpan ke daftar lagumu!`);
      }
    } else if (action === 'yt-play-saved' && YT) {
      const tr = YT.getSavedTracks().find(x => x.id === el.dataset.id);
      if (tr) {
        const res = YT.playTrack(tr.url, tr.title, { embed: YT.canTryEmbed() });
        if (!res.ok) { FX.play('wrong'); showToast(res.error); }
        else { FX.play('tap'); showToast(res.mode === 'embed' ? `🎬 Memutar "${tr.title}" di dalam web!` : `↗️ Membuka "${tr.title}" di YouTube!`); }
      }
    } else if (action === 'yt-del-saved' && YT) {
      YT.removeSavedTrack(el.dataset.id);
      FX.play('tap');
      showToast('Lagu dihapus dari daftar.');
    } else if (action === 'yt-search-go' && YT) {
      const q = (document.getElementById('yt-search-input') || {}).value || '';
      const res = YT.openSearch(q);
      if (!res.ok) { FX.play('wrong'); showToast(res.error); }
      else showToast(`🔍 Membuka pencarian "${q.trim()}" di YouTube!`);
    } else if (action === 'yt-search-preset' && YT) {
      const sp = YT.SEARCH_PRESETS[Number(el.dataset.idx)];
      if (sp) {
        const res = YT.openSearch(sp.query);
        if (!res.ok) { FX.play('wrong'); showToast(res.error); }
        else showToast(`↗️ Membuka "${sp.title}" di YouTube!`);
      }
    } else if (action === 'yt-stop' && YT) {
      YT.stop();
      FX.play('tap');
      showToast('⏹️ Pemutar YouTube dihentikan.');
    } else if (action === 'open-profile') {
      ui.modal = 'profile';
      render();
    } else if (action === 'open-about') {
      FX.play('tap');
      ui.modal = 'about';
      render();
    } else if (action === 'open-cloud') {
      FX.play('tap');
      ui.modal = 'cloud';
      render();
    } else if (action === 'board-metric') {
      ui.boardMetric = el.dataset.val;
      render();
    } else if (action === 'board-scope') {
      ui.boardScope = el.dataset.val;
      if (Cloud && Cloud.isConfigured() && Cloud.isOnline() && ui.boardScope !== 'local') {
        refreshCloudBoard(false);
      } else {
        render();
      }
    } else if (action === 'sync-cloud') {
      refreshCloudBoard(true).then(() => showToast('🔄 Papan skor tersinkron!'));
    } else if (action === 'save-group-code') {
      const inp = document.getElementById('group-code-input');
      const code = ((inp && inp.value) || 'UMUM').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '') || 'UMUM';
      Storage.mutateActiveProfile(p => { p.groupCode = code; });
      if (Cloud && Cloud.isConfigured() && Cloud.isOnline()) {
        Cloud.syncProfile(Storage.getActiveProfile()).catch(() => {});
      }
      showToast(`Kode grup disimpan: ${code}`);
    } else if (action === 'copy-score-code') {
      const code = Cloud.encodeScoreCode(Storage.getActiveProfile());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => showToast('Kode skor disalin! Kirim ke teman via WA.'));
      } else {
        prompt('Salin kode skor ini:', code);
      }
    } else if (action === 'share-score-wa') {
      const prof = Storage.getActiveProfile();
      const s = Cloud.computeProfileSnapshot(prof);
      const code = Cloud.encodeScoreCode(prof);
      const text = `🏆 Skor CPNS Master 2026 (${s.name})\n• Tryout SKD: ${s.best_tryout}/550 ${s.passed_pg ? '(Lulus PG! ✅)' : ''}\n• Mini Games Arcade: ${s.arcade_total} poin\n• Grup: ${s.group_code}\n\nSalin & tempel kode ini di aplikasi CPNS Master 2026 untuk lihat skorku:\n${code}`;
      window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    } else if (action === 'import-friend-code') {
      const ta = document.getElementById('friend-code-input');
      try {
        const added = Cloud.addImportedFriend(ta ? ta.value : '');
        ui.modal = null;
        ui.tab = 'insight';
        FX.play('correct');
        showToast(`Skor ${added.name} ditambahkan ke Papan Skor!`);
      } catch (err) {
        showToast('Kode skor tidak valid. Pastikan diawali CPNS26-...');
      }
    } else if (action === 'save-cloud-cfg') {
      const u = (document.getElementById('sb-url-input') || {}).value || '';
      const k = (document.getElementById('sb-key-input') || {}).value || '';
      if (!u.startsWith('http') || k.length < 15) {
        showToast('Masukkan Supabase URL & Anon Key yang valid');
        return;
      }
      Cloud.saveConfig(u, k);
      ui.modal = null;
      refreshCloudBoard(true).then(() => showToast('☁️ Cloud Sync Online aktif!'));
    } else if (action === 'open-scratch') {
      FX.play('tap');
      if (CPNS.Scratchpad) CPNS.Scratchpad.toggle();
    } else if (action === 'copy-ig') {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('@heruabilerd').then(() => showToast('Instagram @heruabilerd disalin!')).catch(() => showToast('@heruabilerd'));
      } else {
        showToast('Instagram: @heruabilerd');
      }
    } else if (action === 'open-pg-info') {
      ui.modal = 'pgInfo';
      render();
    } else if (action === 'open-confirm-finish') {
      ui.modal = 'confirmFinish';
      render();
    } else if (action === 'close-modal') {
      if (el.classList.contains('modal-backdrop') && e.target !== el) return;
      ui.modal = null;
      render();
    } else if (action === 'select-pkg') {
      ui.selectedPkg = el.dataset.pkg;
      render();
    } else if (action === 'cycle-pkg') {
      const order = ['full', 'medium', 'quick'];
      ui.selectedPkg = order[(order.indexOf(ui.selectedPkg) + 1) % order.length];
      render();
    } else if (action === 'start-tryout') {
      startTryout(ui.selectedPkg);
    } else if (action === 'resume-tryout') {
      resumeTryout();
    } else if (action === 'pick-tryout-opt') {
      const idx = Number(el.dataset.idx);
      const qid = ui.tryoutSession.questionIds[ui.tryoutSession.currentIndex];
      ui.tryoutSession.answers[qid] = idx;
      saveActiveTryoutToProfile();
      render();
    } else if (action === 'prev-tryout') {
      if (ui.tryoutSession.currentIndex > 0) {
        ui.tryoutSession.currentIndex--;
        render();
      }
    } else if (action === 'next-tryout') {
      if (ui.tryoutSession.currentIndex < ui.tryoutSession.questionIds.length - 1) {
        ui.tryoutSession.currentIndex++;
        render();
      }
    } else if (action === 'jump-tryout') {
      ui.tryoutSession.currentIndex = Number(el.dataset.idx);
      render();
    } else if (action === 'toggle-flag') {
      const qid = ui.tryoutSession.questionIds[ui.tryoutSession.currentIndex];
      ui.tryoutSession.flags[qid] = !ui.tryoutSession.flags[qid];
      saveActiveTryoutToProfile();
      render();
    } else if (action === 'nav-filter') {
      ui.tryoutNavFilter = el.dataset.filter;
      render();
    } else if (action === 'confirm-finish-tryout') {
      finishTryout(false);
    } else if (action === 'close-result') {
      ui.viewingResult = null;
      render();
    } else if (action === 'review-filter') {
      ui.reviewFilter = el.dataset.filter;
      render();
    } else if (action === 'toggle-bookmark') {
      toggleBookmark(el.dataset.qid);
    } else if (action === 'learn-sub') {
      ui.learnSub = el.dataset.sub;
      ui.openMaterialId = null;
      render(true);
    } else if (action === 'open-materials') {
      ui.tab = 'learn';
      ui.learnSub = 'materials';
      ui.openMaterialId = null;
      render(true);
    } else if (action === 'quick-practice') {
      startPractice({ category: el.dataset.cat, difficulty: el.dataset.diff || 'ALL', subtopic: 'ALL', count: 10, shuffle: true });
    } else if (action === 'practice-subtopic') {
      startPractice({ category: el.dataset.cat, difficulty: 'ALL', subtopic: el.dataset.sub, count: 'ALL', shuffle: true });
    } else if (action === 'set-prac-cat') {
      ui.practiceConfig.category = el.dataset.val;
      ui.practiceConfig.subtopic = 'ALL';
      render();
    } else if (action === 'set-prac-diff') {
      FX.play('tap');
      ui.practiceConfig.difficulty = el.dataset.val;
      render();
    } else if (action === 'set-prac-count') {
      ui.practiceConfig.count = el.dataset.val === 'ALL' ? 'ALL' : Number(el.dataset.val);
      render();
    } else if (action === 'start-practice') {
      const sel = document.getElementById('prac-subtopic');
      if (sel) ui.practiceConfig.subtopic = sel.value;
      startPractice(ui.practiceConfig);
    } else if (action === 'answer-practice') {
      answerPractice(el.dataset.qid, Number(el.dataset.idx));
    } else if (action === 'prev-practice') {
      if (ui.practiceSession.currentIndex > 0) {
        ui.practiceSession.currentIndex--;
        render();
      }
    } else if (action === 'next-practice') {
      if (ui.practiceSession.currentIndex < ui.practiceSession.questionIds.length - 1) {
        ui.practiceSession.currentIndex++;
        render();
      }
    } else if (action === 'finish-practice') {
      ui.practiceSession.finished = true;
      Storage.mutateActiveProfile(prof => {
        Storage.recordActivity(prof, { sessions: 1, mood: 'pink' });
      });
      render();
    } else if (action === 'exit-practice') {
      ui.practiceSession = null;
      render();
    } else if (action === 'mat-filter') {
      ui.matFilter = el.dataset.val;
      render();
    } else if (action === 'open-material') {
      ui.openMaterialId = el.dataset.id;
      ui.matStep = 1;
      ui.matShowAll = false;
      ui.matTierTab = 'pemula';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render(true);
    } else if (action === 'mat-set-step') {
      FX.play('tap');
      ui.matStep = Number(el.dataset.step) || 1;
      ui.matShowAll = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    } else if (action === 'mat-toggle-all') {
      FX.play('tap');
      ui.matShowAll = !ui.matShowAll;
      render();
    } else if (action === 'mat-tier-tab') {
      FX.play('tap');
      ui.matTierTab = el.dataset.val || 'pemula';
      render();
    } else if (action === 'mat-reveal-ex') {
      FX.play('flip');
      const qid = el.dataset.qid;
      ui.matRevealIds = ui.matRevealIds || {};
      ui.matRevealIds[qid] = !ui.matRevealIds[qid];
      render();
    } else if (action === 'close-material') {
      ui.openMaterialId = null;
      render(true);
    } else if (action === 'toggle-read') {
      const id = el.dataset.id;
      Storage.mutateActiveProfile(prof => {
        if (!prof.readMaterials) prof.readMaterials = [];
        if (prof.readMaterials.includes(id)) {
          prof.readMaterials = prof.readMaterials.filter(x => x !== id);
        } else {
          prof.readMaterials.push(id);
          Storage.recordActivity(prof, { sessions: 1, mood: 'blue' });
        }
      });
      render();
    } else if (action === 'save-note') {
      const id = el.dataset.id;
      const ta = document.getElementById('mat-note-input');
      if (ta) {
        Storage.mutateActiveProfile(prof => {
          if (!prof.notes) prof.notes = {};
          prof.notes[id] = ta.value;
        });
        showToast('Catatan tersimpan offline');
      }
    } else if (action === 'fc-filter') {
      ui.fcFilter = el.dataset.val;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      render();
    } else if (action === 'flip-card') {
      ui.fcFlipped = !ui.fcFlipped;
      FX.play('flip');
      render();
    } else if (action === 'toggle-sound') {
      const on = FX.toggleSound();
      showToast(on ? '🔊 Efek Suara (SFX) aktif' : '🔇 Efek Suara (SFX) dimatikan');
    } else if (action === 'toggle-bgm') {
      const on = FX.toggleBgm ? FX.toggleBgm() : false;
      if (on && YT && YT.getActive()) YT.stop();
      showToast(on ? '🎵 Backsound Offline aktif' : '🔕 Backsound Offline dimatikan');
    } else if (action === 'fc-prev') {
      const len = CPNS.FLASHCARDS.filter(c => ui.fcFilter === 'ALL' || c.cat === ui.fcFilter).length;
      ui.fcIndex = (ui.fcIndex - 1 + len) % len;
      ui.fcFlipped = false;
      render();
    } else if (action === 'fc-next') {
      const len = CPNS.FLASHCARDS.filter(c => ui.fcFilter === 'ALL' || c.cat === ui.fcFilter).length;
      ui.fcIndex = (ui.fcIndex + 1) % len;
      ui.fcFlipped = false;
      render();
    } else if (action === 'fc-master') {
      const id = el.dataset.id;
      Storage.mutateActiveProfile(prof => {
        if (!prof.masteredCards) prof.masteredCards = [];
        if (prof.masteredCards.includes(id)) {
          prof.masteredCards = prof.masteredCards.filter(x => x !== id);
        } else {
          prof.masteredCards.push(id);
        }
      });
      render();
    } else if (action === 'cal-prev') {
      ui.calMonth--;
      if (ui.calMonth < 0) { ui.calMonth = 11; ui.calYear--; }
      render();
    } else if (action === 'cal-next') {
      ui.calMonth++;
      if (ui.calMonth > 11) { ui.calMonth = 0; ui.calYear++; }
      render();
    } else if (action === 'open-history-result') {
      const prof = Storage.getActiveProfile();
      const found = prof.tryouts.find(t => t.id === el.dataset.id);
      if (found) {
        ui.viewingResult = found;
        ui.reviewFilter = 'all';
        ui.tab = 'tryout';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render(true);
      }
    } else if (action === 'switch-profile') {
      const state = Storage.loadState();
      state.activeProfileId = el.dataset.id;
      Storage.saveState(state);
      stopCountdown();
      stopGameTimers();
      ui.game = null;
      ui.tryoutSession = null;
      ui.practiceSession = null;
      ui.viewingResult = null;
      ui.modal = null;
      showToast('Profil diganti!');
    } else if (action === 'create-profile') {
      const nameInput = document.getElementById('new-prof-name');
      const targetInput = document.getElementById('new-prof-target');
      const name = (nameInput && nameInput.value.trim()) || '';
      if (!name) {
        showToast('Masukkan nama pengguna terlebih dahulu');
        return;
      }
      const state = Storage.loadState();
      const newProf = Storage.createProfile(name, (targetInput && targetInput.value.trim()) || 'CPNS 2026 • SKD Umum', selectedProfileColor);
      state.profiles.push(newProf);
      state.activeProfileId = newProf.id;
      Storage.saveState(state);
      ui.modal = null;
      showToast(`Profil ${newProf.name} siap dipakai!`);
    } else if (action === 'delete-profile') {
      const state = Storage.loadState();
      if (state.profiles.length <= 1) return;
      state.profiles = state.profiles.filter(p => p.id !== el.dataset.id);
      if (!state.profiles.some(p => p.id === state.activeProfileId)) {
        state.activeProfileId = state.profiles[0].id;
      }
      Storage.saveState(state);
      showToast('Profil dihapus');
    } else if (action === 'arcade-filter') {
      ui.arcadeFilter = el.dataset.val;
      render();
    } else if (action === 'start-game-math') {
      startMathGame();
    } else if (action === 'ans-math') {
      answerMathGame(Number(el.dataset.idx));
    } else if (action === 'start-game-trap') {
      startTrapGame();
    } else if (action === 'ans-trap') {
      answerTrapGame(el.dataset.val === 'true');
    } else if (action === 'next-trap') {
      nextTrapCard();
    } else if (action === 'start-game-matrix') {
      startMatrixGame();
    } else if (action === 'ans-matrix') {
      answerMatrixGame(Number(el.dataset.idx));
    } else if (action === 'start-game-typo') {
      startTypoGame();
    } else if (action === 'ans-typo') {
      answerTypoGame(Number(el.dataset.idx));
    } else if (action === 'next-typo') {
      nextTypoCard();
    } else if (action === 'start-game-tkp5') {
      startTkp5Game();
    } else if (action === 'ans-tkp5') {
      answerTkp5Game(el.dataset.is5 === 'true');
    } else if (action === 'next-tkp5') {
      nextTkp5Card();
    } else if (action === 'start-game-memory') {
      startMemoryGame('uud');
    } else if (action === 'mem-deck') {
      startMemoryGame(el.dataset.deck);
    } else if (action === 'flip-mem') {
      flipMemoryCard(Number(el.dataset.idx));
    } else if (action === 'start-game-boss') {
      startBossSelect();
    } else if (action === 'pick-boss') {
      startBossFight(el.dataset.id);
    } else if (action === 'ans-boss') {
      answerBossTurn(Number(el.dataset.idx));
    } else if (action === 'next-boss-turn') {
      nextBossTurn();
    } else if (action === 'start-game-logic') {
      startLogicGame();
    } else if (action === 'ans-logic') {
      answerLogicGame(el.dataset.val);
    } else if (action === 'next-logic') {
      nextLogicCard();
    } else if (action === 'start-game-fishing') {
      startFishingGame();
    } else if (action === 'fish-cat') {
      if (ui.game && ui.game.type === 'fishing' && ui.game.phase === 'idle') {
        ui.game.catFilter = el.dataset.val;
        render();
      }
    } else if (action === 'fish-toggle-dex') {
      if (ui.game && ui.game.type === 'fishing') {
        ui.game.showDex = !ui.game.showDex;
        if (ui.game.showDex) { ui.game.showShop = false; ui.game.showMap = false; ui.game.showMarket = false; }
        render();
      }
    } else if (action === 'fish-toggle-map') {
      if (ui.game && ui.game.type === 'fishing' && ui.game.phase === 'idle') {
        ui.game.showMap = !ui.game.showMap;
        if (ui.game.showMap) { ui.game.showShop = false; ui.game.showDex = false; ui.game.showMarket = false; }
        render();
      }
    } else if (action === 'select-island') {
      selectOrUnlockIsland(el.dataset.id);
    } else if (action === 'fish-cast') {
      castFishingLine();
    } else if (action === 'fish-reel') {
      reelHookedFish();
    } else if (action === 'fish-stop-timing') {
      lockFishingTiming();
    } else if (action === 'start-game-mining') {
      startMiningGame();
    } else if (action === 'mine-start-timing') {
      startMiningTiming();
    } else if (action === 'mine-stop-timing') {
      lockMiningTiming();
    } else if (action === 'ans-mine') {
      answerMiningQuiz(Number(el.dataset.idx));
    } else if (action === 'mine-continue') {
      if (ui.game && ui.game.type === 'mining') {
        ui.game.phase = 'idle';
        ui.game.foundOre = null;
        ui.game.q = null;
        render();
      }
    } else if (action === 'mine-bank') {
      finishMiningGame();
    } else if (action === 'mine-cat') {
      if (ui.game && ui.game.type === 'mining' && ui.game.phase === 'idle') {
        ui.game.catFilter = el.dataset.val;
        render();
      }
    } else if (action === 'mine-toggle-map') {
      if (ui.game && ui.game.type === 'mining' && ui.game.phase === 'idle') {
        ui.game.showMap = !ui.game.showMap;
        if (ui.game.showMap) { ui.game.showShop = false; ui.game.showMarket = false; ui.game.showDex = false; }
        render();
      }
    } else if (action === 'mine-toggle-shop') {
      if (ui.game && ui.game.type === 'mining' && ui.game.phase === 'idle') {
        ui.game.showShop = !ui.game.showShop;
        if (ui.game.showShop) { ui.game.showMap = false; ui.game.showMarket = false; ui.game.showDex = false; }
        render();
      }
    } else if (action === 'mine-toggle-market') {
      if (ui.game && ui.game.type === 'mining' && ui.game.phase === 'idle') {
        ui.game.showMarket = !ui.game.showMarket;
        if (ui.game.showMarket) { ui.game.showMap = false; ui.game.showShop = false; ui.game.showDex = false; }
        render();
      }
    } else if (action === 'mine-toggle-dex') {
      if (ui.game && ui.game.type === 'mining') {
        ui.game.showDex = !ui.game.showDex;
        if (ui.game.showDex) { ui.game.showMap = false; ui.game.showShop = false; ui.game.showMarket = false; }
        render();
      }
    } else if (action === 'select-cave') {
      selectOrUnlockCave(el.dataset.id);
    } else if (action === 'buy-pickaxe') {
      buyOrEquipPickaxe(el.dataset.id);
    } else if (action === 'sell-ore-one') {
      const ore = (MiniGames.ORE_SPECIES || []).find(o => o.id === el.dataset.id);
      if (!ore) return;
      let earned = 0;
      Storage.mutateActiveProfile(p => {
        if (!p.oreBag) p.oreBag = {};
        const qty = p.oreBag[ore.id] || 0;
        if (qty > 0) {
          earned = qty * (ore.sellVal || 20);
          p.oreBag[ore.id] = 0;
          p.coins = getProfileCoins(p) + earned;
        }
      });
      if (earned > 0) { FX.play('coin'); showToast(`💰 ${ore.name} terjual! +${earned} 🪙 Koin!`); }
    } else if (action === 'sell-ore-all') {
      let earned = 0;
      Storage.mutateActiveProfile(p => {
        if (!p.oreBag) p.oreBag = {};
        (MiniGames.ORE_SPECIES || []).forEach(o => {
          const qty = p.oreBag[o.id] || 0;
          if (qty > 0) {
            earned += qty * (o.sellVal || 20);
            p.oreBag[o.id] = 0;
          }
        });
        if (earned > 0) p.coins = getProfileCoins(p) + earned;
      });
      if (earned > 0) { FX.play('coin'); FX.confetti(24); showToast(`💰 Semua permata terjual! +${earned} 🪙 Koin!`); }
    } else if (action === 'ans-fish') {
      answerFishingQuiz(Number(el.dataset.idx));
    } else if (action === 'fish-continue') {
      if (ui.game && ui.game.type === 'fishing') {
        ui.game.phase = 'idle';
        ui.game.hookedFish = null;
        ui.game.q = null;
        render();
      }
    } else if (action === 'fish-bank') {
      finishFishingGame();
    } else if (action === 'fish-toggle-shop') {
      if (ui.game && ui.game.type === 'fishing' && ui.game.phase === 'idle') {
        ui.game.showShop = !ui.game.showShop;
        if (ui.game.showShop) { ui.game.showDex = false; ui.game.showMap = false; ui.game.showMarket = false; }
        render();
      }
    } else if (action === 'buy-rod') {
      buyFishingRod(el.dataset.id);
    } else if (action === 'equip-rod') {
      equipFishingRod(el.dataset.id);
    } else if (action === 'open-achievements') {
      FX.play('tap');
      ui.modal = 'achievements';
      render();
    } else if (action === 'share-ach-png') {
      if (Avatar) {
        const prof = Storage.getActiveProfile();
        const achId = el.dataset.ach;
        const ach = achId ? Avatar.evaluateAchievements(prof).find(a => a.id === achId) : null;
        Avatar.downloadAchievementCard(prof, ach);
        FX.play('correct');
        showToast('🖼️ Kartu Achievement PNG berhasil diunduh! Siap share ke WA / IG Story!');
      }
    } else if (action === 'share-ach-wa') {
      const prof = Storage.getActiveProfile();
      const achId = el.dataset.ach;
      const ach = achId && Avatar ? Avatar.evaluateAchievements(prof).find(a => a.id === achId) : null;
      const txt = buildShareAchText(prof, ach);
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    } else if (action === 'share-ach-copy') {
      const prof = Storage.getActiveProfile();
      const txt = buildShareAchText(prof, null);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('📋 Teks Achievement disalin!'));
      } else {
        prompt('Salin teks Achievement:', txt);
      }
    } else if (action === 'open-avatar') {
      FX.play('tap');
      ui.avatarDraft = { ...getProfileAvatar(Storage.getActiveProfile()) };
      ui.modal = 'avatar';
      render();
    } else if (action === 'preview-bundle-set' && Avatar) {
      const b = (Avatar.BUNDLE_SETS || []).find(s => s.id === el.dataset.set);
      if (!b) return;
      const sheet = document.querySelector('.modal-sheet');
      const prevScroll = sheet ? sheet.scrollTop : 0;
      const base = ui.avatarDraft || getProfileAvatar(Storage.getActiveProfile());
      ui.avatarDraft = { ...base, ...b.preset };
      FX.play('tap');
      showToast(`👀 Mode Preview ${b.name}! Beli seharga 🪙 ${b.price.toLocaleString('id-ID')} Koin untuk menyimpan.`);
      const nextSheet = document.querySelector('.modal-sheet');
      if (nextSheet) nextSheet.scrollTop = prevScroll;
    } else if (action === 'equip-bundle-set' && Avatar) {
      const b = (Avatar.BUNDLE_SETS || []).find(s => s.id === el.dataset.set);
      if (!b) return;
      const prof = Storage.getActiveProfile();
      const sheet = document.querySelector('.modal-sheet');
      const prevScroll = sheet ? sheet.scrollTop : 0;
      const owned = Avatar.isSetOwned ? Avatar.isSetOwned(b.id, prof) : false;
      if (!owned) {
        const coins = getProfileCoins(prof);
        if (coins < b.price) {
          FX.play('wrong');
          showToast(`🪙 Koin belum cukup! ${b.name} seharga ${b.price.toLocaleString('id-ID')} Koin (koinmu: ${coins}). Klik 👀 Preview dulu yuk!`);
          return;
        }
        Storage.mutateActiveProfile(p => {
          p.coins = getProfileCoins(p) - b.price;
          if (!Array.isArray(p.ownedSets)) p.ownedSets = [];
          if (!p.ownedSets.includes(b.id)) p.ownedSets.push(b.id);
          if (!Array.isArray(p.ownedOutfits)) p.ownedOutfits = [];
          if (!p.ownedOutfits.includes(b.preset.outfit)) p.ownedOutfits.push(b.preset.outfit);
        });
        FX.play('levelup');
        FX.confetti(48);
        showToast(`🛍️ Berhasil membeli ${b.name} (-${b.price.toLocaleString('id-ID')} 🪙)!`);
      } else {
        FX.play('unlock');
        FX.confetti(24);
        showToast(`${b.emoji} ${b.name} terpasang! Klik Simpan untuk memakai.`);
      }
      const base = ui.avatarDraft || getProfileAvatar(Storage.getActiveProfile());
      ui.avatarDraft = { ...base, ...b.preset };
      render();
      const nextSheet = document.querySelector('.modal-sheet');
      if (nextSheet) nextSheet.scrollTop = prevScroll;
    } else if (action === 'av-set') {
      const prof = Storage.getActiveProfile();
      if (!ui.avatarDraft) ui.avatarDraft = { ...getProfileAvatar(prof) };
      const k = el.dataset.k;
      const v = el.dataset.v;
      const sheet = document.querySelector('.modal-sheet');
      const prevScroll = sheet ? sheet.scrollTop : 0;

      // Cek item bagian dari Bundle Mythic (Cesil / Garuda / Mutiara — beli 1× buka seluruh 4 item set!)
      const itemBundle = Avatar && Avatar.getItemSet ? Avatar.getItemSet(v) : null;
      if (itemBundle && !Avatar.isSetOwned(itemBundle.id, prof)) {
        const coins = getProfileCoins(prof);
        if (coins < itemBundle.price) {
          FX.play('wrong');
          showToast(`🔒 Bagian dari ${itemBundle.name} (🪙 ${itemBundle.price.toLocaleString('id-ID')} Koin • koinmu: ${coins}). Klik 👀 Preview untuk lihat dulu!`);
          return;
        }
        Storage.mutateActiveProfile(p => {
          p.coins = getProfileCoins(p) - itemBundle.price;
          if (!Array.isArray(p.ownedSets)) p.ownedSets = [];
          if (!p.ownedSets.includes(itemBundle.id)) p.ownedSets.push(itemBundle.id);
          if (!Array.isArray(p.ownedOutfits)) p.ownedOutfits = [];
          if (!p.ownedOutfits.includes(itemBundle.preset.outfit)) p.ownedOutfits.push(itemBundle.preset.outfit);
        });
        ui.avatarDraft[k] = v;
        FX.play('levelup');
        FX.confetti(44);
        showToast(`🛍️ Berhasil membeli ${itemBundle.name} (-${itemBundle.price.toLocaleString('id-ID')} 🪙)! Seluruh 4 item set kini terbuka!`);
        const nextSheet = document.querySelector('.modal-sheet');
        if (nextSheet) nextSheet.scrollTop = prevScroll;
        return;
      }

      if (Avatar && k === 'outfit') {
        const item = Avatar.OUTFITS.find(o => o.id === v);
        if (item && !Avatar.isCosmeticUnlocked(item, prof)) {
          // Paid Coin Costume purchase flow!
          if (item.price && item.price > 0) {
            const coins = getProfileCoins(prof);
            if (coins < item.price) {
              FX.play('wrong');
              showToast(`🪙 Koin belum cukup! Butuh ${item.price} Koin (koinmu: ${coins}). Main Mancing / Boss yuk!`);
              return;
            }
            Storage.mutateActiveProfile(p => {
              p.coins = getProfileCoins(p) - item.price;
              if (!Array.isArray(p.ownedOutfits)) p.ownedOutfits = [];
              if (!p.ownedOutfits.includes(item.id)) p.ownedOutfits.push(item.id);
            });
            ui.avatarDraft.outfit = item.id;
            FX.play('unlock');
            FX.confetti(28);
            showToast(`🛍️ Berhasil membeli & memakai ${item.name} (-${item.price} 🪙)!`);
            const nextSheet = document.querySelector('.modal-sheet');
            if (nextSheet) nextSheet.scrollTop = prevScroll;
            return;
          }
          FX.play('wrong');
          showToast('🔒 Kostum terkunci! Syarat: ' + item.unlockLabel);
          return;
        }
      }
      if (Avatar && k === 'aura') {
        const item = Avatar.AURAS.find(a => a.id === v);
        if (item && !Avatar.isCosmeticUnlocked(item, prof)) {
          FX.play('wrong');
          showToast('🔒 Effect terkunci! Syarat: ' + item.unlockLabel);
          return;
        }
      }
      ui.avatarDraft[k] = v;
      if (k === 'gender' && Avatar) {
        const accObj = Avatar.ACCESSORIES.find(a => a.id === ui.avatarDraft.acc);
        if (accObj && accObj.gender && accObj.gender !== v) {
          ui.avatarDraft.acc = 'none';
        }
        // Auto-switch hair strictly to chosen gender (zero cross-gender hair/hijab!)
        const validHair = Avatar.HAIR_STYLES.find(h => h.id === ui.avatarDraft.hair && h.gender === v);
        if (!validHair) {
          ui.avatarDraft.hair = v === 'female' ? 'long' : 'spiky';
        }
        const pairMap = {
          street_m: 'street_f', street_f: 'street_m',
          cesil_f: 'street_m',
          cpns_m: 'cpns_f', cpns_f: 'cpns_m',
          korpri_m: 'korpri_f', korpri_f: 'korpri_m',
          hoodie_m: 'cardigan_f', cardigan_f: 'hoodie_m',
          angler_m: 'angler_f', angler_f: 'angler_m',
          samurai_m: 'kimono_f', kimono_f: 'samurai_m',
          pilot_m: 'idol_f', idol_f: 'pilot_m',
          emperor_m: 'empress_f', empress_f: 'emperor_m',
          jas_m: 'kebaya_f', kebaya_f: 'jas_m',
          knight_m: 'valkyrie_f', valkyrie_f: 'knight_m',
          cyber_m: 'starlight_f', starlight_f: 'cyber_m'
        };
        const mapped = pairMap[ui.avatarDraft.outfit];
        const targetItem = mapped ? Avatar.OUTFITS.find(o => o.id === mapped && o.gender === v) : null;
        if (targetItem && Avatar.isCosmeticUnlocked(targetItem, prof)) {
          ui.avatarDraft.outfit = targetItem.id;
        } else {
          ui.avatarDraft.outfit = v === 'female' ? 'street_f' : 'street_m';
        }
      }
      FX.play('tap');
      render();
      const nextSheet = document.querySelector('.modal-sheet');
      if (nextSheet) nextSheet.scrollTop = prevScroll;
    } else if (action === 'set-web-theme') {
      if (!Avatar) return;
      const prof = Storage.getActiveProfile();
      const theme = Avatar.WEB_THEMES.find(t => t.id === el.dataset.id);
      if (!theme) return;
      if (!Avatar.isCosmeticUnlocked(theme, prof)) {
        FX.play('wrong');
        showToast('🔒 Tema terkunci! Syarat: ' + theme.unlockLabel);
        return;
      }
      Storage.mutateActiveProfile(p => { p.webTheme = theme.id; });
      applyWebTheme(Storage.getActiveProfile());
      FX.play('unlock');
      const sheet = document.querySelector('.modal-sheet');
      const prevScroll = sheet ? sheet.scrollTop : 0;
      showToast(`🌌 Tema Web "${theme.name}" aktif!`);
      const nextSheet = document.querySelector('.modal-sheet');
      if (nextSheet) nextSheet.scrollTop = prevScroll;
    } else if (action === 'av-random') {
      if (Avatar) {
        const prof = Storage.getActiveProfile();
        ui.avatarDraft = Avatar.randomAvatar(prof);
        FX.play('flip');
        const sheet = document.querySelector('.modal-sheet');
        const prevScroll = sheet ? sheet.scrollTop : 0;
        render();
        const nextSheet = document.querySelector('.modal-sheet');
        if (nextSheet) nextSheet.scrollTop = prevScroll;
      }
    } else if (action === 'av-save') {
      if (ui.avatarDraft) {
        const curProf = Storage.getActiveProfile();
        if (Avatar && Avatar.getItemSet) {
          const checkIds = [ui.avatarDraft.outfit, ui.avatarDraft.hair, ui.avatarDraft.acc, ui.avatarDraft.aura];
          for (const cid of checkIds) {
            const b = Avatar.getItemSet(cid);
            if (b && !Avatar.isSetOwned(b.id, curProf)) {
              FX.play('wrong');
              showToast(`🔒 Mode Preview! Beli dulu ${b.name} seharga 🪙 ${b.price.toLocaleString('id-ID')} Koin sebelum menyimpan.`);
              return;
            }
          }
        }
        Storage.mutateActiveProfile(prof => {
          prof.avatar = Avatar.normalizeAvatar(ui.avatarDraft);
        });
      }
      ui.modal = null;
      FX.play('correct');
      showToast('🎨 Karakter 3D tersimpan!');
    } else if (action === 'exit-game') {
      stopGameTimers();
      ui.game = null;
      render(true);
    } else if (action === 'export-json') {
      const blob = new Blob([Storage.exportAllJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cpns-master-backup-${Storage.todayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('File backup JSON berhasil diunduh!');
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'mat-search-input') {
      ui.matSearch = e.target.value;
      const cursor = e.target.selectionStart;
      render();
      const inp = document.getElementById('mat-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(cursor, cursor); }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'prac-subtopic') {
      ui.practiceConfig.subtopic = e.target.value;
      return;
    }
    if (e.target && e.target.id === 'local-mp3-input' && e.target.files && e.target.files.length > 0 && YT) {
      const res = YT.loadLocalFiles(e.target.files);
      if (!res.ok) { FX.play('wrong'); showToast(res.error); }
      else { FX.play('correct'); showToast(`📂 ${res.added} lagu ditambahkan & langsung diputar di dalam web!`); }
      return;
    }
    if (e.target && e.target.id === 'import-json-input' && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Storage.importAllJSON(reader.result);
          ui.modal = null;
          showToast('Data backup berhasil diimpor!');
        } catch (err) {
          showToast('Gagal impor: format file tidak valid');
        }
      };
      reader.readAsText(e.target.files[0]);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (ui.game && ui.game.type === 'fishing' && ui.game.phase === 'timing' && !ui.game.timingLocked && (e.code === 'Space' || e.key === 'Enter')) {
      e.preventDefault();
      lockFishingTiming();
      return;
    }
    if (ui.game && ui.game.type === 'mining' && ui.game.phase === 'timing' && !ui.game.timingLocked && (e.code === 'Space' || e.key === 'Enter')) {
      e.preventDefault();
      lockMiningTiming();
      return;
    }
    if (!ui.tryoutSession || ui.modal) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const key = e.key.toUpperCase();
    const map = { A: 0, B: 1, C: 2, D: 3, E: 4 };
    if (key in map) {
      const qid = ui.tryoutSession.questionIds[ui.tryoutSession.currentIndex];
      ui.tryoutSession.answers[qid] = map[key];
      saveActiveTryoutToProfile();
      render();
    } else if (e.key === 'ArrowRight' && ui.tryoutSession.currentIndex < ui.tryoutSession.questionIds.length - 1) {
      ui.tryoutSession.currentIndex++;
      render();
    } else if (e.key === 'ArrowLeft' && ui.tryoutSession.currentIndex > 0) {
      ui.tryoutSession.currentIndex--;
      render();
    }
  });

  // Listen for live Online / Offline transitions & auto-sync when back online
  window.addEventListener('online', () => {
    if (Cloud && Cloud.isConfigured()) {
      Cloud.syncProfile(Storage.getActiveProfile()).then(() => render()).catch(() => render());
    } else {
      render();
    }
  });
  window.addEventListener('offline', () => render());

  // Animated Opening Splash Screen controller (initialized FIRST so splash NEVER freezes!)
  (function initSplash() {
    const splash = document.getElementById('splash-screen');
    if (!splash) return;
    let dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add('hide');
      setTimeout(() => {
        if (splash.parentNode) splash.remove();
      }, 600);
    }
    splash.addEventListener('click', dismiss);
    setTimeout(dismiss, 1800);
  })();

  // Initial render (guarded so any unexpected error cannot freeze startup)
  try {
    render();
  } catch (err) {
    console.error('CPNS Master render error:', err);
  }
})();
