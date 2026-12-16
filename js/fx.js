window.CPNS = window.CPNS || {};

(function () {
  const SOUND_KEY = 'cpns_master_sound_on';
  const BGM_KEY = 'cpns_master_bgm_on';
  let audioCtx = null;
  let bgmTimer = null;
  let bgmMode = 'chill'; // 'chill' | 'fishing' | 'battle'
  let bgmStep = 0;
  let userInteracted = false;

  function isSoundOn() {
    try {
      const v = localStorage.getItem(SOUND_KEY);
      return v === null ? true : v === '1';
    } catch (e) { return true; }
  }

  function toggleSound() {
    const next = !isSoundOn();
    try { localStorage.setItem(SOUND_KEY, next ? '1' : '0'); } catch (e) {}
    if (next) play('tap');
    return next;
  }

  function isBgmOn() {
    try {
      const v = localStorage.getItem(BGM_KEY);
      return v === null ? true : v === '1';
    } catch (e) { return true; }
  }

  function toggleBgm() {
    const next = !isBgmOn();
    try { localStorage.setItem(BGM_KEY, next ? '1' : '0'); } catch (e) {}
    userInteracted = true;
    if (next) {
      startBgmLoop();
      play('tap');
    } else {
      stopBgmLoop();
    }
    return next;
  }

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type, vol, delay, slideToFreq) {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideToFreq), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol || 0.055, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function noiseBurst(dur, vol, delay, filterFreq) {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const bufSize = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq || 1200, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol || 0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  // ==================== PROCEDURAL OFFLINE BACKSOUND (3 ADAPTIVE TRACKS) ====================
  const BGM_PATTERNS = {
    // Warm Lo-Fi Study Marimba (C major / Am7 / Fmaj7 / G6)
    chill: {
      ms: 460,
      melody: [523.25, 0, 659.25, 587.33, 493.88, 0, 440, 523.25, 440, 0, 523.25, 659.25, 587.33, 0, 493.88, 0],
      bass:   [130.81, 0, 0, 0, 110.00, 0, 0, 0, 174.61, 0, 0, 0, 196.00, 0, 0, 0],
      wave: 'sine',
      vol: 0.022
    },
    // Cozy Lakeside Kalimba / Harp (D major pentatonic)
    fishing: {
      ms: 420,
      melody: [587.33, 739.99, 880, 0, 659.25, 739.99, 587.33, 0, 493.88, 659.25, 739.99, 880, 739.99, 659.25, 587.33, 0],
      bass:   [146.83, 0, 0, 0, 196.00, 0, 0, 0, 123.47, 0, 0, 0, 164.81, 0, 0, 0],
      wave: 'triangle',
      vol: 0.021
    },
    // Energetic RPG Hero Battle Chiptune (A minor / C major)
    battle: {
      ms: 215,
      melody: [440, 523.25, 659.25, 523.25, 587.33, 659.25, 783.99, 659.25, 698.46, 659.25, 587.33, 523.25, 659.25, 587.33, 493.88, 523.25],
      bass:   [110, 0, 110, 130.81, 146.83, 0, 146.83, 130.81, 174.61, 0, 174.61, 164.81, 196, 0, 164.81, 130.81],
      wave: 'triangle',
      vol: 0.024
    }
  };

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function startBgmLoop() {
    stopBgmLoop();
    if (!isBgmOn() || !userInteracted) return;
    if (document.hidden) return;
    const pat = BGM_PATTERNS[bgmMode] || BGM_PATTERNS.chill;
    bgmTimer = setInterval(() => {
      if (!isBgmOn() || document.hidden) return;
      try {
        const i = bgmStep % pat.melody.length;
        const mFreq = pat.melody[i];
        const bFreq = pat.bass[i];
        if (mFreq > 0) tone(mFreq, pat.ms / 920, pat.wave, pat.vol, 0);
        if (bFreq > 0) tone(bFreq, (pat.ms * 2.2) / 1000, 'sine', pat.vol * 0.95, 0);
        // Soft ocean breeze shimmer on fishing track every 8 steps
        if (bgmMode === 'fishing' && i % 8 === 0) {
          noiseBurst(0.55, 0.007, 0, 650);
        }
        bgmStep++;
      } catch (e) {}
    }, pat.ms);
  }

  function setBgmMode(nextMode) {
    const valid = BGM_PATTERNS[nextMode] ? nextMode : 'chill';
    if (valid === bgmMode && bgmTimer) return;
    bgmMode = valid;
    bgmStep = 0;
    if (isBgmOn() && userInteracted) startBgmLoop();
  }

  // Unlock audio & gently start BGM on first user gesture
  function unlockAudio() {
    if (!userInteracted) {
      userInteracted = true;
      getCtx();
      if (isBgmOn() && !bgmTimer) startBgmLoop();
    }
  }
  document.addEventListener('pointerdown', unlockAudio, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopBgmLoop();
    else if (isBgmOn() && userInteracted) startBgmLoop();
  });

  // ==================== 15 RICH PROCEDURAL SOUND EFFECTS ====================
  function play(kind) {
    if (!isSoundOn()) return;
    try {
      if (kind === 'tap') {
        tone(540, 0.05, 'sine', 0.038, 0, 620);
      } else if (kind === 'flip') {
        tone(420, 0.06, 'sine', 0.032, 0, 690);
      } else if (kind === 'correct') {
        tone(587.33, 0.11, 'triangle', 0.065, 0);
        tone(880, 0.18, 'triangle', 0.072, 0.075);
      } else if (kind === 'combo') {
        tone(659.25, 0.1, 'triangle', 0.065, 0);
        tone(880, 0.1, 'triangle', 0.07, 0.065);
        tone(1174.66, 0.24, 'triangle', 0.075, 0.13);
      } else if (kind === 'wrong') {
        tone(220, 0.13, 'sawtooth', 0.035, 0, 165);
        tone(165, 0.18, 'sawtooth', 0.035, 0.09, 130);
      } else if (kind === 'win') {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          tone(f, 0.24, 'triangle', 0.07, i * 0.085);
        });
      } else if (kind === 'cast') {
        // Fishing line whoosh + soft water plop
        tone(320, 0.16, 'sine', 0.035, 0, 740);
        noiseBurst(0.14, 0.03, 0.02, 1600);
        tone(240, 0.12, 'sine', 0.055, 0.22, 120);
        noiseBurst(0.11, 0.04, 0.22, 900);
      } else if (kind === 'bite') {
        // Splash + urgent double chime!
        noiseBurst(0.16, 0.06, 0, 1100);
        tone(880, 0.09, 'square', 0.035, 0.03);
        tone(1174.66, 0.14, 'square', 0.04, 0.12);
      } else if (kind === 'reel') {
        // Rapid reel clicks + big splash!
        [0, 0.07, 0.14, 0.21, 0.28, 0.35].forEach((d, idx) => {
          tone(680 + idx * 55, 0.04, 'triangle', 0.04, d);
        });
        noiseBurst(0.28, 0.065, 0.2, 1350);
        tone(523.25, 0.16, 'triangle', 0.065, 0.42);
        tone(1046.5, 0.24, 'triangle', 0.07, 0.52);
      } else if (kind === 'sword') {
        // Crisp energy blade slash
        noiseBurst(0.14, 0.06, 0, 2600);
        tone(960, 0.13, 'sawtooth', 0.04, 0, 280);
        tone(640, 0.12, 'triangle', 0.06, 0.06, 980);
      } else if (kind === 'crit') {
        // Heavy critical impact + heroic sparkle
        tone(150, 0.18, 'sawtooth', 0.07, 0, 65);
        noiseBurst(0.18, 0.075, 0, 1900);
        [783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
          tone(f, 0.16, 'triangle', 0.065, 0.06 + i * 0.05);
        });
      } else if (kind === 'bossHit') {
        tone(130, 0.22, 'sawtooth', 0.065, 0, 52);
        noiseBurst(0.16, 0.055, 0.02, 500);
      } else if (kind === 'coin') {
        tone(987.77, 0.08, 'sine', 0.06, 0);
        tone(1318.51, 0.22, 'sine', 0.065, 0.07);
      } else if (kind === 'levelup') {
        [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
          tone(f, 0.26, 'triangle', 0.075, i * 0.08);
        });
      } else if (kind === 'unlock') {
        [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
          tone(f, 0.28, 'sine', 0.065, i * 0.07);
        });
      }
    } catch (e) {}
  }

  // ==================== VISUAL EFFECT ANIMATIONS ====================
  function confetti(count) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#b692f6', '#fb923c', '#f472b6', '#38bdf8', '#4ade80', '#fde047'];
    const wrap = document.createElement('div');
    wrap.className = 'confetti-layer';
    const n = count || 34;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const dist = 80 + Math.random() * 195;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 90;
      const rot = (Math.random() * 720 - 360).toFixed(0);
      p.style.setProperty('--dx', dx.toFixed(1) + 'px');
      p.style.setProperty('--dy', dy.toFixed(1) + 'px');
      p.style.setProperty('--rot', rot + 'deg');
      p.style.setProperty('--dur', (0.85 + Math.random() * 0.65).toFixed(2) + 's');
      p.style.background = colors[i % colors.length];
      p.style.left = (42 + Math.random() * 16) + '%';
      p.style.top = (34 + Math.random() * 12) + '%';
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 1700);
  }

  function floatBadge(text, color) {
    const el = document.createElement('div');
    el.className = 'float-score-pop';
    el.textContent = text;
    if (color) el.style.color = color;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }

  function screenShake(heavy) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const app = document.getElementById('app');
    if (!app) return;
    const cls = heavy ? 'fx-shake-heavy' : 'fx-shake-light';
    app.classList.remove('fx-shake-light', 'fx-shake-heavy');
    void app.offsetWidth;
    app.classList.add(cls);
    setTimeout(() => app.classList.remove(cls), 420);
  }

  function hitFlash(color) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = document.createElement('div');
    el.className = 'fx-vignette-flash';
    el.style.setProperty('--fx-color', color || 'rgba(74, 222, 128, 0.32)');
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 460);
  }

  function sparkleBurst(emoji, count) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wrap = document.createElement('div');
    wrap.className = 'confetti-layer';
    const n = count || 12;
    const sym = emoji || '✨';
    for (let i = 0; i < n; i++) {
      const sp = document.createElement('span');
      sp.className = 'fx-sparkle-particle';
      sp.textContent = sym;
      const angle = (i / n) * Math.PI * 2 + (Math.random() * 0.35);
      const dist = 65 + Math.random() * 115;
      sp.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      sp.style.setProperty('--dy', (Math.sin(angle) * dist - 40).toFixed(1) + 'px');
      sp.style.left = '50%';
      sp.style.top = '40%';
      wrap.appendChild(sp);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 950);
  }

  // Tactile visual ripple on button clicks
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('button, .arcade-card, .bento-card');
    if (!btn) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = document.createElement('span');
    r.className = 'fx-tap-ring';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 420);
  }, { passive: true });

  // Interactive pointer spotlight sheen on Bento & Arcade cards
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.bento-card, .arcade-card, .dial-stage');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', mx.toFixed(1) + '%');
    card.style.setProperty('--my', my.toFixed(1) + '%');
  }, { passive: true });

  window.CPNS.FX = {
    isSoundOn,
    toggleSound,
    isBgmOn,
    toggleBgm,
    setBgmMode,
    play,
    confetti,
    floatBadge,
    screenShake,
    hitFlash,
    sparkleBurst
  };
})();
