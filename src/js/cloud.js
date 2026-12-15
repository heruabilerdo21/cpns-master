window.CPNS = window.CPNS || {};

(function () {
  // =========================================================================
  // KONFIGURASI SUPABASE RESMI (ANTI-HACK AUTH + TEMAN + VS ONLINE 1v1!)
  // Isi URL & Anon Key proyek Supabase gratis kamu di sini sebelum upload ke
  // GitHub Pages agar SEMUA pengguna otomatis bisa Daftar/Login Aman,
  // Tambah Teman, & Main VS Online 1v1!
  // =========================================================================
  const DEFAULT_CLOUD_CONFIG = {
    url: 'https://yhkpqpryzsjjsdlwdett.supabase.co',
    anonKey: 'sb_publishable_bOOO2AQeFYTy_qwYBlUNYw_dOFS19J3'
  };

  const CFG_KEY = 'cpns_master_cloud_cfg_v1';
  const CACHE_BOARD_KEY = 'cpns_master_cloud_board_cache_v1';
  const FRIEND_CARDS_KEY = 'cpns_master_imported_friends_v1';
  const AUTH_SESSION_KEY = 'cpns_master_auth_session_v2';

  let autoSyncTimer = null;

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

  // ==================== SUPABASE OFFICIAL AUTH (JWT + BCRYPT + GOOGLE OAUTH) ====================
  function makeFriendCode(seedStr) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let h = 2166136261;
    const s = String(seedStr || Math.random());
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    let out = '';
    for (let i = 0; i < 5; i++) {
      h = Math.imul(h ^ (i * 97 + 13), 16777619);
      out += alphabet[(h >>> 0) % alphabet.length];
    }
    return 'CPNS-' + out;
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(AUTH_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(sess) {
    try {
      if (!sess) localStorage.removeItem(AUTH_SESSION_KEY);
      else localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sess));
    } catch (e) {}
  }

  function authHeaders(accessToken) {
    const cfg = getConfig();
    const h = {
      'Content-Type': 'application/json',
      'apikey': cfg.anonKey
    };
    if (accessToken) {
      h['Authorization'] = `Bearer ${accessToken}`;
    } else if (cfg.anonKey && cfg.anonKey.startsWith('eyJ')) {
      h['Authorization'] = `Bearer ${cfg.anonKey}`;
    }
    return h;
  }

  async function ensureFreshToken() {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.accessToken || !cfg.url || !cfg.anonKey) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (sess.expiresAt && sess.expiresAt - nowSec > 90) {
      return sess.accessToken;
    }
    if (!sess.refreshToken || !isOnline()) return sess.accessToken;
    try {
      const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': cfg.anonKey },
        body: JSON.stringify({ refresh_token: sess.refreshToken })
      });
      if (!res.ok) return sess.accessToken;
      const data = await res.json();
      if (data && data.access_token) {
        sess.accessToken = data.access_token;
        if (data.refresh_token) sess.refreshToken = data.refresh_token;
        sess.expiresAt = Math.floor(Date.now() / 1000) + (data.expires_in || 3600);
        saveSession(sess);
        return sess.accessToken;
      }
    } catch (e) {}
    return sess.accessToken;
  }

  // Handle Google OAuth redirect hash (#access_token=...&refresh_token=...) automatically!
  async function handleOAuthCallback() {
    if (typeof window === 'undefined' || !window.location || !window.location.hash) return null;
    const hash = window.location.hash;
    if (!hash.includes('access_token=')) return null;
    const params = new URLSearchParams(hash.replace(/^#/, ''));
    const accessToken = params.get('access_token');
    const refreshToken = params.get('refresh_token') || '';
    const expiresIn = Number(params.get('expires_in')) || 3600;
    if (!accessToken) return null;

    // Bersihkan token sensitif dari URL bar secepatnya!
    try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}

    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) return null;
    try {
      const res = await fetch(`${cfg.url}/auth/v1/user`, {
        headers: { 'apikey': cfg.anonKey, 'Authorization': `Bearer ${accessToken}` }
      });
      if (!res.ok) return null;
      const user = await res.json();
      const email = (user && user.email) || '';
      const userId = (user && user.id) || '';
      const displayName = (user && user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || (email ? email.split('@')[0] : 'Pejuang NIP');
      const sess = {
        userId,
        email,
        username: email ? email.split('@')[0] : displayName,
        friendCode: makeFriendCode(userId),
        provider: 'google',
        mode: 'cloud',
        accessToken,
        refreshToken,
        expiresAt: Math.floor(Date.now() / 1000) + expiresIn,
        lastSyncAt: new Date().toISOString()
      };
      saveSession(sess);
      return sess;
    } catch (e) {
      return null;
    }
  }

  function startGoogleLogin() {
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      return { ok: false, error: 'Hubungkan Supabase dulu di ⚙️ Atur Cloud untuk mengaktifkan Login Google!' };
    }
    if (!location.protocol.startsWith('http')) {
      return { ok: false, error: 'Login Google hanya aktif di versi web online (https://). Buka link GitHub Pages kamu!' };
    }
    const redirectTo = encodeURIComponent(window.location.origin + window.location.pathname);
    window.location.href = `${cfg.url}/auth/v1/authorize?provider=google&redirect_to=${redirectTo}`;
    return { ok: true };
  }

  async function signUpEmail(emailRaw, password, displayName, currentProf) {
    const email = String(emailRaw || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: 'Masukkan alamat email yang valid (contoh: nama@gmail.com).' };
    }
    if (!password || String(password).length < 6) {
      return { ok: false, error: 'Password minimal 6 karakter demi keamanan akunmu!' };
    }
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      return { ok: false, error: 'Server Cloud Supabase belum dihubungkan. Klik ⚙️ Atur Cloud di bawah, atau simpan Kunci Pemulihan AKUN26!' };
    }
    if (!isOnline()) {
      return { ok: false, error: 'Sedang offline. Aktifkan internet untuk mendaftar akun aman.' };
    }
    try {
      const res = await fetch(`${cfg.url}/auth/v1/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': cfg.anonKey },
        body: JSON.stringify({
          email,
          password,
          data: { full_name: (displayName || (currentProf && currentProf.name) || email.split('@')[0]).slice(0, 40) }
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data.msg || data.error_description || data.message || 'Gagal mendaftar.';
        if (/already registered/i.test(msg)) return { ok: false, error: 'Email ini sudah terdaftar! Silakan pilih tab Masuk (Login).' };
        return { ok: false, error: msg };
      }
      // Jika Email Confirmation diaktifkan di Supabase, access_token mungkin null sampai user klik link email
      const accessToken = data.access_token || (data.session && data.session.access_token) || '';
      const refreshToken = data.refresh_token || (data.session && data.session.refresh_token) || '';
      const user = data.user || (data.session && data.session.user) || {};
      if (!accessToken) {
        return {
          ok: true,
          needConfirm: true,
          message: `📧 Pendaftaran berhasil! Cek inbox/spam email ${email} untuk klik link verifikasi, lalu silakan Masuk (Login).`
        };
      }
      const sess = {
        userId: user.id,
        email,
        username: email.split('@')[0],
        friendCode: makeFriendCode(user.id),
        provider: 'email',
        mode: 'cloud',
        accessToken,
        refreshToken,
        expiresAt: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        lastSyncAt: new Date().toISOString()
      };
      saveSession(sess);
      if (currentProf) {
        const copy = JSON.parse(JSON.stringify(currentProf));
        if (displayName) copy.name = displayName.trim().slice(0, 40);
        copy.accountUserId = user.id;
        copy.accountEmail = email;
        copy.friendCode = sess.friendCode;
        await saveAccountToCloud(copy);
      }
      return { ok: true, session: sess };
    } catch (e) {
      return { ok: false, error: 'Koneksi gagal saat mendaftar. Periksa internet & konfigurasi Supabase.' };
    }
  }

  async function signInEmail(emailRaw, password) {
    const email = String(emailRaw || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: 'Masukkan alamat email yang valid.' };
    }
    if (!password || String(password).length < 6) {
      return { ok: false, error: 'Password minimal 6 karakter.' };
    }
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      return { ok: false, error: 'Server Cloud Supabase belum dihubungkan. Klik ⚙️ Atur Cloud di bawah!' };
    }
    if (!isOnline()) {
      return { ok: false, error: 'Sedang offline. Sambungkan internet untuk Login.' };
    }
    try {
      const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': cfg.anonKey },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.access_token) {
        const msg = data.error_description || data.msg || data.message || 'Email atau password salah!';
        if (/invalid login/i.test(msg)) return { ok: false, error: 'Email atau password salah! Periksa lagi ya.' };
        if (/not confirmed/i.test(msg)) return { ok: false, error: 'Email belum diverifikasi! Cek inbox/spam emailmu dulu.' };
        return { ok: false, error: msg };
      }
      const user = data.user || {};
      const sess = {
        userId: user.id,
        email,
        username: email.split('@')[0],
        friendCode: makeFriendCode(user.id),
        provider: 'email',
        mode: 'cloud',
        accessToken: data.access_token,
        refreshToken: data.refresh_token || '',
        expiresAt: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        lastSyncAt: new Date().toISOString()
      };
      saveSession(sess);
      const pulled = await pullAccountFromCloud();
      return { ok: true, session: sess, profile: pulled.ok ? pulled.profile : null };
    } catch (e) {
      return { ok: false, error: 'Koneksi gagal saat login. Cek internetmu.' };
    }
  }

  async function requestPasswordReset(emailRaw) {
    const email = String(emailRaw || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: 'Masukkan email akunmu terlebih dahulu!' };
    }
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey || !isOnline()) {
      return { ok: false, error: 'Server Cloud belum terhubung atau sedang offline.' };
    }
    try {
      const res = await fetch(`${cfg.url}/auth/v1/recover`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': cfg.anonKey },
        body: JSON.stringify({ email })
      });
      if (!res.ok) return { ok: false, error: 'Gagal mengirim link reset password. Tunggu beberapa menit lalu coba lagi.' };
      return { ok: true, message: `📧 Link reset password sudah dikirim ke ${email}! Cek inbox atau folder spam.` };
    } catch (e) {
      return { ok: false, error: 'Gagal menghubungi server.' };
    }
  }

  async function logoutAccount() {
    const sess = getSession();
    const cfg = getConfig();
    if (sess && sess.accessToken && cfg.url && cfg.anonKey && isOnline()) {
      fetch(`${cfg.url}/auth/v1/logout`, {
        method: 'POST',
        headers: authHeaders(sess.accessToken)
      }).catch(() => {});
    }
    saveSession(null);
  }

  // ==================== CLOUD SAVE (PRIVAT RLS) + PUBLIC FRIEND PROFILE ====================
  async function saveAccountToCloud(prof) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !prof || !cfg.url || !cfg.anonKey || !isOnline()) {
      return { ok: false, reason: !sess ? 'no_session' : !cfg.url ? 'not_configured' : 'offline' };
    }
    const token = await ensureFreshToken();
    if (!token) return { ok: false, reason: 'no_token' };

    const profCopy = JSON.parse(JSON.stringify(prof));
    profCopy.accountUserId = sess.userId;
    profCopy.friendCode = sess.friendCode || makeFriendCode(sess.userId);
    const snap = computeProfileSnapshot(profCopy);
    const rpg = window.CPNS && window.CPNS.Avatar ? window.CPNS.Avatar.getRpgProgress(profCopy) : { level: 1 };

    try {
      // 1. Simpan seluruh progres ke tabel PRIVAT (hanya auth.uid() = user_id yang bisa akses!)
      const r1 = await fetch(`${cfg.url}/rest/v1/cpns_user_saves?on_conflict=user_id`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), { 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify({
          user_id: sess.userId,
          profile_json: profCopy,
          updated_at: new Date().toISOString()
        })
      });
      if (!r1.ok) {
        return { ok: false, error: `Gagal simpan Cloud (${r1.status}). Pastikan SQL terbaru sudah dijalankan di Supabase.` };
      }

      // 2. Perbarui profil publik AMAN (tanpa email!) untuk fitur Tambah Teman & VS Online
      await fetch(`${cfg.url}/rest/v1/cpns_profiles?on_conflict=user_id`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), { 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify({
          user_id: sess.userId,
          friend_code: profCopy.friendCode,
          nickname: (profCopy.name || sess.username || 'Pejuang NIP').slice(0, 40),
          target: (profCopy.target || 'CPNS 2026 Umum').slice(0, 50),
          avatar_json: profCopy.avatar || null,
          rpg_level: rpg.level || 1,
          best_tryout: snap.best_tryout,
          arcade_total: snap.arcade_total,
          online_wins: profCopy.onlineWins || 0,
          updated_at: new Date().toISOString()
        })
      }).catch(() => {});

      // 3. Sinkronkan juga papan skor
      syncProfile(profCopy).catch(() => {});

      sess.lastSyncAt = new Date().toISOString();
      saveSession(sess);
      return { ok: true, mode: 'cloud', updatedAt: sess.lastSyncAt };
    } catch (e) {
      return { ok: false, error: 'Gagal terhubung ke Cloud.' };
    }
  }

  async function pullAccountFromCloud() {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !cfg.anonKey || !isOnline()) {
      return { ok: false, error: 'Belum login atau sedang offline.' };
    }
    const token = await ensureFreshToken();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_user_saves?user_id=eq.${encodeURIComponent(sess.userId)}&select=profile_json,updated_at`, {
        headers: authHeaders(token)
      });
      if (!res.ok) return { ok: false, error: `Gagal memuat Cloud (${res.status}).` };
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0 && rows[0].profile_json && rows[0].profile_json.name) {
        sess.lastSyncAt = rows[0].updated_at || new Date().toISOString();
        saveSession(sess);
        return { ok: true, profile: rows[0].profile_json, updatedAt: sess.lastSyncAt };
      }
      return { ok: false, empty: true, error: 'Belum ada data tersimpan di Cloud untuk akun ini.' };
    } catch (e) {
      return { ok: false, error: 'Gagal menghubungi Cloud.' };
    }
  }

  function scheduleAutoSync(prof) {
    const sess = getSession();
    if (!sess || !sess.userId || !prof) return;
    clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(() => {
      saveAccountToCloud(prof).catch(() => {});
    }, 2400);
  }

  // ==================== FITUR TAMBAH TEMAN (ADD / ACCEPT / LIST / REMOVE) ====================
  async function sendFriendRequest(codeOrNick) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId) return { ok: false, error: 'Silakan Login akun terlebih dahulu untuk menambah teman!' };
    if (!cfg.url || !cfg.anonKey || !isOnline()) return { ok: false, error: 'Harus online & terhubung ke Supabase untuk menambah teman.' };
    const q = String(codeOrNick || '').trim();
    if (q.length < 3) return { ok: false, error: 'Masukkan Kode Teman (misal CPNS-7K4M9) atau nama teman.' };

    const token = await ensureFreshToken();
    try {
      const upper = q.toUpperCase();
      const filter = upper.startsWith('CPNS-')
        ? `friend_code=eq.${encodeURIComponent(upper)}`
        : `nickname=ilike.${encodeURIComponent('*' + q + '*')}`;
      const rFind = await fetch(`${cfg.url}/rest/v1/cpns_profiles?${filter}&select=*&limit=5`, {
        headers: authHeaders(token)
      });
      const found = await rFind.json();
      if (!Array.isArray(found) || found.length === 0) {
        return { ok: false, error: `Teman "${q}" tidak ditemukan! Pastikan temanmu sudah Login & simpan akun.` };
      }
      const target = found.find(x => x.user_id !== sess.userId);
      if (!target) return { ok: false, error: 'Itu kode akunmu sendiri! 😅' };

      const rIns = await fetch(`${cfg.url}/rest/v1/cpns_friendships`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), { 'Prefer': 'return=representation' }),
        body: JSON.stringify({
          requester_id: sess.userId,
          addressee_id: target.user_id,
          status: 'pending'
        })
      });
      if (!rIns.ok) {
        const txt = await rIns.text().catch(() => '');
        if (txt.includes('duplicate') || rIns.status === 409) {
          return { ok: false, error: `Permintaan pertemanan dengan ${target.nickname} sudah pernah dikirim!` };
        }
        return { ok: false, error: 'Gagal mengirim permintaan teman.' };
      }
      return { ok: true, target };
    } catch (e) {
      return { ok: false, error: 'Gagal terhubung ke server teman.' };
    }
  }

  async function fetchFriendsData() {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !cfg.anonKey || !isOnline()) {
      return { ok: false, accepted: [], incoming: [], outgoing: [] };
    }
    const token = await ensureFreshToken();
    try {
      const uid = encodeURIComponent(sess.userId);
      const rF = await fetch(`${cfg.url}/rest/v1/cpns_friendships?or=(requester_id.eq.${uid},addressee_id.eq.${uid})&select=*`, {
        headers: authHeaders(token)
      });
      if (!rF.ok) return { ok: false, accepted: [], incoming: [], outgoing: [] };
      const rows = await rF.json();
      if (!Array.isArray(rows) || rows.length === 0) {
        return { ok: true, accepted: [], incoming: [], outgoing: [] };
      }

      const otherIds = Array.from(new Set(rows.map(r => r.requester_id === sess.userId ? r.addressee_id : r.requester_id)));
      const inList = otherIds.map(id => encodeURIComponent(id)).join(',');
      const rP = await fetch(`${cfg.url}/rest/v1/cpns_profiles?user_id=in.(${inList})&select=*`, {
        headers: authHeaders(token)
      });
      const profs = rP.ok ? await rP.json() : [];
      const pMap = {};
      (Array.isArray(profs) ? profs : []).forEach(p => { pMap[p.user_id] = p; });

      const accepted = [];
      const incoming = [];
      const outgoing = [];
      rows.forEach(r => {
        const otherId = r.requester_id === sess.userId ? r.addressee_id : r.requester_id;
        const entry = {
          friendshipId: r.id,
          status: r.status,
          userId: otherId,
          profile: pMap[otherId] || { user_id: otherId, nickname: 'Pejuang NIP', friend_code: makeFriendCode(otherId), rpg_level: 1, best_tryout: 0, arcade_total: 0, online_wins: 0 }
        };
        if (r.status === 'accepted') accepted.push(entry);
        else if (r.addressee_id === sess.userId) incoming.push(entry);
        else outgoing.push(entry);
      });
      return { ok: true, accepted, incoming, outgoing };
    } catch (e) {
      return { ok: false, accepted: [], incoming: [], outgoing: [] };
    }
  }

  async function acceptFriendRequest(friendshipId) {
    const cfg = getConfig();
    const token = await ensureFreshToken();
    if (!token || !cfg.url) return { ok: false, error: 'Belum login.' };
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_friendships?id=eq.${encodeURIComponent(friendshipId)}`, {
        method: 'PATCH',
        headers: authHeaders(token),
        body: JSON.stringify({ status: 'accepted' })
      });
      return { ok: res.ok };
    } catch (e) { return { ok: false }; }
  }

  async function removeFriendship(friendshipId) {
    const cfg = getConfig();
    const token = await ensureFreshToken();
    if (!token || !cfg.url) return { ok: false, error: 'Belum login.' };
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_friendships?id=eq.${encodeURIComponent(friendshipId)}`, {
        method: 'DELETE',
        headers: authHeaders(token)
      });
      return { ok: res.ok };
    } catch (e) { return { ok: false }; }
  }

  // ==================== MINI GAME VS ONLINE 1v1 LIVE (CREATE / JOIN / SYNC!) ====================
  function genRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = 'VS-';
    for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }

  async function createVsRoom(prof, category, qIds) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId) return { ok: false, error: 'Login akun dulu untuk membuat Room VS Online!' };
    if (!cfg.url || !cfg.anonKey || !isOnline()) return { ok: false, error: 'Perlu koneksi online & Supabase aktif.' };
    const token = await ensureFreshToken();
    const code = genRoomCode();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_vs_rooms`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), { 'Prefer': 'return=representation' }),
        body: JSON.stringify({
          room_code: code,
          category: category || 'ALL',
          question_ids: qIds,
          status: 'waiting',
          host_id: sess.userId,
          host_name: (prof.name || sess.username || 'Host').slice(0, 40),
          host_avatar: prof.avatar || null
        })
      });
      if (!res.ok) return { ok: false, error: `Gagal membuat Room VS (${res.status}). Pastikan SQL VS sudah dijalankan.` };
      const rows = await res.json();
      return { ok: true, role: 'host', room: Array.isArray(rows) ? rows[0] : rows };
    } catch (e) {
      return { ok: false, error: 'Gagal terhubung ke server VS Online.' };
    }
  }

  async function joinVsRoom(roomCode, prof) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId) return { ok: false, error: 'Login akun dulu untuk gabung Room VS Online!' };
    if (!cfg.url || !cfg.anonKey || !isOnline()) return { ok: false, error: 'Perlu koneksi online & Supabase aktif.' };
    const token = await ensureFreshToken();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/rpc/cpns_join_vs_room`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({
          p_room_code: String(roomCode || '').trim().toUpperCase(),
          p_guest_name: (prof.name || sess.username || 'Penantang').slice(0, 40),
          p_guest_avatar: prof.avatar || null
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return { ok: false, error: data.error || 'Gagal gabung Room VS.' };
      return { ok: true, role: data.role, room: data.room };
    } catch (e) {
      return { ok: false, error: 'Koneksi gagal saat gabung Room.' };
    }
  }

  async function findRandomVsRoom(modeTag) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !cfg.anonKey || !isOnline()) return null;
    const token = await ensureFreshToken();
    try {
      const sinceIso = new Date(Date.now() - 3 * 60 * 1000).toISOString();
      const url = `${cfg.url}/rest/v1/cpns_vs_rooms?status=eq.waiting&category=eq.${encodeURIComponent(modeTag)}&host_id=neq.${encodeURIComponent(sess.userId)}&created_at=gte.${encodeURIComponent(sinceIso)}&order=created_at.desc&limit=5&select=*`;
      const res = await fetch(url, { headers: authHeaders(token) });
      if (!res.ok) return null;
      const rows = await res.json();
      return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
    } catch (e) {
      return null;
    }
  }

  async function fetchVsRoom(roomCode) {
    const cfg = getConfig();
    const token = await ensureFreshToken();
    if (!token || !cfg.url || !isOnline()) return null;
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_vs_rooms?room_code=eq.${encodeURIComponent(roomCode)}&select=*`, {
        headers: authHeaders(token)
      });
      if (!res.ok) return null;
      const rows = await res.json();
      return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
    } catch (e) {
      return null;
    }
  }

  async function updateVsProgress(roomCode, score, progress, done, sec) {
    const cfg = getConfig();
    const token = await ensureFreshToken();
    if (!token || !cfg.url || !isOnline()) return null;
    try {
      const res = await fetch(`${cfg.url}/rest/v1/rpc/cpns_update_vs_progress`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({
          p_room_code: roomCode,
          p_score: score,
          p_progress: progress,
          p_done: !!done,
          p_sec: sec || 0
        })
      });
      const data = await res.json().catch(() => ({}));
      return data && data.ok ? data.room : null;
    } catch (e) {
      return null;
    }
  }

  // ==================== KUNCI PEMULIHAN AKUN OFFLINE (AKUN26-...) ====================
  function encodeAccountKey(prof) {
    if (!prof) return '';
    const compactTryouts = (prof.tryouts || []).slice(-12).map(t => ({
      id: t.id, date: t.date, pkgId: t.pkgId, pkgName: t.pkgName,
      scores: t.scores, pg: t.pg, totalScore: t.totalScore, maxTotal: t.maxTotal,
      passTWK: t.passTWK, passTIU: t.passTIU, passTKP: t.passTKP, passedAll: t.passedAll,
      durationSec: t.durationSec
    }));
    const payload = {
      v: 2, n: prof.name || 'Pejuang NIP', t: prof.target || 'CPNS 2026 Umum',
      gc: prof.groupCode || 'UMUM', c: prof.color || '#b692f6',
      co: typeof prof.coins === 'number' ? prof.coins : 60, xp: prof.xp || 0,
      av: prof.avatar || null, wt: prof.webTheme || 'obsidian',
      os: prof.ownedSets || [], oo: prof.ownedOutfits || [], op: prof.ownedPets || [], ap: prof.activePet || 'none',
      or: prof.ownedRods || ['bamboo'], er: prof.equippedRod || 'bamboo',
      ui: prof.unlockedIslands || ['teluk'], ai: prof.activeIsland || 'teluk',
      opk: prof.ownedPickaxes || ['wood'], epk: prof.equippedPickaxe || 'wood',
      uc: prof.unlockedCaves || ['gua_batu'], ac: prof.activeCave || 'gua_batu',
      fd: prof.fishDex || {}, fb: prof.fishBag || {}, od: prof.oreDex || {}, ob: prof.oreBag || {},
      bt: prof.baits || { gold: 0, mythic: 0 }, bb: prof.bossBadges || [], ca: prof.claimedAchs || [],
      hs: prof.highScores || {}, ps: prof.practiceStats || {},
      bm: (prof.bookmarks || []).slice(-80), rm: prof.readMaterials || [], mc: prof.masteredCards || [],
      dw: prof.duelWins || 0, ow: prof.onlineWins || 0, md: prof.minionsDefeated || 0, my: !!prof.mythicCaught,
      ed: prof.examDate || '2026-10-15', to: compactTryouts
    };
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return 'AKUN26-' + b64;
  }

  function decodeAccountKey(rawStr) {
    const clean = String(rawStr || '').trim();
    const m = clean.match(/AKUN26-([A-Za-z0-9_-]+)/);
    if (!m) throw new Error('Kode tidak valid! Pastikan diawali AKUN26-...');
    let b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const json = decodeURIComponent(escape(atob(b64)));
    const d = JSON.parse(json);
    if (!d || !d.n) throw new Error('Isi Kunci Pemulihan Akun rusak.');
    const base = window.CPNS && window.CPNS.Storage
      ? window.CPNS.Storage.createProfile(d.n, d.t, d.c)
      : { id: 'prof_' + Date.now(), name: d.n };
    return Object.assign(base, {
      name: d.n, target: d.t || 'CPNS 2026 Umum', groupCode: d.gc || 'UMUM', color: d.c || '#b692f6',
      coins: typeof d.co === 'number' ? d.co : 60, xp: d.xp || 0, avatar: d.av || base.avatar,
      webTheme: d.wt || 'obsidian', ownedSets: Array.isArray(d.os) ? d.os : [],
      ownedOutfits: Array.isArray(d.oo) ? d.oo : [], ownedPets: Array.isArray(d.op) ? d.op : [],
      activePet: d.ap || 'none', ownedRods: Array.isArray(d.or) && d.or.length ? d.or : ['bamboo'],
      equippedRod: d.er || 'bamboo', unlockedIslands: Array.isArray(d.ui) && d.ui.length ? d.ui : ['teluk'],
      activeIsland: d.ai || 'teluk', ownedPickaxes: Array.isArray(d.opk) && d.opk.length ? d.opk : ['wood'],
      equippedPickaxe: d.epk || 'wood', unlockedCaves: Array.isArray(d.uc) && d.uc.length ? d.uc : ['gua_batu'],
      activeCave: d.ac || 'gua_batu', fishDex: d.fd || {}, fishBag: d.fb || {}, oreDex: d.od || {}, oreBag: d.ob || {},
      baits: d.bt || { gold: 0, mythic: 0 }, bossBadges: Array.isArray(d.bb) ? d.bb : [],
      claimedAchs: Array.isArray(d.ca) ? d.ca : [],
      highScores: Object.assign({ math: 0, trap: 0, matrix: 0, typo: 0, tkp5: 0, memory: 0, boss: 0, logic: 0, fishing: 0, mining: 0 }, d.hs || {}),
      practiceStats: Object.assign({ totalAnswered: 0, totalCorrect: 0, totalTkpPoints: 0, totalTkpMax: 0, totalMinutes: 0 }, d.ps || {}),
      bookmarks: Array.isArray(d.bm) ? d.bm : [], readMaterials: Array.isArray(d.rm) ? d.rm : [],
      masteredCards: Array.isArray(d.mc) ? d.mc : [], duelWins: d.dw || 0, onlineWins: d.ow || 0,
      minionsDefeated: d.md || 0, mythicCaught: !!d.my, examDate: d.ed || '2026-10-15',
      tryouts: Array.isArray(d.to) ? d.to : []
    });
  }

  function computeProfileSnapshot(prof) {
    const hs = prof.highScores || {};
    const arcadeTotal = (hs.math || 0) + (hs.trap || 0) + (hs.matrix || 0) +
      (hs.typo || 0) + (hs.tkp5 || 0) + (hs.memory || 0) +
      (hs.boss || 0) + (hs.logic || 0) + (hs.fishing || 0) + (hs.mining || 0);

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
      profile_key: prof.accountUserId ? ('uid_' + prof.accountUserId.slice(0, 12)) : prof.id,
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
    if (prof && prof.privacy && prof.privacy.showLeaderboard === false) return { ok: false, reason: 'privacy_disabled' };
    if (!cfg.url || !cfg.anonKey || !isOnline()) return { ok: false, reason: !cfg.url ? 'not_configured' : 'offline' };
    const payload = computeProfileSnapshot(prof);
    const token = await ensureFreshToken();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_scores?on_conflict=profile_key`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), {
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        }),
        body: JSON.stringify(payload)
      });
      return { ok: res.ok, payload };
    } catch (e) { return { ok: false, reason: 'network' }; }
  }

  async function fetchLeaderboard(groupCode) {
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) return { ok: false, items: getCachedBoard(), source: 'not_configured' };
    if (!isOnline()) return { ok: false, items: getCachedBoard(), source: 'offline_cache' };
    const token = await ensureFreshToken();
    try {
      const filter = groupCode && groupCode !== 'ALL' ? `&group_code=eq.${encodeURIComponent(groupCode.toUpperCase())}` : '';
      const url = `${cfg.url}/rest/v1/cpns_scores?select=*${filter}&order=best_tryout.desc,arcade_total.desc&limit=50`;
      const res = await fetch(url, { headers: authHeaders(token) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      try { localStorage.setItem(CACHE_BOARD_KEY, JSON.stringify(data)); } catch (e) {}
      return { ok: true, items: Array.isArray(data) ? data : [], source: 'online' };
    } catch (e) {
      return { ok: false, items: getCachedBoard(), source: 'offline_cache' };
    }
  }

  function getCachedBoard() {
    try { const raw = localStorage.getItem(CACHE_BOARD_KEY); return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
  }

  function encodeScoreCode(prof) {
    const s = computeProfileSnapshot(prof);
    const compact = { k: s.profile_key, n: s.name, c: s.color, g: s.group_code, to: s.best_tryout, tw: s.best_twk, ti: s.best_tiu, tk: s.best_tkp, pg: s.passed_pg ? 1 : 0, ar: s.arcade_total, m: s.arcade_math, tr: s.arcade_trap, mx: s.arcade_matrix };
    return 'CPNS26-' + btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
  }

  function decodeScoreCode(codeStr) {
    const clean = (codeStr || '').trim();
    const match = clean.match(/CPNS26-([A-Za-z0-9+/=]+)/);
    if (!match) throw new Error('Kode skor tidak valid.');
    const d = JSON.parse(decodeURIComponent(escape(atob(match[1]))));
    if (!d || !d.n) throw new Error('Data skor tidak lengkap.');
    return { profile_key: d.k || ('fr_' + Date.now()), name: String(d.n).slice(0, 40), color: d.c || '#38bdf8', group_code: d.g || 'UMUM', best_tryout: Number(d.to) || 0, best_twk: Number(d.tw) || 0, best_tiu: Number(d.ti) || 0, best_tkp: Number(d.tk) || 0, passed_pg: !!d.pg, arcade_total: Number(d.ar) || 0, arcade_math: Number(d.m) || 0, arcade_trap: Number(d.tr) || 0, arcade_matrix: Number(d.mx) || 0, updated_at: new Date().toISOString() };
  }

  function getImportedFriends() {
    try { const raw = localStorage.getItem(FRIEND_CARDS_KEY); return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
  }

  function addImportedFriend(codeStr) {
    const item = decodeScoreCode(codeStr);
    const list = getImportedFriends().filter(f => f.profile_key !== item.profile_key);
    list.push(item);
    try { localStorage.setItem(FRIEND_CARDS_KEY, JSON.stringify(list)); } catch (e) {}
    return item;
  }

  // ==================== SQUAD / CLAN PEJUANG NIP ====================
  function genSquadCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = 'SQ-';
    for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }

  async function createSquad(name, badge, motto, nickname) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId) return { ok: false, error: 'Login akun dulu untuk membuat Squad!' };
    if (!cfg.url || !cfg.anonKey || !isOnline()) return { ok: false, error: 'Perlu koneksi online.' };
    const cleanName = String(name || '').trim().slice(0, 32);
    if (cleanName.length < 2) return { ok: false, error: 'Nama Squad minimal 2 huruf.' };
    const token = await ensureFreshToken();
    try {
      const code = genSquadCode();
      const res = await fetch(`${cfg.url}/rest/v1/cpns_squads`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), { 'Prefer': 'return=representation' }),
        body: JSON.stringify({
          squad_code: code,
          name: cleanName,
          badge: badge || '🏰',
          motto: (motto || 'Gas Lulus SKD 2026!').slice(0, 60),
          leader_id: sess.userId
        })
      });
      if (!res.ok) return { ok: false, error: `Gagal membuat Squad (${res.status}). Pastikan SQL terbaru sudah di-Run di Supabase!` };
      const rows = await res.json();
      const sq = Array.isArray(rows) ? rows[0] : rows;
      await fetch(`${cfg.url}/rest/v1/cpns_squad_members`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({
          squad_id: sq.id,
          user_id: sess.userId,
          nickname: (nickname || sess.username || 'Leader').slice(0, 40),
          role: 'leader'
        })
      });
      return { ok: true, squad: sq };
    } catch (e) {
      return { ok: false, error: 'Gagal terhubung ke server Squad.' };
    }
  }

  async function joinSquadByCode(codeRaw, nickname) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId) return { ok: false, error: 'Login akun dulu untuk gabung Squad!' };
    if (!cfg.url || !cfg.anonKey || !isOnline()) return { ok: false, error: 'Perlu koneksi online.' };
    const code = String(codeRaw || '').trim().toUpperCase();
    if (!code) return { ok: false, error: 'Masukkan kode Squad (misal SQ-7K4M).' };
    const token = await ensureFreshToken();
    try {
      const rFind = await fetch(`${cfg.url}/rest/v1/cpns_squads?squad_code=eq.${encodeURIComponent(code)}&select=*&limit=1`, {
        headers: authHeaders(token)
      });
      const rows = rFind.ok ? await rFind.json() : [];
      if (!rows.length) return { ok: false, error: `Squad "${code}" tidak ditemukan.` };
      const sq = rows[0];
      const rJoin = await fetch(`${cfg.url}/rest/v1/cpns_squad_members`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({
          squad_id: sq.id,
          user_id: sess.userId,
          nickname: (nickname || sess.username || 'Anggota').slice(0, 40),
          role: 'member'
        })
      });
      if (!rJoin.ok && rJoin.status !== 409) return { ok: false, error: 'Gagal gabung Squad.' };
      return { ok: true, squad: sq };
    } catch (e) {
      return { ok: false, error: 'Koneksi gagal.' };
    }
  }

  async function fetchMySquadAndTop() {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !cfg.anonKey || !isOnline()) {
      return { ok: false, mySquad: null, members: [], topSquads: [] };
    }
    const token = await ensureFreshToken();
    try {
      const [rMem, rTop] = await Promise.all([
        fetch(`${cfg.url}/rest/v1/cpns_squad_members?user_id=eq.${encodeURIComponent(sess.userId)}&select=squad_id,role,contributed&limit=1`, { headers: authHeaders(token) }),
        fetch(`${cfg.url}/rest/v1/cpns_squads?select=*&order=weekly_points.desc&limit=10`, { headers: authHeaders(token) })
      ]);
      const memRows = rMem.ok ? await rMem.json() : [];
      const topSquads = rTop.ok ? await rTop.json() : [];
      let mySquad = null;
      let members = [];
      if (memRows.length > 0) {
        const sid = memRows[0].squad_id;
        const [rSq, rAllM] = await Promise.all([
          fetch(`${cfg.url}/rest/v1/cpns_squads?id=eq.${encodeURIComponent(sid)}&select=*&limit=1`, { headers: authHeaders(token) }),
          fetch(`${cfg.url}/rest/v1/cpns_squad_members?squad_id=eq.${encodeURIComponent(sid)}&select=*&order=contributed.desc&limit=30`, { headers: authHeaders(token) })
        ]);
        const sqRows = rSq.ok ? await rSq.json() : [];
        mySquad = sqRows[0] || null;
        members = rAllM.ok ? await rAllM.json() : [];
      }
      return { ok: true, mySquad, members, topSquads };
    } catch (e) {
      return { ok: false, mySquad: null, members: [], topSquads: [] };
    }
  }

  async function leaveSquad(squadId) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !isOnline()) return { ok: false };
    const token = await ensureFreshToken();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_squad_members?squad_id=eq.${encodeURIComponent(squadId)}&user_id=eq.${encodeURIComponent(sess.userId)}`, {
        method: 'DELETE',
        headers: authHeaders(token)
      });
      return { ok: res.ok };
    } catch (e) { return { ok: false }; }
  }

  async function addSquadPoints(squadId, pts) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !squadId || !cfg.url || !isOnline()) return null;
    const token = await ensureFreshToken();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/rpc/cpns_add_squad_points`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({ p_squad_id: squadId, p_pts: pts || 5 })
      });
      return res.ok ? await res.json() : null;
    } catch (e) { return null; }
  }

  // ==================== KIRIM ENERGI SEMANGAT HARIAN (CHEERS) ====================
  async function sendFriendCheer(receiverId, senderName) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !isOnline()) return { ok: false, error: 'Login online dulu untuk kirim semangat!' };
    const token = await ensureFreshToken();
    const dayKey = new Date().toISOString().slice(0, 10);
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_cheers`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({
          sender_id: sess.userId,
          receiver_id: receiverId,
          sender_name: (senderName || sess.username || 'Teman').slice(0, 40),
          day_key: dayKey
        })
      });
      if (res.status === 409) return { ok: false, error: 'Kamu sudah kirim semangat ke teman ini hari ini!' };
      if (!res.ok) return { ok: false, error: `Gagal kirim semangat (${res.status}). Jalankan SQL terbaru di Supabase.` };
      return { ok: true };
    } catch (e) { return { ok: false, error: 'Koneksi gagal.' }; }
  }

  async function fetchIncomingCheers() {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !isOnline()) return [];
    const token = await ensureFreshToken();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_cheers?receiver_id=eq.${encodeURIComponent(sess.userId)}&claimed=eq.false&select=*&limit=20`, {
        headers: authHeaders(token)
      });
      return res.ok ? await res.json() : [];
    } catch (e) { return []; }
  }

  async function claimIncomingCheers(cheerIds) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !isOnline() || !cheerIds || !cheerIds.length) return { ok: false, count: 0 };
    const token = await ensureFreshToken();
    try {
      const inList = cheerIds.map(id => encodeURIComponent(id)).join(',');
      const res = await fetch(`${cfg.url}/rest/v1/cpns_cheers?id=in.(${inList})&receiver_id=eq.${encodeURIComponent(sess.userId)}`, {
        method: 'PATCH',
        headers: authHeaders(token),
        body: JSON.stringify({ claimed: true })
      });
      return { ok: res.ok, count: cheerIds.length };
    } catch (e) { return { ok: false, count: 0 }; }
  }

  // ==================== CHAT AMAN (DM TEMAN & CHAT SQUAD) ====================
  async function fetchChatMessages(channelType, channelKey) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !isOnline()) return [];
    const token = await ensureFreshToken();
    try {
      const url = `${cfg.url}/rest/v1/cpns_messages?channel_type=eq.${encodeURIComponent(channelType)}&channel_key=eq.${encodeURIComponent(channelKey)}&select=*&order=created_at.desc&limit=40`;
      const res = await fetch(url, { headers: authHeaders(token) });
      if (!res.ok) return [];
      const rows = await res.json();
      return Array.isArray(rows) ? rows.reverse() : [];
    } catch (e) { return []; }
  }

  async function sendChatMessage(channelType, channelKey, senderName, body) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !isOnline()) return { ok: false, error: 'Login online dulu untuk chat!' };
    const clean = String(body || '').trim().slice(0, 250);
    if (!clean) return { ok: false, error: 'Pesan tidak boleh kosong.' };
    const token = await ensureFreshToken();
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_messages`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), { 'Prefer': 'return=representation' }),
        body: JSON.stringify({
          channel_type: channelType,
          channel_key: channelKey,
          sender_id: sess.userId,
          sender_name: (senderName || sess.username || 'Pejuang NIP').slice(0, 40),
          body: clean
        })
      });
      if (!res.ok) return { ok: false, error: `Gagal kirim pesan (${res.status}). Pastikan SQL terbaru sudah di-Run!` };
      const rows = await res.json();
      return { ok: true, message: Array.isArray(rows) ? rows[0] : rows };
    } catch (e) {
      return { ok: false, error: 'Koneksi gagal.' };
    }
  }

  // ==================== KOTA PEJUANG NIP (LIVE PRESENCE & CHAT KOTA) ====================
  async function upsertTownPresence(prof, posX, posY, lastMsg) {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !cfg.anonKey || !isOnline()) return false;
    const token = await ensureFreshToken();
    const hLv = (prof && prof.town && prof.town.houseLevel) || 1;
    try {
      const res = await fetch(`${cfg.url}/rest/v1/cpns_town_presence?on_conflict=user_id`, {
        method: 'POST',
        headers: Object.assign(authHeaders(token), { 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify({
          user_id: sess.userId,
          nickname: (prof && prof.name || sess.username || 'Pejuang NIP').slice(0, 40),
          avatar_json: (prof && prof.avatar) || null,
          house_level: hLv,
          pos_x: Math.round(posX || 760),
          pos_y: Math.round(posY || 590),
          last_msg: String(lastMsg || '').slice(0, 80),
          updated_at: new Date().toISOString()
        })
      });
      return res.ok;
    } catch (e) { return false; }
  }

  async function fetchTownPlayers() {
    const sess = getSession();
    const cfg = getConfig();
    if (!sess || !sess.userId || !cfg.url || !cfg.anonKey || !isOnline()) return [];
    const token = await ensureFreshToken();
    try {
      const sinceIso = new Date(Date.now() - 8 * 60 * 1000).toISOString();
      const url = `${cfg.url}/rest/v1/cpns_town_presence?user_id=neq.${encodeURIComponent(sess.userId)}&updated_at=gte.${encodeURIComponent(sinceIso)}&select=*&limit=24`;
      const res = await fetch(url, { headers: authHeaders(token) });
      if (!res.ok) return [];
      const rows = await res.json();
      return Array.isArray(rows) ? rows : [];
    } catch (e) { return []; }
  }

  window.CPNS.Cloud = {
    getConfig,
    saveConfig,
    isConfigured,
    isOnline,
    getSession,
    handleOAuthCallback,
    startGoogleLogin,
    signUpEmail,
    signInEmail,
    requestPasswordReset,
    logoutAccount,
    saveAccountToCloud,
    pullAccountFromCloud,
    scheduleAutoSync,
    sendFriendRequest,
    fetchFriendsData,
    acceptFriendRequest,
    removeFriendship,
    createVsRoom,
    joinVsRoom,
    findRandomVsRoom,
    fetchVsRoom,
    updateVsProgress,
    createSquad,
    joinSquadByCode,
    fetchMySquadAndTop,
    leaveSquad,
    addSquadPoints,
    sendFriendCheer,
    fetchIncomingCheers,
    claimIncomingCheers,
    fetchChatMessages,
    sendChatMessage,
    upsertTownPresence,
    fetchTownPlayers,
    encodeAccountKey,
    decodeAccountKey,
    computeProfileSnapshot,
    syncProfile,
    fetchLeaderboard,
    getCachedBoard,
    encodeScoreCode,
    getImportedFriends,
    addImportedFriend
  };
})();
