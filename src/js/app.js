(function () {
  const CPNS = window.CPNS;
  const Storage = CPNS.Storage;
  const Visuals = CPNS.Visuals;
  const MiniGames = CPNS.MiniGames;
  const FX = CPNS.FX || { isSoundOn: () => false, toggleSound: () => false, play: () => {}, confetti: () => {}, floatBadge: () => {} };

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

  function renderDualExplanation(q, statusLabel, isGood) {
    const fast = q.fastTip || 'Identifikasi kata kunci inti soal, eliminasi opsi ekstrem atau yang bertentangan dengan aturan dasar.';
    return `
      <div class="dual-explain-wrap">
        ${statusLabel ? `<div class="explain-status-head ${isGood ? 'explain-status-ok' : 'explain-status-bad'}">
          <span>${esc(statusLabel)}</span>
          <span style="font-size:.74rem;opacity:.85">Bandingkan 2 Cara</span>
        </div>` : ''}
        <div class="dual-cards-grid">
          <div class="fast-track-box">
            <div class="fast-track-title">⚡ JALAN CEPAT (TRIK CAT)</div>
            <div>${esc(fast)}</div>
          </div>
          <div class="normal-track-box">
            <div class="normal-track-title">📖 CARA NORMAL (LENGKAP)</div>
            <div>${esc(q.explanation)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCompanionStrip(mood, category, label, message) {
    return `
      <div class="companion-strip mood-${mood}">
        ${Visuals.companionMascotSVG(mood, category)}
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
    practiceConfig: { category: 'ALL', subtopic: 'ALL', count: 10, shuffle: true },
    practiceSession: null, // { questionIds, currentIndex, answers:{}, submitted:{} }
    // Material & Flashcard State
    matFilter: 'ALL',
    matSearch: '',
    openMaterialId: null,
    fcFilter: 'ALL',
    fcIndex: 0,
    fcFlipped: false,
    // Insight Calendar State
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    // Modals & Toast
    modal: null, // null | 'profile' | 'pgInfo' | 'confirmFinish'
    toastMsg: '',
    toastTimer: null,
    animateNext: true,
    // Arcade Mini Games state
    game: null // { type:'math'|'trap'|'matrix', ... }
  };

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

    if (pool.length === 0) {
      showToast('Belum ada soal di filter tersebut!');
      return;
    }

    if (cfg.shuffle) pool = shuffleArr(pool);
    const limit = cfg.count === 'ALL' ? pool.length : Math.min(pool.length, Number(cfg.count) || 10);
    const chosen = pool.slice(0, limit);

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
      if (earned >= 4) FX.floatBadge(`+${earned} Poin`, '#4ade80');
      Storage.recordActivity(prof, {
        questions: 1,
        minutes: 1,
        mood: earned >= 4 ? 'pink' : 'blue'
      });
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
    if (ui.tab === 'home') {
      return `<div class="topbar">
        <button class="topbar-profile-pill" data-action="open-profile" title="Ganti atau Tambah Profil Lokal">
          <span class="avatar-dot" style="background:${esc(prof.color)}">${esc(initials(prof.name))}</span>
          <span>${esc(prof.name)}</span>
          <span style="opacity:.55;font-size:.75rem">▾</span>
        </button>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="offline-chip" title="Semua soal & progres tersimpan 100% di perangkat"><span class="offline-dot"></span>Offline</span>
          <button class="icon-circle-btn" data-action="toggle-sound" title="Suara Efek UI">${FX.isSoundOn() ? '🔊' : '🔇'}</button>
          <button class="icon-circle-btn" data-action="open-profile" aria-label="Profil dan Backup">${ICONS.users}</button>
        </div>
      </div>`;
    }

    const titles = {
      tryout: ui.tryoutSession ? 'Ujian CAT SKD' : ui.viewingResult ? 'Hasil Tryout' : 'Simulasi Tryout CAT',
      learn: ui.learnSub === 'materials' ? 'Materi SKD 2026' : ui.learnSub === 'flashcards' ? 'Kartu Hafalan' : 'Latihan Soal',
      arcade: ui.game ? (ui.game.type === 'math' ? '⚡ Hitung Kilat' : ui.game.type === 'trap' ? '🔥 Benar / Jebakan' : '🧩 Tebak Matriks') : 'Arcade Mini Games',
      insight: 'Insight Progres'
    };

    return `<div class="topbar">
      <button class="icon-circle-btn" data-action="go-back" aria-label="Kembali">${ICONS.back}</button>
      <div class="topbar-title">${titles[ui.tab] || 'CPNS Master'}</div>
      <div style="display:flex;gap:7px">
        <button class="icon-circle-btn" data-action="toggle-sound" title="Suara Efek UI">${FX.isSoundOn() ? '🔊' : '🔇'}</button>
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

    return `
      <section class="hero-greeting">
        <h1>
          ${getGreeting()}, ${esc(prof.name)}!<br/>
          Kamu sudah menuntaskan <span class="hl-pill hl-peach">${sessionsCount} sesi belajar</span>
          dan membangun <span class="hl-pill hl-lavender">${streak} hari streak</span>.
        </h1>
      </section>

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
          <span class="routine-badge">30 Soal</span>
        </button>

        <button class="routine-card" data-action="quick-practice" data-cat="TIU">
          <div class="routine-left">
            <div class="routine-icon" style="background:#dbeafe">🧠</div>
            <div>
              <div class="routine-name">Latihan Cepat TIU 2026</div>
              <div class="routine-desc">Induktif, Silogisme, Numerik, Matriks</div>
            </div>
          </div>
          <span class="routine-badge">35 Soal</span>
        </button>

        <button class="routine-card" data-action="quick-practice" data-cat="TKP">
          <div class="routine-left">
            <div class="routine-icon" style="background:#fce7f3">🤝</div>
            <div>
              <div class="routine-name">Latihan Cepat TKP</div>
              <div class="routine-desc">Pelayanan, Adaptasi TIK, Anti Radikalisme</div>
            </div>
          </div>
          <span class="routine-badge">45 Soal</span>
        </button>

        <button class="routine-card" data-action="nav-tab" data-tab="arcade">
          <div class="routine-left">
            <div class="routine-icon" style="background:#fef08a">🎮</div>
            <div>
              <div class="routine-name">Arcade Mini Games CPNS</div>
              <div class="routine-desc">Hitung Kilat, Benar/Jebakan & Matriks 2026</div>
            </div>
          </div>
          <span class="routine-badge" style="background:#7c3aed">Main!</span>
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
    const subtopics = Array.from(new Set(
      ALL_QUESTIONS
        .filter(q => cfg.category === 'ALL' || q.category === cfg.category)
        .map(q => q.subtopic)
    ));

    return `
      <div class="app-narrow" style="max-width:640px">
        <div class="study-hero-banner">
          <div class="study-hero-copy">
            <span class="hl-pill hl-lavender" style="font-size:.74rem;margin-bottom:8px">✨ Mode Belajar Interaktif</span>
            <h2 style="font-family:var(--font-serif);font-size:1.45rem;margin-bottom:5px">Latihan Soal + Jalan Cepat</h2>
            <p style="font-size:.83rem;color:#d4d4d8">Urutan soal otomatis diacak, langsung dapat <strong>⚡ Jalan Cepat</strong> & <strong>📖 Cara Normal</strong> setelah menjawab!</p>
          </div>
          ${Visuals.studyTrioBannerSVG()}
        </div>

        <div class="dark-panel">

        <div style="margin-bottom:14px">
          <div style="font-size:.78rem;color:var(--text-muted);font-weight:700;margin-bottom:8px">1. Pilih Kategori</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            ${[
              ['ALL', 'Campuran (110)'],
              ['TWK', 'TWK (30)'],
              ['TIU', 'TIU (35)'],
              ['TKP', 'TKP (45)'],
              ['BOOKMARK', `⭐ Bookmark (${(prof.bookmarks || []).length})`],
              ['MISSED', `🎯 Pernah Salah (${(prof.missedIds || []).length})`]
            ].map(([val, lbl]) => `
              <button class="pkg-pill ${cfg.category === val ? 'active' : ''}" data-action="set-prac-cat" data-val="${val}">${lbl}</button>
            `).join('')}
          </div>
        </div>

        ${cfg.category !== 'BOOKMARK' && cfg.category !== 'MISSED' ? `
        <div style="margin-bottom:14px">
          <label style="font-size:.78rem;color:var(--text-muted);font-weight:700;display:block">2. Fokus Sub-topik (Kisi-Kisi 2026)</label>
          <select class="input-field" id="prac-subtopic">
            <option value="ALL">Semua Sub-topik</option>
            ${subtopics.map(st => `<option value="${esc(st)}" ${cfg.subtopic === st ? 'selected' : ''}>${esc(st)}</option>`).join('')}
          </select>
        </div>` : ''}

        <div style="margin-bottom:18px">
          <div style="font-size:.78rem;color:var(--text-muted);font-weight:700;margin-bottom:8px">3. Jumlah Soal</div>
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

  function renderMaterialsView(prof) {
    if (ui.openMaterialId) {
      const mat = CPNS.STUDY_MATERIALS.find(m => m.id === ui.openMaterialId);
      if (mat) {
        const isRead = (prof.readMaterials || []).includes(mat.id);
        const noteText = (prof.notes && prof.notes[mat.id]) || '';
        return `
          <div class="app-narrow">
            <button class="btn-soft-dark" style="margin-bottom:14px" data-action="close-material">← Semua Materi</button>
            <div class="q-card">
              <div class="q-meta-row">
                <span class="cat-badge cat-${mat.category}">${mat.category} • Modul ${mat.number}</span>
                <span class="subtopic-tag">⏱️ ${mat.duration}</span>
              </div>
              <h2 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:10px">${esc(mat.title)}</h2>
              <p style="color:#52525b;font-size:.93rem;margin-bottom:16px">${esc(mat.summary)}</p>

              <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
                ${mat.keyPoints.map(pt => `
                  <div style="background:#f4f4f6;padding:12px 14px;border-radius:14px;font-size:.9rem;line-height:1.6">• ${esc(pt)}</div>
                `).join('')}
              </div>

              ${mat.example ? `
              <div style="background:#ecfdf5;border:1.5px solid #a7f3d0;border-radius:18px;padding:15px 16px;margin-bottom:16px;color:#064e3b;font-size:.9rem;line-height:1.6">
                <strong style="display:block;margin-bottom:5px;color:#047857">🎯 Contoh Soal & Bedah Cepat</strong>
                <div style="margin-bottom:6px"><em>"${esc(mat.example.q)}"</em></div>
                <div><strong>Jawab:</strong> ${esc(mat.example.a)}</div>
              </div>` : ''}

              <div class="explanation-box" style="margin-top:0;margin-bottom:16px">
                <strong>⚡ Tips Cepat Ujian CAT</strong>
                ${esc(mat.tips)}
              </div>

              <div style="margin-bottom:16px">
                <label style="font-size:.82rem;font-weight:700;color:#52525b;display:block;margin-bottom:6px">📝 Catatan Pribadimu (Tersimpan Offline)</label>
                <textarea id="mat-note-input" rows="3" style="width:100%;padding:11px;border-radius:14px;border:1.5px solid #e4e4e7;font-size:.88rem" placeholder="Tulis rumus atau poin hafalanmu di sini...">${esc(noteText)}</textarea>
                <button class="btn-soft" style="margin-top:8px" data-action="save-note" data-id="${mat.id}">Simpan Catatan</button>
              </div>

              <div class="exam-actions-bar">
                <button class="${isRead ? 'btn-soft' : 'btn-dark'}" data-action="toggle-read" data-id="${mat.id}">
                  ${isRead ? '✅ Sudah Dipelajari' : 'Tandai Selesai Dipelajari'}
                </button>
                <button class="btn-accent" data-action="quick-practice" data-cat="${mat.category}">Latih Soal ${mat.category} →</button>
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
  function stopGameTimers() {
    if (gameInterval) { clearInterval(gameInterval); gameInterval = null; }
    if (gameNextTimeout) { clearTimeout(gameNextTimeout); gameNextTimeout = null; }
  }

  function saveGameHighScore(type, score, answered) {
    let isNewRecord = false;
    Storage.mutateActiveProfile(prof => {
      if (!prof.highScores) prof.highScores = { math: 0, trap: 0, matrix: 0 };
      if (score > (prof.highScores[type] || 0)) {
        prof.highScores[type] = score;
        isNewRecord = score > 0;
      }
      if (answered > 0) {
        Storage.recordActivity(prof, { sessions: 1, questions: answered, minutes: 1, mood: isNewRecord ? 'green' : 'pink' });
      }
    });
    return isNewRecord;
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

  function renderArcadeTab(state, prof) {
    if (ui.game) return renderActiveGame(prof);

    const hs = prof.highScores || { math: 0, trap: 0, matrix: 0 };
    const leaderboard = state.profiles.map(p => {
      const h = p.highScores || { math: 0, trap: 0, matrix: 0 };
      const total = (h.math || 0) + (h.trap || 0) + (h.matrix || 0);
      return { name: p.name, color: p.color, total, math: h.math || 0, trap: h.trap || 0, matrix: h.matrix || 0, active: p.id === prof.id };
    }).sort((a, b) => b.total - a.total);

    return `
      <div class="hero-greeting" style="margin-bottom:18px">
        <h1>
          Latih refleks SKD lewat <span class="hl-pill hl-peach">Mini Games</span>
          yang <span class="hl-pill hl-lavender">seru & cepat</span>!
        </h1>
      </div>

      <section class="arcade-grid">
        <div class="arcade-card arcade-orange" data-action="start-game-math" role="button" tabindex="0">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="arcade-highscore">🏆 Rekor: ${hs.math || 0}</span>
            <span style="font-size:1.5rem">⚡</span>
          </div>
          <div>
            <h3 style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:4px">Hitung Kilat & Deret</h3>
            <p style="font-size:.82rem;opacity:.92">60 detik Time Attack TIU Numerik tak terbatas! Pecahan istimewa, a²−b², deret & P vs Q dengan Combo ×5.</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:.76rem;font-weight:700;opacity:.9">TIU Numerik • Tak Terbatas</span>
            <span class="play-circle-dark" style="width:38px;height:38px">${ICONS.play}</span>
          </div>
        </div>

        <div class="arcade-card arcade-pink" data-action="start-game-trap" role="button" tabindex="0">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="arcade-highscore">🏆 Rekor: ${hs.trap || 0}</span>
            <span style="font-size:1.5rem">🔥</span>
          </div>
          <div>
            <h3 style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:4px">Benar atau Jebakan?</h3>
            <p style="font-size:.82rem;opacity:.92">3 Nyawa ❤️❤️❤️ • 9 detik per kartu! Tebak cepat fakta UUD 1945, EYD V, Silogisme & jebakan TKP.</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:.76rem;font-weight:700;opacity:.9">TWK + TIU + TKP</span>
            <span class="play-circle-dark" style="width:38px;height:38px">${ICONS.play}</span>
          </div>
        </div>

        <div class="arcade-card arcade-purple" data-action="start-game-matrix" role="button" tabindex="0">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="arcade-highscore">🏆 Rekor: ${hs.matrix || 0}</span>
            <span style="font-size:1.5rem">🧩</span>
          </div>
          <div>
            <h3 style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:4px">Tebak Matriks 2026</h3>
            <p style="font-size:.82rem;opacity:.92">Puzzle visual 3×3 khusus kisi-kisi BARU SKD 2026 (Penalaran Matriks)! Level makin tinggi makin seru.</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:.76rem;font-weight:700;opacity:.9">TIU Figural Baru 2026</span>
            <span class="play-circle-dark" style="width:38px;height:38px">${ICONS.play}</span>
          </div>
        </div>
      </section>

      <div class="dark-panel">
        <div class="section-head" style="margin-bottom:10px">
          <div class="section-title" style="font-size:1.05rem">🏆 Papan Rekor Lokal (Antar Profil)</div>
          <button class="section-link" data-action="open-profile">+ Tambah Teman</button>
        </div>
        ${leaderboard.map((row, i) => `
          <div class="leader-row" style="${row.active ? 'border:1px solid rgba(182,146,246,.45);background:#221e31' : ''}">
            <div style="display:flex;align-items:center;gap:10px">
              <strong style="width:22px;text-align:center;color:${i === 0 ? '#facc15' : '#a1a1aa'}">#${i + 1}</strong>
              <span class="avatar-dot" style="background:${esc(row.color)}">${esc(initials(row.name))}</span>
              <div>
                <div style="font-weight:700;font-size:.88rem">${esc(row.name)} ${row.active ? '<span style="font-size:.72rem;color:#c4b5fd">(Kamu)</span>' : ''}</div>
                <div style="font-size:.73rem;color:var(--text-muted)">⚡ ${row.math} • 🔥 ${row.trap} • 🧩 ${row.matrix}</div>
              </div>
            </div>
            <div style="font-family:var(--font-serif);font-size:1.15rem;font-weight:700;color:#fb923c">${row.total}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderActiveGame(prof) {
    const g = ui.game;
    if (g.over) {
      const replayAction = g.type === 'math' ? 'start-game-math' : g.type === 'trap' ? 'start-game-trap' : 'start-game-matrix';
      return `
        <div class="dark-panel app-narrow" style="text-align:center;padding:28px 20px">
          <div style="margin-bottom:12px">${Visuals.faceBadge(g.newRecord ? 'green' : 'pink', 72)}</div>
          ${g.newRecord ? `<div style="margin-bottom:8px"><span class="hl-pill hl-peach">🎉 REKOR BARU!</span></div>` : ''}
          <h2 style="font-family:var(--font-serif);font-size:1.75rem;margin-bottom:6px">Skor Akhir: ${g.score}</h2>
          <p style="color:var(--text-muted);font-size:.9rem;margin-bottom:18px">
            ${g.type === 'math' ? `Benar ${g.correct} dari ${g.total} soal • Combo Tertinggi ×${g.maxStreak}`
              : g.type === 'trap' ? `Menjawab ${g.answered} kartu • Combo Tertinggi ${g.maxStreak}`
              : `Menyelesaikan ${g.solved} puzzle matriks • Mencapai Level ${g.level}`}
          </p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn-white" data-action="exit-game">← Pilih Game Lain</button>
            <button class="btn-accent" data-action="${replayAction}">Main Lagi ↻</button>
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

          <div class="math-prompt-box">
            <div style="margin-bottom:10px"><span class="hl-pill hl-lavender" style="font-size:.75rem">${esc(g.q.tag)}</span></div>
            <div class="math-prompt-text">${esc(g.q.prompt)}</div>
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

        <div class="dark-panel" style="text-align:center">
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

  // ==================== INSIGHT / ANALYTICS TAB (Matches Right Reference Screen!) ====================
  function renderInsightTab(prof) {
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
        <div class="modal-sheet" onclick="event.stopPropagation()">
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
        <div class="modal-sheet" onclick="event.stopPropagation()">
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

    if (ui.modal === 'profile') {
      const colors = ['#b692f6', '#fb923c', '#f472b6', '#38bdf8', '#4ade80'];
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h3 style="font-family:var(--font-serif);font-size:1.35rem">Profil Lokal & Offline</h3>
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:14px">Beberapa orang bisa belajar di perangkat ini dengan progres masing-masing secara offline.</p>

          <div style="margin-bottom:16px">
            ${state.profiles.map(p => `
              <div class="profile-item ${p.id === prof.id ? 'active' : ''}">
                <div style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1" data-action="switch-profile" data-id="${p.id}">
                  <span class="avatar-dot" style="background:${esc(p.color)}">${esc(initials(p.name))}</span>
                  <div>
                    <div style="font-weight:700;font-size:.9rem">${esc(p.name)} ${p.id === prof.id ? '<span style="font-size:.72rem;color:#c4b5fd">(Aktif)</span>' : ''}</div>
                    <div style="font-size:.75rem;color:var(--text-muted)">${esc(p.target)} • ${p.tryouts.length} Tryout</div>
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

    if (ui.modal === 'about') {
      return `<div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" style="text-align:center" onclick="event.stopPropagation()">
          <div style="display:flex;justify-content:flex-end;margin-bottom:4px">
            <button class="icon-circle-btn" style="width:34px;height:34px" data-action="close-modal">✕</button>
          </div>
          <div style="display:flex;justify-content:center;margin-bottom:10px">
            ${Visuals.companionMascotSVG('happy', 'TWK')}
          </div>
          <span class="hl-pill hl-lavender" style="font-size:.73rem;margin-bottom:8px">CPNS Master 2026 • SKD Offline</span>
          <h3 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:4px">Heru Abilerdo</h3>
          <p style="font-size:.82rem;color:var(--text-muted);margin-bottom:16px">Pembuat & Pengembang Aplikasi</p>

          <div style="background:#161618;border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:15px 16px;margin-bottom:16px;font-size:.85rem;color:#d4d4d8;line-height:1.6">
            Aplikasi belajar, Tryout CAT, dan Mini Games persiapan <strong style="color:#fff">SKD CPNS 2026</strong> (Kepmen PANRB 674/2026) yang ringan, interaktif, dan 100% bisa digunakan secara offline.
          </div>

          <div style="display:flex;flex-direction:column;gap:10px">
            <a class="ig-btn" href="https://instagram.com/heruabilerd" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              Instagram @heruabilerd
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

    const shouldAnim = withAnim === true || ui.animateNext;
    ui.animateNext = false;

    let content = '';
    if (ui.tab === 'home') content = renderHome(prof);
    else if (ui.tab === 'tryout') content = renderTryoutTab(prof);
    else if (ui.tab === 'learn') content = renderLearnTab(prof);
    else if (ui.tab === 'arcade') content = renderArcadeTab(state, prof);
    else if (ui.tab === 'insight') content = renderInsightTab(prof);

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
    } else if (action === 'open-profile') {
      ui.modal = 'profile';
      render();
    } else if (action === 'open-about') {
      FX.play('tap');
      ui.modal = 'about';
      render();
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
      startPractice({ category: el.dataset.cat, subtopic: 'ALL', count: 10, shuffle: true });
    } else if (action === 'practice-subtopic') {
      startPractice({ category: el.dataset.cat, subtopic: el.dataset.sub, count: 'ALL', shuffle: true });
    } else if (action === 'set-prac-cat') {
      ui.practiceConfig.category = el.dataset.val;
      ui.practiceConfig.subtopic = 'ALL';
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render(true);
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
      showToast(on ? '🔊 Suara UI aktif' : '🔇 Suara UI dimatikan');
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

  // Initial render
  render();

  // Animated Opening Splash Screen controller (auto dismiss in 2.0s or tap to skip)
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
    setTimeout(dismiss, 2050);
  })();
})();
