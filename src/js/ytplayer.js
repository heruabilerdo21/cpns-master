window.CPNS = window.CPNS || {};

(function () {
  const SAVED_KEY = 'cpns_master_yt_tracks_v1';
  const VOL_KEY = 'cpns_master_music_vol_v1';

  // 1. Direct HTTPS Audio Radio Streams (Plays 100% INSIDE the app via HTML5 Audio — NO YouTube!)
  const RADIO_STATIONS = [
    {
      id: 'radio_chillhop',
      emoji: '☕',
      title: 'Lo-Fi & Chillhop Study',
      mood: 'Fokus Belajar & Tryout CAT (Nonstop)',
      url: 'https://play.ilovemusic.de/ilm_ilovechillhop/mp3-192/',
      fallback: 'https://ice1.somafm.com/groovesalad-128-mp3'
    },
    {
      id: 'radio_groove',
      emoji: '🎧',
      title: 'Groove Salad Chill',
      mood: 'Santai Mancing & Latihan Soal',
      url: 'https://ice1.somafm.com/groovesalad-128-mp3',
      fallback: 'https://ice2.somafm.com/groovesalad-128-mp3'
    },
    {
      id: 'radio_nightride',
      emoji: '🌌',
      title: 'Nightride FM Synthwave',
      mood: 'Semangat Boss Battle & Arcade!',
      url: 'https://stream.nightride.fm/nightride.mp3',
      fallback: 'https://ice1.somafm.com/spacestation-128-mp3'
    },
    {
      id: 'radio_lush',
      emoji: '🌸',
      title: 'Lush Dreamy Beats',
      mood: 'Vibe Tenang & Estetik',
      url: 'https://ice1.somafm.com/lush-128-mp3',
      fallback: 'https://ice2.somafm.com/lush-128-mp3'
    },
    {
      id: 'radio_drone',
      emoji: '🌧️',
      title: 'Deep Focus Ambient',
      mood: 'Konsentrasi Tinggi & Hafalan TWK',
      url: 'https://ice1.somafm.com/dronezone-128-mp3',
      fallback: 'https://ice2.somafm.com/dronezone-128-mp3'
    },
    {
      id: 'radio_space',
      emoji: '🚀',
      title: 'Space Station Instrumental',
      mood: 'Fokus TIU Numerik & Matriks',
      url: 'https://ice1.somafm.com/spacestation-128-mp3',
      fallback: 'https://ice2.somafm.com/spacestation-128-mp3'
    }
  ];

  // 2. YouTube Curated Presets (In-App Mini-Player on https:// + Direct Open fallback)
  const PRESETS = [
    {
      id: 'lofi_study',
      emoji: '☕',
      title: 'Lofi Girl — Beats to Study',
      mood: 'Fokus Tryout CAT & Latihan',
      videoId: 'jfKfPfyJRdk',
      url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk'
    },
    {
      id: 'lofi_synth',
      emoji: '🌌',
      title: 'Synthwave Radio — Chill / Game',
      mood: 'Semangat Arcade & Boss RPG',
      videoId: '4xDzrJKXOOY',
      url: 'https://www.youtube.com/watch?v=4xDzrJKXOOY'
    },
    {
      id: 'chillhop_jazz',
      emoji: '🎷',
      title: 'Chillhop — Jazzy & Lofi Beats',
      mood: 'Santai Mancing 4 Pulau',
      videoId: '5yx6BWlEVcY',
      url: 'https://www.youtube.com/watch?v=5yx6BWlEVcY'
    },
    {
      id: 'chillhop_study',
      emoji: '🌧️',
      title: 'Chillhop — Study Beats Focus',
      mood: 'Fokus TIU Numerik & Deret',
      videoId: '7NOSDKb0HlU',
      url: 'https://www.youtube.com/watch?v=7NOSDKb0HlU'
    },
    {
      id: 'lofi_1am',
      emoji: '🎹',
      title: '1 A.M Study Session — Piano Lofi',
      mood: 'Belajar Malam & Hafalan TWK',
      videoId: 'lTRiuFIWV54',
      url: 'https://www.youtube.com/watch?v=lTRiuFIWV54'
    },
    {
      id: 'lofi_deep',
      emoji: '🌙',
      title: 'Deep Focus & Sleep Beats',
      mood: 'Tenang & Anti Panik',
      videoId: 'DWcJFNfaw9c',
      url: 'https://www.youtube.com/watch?v=DWcJFNfaw9c'
    }
  ];

  const SEARCH_PRESETS = [
    { emoji: '🔥', title: 'Epic Anime Battle OST', query: 'epic anime battle ost 1 hour' },
    { emoji: '🌧️', title: 'Piano Lembut + Suara Hujan', query: 'peaceful piano and rain study music 1 hour' },
    { emoji: '🎸', title: 'Akustik Instrumental Santai', query: 'musik akustik instrumental santai belajar' },
    { emoji: '🎻', title: 'Klasik Mozart Fokus Belajar', query: 'mozart classical music for studying' }
  ];

  // Persistent State
  let activeTrack = null; // { kind: 'radio'|'local'|'youtube', id, title, subtitle, watchUrl?, embedUrl?, videoId?, paused? }
  let minimized = false;
  let audioEl = null;
  let localTracks = []; // [{ id, title, objectUrl }]
  let localIdx = -1;
  let volume = 0.72;
  try {
    const sv = parseFloat(localStorage.getItem(VOL_KEY));
    if (!isNaN(sv) && sv >= 0 && sv <= 1) volume = sv;
  } catch (e) {}

  function isOnline() {
    return typeof navigator === 'undefined' ? true : navigator.onLine !== false;
  }

  function canTryEmbed() {
    return isOnline() && (location.protocol === 'https:' || location.protocol === 'http:');
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function ensureAudioEl() {
    if (!audioEl) {
      audioEl = document.createElement('audio');
      audioEl.preload = 'none';
      audioEl.volume = volume;
      audioEl.addEventListener('ended', () => {
        if (activeTrack && activeTrack.kind === 'local' && localTracks.length > 0) {
          nextLocalTrack();
        }
      });
      audioEl.addEventListener('play', () => {
        if (activeTrack && (activeTrack.kind === 'radio' || activeTrack.kind === 'local')) {
          activeTrack.paused = false;
          renderDock();
        }
      });
      audioEl.addEventListener('pause', () => {
        if (activeTrack && (activeTrack.kind === 'radio' || activeTrack.kind === 'local')) {
          activeTrack.paused = true;
          renderDock();
        }
      });
    }
    return audioEl;
  }

  function stopAudioOnly() {
    if (audioEl) {
      try { audioEl.pause(); audioEl.removeAttribute('src'); audioEl.load(); } catch (e) {}
    }
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, Number(v)));
    try { localStorage.setItem(VOL_KEY, String(volume)); } catch (e) {}
    if (audioEl) audioEl.volume = volume;
  }

  function getVolume() {
    return volume;
  }

  function pauseOfflineBgmIfRunning() {
    if (window.CPNS && window.CPNS.FX && window.CPNS.FX.isBgmOn && window.CPNS.FX.isBgmOn()) {
      window.CPNS.FX.toggleBgm();
    }
  }

  // ==================== RADIO STREAMING PLAYBACK (HTML5 AUDIO) ====================
  function playRadio(stationId) {
    if (!isOnline()) {
      return { ok: false, offline: true, error: '📴 Kuota/Internet sedang mati! Nyalakan data/Wi-Fi untuk Radio Streaming, atau putar file MP3 dari HP-mu (100% offline)!' };
    }
    const st = RADIO_STATIONS.find(s => s.id === stationId);
    if (!st) return { ok: false, error: 'Stasiun radio tidak ditemukan.' };

    pauseOfflineBgmIfRunning();
    const aud = ensureAudioEl();
    let triedFallback = false;
    aud.onerror = () => {
      if (!triedFallback && st.fallback) {
        triedFallback = true;
        aud.src = st.fallback;
        aud.play().catch(() => {});
      }
    };
    aud.src = st.url;
    aud.volume = volume;
    aud.play().catch(() => {});

    activeTrack = {
      kind: 'radio',
      id: st.id,
      title: `${st.emoji} ${st.title}`,
      subtitle: '📻 Radio Live di Dalam Web',
      paused: false
    };
    minimized = false;
    renderDock();
    return { ok: true, station: st };
  }

  // ==================== LOCAL MP3 / AUDIO FILE PLAYER (100% OFFLINE!) ====================
  function loadLocalFiles(fileList) {
    const files = Array.from(fileList || []).filter(f => f && (f.type.startsWith('audio/') || /\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(f.name)));
    if (files.length === 0) return { ok: false, error: 'Pilih file lagu (MP3 / M4A / WAV / OGG) dari perangkatmu!' };

    files.forEach((f, i) => {
      const cleanName = f.name.replace(/\.[^.]+$/, '');
      localTracks.push({
        id: 'loc_' + Date.now() + '_' + i,
        title: cleanName,
        objectUrl: URL.createObjectURL(f)
      });
    });

    // Immediately start playing the first newly added track!
    const startIdx = localTracks.length - files.length;
    playLocalIndex(startIdx);
    return { ok: true, added: files.length, total: localTracks.length };
  }

  function playLocalIndex(idx) {
    if (localTracks.length === 0) return { ok: false, error: 'Belum ada file lagu yang ditambahkan.' };
    const safeIdx = ((idx % localTracks.length) + localTracks.length) % localTracks.length;
    localIdx = safeIdx;
    const tr = localTracks[safeIdx];

    pauseOfflineBgmIfRunning();
    const aud = ensureAudioEl();
    aud.onerror = null;
    aud.src = tr.objectUrl;
    aud.volume = volume;
    aud.play().catch(() => {});

    activeTrack = {
      kind: 'local',
      id: tr.id,
      title: `🎵 ${tr.title}`,
      subtitle: `📂 Lagu Perangkat (${safeIdx + 1}/${localTracks.length}) • Offline`,
      paused: false
    };
    minimized = false;
    renderDock();
    return { ok: true, track: tr };
  }

  function nextLocalTrack() {
    if (localTracks.length === 0) return;
    playLocalIndex(localIdx + 1);
  }

  function prevLocalTrack() {
    if (localTracks.length === 0) return;
    playLocalIndex(localIdx - 1);
  }

  function getLocalTracks() {
    return localTracks;
  }

  function clearLocalTracks() {
    if (activeTrack && activeTrack.kind === 'local') stop();
    localTracks.forEach(t => { try { URL.revokeObjectURL(t.objectUrl); } catch (e) {} });
    localTracks = [];
    localIdx = -1;
  }

  function toggleAudioPause() {
    if (!audioEl || !activeTrack || (activeTrack.kind !== 'radio' && activeTrack.kind !== 'local')) return;
    if (audioEl.paused) {
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
  }

  // ==================== YOUTUBE URL PARSER & IN-APP / EXTERNAL PLAYBACK ====================
  function getSavedTracks() {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveCustomTrack(title, rawUrl) {
    const parsed = parseYouTubeUrl(rawUrl);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    const list = getSavedTracks();
    const cleanTitle = (title || '').trim() || ('Lagu YouTube #' + (list.length + 1));
    const entry = {
      id: 'yt_' + Date.now(),
      emoji: '🎵',
      title: cleanTitle,
      url: parsed.watchUrl,
      videoId: parsed.type === 'video' ? parsed.id : null,
      listId: parsed.type === 'playlist' ? parsed.id : null
    };
    const dedup = list.filter(x => x.url !== entry.url);
    dedup.unshift(entry);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(dedup.slice(0, 20))); } catch (e) {}
    return { ok: true, track: entry };
  }

  function removeSavedTrack(id) {
    const next = getSavedTracks().filter(x => x.id !== id);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch (e) {}
  }

  function buildEmbedUrl(basePath, extraParams) {
    const originParam = (location.protocol === 'https:' || location.protocol === 'http:')
      ? '&origin=' + encodeURIComponent(location.origin)
      : '';
    return `https://www.youtube.com/embed/${basePath}?autoplay=1&rel=0&playsinline=1${extraParams || ''}${originParam}`;
  }

  function parseYouTubeUrl(input) {
    const raw = String(input || '').trim();
    if (!raw) return { ok: false, error: 'Tempel link YouTube terlebih dahulu!' };

    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) {
      return {
        ok: true,
        type: 'video',
        id: raw,
        watchUrl: `https://www.youtube.com/watch?v=${raw}`,
        embedUrl: buildEmbedUrl(raw)
      };
    }

    let urlStr = raw;
    if (!/^https?:\/\//i.test(urlStr)) urlStr = 'https://' + urlStr;

    try {
      const u = new URL(urlStr);
      const host = u.hostname.replace(/^www\./, '').toLowerCase();
      if (host === 'youtu.be') {
        const vid = u.pathname.replace(/^\//, '').split('/')[0];
        if (vid && /^[a-zA-Z0-9_-]{11}$/.test(vid)) {
          return {
            ok: true,
            type: 'video',
            id: vid,
            watchUrl: `https://www.youtube.com/watch?v=${vid}`,
            embedUrl: buildEmbedUrl(vid)
          };
        }
      }
      if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
        const vParam = u.searchParams.get('v');
        const listParam = u.searchParams.get('list');
        if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
          return {
            ok: true,
            type: 'video',
            id: vParam,
            watchUrl: `https://www.youtube.com/watch?v=${vParam}${listParam ? '&list=' + encodeURIComponent(listParam) : ''}`,
            embedUrl: buildEmbedUrl(vParam, listParam ? '&list=' + encodeURIComponent(listParam) : '')
          };
        }
        const pathMatch = u.pathname.match(/^\/(embed|shorts|live|v)\/([a-zA-Z0-9_-]{11})/);
        if (pathMatch) {
          const vid = pathMatch[2];
          return {
            ok: true,
            type: 'video',
            id: vid,
            watchUrl: `https://www.youtube.com/watch?v=${vid}`,
            embedUrl: buildEmbedUrl(vid)
          };
        }
        if (listParam && /^[a-zA-Z0-9_-]{10,}$/.test(listParam)) {
          return {
            ok: true,
            type: 'playlist',
            id: listParam,
            watchUrl: `https://www.youtube.com/playlist?list=${encodeURIComponent(listParam)}`,
            embedUrl: buildEmbedUrl('videoseries', '&list=' + encodeURIComponent(listParam))
          };
        }
      }
    } catch (e) {}

    return { ok: false, error: 'Link YouTube tidak dikenali. Contoh: https://youtu.be/jfKfPfyJRdk' };
  }

  function openExternalUrl(url) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function playTrack(urlOrId, title, opts) {
    if (!isOnline()) {
      return { ok: false, offline: true, error: '📴 Kuota/Internet sedang mati! Nyalakan data/Wi-Fi untuk YouTube, atau putar MP3 dari HP-mu (100% offline)!' };
    }
    const parsed = parseYouTubeUrl(urlOrId);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    const o = opts || {};

    pauseOfflineBgmIfRunning();

    // When running on https:// (GitHub Pages), default to IN-APP Mini-Player unless external: true!
    const wantEmbed = o.external === true ? false : (o.embed === true || canTryEmbed());

    if (wantEmbed && canTryEmbed()) {
      stopAudioOnly();
      activeTrack = {
        kind: 'youtube',
        id: parsed.id,
        title: (title || 'YouTube Music').trim(),
        subtitle: '🎬 YouTube Mini-Player',
        watchUrl: parsed.watchUrl,
        embedUrl: parsed.embedUrl,
        videoId: parsed.id
      };
      minimized = false;
      renderDock();
      return { ok: true, mode: 'embed', url: parsed.watchUrl };
    }

    openExternalUrl(parsed.watchUrl);
    return { ok: true, mode: 'external', url: parsed.watchUrl };
  }

  function openSearch(query) {
    if (!isOnline()) {
      return { ok: false, offline: true, error: '📴 Sedang offline! Nyalakan kuota/Wi-Fi untuk mencari lagu di YouTube.' };
    }
    const q = String(query || '').trim();
    if (!q) return { ok: false, error: 'Ketik judul lagu atau genre dulu ya!' };
    pauseOfflineBgmIfRunning();
    const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
    openExternalUrl(url);
    return { ok: true, url };
  }

  // ==================== PERSISTENT FLOATING DOCK (OUTSIDE #app!) ====================
  function ensureDockEl() {
    let el = document.getElementById('yt-floating-dock');
    if (!el) {
      el = document.createElement('div');
      el.id = 'yt-floating-dock';
      el.className = 'yt-floating-dock';
      document.body.appendChild(el);
    }
    return el;
  }

  function renderDock() {
    const dock = ensureDockEl();
    if (!activeTrack) {
      dock.innerHTML = '';
      dock.style.display = 'none';
      return;
    }
    dock.style.display = 'block';
    dock.className = 'yt-floating-dock' + (minimized ? ' is-min' : '') + (activeTrack.kind !== 'youtube' ? ' is-audio' : '');

    if (activeTrack.kind === 'youtube') {
      const existingIframe = dock.querySelector('iframe');
      if (existingIframe && existingIframe.dataset.src === activeTrack.embedUrl) {
        const titleEl = dock.querySelector('.yt-dock-title');
        if (titleEl) titleEl.textContent = activeTrack.title;
        const minBtn = dock.querySelector('[data-yt-action="toggle-min"]');
        if (minBtn) minBtn.textContent = minimized ? '🔼' : '🔽';
        return;
      }

      dock.innerHTML = `
        <div class="yt-dock-bar">
          <div class="yt-dock-info">
            <span class="yt-dock-pulse"></span>
            <span class="yt-dock-title">${escHtml(activeTrack.title)}</span>
          </div>
          <div class="yt-dock-btns">
            <a class="yt-dock-btn" href="${escHtml(activeTrack.watchUrl)}" target="_blank" rel="noopener noreferrer" title="Buka di YouTube">↗️ YT</a>
            <button class="yt-dock-btn" data-yt-action="toggle-min" title="Perkecil / Perbesar">${minimized ? '🔼' : '🔽'}</button>
            <button class="yt-dock-btn yt-close" data-yt-action="stop" title="Tutup">✕</button>
          </div>
        </div>
        <div class="yt-dock-body">
          <iframe
            data-src="${escHtml(activeTrack.embedUrl)}"
            src="${escHtml(activeTrack.embedUrl)}"
            title="YouTube Music Player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      `;
      return;
    }

    // Native In-App Audio Player Dock (Radio Streaming OR Local MP3 Playlist!)
    const isLocal = activeTrack.kind === 'local';
    const volPct = Math.round(volume * 100);
    dock.innerHTML = `
      <div class="yt-dock-bar" style="background:linear-gradient(90deg,rgba(124,58,237,.32),rgba(24,24,34,.95))">
        <div class="yt-dock-info">
          <span class="yt-dock-pulse" style="background:${activeTrack.paused ? '#a1a1aa' : '#4ade80'};box-shadow:0 0 10px ${activeTrack.paused ? 'transparent' : '#4ade80'}"></span>
          <div style="min-width:0">
            <div class="yt-dock-title">${escHtml(activeTrack.title)}</div>
            <div style="font-size:.62rem;color:#c4b5fd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escHtml(activeTrack.subtitle || '')}</div>
          </div>
        </div>
        <div class="yt-dock-btns">
          ${isLocal && localTracks.length > 1 ? `<button class="yt-dock-btn" data-yt-action="prev" title="Sebelumnya">⏮️</button>` : ''}
          <button class="yt-dock-btn" data-yt-action="toggle-play" title="Play / Pause">${activeTrack.paused ? '▶' : '⏸️'}</button>
          ${isLocal && localTracks.length > 1 ? `<button class="yt-dock-btn" data-yt-action="next" title="Berikutnya">⏭️</button>` : ''}
          <button class="yt-dock-btn" data-yt-action="toggle-min" title="Volume / Perkecil">${minimized ? '🔼' : '🔽'}</button>
          <button class="yt-dock-btn yt-close" data-yt-action="stop" title="Hentikan">✕</button>
        </div>
      </div>
      <div class="yt-audio-vol-row">
        <span style="font-size:.7rem;color:#d4d4d8">🔉 ${volPct}%</span>
        <input type="range" min="0" max="100" value="${volPct}" class="yt-vol-slider" data-yt-vol="1" aria-label="Volume Musik" />
      </div>
    `;
  }

  function stop() {
    stopAudioOnly();
    activeTrack = null;
    minimized = false;
    renderDock();
  }

  function getActive() {
    return activeTrack;
  }

  // Dock button & volume listeners (persists across #app re-renders!)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-yt-action]');
    if (!btn) return;
    const act = btn.dataset.ytAction;
    if (act === 'toggle-min') {
      minimized = !minimized;
      renderDock();
    } else if (act === 'toggle-play') {
      toggleAudioPause();
    } else if (act === 'prev') {
      prevLocalTrack();
    } else if (act === 'next') {
      nextLocalTrack();
    } else if (act === 'stop') {
      stop();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.dataset && e.target.dataset.ytVol) {
      setVolume(Number(e.target.value) / 100);
      const lbl = e.target.previousElementSibling;
      if (lbl) lbl.textContent = `🔉 ${e.target.value}%`;
    }
  });

  window.CPNS.YTPlayer = {
    RADIO_STATIONS,
    PRESETS,
    SEARCH_PRESETS,
    isOnline,
    canTryEmbed,
    parseYouTubeUrl,
    playRadio,
    loadLocalFiles,
    playLocalIndex,
    nextLocalTrack,
    prevLocalTrack,
    getLocalTracks,
    clearLocalTracks,
    toggleAudioPause,
    setVolume,
    getVolume,
    getSavedTracks,
    saveCustomTrack,
    removeSavedTrack,
    playTrack,
    openSearch,
    stop,
    getActive
  };
})();
