window.CPNS = window.CPNS || {};

(function () {
  // =========================================================================
  // CPNS MASTER 2026 — SEASON 1 MEGA-EXPANSION MODULE
  // 1. Basecamp / Kamar Belajar Karakter 2D/3D (Aquarium, Kristal, Piala!)
  // 2. CPNS Season Pass (Gratis 30 Level + 6 Bingkai Foto Profil Eksklusif!)
  // 3. Dokter Kelemahan (Smart Drill otomatis dari subtopik terlemah & soal salah)
  // 4. Smart Bot Scaling per Rank Tier (Perunggu -> Mythic ASN)
  // 5. Chat Filter Anti-Kata Kasar + Stiker Cepat Belajar
  // =========================================================================

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== 1. PROFILE FRAMES (SEASON PASS REWARDS) ====================
  const PROFILE_FRAMES = [
    { id: 'none',          name: 'Standar',        emoji: '⚪', cls: '' },
    { id: 'frame_gold',    name: 'Emas Nusantara', emoji: '🥇', cls: 'frame-gold' },
    { id: 'frame_neon',    name: 'Cyber Neon',     emoji: '💜', cls: 'frame-neon' },
    { id: 'frame_sakura',  name: 'Sakura Bidadari',emoji: '🌸', cls: 'frame-sakura' },
    { id: 'frame_diamond', name: 'Berlian SKD',    emoji: '💎', cls: 'frame-diamond' },
    { id: 'frame_fire',    name: 'Api Semangat',   emoji: '🔥', cls: 'frame-fire' },
    { id: 'frame_mythic',  name: 'Mahkota Mythic', emoji: '👑', cls: 'frame-mythic' }
  ];

  function getFrameClass(prof) {
    const id = (prof && prof.activeFrame) || 'none';
    const f = PROFILE_FRAMES.find(x => x.id === id);
    return f ? f.cls : '';
  }

  // ==================== 2. CPNS SEASON PASS — SEASON 1 (30 LEVELS GRATIS!) ====================
  const SEASON_INFO = {
    id: 's1_2026',
    title: 'Season 1: Jalan Menuju NIP 2026',
    xpPerLevel: 120,
    maxLevel: 30
  };

  const SEASON_REWARDS = (function () {
    const list = [];
    for (let lv = 1; lv <= 30; lv++) {
      if (lv === 3) {
        list.push({ level: lv, type: 'frame', frameId: 'frame_gold', emoji: '🥇', label: 'Bingkai Foto Emas Nusantara', coins: 80 });
      } else if (lv === 7) {
        list.push({ level: lv, type: 'decor', decorId: 'poster_nip', emoji: '🖼️', label: 'Dekor Poster Target NIP', coins: 100 });
      } else if (lv === 10) {
        list.push({ level: lv, type: 'frame', frameId: 'frame_neon', emoji: '💜', label: 'Bingkai Foto Cyber Neon', coins: 150 });
      } else if (lv === 14) {
        list.push({ level: lv, type: 'bait', baitType: 'gold', qty: 4, emoji: '✨', label: '4× Umpan Emas + 150 🪙', coins: 150 });
      } else if (lv === 18) {
        list.push({ level: lv, type: 'frame', frameId: 'frame_sakura', emoji: '🌸', label: 'Bingkai Foto Sakura Bidadari', coins: 220 });
      } else if (lv === 22) {
        list.push({ level: lv, type: 'frame', frameId: 'frame_diamond', emoji: '💎', label: 'Bingkai Foto Berlian SKD', coins: 300 });
      } else if (lv === 25) {
        list.push({ level: lv, type: 'bait', baitType: 'mythic', qty: 3, emoji: '🌹', label: '3× Umpan Mythic + 350 🪙', coins: 350 });
      } else if (lv === 27) {
        list.push({ level: lv, type: 'frame', frameId: 'frame_fire', emoji: '🔥', label: 'Bingkai Foto Api Semangat', coins: 400 });
      } else if (lv === 30) {
        list.push({ level: lv, type: 'frame', frameId: 'frame_mythic', emoji: '👑', label: 'Bingkai Mahkota Mythic + 1.500 🪙!', coins: 1500 });
      } else if (lv % 4 === 0) {
        list.push({ level: lv, type: 'bait', baitType: 'gold', qty: 2, emoji: '🪱', label: `2× Umpan Emas + ${60 + lv * 5} 🪙`, coins: 60 + lv * 5 });
      } else {
        const amt = 50 + lv * 10;
        list.push({ level: lv, type: 'coins', emoji: '🪙', label: `+${amt} Koin SKD`, coins: amt });
      }
    }
    return list;
  })();

  function getSeasonProgress(prof) {
    const xp = Math.max(0, (prof && prof.seasonXp) || 0);
    const level = Math.min(SEASON_INFO.maxLevel, Math.floor(xp / SEASON_INFO.xpPerLevel) + 1);
    const inLevel = level >= SEASON_INFO.maxLevel ? SEASON_INFO.xpPerLevel : (xp % SEASON_INFO.xpPerLevel);
    const pct = Math.min(100, Math.round((inLevel / SEASON_INFO.xpPerLevel) * 100));
    const claimed = Array.isArray(prof && prof.claimedSeason) ? prof.claimedSeason : [];
    let claimable = 0;
    SEASON_REWARDS.forEach(r => {
      if (r.level <= level && !claimed.includes(r.level)) claimable++;
    });
    return { xp, level, inLevel, need: SEASON_INFO.xpPerLevel, pct, claimed, claimable };
  }

  function addSeasonXp(prof, amount) {
    if (!prof || !amount) return;
    prof.seasonXp = Math.max(0, (prof.seasonXp || 0) + Math.round(amount));
  }

  function claimSeasonReward(prof, lv) {
    const prog = getSeasonProgress(prof);
    const rew = SEASON_REWARDS.find(r => r.level === lv);
    if (!rew || lv > prog.level) return { ok: false, error: 'Level Season belum tercapai!' };
    if (!Array.isArray(prof.claimedSeason)) prof.claimedSeason = [];
    if (prof.claimedSeason.includes(lv)) return { ok: false, error: 'Hadiah level ini sudah diklaim.' };

    prof.claimedSeason.push(lv);
    prof.coins = (typeof prof.coins === 'number' ? prof.coins : 60) + (rew.coins || 0);
    if (rew.type === 'frame' && rew.frameId) {
      if (!Array.isArray(prof.ownedFrames)) prof.ownedFrames = ['none'];
      if (!prof.ownedFrames.includes(rew.frameId)) prof.ownedFrames.push(rew.frameId);
      prof.activeFrame = rew.frameId;
    } else if (rew.type === 'bait') {
      if (!prof.baits) prof.baits = { gold: 0, mythic: 0 };
      prof.baits[rew.baitType] = (prof.baits[rew.baitType] || 0) + (rew.qty || 1);
    } else if (rew.type === 'decor' && rew.decorId) {
      if (!prof.basecamp) prof.basecamp = { theme: 'kamar_kos', ownedThemes: ['kamar_kos'], items: ['desk_basic'] };
      if (!Array.isArray(prof.basecamp.items)) prof.basecamp.items = ['desk_basic'];
      if (!prof.basecamp.items.includes(rew.decorId)) prof.basecamp.items.push(rew.decorId);
    }
    return { ok: true, reward: rew };
  }

  // ==================== 3. BASECAMP / KAMAR BELAJAR KARAKTER ====================
  const ROOM_THEMES = [
    { id: 'kamar_kos',         name: 'Kamar Kos Pejuang', emoji: '🛏️', price: 0,    wall1: '#232033', wall2: '#161422', floor: '#3b2b20', accent: '#a78bfa' },
    { id: 'studio_modern',     name: 'Studio Belajar Pro', emoji: '💻', price: 400,  wall1: '#172554', wall2: '#0f172a', floor: '#334155', accent: '#38bdf8' },
    { id: 'perpustakaan_emas', name: 'Pustaka Nusantara',  emoji: '📚', price: 900,  wall1: '#451a03', wall2: '#1c1008', floor: '#5c3a21', accent: '#facc15' },
    { id: 'kamar_sakura',      name: 'Kamar Sakura Anime', emoji: '🌸', price: 1200, wall1: '#500724', wall2: '#270a1d', floor: '#4a2c3a', accent: '#f472b6' },
    { id: 'penthouse_asn',     name: 'Penthouse ASN 2026', emoji: '🏙️', price: 2000, wall1: '#2e1065', wall2: '#09090b', floor: '#27272a', accent: '#e879f9' }
  ];

  const ROOM_ITEMS = [
    { id: 'desk_basic',    name: 'Kasur Pejuang Nyaman',    emoji: '🛏️', sprite: 'item_bed.png',           price: 0,   desc: 'Tempat istirahat nyaman di sudut kamar' },
    { id: 'pc_cat',        name: 'Meja PC CAT RGB',         emoji: '🖥️', sprite: 'item_pc_cat.png',        price: 250, desc: 'Meja gaming & monitor ganda khusus CAT BKN' },
    { id: 'sofa_cozy',     name: 'Sofa Santai Modern',      emoji: '🛋️', sprite: 'item_sofa.png',          price: 260, desc: 'Sofa 3-seater empuk untuk nongkrong bareng' },
    { id: 'poster_nip',    name: 'Poster Target NIP 2026',  emoji: '🖼️', sprite: 'item_poster_nip.png',    price: 180, desc: 'Bingkai bintang emas motivasi lulus CPNS' },
    { id: 'bookshelf',     name: 'Rak Buku Kisi-Kisi',      emoji: '📚', sprite: 'item_bookshelf.png',     price: 220, desc: 'Rak kayu tinggi penuh modul TWK, TIU & TKP' },
    { id: 'indoor_plants', name: 'Taman Mini Indoor',       emoji: '🪴', sprite: 'item_indoor_plants.png', price: 240, desc: 'Pot monstera & bunga segar pemanis kamar' },
    { id: 'coffee_bar',    name: 'Kedai Kopi Pejuang',      emoji: '☕', sprite: 'item_coffee_bar.png',    price: 320, desc: 'Meja espresso & roti hangat (Rumah Lv.2+)' },
    { id: 'trophy_rack',   name: 'Rak Piala Rank & Boss',   emoji: '🏆', sprite: 'item_trophy_rack.png',   price: 350, desc: 'Rak kayu dinding berisi piala emas & medali' },
    { id: 'aquarium',      name: 'Akuarium Ikan Mancing',   emoji: '🐠', sprite: 'item_aquarium.png',      price: 450, desc: 'Akuarium kaca 3D penuh ikan hasil mancingmu!' },
    { id: 'gem_case',      name: 'Etalase Permata Tambang', emoji: '💎', sprite: 'item_gem_case.png',      price: 500, desc: 'Lemari kaca kristal VIP (Rumah Lv.3+)' },
    { id: 'neon_strip',    name: 'Lampu Neon Estetik',      emoji: '🌈', sprite: null,                     price: 550, desc: 'Garis LED RGB bercahaya modern di dinding' }
  ];

  function getBasecamp(prof) {
    const bc = (prof && prof.basecamp) || {};
    const items = Array.isArray(bc.items) && bc.items.length ? bc.items : ['desk_basic'];
    const rawLv = (bc.itemLevels && typeof bc.itemLevels === 'object') ? bc.itemLevels : {};
    const itemLevels = {};
    items.forEach(id => {
      itemLevels[id] = Math.max(1, Math.min(3, Number(rawLv[id]) || 1));
    });
    const hiddenItems = Array.isArray(bc.hiddenItems) ? bc.hiddenItems : [];
    return {
      theme: bc.theme || 'kamar_kos',
      ownedThemes: Array.isArray(bc.ownedThemes) && bc.ownedThemes.length ? bc.ownedThemes : ['kamar_kos'],
      items,
      itemLevels,
      hiddenItems
    };
  }

  function getItemUpgradeCost(basePrice, currentLv) {
    const base = Math.max(180, Number(basePrice) || 180);
    if (currentLv === 1) return Math.round(base * 0.75);
    if (currentLv === 2) return Math.round(base * 1.35);
    return 0;
  }

  const BASECAMP_WORLD = {
    w: 1440,
    h: 810,
    minX: 150,
    maxX: 1240,
    minY: 250,
    maxY: 735
  };

  function getBasecampHotspots(prof, isVisitor) {
    // Dynamic Sims logic: hotspots come directly from the active room level layout + furniture you ACTUALLY placed!
    if (window.CPNS && window.CPNS.Town && window.CPNS.Town.getSimsRoomHotspots) {
      return window.CPNS.Town.getSimsRoomHotspots(prof, isVisitor);
    }
    return [
      { id: 'door', x: 1140, y: 468, r: 105, zone: 'Pintu Keluar ke Kota', emoji: '🏙️', label: 'Keluar ke Kota Pejuang NIP', action: 'go-town' }
    ];
  }

  function renderBasecampWorldHTML(prof, opts) {
    const o = opts || {};
    const bc = getBasecamp(prof);
    const theme = ROOM_THEMES.find(t => t.id === bc.theme) || ROOM_THEMES[0];
    const has = id => bc.items.includes(id);
    const fishCount = Object.keys((prof && prof.fishDex) || {}).length;
    const oreCount = Object.keys((prof && prof.oreDex) || {}).length;
    const bossCount = ((prof && prof.bossBadges) || []).length;
    const rankPts = typeof (prof && prof.rankPoints) === 'number' ? prof.rankPoints : 100;
    const targetTxt = String((prof && prof.target) || 'CPNS 2026').slice(0, 18);

    const Avatar = window.CPNS && window.CPNS.Avatar;
    const Extras = window.CPNS && window.CPNS.Extras;
    const avData = Avatar ? Avatar.normalizeAvatar(prof && prof.avatar) : null;
    const avHtml = Avatar && avData ? Avatar.renderAvatarSVG(avData, { size: 78, pose: 'idle', facing: 'right' }) : '<div style="font-size:2.4rem">🧑‍🎓</div>';
    const activePet = Extras ? Extras.getActivePet(prof) : null;
    const petHtml = activePet && activePet.id !== 'none' && Extras.renderPet3DSVG
      ? Extras.renderPet3DSVG(activePet.id, 44)
      : '';

    const W = BASECAMP_WORLD.w;
    const H = BASECAMP_WORLD.h;
    const px = typeof o.x === 'number' ? o.x : 600;
    const py = typeof o.y === 'number' ? o.y : 455;

    return `
      <div id="bc-world-layer" class="bc-world-layer" style="width:${W}px;height:${H}px">
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="bc-world-svg" aria-hidden="true">
          <defs>
            <pattern id="bcFloorTile" width="64" height="64" patternUnits="userSpaceOnUse">
              <rect width="64" height="64" fill="${theme.floor}" />
              <rect x="0" y="0" width="64" height="32" fill="rgba(255,255,255,0.035)" />
              <path d="M0 32 H64 M32 0 V32 M0 64 H64 M64 32 V64" stroke="rgba(0,0,0,0.22)" stroke-width="1.5" />
            </pattern>
            <radialGradient id="bcWarmGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.28" />
              <stop offset="100%" stop-color="${theme.accent}" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Outer Dark Void + Top-Down Thick Room Walls -->
          <rect x="0" y="0" width="${W}" height="${H}" fill="#0c0c12" />
          <rect x="34" y="28" width="${W - 68}" height="${H - 56}" rx="28" fill="${theme.wall2}" stroke="#09090d" stroke-width="10" />
          <!-- Top North Wall (2.5D Bird's-Eye Depth!) -->
          <rect x="52" y="42" width="${W - 104}" height="96" rx="14" fill="${theme.wall1}" stroke="#121218" stroke-width="5" />
          <!-- Main Walkable Floor -->
          <rect x="52" y="136" width="${W - 104}" height="${H - 180}" rx="12" fill="url(#bcFloorTile)" stroke="#121218" stroke-width="5" />

          <!-- Ambient Neon LED Strip Around Walls -->
          ${has('neon_strip') ? `
            <rect x="55" y="136" width="${W - 110}" height="6" fill="${theme.accent}" opacity="0.92" />
            <rect x="55" y="139" width="${W - 110}" height="24" fill="${theme.accent}" opacity="0.16" />
            <rect x="52" y="136" width="6" height="${H - 180}" fill="${theme.accent}" opacity="0.55" />
            <rect x="${W - 58}" y="136" width="6" height="${H - 180}" fill="${theme.accent}" opacity="0.55" />
          ` : ''}

          <!-- Top-Down Panoramic North Window + Moonlight Beams -->
          <g transform="translate(500,48)">
            <rect x="0" y="0" width="200" height="72" rx="10" fill="#0f172a" stroke="#18181b" stroke-width="5" />
            <circle cx="32" cy="22" r="2.5" fill="#fef08a" />
            <circle cx="96" cy="18" r="2" fill="#fff" />
            <circle cx="152" cy="28" r="2.5" fill="#e9d5ff" />
            <circle cx="164" cy="22" r="11" fill="#fde68a" opacity="0.9" />
            <line x1="100" y1="0" x2="100" y2="72" stroke="#18181b" stroke-width="4" />
            <polygon points="8,74 192,74 235,175 -35,175" fill="#93c5fd" opacity="0.06" />
          </g>

          <!-- North Wall Poster Target NIP 2026 -->
          ${has('poster_nip') ? `
            <g transform="translate(335,50)">
              <rect x="0" y="0" width="122" height="74" rx="8" fill="#fef9c3" stroke="#18181b" stroke-width="4" />
              <rect x="8" y="8" width="106" height="18" rx="4" fill="#7c3aed" />
              <text x="61" y="20" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">TARGET ASN 2026</text>
              <text x="61" y="44" text-anchor="middle" fill="#18181b" font-size="11" font-weight="900">${esc(targetTxt.slice(0, 14))}</text>
              <text x="61" y="61" text-anchor="middle" fill="#b45309" font-size="9" font-weight="800">PASTI LULUS SKD! ⭐</text>
            </g>
          ` : ''}

          <!-- ZONA 1: MEJA BELAJAR & PC CAT (Tengah Utara, Top-Down) -->
          <g transform="translate(490,152)">
            <ellipse cx="110" cy="64" rx="135" ry="56" fill="url(#bcWarmGlow)" />
            <rect x="0" y="0" width="220" height="74" rx="12" fill="#92400e" stroke="#18181b" stroke-width="5" />
            <rect x="8" y="8" width="204" height="58" rx="8" fill="#b45309" />
            ${has('pc_cat') ? `
              <rect x="34" y="12" width="76" height="22" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="3" />
              <rect x="116" y="12" width="68" height="22" rx="4" fill="#0f172a" stroke="#c084fc" stroke-width="3" />
              <rect x="64" y="42" width="84" height="16" rx="4" fill="#18181b" stroke="#4ade80" stroke-width="2" />
              <text x="72" y="26" text-anchor="middle" fill="#4ade80" font-size="8.5" font-weight="900">CAT BKN</text>
              <text x="150" y="26" text-anchor="middle" fill="#f9a8d4" font-size="8.5" font-weight="900">SKD 2026</text>
            ` : `
              <rect x="68" y="18" width="82" height="38" rx="4" fill="#e0e7ff" stroke="#18181b" stroke-width="3" />
              <line x1="109" y1="18" x2="109" y2="56" stroke="#18181b" stroke-width="2.5" />
            `}
            <!-- Desk Lamp + Swivel Chair (top-down) -->
            <circle cx="194" cy="24" r="12" fill="#fef08a" stroke="#18181b" stroke-width="3" />
            <circle cx="110" cy="94" r="24" fill="#312e81" stroke="#18181b" stroke-width="4" />
            <rect x="86" y="106" width="48" height="12" rx="6" fill="#4338ca" stroke="#18181b" stroke-width="3.5" />
            <text x="110" y="-8" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900">🖥️ ZONA BELAJAR CAT</text>
          </g>

          <!-- ZONA 2: AKUARIUM BESAR TOP-DOWN (Timur Utara) -->
          <g transform="translate(835,152)">
            ${has('aquarium') ? `
              <rect x="0" y="0" width="250" height="106" rx="16" fill="#0284c7" fill-opacity="0.45" stroke="#18181b" stroke-width="5" />
              <rect x="10" y="10" width="230" height="86" rx="10" fill="#0ea5e9" fill-opacity="0.52" stroke="#7dd3fc" stroke-width="2.5" />
              <ellipse cx="64" cy="54" rx="22" ry="12" fill="#fde68a" opacity="0.35" />
              <ellipse cx="184" cy="60" rx="28" ry="14" fill="#34d399" opacity="0.28" />
              <text x="36" y="48" font-size="24">${fishCount >= 10 ? '🐉' : '🐠'}</text>
              <text x="112" y="64" font-size="22">${fishCount >= 5 ? '🦈' : '🐟'}</text>
              <text x="178" y="44" font-size="20">🐡</text>
              <text x="125" y="124" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="900">🐠 AKUARIUM (${fishCount}/24 IKAN)</text>
            ` : `
              <rect x="0" y="0" width="250" height="106" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(125,211,252,0.45)" stroke-width="3" stroke-dasharray="10 7" />
              <text x="125" y="58" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">🐠 Slot Akuarium (Beli di Toko)</text>
            `}
          </g>

          <!-- ZONA 3: MUSEUM PERMATA TOP-DOWN (Barat Utara) -->
          <g transform="translate(115,152)">
            ${has('gem_case') ? `
              <rect x="0" y="0" width="240" height="106" rx="16" fill="#1e1b4b" stroke="#18181b" stroke-width="5" />
              <rect x="10" y="10" width="220" height="86" rx="10" fill="#312e81" stroke="#c084fc" stroke-width="2.5" />
              <circle cx="58" cy="52" r="24" fill="rgba(192,132,252,0.22)" />
              <circle cx="122" cy="52" r="24" fill="rgba(56,189,248,0.22)" />
              <circle cx="186" cy="52" r="24" fill="rgba(250,204,21,0.22)" />
              <text x="45" y="60" font-size="24">💎</text>
              <text x="109" y="60" font-size="24">${oreCount >= 6 ? '🔮' : '🪨'}</text>
              <text x="173" y="60" font-size="22">✨</text>
              <text x="120" y="124" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="900">💎 MUSEUM PERMATA (${oreCount}/16)</text>
            ` : `
              <rect x="0" y="0" width="240" height="106" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(192,132,252,0.45)" stroke-width="3" stroke-dasharray="10 7" />
              <text x="120" y="58" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="800">💎 Slot Museum Permata</text>
            `}
          </g>

          <!-- ZONA 4: PERPUSTAKAAN & LEMARI PIALA (Barat Tengah) -->
          <g transform="translate(76,395)">
            <rect x="0" y="0" width="110" height="230" rx="14" fill="#451a03" stroke="#18181b" stroke-width="5" />
            ${has('bookshelf') ? `
              <rect x="10" y="12" width="90" height="92" rx="8" fill="#78350f" stroke="#18181b" stroke-width="3" />
              <rect x="18" y="22" width="16" height="72" rx="3" fill="#ef4444" />
              <rect x="38" y="22" width="16" height="72" rx="3" fill="#38bdf8" />
              <rect x="58" y="22" width="16" height="72" rx="3" fill="#4ade80" />
              <rect x="78" y="22" width="14" height="72" rx="3" fill="#facc15" />
            ` : `<text x="55" y="62" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">📚 Rak Buku</text>`}
            ${has('trophy_rack') ? `
              <rect x="10" y="118" width="90" height="98" rx="8" fill="#27272a" stroke="#facc15" stroke-width="3" />
              <text x="26" y="156" font-size="24">🏆</text>
              <text x="60" y="156" font-size="22">${bossCount > 0 ? '👑' : '🎖️'}</text>
              <text x="55" y="196" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900">${bossCount} Boss • ${rankPts}RP</text>
            ` : `<text x="55" y="170" text-anchor="middle" fill="#fde047" font-size="10" font-weight="800">🏆 Slot Piala</text>`}
          </g>

          <!-- ZONA 5: RUANG SANTAI TENGAH (Karpet Besar + Sofa + Meja Kopi) -->
          <g transform="translate(425,380)">
            <rect x="0" y="0" width="350" height="230" rx="36" fill="${theme.accent}" fill-opacity="0.16" stroke="${theme.accent}" stroke-opacity="0.48" stroke-width="4" />
            <rect x="18" y="18" width="314" height="194" rx="26" fill="none" stroke="${theme.accent}" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="8 6" />
            <!-- Top-down Coffee Table -->
            <rect x="120" y="92" width="110" height="58" rx="14" fill="#78350f" stroke="#18181b" stroke-width="4" />
            <circle cx="152" cy="121" r="10" fill="#fef3c7" stroke="#18181b" stroke-width="2.5" />
            <rect x="176" y="108" width="36" height="26" rx="4" fill="#38bdf8" stroke="#18181b" stroke-width="2.5" />
            <!-- Top-down Sofa Selatan -->
            <rect x="85" y="168" width="180" height="44" rx="14" fill="#6d28d9" stroke="#18181b" stroke-width="4.5" />
            <rect x="98" y="174" width="72" height="26" rx="8" fill="#8b5cf6" />
            <rect x="180" y="174" width="72" height="26" rx="8" fill="#8b5cf6" />
            <text x="175" y="-10" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="900">🛋️ KARPET SANTAI & ARENA VS</text>
          </g>

          <!-- ZONA 6: SUDUT ISTIRAHAT & STUDIO KARAKTER (Timur Selatan) -->
          <g transform="translate(885,435)">
            <rect x="0" y="0" width="210" height="190" rx="24" fill="rgba(244,114,182,0.12)" stroke="rgba(244,114,182,0.4)" stroke-width="3.5" />
            <!-- Cozy Top-Down Bed -->
            <rect x="52" y="20" width="136" height="150" rx="16" fill="#be185d" stroke="#18181b" stroke-width="5" />
            <rect x="64" y="28" width="112" height="36" rx="10" fill="#fdf2f8" stroke="#18181b" stroke-width="3" />
            <rect x="60" y="72" width="120" height="88" rx="10" fill="#ec4899" stroke="#18181b" stroke-width="3" />
            <text x="105" y="-10" text-anchor="middle" fill="#fbcfe8" font-size="11.5" font-weight="900">🎨 SUDUT ISTIRAHAT & KOSTUM</text>
          </g>

          <!-- Corner Potted Plants (Top-Down) -->
          <g transform="translate(84,700)"><circle r="24" fill="#15803d" stroke="#18181b" stroke-width="4" /><circle cx="-6" cy="-5" r="11" fill="#4ade80" /><circle cx="8" cy="4" r="9" fill="#22c55e" /></g>
          <g transform="translate(1116,700)"><circle r="24" fill="#15803d" stroke="#18181b" stroke-width="4" /><circle cx="-6" cy="-5" r="11" fill="#4ade80" /><circle cx="8" cy="4" r="9" fill="#22c55e" /></g>

          <!-- Front Entrance Doormat (Selatan Tengah) -->
          <g transform="translate(520,730)">
            <rect x="0" y="0" width="160" height="40" rx="10" fill="#a16207" stroke="#18181b" stroke-width="4" />
            <text x="80" y="25" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="900">WELCOME PEJUANG NIP</text>
          </g>
        </svg>

        <!-- Tap-to-walk Pulsing Target Ring -->
        <div id="bc-tap-marker" class="bc-tap-ring" style="display:none"></div>

        <!-- Active Pet Follower Actor -->
        ${petHtml ? `<div id="bc-pet-actor" class="bc-pet-actor" style="transform:translate(${px - 68}px,${py + 16}px)">${petHtml}</div>` : ''}

        <!-- Player Walkable Character Actor -->
        <div id="bc-player-actor" class="bc-player-actor" style="transform:translate(${px}px,${py}px)">
          <div class="bc-actor-shadow"></div>
          <div id="bc-player-sprite" class="bc-actor-sprite">${avHtml}</div>
          <div class="bc-actor-name">${esc(o.isVisitor ? (o.viewerName || 'Kamu') : (prof.name || 'Pejuang NIP'))}</div>
        </div>
      </div>
    `;
  }

  function renderBasecampSVG(prof, opts) {
    return renderBasecampWorldHTML(prof, opts);
  }

  // ==================== 4. DOKTER KELEMAHAN (SMART DRILL OTOMATIS) ====================
  function analyzeWeaknesses(prof, allQuestions) {
    const stats = (prof && prof.subtopicStats) || {};
    const subList = Object.keys(stats).map(key => {
      const s = stats[key];
      const pct = s.max > 0 ? Math.round((s.earned / s.max) * 100) : 0;
      return {
        key,
        category: s.category || 'SKD',
        subtopic: s.subtopic || key,
        pct,
        attempts: s.count || 1
      };
    }).sort((a, b) => a.pct - b.pct);

    const weakest = subList.slice(0, 3);
    const wrongIds = Array.isArray(prof && prof.wrongIds) ? prof.wrongIds.filter(id => allQuestions.some(q => q.id === id)) : [];

    // Susun 10 soal "Resep Dokter": prioritaskan soal yang pernah salah, lalu soal dari 3 subtopik terlemah!
    const picked = [];
    const seen = new Set();
    wrongIds.slice().reverse().forEach(id => {
      if (picked.length < 6 && !seen.has(id)) {
        const q = allQuestions.find(x => x.id === id);
        if (q) { picked.push(q); seen.add(id); }
      }
    });
    weakest.forEach(w => {
      const matches = allQuestions.filter(q => q.subtopic === w.subtopic && !seen.has(q.id));
      for (let i = 0; i < matches.length && picked.length < 10; i++) {
        picked.push(matches[i]);
        seen.add(matches[i].id);
      }
    });
    if (picked.length < 10) {
      const extra = allQuestions.filter(q => !seen.has(q.id));
      for (let i = 0; i < extra.length && picked.length < 10; i++) {
        picked.push(extra[i]);
        seen.add(extra[i].id);
      }
    }

    return {
      weakest,
      wrongCount: wrongIds.length,
      prescriptionIds: picked.map(q => q.id)
    };
  }

  function recordWrongQuestion(prof, qid, isCorrect) {
    if (!prof || !qid) return;
    if (!Array.isArray(prof.wrongIds)) prof.wrongIds = [];
    if (isCorrect) {
      prof.wrongIds = prof.wrongIds.filter(id => id !== qid);
    } else if (!prof.wrongIds.includes(qid)) {
      prof.wrongIds.push(qid);
      if (prof.wrongIds.length > 60) prof.wrongIds = prof.wrongIds.slice(-60);
    }
  }

  // ==================== 5. SMART BOT SCALING PER RANK TIER ====================
  function getBotDifficultyForRank(mode, myRp) {
    const rp = Math.max(0, Number(myRp) || 100);
    if (mode !== 'ranked') {
      return { accuracy: 0.54 + Math.random() * 0.16, paceChance: 0.42, label: 'Bot Santai' };
    }
    if (rp >= 1200) return { accuracy: 0.82 + Math.random() * 0.10, paceChance: 0.62, label: 'Rival Mythic' };
    if (rp >= 900)  return { accuracy: 0.77 + Math.random() * 0.10, paceChance: 0.56, label: 'Rival Berlian' };
    if (rp >= 500)  return { accuracy: 0.70 + Math.random() * 0.11, paceChance: 0.50, label: 'Rival Emas' };
    if (rp >= 200)  return { accuracy: 0.63 + Math.random() * 0.10, paceChance: 0.45, label: 'Rival Perak' };
    return { accuracy: 0.54 + Math.random() * 0.10, paceChance: 0.40, label: 'Rival Perunggu' };
  }

  // ==================== 6. SAFE CHAT FILTER & QUICK STICKERS ====================
  const BAD_WORDS = ['anjing', 'bangsat', 'kontol', 'memek', 'bajingan', 'tolol', 'goblok', 'bego', 'jancok', 'asu', 'ngentot', 'perek', 'babi'];
  const CHAT_STICKERS = [
    '🔥 Semangat belajar SKD 2026!',
    '⚔️ Ayo tanding VS Ranked!',
    '🎓 Gas lulus CPNS tahun ini!',
    '💪 Jangan lupa tryout hari ini!',
    '👏 Keren banget skormu!',
    '🎣 Mabar mancing & tambang yuk!'
  ];

  function sanitizeChatMessage(raw) {
    let text = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 250);
    if (!text) return '';
    BAD_WORDS.forEach(w => {
      const re = new RegExp('\\b' + w + '\\b', 'gi');
      text = text.replace(re, '***');
    });
    return text;
  }

  function makeDmChannelKey(uidA, uidB) {
    const arr = [String(uidA || ''), String(uidB || '')].sort();
    return 'dm_' + arr[0] + '_' + arr[1];
  }

  window.CPNS.Expansion = {
    PROFILE_FRAMES,
    getFrameClass,
    SEASON_INFO,
    SEASON_REWARDS,
    getSeasonProgress,
    addSeasonXp,
    claimSeasonReward,
    ROOM_THEMES,
    ROOM_ITEMS,
    BASECAMP_WORLD,
    getBasecampHotspots,
    getBasecamp,
    getItemUpgradeCost,
    renderBasecampWorldHTML,
    renderBasecampSVG,
    analyzeWeaknesses,
    recordWrongQuestion,
    getBotDifficultyForRank,
    CHAT_STICKERS,
    sanitizeChatMessage,
    makeDmChannelKey
  };
})();
