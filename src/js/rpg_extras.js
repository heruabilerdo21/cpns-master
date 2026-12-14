window.CPNS = window.CPNS || {};

(function () {
  let petUid = 0;

  // ==================== 1. ABSEN HARIAN 7 HARI & 3 MISI HARIAN ====================
  const CHECKIN_REWARDS = [
    { day: 1, coins: 40, xp: 25, label: '+40 🪙 & +25 XP' },
    { day: 2, coins: 60, xp: 35, label: '+60 🪙 & +35 XP' },
    { day: 3, coins: 90, xp: 45, label: '+90 🪙 & +45 XP' },
    { day: 4, coins: 110, xp: 55, label: '+110 🪙 & +55 XP' },
    { day: 5, coins: 140, xp: 70, label: '+140 🪙 & +70 XP' },
    { day: 6, coins: 180, xp: 85, label: '+180 🪙 & +85 XP' },
    { day: 7, coins: 300, xp: 150, bait: 'mythic', label: '+300 🪙, +150 XP & 🌹 Umpan Mythic!' }
  ];

  const DAILY_QUESTS = [
    { id: 'dq_quiz', emoji: '📝', title: 'Pemanasan 5 Soal SKD', target: 5, coins: 50, xp: 30, desc: 'Jawab 5 soal hari ini (Latihan, Tryout, Duel, atau Game)' },
    { id: 'dq_fish', emoji: '🎣', title: 'Tangkap 2 Ikan SKD', target: 2, coins: 60, xp: 35, desc: 'Daratkan 2 ikan di Mancing RPG 4 Pulau' },
    { id: 'dq_game', emoji: '🎮', title: 'Main 1 Sesi Mini Game / Boss', target: 1, coins: 55, xp: 35, desc: 'Selesaikan minimal 1 sesi Arcade, Duel, atau Boss Battle' }
  ];

  function todayKey() {
    return window.CPNS && window.CPNS.Storage ? window.CPNS.Storage.todayKey() : new Date().toISOString().slice(0, 10);
  }

  function ensureDailyState(prof) {
    const tk = todayKey();
    if (!prof.dailyCheckin) prof.dailyCheckin = { streak: 0, lastDate: '' };
    if (!prof.dailyQuests || prof.dailyQuests.date !== tk) {
      prof.dailyQuests = { date: tk, prog: { dq_quiz: 0, dq_fish: 0, dq_game: 0 }, claimed: [] };
    }
    if (!prof.baits) prof.baits = { gold: 0, mythic: 0 };
    if (!prof.fishBag) prof.fishBag = {};
    if (!prof.ownedPets) prof.ownedPets = [];
    return prof;
  }

  function addDailyQuestProgress(prof, questId, delta) {
    ensureDailyState(prof);
    const cur = prof.dailyQuests.prog[questId] || 0;
    prof.dailyQuests.prog[questId] = cur + (delta || 1);
  }

  function canCheckinToday(prof) {
    ensureDailyState(prof);
    return prof.dailyCheckin.lastDate !== todayKey();
  }

  function claimDailyCheckin(prof) {
    ensureDailyState(prof);
    const tk = todayKey();
    if (prof.dailyCheckin.lastDate === tk) return null;
    const nextDay = (prof.dailyCheckin.streak % 7) + 1;
    const rew = CHECKIN_REWARDS[nextDay - 1];
    prof.dailyCheckin.streak = nextDay;
    prof.dailyCheckin.lastDate = tk;
    prof.coins = (typeof prof.coins === 'number' ? prof.coins : 60) + rew.coins;
    prof.xp = (prof.xp || 0) + rew.xp;
    if (rew.bait) prof.baits[rew.bait] = (prof.baits[rew.bait] || 0) + 1;
    return rew;
  }

  function claimDailyQuest(prof, questId) {
    ensureDailyState(prof);
    const q = DAILY_QUESTS.find(x => x.id === questId);
    if (!q) return null;
    if (prof.dailyQuests.claimed.includes(questId)) return null;
    const val = prof.dailyQuests.prog[questId] || 0;
    if (val < q.target) return null;
    prof.dailyQuests.claimed.push(questId);
    prof.coins = (typeof prof.coins === 'number' ? prof.coins : 60) + q.coins;
    prof.xp = (prof.xp || 0) + q.xp;
    return q;
  }

  function countUnclaimedDaily(prof) {
    ensureDailyState(prof);
    let cnt = canCheckinToday(prof) ? 1 : 0;
    for (const q of DAILY_QUESTS) {
      if ((prof.dailyQuests.prog[q.id] || 0) >= q.target && !prof.dailyQuests.claimed.includes(q.id)) cnt++;
    }
    return cnt;
  }

  // ==================== 2. SISTEM PET / PENDAMPING 3D BERANIMASI ====================
  const PETS = [
    {
      id: 'none', name: 'Tanpa Pet', emoji: '⚪', price: 0, reqAch: null,
      bonusText: 'Tidak ada bonus aktif', luck: 0, atk: 0, hp: 0, coinPct: 0, xpPct: 0, unlockLabel: 'Default'
    },
    {
      id: 'mocil_cat', name: 'Kucing Mocil 💖', emoji: '🐱', price: 0, reqAch: 'mocacimocil',
      bonusText: '+1.5 Hoki Mancing & +12 HP Boss', luck: 1.5, atk: 1, hp: 12, coinPct: 5, xpPct: 5, unlockLabel: 'Achievement mocacimocil (Lv.2)'
    },
    {
      id: 'garuda_mini', name: 'Garuda Mini Emas', emoji: '🦅', price: 220, reqAch: null,
      bonusText: '+4 ATK Boss & +15% Koin SKD', luck: 1, atk: 4, hp: 10, coinPct: 15, xpPct: 0, unlockLabel: '🪙 220 Koin'
    },
    {
      id: 'robo_tiu', name: 'Robo-TIU Cyber', emoji: '🤖', price: 320, reqAch: null,
      bonusText: '+5 ATK Boss & +20% XP RPG', luck: 1, atk: 5, hp: 15, coinPct: 5, xpPct: 20, unlockLabel: '🪙 320 Koin'
    },
    {
      id: 'aqua_dragon', name: 'Bayi Naga Air', emoji: '🐉', price: 380, reqAch: null,
      bonusText: '+3 Hoki Ikan Diamond/Rose & +15 HP', luck: 3, atk: 3, hp: 15, coinPct: 10, xpPct: 10, unlockLabel: '🪙 380 Koin'
    },
    {
      id: 'phoenix_rose', name: 'Phoenix Rose Mythic', emoji: '🔥', price: 680, reqAch: 'boss_raid',
      bonusText: '+4.5 Hoki, +8 ATK, +25 HP & +25% Koin!', luck: 4.5, atk: 8, hp: 25, coinPct: 25, xpPct: 20, unlockLabel: 'Kalahkan Raja CAT atau 🪙 680'
    }
  ];

  function isPetUnlocked(pet, prof) {
    if (!pet || pet.id === 'none') return true;
    if (!prof) return false;
    if (Array.isArray(prof.ownedPets) && prof.ownedPets.includes(pet.id)) return true;
    if (pet.reqAch && window.CPNS && window.CPNS.Avatar) {
      const a = window.CPNS.Avatar.ACHIEVEMENTS.find(x => x.id === pet.reqAch);
      if (a && a.check(prof)) return true;
    }
    return false;
  }

  function getActivePet(prof) {
    const id = (prof && prof.activePet) || 'none';
    const pet = PETS.find(p => p.id === id) || PETS[0];
    return isPetUnlocked(pet, prof) ? pet : PETS[0];
  }

  function renderPet3DSVG(petId, size) {
    if (!petId || petId === 'none') return '';
    const sz = size || 58;
    const ink = '#141418';
    let art = '';
    if (petId === 'mocil_cat') {
      art = `
        <ellipse cx="40" cy="72" rx="20" ry="4.5" fill="rgba(0,0,0,0.34)"/>
        <path d="M58 58 Q74 50 70 34" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round" class="char-hair-sway"/>
        <path d="M58 58 Q74 50 70 34" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round" class="char-hair-sway"/>
        <polygon points="18,28 14,8 33,19" fill="#f472b6" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="62,28 66,8 47,19" fill="#f472b6" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="40" cy="41" r="23" fill="#fbcfe8" stroke="${ink}" stroke-width="3"/>
        <path d="M48 19 A23 23 0 0 1 48 63 A18 23 0 0 0 48 19 Z" fill="#f472b6" opacity="0.45"/>
        <g class="char-eyes-anim">
          <ellipse cx="31" cy="39" rx="6.4" ry="8" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="31.5" cy="39.5" r="2.8" fill="${ink}"/><circle cx="32.6" cy="38" r="1" fill="#ffffff"/>
          <ellipse cx="49" cy="39" rx="6.4" ry="8" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="49.5" cy="39.5" r="2.8" fill="${ink}"/><circle cx="50.6" cy="38" r="1" fill="#ffffff"/>
        </g>
        <ellipse cx="22" cy="48" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.72"/>
        <ellipse cx="58" cy="48" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.72"/>
        <path d="M36 49 Q40 53.5 44 49" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M40 16 C40 12 34 10 34 15 C34 19 40 23 40 23 C40 23 46 19 46 15 C46 10 40 12 40 16 Z" fill="#f43f5e" stroke="${ink}" stroke-width="1.6" class="aura-twinkle-1"/>
      `;
    } else if (petId === 'garuda_mini') {
      art = `
        <ellipse cx="40" cy="72" rx="20" ry="4.5" fill="rgba(0,0,0,0.34)"/>
        <path d="M18 44 C3 26 8 17 25 30 Z" fill="#facc15" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" class="char-arm-l"/>
        <path d="M62 44 C77 26 72 17 55 30 Z" fill="#facc15" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" class="char-arm-r"/>
        <polygon points="31,19 40,5 49,19" fill="#fde047" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="40" cy="42" rx="21" ry="22" fill="#eab308" stroke="${ink}" stroke-width="3"/>
        <path d="M47 21 A21 22 0 0 1 47 63 A16 22 0 0 0 47 21 Z" fill="#b45309" opacity="0.45"/>
        <g class="char-eyes-anim">
          <ellipse cx="31" cy="36" rx="6.2" ry="7.6" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="31.8" cy="36.5" r="2.7" fill="${ink}"/>
          <ellipse cx="49" cy="36" rx="6.2" ry="7.6" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="49.8" cy="36.5" r="2.7" fill="${ink}"/>
        </g>
        <path d="M24 29 L36 32 M56 29 L44 32" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="35,45 45,45 40,54" fill="#f97316" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
      `;
    } else if (petId === 'robo_tiu') {
      art = `
        <ellipse cx="40" cy="72" rx="18" ry="4.5" fill="rgba(56,189,248,0.4)"/>
        <line x1="40" y1="9" x2="40" y2="21" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="40" cy="9" r="5" fill="#fde047" stroke="${ink}" stroke-width="2.2"/>
        <rect x="16" y="21" width="48" height="40" rx="14" fill="#38bdf8" stroke="${ink}" stroke-width="3"/>
        <path d="M50 21 H54 A10 10 0 0 1 64 31 V51 A10 10 0 0 1 54 61 H50 Z" fill="#0284c7" opacity="0.55"/>
        <rect x="22" y="30" width="36" height="20" rx="8" fill="#141418"/>
        <ellipse cx="32" cy="40" rx="4.8" ry="6" fill="#ffffff"/>
        <circle cx="33" cy="40" r="2.2" fill="#0284c7"/>
        <ellipse cx="48" cy="40" rx="4.8" ry="6" fill="#ffffff"/>
        <circle cx="49" cy="40" r="2.2" fill="#ec4899"/>
        <ellipse cx="40" cy="65" rx="10" ry="3.5" fill="#38bdf8" stroke="${ink}" stroke-width="1.6" class="aura-twinkle-1"/>
      `;
    } else if (petId === 'aqua_dragon') {
      art = `
        <ellipse cx="40" cy="72" rx="20" ry="4.5" fill="rgba(6,182,212,0.4)"/>
        <path d="M18 44 C3 28 9 17 25 32 Z" fill="#38bdf8" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" class="char-arm-l"/>
        <path d="M62 44 C77 28 71 17 55 32 Z" fill="#38bdf8" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" class="char-arm-r"/>
        <polygon points="25,22 18,7 34,18" fill="#fde047" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="55,22 62,7 46,18" fill="#fde047" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="40" cy="42" r="22" fill="#06b6d4" stroke="${ink}" stroke-width="3"/>
        <path d="M48 21 A22 22 0 0 1 48 63 A17 22 0 0 0 48 21 Z" fill="#0369a1" opacity="0.5"/>
        <g class="char-eyes-anim">
          <ellipse cx="31" cy="38" rx="6.2" ry="7.8" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="31.5" cy="38.5" r="2.8" fill="${ink}"/>
          <ellipse cx="49" cy="38" rx="6.2" ry="7.8" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="49.5" cy="38.5" r="2.8" fill="${ink}"/>
        </g>
        <path d="M33 51 Q40 57 47 51" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
      `;
    } else {
      // phoenix_rose
      art = `
        <ellipse cx="40" cy="72" rx="22" ry="5" fill="rgba(244,63,94,0.45)"/>
        <path d="M18 46 C2 20 12 10 28 30 Z" fill="#fb7185" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" class="char-arm-l"/>
        <path d="M62 46 C78 20 68 10 52 30 Z" fill="#fb7185" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" class="char-arm-r"/>
        <polygon points="29,21 40,4 51,21" fill="#fde047" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="40" cy="42" rx="20" ry="22" fill="#f43f5e" stroke="${ink}" stroke-width="3"/>
        <path d="M46 21 A20 22 0 0 1 46 63 A15 22 0 0 0 46 21 Z" fill="#be123c" opacity="0.5"/>
        <g class="char-eyes-anim">
          <ellipse cx="31" cy="36" rx="6.2" ry="7.6" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="31.6" cy="36.5" r="2.6" fill="${ink}"/>
          <ellipse cx="49" cy="36" rx="6.2" ry="7.6" fill="#ffffff" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="49.6" cy="36.5" r="2.6" fill="${ink}"/>
        </g>
        <path d="M24 29 L36 32 M56 29 L44 32" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="35,45 45,45 40,53" fill="#fde047" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
      `;
    }
    return `<svg viewBox="0 0 80 78" width="${sz}" height="${sz}" class="pet-3d-svg" aria-hidden="true">${art}</svg>`;
  }

  // ==================== 3. PASAR IKAN HARIAN, UMPAN SPESIAL & LUCKY SPIN ====================
  const BAITS = [
    { id: 'gold', name: 'Umpan Emas (3×)', emoji: '✨', price: 45, qty: 3, luckBonus: 5, desc: 'Naikkan peluang ikan Gold & Diamond secara drastis!' },
    { id: 'mythic', name: 'Umpan Mythic Rose (3×)', emoji: '🌹', price: 95, qty: 3, luckBonus: 11, desc: 'Magnet kuat ikan Diamond & Rose Kolosal (×2.5 hoki)!' }
  ];

  const FISH_SELL_BASE = { Bronze: 12, Silver: 24, Gold: 48, Diamond: 95, Rose: 185 };

  function getDailyHotRarity() {
    const d = new Date();
    const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
    const list = ['Bronze', 'Silver', 'Gold', 'Diamond', 'Rose'];
    return list[seed % list.length];
  }

  function getFishSellPrice(fish) {
    const base = FISH_SELL_BASE[fish.rarity] || 15;
    const isHot = fish.rarity === getDailyHotRarity();
    return Math.round(base * (isHot ? 1.5 : 1));
  }

  const SPIN_PRIZES = [
    { id: 'c35', label: '+35 🪙', color: '#7c3aed', coins: 35, xp: 0 },
    { id: 'xp50', label: '+50 XP', color: '#2563eb', coins: 0, xp: 50 },
    { id: 'c75', label: '+75 🪙', color: '#059669', coins: 75, xp: 0 },
    { id: 'bait_g', label: '2× ✨ Umpan', color: '#d97706', coins: 0, xp: 0, bait: 'gold', baitQty: 2 },
    { id: 'c150', label: '+150 🪙', color: '#db2777', coins: 150, xp: 0 },
    { id: 'xp100', label: '+100 XP', color: '#4f46e5', coins: 0, xp: 100 },
    { id: 'bait_m', label: '1× 🌹 Mythic', color: '#e11d48', coins: 0, xp: 0, bait: 'mythic', baitQty: 1 },
    { id: 'jackpot', label: '💎 250 🪙', color: '#eab308', coins: 250, xp: 50 }
  ];

  function canFreeSpinToday(prof) {
    return (prof && prof.lastFreeSpinDate) !== todayKey();
  }

  function rollLuckySpin(prof, isPaid) {
    ensureDailyState(prof);
    if (isPaid) {
      const coins = typeof prof.coins === 'number' ? prof.coins : 60;
      if (coins < 40) return { ok: false, error: '🪙 Koin butuh 40 untuk putaran ekstra!' };
      prof.coins = coins - 40;
    } else {
      if (!canFreeSpinToday(prof)) return { ok: false, error: 'Spin gratis hari ini sudah dipakai! Bisa pakai 40 🪙 atau tunggu besok.' };
      prof.lastFreeSpinDate = todayKey();
    }
    // Weighted slightly toward fair fun rewards
    const weights = [20, 18, 16, 15, 10, 10, 7, 4];
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (let i = 0; i < weights.length; i++) {
      r -= weights[i];
      if (r <= 0) { idx = i; break; }
    }
    const prize = SPIN_PRIZES[idx];
    if (prize.coins) prof.coins = (typeof prof.coins === 'number' ? prof.coins : 60) + prize.coins;
    if (prize.xp) prof.xp = (prof.xp || 0) + prize.xp;
    if (prize.bait) prof.baits[prize.bait] = (prof.baits[prize.bait] || 0) + (prize.baitQty || 1);
    return { ok: true, idx, prize };
  }

  function renderSpinWheelSVG(rotationDeg) {
    const n = SPIN_PRIZES.length;
    const step = 360 / n;
    let slices = '';
    for (let i = 0; i < n; i++) {
      const a0 = (i * step - 90) * Math.PI / 180;
      const a1 = ((i + 1) * step - 90) * Math.PI / 180;
      const x0 = 110 + 98 * Math.cos(a0), y0 = 110 + 98 * Math.sin(a0);
      const x1 = 110 + 98 * Math.cos(a1), y1 = 110 + 98 * Math.sin(a1);
      const midA = ((i + 0.5) * step - 90) * Math.PI / 180;
      const tx = 110 + 62 * Math.cos(midA), ty = 110 + 62 * Math.sin(midA);
      const rot = (i + 0.5) * step;
      slices += `
        <path d="M110 110 L${x0.toFixed(1)} ${y0.toFixed(1)} A98 98 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${SPIN_PRIZES[i].color}" stroke="#18181b" stroke-width="2"/>
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle" dominant-baseline="middle" transform="rotate(${rot} ${tx.toFixed(1)} ${ty.toFixed(1)})">${SPIN_PRIZES[i].label}</text>
      `;
    }
    return `
      <div class="spin-wheel-wrap">
        <div class="spin-pointer">▼</div>
        <svg viewBox="0 0 220 220" width="220" height="220" class="spin-wheel-svg" style="transform:rotate(${rotationDeg || 0}deg)" aria-hidden="true">
          ${slices}
          <circle cx="110" cy="110" r="18" fill="#18181b" stroke="#fde047" stroke-width="3.5"/>
          <text x="110" y="114" text-anchor="middle" fill="#fde047" font-size="13" font-weight="900">★</text>
        </svg>
      </div>
    `;
  }

  // ==================== 4. MODE DUEL 1v1 TANTANG TEMAN (KODE WA OFFLINE/ONLINE!) ====================
  function encodeDuelCode(payload) {
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return 'DUEL26-' + b64;
  }

  function decodeDuelCode(raw) {
    const clean = String(raw || '').trim();
    const match = clean.match(/DUEL26-([A-Za-z0-9_-]+)/);
    if (!match) throw new Error('Kode Duel tidak valid! Pastikan diawali DUEL26-...');
    let b64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const json = decodeURIComponent(escape(atob(b64)));
    const data = JSON.parse(json);
    if (!data || !Array.isArray(data.qIds) || data.qIds.length === 0) {
      throw new Error('Isi kode Duel rusak.');
    }
    return data;
  }

  // ==================== 5. COUNTDOWN UJIAN & SMART RADAR SUBTOPIK LEMAH ====================
  function getCountdownInfo(prof) {
    const targetStr = (prof && prof.examDate) || '2026-10-15';
    const instansi = (prof && prof.target) || 'CPNS 2026 • SKD Umum';
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const parts = targetStr.split('-').map(Number);
    const targetMid = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]).getTime() : todayMid + 90 * 86400000;
    const daysLeft = Math.ceil((targetMid - todayMid) / 86400000);
    return { targetStr, instansi, daysLeft };
  }

  function getWeakSubtopics(prof) {
    const stats = (prof && prof.subtopicStats) || {};
    const list = Object.entries(stats)
      .filter(([, v]) => v && v.max > 0)
      .map(([subtopic, v]) => ({
        subtopic,
        category: v.category,
        pct: Math.round((v.earned / v.max) * 100),
        attempts: v.attempts
      }))
      .sort((a, b) => a.pct - b.pct);
    if (list.length >= 2) return list.slice(0, 2);
    // Smart starter recommendations for SKD 2026 new syllabus!
    return [
      { subtopic: 'Numerik (Kecukupan Data)', category: 'TIU', pct: null, attempts: 0 },
      { subtopic: 'Figural (Penalaran Matriks 2026)', category: 'TIU', pct: null, attempts: 0 }
    ];
  }

  // ==================== 6. PEMBUAT WALLPAPER / KARTU TARGET NIP 2026 (PNG HD 1080×1920) ====================
  const NIP_QUOTES = [
    'Bismillah, Tahun 2026 Lulus Passing Grade & Dapat NIP! 🚀',
    'Belajar konsisten tiap hari, kalahkan rasa malas, raih seragam ASN!',
    'Satu soal lebih cepat hari ini = satu langkah lebih dekat menuju NIP 2026!',
    'Tidak ada hasil yang mengkhianati usaha. Pejuang SKD Pantang Menyerah!',
    'Fokus, Doa, Latihan, & Menang SKD CPNS 2026!'
  ];

  const NIP_THEMES = [
    { id: 'aurora', name: 'Aurora Ungu', c1: '#1e1b4b', c2: '#4c1d95', c3: '#0f172a', accent: '#c4b5fd' },
    { id: 'sakura', name: 'Sakura Love', c1: '#500724', c2: '#9d174d', c3: '#1f1024', accent: '#fbcfe8' },
    { id: 'garuda', name: 'Emas Garuda', c1: '#451a03', c2: '#92400e', c3: '#18110c', accent: '#fde047' },
    { id: 'cyber', name: 'Cyber Biru', c1: '#082f49', c2: '#0369a1', c3: '#050814', accent: '#7dd3fc' }
  ];

  function svgToImage(svgStr) {
    return new Promise((resolve) => {
      try {
        const clean = svgStr.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
        const blob = new Blob([clean], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
        img.src = url;
      } catch (e) { resolve(null); }
    });
  }

  async function downloadTargetNipCard(prof, opts) {
    const o = opts || {};
    const theme = NIP_THEMES.find(t => t.id === o.themeId) || NIP_THEMES[0];
    const instansi = (o.instansi || prof.target || 'Instansi Impian 2026').trim();
    const formasi = (o.formasi || 'Calon ASN 2026').trim();
    const quote = (o.quote || NIP_QUOTES[0]).trim();
    const cd = getCountdownInfo(prof);
    const Avatar = window.CPNS && window.CPNS.Avatar;
    const rpg = Avatar ? Avatar.getRpgProgress(prof) : { level: 1, title: 'Pejuang NIP' };
    const pet = getActivePet(prof);

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');

    // Gradient Background
    const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
    bg.addColorStop(0, theme.c1);
    bg.addColorStop(0.5, theme.c2);
    bg.addColorStop(1, theme.c3);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    // Glow Orbs
    const orb1 = ctx.createRadialGradient(240, 340, 20, 240, 340, 420);
    orb1.addColorStop(0, 'rgba(255,255,255,0.22)');
    orb1.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, 1080, 1920);

    const orb2 = ctx.createRadialGradient(840, 1460, 20, 840, 1460, 460);
    orb2.addColorStop(0, 'rgba(250,204,21,0.22)');
    orb2.addColorStop(1, 'rgba(250,204,21,0)');
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, 1080, 1920);

    function rRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    }

    // Outer Glass Frame
    rRect(64, 72, 952, 1776, 56);
    ctx.fillStyle = 'rgba(18,18,26,0.68)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();

    // Top Pill
    rRect(240, 130, 600, 68, 34);
    ctx.fillStyle = '#facc15';
    ctx.fill();
    ctx.fillStyle = '#18181b';
    ctx.font = 'bold 30px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎯 TARGET NIP CPNS 2026', 540, 175);

    // Draw HD Character SVG + Pet SVG (exact 180:250 tall cartoon ratio!)
    if (Avatar) {
      const avSvg = Avatar.renderAvatarSVG(prof.avatar, { size: 420, pose: 'happy' });
      const avImg = await svgToImage(avSvg);
      if (avImg) {
        ctx.drawImage(avImg, 330, 224, 420, 583);
      }
      if (pet && pet.id !== 'none') {
        const petSvg = renderPet3DSVG(pet.id, 180);
        const petImg = await svgToImage(petSvg);
        if (petImg) {
          ctx.drawImage(petImg, 730, 600, 175, 175);
        }
      }
    }

    // Name & RPG Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 68px Georgia, serif';
    ctx.fillText((prof.name || 'Pejuang NIP').slice(0, 22), 540, 900);

    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText(`Lv.${rpg.level} ${rpg.title}${pet && pet.id !== 'none' ? ' • ' + pet.emoji + ' ' + pet.name : ''}`, 540, 960);

    // Instansi & Formasi Box
    rRect(116, 1020, 848, 250, 34);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#a1a1aa';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText('INSTANSI & FORMASI IMPIAN', 540, 1076);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText(instansi.slice(0, 30), 540, 1148);
    ctx.fillStyle = '#e4e4e7';
    ctx.font = 'bold 32px system-ui, sans-serif';
    ctx.fillText(formasi.slice(0, 36), 540, 1212);

    // Countdown Badge
    rRect(180, 1310, 720, 100, 28);
    ctx.fillStyle = 'rgba(250,204,21,0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(250,204,21,0.5)';
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 36px system-ui, sans-serif';
    ctx.fillText(cd.daysLeft > 0 ? `⏳ H-${cd.daysLeft} Menuju Tes SKD 2026` : '🔥 SIAP TEMPUR SKD CPNS 2026!', 540, 1372);

    // Wrapped Quote
    ctx.fillStyle = '#f4f4f5';
    ctx.font = 'italic 34px Georgia, serif';
    const words = (`"${quote}"`).split(' ');
    let line = '';
    let y = 1496;
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > 820) {
        ctx.fillText(line, 540, y);
        line = w;
        y += 48;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 540, y);

    // Footer Credit
    ctx.fillStyle = '#a1a1aa';
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.fillText('CPNS Master 2026 • heruabilerdo21.github.io/cpns-master', 540, 1745);
    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('Created by Heru Abilerdo (@heruabilerd)', 540, 1788);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `target-nip-2026-${(prof.name || 'pejuang').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    a.click();
  }

  // ==================== 7. 8 ADEGAN 3D BERTEMA UNTUK SEMUA MINIGAME (+ KARAKTER HD & PET!) ====================
  function renderMiniGameScene(gameType, prof, opts) {
    const o = opts || {};
    const Avatar = window.CPNS && window.CPNS.Avatar;
    const myAv = Avatar ? Avatar.normalizeAvatar(prof && prof.avatar) : null;
    const activePet = getActivePet(prof);
    const mood = o.mood || 'idle'; // 'idle' | 'happy' | 'hurt'
    const streak = o.streak || 0;
    const pose = mood === 'happy' ? 'attack' : mood === 'hurt' ? 'hurt' : 'idle';

    const scenes = {
      math: {
        loc: '🏫 Ruang Kelas Matematika',
        bg: 'linear-gradient(165deg, #273449 0%, #3b4a5e 52%, #5c4033 100%)',
        idleBubble: 'Yuk hitung cepat di papan tulis!',
        happyBubble: streak >= 3 ? `🔥 COMBO ×${streak}! Jago Matematika!` : '✅ Rumus masuk! Lanjut!',
        hurtBubble: '😅 Ups, cek lagi hitungnya!',
        svg: `
          <!-- Jendela Kelas & Sinar Matahari -->
          <rect x="24" y="16" width="84" height="72" rx="6" fill="#7dd3fc" stroke="#fef3c7" stroke-width="4"/>
          <line x1="66" y1="16" x2="66" y2="88" stroke="#fef3c7" stroke-width="3"/>
          <line x1="24" y1="52" x2="108" y2="52" stroke="#fef3c7" stroke-width="3"/>
          <polygon points="24,16 108,16 188,165 65,165" fill="rgba(254,240,138,0.14)"/>
          <!-- Papan Tulis Hijau Sekolah -->
          <rect x="148" y="14" width="290" height="92" rx="8" fill="#14532d" stroke="#b45309" stroke-width="6"/>
          <g fill="#dcfce7" opacity="0.72" font-family="monospace" font-weight="800">
            <text x="166" y="42" font-size="15">a² − b² = (a+b)(a−b)</text>
            <text x="166" y="66" font-size="14">3/8 = 37,5%   •   2, 4, 8, 16</text>
            <text x="166" y="88" font-size="13" fill="#fde047">TARGET TIU SKD 2026 ★</text>
          </g>
          <!-- Jam Dinding Kelas -->
          <circle cx="486" cy="38" r="20" fill="#fefce8" stroke="#92400e" stroke-width="3.5"/>
          <line x1="486" y1="38" x2="486" y2="26" stroke="#18181b" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="486" y1="38" x2="496" y2="42" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
          <!-- Lantai & Meja Kayu Sekolah -->
          <rect x="0" y="122" width="540" height="48" fill="#78350f"/>
          <rect x="330" y="106" width="160" height="16" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>
          <rect x="348" y="122" width="12" height="44" fill="#92400e"/><rect x="460" y="122" width="12" height="44" fill="#92400e"/>
        `
      },
      typo: {
        loc: '🔍 Ruang Detektif EYD V',
        bg: 'linear-gradient(165deg, #2b1d12 0%, #452c1b 55%, #1c1410 100%)',
        idleBubble: 'Periksa berkas! Cari kata tak baku!',
        happyBubble: streak >= 3 ? `🔍 Mata Elang ×${streak}! Semua typo ketahuan!` : '✅ Ejaan baku KBBI aman!',
        hurtBubble: '😅 Jebakan EYD! Ingat kata bakunya!',
        svg: `
          <!-- Rak Buku KBBI -->
          <rect x="22" y="14" width="128" height="106" rx="6" fill="#3f2314" stroke="#78350f" stroke-width="3"/>
          <rect x="30" y="26" width="16" height="36" rx="2" fill="#dc2626"/><rect x="49" y="22" width="14" height="40" rx="2" fill="#2563eb"/>
          <rect x="66" y="28" width="18" height="34" rx="2" fill="#d97706"/><rect x="88" y="24" width="15" height="38" rx="2" fill="#16a34a"/>
          <rect x="106" y="26" width="18" height="36" rx="2" fill="#7c3aed"/>
          <rect x="26" y="64" width="120" height="5" fill="#92400e"/>
          <!-- Papan Investigasi Kasus EYD -->
          <rect x="172" y="16" width="225" height="86" rx="8" fill="#92400e" stroke="#f59e0b" stroke-width="4"/>
          <rect x="188" y="28" width="62" height="44" rx="4" fill="#fef3c7" transform="rotate(-4 219 50)"/>
          <text x="200" y="54" font-size="11" font-weight="900" fill="#991b1b">APOTEK ✓</text>
          <rect x="274" y="30" width="70" height="46" rx="4" fill="#fef3c7" transform="rotate(4 309 53)"/>
          <text x="285" y="56" font-size="11" font-weight="900" fill="#166534">RISIKO ✓</text>
          <line x1="230" y1="42" x2="296" y2="44" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
          <!-- Lampu Detektif Hangat -->
          <polygon points="445,14 485,14 520,155 410,155" fill="rgba(253,224,71,0.16)"/>
          <path d="M445 14 Q465 4 485 14 Z" fill="#facc15"/>
          <rect x="0" y="122" width="540" height="48" fill="#291a10"/>
        `
      },
      tkp5: {
        loc: '🏛️ Loket Pelayanan Publik ASN',
        bg: 'linear-gradient(165deg, #064e3b 0%, #0f3b3a 55%, #111827 100%)',
        idleBubble: 'Layani warga dengan sikap Poin 5!',
        happyBubble: streak >= 3 ? `🌟 ASN Teladan ×${streak}! Pelayanan Prima!` : '✅ Solutif & BerAKHLAK!',
        hurtBubble: '😅 Itu baru Poin 4, cari yang lebih proaktif!',
        svg: `
          <!-- Layar Antrean Digital -->
          <rect x="184" y="14" width="180" height="58" rx="10" fill="#090d16" stroke="#34d399" stroke-width="3"/>
          <text x="274" y="36" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="800">LOKET PELAYANAN PRIMA</text>
          <text x="274" y="58" text-anchor="middle" fill="#fde047" font-size="18" font-weight="900">A-005 • POIN 5</text>
          <!-- Jendela Kaca Kantor Modern -->
          <rect x="26" y="18" width="120" height="84" rx="8" fill="rgba(167,243,208,0.18)" stroke="#6ee7b7" stroke-width="2.5"/>
          <!-- Tanaman Hias -->
          <ellipse cx="476" cy="84" rx="22" ry="26" fill="#10b981"/><ellipse cx="462" cy="92" rx="14" ry="18" fill="#059669"/>
          <rect x="462" y="102" width="28" height="24" rx="4" fill="#b45309"/>
          <!-- Meja Loket -->
          <rect x="0" y="122" width="540" height="48" fill="#1e293b"/>
          <rect x="210" y="106" width="210" height="22" rx="6" fill="#f8fafc" stroke="#10b981" stroke-width="2.5"/>
          <text x="315" y="121" text-anchor="middle" fill="#065f46" font-size="10" font-weight="900">ASN BerAKHLAK 2026</text>
        `
      },
      memory: {
        loc: '📚 Perpustakaan Klasik UUD 1945',
        bg: 'linear-gradient(165deg, #312e81 0%, #3b1d5e 52%, #1e1b2e 100%)',
        idleBubble: 'Ingat posisi kartu & hafalkan materinya!',
        happyBubble: '✨ Cocok! Daya ingatmu tajam banget!',
        hurtBubble: '🤔 Ingat baik-baik letak kartunya ya!',
        svg: `
          <!-- Rak Perpustakaan Megah -->
          <rect x="20" y="14" width="145" height="110" rx="6" fill="#1e1b4b" stroke="#818cf8" stroke-width="2.5"/>
          <rect x="375" y="14" width="145" height="110" rx="6" fill="#1e1b4b" stroke="#818cf8" stroke-width="2.5"/>
          <g opacity="0.85">
            <rect x="32" y="24" width="16" height="34" rx="2" fill="#f472b6"/><rect x="52" y="28" width="14" height="30" rx="2" fill="#38bdf8"/>
            <rect x="70" y="22" width="18" height="36" rx="2" fill="#facc15"/><rect x="92" y="26" width="16" height="32" rx="2" fill="#4ade80"/>
            <rect x="390" y="24" width="16" height="34" rx="2" fill="#a78bfa"/><rect x="412" y="22" width="18" height="36" rx="2" fill="#fb923c"/>
            <rect x="434" y="26" width="15" height="32" rx="2" fill="#38bdf8"/><rect x="454" y="24" width="16" height="34" rx="2" fill="#f43f5e"/>
          </g>
          <!-- Lampu Gantung Klasik -->
          <line x1="270" y1="0" x2="270" y2="22" stroke="#fde047" stroke-width="3"/>
          <ellipse cx="270" cy="26" rx="28" ry="9" fill="#fde047"/>
          <polygon points="242,26 298,26 360,150 180,150" fill="rgba(253,224,71,0.12)"/>
          <rect x="0" y="122" width="540" height="48" fill="#171526"/>
        `
      },
      logic: {
        loc: '⚖️ Ruang Sidang & Lab Logika',
        bg: 'linear-gradient(165deg, #0c4a6e 0%, #1e3a8a 52%, #0f172a 100%)',
        idleBubble: 'Uji premisnya: Sah atau Sesat Pikir?',
        happyBubble: streak >= 3 ? `🧠 Hakim Logika ×${streak}! Tajam!` : '✅ Deduksi & Induksi tepat!',
        hurtBubble: '😅 Awas jebakan sesat pikir!',
        svg: `
          <!-- Pilar Sidang Elegan -->
          <rect x="32" y="10" width="28" height="114" rx="4" fill="rgba(224,242,254,0.22)" stroke="#7dd3fc" stroke-width="2"/>
          <rect x="480" y="10" width="28" height="114" rx="4" fill="rgba(224,242,254,0.22)" stroke="#7dd3fc" stroke-width="2"/>
          <!-- Diagram Venn Neon Melayang -->
          <circle cx="242" cy="54" r="32" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
          <circle cx="288" cy="54" r="32" fill="rgba(192,132,252,0.18)" stroke="#c084fc" stroke-width="2.5"/>
          <text x="265" y="59" text-anchor="middle" fill="#fef08a" font-size="14" font-weight="900">P → Q</text>
          <!-- Lantai Marmer -->
          <rect x="0" y="122" width="540" height="48" fill="#0f172a"/>
          <line x1="0" y1="122" x2="540" y2="122" stroke="#38bdf8" stroke-width="2.5" opacity="0.65"/>
        `
      },
      trap: {
        loc: '🏟️ Panggung Studio Kuis TV',
        bg: 'linear-gradient(165deg, #500724 0%, #831843 48%, #1e1b4b 100%)',
        idleBubble: 'Cepat! Fakta Benar atau Jebakan?!',
        happyBubble: streak >= 3 ? `🔥 Bintang Kuis ×${streak}! Anti Jebakan!` : '✅ Keren! Tidak tertipu!',
        hurtBubble: '💥 Awas! Hampir kena buzzer jebakan!',
        svg: `
          <!-- Lampu Sorot Panggung -->
          <polygon points="80,0 130,0 240,165 40,165" fill="rgba(244,114,182,0.18)"/>
          <polygon points="410,0 460,0 500,165 300,165" fill="rgba(250,204,21,0.16)"/>
          <!-- Layar LED Studio -->
          <rect x="170" y="14" width="200" height="62" rx="12" fill="#090d16" stroke="#f472b6" stroke-width="3"/>
          <text x="270" y="42" text-anchor="middle" fill="#fde047" font-size="14" font-weight="900">STUDIO KUIS SKD</text>
          <text x="270" y="62" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="800">BENAR ✓  vs  JEBAKAN ✕</text>
          <!-- Lantai Panggung Neon -->
          <rect x="0" y="122" width="540" height="48" fill="#1c1026"/>
          <line x1="0" y1="122" x2="540" y2="122" stroke="#f472b6" stroke-width="3"/>
        `
      },
      matrix: {
        loc: '🧪 Lab Hologram Matriks 2026',
        bg: 'linear-gradient(165deg, #090d16 0%, #2e1065 52%, #0c4a6e 100%)',
        idleBubble: 'Scan pola baris & kolom matriks 3×3!',
        happyBubble: '🧪 Pola hologram terpecahkan! Genius!',
        hurtBubble: '😅 Coba cek warna & bentuk per baris!',
        svg: `
          <!-- Grid Hologram Lab -->
          <g stroke="#38bdf8" stroke-width="1.6" opacity="0.35" fill="none">
            <rect x="34" y="18" width="72" height="72" rx="8"/><line x1="58" y1="18" x2="58" y2="90"/><line x1="82" y1="18" x2="82" y2="90"/>
            <line x1="34" y1="42" x2="106" y2="42"/><line x1="34" y1="66" x2="106" y2="66"/>
            <rect x="434" y="18" width="72" height="72" rx="8"/><line x1="458" y1="18" x2="458" y2="90"/><line x1="482" y1="18" x2="482" y2="90"/>
            <line x1="434" y1="42" x2="506" y2="42"/><line x1="434" y1="66" x2="506" y2="66"/>
          </g>
          <circle cx="270" cy="58" r="42" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="8 6" class="aura-spin-slow" opacity="0.65"/>
          <rect x="0" y="122" width="540" height="48" fill="#0b1120"/>
          <line x1="0" y1="122" x2="540" y2="122" stroke="#22d3ee" stroke-width="2.5"/>
        `
      },
      duel: {
        loc: '🖥️ Arena Ujian CAT Duel 1v1',
        bg: 'linear-gradient(165deg, #1e1b4b 0%, #4c1d95 52%, #7c2d12 100%)',
        idleBubble: 'Fokus maksimal! Kalahkan skor temanmu!',
        happyBubble: '⚔️ Mantap! Poin duel bertambah!',
        hurtBubble: '😅 Tetap tenang, kejar di soal berikutnya!',
        svg: `
          <!-- Monitor Komputer CAT -->
          <rect x="38" y="28" width="88" height="58" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
          <text x="82" y="61" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="900">CAT 2026</text>
          <rect x="414" y="28" width="88" height="58" rx="8" fill="#0f172a" stroke="#fb923c" stroke-width="3"/>
          <text x="458" y="61" text-anchor="middle" fill="#fde047" font-size="13" font-weight="900">DUEL 1v1</text>
          <polygon points="270,10 296,62 270,114 244,62" fill="rgba(250,204,21,0.18)" stroke="#fde047" stroke-width="2"/>
          <rect x="0" y="122" width="540" height="48" fill="#18181b"/>
        `
      }
    };

    const sc = scenes[gameType] || scenes.math;
    const bubbleText = o.bubble || (mood === 'happy' ? sc.happyBubble : mood === 'hurt' ? sc.hurtBubble : sc.idleBubble);

    return `
      <div class="mg-scene-stage" style="background:${sc.bg}">
        <svg class="mg-scene-bg-svg" viewBox="0 0 540 170" preserveAspectRatio="none" aria-hidden="true">
          ${sc.svg}
        </svg>
        <div class="mg-scene-shader"></div>
        <div class="mg-scene-loc-badge">${sc.loc}</div>
        <div class="mg-scene-content">
          <div class="mg-scene-actors">
            ${Avatar && myAv ? Avatar.renderAvatarSVG(myAv, { size: 86, pose, facing: 'right' }) : ''}
            ${activePet && activePet.id !== 'none' ? `<div style="margin-left:-14px;margin-bottom:6px">${renderPet3DSVG(activePet.id, 44)}</div>` : ''}
          </div>
          <div class="mg-scene-bubble ${mood === 'happy' ? 'is-happy' : mood === 'hurt' ? 'is-hurt' : ''}">
            <div style="font-size:.66rem;font-weight:800;opacity:.78;margin-bottom:2px">${(prof && prof.name) ? prof.name : 'Pejuang NIP'}</div>
            <div>${bubbleText}</div>
          </div>
        </div>
      </div>
    `;
  }

  window.CPNS.Extras = {
    CHECKIN_REWARDS,
    DAILY_QUESTS,
    PETS,
    BAITS,
    SPIN_PRIZES,
    NIP_QUOTES,
    NIP_THEMES,
    ensureDailyState,
    addDailyQuestProgress,
    canCheckinToday,
    claimDailyCheckin,
    claimDailyQuest,
    countUnclaimedDaily,
    isPetUnlocked,
    getActivePet,
    renderPet3DSVG,
    renderMiniGameScene,
    getDailyHotRarity,
    getFishSellPrice,
    canFreeSpinToday,
    rollLuckySpin,
    renderSpinWheelSVG,
    encodeDuelCode,
    decodeDuelCode,
    getCountdownInfo,
    getWeakSubtopics,
    downloadTargetNipCard
  };
})();
