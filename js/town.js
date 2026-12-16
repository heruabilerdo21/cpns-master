window.CPNS = window.CPNS || {};

(function () {
  // =========================================================================
  // CPNS MASTER 2026 — RADIANT ISOMETRIC 3D TOWN, HOUSE UPGRADES,
  // YARD ACCESSORIES, FLOWER GARDEN & GARDENING MINI GAME MODULE
  // Terinspirasi gaya Low-Poly Isometric Diorama dengan sinar matahari emas!
  // =========================================================================

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function assetUrl(relPath) {
    return (typeof window !== 'undefined' && window.CPNS_OFFLINE_ASSETS && window.CPNS_OFFLINE_ASSETS[relPath]) || relPath;
  }

  // ==================== REAL-LIFE TIME-OF-DAY CYCLE (IKUT JAM DUNIA NYATA!) ====================
  function getRealTimePhase(overrideMode) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const clockStr = `${hh}:${mm}`;
    const hDec = now.getHours() + now.getMinutes() / 60;
    let phase = 'day';
    if (overrideMode && ['morning', 'day', 'sunset', 'night'].includes(overrideMode)) {
      phase = overrideMode;
    } else {
      if (hDec >= 5 && hDec < 11) phase = 'morning';
      else if (hDec >= 11 && hDec < 16) phase = 'day';
      else if (hDec >= 16 && hDec < 18.5) phase = 'sunset';
      else phase = 'night';
    }
    const meta = {
      morning: { emoji: '🌅', label: 'Pagi',  isNight: false },
      day:     { emoji: '☀️', label: 'Siang', isNight: false },
      sunset:  { emoji: '🌇', label: 'Sore',  isNight: false },
      night:   { emoji: '🌙', label: 'Malam', isNight: true  }
    }[phase];
    return Object.assign({ phase, clockStr, isAuto: !overrideMode || overrideMode === 'auto' }, meta);
  }

  // ==================== ISOMETRIC COLLISION ENGINE (ANTI TEMBUS DINDING & FURNITUR!) ====================
  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 0.0001) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function hitsSolidEllipse(px, py, list) {
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      const dx = (px - e.x) / e.rx;
      const dy = (py - e.y) / e.ry;
      if (dx * dx + dy * dy < 1) return true;
    }
    return false;
  }

  // ==================== THE SIMS 5-LEVEL PROGRESSIVE 3D ROOM ARCHITECTURES ====================
  // Every house level (Lv.1 -> Lv.5) physically transforms into a BIGGER, MORE LUXURIOUS 3D room shell!
  const SIMS_ROOM_LAYOUTS = {
    1: {
      img: 'src/assets/room_lv1.jpg',
      spawn: { x: 720, y: 558 },
      hostPos: { x: 765, y: 525 },
      door: { x: 890, y: 486 },
      titlePin: { x: 720, y: 205 },
      poly: [[488, 540], [720, 412], [952, 540], [720, 668]],
      neon: [
        { left: 452, top: 268, width: 278, rot: -29 },
        { left: 716, top: 268, width: 276, rot: 29 }
      ],
      items: [
        { id: 'poster_nip',    file: 'item_poster_nip.png',    x: 780, y: 318, w: 50,  z: 18, wall: true },
        { id: 'trophy_rack',   file: 'item_trophy_rack.png',   x: 642, y: 332, w: 72,  z: 19, wall: true },
        { id: 'pc_cat',        file: 'item_pc_cat.png',        x: 706, y: 450, w: 112, z: 45, rx: 46, ry: 26 },
        { id: 'bookshelf',     file: 'item_bookshelf.png',     x: 812, y: 472, w: 66,  z: 47, rx: 30, ry: 18 },
        { id: 'desk_basic',    file: 'item_bed.png',           x: 576, y: 536, w: 124, z: 53, rx: 52, ry: 30 },
        { id: 'sofa_cozy',     file: 'item_sofa.png',          x: 822, y: 586, w: 116, z: 58, rx: 48, ry: 26 },
        { id: 'aquarium',      file: 'item_aquarium.png',      x: 616, y: 612, w: 86,  z: 61, rx: 38, ry: 22 },
        { id: 'indoor_plants', file: 'item_indoor_plants.png', x: 722, y: 648, w: 66,  z: 64, rx: 28, ry: 16, sway: true }
      ]
    },
    2: {
      img: 'src/assets/room_lv2.jpg',
      spawn: { x: 590, y: 492 },
      hostPos: { x: 678, y: 446 },
      door: { x: 1142, y: 452 },
      titlePin: { x: 545, y: 242 },
      poly: [[242, 468], [540, 308], [908, 498], [1032, 434], [1110, 408], [1202, 462], [716, 712], [398, 558]],
      neon: [
        { left: 195, top: 172, width: 365, rot: -28.5 },
        { left: 532, top: 162, width: 305, rot: 27.5 }
      ],
      items: [
        { id: 'poster_nip',    file: 'item_poster_nip.png',    x: 696,  y: 296, w: 60,  z: 18, wall: true },
        { id: 'trophy_rack',   file: 'item_trophy_rack.png',   x: 788,  y: 344, w: 92,  z: 19, wall: true },
        { id: 'bookshelf',     file: 'item_bookshelf.png',     x: 616,  y: 358, w: 80,  z: 35, rx: 34, ry: 22 },
        { id: 'pc_cat',        file: 'item_pc_cat.png',        x: 504,  y: 392, w: 138, z: 39, rx: 56, ry: 32 },
        { id: 'gem_case',      file: 'item_gem_case.png',      x: 1068, y: 430, w: 78,  z: 43, rx: 34, ry: 20 },
        { id: 'desk_basic',    file: 'item_bed.png',           x: 342,  y: 468, w: 146, z: 46, rx: 62, ry: 34 },
        { id: 'sofa_cozy',     file: 'item_sofa.png',          x: 728,  y: 472, w: 150, z: 47, rx: 62, ry: 32 },
        { id: 'indoor_plants', file: 'item_indoor_plants.png', x: 845,  y: 520, w: 82,  z: 52, rx: 32, ry: 20, sway: true },
        { id: 'aquarium',      file: 'item_aquarium.png',      x: 474,  y: 574, w: 106, z: 57, rx: 46, ry: 26 },
        { id: 'coffee_bar',    file: 'item_coffee_bar.png',    x: 698,  y: 662, w: 144, z: 66, rx: 58, ry: 30, steam: true }
      ]
    },
    3: {
      img: 'src/assets/room_lv3.jpg',
      spawn: { x: 545, y: 458 },
      hostPos: { x: 615, y: 422 },
      door: { x: 298, y: 382 },
      titlePin: { x: 568, y: 172 },
      poly: [[168, 464], [362, 368], [566, 266], [802, 392], [875, 468], [1035, 535], [716, 636], [492, 525], [378, 576]],
      neon: [
        { left: 410, top: 158, width: 175, rot: -28 },
        { left: 562, top: 158, width: 255, rot: 28 }
      ],
      items: [
        { id: 'poster_nip',    file: 'item_poster_nip.png',    x: 482, y: 240, w: 58,  z: 18, wall: true },
        { id: 'trophy_rack',   file: 'item_trophy_rack.png',   x: 196, y: 368, w: 88,  z: 19, wall: true },
        { id: 'bookshelf',     file: 'item_bookshelf.png',     x: 558, y: 290, w: 82,  z: 29, rx: 34, ry: 20 },
        { id: 'pc_cat',        file: 'item_pc_cat.png',        x: 656, y: 346, w: 138, z: 34, rx: 54, ry: 30 },
        { id: 'gem_case',      file: 'item_gem_case.png',      x: 788, y: 398, w: 80,  z: 39, rx: 32, ry: 20 },
        { id: 'indoor_plants', file: 'item_indoor_plants.png', x: 866, y: 472, w: 86,  z: 47, rx: 34, ry: 20, sway: true },
        { id: 'desk_basic',    file: 'item_bed.png',           x: 266, y: 478, w: 148, z: 47, rx: 62, ry: 34 },
        { id: 'sofa_cozy',     file: 'item_sofa.png',          x: 676, y: 488, w: 156, z: 48, rx: 64, ry: 32 },
        { id: 'aquarium',      file: 'item_aquarium.png',      x: 432, y: 528, w: 108, z: 52, rx: 46, ry: 26 },
        { id: 'coffee_bar',    file: 'item_coffee_bar.png',    x: 690, y: 608, w: 146, z: 60, rx: 58, ry: 30, steam: true }
      ]
    },
    4: {
      img: 'src/assets/room_lv4.jpg',
      spawn: { x: 718, y: 565 },
      hostPos: { x: 775, y: 525 },
      door: { x: 966, y: 472 },
      titlePin: { x: 718, y: 122 },
      poly: [[312, 550], [718, 408], [1124, 550], [718, 708]],
      neon: [
        { left: 245, top: 215, width: 475, rot: -24 },
        { left: 720, top: 215, width: 475, rot: 24 }
      ],
      items: [
        { id: 'poster_nip',    file: 'item_poster_nip.png',    x: 824,  y: 386, w: 58,  z: 18, wall: true },
        { id: 'trophy_rack',   file: 'item_trophy_rack.png',   x: 1088, y: 456, w: 94,  z: 19, wall: true },
        { id: 'bookshelf',     file: 'item_bookshelf.png',     x: 698,  y: 422, w: 88,  z: 42, rx: 36, ry: 22 },
        { id: 'gem_case',      file: 'item_gem_case.png',      x: 842,  y: 452, w: 86,  z: 45, rx: 34, ry: 22 },
        { id: 'pc_cat',        file: 'item_pc_cat.png',        x: 566,  y: 462, w: 144, z: 46, rx: 58, ry: 32 },
        { id: 'sofa_cozy',     file: 'item_sofa.png',          x: 758,  y: 526, w: 162, z: 52, rx: 66, ry: 34 },
        { id: 'indoor_plants', file: 'item_indoor_plants.png', x: 1056, y: 546, w: 92,  z: 54, rx: 36, ry: 22, sway: true },
        { id: 'desk_basic',    file: 'item_bed.png',           x: 416,  y: 548, w: 156, z: 54, rx: 64, ry: 36 },
        { id: 'coffee_bar',    file: 'item_coffee_bar.png',    x: 886,  y: 636, w: 152, z: 63, rx: 60, ry: 30, steam: true },
        { id: 'aquarium',      file: 'item_aquarium.png',      x: 560,  y: 640, w: 114, z: 64, rx: 48, ry: 26 }
      ]
    },
    5: {
      img: 'src/assets/room_lv5.jpg',
      spawn: { x: 720, y: 558 },
      hostPos: { x: 775, y: 518 },
      door: { x: 965, y: 468 },
      titlePin: { x: 720, y: 112 },
      poly: [[292, 558], [720, 398], [1148, 558], [720, 720]],
      neon: [
        { left: 230, top: 205, width: 490, rot: -24 },
        { left: 720, top: 205, width: 490, rot: 24 }
      ],
      items: [
        { id: 'poster_nip',    file: 'item_poster_nip.png',    x: 812,  y: 366, w: 60,  z: 18, wall: true },
        { id: 'trophy_rack',   file: 'item_trophy_rack.png',   x: 1096, y: 444, w: 96,  z: 19, wall: true },
        { id: 'bookshelf',     file: 'item_bookshelf.png',     x: 694,  y: 412, w: 90,  z: 41, rx: 36, ry: 22 },
        { id: 'gem_case',      file: 'item_gem_case.png',      x: 832,  y: 434, w: 88,  z: 43, rx: 34, ry: 22 },
        { id: 'pc_cat',        file: 'item_pc_cat.png',        x: 550,  y: 466, w: 148, z: 46, rx: 58, ry: 32 },
        { id: 'sofa_cozy',     file: 'item_sofa.png',          x: 852,  y: 534, w: 166, z: 53, rx: 68, ry: 34 },
        { id: 'desk_basic',    file: 'item_bed.png',           x: 392,  y: 554, w: 160, z: 55, rx: 66, ry: 36 },
        { id: 'indoor_plants', file: 'item_indoor_plants.png', x: 1078, y: 556, w: 94,  z: 55, rx: 36, ry: 22, sway: true },
        { id: 'coffee_bar',    file: 'item_coffee_bar.png',    x: 904,  y: 648, w: 156, z: 64, rx: 62, ry: 32, steam: true },
        { id: 'aquarium',      file: 'item_aquarium.png',      x: 545,  y: 650, w: 118, z: 65, rx: 48, ry: 28 }
      ]
    }
  };

  function getRoomLayout(houseLv) {
    const lv = Math.max(1, Math.min(5, Number(houseLv) || 1));
    return SIMS_ROOM_LAYOUTS[lv] || SIMS_ROOM_LAYOUTS[1];
  }

  function getSimsStatus(prof) {
    const s = (prof && prof.sims) || {};
    return {
      energy: typeof s.energy === 'number' ? Math.max(10, Math.min(100, s.energy)) : 100,
      mood: typeof s.mood === 'number' ? Math.max(10, Math.min(100, s.mood)) : 100,
      lastCoffeeDay: s.lastCoffeeDay || ''
    };
  }

  // Dynamic Sims furniture collision: ONLY collides with furniture that is OWNED AND PLACED (not hidden)!
  function getBasecampSolids(prof, houseLv) {
    const Expansion = window.CPNS && window.CPNS.Expansion;
    const bc = Expansion ? Expansion.getBasecamp(prof) : { items: ['desk_basic'], hiddenItems: [] };
    const layout = getRoomLayout(houseLv || getTownData(prof).houseLevel);
    const list = [];
    layout.items.forEach(sp => {
      if (sp.wall || !sp.rx || !sp.ry) return;
      if (bc.items.includes(sp.id) && !(bc.hiddenItems || []).includes(sp.id)) {
        list.push({ x: sp.x, y: sp.y, rx: sp.rx, ry: sp.ry });
      }
    });
    return list;
  }

  function isBasecampWalkable(px, py, houseLv, prof) {
    const lv = houseLv || (prof ? getTownData(prof).houseLevel : 1);
    const layout = getRoomLayout(lv);
    const solids = prof ? getBasecampSolids(prof, lv) : [];
    return pointInPoly(px, py, layout.poly) && !hitsSolidEllipse(px, py, solids);
  }

  function resolveBasecampMove(curX, curY, nextX, nextY, houseLv, prof) {
    const lv = houseLv || (prof ? getTownData(prof).houseLevel : 1);
    if (isBasecampWalkable(nextX, nextY, lv, prof)) return { x: nextX, y: nextY, blocked: false };
    if (isBasecampWalkable(nextX, curY, lv, prof)) return { x: nextX, y: curY, blocked: false };
    if (isBasecampWalkable(curX, nextY, lv, prof)) return { x: curX, y: nextY, blocked: false };
    return { x: curX, y: curY, blocked: true };
  }

  // Dynamic Sims Hotspots: ONLY appear for furniture actually placed inside your current house level!
  function getSimsRoomHotspots(prof, isVisitor) {
    const Expansion = window.CPNS && window.CPNS.Expansion;
    const bc = Expansion ? Expansion.getBasecamp(prof) : { items: ['desk_basic'], hiddenItems: [] };
    const lv = getTownData(prof).houseLevel;
    const layout = getRoomLayout(lv);
    const fishCount = Object.keys((prof && prof.fishDex) || {}).length;
    const oreCount = Object.keys((prof && prof.oreDex) || {}).length;
    const isPlaced = id => bc.items.includes(id) && !(bc.hiddenItems || []).includes(id);

    const spots = [
      { id: 'door', x: layout.door.x, y: layout.door.y, r: 96, zone: 'Pintu Keluar ke Kota', emoji: '🏙️', label: 'Keluar ke Kota Pejuang NIP', action: 'go-town' }
    ];

    layout.items.forEach(sp => {
      if (!isPlaced(sp.id)) return;
      if (sp.id === 'desk_basic') {
        spots.push({ id: 'bed', x: sp.x, y: sp.y, r: 105, zone: 'Kasur Pejuang Nyaman', emoji: '🛏️', label: isVisitor ? 'Kasur Nyaman Teman' : 'Istirahat Sebentar (+Energi & Mood!)', action: isVisitor ? 'info' : 'sims-rest' });
      } else if (sp.id === 'pc_cat') {
        spots.push({ id: 'desk', x: sp.x, y: sp.y, r: 105, zone: 'Meja PC CAT RGB', emoji: '🖥️', label: isVisitor ? 'PC Belajar Teman' : 'Mulai Simulasi Tryout CAT', action: isVisitor ? 'info' : 'go-tryout' });
      } else if (sp.id === 'bookshelf') {
        spots.push({ id: 'books', x: sp.x, y: sp.y, r: 95, zone: 'Rak Buku Kisi-Kisi SKD', emoji: '📚', label: isVisitor ? 'Koleksi Modul Teman' : 'Buka Pusat Materi SKD 2026', action: isVisitor ? 'info' : 'go-study' });
      } else if (sp.id === 'aquarium') {
        spots.push({ id: 'aquarium', x: sp.x, y: sp.y, r: 100, zone: `Akuarium (${fishCount}/24 Ikan)`, emoji: '🐠', label: isVisitor ? `Koleksi ${fishCount}/24 Ikan Teman` : `Cek Ikan (${fishCount}/24) • Pergi Mancing`, action: isVisitor ? 'info' : 'go-fishing' });
      } else if (sp.id === 'sofa_cozy') {
        spots.push({ id: 'sofa', x: sp.x, y: sp.y, r: 108, zone: 'Sofa Santai Modern', emoji: '🛋️', label: isVisitor ? 'Nongkrong di Sofa Teman' : 'Santai & Masuk Arena VS Ranked', action: isVisitor ? 'info' : 'go-vs' });
      } else if (sp.id === 'coffee_bar') {
        spots.push({ id: 'coffee', x: sp.x, y: sp.y, r: 105, zone: 'Kedai Kopi Pejuang', emoji: '☕', label: isVisitor ? 'Cicipi Kopi Teman (+Mood!)' : 'Seduh Kopi Pejuang (+25 🪙 & Mood!)', action: 'sims-coffee' });
      } else if (sp.id === 'gem_case') {
        spots.push({ id: 'gems', x: sp.x, y: sp.y, r: 100, zone: `Etalase Permata (${oreCount}/16)`, emoji: '💎', label: isVisitor ? `Koleksi ${oreCount}/16 Permata Teman` : `Etalase (${oreCount}/16) • Pergi Tambang`, action: isVisitor ? 'info' : 'go-mining' });
      }
    });

    return spots;
  }

  // ==================== STRICT WALKABLE TOWN ISLAND BOUNDARY (1600x900, ANTI KELUAR PETA!) ====================
  const TOWN_WALKABLE_POLY = [
    [528, 78],    // Puncak atas halaman rumput pemain
    [668, 155],   // Tepi jalan atas ke Rumah Teman
    [965, 155],   // Depan toko Rumah Teman
    [1120, 62],   // Ujung jalan timur laut
    [1540, 308],  // Ujung jalan paling kanan atas
    [1540, 610],  // Ujung jalan paling kanan bawah
    [1105, 840],  // Trotoar bawah kanan (di atas tebing tanah)
    [800, 768],   // Taman depan rumah kembar bawah
    [495, 840],   // Trotoar bawah kiri (di atas tebing tanah)
    [60, 610],    // Ujung jalan paling kiri bawah
    [60, 338],    // Ujung jalan paling kiri atas
    [195, 258]    // Sudut kiri halaman rumput pemain
  ];

  // Solid buildings, fountain & outer cottages (1600x900)
  const TOWN_SOLIDS = [
    { x: 800,  y: 495, rx: 118, ry: 68 },  // Air mancur & taman tengah Alun-Alun
    { x: 438,  y: 292, rx: 74,  ry: 44 },  // Rumah pemain di patio batu
    { x: 1190, y: 232, rx: 146, ry: 86 },  // Rumah kaca kebun bunga kanan atas
    { x: 1152, y: 652, rx: 138, ry: 86 },  // Workshop arsitek kanan bawah
    { x: 432,  y: 636, rx: 148, ry: 92 },  // Balai Arena VS kiri bawah
    { x: 795,  y: 95,  rx: 160, ry: 78 },  // Deretan rumah teman atas
    { x: 128,  y: 415, rx: 112, ry: 78 },  // Rumah kiri
    { x: 1472, y: 425, rx: 112, ry: 78 },  // Rumah kanan
    { x: 795,  y: 795, rx: 145, ry: 68 }   // Rumah kembar bawah
  ];

  function isTownWalkable(px, py) {
    return pointInPoly(px, py, TOWN_WALKABLE_POLY) && !hitsSolidEllipse(px, py, TOWN_SOLIDS);
  }

  function resolveTownMove(curX, curY, nextX, nextY) {
    if (isTownWalkable(nextX, nextY)) return { x: nextX, y: nextY, blocked: false };
    if (isTownWalkable(nextX, curY)) return { x: nextX, y: curY, blocked: false };
    if (isTownWalkable(curX, nextY)) return { x: curX, y: nextY, blocked: false };
    return { x: curX, y: curY, blocked: true };
  }

  function renderGrassTuftSVG() {
    return `<svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true">
      <path d="M18,22 Q14,12 7,6 Q13,14 14,22 Z" fill="#4ade80" />
      <path d="M18,22 Q18,9 18,2 Q21,12 20,22 Z" fill="#86efac" />
      <path d="M18,22 Q23,12 30,7 Q23,15 22,22 Z" fill="#22c55e" />
    </svg>`;
  }

  // ==================== 1. 5 LEVEL UPGRADE RUMAH KOTA (+ PERLUAS KAMAR!) ====================
  const HOUSE_LEVELS = [
    { lv: 1, name: 'Rumah Kos Kayu',         emoji: '🏚️', price: 0,    roof1: '#b45309', roof2: '#78350f', wall1: '#fed7aa', wall2: '#ea580c', glow: '#fb923c', plots: 3, roomArea: 'Studio 45% (1/3 Zona)',   desc: 'Kamar studio awal + 3 petak bunga' },
    { lv: 2, name: 'Rumah Minimalis Hangat', emoji: '🏠', price: 450,  roof1: '#c2410c', roof2: '#9a3412', wall1: '#fffbeb', wall2: '#f59e0b', glow: '#facc15', plots: 4, roomArea: 'Luas 70% (+ Dapur!)',     desc: 'Perluas dapur & ruang santai + 4 petak bunga' },
    { lv: 3, name: 'Vila Taman Bunga',       emoji: '🏡', price: 1100, roof1: '#0f766e', roof2: '#115e59', wall1: '#fef3c7', wall2: '#d97706', glow: '#34d399', plots: 5, roomArea: 'Full 100% (+ Sayap VIP!)',desc: 'Buka 100% kamar + lorong kristal + 5 petak' },
    { lv: 4, name: 'Mansion ASN Nusantara',  emoji: '🏛️', price: 2400, roof1: '#4338ca', roof2: '#312e81', wall1: '#f8fafc', wall2: '#cbd5e1', glow: '#818cf8', plots: 6, roomArea: 'Mansion Emas 100%',       desc: 'Mansion mewah aksen emas + 6 petak kebun' },
    { lv: 5, name: 'Istana Emas Mythic NIP', emoji: '🏰', price: 4800, roof1: '#a21caf', roof2: '#701a75', wall1: '#fef9c3', wall2: '#eab308', glow: '#f472b6', plots: 6, roomArea: 'Istana Royal Mythic!',    desc: 'Istana megah kilau chandelier + aura Mythic!' }
  ];

  // ==================== 2. 8 AKSESORIS LUAR RUMAH (MODULAR 3D + UPGRADEABLE Lv.1 -> Lv.3!) ====================
  const YARD_ITEMS = [
    { id: 'fence_white',   name: 'Pagar Taman Putih',      emoji: '🏡', sprite: 'prop_fence_white.png',    price: 160, desc: 'Pagar putih estetik di tepi rumput halamanmu' },
    { id: 'lamp_warm',     name: 'Lampu Taman Hangat',     emoji: '🏮', sprite: 'prop_lamp_warm.png',      price: 220, desc: 'Lampu taman klasik bercahaya emas saat malam' },
    { id: 'mailbox_asn',   name: 'Kotak Surat Pejuang',    emoji: '📮', sprite: 'prop_mailbox_asn.png',    price: 150, desc: 'Kotak surat merah estetik di depan rumah' },
    { id: 'fountain_mini', name: 'Air Mancur Halaman',     emoji: '⛲', sprite: 'prop_fountain_mini.png',  price: 420, desc: 'Air mancur batu 3D berkilau di sisi taman' },
    { id: 'gazebo_wood',   name: 'Gazebo Santai Kayu',     emoji: '⛱️', sprite: 'prop_gazebo_wood.png',    price: 580, desc: 'Gazebo santai di rumput luas belakang rumah' },
    { id: 'scooter_cute',  name: 'Skuter Listrik Pastel',  emoji: '🛵', sprite: 'prop_scooter_cute.png',   price: 360, desc: 'Parkir rapi di samping halaman rumahmu' },
    { id: 'sakura_tree',   name: 'Pohon Sakura Halaman',   emoji: '🌸', sprite: 'prop_sakura_tree.png',    price: 650, desc: 'Pohon sakura rimbun bergoyang diterpa angin' },
    { id: 'arch_garuda',   name: 'Taman Bunga Garuda',     emoji: '💐', sprite: 'prop_flowers_cluster.png',price: 520, desc: 'Rumpun bunga mewah & gerbang kebanggaan ASN' }
  ];

  function getYardUpgradeCost(basePrice, currentLv) {
    const base = Math.max(150, Number(basePrice) || 150);
    if (currentLv === 1) return Math.round(base * 0.75);
    if (currentLv === 2) return Math.round(base * 1.35);
    return 0;
  }

  // ==================== 3. 12 SPESIES BUNGA (BELI / DAPAT DARI MINIGAME NANAM!) ====================
  const FLOWER_SPECIES = [
    { id: 'fl_daisy',    name: 'Aster Kuning',      emoji: '🌼', rarity: 'Biasa',  color: '#fde047', stem: '#4ade80', buyPrice: 40,  sellPrice: 35,  bonusCoin: 8 },
    { id: 'fl_tulip',    name: 'Tulip Merah',       emoji: '🌷', rarity: 'Biasa',  color: '#fb7185', stem: '#22c55e', buyPrice: 55,  sellPrice: 48,  bonusCoin: 10 },
    { id: 'fl_sunflower',name: 'Matahari Emas',     emoji: '🌻', rarity: 'Biasa',  color: '#facc15', stem: '#16a34a', buyPrice: 70,  sellPrice: 62,  bonusCoin: 12 },
    { id: 'fl_lavender', name: 'Lavender Ungu',     emoji: '🪻', rarity: 'Unik',   color: '#c084fc', stem: '#22c55e', buyPrice: 110, sellPrice: 95,  bonusCoin: 16 },
    { id: 'fl_rose',     name: 'Mawar Beludru',     emoji: '🌹', rarity: 'Unik',   color: '#f43f5e', stem: '#15803d', buyPrice: 130, sellPrice: 115, bonusCoin: 18 },
    { id: 'fl_hibiscus', name: 'Kembang Sepatu',    emoji: '🌺', rarity: 'Unik',   color: '#ec4899', stem: '#16a34a', buyPrice: 145, sellPrice: 125, bonusCoin: 20 },
    { id: 'fl_sakura',   name: 'Sakura Bidadari',   emoji: '🌸', rarity: 'Langka', color: '#f9a8d4', stem: '#4ade80', buyPrice: 240, sellPrice: 210, bonusCoin: 28 },
    { id: 'fl_lotus',    name: 'Teratai Biru',      emoji: '🪷', rarity: 'Langka', color: '#38bdf8', stem: '#10b981', buyPrice: 280, sellPrice: 250, bonusCoin: 32 },
    { id: 'fl_orchid',   name: 'Anggrek Bulan',     emoji: '💐', rarity: 'Langka', color: '#e9d5ff', stem: '#22c55e', buyPrice: 320, sellPrice: 290, bonusCoin: 36 },
    { id: 'fl_crystal',  name: 'Bunga Kristal Es',  emoji: '💠', rarity: 'Epik',   color: '#67e8f9', stem: '#0ea5e9', buyPrice: 0,   sellPrice: 460, bonusCoin: 50 },
    { id: 'fl_angel',    name: 'Anggrek Rajut Cesil',emoji: '🦋',rarity: 'Epik',   color: '#f0abfc', stem: '#a855f7', buyPrice: 0,   sellPrice: 540, bonusCoin: 60 },
    { id: 'fl_rafflesia',name: 'Rafflesia Emas Mythic',emoji:'👑',rarity: 'Mythic', color: '#fde047', stem: '#f59e0b', buyPrice: 0,   sellPrice: 920, bonusCoin: 95 }
  ];

  function getFlower(id) {
    return FLOWER_SPECIES.find(f => f.id === id) || FLOWER_SPECIES[0];
  }

  function rollFlowerFromGarden(qualityTier) {
    // qualityTier: 'perfect' | 'good' | 'normal'
    const r = Math.random();
    let targetRarities;
    if (qualityTier === 'perfect') {
      targetRarities = r < 0.14 ? ['Mythic'] : r < 0.45 ? ['Epik'] : ['Langka'];
    } else if (qualityTier === 'good') {
      targetRarities = r < 0.05 ? ['Mythic'] : r < 0.25 ? ['Epik'] : r < 0.65 ? ['Langka'] : ['Unik'];
    } else {
      targetRarities = r < 0.15 ? ['Langka'] : r < 0.55 ? ['Unik'] : ['Biasa'];
    }
    const pool = FLOWER_SPECIES.filter(f => targetRarities.includes(f.rarity));
    return pool[Math.floor(Math.random() * pool.length)] || FLOWER_SPECIES[0];
  }

  function getTownData(prof) {
    const td = (prof && prof.town) || {};
    const yardItems = Array.isArray(td.yardItems) ? td.yardItems : [];
    const rawLv = (td.yardLevels && typeof td.yardLevels === 'object') ? td.yardLevels : {};
    const yardLevels = {};
    yardItems.forEach(id => {
      yardLevels[id] = Math.max(1, Math.min(3, Number(rawLv[id]) || 1));
    });
    return {
      houseLevel: Math.max(1, Math.min(5, Number(td.houseLevel) || 1)),
      yardItems,
      yardLevels,
      garden: Array.isArray(td.garden) ? td.garden : [null, null, null, null, null, null]
    };
  }

  function getHouseInfo(lv) {
    return HOUSE_LEVELS.find(h => h.lv === lv) || HOUSE_LEVELS[0];
  }

  // ==================== 4. ARCHITECTURAL LOW-POLY ISOMETRIC 3D HOUSE (RADIANT ONE STYLE!) ====================
  function renderIsoHouseSVG(lv, x, y, label, isMine) {
    const h = getHouseInfo(lv);
    const twoStory = lv >= 3;
    const wallH = twoStory ? 74 : 52;
    const roofPeak = twoStory ? 116 : 92;
    return `
      <g transform="translate(${x},${y})">
        <!-- Soft Directional Sunlight Cast Shadow -->
        <polygon points="-86,36 22,92 124,42 18,-12" fill="rgba(18,24,18,0.34)" />
        <!-- Clean Stone Patio Foundation -->
        <polygon points="-88,30 0,74 88,30 0,-14" fill="#d6c7b2" stroke="#78716c" stroke-width="2" />
        <polygon points="-82,27 0,68 82,27 0,-14" fill="#e7ddd0" />

        <!-- Left Sunlit Wall (Warm Golden Light) -->
        <polygon points="-76,24 0,62 0,${62 - wallH} -76,${24 - wallH}" fill="${h.wall1}" stroke="#3f342d" stroke-width="2.4" />
        <!-- Right Shaded Wall (Soft Ambient Shadow) -->
        <polygon points="0,62 76,24 76,${24 - wallH} 0,${62 - wallH}" fill="${h.wall2}" stroke="#3f342d" stroke-width="2.4" />

        <!-- Front Wooden Door + Warm Porch Step -->
        <polygon points="-24,50 -2,61 -2,24 -24,13" fill="#6b3e26" stroke="#3f2314" stroke-width="2" />
        <polygon points="-20,48 -6,55 -6,28 -20,21" fill="#854d2e" />
        <circle cx="-8" cy="40" r="2" fill="#fde047" />
        <!-- Warm Porch Awning -->
        <polygon points="-30,12 2,28 8,24 -24,8" fill="${h.roof1}" stroke="#3f2314" stroke-width="1.8" />

        <!-- Glowing Sunlit Windows (Ground Floor) -->
        <polygon points="-64,14 -38,27 -38,4 -64,-9" fill="#fef3c7" stroke="#57473c" stroke-width="2" />
        <line x1="-51" y1="-2" x2="-51" y2="20" stroke="#786152" stroke-width="1.5" />
        <polygon points="22,30 56,13 56,-10 22,7" fill="#fde68a" opacity="0.9" stroke="#57473c" stroke-width="2" />
        <line x1="39" y1="-1" x2="39" y2="21" stroke="#786152" stroke-width="1.5" />

        <!-- Second Floor Balcony & Windows (Lv.3+) -->
        ${twoStory ? `
          <polygon points="-64,-18 -38,-5 -38,-28 -64,-41" fill="#fef3c7" stroke="#57473c" stroke-width="2" />
          <polygon points="22,-2 56,-19 56,-42 22,-25" fill="#fde68a" opacity="0.88" stroke="#57473c" stroke-width="2" />
          <polygon points="-24,-10 2,3 2,-12 -24,-25" fill="rgba(255,255,255,0.22)" stroke="#e7ddd0" stroke-width="2" />
        ` : ''}

        <!-- Classical Columns (Lv.4+) -->
        ${lv >= 4 ? `
          <line x1="-72" y1="24" x2="-72" y2="${24 - wallH}" stroke="#f8fafc" stroke-width="4" />
          <line x1="0" y1="62" x2="0" y2="${62 - wallH}" stroke="#f8fafc" stroke-width="4" />
          <line x1="72" y1="24" x2="72" y2="${24 - wallH}" stroke="#e2e8f0" stroke-width="4" />
        ` : ''}

        <!-- Chimney on Roof (Lv.2+) -->
        ${lv >= 2 ? `
          <polygon points="34,${-wallH + 6} 48,${-wallH - 1} 48,${-wallH - 28} 34,${-wallH - 21}" fill="#9a3412" stroke="#3f2314" stroke-width="2" />
          <polygon points="24,${-wallH + 1} 34,${-wallH + 6} 34,${-wallH - 21} 24,${-wallH - 26}" fill="#c2410c" stroke="#3f2314" stroke-width="2" />
        ` : ''}

        <!-- Clean 2-Tone Shaded Isometric Pitched Roof -->
        <polygon points="-86,${22 - wallH} 0,${65 - wallH} 0,${22 - roofPeak} -86,${22 - wallH}" fill="${h.roof1}" stroke="#3f2314" stroke-width="2.5" />
        <polygon points="0,${65 - wallH} 86,${22 - wallH} 0,${22 - roofPeak}" fill="${h.roof2}" stroke="#3f2314" stroke-width="2.5" />
        <polygon points="-86,${22 - wallH} 0,${-20 - wallH} 86,${22 - wallH} 0,${65 - wallH}" fill="${h.roof1}" opacity="0.24" />
        <!-- Roof Ridge Highlight -->
        <line x1="0" y1="${22 - roofPeak}" x2="0" y2="${65 - wallH}" stroke="rgba(255,255,255,0.22)" stroke-width="2" />

        ${lv >= 5 ? `
          <circle cx="0" cy="${12 - roofPeak}" r="14" fill="#fde047" opacity="0.28" />
          <text x="0" y="${16 - roofPeak}" text-anchor="middle" font-size="22">👑</text>
        ` : ''}

        <!-- Sleek Minimal Floating Nameplate -->
        <g transform="translate(0,${(lv >= 5 ? -10 : 4) - roofPeak})">
          <rect x="-78" y="-12" width="156" height="23" rx="11.5" fill="${isMine ? 'rgba(30,22,48,0.92)' : 'rgba(20,24,32,0.86)'}" stroke="${isMine ? '#fde047' : 'rgba(255,255,255,0.25)'}" stroke-width="1.8" />
          <text x="0" y="3.5" text-anchor="middle" fill="#fff" font-size="10.2" font-weight="800">${h.emoji} ${esc(label).slice(0, 17)} • Lv.${lv}</text>
        </g>
      </g>
    `;
  }

  // Lush Multi-Layered Low-Poly Isometric Tree (Oak / Sakura / Pine!)
  function renderIsoTreeSVG(x, y, kind) {
    if (kind === 'sakura') {
      return `
        <g transform="translate(${x},${y})">
          <ellipse cx="10" cy="14" rx="28" ry="12" fill="rgba(18,24,18,0.28)" />
          <path d="M-5,12 L-3,-8 L4,-8 L6,12 Z" fill="#6b4423" />
          <circle cx="-14" cy="-16" r="18" fill="#f472b6" />
          <circle cx="14" cy="-14" r="17" fill="#db2777" />
          <circle cx="0" cy="-28" r="22" fill="#f9a8d4" />
          <circle cx="-6" cy="-34" r="11" fill="#fdf2f8" opacity="0.55" />
        </g>`;
    }
    if (kind === 'pine') {
      return `
        <g transform="translate(${x},${y})">
          <ellipse cx="8" cy="14" rx="22" ry="10" fill="rgba(18,24,18,0.3)" />
          <rect x="-4" y="-4" width="8" height="18" rx="2" fill="#5c3a21" />
          <polygon points="0,-54 -22,-8 22,-8" fill="#166534" />
          <polygon points="0,-54 -22,-8 0,-8" fill="#22c55e" opacity="0.65" />
          <polygon points="0,-68 -17,-26 17,-26" fill="#15803d" />
          <polygon points="0,-68 -17,-26 0,-26" fill="#4ade80" opacity="0.55" />
        </g>`;
    }
    return `
      <g transform="translate(${x},${y})">
        <ellipse cx="10" cy="14" rx="26" ry="12" fill="rgba(18,24,18,0.28)" />
        <path d="M-5,12 L-3,-10 L4,-10 L6,12 Z" fill="#6b4423" />
        <circle cx="-13" cy="-18" r="17" fill="#4d7c0f" />
        <circle cx="13" cy="-15" r="16" fill="#3f6212" />
        <circle cx="0" cy="-30" r="21" fill="#65a30d" />
        <circle cx="-7" cy="-35" r="11" fill="#a3e635" opacity="0.55" />
      </g>`;
  }

  // ==================== 5. THE SIMS 5-LEVEL PROGRESSIVE 3D BASECAMP (REAL ARCHITECTURAL GROWTH + MODULAR FURNITURE + VISITOR AVATAR!) ====================
  function renderIsometricBasecampHTML(roomOwnerProf, opts) {
    const o = opts || {};
    const Expansion = window.CPNS && window.CPNS.Expansion;
    const bc = Expansion ? Expansion.getBasecamp(roomOwnerProf) : { theme: 'kamar_kos', items: ['desk_basic'], itemLevels: { desk_basic: 1 }, hiddenItems: [] };
    const td = getTownData(roomOwnerProf);
    const houseLv = td.houseLevel;
    const hInfo = getHouseInfo(houseLv);
    const layout = getRoomLayout(houseLv);
    const isPlaced = id => bc.items.includes(id) && !(bc.hiddenItems || []).includes(id);
    const itemLv = id => (bc.itemLevels && bc.itemLevels[id]) || 1;

    const themeFilter = {
      kamar_kos: 'none',
      studio_modern: 'hue-rotate(185deg) saturate(1.06)',
      perpustakaan_emas: 'sepia(0.24) saturate(1.2)',
      kamar_sakura: 'hue-rotate(-28deg) saturate(1.18)',
      penthouse_asn: 'hue-rotate(245deg) contrast(1.08)'
    }[bc.theme] || 'none';

    const fishCount = Object.keys((roomOwnerProf && roomOwnerProf.fishDex) || {}).length;
    const oreCount = Object.keys((roomOwnerProf && roomOwnerProf.oreDex) || {}).length;
    const Avatar = window.CPNS && window.CPNS.Avatar;
    const Extras = window.CPNS && window.CPNS.Extras;

    // Controllable player is ALWAYS YOUR OWN AVATAR (viewerProf) even when visiting a friend's house!
    const controllableProf = (o.isVisitor && o.viewerProf) ? o.viewerProf : roomOwnerProf;
    const avData = Avatar ? Avatar.normalizeAvatar(controllableProf && controllableProf.avatar) : null;
    const avHtml = Avatar && avData ? Avatar.renderAvatarSVG(avData, { size: 78, pose: 'idle', facing: 'right' }) : '🧑‍🎓';
    const activePet = Extras ? Extras.getActivePet(controllableProf) : null;
    const petHtml = activePet && activePet.id !== 'none' && Extras.renderPet3DSVG ? Extras.renderPet3DSVG(activePet.id, 44) : '';

    // When visiting a friend's room, render the FRIEND standing inside as welcoming Host NPC!
    let hostNpcHtml = '';
    if (o.isVisitor && Avatar) {
      const hostAv = Avatar.renderAvatarSVG(Avatar.normalizeAvatar(roomOwnerProf && roomOwnerProf.avatar), { size: 76, pose: 'happy', facing: 'left' });
      const hx = layout.hostPos.x, hy = layout.hostPos.y;
      hostNpcHtml = `
        <div class="bc-player-actor char-3d-actor" style="transform:translate3d(${hx}px,${hy}px,0);z-index:${Math.round(hy / 10)}">
          <div class="town-speech-bubble" style="border-color:rgba(192,132,252,.7)">Halo! Selamat datang di rumahku! 🏡</div>
          <div class="bc-actor-shadow-3d"></div>
          <div class="bc-actor-sprite char-3d-sprite">${hostAv}</div>
          <div class="bc-actor-name" style="border-color:#c084fc;color:#f3e8ff">👑 ${esc(o.ownerName || roomOwnerProf.name || 'Pemilik')} (Tuan Rumah)</div>
        </div>
      `;
    }

    const W = 1440, H = 810;
    const px = typeof o.x === 'number' ? o.x : layout.spawn.x;
    const py = typeof o.y === 'number' ? o.y : layout.spawn.y;
    const pZ = Math.max(12, Math.round(py / 10));
    const tod = getRealTimePhase(o.timeOverride);
    const neonLv = isPlaced('neon_strip') ? itemLv('neon_strip') : 0;

    return `
      <div id="bc-world-layer" class="bc-world-layer phase-${tod.phase} house-lv-${houseLv}" style="width:${W}px;height:${H}px;background:#0c0c12">
        <!-- Progressive 5-Level Empty 3D Architectural Room Shell (Physically grows & upgrades Lv.1 -> Lv.5!) -->
        <img src="${assetUrl(layout.img)}" alt="${esc(hInfo.name)}" width="${W}" height="${H}" draggable="false" class="world-bg-img" style="display:block;width:${W}px;height:${H}px;object-fit:cover;pointer-events:none;filter:${themeFilter}" />

        <!-- Luxury Golden Sparkles for Mansion Lv.4 & Royal Palace Lv.5 -->
        ${houseLv >= 4 ? `<div class="bc-palace-aura"></div>` : ''}
        ${houseLv >= 5 ? `
          <div class="bc-palace-sparkle" style="left:540px;top:410px;animation-delay:0s">✨</div>
          <div class="bc-palace-sparkle" style="left:720px;top:370px;animation-delay:-0.9s">👑</div>
          <div class="bc-palace-sparkle" style="left:900px;top:430px;animation-delay:-1.7s">✨</div>
          <div class="bc-palace-sparkle" style="left:720px;top:635px;animation-delay:-2.3s">⭐</div>
        ` : ''}

        <!-- Modular LED Neon Wall Strips (fit exact walls of current room level!) -->
        ${neonLv > 0 ? layout.neon.map(n => `
          <div class="bc-item-neon-bar item-tier-${neonLv}" style="left:${n.left}px;top:${n.top}px;width:${n.width}px;transform:rotate(${n.rot}deg);height:${4 + neonLv}px"></div>
        `).join('') : ''}

        <!-- 100% Modular Standalone 3D Furniture Sprites (ONLY owned & placed items, zero stickers, Y-depth sorted!) -->
        ${layout.items.filter(sp => isPlaced(sp.id)).map(sp => {
          const lv = itemLv(sp.id);
          const scaleW = Math.round(sp.w * (lv === 3 ? 1.12 : lv === 2 ? 1.06 : 1));
          const stars = lv >= 3 ? '★★★' : lv === 2 ? '★★' : '';
          const tag = sp.id === 'aquarium' ? `🐠 ${fishCount}/24 Ikan`
            : sp.id === 'gem_case' ? `💎 ${oreCount}/16 Permata`
            : sp.id === 'pc_cat' ? '🖥️ PC CAT' : '';
          return `
            <div class="town-3d-prop modular-item tier-${lv} ${sp.sway ? 'sway-tree' : ''}" style="left:${sp.x}px;top:${sp.y}px;z-index:${sp.z}">
              ${sp.steam ? `<span class="bc-item-coffee-steam" style="left:45%;top:-8px">💨</span>` : ''}
              <img src="${assetUrl('src/assets/' + sp.file)}" alt="${sp.id}" style="width:${scaleW}px;height:auto" draggable="false" />
              ${stars ? `<div class="item-star-badge tier-${lv}">${stars}</div>` : ''}
              ${tag ? `<div class="modern-pin mini" style="margin-top:2px">${tag}</div>` : ''}
            </div>
          `;
        }).join('')}

        <!-- Sleek Modern Glass Room Header & Exit Door Pin -->
        <div class="modern-pin gold" style="left:${layout.door.x}px;top:${layout.door.y - 26}px"><span>🚪</span><span>Pintu ke Kota</span></div>
        <div class="modern-pin" style="left:${layout.titlePin.x}px;top:${layout.titlePin.y}px"><span>${hInfo.emoji}</span><span>Lv.${houseLv} ${esc(hInfo.name)}</span></div>

        <!-- Friend Host NPC (when visiting!) -->
        ${hostNpcHtml}

        <div id="bc-tap-marker" class="bc-tap-ring" style="display:none"></div>
        ${petHtml ? `<div id="bc-pet-actor" class="bc-pet-actor" style="transform:translate3d(${px - 58}px,${py + 12}px,0);z-index:${Math.max(10, pZ - 1)}">${petHtml}</div>` : ''}
        <div id="bc-player-actor" class="bc-player-actor char-3d-actor" style="transform:translate3d(${px}px,${py}px,0);z-index:${pZ}">
          <div class="bc-actor-shadow-3d"></div>
          <div class="bc-walk-dust"></div>
          <div id="bc-player-sprite" class="bc-actor-sprite char-3d-sprite">${avHtml}</div>
          <div class="bc-actor-name">${esc(controllableProf.name || 'Pejuang NIP')}</div>
        </div>

        <!-- Real-Life Night/Sunset Atmospheric Lighting inside Basecamp! -->
        <div class="bc-time-overlay phase-${tod.phase}"></div>
        ${tod.isNight ? `
          <div class="town-night-lights">
            <div class="world-lamp-glow" style="left:${layout.spawn.x}px;top:${layout.spawn.y - 75}px;width:290px;height:290px"></div>
            <div class="world-lamp-glow" style="left:${layout.door.x - 60}px;top:${layout.door.y - 20}px;width:210px;height:210px"></div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== 6. REAL 3D ISOMETRIC TOWN MAP (1600 x 900 + TRANSPARENT 3D HOUSES & PROPS!) ====================
  const TOWN_WORLD = {
    w: 1600,
    h: 900,
    minX: 55,
    maxX: 1545,
    minY: 60,
    maxY: 845
  };

  function getTownHotspots(prof) {
    const td = getTownData(prof);
    const h = getHouseInfo(td.houseLevel);
    return [
      { id: 'my_house',      x: 445,  y: 355, r: 120, zone: `Rumahmu (${h.name})`,     emoji: '🚪', label: 'Masuk ke Dalam Rumah (Kamar)',      action: 'enter-house' },
      { id: 'my_garden',     x: 345,  y: 375, r: 105, zone: 'Kebun Bunga Halamanmu',   emoji: '🌷', label: 'Tanam / Panen Bunga di Halaman',    action: 'open-garden' },
      { id: 'friends_row',   x: 795,  y: 215, r: 130, zone: 'Perumahan Rumah Teman',   emoji: '🏘️', label: 'Kunjungi Rumah Teman / Tetangga',   action: 'open-friend-houses' },
      { id: 'plaza',         x: 800,  y: 575, r: 140, zone: 'Alun-Alun Air Mancur',    emoji: '💬', label: 'Ngobrol Bareng di Chat Kota',       action: 'focus-chat' },
      { id: 'flower_shop',   x: 1125, y: 345, r: 145, zone: 'Rumah Kaca Kebun Bunga',  emoji: '🌱', label: 'Main Mini Game Berkebun Bunga!',    action: 'play-gardening' },
      { id: 'builder',       x: 1045, y: 710, r: 145, zone: 'Toko Arsitek & Dekor',    emoji: '🏗️', label: 'Upgrade Rumah & Beli Aksesoris',    action: 'open-town-shop' },
      { id: 'vs_arena',      x: 525,  y: 715, r: 145, zone: 'Balai Arena VS Ranked',   emoji: '⚔️', label: 'Masuk Arena VS Ranked / Classic',   action: 'open-vs' }
    ];
  }

  function renderTownWorldHTML(prof, onlinePlayers, opts) {
    const o = opts || {};
    const td = getTownData(prof);
    const hInfo = getHouseInfo(td.houseLevel);
    const hasY = id => td.yardItems.includes(id);
    const yLv = id => (td.yardLevels && td.yardLevels[id]) || 1;
    const W = TOWN_WORLD.w;
    const H = TOWN_WORLD.h;
    const px = typeof o.x === 'number' ? o.x : 740;
    const py = typeof o.y === 'number' ? o.y : 605;
    const tod = getRealTimePhase(o.timeOverride);

    const Avatar = window.CPNS && window.CPNS.Avatar;
    const avData = Avatar ? Avatar.normalizeAvatar(prof && prof.avatar) : null;
    const avHtml = Avatar && avData ? Avatar.renderAvatarSVG(avData, { size: 74, pose: 'idle', facing: 'right' }) : '🧑‍🎓';

    // 6 Clean Modular Flower Planter Boxes arranged symmetrically on the OPEN green grass (ZERO baked clutter!)
    const plotCoords = [
      [296, 338], [348, 368], [400, 396],
      [492, 394], [544, 364], [596, 334]
    ];

    const houseSprite = assetUrl(`src/assets/house_${td.houseLevel}.png`);
    const houseW = td.houseLevel >= 5 ? 216 : td.houseLevel >= 4 ? 198 : td.houseLevel >= 3 ? 182 : td.houseLevel === 2 ? 166 : 150;

    // 100% Modular Standalone 3D Yard Accessories on OPEN GRASS (ZERO overlap EVER + Lv.1 -> Lv.3 upgrades!)
    const propPlacements = [
      { id: 'gazebo_wood',   file: 'prop_gazebo_wood.png',     x: 432, y: 214, w: 86 },
      { id: 'fence_white',   file: 'prop_fence_white.png',     x: 342, y: 236, w: 76 },
      { id: 'fountain_mini', file: 'prop_fountain_mini.png',   x: 558, y: 256, w: 68 },
      { id: 'sakura_tree',   file: 'prop_sakura_tree.png',     x: 274, y: 276, w: 94, sway: true },
      { id: 'scooter_cute',  file: 'prop_scooter_cute.png',    x: 616, y: 292, w: 60 },
      { id: 'lamp_warm',     file: 'prop_lamp_warm.png',       x: 522, y: 318, w: 40, lamp: true },
      { id: 'arch_garuda',   file: 'prop_flowers_cluster.png', x: 356, y: 320, w: 72, sway: true },
      { id: 'mailbox_asn',   file: 'prop_mailbox_asn.png',     x: 446, y: 416, w: 36 }
    ];

    // Swaying grass tufts placed softly on open edges
    const grassSpots = [
      [230, 295, 0], [492, 212, 0.5], [648, 298, 1.1],
      [665, 505, 0.3], [935, 505, 0.9], [798, 608, 1.2],
      [1045, 295, 0.7], [565, 745, 0.4]
    ];

    // Streetlamps & glowing windows that light up automatically during Sunset & Night!
    const nightLamps = [
      [438, 305, 250], // Player house warm glow
      [685, 265, 170], [918, 265, 170], [645, 470, 180], [955, 470, 180],
      [800, 498, 240], // Central fountain
      [1175, 255, 260], // Botanical greenhouse
      [1152, 655, 260], // Architect shop
      [432, 638, 260]   // Arena pavilion
    ];

    // Drifting wind petals (day/sunset) OR glowing fireflies (night)!
    const windParticles = Array.from({ length: 12 }, (_, i) => {
      const top = 8 + ((i * 7.5) % 84);
      const dur = 7.5 + (i % 5) * 2.1;
      const delay = -(i * 1.35);
      const cls = tod.isNight ? 'wind-firefly' : (i % 3 === 0 ? 'wind-leaf' : 'wind-petal');
      return `<span class="${cls}" style="top:${top.toFixed(1)}%;left:${((i * 11) % 92)}%;animation-duration:${dur}s;animation-delay:${delay}s"></span>`;
    }).join('');

    const othersHtml = (onlinePlayers || []).map(pl => {
      const ox = pl.pos_x || 760;
      const oy = pl.pos_y || 590;
      const oZ = Math.max(10, Math.round(oy / 10));
      const oAv = Avatar && pl.avatar_json ? Avatar.renderAvatarSVG(Avatar.normalizeAvatar(pl.avatar_json), { size: 68, pose: 'idle', facing: 'left' }) : '<div style="font-size:2.1rem">🧑‍🎓</div>';
      const showBub = pl.last_msg && !pl._bubbleExpired;
      const bubble = `<div class="town-speech-bubble" data-other-bubble="${esc(pl.user_id)}" style="${showBub ? '' : 'display:none'}">${esc(pl.last_msg || '')}</div>`;
      return `
        <div class="bc-player-actor char-3d-actor town-other-actor" style="transform:translate3d(${ox}px,${oy}px,0);z-index:${oZ};pointer-events:auto;cursor:pointer" data-action="town-visit-player" data-uid="${esc(pl.user_id)}" title="Klik untuk masuk mengunjungi rumah ${esc(pl.nickname || 'Teman')}!">
          ${bubble}
          <div class="bc-actor-shadow-3d"></div>
          <div class="bc-actor-sprite char-3d-sprite">${oAv}</div>
          <div class="bc-actor-name" style="border-color:rgba(74,222,128,.75);color:#dcfce7">🚪 ${esc(pl.nickname || 'Pejuang')} • Lv.${pl.house_level || 1}</div>
        </div>
      `;
    }).join('');

    const playerZ = Math.max(10, Math.round(py / 10));

    return `
      <div id="town-world-layer" class="bc-world-layer phase-${tod.phase}" style="width:${W}px;height:${H}px">
        <!-- Clean Modular 3D Isometric Town Map (EMPTY Grass Yard — ZERO baked overlaps!) -->
        <img src="${assetUrl('src/assets/town_map_3d.jpg')}" alt="Kota Pejuang NIP 3D" width="${W}" height="${H}" draggable="false" class="world-bg-img" style="display:block;width:${W}px;height:${H}px;object-fit:cover;pointer-events:none" />

        <!-- Swaying Grass Blades Across the Meadow & Park -->
        ${grassSpots.map(([gx, gy, dl]) => `
          <div class="town-grass-tuft" style="left:${gx}px;top:${gy}px;animation-delay:${-dl}s">${renderGrassTuftSVG()}</div>
        `).join('')}

        <!-- Player's Upgraded 3D Isometric House Sprite centered cleanly on the Stone Patio! -->
        <div class="town-3d-prop" style="left:438px;top:326px;z-index:32">
          <img src="${houseSprite}" alt="${esc(hInfo.name)}" style="width:${houseW}px;height:auto;filter:drop-shadow(0 12px 14px rgba(15,20,15,0.42))" draggable="false" />
          <div class="town-house-pill">${hInfo.emoji} ${esc(prof.name || 'Rumahku')} • Lv.${td.houseLevel}</div>
        </div>

        <!-- Owned Modular 3D Yard Accessories on Clean Open Grass (Upgradeable Lv.1 -> Lv.3!) -->
        ${propPlacements.filter(p => hasY(p.id)).map(p => {
          const lv = yLv(p.id);
          const scaleW = Math.round(p.w * (lv === 3 ? 1.15 : lv === 2 ? 1.08 : 1));
          const stars = lv >= 3 ? '★★★' : lv === 2 ? '★★' : '';
          return `
            <div class="town-3d-prop modular-item tier-${lv} ${p.sway ? 'sway-tree' : ''}" style="left:${p.x}px;top:${p.y}px;z-index:${Math.max(10, Math.round(p.y / 10))}">
              ${p.lamp && (tod.isNight || tod.phase === 'sunset') ? `<div class="world-lamp-glow" style="left:50%;top:35%;width:${140 + lv * 25}px;height:${140 + lv * 25}px"></div>` : ''}
              <img src="${assetUrl('src/assets/' + p.file)}" alt="${p.id}" style="width:${scaleW}px;height:auto" draggable="false" />
              ${stars ? `<div class="item-star-badge tier-${lv}">${stars}</div>` : ''}
            </div>
          `;
        }).join('')}

        <!-- 6 Clean Modular Wooden Flower Planters on Open Front Lawn! -->
        ${plotCoords.map(([gx, gy], idx) => {
          const unlocked = idx < hInfo.plots;
          const plantedId = td.garden[idx];
          const fl = plantedId ? getFlower(plantedId) : null;
          return `
            <div class="town-planter-slot ${unlocked ? '' : 'locked'}" style="left:${gx}px;top:${gy}px;z-index:${Math.max(10, Math.round(gy / 10))}">
              ${fl ? `<span class="town-flower-emoji wind-sway-flower" style="animation-delay:${-(idx * 0.45)}s;filter:drop-shadow(0 4px 8px ${fl.color})">${fl.emoji}</span>` : unlocked ? `<span class="planter-soil-dot">🌱</span>` : `<span style="font-size:.66rem;opacity:.75">🔒</span>`}
            </div>
          `;
        }).join('')}

        <!-- Sleek Modern Glass Landmark Pins -->
        <div class="modern-pin purple" style="left:795px;top:155px"><span>🏘️</span><span>Rumah Teman</span></div>
        <div class="modern-pin green"  style="left:1185px;top:160px"><span>🌱</span><span>Kebun Bunga SKD</span></div>
        <div class="modern-pin amber"  style="left:1155px;top:548px"><span>🏗️</span><span>Arsitek & Toko</span></div>
        <div class="modern-pin gold"   style="left:435px;top:528px"><span>⚔️</span><span>Arena VS Ranked</span></div>
        <div class="modern-pin cyan"   style="left:800px;top:435px"><span>⛲</span><span>Alun-Alun Kota</span></div>

        <!-- Other Logged-in Players & Friendly Neighbors Hanging Out in Plaza -->
        ${othersHtml}

        <!-- Tap Marker -->
        <div id="town-tap-marker" class="bc-tap-ring" style="display:none"></div>

        <!-- Your Character Walking in Town -->
        <div id="town-player-actor" class="bc-player-actor char-3d-actor" style="transform:translate3d(${px}px,${py}px,0);z-index:${playerZ}">
          <div id="town-my-bubble" class="town-speech-bubble" style="${o.myLastMsg ? '' : 'display:none'}">${esc(o.myLastMsg || '')}</div>
          <div class="bc-actor-shadow-3d"></div>
          <div class="bc-walk-dust"></div>
          <div id="town-player-sprite" class="bc-actor-sprite char-3d-sprite">${avHtml}</div>
          <div class="bc-actor-name" style="border-color:#fde047">${esc(prof.name || 'Pejuang NIP')} • 🏠Lv.${td.houseLevel}</div>
        </div>

        <!-- Real-Life Time Atmospheric Lighting + Warm Night Streetlamps + Smooth Wind Gusts! -->
        <div class="bc-time-overlay phase-${tod.phase}"></div>
        ${(tod.isNight || tod.phase === 'sunset') ? `
          <div class="town-night-lights" style="opacity:${tod.isNight ? '1' : '0.45'}">
            ${nightLamps.map(([lx, ly, sz]) => `<div class="world-lamp-glow" style="left:${lx}px;top:${ly}px;width:${sz}px;height:${sz}px"></div>`).join('')}
          </div>
        ` : ''}
        <div class="town-wind-layer">
          <span class="wind-gust" style="top:16%;animation-delay:0s"></span>
          <span class="wind-gust" style="top:42%;animation-delay:-3.2s"></span>
          <span class="wind-gust" style="top:68%;animation-delay:-6.1s"></span>
          <span class="wind-gust" style="top:84%;animation-delay:-1.9s"></span>
          ${windParticles}
        </div>
      </div>
    `;
  }

  window.CPNS.Town = {
    HOUSE_LEVELS,
    YARD_ITEMS,
    FLOWER_SPECIES,
    TOWN_WORLD,
    assetUrl,
    getRealTimePhase,
    getYardUpgradeCost,
    getRoomLayout,
    getSimsStatus,
    getSimsRoomHotspots,
    isBasecampWalkable,
    resolveBasecampMove,
    isTownWalkable,
    resolveTownMove,
    getFlower,
    rollFlowerFromGarden,
    getTownData,
    getHouseInfo,
    getTownHotspots,
    renderIsometricBasecampHTML,
    renderTownWorldHTML
  };
})();
