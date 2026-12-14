window.CPNS = window.CPNS || {};

(function () {
  const SOUND_KEY = 'cpns_master_sound_on';
  let audioCtx = null;

  function isSoundOn() {
    try {
      const v = localStorage.getItem(SOUND_KEY);
      return v === null ? true : v === '1';
    } catch (e) {
      return true;
    }
  }

  function toggleSound() {
    const next = !isSoundOn();
    try { localStorage.setItem(SOUND_KEY, next ? '1' : '0'); } catch (e) {}
    if (next) play('tap');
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

  function tone(freq, dur, type, vol, delay) {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol || 0.06, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function play(kind) {
    if (!isSoundOn()) return;
    try {
      if (kind === 'tap') {
        tone(520, 0.055, 'sine', 0.035, 0);
      } else if (kind === 'correct') {
        tone(587.33, 0.11, 'triangle', 0.06, 0);
        tone(880, 0.16, 'triangle', 0.065, 0.075);
      } else if (kind === 'combo') {
        tone(659.25, 0.1, 'triangle', 0.06, 0);
        tone(880, 0.1, 'triangle', 0.065, 0.065);
        tone(1174.66, 0.22, 'triangle', 0.07, 0.13);
      } else if (kind === 'wrong') {
        tone(220, 0.13, 'sawtooth', 0.035, 0);
        tone(175, 0.18, 'sawtooth', 0.035, 0.09);
      } else if (kind === 'flip') {
        tone(440, 0.06, 'sine', 0.03, 0);
        tone(660, 0.08, 'sine', 0.03, 0.045);
      } else if (kind === 'win') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          tone(f, 0.22, 'triangle', 0.07, i * 0.09);
        });
      }
    } catch (e) {}
  }

  // Lightweight pure-DOM confetti burst (auto cleans up)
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
      const dist = 80 + Math.random() * 190;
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

  // Floating score popup (+10, COMBO x3!)
  function floatBadge(text, color) {
    const el = document.createElement('div');
    el.className = 'float-score-pop';
    el.textContent = text;
    if (color) el.style.color = color;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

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
    play,
    confetti,
    floatBadge
  };
})();
