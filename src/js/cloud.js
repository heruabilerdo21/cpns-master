window.CPNS = window.CPNS || {};

(function () {
  // =========================================================================
  // KONFIGURASI SUPABASE (OPSIONAL — UNTUK LEADERBOARD ONLINE ANTAR-HP!)
  // Isi URL & Anon Key proyek Supabase gratis kamu di sini sebelum upload ke
  // GitHub Pages / Netlify agar SEMUA teman otomatis terhubung ke Cloud!
  // =========================================================================
  const DEFAULT_CLOUD_CONFIG = {
    url: '',      // contoh: 'https://abcdefg.supabase.co'
    anonKey: ''   // contoh: 'eyJhbGciOiJIUzI1NiIsInR5cCI6...'
  };

  const CFG_KEY = 'cpns_master_cloud_cfg_v1';
  const CACHE_BOARD_KEY = 'cpns_master_cloud_board_cache_v1';
  const FRIEND_CARDS_KEY = 'cpns_master_imported_friends_v1';

  function getConfig() {
    if (DEFAULT_CLOUD_CONFIG.url && DEFAULT_CLOUD_CONFIG.anonKey) {
      return {
        url: DEFAULT_CLOUD_CONFIG.url.replace(/\/+$/, ''),
        anonKey: DEFAULT_CLOUD_CONFIG.anonKey.trim(),
        fromCode: true
      };
    }
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.url && parsed.anonKey) {
          return { url: parsed.url.replace(/\/+$/, ''), anonKey: parsed.anonKey.trim(), fromCode: false };
        }
      }
    } catch (e) {}
    return { url: '', anonKey: '', fromCode: false };
  }

  function saveConfig(url, anonKey) {
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify({
        url: (url || '').trim().replace(/\/+$/, ''),
        anonKey: (anonKey || '').trim()
      }));
    } catch (e) {}
  }

  function isConfigured() {
    const c = getConfig();
    return !!(c.url && c.anonKey);
  }

  function isOnline() {
    return typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  }

  function computeProfileSnapshot(prof) {
    const hs = prof.highScores || {};
    const arcadeTotal = (hs.math || 0) + (hs.trap || 0) + (hs.matrix || 0) +
      (hs.typo || 0) + (hs.tkp5 || 0) + (hs.memory || 0) +
      (hs.boss || 0) + (hs.logic || 0) + (hs.fishing || 0);

    // Best normalized Tryout (scale to 550 if medium/quick, prefer full/passed)
    let bestTryout = 0, bestTwk = 0, bestTiu = 0, bestTkp = 0, passedPg = false;
    (prof.tryouts || []).forEach(t => {
      const scaled = t.maxTotal ? Math.round((t.totalScore / t.maxTotal) * 550) : t.totalScore;
      if (scaled > bestTryout || (scaled === bestTryout && t.passedAll && !passedPg)) {
        bestTryout = scaled;
        bestTwk = t.scores ? (t.scores.TWK || 0) : 0;
        bestTiu = t.scores ? (t.scores.TIU || 0) : 0;
        bestTkp = t.scores ? (t.scores.TKP || 0) : 0;
        passedPg = !!t.passedAll;
      }
    });

    return {
      profile_key: prof.id,
      name: (prof.name || 'Pejuang NIP').slice(0, 40),
      target: (prof.target || 'CPNS 2026 Umum').slice(0, 50),
      color: prof.color || '#b692f6',
      group_code: ((prof.groupCode || 'UMUM').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '') || 'UMUM').slice(0, 20),
      best_tryout: bestTryout,
      best_twk: bestTwk,
      best_tiu: bestTiu,
      best_tkp: bestTkp,
      passed_pg: passedPg,
      arcade_total: arcadeTotal,
      arcade_math: hs.math || 0,
      arcade_trap: hs.trap || 0,
      arcade_matrix: hs.matrix || 0,
      updated_at: new Date().toISOString()
    };
  }

  async function syncProfile(prof) {
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey || !isOnline()) {
      return { ok: false, reason: !cfg.url ? 'not_configured' : 'offline' };
    }
    const payload = computeProfileSnapshot(prof);
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_scores?on_conflict=profile_key`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': cfg.anonKey,
          'Authorization': `Bearer ${cfg.anonKey}`,
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const txt = await res.text().catch(() => '');
        return { ok: false, reason: 'http_' + res.status, detail: txt };
      }
      return { ok: true, payload };
    } catch (e) {
      return { ok: false, reason: 'network' };
    }
  }

  async function fetchLeaderboard(groupCode) {
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      return { ok: false, items: getCachedBoard(), source: 'not_configured' };
    }
    if (!isOnline()) {
      return { ok: false, items: getCachedBoard(), source: 'offline_cache' };
    }
    try {
      const filter = groupCode && groupCode !== 'ALL'
        ? `&group_code=eq.${encodeURIComponent(groupCode.toUpperCase())}`
        : '';
      const url = `${cfg.url}/rest/v1/cpns_scores?select=*${filter}&order=best_tryout.desc,arcade_total.desc&limit=50`;
      const res = await fetch(url, {
        headers: {
          'apikey': cfg.anonKey,
          'Authorization': `Bearer ${cfg.anonKey}`
        }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      try { localStorage.setItem(CACHE_BOARD_KEY, JSON.stringify(data)); } catch (e) {}
      return { ok: true, items: Array.isArray(data) ? data : [], source: 'online' };
    } catch (e) {
      return { ok: false, items: getCachedBoard(), source: 'offline_cache' };
    }
  }

  function getCachedBoard() {
    try {
      const raw = localStorage.getItem(CACHE_BOARD_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  // ==================== OFFLINE FRIEND SCORE CODE (TANPA SERVER!) ====================
  function encodeScoreCode(prof) {
    const s = computeProfileSnapshot(prof);
    const compact = {
      k: s.profile_key,
      n: s.name,
      c: s.color,
      g: s.group_code,
      to: s.best_tryout,
      tw: s.best_twk,
      ti: s.best_tiu,
      tk: s.best_tkp,
      pg: s.passed_pg ? 1 : 0,
      ar: s.arcade_total,
      m: s.arcade_math,
      tr: s.arcade_trap,
      mx: s.arcade_matrix
    };
    const json = JSON.stringify(compact);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return 'CPNS26-' + b64;
  }

  function decodeScoreCode(codeStr) {
    const clean = (codeStr || '').trim();
    const match = clean.match(/CPNS26-([A-Za-z0-9+/=]+)/);
    if (!match) throw new Error('Kode skor tidak valid.');
    const json = decodeURIComponent(escape(atob(match[1])));
    const d = JSON.parse(json);
    if (!d || !d.n) throw new Error('Data skor tidak lengkap.');
    return {
      profile_key: d.k || ('fr_' + Date.now()),
      name: String(d.n).slice(0, 40),
      color: d.c || '#38bdf8',
      group_code: d.g || 'UMUM',
      best_tryout: Number(d.to) || 0,
      best_twk: Number(d.tw) || 0,
      best_tiu: Number(d.ti) || 0,
      best_tkp: Number(d.tk) || 0,
      passed_pg: !!d.pg,
      arcade_total: Number(d.ar) || 0,
      arcade_math: Number(d.m) || 0,
      arcade_trap: Number(d.tr) || 0,
      arcade_matrix: Number(d.mx) || 0,
      updated_at: new Date().toISOString()
    };
  }

  function getImportedFriends() {
    try {
      const raw = localStorage.getItem(FRIEND_CARDS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function addImportedFriend(codeStr) {
    const item = decodeScoreCode(codeStr);
    const list = getImportedFriends().filter(f => f.profile_key !== item.profile_key);
    list.push(item);
    try { localStorage.setItem(FRIEND_CARDS_KEY, JSON.stringify(list)); } catch (e) {}
    return item;
  }

  window.CPNS.Cloud = {
    getConfig,
    saveConfig,
    isConfigured,
    isOnline,
    computeProfileSnapshot,
    syncProfile,
    fetchLeaderboard,
    getCachedBoard,
    encodeScoreCode,
    getImportedFriends,
    addImportedFriend
  };
})();
