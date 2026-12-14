window.CPNS = window.CPNS || {};

(function () {
  let svgUidCounter = 0;

  const SKINS = [
    { id: 'porcelain', name: 'Cerah', hi: '#fff1e6', mid: '#fddbc7', lo: '#e4b094' },
    { id: 'warm', name: 'Kuning Langsat', hi: '#fde8cd', mid: '#f4c596', lo: '#d19864' },
    { id: 'tan', name: 'Sawo Matang', hi: '#ecc19c', mid: '#d49a6a', lo: '#a66d42' },
    { id: 'bronze', name: 'Eksotis', hi: '#c98e63', mid: '#a5673f', lo: '#764324' },
    { id: 'peach', name: 'Peach Glow', hi: '#ffe5dc', mid: '#f9bca9', lo: '#d98c76' },
    { id: 'deep', name: 'Cokelat Tua', hi: '#9c6848', mid: '#784a2f', lo: '#4e2d1a' }
  ];

  // Gaya Rambut TERPISAH Cowok vs Cewek (Cowok TIDAK ada jilbab/rambut cewek!)
  const HAIR_STYLES = [
    // --- RAMBUT COWOK ---
    { id: 'garuda_hair', gender: 'male', name: '🦅 Garuda Spiky Emas', reqSet: 'garuda', price: 5000, unlockLabel: '🪙 5.000 Koin (1 Set Garuda)' },
    { id: 'short', gender: 'male', name: 'Pendek Rapi' },
    { id: 'spiky', gender: 'male', name: 'Spiky Anime' },
    { id: 'parted', gender: 'male', name: 'Comma Hair' },
    { id: 'fade', gender: 'male', name: 'Undercut Fade' },
    { id: 'wolfcut', gender: 'male', name: 'Wolfcut Keren' },
    { id: 'curly_m', gender: 'male', name: 'Keriting Volum' },

    // --- RAMBUT & HIJAB CEWEK ---
    { id: 'cesil_hair', gender: 'female', name: '👼 Cesil (Kepang Bidadari)', reqSet: 'cesil', price: 5000, unlockLabel: '🪙 5.000 Koin (1 Set Cesil)' },
    { id: 'mutiara_hijab', gender: 'female', name: '🌙 Pashmina Mutiara Senja', reqSet: 'mutiara', price: 3500, unlockLabel: '🪙 3.500 Koin (1 Set Mutiara)' },
    { id: 'long', gender: 'female', name: 'Panjang Lurus' },
    { id: 'ponytail', gender: 'female', name: 'Kuncir Kuda' },
    { id: 'bob', gender: 'female', name: 'Bob Manis' },
    { id: 'twintail', gender: 'female', name: 'Twin-Tail Lucu' },
    { id: 'wavy', gender: 'female', name: 'Gelombang Elegan' },
    { id: 'hijab', gender: 'female', name: 'Hijab Modern' },
    { id: 'pashmina', gender: 'female', name: 'Hijab Pashmina' }
  ];

  const HAIR_COLORS = [
    { id: 'black', name: 'Hitam', hi: '#4b5563', mid: '#1f2937', lo: '#090d16' },
    { id: 'brown', name: 'Cokelat', hi: '#a16207', mid: '#6b3e17', lo: '#3f2009' },
    { id: 'blonde', name: 'Pirang', hi: '#fef08a', mid: '#eab308', lo: '#a16207' },
    { id: 'maroon', name: 'Maroon', hi: '#f43f5e', mid: '#9f1239', lo: '#580a22' },
    { id: 'navy', name: 'Biru Navy', hi: '#60a5fa', mid: '#1e40af', lo: '#172554' },
    { id: 'purple', name: 'Ungu', hi: '#d8b4fe', mid: '#7e22ce', lo: '#4c1d95' },
    { id: 'pink', name: 'Pink Pastel', hi: '#fbcfe8', mid: '#ec4899', lo: '#9d174d' },
    { id: 'silver', name: 'Perak', hi: '#f8fafc', mid: '#cbd5e1', lo: '#64748b' }
  ];

  const BODIES = [
    { id: 'standard', name: 'Standar', sx: 1, sy: 1, headScale: 1 },
    { id: 'athletic', name: 'Atletis', sx: 1.12, sy: 1.02, headScale: 0.96 },
    { id: 'chibi', name: 'Chibi Gemoy', sx: 1.08, sy: 0.88, headScale: 1.1 },
    { id: 'slim', name: 'Ramping', sx: 0.88, sy: 1.06, headScale: 0.98 }
  ];

  // Kostum Khusus Cowok vs Cewek (Gratis + 🪙 Berbayar Koin SKD + 🏆 Target Poin / Achievement!)
  const OUTFITS = [
    // --- KOSTUM COWOK ---
    { id: 'garuda_m', gender: 'male', name: '🦅 Garuda Emas Nusantara', reqSet: 'garuda', price: 5000, reqPts: 0, reqAch: null, unlockLabel: '🪙 5.000 Koin (1 Set Garuda)' },
    { id: 'street_m', gender: 'male', name: '👕 Street Raglan Cargo', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'cpns_m', gender: 'male', name: '👔 Kemeja CPNS', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'korpri_m', gender: 'male', name: '🔷 Batik KORPRI', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'angler_m', gender: 'male', name: '🦺 Rompi Pemancing', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'hoodie_m', gender: 'male', name: '🧥 Hoodie Street HD', price: 120, reqPts: 0, reqAch: null, unlockLabel: '🪙 120 Koin' },
    { id: 'samurai_m', gender: 'male', name: '⚔️ Ronin Garuda', price: 280, reqPts: 0, reqAch: null, unlockLabel: '🪙 280 Koin' },
    { id: 'pilot_m', gender: 'male', name: '✈️ Jaket Pilot Elit', price: 420, reqPts: 0, reqAch: null, unlockLabel: '🪙 420 Koin' },
    { id: 'emperor_m', gender: 'male', name: '👑 Jubah Kaisar NIP', price: 650, reqPts: 0, reqAch: null, unlockLabel: '🪙 650 Koin' },
    { id: 'jas_m', gender: 'male', name: '🤵 Jas Eksekutif', price: 0, reqPts: 200, reqAch: ['island_2', 'game_typo'], unlockLabel: '200 Poin / Pulau 2 / Typo EYD' },
    { id: 'knight_m', gender: 'male', name: '🛡️ Zirah Ksatria', price: 0, reqPts: 450, reqAch: ['boss_twk'], unlockLabel: '450 Poin / Boss TWK' },
    { id: 'cyber_m', gender: 'male', name: '🤖 Jaket Cyber 2026', price: 0, reqPts: 700, reqAch: ['rpg_lv5'], unlockLabel: '700 Poin / Lv.5 RPG' },

    // --- KOSTUM CEWEK ---
    { id: 'cesil_f', gender: 'female', name: '🧶 Cesil — Rajutan Bidadari', reqSet: 'cesil', price: 5000, reqPts: 0, reqAch: null, unlockLabel: '🪙 5.000 Koin (1 Set Cesil)' },
    { id: 'mutiara_f', gender: 'female', name: '🌙 Mutiara Senja (Gamis Brokat)', reqSet: 'mutiara', price: 3500, reqPts: 0, reqAch: null, unlockLabel: '🪙 3.500 Koin (1 Set Mutiara)' },
    { id: 'street_f', gender: 'female', name: '👚 Street Layered Skirt', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'cpns_f', gender: 'female', name: '👔 Blus & Rok CPNS', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'korpri_f', gender: 'female', name: '💠 Tunik KORPRI', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'angler_f', gender: 'female', name: '👒 Overall Pemancing', price: 0, reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'cardigan_f', gender: 'female', name: '🧶 Cardigan Pastel HD', price: 120, reqPts: 0, reqAch: null, unlockLabel: '🪙 120 Koin' },
    { id: 'kimono_f', gender: 'female', name: '👘 Kimono Sakura', price: 280, reqPts: 0, reqAch: null, unlockLabel: '🪙 280 Koin' },
    { id: 'idol_f', gender: 'female', name: '🎤 Kostum Idol Popstar', price: 420, reqPts: 0, reqAch: null, unlockLabel: '🪙 420 Koin' },
    { id: 'empress_f', gender: 'female', name: '👑 Gaun Ratu NIP', price: 650, reqPts: 0, reqAch: null, unlockLabel: '🪙 650 Koin' },
    { id: 'kebaya_f', gender: 'female', name: '🌸 Kebaya Modern', price: 0, reqPts: 200, reqAch: ['island_2', 'game_typo'], unlockLabel: '200 Poin / Pulau 2 / Typo EYD' },
    { id: 'valkyrie_f', gender: 'female', name: '⚔️ Armor Valkyrie', price: 0, reqPts: 450, reqAch: ['boss_twk'], unlockLabel: '450 Poin / Boss TWK' },
    { id: 'starlight_f', gender: 'female', name: '✨ Gaun Starlight', price: 0, reqPts: 700, reqAch: ['rpg_lv5'], unlockLabel: '700 Poin / Lv.5 RPG' }
  ];

  // 8 Effect / Aura Karakter 3D Beranimasi (Termasuk Effect Love mocacimocil & Aura Cesil Bidadari!)
  const AURAS = [
    { id: 'none', name: 'Tanpa Effect', emoji: '⚪', color: '#a1a1aa', reqPts: 0, reqAch: null, unlockLabel: 'Gratis' },
    { id: 'cesil_aura', name: 'Aura Bulu Bidadari (Cesil)', emoji: '🪶', color: '#fde68a', reqSet: 'cesil', price: 5000, reqPts: 0, reqAch: null, unlockLabel: '🪙 5.000 Koin (1 Set Cesil)' },
    { id: 'garuda_aura', name: 'Aura Sayap Api (Garuda)', emoji: '🦅', color: '#f97316', reqSet: 'garuda', price: 5000, reqPts: 0, reqAch: null, unlockLabel: '🪙 5.000 Koin (1 Set Garuda)' },
    { id: 'mutiara_aura', name: 'Aura Melati Mutiara (Senja)', emoji: '🌙', color: '#6ee7b7', reqSet: 'mutiara', price: 3500, reqPts: 0, reqAch: null, unlockLabel: '🪙 3.500 Koin (1 Set Mutiara)' },
    { id: 'love', name: 'Effect Love (mocacimocil)', emoji: '💖', color: '#f43f5e', reqPts: 0, reqAch: 'mocacimocil', unlockLabel: 'Achievement mocacimocil (Lv.2)' },
    { id: 'emerald', name: 'Aura Fokus Hijau', emoji: '💚', color: '#4ade80', reqPts: 150, reqAch: ['first_fish'], unlockLabel: '150 Poin / Ikan Pertama' },
    { id: 'gold', name: 'Aura Emas PG', emoji: '✨', color: '#facc15', reqPts: 350, reqAch: ['pass_pg', 'game_tkp5'], unlockLabel: '350 Poin / Lulus PG / Radar Poin 5' },
    { id: 'lightning', name: 'Aura Petir Cyber', emoji: '⚡', color: '#38bdf8', reqPts: 500, reqAch: ['boss_tiu', 'game_math'], unlockLabel: '500 Poin / Boss TIU / Hitung Kilat' },
    { id: 'flame', name: 'Aura Api Pejuang', emoji: '🔥', color: '#fb923c', reqPts: 650, reqAch: ['minion_3', 'game_trap'], unlockLabel: '650 Poin / 3 Anak Buah / Jebakan' },
    { id: 'rose_galaxy', name: 'Aura Galaksi Rose', emoji: '🌹', color: '#fb7185', reqPts: 900, reqAch: ['fish_mythic'], unlockLabel: '900 Poin / Ikan Diamond-Rose' }
  ];

  // 5 Tema Background Web Animasi (Dibuka via Achievement / Target Poin!)
  const WEB_THEMES = [
    { id: 'obsidian', name: 'Aurora Obsidian', emoji: '🌑', preview: 'linear-gradient(135deg,#2e1065,#161618,#0c4a6e)', reqPts: 0, reqAch: null, unlockLabel: 'Default' },
    { id: 'sakura', name: 'Sakura Senja', emoji: '🌸', preview: 'linear-gradient(135deg,#831843,#3b0764,#f472b6)', reqPts: 180, reqAch: ['first_fish', 'game_memory'], unlockLabel: '180 Poin / Ikan / Cocokkan Kartu' },
    { id: 'ocean', name: 'Samudra Cahaya', emoji: '🌊', preview: 'linear-gradient(135deg,#082f49,#0e7490,#38bdf8)', reqPts: 320, reqAch: ['rod_3', 'game_logic'], unlockLabel: '320 Poin / Joran / Logika Kilat' },
    { id: 'cyber', name: 'Cyber Matrix 2026', emoji: '⚡', preview: 'linear-gradient(135deg,#022c22,#1e1b4b,#22d3ee)', reqPts: 550, reqAch: ['boss_tiu', 'game_matrix'], unlockLabel: '550 Poin / Boss TIU / Matriks 2026' },
    { id: 'golden', name: 'Langit Emas Garuda', emoji: '👑', preview: 'linear-gradient(135deg,#451a03,#78350f,#facc15)', reqPts: 850, reqAch: ['pass_pg', 'arcade_all9'], unlockLabel: '850 Poin / Lulus PG / Raja 9 Arcade' }
  ];

  const OUTFIT_COLORS = [
    { id: 'purple', name: 'Ungu', hi: '#c4b5fd', mid: '#7c3aed', lo: '#4c1d95' },
    { id: 'blue', name: 'Biru', hi: '#93c5fd', mid: '#2563eb', lo: '#1e3a8a' },
    { id: 'emerald', name: 'Hijau', hi: '#6ee7b7', mid: '#059669', lo: '#064e3b' },
    { id: 'orange', name: 'Oranye', hi: '#fdba74', mid: '#ea580c', lo: '#9a3412' },
    { id: 'pink', name: 'Pink', hi: '#f9a8d4', mid: '#db2777', lo: '#831843' },
    { id: 'red', name: 'Merah', hi: '#fca5a5', mid: '#dc2626', lo: '#7f1d1d' },
    { id: 'teal', name: 'Toska', hi: '#5eead4', mid: '#0d9488', lo: '#134e4a' },
    { id: 'dark', name: 'Obsidian', hi: '#52525b', mid: '#27272a', lo: '#111114' }
  ];

  const ACCESSORIES = [
    { id: 'none', name: 'Tanpa Aksesori' },
    { id: 'cesil_halo', gender: 'female', name: '👼 Halo Rajutan Cesil', reqSet: 'cesil', price: 5000, unlockLabel: '🪙 5.000 Koin (1 Set Cesil)' },
    { id: 'garuda_crown', gender: 'male', name: '🦅 Mahkota Sayap Garuda', reqSet: 'garuda', price: 5000, unlockLabel: '🪙 5.000 Koin (1 Set Garuda)' },
    { id: 'mutiara_tiara', gender: 'female', name: '🌙 Tiara Bulan Mutiara', reqSet: 'mutiara', price: 3500, unlockLabel: '🪙 3.500 Koin (1 Set Mutiara)' },
    { id: 'glasses', name: 'Kacamata Pintar' },
    { id: 'bucket', name: 'Topi Pemancing' },
    { id: 'crown', name: 'Mahkota NIP' },
    { id: 'headset', name: 'Headphone' },
    { id: 'ribbon', name: 'Pita / Bandana' }
  ];

  const RODS = [
    {
      id: 'bamboo',
      name: 'Joran Bambu Pemula',
      emoji: '🎋',
      price: 0,
      color: '#d97706',
      accent: '#fde68a',
      glow: 'rgba(251,191,36,0.3)',
      luckBonus: 0,
      timeBonus: 0,
      coinMult: 1,
      maxLines: 3,
      desc: 'Joran klasik ringan untuk mulai memancing SKD.'
    },
    {
      id: 'carbon',
      name: 'Joran Karbon Pro',
      emoji: '🎣',
      price: 120,
      color: '#38bdf8',
      accent: '#bae6fd',
      glow: 'rgba(56,189,248,0.45)',
      luckBonus: 2,
      timeBonus: 3,
      coinMult: 1.15,
      maxLines: 3,
      desc: '+3 detik jawab soal, +15% koin, peluang Rare naik!'
    },
    {
      id: 'coral',
      name: 'Joran Karang Biru',
      emoji: '🌊',
      price: 260,
      color: '#06b6d4',
      accent: '#67e8f9',
      glow: 'rgba(6,182,212,0.55)',
      luckBonus: 3.5,
      timeBonus: 4,
      coinMult: 1.25,
      maxLines: 3,
      desc: '+4 detik jawab, +25% koin, magnet ikan Rare & Epic!'
    },
    {
      id: 'golden',
      name: 'Joran Emas Sultan',
      emoji: '✨',
      price: 480,
      color: '#facc15',
      accent: '#fef9c3',
      glow: 'rgba(250,204,21,0.7)',
      luckBonus: 5,
      timeBonus: 6,
      coinMult: 1.4,
      maxLines: 3,
      desc: '+6 detik jawab, +40% koin, aura emas pemburu Hiu!'
    },
    {
      id: 'plasma',
      name: 'Joran Plasma Cyber',
      emoji: '⚡',
      price: 780,
      color: '#a855f7',
      accent: '#f0abfc',
      glow: 'rgba(168,85,247,0.8)',
      luckBonus: 7,
      timeBonus: 7,
      coinMult: 1.55,
      maxLines: 4,
      desc: '4 Tali Pancing! +7 detik jawab, +55% koin, super hoki!'
    },
    {
      id: 'mythic',
      name: 'Joran Naga NIP',
      emoji: '🐉',
      price: 1200,
      color: '#fb7185',
      accent: '#fde047',
      glow: 'rgba(251,113,133,0.9)',
      luckBonus: 10,
      timeBonus: 8,
      coinMult: 1.75,
      maxLines: 4,
      desc: 'Joran Legendaris! 4 Tali, +8 detik, +75% koin & peluang Naga!'
    }
  ];

  const DEFAULT_AVATAR = {
    gender: 'male',
    body: 'standard',
    skin: 'peach',
    hair: 'spiky',
    hairColor: 'black',
    outfit: 'street_m',
    outfitColor: 'red',
    acc: 'none',
    aura: 'none'
  };

  function mapLegacyOutfit(outfitId, gender) {
    const isF = gender === 'female';
    const legacy = {
      cpns: isF ? 'cpns_f' : 'cpns_m',
      korpri: isF ? 'korpri_f' : 'korpri_m',
      hoodie: isF ? 'cardigan_f' : 'hoodie_m',
      blazer: isF ? 'kebaya_f' : 'jas_m',
      angler: isF ? 'angler_f' : 'angler_m',
      knight: isF ? 'valkyrie_f' : 'knight_m',
      sweater: isF ? 'cardigan_f' : 'hoodie_m'
    };
    if (legacy[outfitId]) return legacy[outfitId];
    const found = OUTFITS.find(o => o.id === outfitId);
    if (found && found.gender === (isF ? 'female' : 'male')) return found.id;
    return isF ? 'cpns_f' : 'cpns_m';
  }

  function mapLegacyHair(hairId, gender) {
    const isF = gender === 'female';
    if (hairId === 'curly') return isF ? 'wavy' : 'curly_m';
    const found = HAIR_STYLES.find(h => h.id === hairId && h.gender === (isF ? 'female' : 'male'));
    if (found) return found.id;
    return isF ? 'long' : 'spiky';
  }

  function normalizeAvatar(av) {
    const src = av || {};
    const gender = src.gender === 'female' ? 'female' : 'male';
    return {
      gender,
      body: BODIES.some(b => b.id === src.body) ? src.body : DEFAULT_AVATAR.body,
      skin: SKINS.some(s => s.id === src.skin) ? src.skin : DEFAULT_AVATAR.skin,
      hair: mapLegacyHair(src.hair, gender),
      hairColor: HAIR_COLORS.some(h => h.id === src.hairColor) ? src.hairColor : DEFAULT_AVATAR.hairColor,
      outfit: mapLegacyOutfit(src.outfit, gender),
      outfitColor: OUTFIT_COLORS.some(c => c.id === src.outfitColor) ? src.outfitColor : DEFAULT_AVATAR.outfitColor,
      acc: ACCESSORIES.some(a => a.id === src.acc) ? src.acc : DEFAULT_AVATAR.acc,
      aura: AURAS.some(a => a.id === src.aura) ? src.aura : 'none'
    };
  }

  function getArcadeTotalPoints(prof) {
    const h = (prof && prof.highScores) || {};
    return (h.math || 0) + (h.trap || 0) + (h.matrix || 0) +
      (h.typo || 0) + (h.tkp5 || 0) + (h.memory || 0) +
      (h.boss || 0) + (h.logic || 0) + (h.fishing || 0) + (h.mining || 0);
  }

  const CESIL_SET_PRICE = 5000;

  // 3 Bundle Mythic 1-Set Lengkap (Beli 1× langsung buka Rambut + Kostum + Aksesori + Aura + Wajah Spesial!)
  const BUNDLE_SETS = [
    {
      id: 'cesil',
      name: 'Set Cesil — Rajutan Bidadari 🧶',
      emoji: '👼',
      gender: 'female',
      price: 5000,
      badge: '✨ 1 SET MYTHIC CEWEK',
      desc: 'Wajah cantik berbinar + Gaun & Sayap Rajutan + Rambut Kepang + Halo + Aura Bulu!',
      grad: 'linear-gradient(135deg, rgba(244,114,182,0.28), rgba(253,224,71,0.18), rgba(167,139,250,0.24))',
      preset: { gender: 'female', hair: 'cesil_hair', hairColor: 'blonde', outfit: 'cesil_f', outfitColor: 'pink', acc: 'cesil_halo', aura: 'cesil_aura' },
      itemIds: ['cesil_f', 'cesil_hair', 'cesil_halo', 'cesil_aura']
    },
    {
      id: 'garuda',
      name: 'Set Garuda Emas Nusantara 🦅',
      emoji: '🦅',
      gender: 'male',
      price: 5000,
      badge: '🔥 1 SET MYTHIC COWOK',
      desc: 'Wajah gagah berbinar + Zirah Batik & Sayap Api Garuda + Rambut Emas + Mahkota + Aura Api!',
      grad: 'linear-gradient(135deg, rgba(220,38,38,0.32), rgba(250,204,21,0.22), rgba(120,53,15,0.28))',
      preset: { gender: 'male', hair: 'garuda_hair', hairColor: 'black', outfit: 'garuda_m', outfitColor: 'red', acc: 'garuda_crown', aura: 'garuda_aura' },
      itemIds: ['garuda_m', 'garuda_hair', 'garuda_crown', 'garuda_aura']
    },
    {
      id: 'mutiara',
      name: 'Set Mutiara Senja (Hijab) 🌙',
      emoji: '🌙',
      gender: 'female',
      price: 3500,
      badge: '✨ 1 SET HIJAB EKSKLUSIF',
      desc: 'Wajah cantik lembut + Gamis Brokat Mutiara + Pashmina Flowy + Tiara Bulan + Aura Melati!',
      grad: 'linear-gradient(135deg, rgba(16,185,129,0.26), rgba(254,243,199,0.2), rgba(139,92,246,0.22))',
      preset: { gender: 'female', hair: 'mutiara_hijab', hairColor: 'black', outfit: 'mutiara_f', outfitColor: 'emerald', acc: 'mutiara_tiara', aura: 'mutiara_aura' },
      itemIds: ['mutiara_f', 'mutiara_hijab', 'mutiara_tiara', 'mutiara_aura']
    }
  ];

  function isSetOwned(setId, prof) {
    if (!prof || !setId) return false;
    if (Array.isArray(prof.ownedSets) && prof.ownedSets.includes(setId)) return true;
    const set = BUNDLE_SETS.find(s => s.id === setId);
    if (set && Array.isArray(prof.ownedOutfits) && prof.ownedOutfits.includes(set.preset.outfit)) return true;
    return false;
  }

  function isCesilSetOwned(prof) {
    return isSetOwned('cesil', prof);
  }

  function getItemSet(itemId) {
    return BUNDLE_SETS.find(s => s.itemIds.includes(itemId)) || null;
  }

  function isCosmeticUnlocked(item, prof) {
    if (!item) return true;
    if (item.reqSet) {
      return isSetOwned(item.reqSet, prof);
    }
    // Paid outfit (🪙 Koin SKD)
    if (item.price && item.price > 0) {
      if (!prof) return false;
      return Array.isArray(prof.ownedOutfits) && prof.ownedOutfits.includes(item.id);
    }
    if (!item.reqPts && !item.reqAch) return true;
    if (!prof) return false;
    const pts = getArcadeTotalPoints(prof);
    if (item.reqPts && pts >= item.reqPts) return true;
    if (item.reqAch) {
      const ids = Array.isArray(item.reqAch) ? item.reqAch : [item.reqAch];
      for (const aid of ids) {
        const ach = ACHIEVEMENTS.find(a => a.id === aid);
        if (ach && ach.check(prof)) return true;
      }
    }
    return false;
  }

  function getNextRewardTarget(prof) {
    const pts = getArcadeTotalPoints(prof);
    const gender = (prof && prof.avatar && prof.avatar.gender === 'female') ? 'female' : 'male';
    const milestones = [
      { pts: 150, label: '💚 Aura Fokus Hijau', type: 'Aura' },
      { pts: 180, label: '🌸 Tema Web Sakura Senja', type: 'Background' },
      { pts: 200, label: gender === 'female' ? '🌸 Kostum Kebaya Modern' : '🤵 Kostum Jas Eksekutif', type: 'Kostum' },
      { pts: 320, label: '🌊 Tema Web Samudra Cahaya', type: 'Background' },
      { pts: 350, label: '✨ Aura Emas Passing Grade', type: 'Aura' },
      { pts: 450, label: gender === 'female' ? '⚔️ Armor Valkyrie Garuda' : '🛡️ Zirah Ksatria Nusantara', type: 'Kostum' },
      { pts: 550, label: '⚡ Tema Cyber Matrix + Aura Petir', type: 'Tema & Aura' },
      { pts: 700, label: gender === 'female' ? '✨ Gaun Starlight Cyber' : '🤖 Jaket Cyber NIP 2026', type: 'Kostum' },
      { pts: 850, label: '👑 Tema Langit Emas Garuda', type: 'Background' },
      { pts: 900, label: '🌹 Aura Galaksi Rose Mythic', type: 'Aura' }
    ];
    for (const m of milestones) {
      if (pts < m.pts) {
        return { current: pts, target: m.pts, pct: Math.min(100, Math.round((pts / m.pts) * 100)), label: m.label, remain: m.pts - pts };
      }
    }
    return { current: pts, target: 900, pct: 100, label: '👑 SEMUA HADIAH POIN TERBUKA!', remain: 0 };
  }

  function randomAvatar(prof) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
    const gender = Math.random() < 0.5 ? 'male' : 'female';
    const hairPool = HAIR_STYLES.filter(h => h.gender === gender && isCosmeticUnlocked(h, prof));
    const validOutfits = OUTFITS.filter(o => o.gender === gender && isCosmeticUnlocked(o, prof));
    const validAuras = AURAS.filter(a => isCosmeticUnlocked(a, prof));
    const validAccs = ACCESSORIES.filter(a => isCosmeticUnlocked(a, prof));
    return {
      gender,
      body: pick(BODIES),
      skin: pick(SKINS),
      hair: pick(hairPool.length ? hairPool : HAIR_STYLES.filter(h => h.gender === gender && !h.reqSet)),
      hairColor: pick(HAIR_COLORS),
      outfit: pick(validOutfits.length ? validOutfits : OUTFITS.filter(o => o.gender === gender && !o.price && !o.reqPts && !o.reqAch)),
      outfitColor: pick(OUTFIT_COLORS),
      acc: pick(validAccs.length ? validAccs : [ACCESSORIES[0]]),
      aura: pick(validAuras.length ? validAuras : [AURAS[0]])
    };
  }

  const PICKAXES = [
    { id: 'wood', name: 'Beliung Kayu Pemula', emoji: '🪵', price: 0, color: '#a16207', headCol: '#78716c', accent: '#fde68a', luckBonus: 0, timeBonus: 0, coinMult: 1.0, maxStamina: 3, desc: 'Beliung dasar ringan untuk menambang di Gua Batu.' },
    { id: 'iron', name: 'Beliung Besi Baja', emoji: '⛏️', price: 140, color: '#64748b', headCol: '#cbd5e1', accent: '#e2e8f0', luckBonus: 2, timeBonus: 2, coinMult: 1.15, maxStamina: 3, desc: '+2d waktu jawab, +15% koin, pecah batu lebih cepat!' },
    { id: 'emerald', name: 'Beliung Zamrud', emoji: '💚', price: 290, color: '#059669', headCol: '#34d399', accent: '#a7f3d0', luckBonus: 4, timeBonus: 3, coinMult: 1.3, maxStamina: 4, desc: '4 Stamina, +3d jawab, +30% koin & magnet Gold!' },
    { id: 'gold', name: 'Beliung Emas Sultan', emoji: '✨', price: 520, color: '#d97706', headCol: '#facc15', accent: '#fef08a', luckBonus: 6, timeBonus: 4, coinMult: 1.5, maxStamina: 4, desc: '4 Stamina, +4d jawab, +50% koin & hoki Diamond!' },
    { id: 'cyber', name: 'Bor Laser Cyber 2026', emoji: '⚡', price: 850, color: '#0284c7', headCol: '#38bdf8', accent: '#bae6fd', luckBonus: 9, timeBonus: 5, coinMult: 1.75, maxStamina: 5, desc: '5 Stamina, +5d jawab, +75% koin & magnet Kristal!' },
    { id: 'garuda', name: 'Beliung Garuda Mythic', emoji: '🦅', price: 1400, color: '#dc2626', headCol: '#fde047', accent: '#fda4af', luckBonus: 13, timeBonus: 6, coinMult: 2.1, maxStamina: 5, desc: '5 Stamina, +6d jawab, ×2.1 Koin & magnet Rose Mythic!' }
  ];

  const CAVES = [
    { id: 'gua_batu', name: 'Gua Batu Pemula', emoji: '🪨', tier: 1, diffLabel: 'Lv.1 Dasar SKD', diffColor: '#4ade80', themeCls: 'cave-batu', unlockOres: 0, unlockCoins: 0, coinMult: 1.0, timeAdj: 4, desc: 'Gua sejuk penuh batu bara, tembaga & perak. Soal SKD dasar (+4d).' },
    { id: 'gua_kristal', name: 'Gua Kristal Biru', emoji: '💎', tier: 2, diffLabel: 'Lv.2 Menengah SKD', diffColor: '#38bdf8', themeCls: 'cave-kristal', unlockOres: 4, unlockCoins: 140, coinMult: 1.35, timeAdj: 1, desc: 'Gua berkilau penuh kuarsa, safir & berlian! Soal terapan (Koin ×1.35).' },
    { id: 'kawah_magma', name: 'Kawah Magma HOTS', emoji: '🌋', tier: 3, diffLabel: 'Lv.3 Sulit HOTS', diffColor: '#fb923c', themeCls: 'cave-magma', unlockOres: 8, unlockCoins: 320, coinMult: 1.8, timeAdj: -1, desc: 'Lapisan magma berpijar berharta rubi, zamrud & meteor Rose (Koin ×1.8)!' },
    { id: 'inti_garuda', name: 'Inti Nusantara Mythic', emoji: '👑', tier: 4, diffLabel: 'Lv.4 Ekstrem Mythic', diffColor: '#f472b6', themeCls: 'cave-garuda', unlockOres: 12, unlockCoins: 600, coinMult: 2.4, timeAdj: -2, desc: 'Kedalaman tertinggi berisi Fosil Garuda & Kristal NIP Rose (Koin ×2.4)!' }
  ];

  function getPickaxe(id) {
    return PICKAXES.find(p => p.id === id) || PICKAXES[0];
  }

  function getCave(id) {
    return CAVES.find(c => c.id === id) || CAVES[0];
  }

  function getRod(rodId) {
    return RODS.find(r => r.id === rodId) || RODS[0];
  }

  function findById(list, id) {
    return list.find(x => x.id === id) || list[0];
  }

  /**
   * Renders a Modern Bold-Ink Cel-Shaded Cartoon Character SVG (matching indie animated series style!).
   * Tall stylish proportions, crisp #141418 ink outlines, big expressive white cartoon eyes,
   * 4 expressions (normal/happy/serious/surprised), gender-distinct hair & outfits, smooth limb animations!
   */
  function renderAvatarSVG(rawAv, opts) {
    const av = normalizeAvatar(rawAv);
    const o = opts || {};
    const uid = 'av' + (++svgUidCounter);
    const skin = findById(SKINS, av.skin);
    const hairC = findById(HAIR_COLORS, av.hairColor);
    const bodyCfg = findById(BODIES, av.body);
    const outC = findById(OUTFIT_COLORS, av.outfitColor);
    const isF = av.gender === 'female';
    const portrait = !!o.portrait;
    const pose = o.pose || 'idle'; // 'idle' | 'happy' | 'battle' | 'attack' | 'hurt' | 'fishing'
    const facing = o.facing || 'front';
    const flipX = facing === 'left';
    const rod = o.rod || null;
    const pickaxe = o.pickaxe || null;
    const INK = '#141418';

    // ==================== 22 CEL-SHADED OUTFITS (11 MALE + 11 FEMALE!) ====================
    let topCol = outC.mid;
    let topShade = outC.lo;
    let sleeveCol = outC.mid;
    let innerSleeveCol = '#ffffff';
    let pantsCol = '#2a2a30';
    let pantsShade = '#1a1a20';
    let shoeCol = '#c82333';
    let shoeSole = '#ffffff';
    let hasCargoPockets = !isF;
    let showSkirt = false;
    let skirtCol = '#27272e';
    let skirtTrim = '';
    let capeBackSvg = '';
    let torsoDetail = '';
    const oid = av.outfit;

    if (oid === 'garuda_m') {
      // ==================== 1 SET MYTHIC COWOK: GARUDA EMAS NUSANTARA ====================
      topCol = '#b91c1c'; topShade = '#7f1d1d'; sleeveCol = '#18181b'; innerSleeveCol = '#facc15';
      pantsCol = '#18181b'; pantsShade = '#09090b'; shoeCol = '#b91c1c'; shoeSole = '#fde047'; hasCargoPockets = true;
      capeBackSvg = `<g class="char-wings-flap">
        <!-- Sepasang Sayap Api Garuda Merah-Emas Gagah -->
        <path d="M68 116 C36 86 8 92 6 118 C16 126 24 128 32 132 C14 136 14 156 36 156 C24 166 36 184 68 164 Z" fill="#f97316" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M112 116 C144 86 172 92 174 118 C164 126 156 128 148 132 C166 136 166 156 144 156 C156 166 144 184 112 164 Z" fill="#f97316" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M62 124 L20 116 M60 138 L24 142 M62 152 L34 164" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <path d="M118 124 L160 116 M120 138 L156 142 M118 152 L146 164" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
      </g>`;
      torsoDetail = `
        <path d="M66 104 L90 124 L114 104 L110 148 L90 158 L70 148 Z" fill="#dc2626" stroke="#fde047" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Emblem Sayap Garuda Emas di Dada -->
        <path d="M74 118 L90 128 L106 118 L100 134 L90 142 L80 134 Z" fill="#facc15" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="90" cy="128" r="4" fill="#ef4444" stroke="${INK}" stroke-width="1.5"/>
        <rect x="68" y="150" width="44" height="7" rx="2" fill="#18181b" stroke="#facc15" stroke-width="1.8"/>
      `;
    } else if (oid === 'street_m') {
      // EXACT homage to reference: Red/Accent short-sleeve raglan tee + white chest panel + white long-sleeve undersleeves + dark cargo pants + red-white sneakers!
      topCol = outC.mid; topShade = outC.lo; sleeveCol = outC.mid; innerSleeveCol = '#ffffff';
      pantsCol = '#2d2d34'; pantsShade = '#1e1e24'; shoeCol = outC.mid; hasCargoPockets = true;
      torsoDetail = `
        <path d="M74 106 L106 106 L108 156 Q90 162 72 156 Z" fill="#ffffff" stroke="${INK}" stroke-width="1.8"/>
        <path d="M76 144 Q90 152 104 144" fill="none" stroke="#e4e4e7" stroke-width="2.5"/>
      `;
    } else if (oid === 'cesil_f') {
      // ==================== 1 SET EKSKLUSIF CESIL — RAJUTAN BIDADARI ====================
      // Gaun rajut renda ivory-cream & pastel rose-gold + sayap rajutan bidadari + pita satin mutiara!
      topCol = '#fff7f2'; topShade = '#f3d8cf'; sleeveCol = '#fff1eb'; innerSleeveCol = '#fbcfe8';
      pantsCol = skin.mid; pantsShade = skin.lo; shoeCol = '#f9a8d4'; shoeSole = '#fffbeb';
      showSkirt = true; skirtCol = '#fff7f2'; skirtTrim = '#fde68a';
      capeBackSvg = `<g class="char-hair-sway">
        <!-- Sepasang Sayap Rajutan Bidadari Lembut dengan Jahitan Benang Emas -->
        <path d="M68 118 C40 94 14 96 12 122 C10 140 24 148 34 146 C20 154 22 170 40 168 C32 178 44 188 68 168 Z" fill="#fffbeb" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M112 118 C140 94 166 96 168 122 C170 140 156 148 146 146 C160 154 158 170 140 168 C148 178 136 188 112 168 Z" fill="#fffbeb" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Tekstur Pola Rajut Bulu di Sayap -->
        <path d="M62 124 Q38 112 22 124 M60 138 Q38 134 26 144 M62 152 Q44 154 38 164" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3.5 2.5" opacity="0.72"/>
        <path d="M118 124 Q142 112 158 124 M120 138 Q142 134 154 144 M118 152 Q136 154 142 164" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3.5 2.5" opacity="0.72"/>
        <path d="M62 130 C44 122 28 128 24 136 M118 130 C136 122 152 128 156 136" fill="none" stroke="#f472b6" stroke-width="1.5" opacity="0.65"/>
      </g>`;
      torsoDetail = `
        <!-- Kerah Renda Rajutan Bergelombang (Scalloped Crochet Collar) -->
        <path d="M72 105 Q78 114 84 108 Q90 116 96 108 Q102 114 108 105" fill="#fbcfe8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        <!-- Pola Anyaman Rajut Kabel (Cable Knit Diamond Pattern) di Dada -->
        <g stroke="#e8a4b8" stroke-width="1.5" fill="none" opacity="0.9">
          <path d="M78 116 L84 124 L78 132 L84 140 L78 148"/>
          <path d="M102 116 L96 124 L102 132 L96 140 L102 148"/>
          <path d="M84 124 L90 130 L96 124 L90 118 Z"/>
          <path d="M84 138 L90 144 L96 138 L90 132 Z"/>
        </g>
        <!-- Pita Satin Rose-Gold + Liontin Mutiara Bidadari -->
        <path d="M90 116 L79 111 L80 122 Z M90 116 L101 111 L100 122 Z" fill="#f472b6" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
        <circle cx="90" cy="116" r="3.6" fill="#fde047" stroke="${INK}" stroke-width="1.5"/>
        <!-- Ikat Pinggang Pita Rajut Emas -->
        <path d="M70 148 Q90 154 110 148 L110 154 Q90 160 70 154 Z" fill="#fbcfe8" stroke="${INK}" stroke-width="1.8"/>
        <circle cx="90" cy="153" r="3.2" fill="#fde047" stroke="${INK}" stroke-width="1.3"/>
      `;
    } else if (oid === 'mutiara_f') {
      // ==================== 1 SET HIJAB EKSKLUSIF: MUTIARA SENJA ====================
      topCol = '#d1fae5'; topShade = '#6ee7b7'; sleeveCol = '#ecfdf5'; innerSleeveCol = '#fef3c7';
      pantsCol = '#ecfdf5'; pantsShade = '#a7f3d0'; shoeCol = '#d97706'; shoeSole = '#fffbeb';
      showSkirt = true; skirtCol = '#ecfdf5'; skirtTrim = '#fde68a';
      capeBackSvg = `<path d="M62 108 L44 212 Q90 224 136 212 L118 108 Z" fill="rgba(167,243,208,0.48)" stroke="#6ee7b7" stroke-width="2.2" class="char-hair-sway"/>`;
      torsoDetail = `
        <!-- Outer Brokat Mutiara & Selendang Anggun -->
        <path d="M74 104 L88 152 M106 104 L92 152" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="3 2.5"/>
        <path d="M76 104 Q90 118 104 104" fill="#fef3c7" stroke="${INK}" stroke-width="1.8"/>
        <circle cx="90" cy="116" r="4" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <circle cx="82" cy="124" r="2.1" fill="#fffbeb" stroke="#d97706" stroke-width="1.1"/>
        <circle cx="98" cy="124" r="2.1" fill="#fffbeb" stroke="#d97706" stroke-width="1.1"/>
        <path d="M70 148 Q90 155 110 148 L110 154 Q90 160 70 154 Z" fill="#fde68a" stroke="${INK}" stroke-width="1.8"/>
      `;
    } else if (oid === 'street_f') {
      topCol = outC.mid; topShade = outC.lo; sleeveCol = outC.mid; innerSleeveCol = '#ffffff';
      pantsCol = skin.mid; pantsShade = skin.lo; shoeCol = outC.mid; showSkirt = true; skirtCol = '#27272e';
      torsoDetail = `
        <path d="M76 106 L104 106 L105 150 Q90 155 75 150 Z" fill="#ffffff" stroke="${INK}" stroke-width="1.6"/>
        <circle cx="90" cy="126" r="5" fill="${outC.hi}" stroke="${INK}" stroke-width="1.6"/>
      `;
    } else if (oid === 'cpns_m') {
      topCol = '#ffffff'; topShade = '#e2e8f0'; sleeveCol = '#ffffff'; innerSleeveCol = '#ffffff';
      pantsCol = '#23232a'; pantsShade = '#141418'; shoeCol = '#18181b'; shoeSole = '#52525b'; hasCargoPockets = false;
      torsoDetail = `
        <path d="M78 103 L90 116 L102 103" fill="#ffffff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="90,111 85,146 90,154 95,146" fill="#18181b" stroke="${INK}" stroke-width="2"/>
        <rect x="97" y="121" width="11" height="5" rx="1.5" fill="#facc15" stroke="${INK}" stroke-width="1.5"/>
        <rect x="69" y="153" width="42" height="6" fill="#18181b" stroke="${INK}" stroke-width="2"/>
        <rect x="85" y="152" width="10" height="8" rx="1.5" fill="#facc15" stroke="${INK}" stroke-width="1.8"/>
      `;
    } else if (oid === 'cpns_f') {
      topCol = '#ffffff'; topShade = '#e2e8f0'; sleeveCol = '#ffffff'; innerSleeveCol = '#ffffff';
      pantsCol = skin.mid; pantsShade = skin.lo; shoeCol = '#18181b'; shoeSole = '#facc15'; showSkirt = true; skirtCol = '#18181b';
      torsoDetail = `
        <path d="M78 103 L90 115 L102 103" fill="#ffffff" stroke="${INK}" stroke-width="2.2"/>
        <path d="M90 114 L79 109 L80 120 Z M90 114 L101 109 L100 120 Z" fill="#dc2626" stroke="${INK}" stroke-width="1.8"/>
        <rect x="96" y="122" width="10" height="5" rx="1.5" fill="#facc15" stroke="${INK}" stroke-width="1.5"/>
      `;
    } else if (oid === 'korpri_m' || oid === 'korpri_f') {
      topCol = '#1d4ed8'; topShade = '#1e3a8a'; sleeveCol = '#1d4ed8'; innerSleeveCol = '#1d4ed8';
      pantsCol = isF ? skin.mid : '#18181b'; pantsShade = isF ? skin.lo : '#09090b';
      shoeCol = '#18181b'; hasCargoPockets = false; showSkirt = isF; skirtCol = '#0f172a';
      torsoDetail = `
        <g fill="#93c5fd" opacity="0.75">
          <polygon points="78,118 82,122 78,126 74,122"/><polygon points="90,128 94,132 90,136 86,132"/>
          <polygon points="102,118 106,122 102,126 98,122"/><polygon points="80,140 84,144 80,148 76,144"/>
          <polygon points="100,140 104,144 100,148 96,144"/>
        </g>
        <path d="M80 103 L90 114 L100 103" fill="#172554" stroke="${INK}" stroke-width="2"/>
        <rect x="97" y="118" width="10" height="5" rx="1.5" fill="#fde047" stroke="${INK}" stroke-width="1.5"/>
      `;
    } else if (oid === 'hoodie_m') {
      topCol = outC.mid; topShade = outC.lo; sleeveCol = outC.mid; innerSleeveCol = outC.mid;
      pantsCol = '#27272e'; shoeCol = outC.mid; hasCargoPockets = true;
      torsoDetail = `
        <path d="M74 103 Q90 118 106 103" fill="none" stroke="${INK}" stroke-width="2.6"/>
        <line x1="84" y1="112" x2="84" y2="132" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="96" y1="112" x2="96" y2="132" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M73 136 L107 136 L104 152 L76 152 Z" fill="${outC.lo}" stroke="${INK}" stroke-width="2"/>
      `;
    } else if (oid === 'cardigan_f') {
      topCol = outC.hi; topShade = outC.mid; sleeveCol = outC.hi; innerSleeveCol = outC.hi;
      pantsCol = skin.mid; shoeCol = outC.mid; showSkirt = true; skirtCol = outC.lo;
      torsoDetail = `
        <polygon points="81,103 90,148 99,103" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
        <circle cx="79" cy="124" r="2.6" fill="#fde047" stroke="${INK}" stroke-width="1.3"/>
        <circle cx="79" cy="136" r="2.6" fill="#fde047" stroke="${INK}" stroke-width="1.3"/>
        <circle cx="101" cy="124" r="2.6" fill="#fde047" stroke="${INK}" stroke-width="1.3"/>
        <circle cx="101" cy="136" r="2.6" fill="#fde047" stroke="${INK}" stroke-width="1.3"/>
      `;
    } else if (oid === 'samurai_m') {
      topCol = '#b91c1c'; topShade = '#7f1d1d'; sleeveCol = '#b91c1c'; innerSleeveCol = '#18181b';
      pantsCol = '#18181b'; shoeCol = '#78350f'; shoeSole = '#fde047'; hasCargoPockets = false;
      capeBackSvg = `<path d="M62 108 L44 198 L136 198 L118 108 Z" fill="#18181b" stroke="${INK}" stroke-width="2.8" class="char-hair-sway"/>`;
      torsoDetail = `
        <path d="M74 103 L96 144 M106 103 L84 144" stroke="#fde047" stroke-width="3.6"/>
        <rect x="68" y="144" width="44" height="11" fill="#facc15" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="90" cy="149.5" r="4.5" fill="#dc2626" stroke="${INK}" stroke-width="1.8"/>
      `;
    } else if (oid === 'kimono_f') {
      topCol = '#ec4899'; topShade = '#be185d'; sleeveCol = '#ec4899'; innerSleeveCol = '#fbcfe8';
      pantsCol = '#ffe4e6'; shoeCol = '#881337'; shoeSole = '#fde047'; showSkirt = true; skirtCol = '#ec4899'; skirtTrim = '#fde047';
      torsoDetail = `
        <path d="M76 103 L92 132 L104 103" fill="#ffffff" stroke="${INK}" stroke-width="2.2"/>
        <rect x="70" y="136" width="40" height="14" fill="#fde047" stroke="${INK}" stroke-width="2.2"/>
        <path d="M90 143 L77 136 L79 150 Z M90 143 L103 136 L101 150 Z" fill="#be185d" stroke="${INK}" stroke-width="1.8"/>
      `;
    } else if (oid === 'pilot_m') {
      topCol = '#334155'; topShade = '#1e293b'; sleeveCol = '#334155'; innerSleeveCol = '#1e293b';
      pantsCol = '#1e293b'; shoeCol = '#0f172a'; shoeSole = '#38bdf8'; hasCargoPockets = true;
      torsoDetail = `
        <path d="M74 103 Q90 116 106 103 L102 114 Q90 120 78 114 Z" fill="#fef3c7" stroke="${INK}" stroke-width="2.2"/>
        <line x1="90" y1="116" x2="90" y2="156" stroke="#94a3b8" stroke-width="2.4"/>
        <polygon points="95,122 108,122 105,127 98,127" fill="#facc15" stroke="${INK}" stroke-width="1.4"/>
      `;
    } else if (oid === 'idol_f') {
      topCol = '#a855f7'; topShade = '#7e22ce'; sleeveCol = '#f472b6'; innerSleeveCol = '#ffffff';
      pantsCol = skin.mid; shoeCol = '#ec4899'; showSkirt = true; skirtCol = '#a855f7'; skirtTrim = '#fde047';
      torsoDetail = `
        <polygon points="79,103 90,120 101,103" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
        <polygon points="90,120 93,127 100,127 94,132 96,139 90,134 84,139 86,132 80,127 87,127" fill="#fde047" stroke="${INK}" stroke-width="1.6"/>
      `;
    } else if (oid === 'emperor_m') {
      topCol = '#d97706'; topShade = '#92400e'; sleeveCol = '#18181b'; innerSleeveCol = '#facc15';
      pantsCol = '#18181b'; shoeCol = '#78350f'; shoeSole = '#fde047'; hasCargoPockets = false;
      capeBackSvg = `<path d="M56 106 L34 214 Q90 226 146 214 L124 106 Z" fill="#991b1b" stroke="${INK}" stroke-width="3" class="char-hair-sway"/>`;
      torsoDetail = `
        <path d="M72 103 L90 128 L108 103 L106 156 L74 156 Z" fill="#18181b" stroke="#fde047" stroke-width="2.4"/>
        <polygon points="90,120 98,134 90,148 82,134" fill="#ef4444" stroke="#fde047" stroke-width="2"/>
      `;
    } else if (oid === 'empress_f') {
      topCol = '#ec4899'; topShade = '#9d174d'; sleeveCol = '#fde047'; innerSleeveCol = '#fbcfe8';
      pantsCol = skin.mid; shoeCol = '#facc15'; showSkirt = true; skirtCol = '#db2777'; skirtTrim = '#fde047';
      capeBackSvg = `<path d="M60 108 L40 214 Q90 226 140 214 L120 108 Z" fill="rgba(250,204,21,0.45)" stroke="#fde047" stroke-width="2.4" class="char-hair-sway"/>`;
      torsoDetail = `
        <path d="M76 104 Q90 116 104 104" fill="none" stroke="#fde047" stroke-width="2.8"/>
        <polygon points="90,118 96,129 90,140 84,129" fill="#38bdf8" stroke="${INK}" stroke-width="1.8"/>
      `;
    } else if (oid === 'jas_m') {
      topCol = '#27272e'; topShade = '#141418'; sleeveCol = '#27272e'; innerSleeveCol = '#27272e';
      pantsCol = '#18181b'; shoeCol = '#09090b'; shoeSole = '#facc15'; hasCargoPockets = false;
      torsoDetail = `
        <polygon points="79,103 90,140 101,103" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
        <polygon points="90,108 86.5,134 90,140 93.5,134" fill="${outC.mid}" stroke="${INK}" stroke-width="1.5"/>
        <circle cx="90" cy="147" r="2.8" fill="#facc15" stroke="${INK}" stroke-width="1.4"/>
      `;
    } else if (oid === 'kebaya_f') {
      topCol = outC.mid; topShade = outC.lo; sleeveCol = outC.mid; innerSleeveCol = outC.hi;
      pantsCol = skin.mid; shoeCol = '#78350f'; shoeSole = '#fde047'; showSkirt = true; skirtCol = '#78350f'; skirtTrim = '#fde68a';
      torsoDetail = `
        <path d="M76 103 L90 124 L104 103" fill="none" stroke="#fde047" stroke-width="2.6"/>
        <circle cx="90" cy="126" r="5" fill="#facc15" stroke="${INK}" stroke-width="1.8"/>
        <path d="M71 146 Q90 154 109 146" fill="none" stroke="#fde047" stroke-width="3.2"/>
      `;
    } else if (oid === 'angler_m' || oid === 'angler_f') {
      topCol = '#f59e0b'; topShade = '#b45309'; sleeveCol = '#f59e0b'; innerSleeveCol = '#fef3c7';
      pantsCol = isF ? skin.mid : '#334155'; shoeCol = '#78350f'; shoeSole = '#fde047';
      showSkirt = isF; skirtCol = '#0369a1'; hasCargoPockets = !isF;
      torsoDetail = `
        <rect x="70" y="106" width="16" height="44" rx="4" fill="#15803d" stroke="${INK}" stroke-width="2"/>
        <rect x="94" y="106" width="16" height="44" rx="4" fill="#15803d" stroke="${INK}" stroke-width="2"/>
        <rect x="73" y="128" width="10" height="10" rx="2" fill="#14532d" stroke="${INK}" stroke-width="1.5"/>
        <rect x="97" y="128" width="10" height="10" rx="2" fill="#14532d" stroke="${INK}" stroke-width="1.5"/>
      `;
    } else if (oid === 'knight_m' || oid === 'valkyrie_f') {
      topCol = '#cbd5e1'; topShade = '#64748b'; sleeveCol = '#94a3b8'; innerSleeveCol = '#475569';
      pantsCol = isF ? skin.mid : '#334155'; shoeCol = '#475569'; shoeSole = '#fde047';
      showSkirt = isF; skirtCol = outC.mid; skirtTrim = '#fde047'; hasCargoPockets = false;
      capeBackSvg = `<path d="M58 108 L42 206 Q90 216 138 206 L122 108 Z" fill="${outC.mid}" stroke="${INK}" stroke-width="2.8" class="char-hair-sway"/>`;
      torsoDetail = `
        <path d="M68 106 L90 122 L112 106 L107 150 L90 158 L73 150 Z" fill="#e2e8f0" stroke="${INK}" stroke-width="2.4"/>
        <polygon points="90,122 97,132 90,142 83,132" fill="${outC.mid}" stroke="#fde047" stroke-width="2"/>
      `;
    } else if (oid === 'cyber_m' || oid === 'starlight_f') {
      topCol = '#312e81'; topShade = '#1e1b4b'; sleeveCol = '#1e1b4b'; innerSleeveCol = '#38bdf8';
      pantsCol = isF ? skin.mid : '#0f172a'; shoeCol = '#0f172a'; shoeSole = '#22d3ee';
      showSkirt = isF; skirtCol = '#312e81'; skirtTrim = '#38bdf8'; hasCargoPockets = !isF;
      torsoDetail = `
        <path d="M72 105 L90 128 L108 105" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
        <circle cx="90" cy="130" r="6" fill="#22d3ee" stroke="${INK}" stroke-width="2"/>
        <line x1="72" y1="145" x2="108" y2="145" stroke="#f472b6" stroke-width="2.8"/>
      `;
    }

    // ==================== MULTI-LAYER ANIMATED AURAS (BACK + FRONT!) ====================
    let auraBackSvg = '';
    let auraFrontSvg = '';
    if (!portrait && av.aura && av.aura !== 'none') {
      if (av.aura === 'cesil_aura') {
        auraBackSvg = `<g class="aura-love-group">
          <ellipse cx="90" cy="126" rx="78" ry="102" fill="url(#${uid}_cesilHalo)" class="avatar-aura-pulse"/>
          <ellipse cx="90" cy="128" rx="70" ry="92" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="7 6" class="aura-spin-slow" opacity="0.88"/>
          <ellipse cx="90" cy="128" rx="60" ry="80" fill="none" stroke="#fbcfe8" stroke-width="1.8" stroke-dasharray="4 7" class="aura-spin-rev" opacity="0.75"/>
        </g>`;
        auraFrontSvg = `<g>
          <!-- Bulu Bidadari Putih-Emas Melayang & Bintang Cahaya -->
          <g class="aura-heart-float aura-hf-1"><path d="M22 152 C14 140 24 128 32 134 C28 144 26 149 22 152 Z" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/></g>
          <g class="aura-heart-float aura-hf-2"><path d="M158 142 C166 130 156 118 148 124 C152 134 154 139 158 142 Z" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/></g>
          <g class="aura-heart-float aura-hf-3"><path d="M34 80 C26 70 34 60 40 65 C38 72 36 77 34 80 Z" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.3"/></g>
          <g class="aura-heart-float aura-hf-4"><path d="M148 76 C156 66 148 56 142 61 C144 68 146 73 148 76 Z" fill="#fde68a" stroke="#f59e0b" stroke-width="1.3"/></g>
          <polygon points="24,98 27,104 33,106 27,108 24,114 21,108 15,106 21,104" fill="#fef08a" class="aura-twinkle-1"/>
          <polygon points="156,96 159,102 165,104 159,106 156,112 153,106 147,104 153,102" fill="#fff1f2" class="aura-twinkle-2"/>
        </g>`;
      } else if (av.aura === 'garuda_aura') {
        auraBackSvg = `<g class="aura-flame-dance">
          <ellipse cx="90" cy="128" rx="80" ry="102" fill="url(#${uid}_garudaHalo)"/>
          <ellipse cx="90" cy="130" rx="72" ry="92" fill="none" stroke="#facc15" stroke-width="2.6" stroke-dasharray="14 6" class="aura-spin-fast" opacity="0.88"/>
        </g>`;
        auraFrontSvg = `<g>
          <g class="aura-heart-float aura-hf-1"><path d="M20 154 C14 140 24 128 32 136 C28 145 25 150 20 154 Z" fill="#facc15" stroke="#dc2626" stroke-width="1.5"/></g>
          <g class="aura-heart-float aura-hf-2"><path d="M160 146 C166 132 156 120 148 128 C152 137 155 142 160 146 Z" fill="#f97316" stroke="#fde047" stroke-width="1.5"/></g>
          <polygon points="22,86 26,94 34,97 26,100 22,108 18,100 10,97 18,94" fill="#fde047" class="aura-twinkle-1"/>
          <polygon points="158,82 162,90 170,93 162,96 158,104 154,96 146,93 154,90" fill="#fb923c" class="aura-twinkle-2"/>
        </g>`;
      } else if (av.aura === 'mutiara_aura') {
        auraBackSvg = `<g class="avatar-aura-pulse">
          <ellipse cx="90" cy="128" rx="76" ry="98" fill="url(#${uid}_mutiaraHalo)"/>
          <ellipse cx="90" cy="130" rx="68" ry="88" fill="none" stroke="#6ee7b7" stroke-width="2.2" stroke-dasharray="8 6" class="aura-spin-slow" opacity="0.85"/>
        </g>`;
        auraFrontSvg = `<g>
          <circle cx="24" cy="144" r="5" fill="#fffbeb" stroke="#d97706" stroke-width="1.4" class="aura-heart-float aura-hf-1"/>
          <circle cx="156" cy="136" r="4.5" fill="#a7f3d0" stroke="#059669" stroke-width="1.4" class="aura-heart-float aura-hf-2"/>
          <circle cx="34" cy="76" r="3.6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2" class="aura-heart-float aura-hf-3"/>
          <polygon points="152,78 155,84 161,86 155,88 152,94 149,88 143,86 149,84" fill="#fef08a" class="aura-twinkle-1"/>
        </g>`;
      } else if (av.aura === 'love') {
        auraBackSvg = `<g class="aura-love-group">
          <ellipse cx="90" cy="128" rx="76" ry="98" fill="url(#${uid}_loveHalo)" class="avatar-aura-pulse"/>
          <ellipse cx="90" cy="130" rx="70" ry="90" fill="none" stroke="#f472b6" stroke-width="2.4" stroke-dasharray="10 7" class="aura-spin-slow" opacity="0.82"/>
        </g>`;
        auraFrontSvg = `<g class="aura-love-hearts">
          <g class="aura-heart-float aura-hf-1"><path d="M24 150 C24 143 14 141 14 149 C14 156 24 162 24 162 C24 162 34 156 34 149 C34 141 24 143 24 150 Z" fill="#fb7185" stroke="${INK}" stroke-width="1.8"/></g>
          <g class="aura-heart-float aura-hf-2"><path d="M156 140 C156 133 146 131 146 139 C146 146 156 152 156 152 C156 152 166 146 166 139 C166 131 156 133 156 140 Z" fill="#f43f5e" stroke="${INK}" stroke-width="1.8"/></g>
          <g class="aura-heart-float aura-hf-3"><path d="M36 74 C36 69 29 67 29 73 C29 78 36 83 36 83 C36 83 43 78 43 73 C43 67 36 69 36 74 Z" fill="#f472b6" stroke="${INK}" stroke-width="1.5"/></g>
          <g class="aura-heart-float aura-hf-4"><path d="M144 70 C144 65 137 63 137 69 C137 74 144 79 144 79 C144 79 151 74 151 69 C151 63 144 65 144 70 Z" fill="#fda4af" stroke="${INK}" stroke-width="1.5"/></g>
          <polygon points="24,104 27,110 33,112 27,114 24,120 21,114 15,112 21,110" fill="#ffe4e6" class="aura-twinkle-1"/>
          <polygon points="154,106 157,112 163,114 157,116 154,122 151,116 145,114 151,112" fill="#fef08a" class="aura-twinkle-2"/>
        </g>`;
      } else if (av.aura === 'emerald') {
        auraBackSvg = `<g class="avatar-aura-pulse"><ellipse cx="90" cy="128" rx="74" ry="96" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2.4" stroke-dasharray="10 6" class="aura-spin-slow"/></g>`;
        auraFrontSvg = `<g><circle cx="24" cy="146" r="5" fill="#86efac" stroke="${INK}" stroke-width="1.4" class="aura-heart-float aura-hf-1"/><circle cx="156" cy="126" r="4.5" fill="#4ade80" stroke="${INK}" stroke-width="1.4" class="aura-heart-float aura-hf-2"/></g>`;
      } else if (av.aura === 'gold') {
        auraBackSvg = `<g class="avatar-aura-pulse"><ellipse cx="90" cy="128" rx="76" ry="98" fill="rgba(250,204,21,0.2)" stroke="#facc15" stroke-width="2.8"/><circle cx="90" cy="118" r="66" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="14 8" class="aura-spin-slow"/></g>`;
        auraFrontSvg = `<g><polygon points="24,74 28,82 36,85 28,88 24,96 20,88 12,85 20,82" fill="#fef08a" class="aura-twinkle-1"/><polygon points="156,68 160,76 168,79 160,82 156,90 152,82 144,79 152,76" fill="#fde047" class="aura-twinkle-2"/></g>`;
      } else if (av.aura === 'lightning') {
        auraBackSvg = `<g class="avatar-aura-pulse"><ellipse cx="90" cy="128" rx="76" ry="98" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="14 6" class="aura-spin-fast"/></g>`;
        auraFrontSvg = `<g><polyline points="28,44 14,90 30,90 18,148" fill="none" stroke="#7dd3fc" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" class="aura-zap-a"/><polyline points="152,48 166,94 150,94 162,152" fill="none" stroke="#38bdf8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" class="aura-zap-b"/></g>`;
      } else if (av.aura === 'flame') {
        auraBackSvg = `<g class="aura-flame-dance"><path d="M18 206 Q8 124 44 64 Q66 20 90 10 Q114 20 136 64 Q172 124 162 206 Q128 236 90 236 Q52 236 18 206 Z" fill="rgba(251,146,60,0.24)" stroke="#fb923c" stroke-width="2.8"/></g>`;
        auraFrontSvg = `<g><circle cx="24" cy="156" r="5" fill="#fde047" class="aura-heart-float aura-hf-1"/><circle cx="156" cy="144" r="4.5" fill="#fb923c" class="aura-heart-float aura-hf-2"/></g>`;
      } else if (av.aura === 'rose_galaxy') {
        auraBackSvg = `<g class="avatar-aura-pulse"><ellipse cx="90" cy="128" rx="78" ry="102" fill="url(#${uid}_loveHalo)" stroke="#fb7185" stroke-width="2.6"/><ellipse cx="90" cy="134" rx="78" ry="26" fill="none" stroke="#f9a8d4" stroke-width="2.4" transform="rotate(-18 90 134)" class="aura-spin-slow"/><ellipse cx="90" cy="134" rx="78" ry="26" fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="8 6" transform="rotate(18 90 134)" class="aura-spin-rev"/></g>`;
        auraFrontSvg = `<g><polygon points="24,62 28,70 36,73 28,76 24,84 20,76 12,73 20,70" fill="#fda4af" class="aura-twinkle-1"/><polygon points="156,70 160,78 168,81 160,84 156,92 152,84 144,81 152,78" fill="#fde047" class="aura-twinkle-2"/></g>`;
      }
    }

    // ==================== BOLD-INK CARTOON HAIR (STRICTLY GENDER-SEPARATED! BACK BEHIND TORSO!) ====================
    const hcFill = hairC.mid;
    const hcHi = hairC.hi;
    let hairBack = '';
    let hairFront = '';

    if (av.hair === 'garuda_hair') {
      // RAMBUT GARUDA EMAS: Spiky hero bertingkat dengan kilatan highlight emas!
      hairFront = `<g>
        <path d="M54 64 L44 50 L52 38 L46 18 L88 10 L108 22 L126 12 L130 28 L148 18 L150 44 L128 52 L126 64 L116 52 L106 44 L96 54 L86 42 L72 52 L64 46 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M60 26 L90 18 L112 28 M126 22 L144 26" fill="none" stroke="#facc15" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M90 14 L96 26 L86 24 Z" fill="#f97316"/>
      </g>`;
    } else if (av.hair === 'spiky') {
      // ICONIC REFERENCE HAIR: Bold blocky angular top + distinct jutting side spike + sharp bangs!
      hairFront = `<g>
        <path d="M56 64 L48 54 L54 44 L48 22 L92 14 L112 28 L124 18 L128 32 L144 22 L148 44 L126 52 L124 64 L116 54 L106 46 L98 54 L88 44 L74 52 L66 48 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M62 28 L94 22 L110 32" fill="none" stroke="${hcHi}" stroke-width="3" stroke-linecap="round" opacity="0.45"/>
      </g>`;
    } else if (av.hair === 'short') {
      hairFront = `<path d="M56 64 L52 38 C56 18 124 18 128 38 L124 64 L116 50 L102 44 L90 50 L74 44 L64 52 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M68 28 Q90 22 112 28" fill="none" stroke="${hcHi}" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`;
    } else if (av.hair === 'parted') {
      hairFront = `<path d="M55 66 L50 36 C56 16 124 16 130 36 L125 66 L116 50 C104 42 96 46 90 56 C84 46 74 42 64 52 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    } else if (av.hair === 'fade') {
      hairFront = `<path d="M58 58 L56 34 C62 18 118 18 124 34 L122 58 L114 42 L66 42 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M64 26 L92 14 L118 26 L114 38 L66 38 Z" fill="${hcFill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`;
    } else if (av.hair === 'wolfcut') {
      hairBack = `<path d="M54 66 L44 108 L64 98 L116 98 L136 108 L126 66 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
      hairFront = `<path d="M54 66 L48 34 L72 16 L94 24 L116 16 L132 36 L126 66 L116 50 L102 58 L90 46 L78 58 L64 50 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    } else if (av.hair === 'curly_m') {
      hairBack = `<g fill="${hcFill}" stroke="${INK}" stroke-width="2.8"><circle cx="56" cy="50" r="14"/><circle cx="124" cy="50" r="14"/><circle cx="72" cy="26" r="16"/><circle cx="108" cy="26" r="16"/><circle cx="90" cy="22" r="17"/></g>`;
      hairFront = `<g fill="${hcFill}" stroke="${INK}" stroke-width="2.6"><circle cx="64" cy="40" r="11"/><circle cx="82" cy="36" r="12"/><circle cx="98" cy="36" r="12"/><circle cx="116" cy="40" r="11"/></g>`;
    } else if (av.hair === 'cesil_hair') {
      // RAMBUT BIDADARI CESIL: Panjang bergelombang anggun (di belakang tubuh!) + kepang pita rajut + poni tipis elegan bingkai wajah cantik!
      hairBack = `<g class="char-hair-sway">
        <path d="M48 52 C34 88 38 122 36 154 C35 174 52 184 64 176 L116 176 C128 184 145 174 144 154 C142 122 146 88 132 52 C124 18 56 18 48 52 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <!-- Kepang Samping Halus dengan Pita Rajut Pastel -->
        <path d="M50 96 Q44 114 49 130 Q45 144 50 156" fill="none" stroke="${hcHi}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <path d="M130 96 Q136 114 131 130 Q135 144 130 156" fill="none" stroke="${hcHi}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <circle cx="48" cy="158" r="5" fill="#f9a8d4" stroke="${INK}" stroke-width="1.8"/>
        <circle cx="132" cy="158" r="5" fill="#f9a8d4" stroke="${INK}" stroke-width="1.8"/>
      </g>`;
      hairFront = `<g>
        <!-- Poni Anggun Belah Lembut + Untai Bingkai Pipi Cantik -->
        <path d="M52 68 L50 38 C56 16 124 16 130 38 L128 68 L121 56 C115 44 102 42 93 52 L90 44 L87 52 C78 42 65 44 59 56 Z" fill="${hcFill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Untai Rambut Lembut di Sisi Pipi -->
        <path d="M55 62 Q52 80 58 92 Q62 80 61 65 Z" fill="${hcFill}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M125 62 Q128 80 122 92 Q118 80 119 65 Z" fill="${hcFill}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Kilau Rambut Mutiara & Hiasan Pita Rajut Bidadari -->
        <path d="M68 27 Q90 20 112 27" fill="none" stroke="${hcHi}" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
        <path d="M112 31 L126 22 L123 38 Z M112 31 L101 21 L100 35 Z" fill="#fffbeb" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="112" cy="31" r="3.8" fill="#f472b6" stroke="${INK}" stroke-width="1.6"/>
      </g>`;
    } else if (av.hair === 'long') {
      hairBack = `<g class="char-hair-sway"><path d="M52 54 C44 96 42 144 52 168 L128 168 C138 144 136 96 128 54 C122 20 58 20 52 54 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
      hairFront = `<path d="M54 66 L52 38 C56 18 124 18 128 38 L126 66 L118 50 L104 46 L94 56 L86 46 L72 54 L62 50 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M68 29 Q90 23 112 29" fill="none" stroke="${hcHi}" stroke-width="3" stroke-linecap="round" opacity="0.5"/>`;
    } else if (av.hair === 'ponytail') {
      hairBack = `<g class="char-hair-sway"><path d="M118 46 C150 40 158 92 140 128 C128 112 130 80 116 68 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="122" cy="52" r="7" fill="${outC.hi}" stroke="${INK}" stroke-width="2.4"/></g>`;
      hairFront = `<path d="M55 64 L52 38 C58 18 122 18 128 38 L125 64 L116 48 L100 46 L90 54 L76 46 L64 50 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    } else if (av.hair === 'bob') {
      hairBack = `<path d="M52 56 C46 86 50 110 64 114 L116 114 C130 110 134 86 128 56 C122 22 58 22 52 56 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
      hairFront = `<path d="M54 66 L52 38 C58 18 122 18 128 38 L126 66 L116 50 L96 46 L86 54 L70 48 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    } else if (av.hair === 'twintail') {
      hairBack = `<g class="char-hair-sway">
        <path d="M56 50 C26 48 22 98 40 132 C50 114 48 82 58 70 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M124 50 C154 48 158 98 140 132 C130 114 132 82 122 70 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="56" cy="54" r="6.5" fill="${outC.hi}" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="124" cy="54" r="6.5" fill="${outC.hi}" stroke="${INK}" stroke-width="2.2"/>
      </g>`;
      hairFront = `<path d="M55 64 L52 38 C58 18 122 18 128 38 L125 64 L116 50 L100 46 L90 54 L76 46 L64 50 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    } else if (av.hair === 'wavy') {
      hairBack = `<g class="char-hair-sway"><path d="M50 54 C38 78 52 102 42 128 C36 148 52 168 62 170 L118 170 C128 168 144 148 138 128 C128 102 142 78 130 54 C122 20 58 20 50 54 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
      hairFront = `<path d="M54 66 L52 38 C58 18 122 18 128 38 L126 66 L116 48 C104 42 96 48 90 56 C82 44 68 44 54 66 Z" fill="${hcFill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    } else if (av.hair === 'mutiara_hijab') {
      // PASHMINA MUTIARA SENJA: Flowy sage-pearl dengan bros emas mutiara anggun!
      hairBack = `<g class="char-hair-sway"><path d="M46 58 C40 104 48 148 90 154 C132 148 140 104 134 58 C128 18 52 18 46 58 Z" fill="#6ee7b7" stroke="${INK}" stroke-width="3"/></g>`;
      hairFront = `<g>
        <path d="M50 62 C50 22 70 16 90 16 C110 16 130 22 130 62 C130 88 112 104 90 106 C68 104 50 88 50 62 Z M62 64 C62 82 74 94 90 94 C106 94 118 82 118 64 C118 46 105 38 90 38 C75 38 62 46 62 64 Z" fill="#a7f3d0" stroke="${INK}" stroke-width="2.8" fill-rule="evenodd"/>
        <path d="M56 96 Q90 122 124 96 L118 134 Q90 148 62 134 Z" fill="#d1fae5" stroke="${INK}" stroke-width="2.6"/>
        <path d="M62 100 Q90 116 118 100" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="4 3"/>
        <circle cx="90" cy="108" r="4.5" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      </g>`;
    } else if (av.hair === 'hijab' || av.hair === 'pashmina') {
      const hCol = outC.mid;
      hairBack = `<path d="M48 60 C44 102 52 134 90 138 C128 134 136 102 132 60 C128 20 52 20 48 60 Z" fill="${hCol}" stroke="${INK}" stroke-width="3"/>`;
      hairFront = `<path d="M52 62 C52 24 70 18 90 18 C110 18 128 24 128 62 C128 86 112 102 90 104 C68 102 52 86 52 62 Z M62 64 C62 82 74 94 90 94 C106 94 118 82 118 64 C118 46 105 38 90 38 C75 38 62 46 62 64 Z" fill="${hCol}" stroke="${INK}" stroke-width="2.8" fill-rule="evenodd"/>
        <path d="M58 96 Q90 120 122 96 L118 ${av.hair === 'pashmina' ? '128' : '116'} Q90 ${av.hair === 'pashmina' ? '142' : '128'} 62 ${av.hair === 'pashmina' ? '128' : '116'} Z" fill="${hCol}" stroke="${INK}" stroke-width="2.8"/>`;
    }

    // Accessories (Bold-Ink Cartoon Style!)
    let accSvg = '';
    if (av.acc === 'cesil_halo') {
      // Halo Rajutan Bidadari Emas-Mutiara + Sayap Mini Mengambang!
      accSvg = `<g class="aura-twinkle-1" style="animation-duration:3.4s">
        <ellipse cx="90" cy="11" rx="28" ry="7.5" fill="none" stroke="${INK}" stroke-width="6.5"/>
        <ellipse cx="90" cy="11" rx="28" ry="7.5" fill="none" stroke="#fde047" stroke-width="3.8"/>
        <ellipse cx="90" cy="11" rx="28" ry="7.5" fill="none" stroke="#fffbeb" stroke-width="1.6" stroke-dasharray="4 4"/>
        <path d="M60 11 C50 4 46 11 54 16 Z M120 11 C130 4 134 11 126 16 Z" fill="#fffbeb" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="90" cy="4" r="3" fill="#f9a8d4" stroke="${INK}" stroke-width="1.3"/>
      </g>`;
    } else if (av.acc === 'garuda_crown') {
      // Mahkota Sayap Garuda Emas Berpermata Rubi!
      accSvg = `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
        <path d="M58 28 L44 10 L70 18 L90 2 L110 18 L136 10 L122 28 Z" fill="#facc15"/>
        <path d="M68 25 L90 10 L112 25" fill="none" stroke="#f97316" stroke-width="2.4"/>
        <polygon points="90,11 96,19 90,26 84,19" fill="#ef4444"/>
      </g>`;
    } else if (av.acc === 'mutiara_tiara') {
      // Tiara Bulan Sabit & Mutiara Anggun!
      accSvg = `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
        <path d="M62 27 Q90 12 118 27" fill="none" stroke="#fde047" stroke-width="3.6"/>
        <path d="M90 6 A8 8 0 1 0 96 18 A6 6 0 1 1 90 6 Z" fill="#fde047"/>
        <circle cx="74" cy="21" r="3" fill="#fffbeb"/><circle cx="106" cy="21" r="3" fill="#fffbeb"/>
        <circle cx="90" cy="18" r="3.6" fill="#fffbeb"/>
      </g>`;
    } else if (av.acc === 'glasses') {
      accSvg = `<g stroke="${INK}" stroke-width="2.8" fill="rgba(255,255,255,0.18)">
        <rect x="61" y="54" width="26" height="24" rx="8"/><rect x="93" y="54" width="26" height="24" rx="8"/>
        <line x1="87" y1="65" x2="93" y2="65"/>
      </g>`;
    } else if (av.acc === 'bucket') {
      accSvg = `<g stroke="${INK}" stroke-width="2.8" stroke-linejoin="round">
        <ellipse cx="90" cy="28" rx="46" ry="10" fill="#fde68a"/>
        <path d="M58 28 C60 8 120 8 122 28 Z" fill="#f59e0b"/>
        <path d="M60 24 Q90 29 120 24" fill="none" stroke="#1e3a8a" stroke-width="4.5"/>
      </g>`;
    } else if (av.acc === 'crown') {
      accSvg = `<g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">
        <polygon points="64,26 70,6 82,18 90,3 98,18 110,6 116,26" fill="#facc15"/>
        <circle cx="90" cy="18" r="3.4" fill="#ef4444"/><circle cx="76" cy="20" r="2.4" fill="#38bdf8"/><circle cx="104" cy="20" r="2.4" fill="#38bdf8"/>
      </g>`;
    } else if (av.acc === 'headset') {
      accSvg = `<g stroke="${INK}" stroke-width="2.6">
        <path d="M50 64 C50 14 130 14 130 64" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
        <rect x="43" y="54" width="12" height="24" rx="6" fill="#1e293b"/>
        <rect x="125" y="54" width="12" height="24" rx="6" fill="#1e293b"/>
      </g>`;
    } else if (av.acc === 'ribbon') {
      accSvg = isF
        ? `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
            <path d="M110 28 L130 17 L125 39 Z" fill="#f43f5e"/><path d="M110 28 L94 15 L92 36 Z" fill="#fb7185"/>
            <circle cx="110" cy="28" r="5.5" fill="#ffe4e6"/>
          </g>`
        : `<g stroke="${INK}" stroke-width="2.4">
            <path d="M55 40 Q90 31 125 40 L125 49 Q90 40 55 49 Z" fill="#dc2626"/>
            <circle cx="90" cy="40" r="4.5" fill="#fde047"/>
          </g>`;
    }

    // Held Weapon or Fishing Rod (Bold-Ink Style!)
    let propSvg = '';
    if (pose === 'battle' || pose === 'attack') {
      const swordRot = pose === 'attack' ? 'rotate(24 128 140)' : 'rotate(-16 128 140)';
      propSvg = `<g transform="${swordRot}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">
        <rect x="124" y="132" width="8" height="20" rx="3" fill="#78350f"/>
        <rect x="117" y="128" width="22" height="7" rx="3" fill="#facc15"/>
        <polygon points="122,128 134,128 136,64 128,46 120,64" fill="url(#${uid}_blade)"/>
        <line x1="128" y1="60" x2="128" y2="122" stroke="#ffffff" stroke-width="2.4"/>
      </g>`;
    } else if (pose === 'fishing' || pose === 'cast' || pose === 'reel') {
      const rColor = rod ? rod.color : '#d97706';
      const rAccent = rod ? rod.accent : '#fde68a';
      const rodBend = o.rodBend || (pose === 'reel' ? 2 : pose === 'cast' ? 1 : 0); // 0=santai, 1=sedang, 2=melengkung tajam, 3=mythic ekstrem
      const rodCls = pose === 'cast' ? 'char-rod-cast-swing' : pose === 'reel' ? 'char-rod-reel-pull' : '';
      const rodTipX = pose === 'cast' ? 170 : rodBend >= 3 ? 172 : rodBend === 2 ? 166 : 174;
      const rodTipY = pose === 'cast' ? 24 : rodBend >= 3 ? 74 : rodBend === 2 ? 52 : 42;
      const ctrlX = pose === 'cast' ? 142 : rodBend >= 3 ? 154 : rodBend === 2 ? 152 : 148;
      const ctrlY = pose === 'cast' ? 78 : rodBend >= 3 ? 28 : rodBend === 2 ? 44 : 92;
      const rodCurve = `M 122 146 Q ${ctrlX} ${ctrlY} ${rodTipX} ${rodTipY}`;
      propSvg = `<g class="${rodCls}">
        <path d="${rodCurve}" fill="none" stroke="${INK}" stroke-width="8.5" stroke-linecap="round"/>
        <path d="${rodCurve}" fill="none" stroke="${rColor}" stroke-width="5" stroke-linecap="round"/>
        <path d="${rodCurve}" fill="none" stroke="${rAccent}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="134" cy="126" r="6.5" fill="#1e293b" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="${rodTipX}" cy="${rodTipY}" r="5" fill="${rAccent}" stroke="${INK}" stroke-width="2"/>
      </g>`;
    } else if (pose === 'mine' || pose === 'mine_swing') {
      const pk = pickaxe || PICKAXES[0];
      const pkCls = pose === 'mine_swing' ? 'char-pickaxe-swing' : '';
      propSvg = `<g class="${pkCls}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">
        <!-- Gagang Beliung -->
        <line x1="126" y1="154" x2="152" y2="82" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
        <line x1="126" y1="154" x2="152" y2="82" stroke="${pk.color}" stroke-width="5.2" stroke-linecap="round"/>
        <!-- Kepala Beliung 3D Melengkung Tajam -->
        <path d="M120 74 Q152 68 176 96 L166 102 Q150 84 124 85 Z" fill="${pk.headCol}"/>
        <path d="M150 76 L172 95" stroke="${pk.accent}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="149" cy="83" r="5" fill="${pk.accent}"/>
      </g>`;
    }

    // ==================== 4 EXACT EXPRESSIONS (+ WAJAH CANTIK CESIL/MUTIARA & GAGAH GARUDA!) ====================
    const isCesilBeauty = isF && (oid === 'cesil_f' || oid === 'mutiara_f' || av.hair === 'cesil_hair' || av.hair === 'mutiara_hijab' || av.acc === 'cesil_halo' || av.acc === 'mutiara_tiara');
    const isGarudaHero = !isF && (oid === 'garuda_m' || av.hair === 'garuda_hair' || av.acc === 'garuda_crown');
    // Normal (idle/fishing), Happy (attack/happy), Serious (battle), Surprised (hurt)
    let browsSvg = '';
    let mouthSvg = '';
    if (pose === 'battle') {
      // SERIOUS (angled brows cutting over top of huge white eyes!)
      browsSvg = `<path d="M62 50 L87 58 M118 50 L93 58" stroke="${INK}" stroke-width="${isCesilBeauty ? 3 : 3.6}" stroke-linecap="round"/>
        <path d="M62 49 L87 57 L87 49 Z" fill="${skin.mid}"/><path d="M118 49 L93 57 L93 49 Z" fill="${skin.mid}"/>
        <path d="M62 50 L87 58 M118 50 L93 58" stroke="${INK}" stroke-width="${isCesilBeauty ? 3 : 3.6}" stroke-linecap="round"/>`;
      mouthSvg = `<path d="M84 82 Q90 79 96 82" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (pose === 'attack' || pose === 'happy') {
      // HAPPY (wide open joyful D-smile with tongue!)
      browsSvg = `<path d="M66 46 Q76 42 84 46 M96 46 Q104 42 114 46" fill="none" stroke="${INK}" stroke-width="${isCesilBeauty ? 2.1 : 2.6}" stroke-linecap="round"/>`;
      mouthSvg = isCesilBeauty
        ? `<path d="M81 79 Q90 91 99 79 Z" fill="#e11d48" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
           <path d="M84 84 Q90 88 96 84" fill="#fda4af"/>`
        : `<path d="M80 79 Q90 92 100 79 Z" fill="#9f1239" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
           <path d="M84 85 Q90 89 96 85" fill="#fb7185"/>`;
    } else if (pose === 'hurt') {
      // SURPRISED (cute O mouth!)
      browsSvg = `<path d="M65 44 Q76 39 84 44 M96 44 Q104 39 115 44" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
      mouthSvg = `<ellipse cx="90" cy="83" rx="4.2" ry="5.4" fill="#be123c" stroke="${INK}" stroke-width="2.2"/>`;
    } else {
      // NORMAL (friendly crisp cartoon smile / sweet rose smile for Cesil!)
      browsSvg = isCesilBeauty
        ? `<path d="M66 46 Q76 41.5 84 45.5 M96 45.5 Q104 41.5 114 46" fill="none" stroke="${hairC.lo}" stroke-width="2.1" stroke-linecap="round"/>`
        : isF
          ? `<path d="M66 47 Q76 43 84 47 M96 47 Q104 43 114 47" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`
          : `<path d="M66 48 Q76 45 84 48 M96 48 Q104 45 114 48" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`;
      mouthSvg = isCesilBeauty
        ? `<path d="M83.5 80.5 Q90 86.5 96.5 80.5 Q90 83.2 83.5 80.5 Z" fill="#fb7185" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
           <circle cx="90" cy="82.6" r="1.1" fill="#ffe4e6"/>`
        : `<path d="M83 80 Q90 85.5 97 80" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    }

    const lashesSvg = isCesilBeauty
      ? `<g stroke="${INK}" stroke-linecap="round" fill="none">
          <!-- Bulu mata lentik panjang & eyeliner bidadari cantik! -->
          <path d="M64 58 C68 47 85 47 89 56" stroke-width="3.2"/>
          <path d="M65 55 L57 48 M64 59 L56 56 M66 63 L60 63" stroke-width="2.2"/>
          <path d="M116 58 C112 47 95 47 91 56" stroke-width="3.2"/>
          <path d="M115 55 L123 48 M116 59 L124 56 M114 63 L120 63" stroke-width="2.2"/>
        </g>`
      : isF
        ? `<path d="M64 56 L58 51 M66 60 L60 58 M116 56 L122 51 M114 60 L120 58" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
        : '';

    const isActionRight = pose === 'battle' || pose === 'attack' || pose === 'fishing' || pose === 'cast' || pose === 'reel' || pose === 'mine' || pose === 'mine_swing';
    const vb = portrait ? '36 6 108 108' : '0 0 180 250';
    const sizeAttr = o.size ? `width="${o.size}" height="${portrait ? o.size : Math.round(o.size * 1.38)}"` : '';
    const animCls = pose === 'attack' ? 'char-attack-lunge'
      : pose === 'hurt' ? 'boss-hurt-shake'
      : pose === 'happy' ? 'char-happy-bounce'
      : pose === 'cast' ? 'char-cast-body'
      : pose === 'reel' ? 'char-reel-body'
      : pose === 'mine_swing' ? 'char-mine-body'
      : 'char-root-breathe';

    return `<svg viewBox="${vb}" ${sizeAttr} class="avatar-3d-svg ${animCls}" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}_blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#6366f1"/>
        </linearGradient>
        <radialGradient id="${uid}_loveHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb7185" stop-opacity="0.46"/><stop offset="62%" stop-color="#f472b6" stop-opacity="0.16"/><stop offset="100%" stop-color="#f43f5e" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${uid}_cesilHalo" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#fef3c7" stop-opacity="0.58"/><stop offset="56%" stop-color="#fbcfe8" stop-opacity="0.24"/><stop offset="100%" stop-color="#fde68a" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${uid}_garudaHalo" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#fb923c" stop-opacity="0.52"/><stop offset="56%" stop-color="#dc2626" stop-opacity="0.24"/><stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${uid}_mutiaraHalo" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#a7f3d0" stop-opacity="0.52"/><stop offset="56%" stop-color="#fef3c7" stop-opacity="0.24"/><stop offset="100%" stop-color="#6ee7b7" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <g ${flipX ? 'transform="translate(180,0) scale(-1,1)"' : ''}>
        ${auraBackSvg}
        ${!portrait ? `<ellipse cx="90" cy="238" rx="38" ry="8" fill="rgba(0,0,0,0.4)" class="ground-shadow-pulse"/>` : ''}

        <!-- Back Hair Layer cleanly BEHIND Torso & Shoulders! -->
        ${hairBack ? `<g class="char-head-anim" transform="translate(90,62) scale(${bodyCfg.headScale}) translate(-90,-62)">${hairBack}</g>` : ''}

        <!-- Tall Stylish Cartoon Body & Articulated Limbs -->
        <g transform="translate(90,170) scale(${bodyCfg.sx},${bodyCfg.sy}) translate(-90,-170)">
          ${!portrait ? capeBackSvg : ''}
          ${!portrait ? `
          <!-- Left Leg HIERARCHICAL RIG: Thigh (Hip) -> Shin & Sneaker (Knee) -->
          <g class="char-leg-l rig-thigh-l" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round">
            <path d="${isF ? 'M74 156 L87 156 L85.5 190 L73.5 190 Z' : 'M68 154 L88 154 L86.5 190 L66.5 190 Z'}" fill="${pantsCol}"/>
            ${!isF ? `<path d="M82 154 L88 154 L86.5 190 L81 190 Z" fill="${pantsShade}" stroke="none"/>` : ''}
            ${hasCargoPockets ? `<rect x="64" y="174" width="9" height="16" rx="2" fill="${pantsShade}"/>` : ''}
            <g class="rig-shin-l">
              <path d="${isF ? 'M73.5 188 L85.5 188 L84 222 L73 222 Z' : 'M66.5 188 L86.5 188 L85 224 L65 224 Z'}" fill="${pantsCol}"/>
              ${!isF ? `<path d="M81 188 L86.5 188 L85 224 L80 224 Z" fill="${pantsShade}" stroke="none"/>` : ''}
              ${isF ? `<path d="M73 196 L85 196 L84 222 L73 222 Z" fill="#ffffff"/>` : ''}
              <!-- Chunky Sneaker -->
              <path d="M54 231 C54 221 70 218 85 221 L86 234 L54 234 Z" fill="${shoeCol}"/>
              <path d="M53 230 L86 230 L86 236 Q70 238 53 235 Z" fill="${shoeSole}"/>
              <line x1="65" y1="223" x2="73" y2="225" stroke="#ffffff" stroke-width="2.2"/>
            </g>
          </g>
          <!-- Right Leg HIERARCHICAL RIG: Thigh (Hip) -> Shin & Sneaker (Knee) -->
          <g class="char-leg-r rig-thigh-r" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round">
            <path d="${isF ? 'M93 156 L106 156 L106.5 190 L94.5 190 Z' : 'M92 154 L112 154 L113.5 190 L93.5 190 Z'}" fill="${pantsCol}"/>
            ${!isF ? `<path d="M92 154 L98 154 L99 190 L93.5 190 Z" fill="${pantsShade}" stroke="none"/>` : ''}
            ${hasCargoPockets ? `<rect x="107" y="174" width="9" height="16" rx="2" fill="${pantsShade}"/>` : ''}
            <g class="rig-shin-r">
              <path d="${isF ? 'M94.5 188 L106.5 188 L107 222 L96 222 Z' : 'M93.5 188 L113.5 188 L115 224 L95 224 Z'}" fill="${pantsCol}"/>
              ${!isF ? `<path d="M93.5 188 L99 188 L100 224 L95 224 Z" fill="${pantsShade}" stroke="none"/>` : ''}
              ${isF ? `<path d="M95 196 L107 196 L107 222 L96 222 Z" fill="#ffffff"/>` : ''}
              <!-- Chunky Sneaker -->
              <path d="M94 221 C110 218 126 221 126 231 L126 234 L94 234 Z" fill="${shoeCol}"/>
              <path d="M94 230 L127 230 Q110 238 94 236 Z" fill="${shoeSole}"/>
              <line x1="107" y1="225" x2="115" y2="223" stroke="#ffffff" stroke-width="2.2"/>
            </g>
          </g>
          ${showSkirt ? (oid === 'cesil_f' ? `
            <!-- Rok Rajutan Renda 2 Tingkat Bidadari Cesil -->
            <path d="M69 152 L111 152 L126 192 Q115 198 106 193 Q98 200 90 194 Q82 200 74 193 Q65 198 54 192 Z" fill="#fff7f2" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M62 178 Q71 184 80 179 Q90 185 100 179 Q109 184 118 178" fill="none" stroke="#f9a8d4" stroke-width="2.4"/>
            <path d="M58 188 Q74 194 90 189 Q106 194 122 188" fill="none" stroke="#fde68a" stroke-width="2.6" stroke-dasharray="4 3"/>
            <path d="M76 156 L70 182 M90 156 L90 186 M104 156 L110 182" stroke="#f3d8cf" stroke-width="1.8"/>
          ` : oid === 'mutiara_f' ? `
            <!-- Gamis Panjang Brokat Mutiara Senja -->
            <path d="M69 152 L111 152 L125 220 Q90 230 55 220 Z" fill="#ecfdf5" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M58 210 Q90 220 122 210" fill="none" stroke="#fde68a" stroke-width="3.2"/>
            <path d="M62 198 Q90 207 118 198" fill="none" stroke="#6ee7b7" stroke-width="2.2" stroke-dasharray="5 4"/>
            <path d="M79 156 L72 216 M90 156 L90 220 M101 156 L108 216" stroke="#a7f3d0" stroke-width="1.8"/>
          ` : `
            <path d="M70 151 L110 151 L120 186 Q90 194 60 186 Z" fill="${skirtCol}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
            <path d="M78 153 L73 187 M90 153 L90 189 M102 153 L107 187" stroke="${INK}" stroke-width="1.8" opacity="0.6"/>
            ${skirtTrim ? `<path d="M62 182 Q90 190 118 182" fill="none" stroke="${skirtTrim}" stroke-width="3"/>` : ''}
          `) : ''}
          ` : ''}

          <!-- Left Arm HIERARCHICAL RIG: Upper Arm (Shoulder) -> Forearm & Hand (Elbow) -->
          <g class="char-arm-l rig-uarm-l" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round">
            <path d="M68 106 L52 134 L64 139 L74 118 Z" fill="${sleeveCol}"/>
            <g class="rig-farm-l">
              <path d="M55 135 L62 158 L71 155 L65 136 Z" fill="${innerSleeveCol}"/>
              <circle cx="67" cy="158" r="5.5" fill="${skin.mid}"/>
            </g>
          </g>

          <!-- Sculpted Bold-Ink Torso + Cel-Shade -->
          <path d="${isF ? 'M70 104 Q90 100 110 104 L112 130 Q107 142 110 155 Q90 160 70 155 Q73 142 68 130 Z' : 'M66 104 Q90 100 114 104 L113 158 Q90 164 67 158 Z'}" fill="${topCol}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="${isF ? 'M102 104 L110 104 L110 154 L103 155 Z' : 'M105 104 L114 104 L113 158 L104 159 Z'}" fill="${topShade}" opacity="0.42"/>
          ${torsoDetail}

          <!-- Right Arm HIERARCHICAL RIG: Upper Arm (Shoulder) -> Forearm, Hand & Sword/Rod (Elbow) -->
          <g class="${isActionRight ? 'char-arm-r-action rig-uarm-r-act' : 'char-arm-r rig-uarm-r'}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round">
            ${isActionRight
              ? `<path d="M112 106 L132 126 L122 136 L106 118 Z" fill="${sleeveCol}"/>
                 <g class="rig-farm-r-act">
                   <path d="M124 132 L134 146 L124 152 L116 138 Z" fill="${innerSleeveCol}"/>
                   <circle cx="128" cy="147" r="6" fill="${skin.mid}"/>
                   ${!portrait ? propSvg : ''}
                 </g>`
              : `<path d="M112 106 L128 134 L116 139 L106 118 Z" fill="${sleeveCol}"/>
                 <g class="rig-farm-r">
                   <path d="M125 135 L118 158 L109 155 L115 136 Z" fill="${innerSleeveCol}"/>
                   <circle cx="113" cy="158" r="5.5" fill="${skin.mid}"/>
                 </g>`}
          </g>
        </g>

        <!-- Slim Cartoon Neck + Hard Cel-Shadow under chin -->
        <path d="M83 86 L97 86 L98 106 Q90 111 82 106 Z" fill="${skin.mid}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M84 87 L96 87 L96 95 Q90 98 84 95 Z" fill="${skin.lo}" opacity="0.72"/>

        <!-- BOLD-INK CARTOON HEAD GROUP -->
        <g class="char-head-anim" transform="translate(90,62) scale(${bodyCfg.headScale}) translate(-90,-62)">
          <!-- Big Cute Cartoon Ears with inner line -->
          <circle cx="59" cy="68" r="9.5" fill="${skin.mid}" stroke="${INK}" stroke-width="2.8"/>
          <path d="M56 66 Q59 64 61 69" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="121" cy="68" r="9.5" fill="${skin.mid}" stroke="${INK}" stroke-width="2.8"/>
          <path d="M124 66 Q121 64 119 69" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
          ${isF && av.hair !== 'hijab' && av.hair !== 'pashmina' && av.hair !== 'mutiara_hijab' ? `<circle cx="59" cy="76" r="2.6" fill="#fde047" stroke="${INK}" stroke-width="1.4"/><circle cx="121" cy="76" r="2.6" fill="#fde047" stroke="${INK}" stroke-width="1.4"/>` : ''}

          <!-- Expressive V-Chin Head Shape -->
          <path d="M62 52 C62 34 118 34 118 52 L117 69 Q114 82 90 92 Q66 82 63 69 Z" fill="${skin.mid}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          ${isCesilBeauty ? `
            <!-- Rona Pipi Peach-Rose Bercahaya + Kilau Mutiara Cantik -->
            <ellipse cx="69" cy="76" rx="6.6" ry="3.5" fill="#fb7185" opacity="0.58"/>
            <ellipse cx="111" cy="76" rx="6.6" ry="3.5" fill="#fb7185" opacity="0.58"/>
            <circle cx="67" cy="74.8" r="1.2" fill="#ffffff" opacity="0.88"/>
            <circle cx="113" cy="74.8" r="1.2" fill="#ffffff" opacity="0.88"/>
            <path d="M89 72 Q90 73.8 91 72" fill="none" stroke="${skin.lo}" stroke-width="1.4" stroke-linecap="round"/>
          ` : isF ? `<ellipse cx="70" cy="76" rx="5.5" ry="3" fill="#fb7185" opacity="0.52"/><ellipse cx="110" cy="76" rx="5.5" ry="3" fill="#fb7185" opacity="0.52"/>` : ''}

          <!-- SIGNATURE BIG WHITE OVAL CARTOON EYES (Smooth Blink + Natural Pupil Glance!) -->
          <g class="char-eyes-anim">
            <ellipse cx="77" cy="63" rx="12.2" ry="15" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/>
            <g class="rig-pupils">
            ${isCesilBeauty ? `
              <ellipse cx="79" cy="64" rx="5.8" ry="8.4" fill="#312e81"/>
              <ellipse cx="79" cy="66.5" rx="4.4" ry="4.8" fill="#818cf8" opacity="0.72"/>
              <ellipse cx="79" cy="63.2" rx="2.7" ry="4" fill="${INK}"/>
              <circle cx="76.5" cy="59.4" r="2.4" fill="#ffffff"/>
              <circle cx="81.6" cy="67.5" r="1.3" fill="#fef08a"/>
            ` : isGarudaHero ? `
              <ellipse cx="79.5" cy="63.5" rx="4.4" ry="6.8" fill="#92400e"/>
              <ellipse cx="79.5" cy="63.5" rx="2.8" ry="4.6" fill="${INK}"/>
              <circle cx="77.8" cy="60" r="1.8" fill="#fde047"/>
            ` : `
              <ellipse cx="79.5" cy="63.5" rx="3.4" ry="5.6" fill="${INK}"/>
              <circle cx="78" cy="60.5" r="1.5" fill="#ffffff"/>
            `}
            </g>
            <ellipse cx="103" cy="63" rx="12.2" ry="15" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/>
            <g class="rig-pupils">
            ${isCesilBeauty ? `
              <ellipse cx="101" cy="64" rx="5.8" ry="8.4" fill="#312e81"/>
              <ellipse cx="101" cy="66.5" rx="4.4" ry="4.8" fill="#818cf8" opacity="0.72"/>
              <ellipse cx="101" cy="63.2" rx="2.7" ry="4" fill="${INK}"/>
              <circle cx="98.5" cy="59.4" r="2.4" fill="#ffffff"/>
              <circle cx="103.6" cy="67.5" r="1.3" fill="#fef08a"/>
            ` : isGarudaHero ? `
              <ellipse cx="100.5" cy="63.5" rx="4.4" ry="6.8" fill="#92400e"/>
              <ellipse cx="100.5" cy="63.5" rx="2.8" ry="4.6" fill="${INK}"/>
              <circle cx="98.8" cy="60" r="1.8" fill="#fde047"/>
            ` : `
              <ellipse cx="100.5" cy="63.5" rx="3.4" ry="5.6" fill="${INK}"/>
              <circle cx="99" cy="60.5" r="1.5" fill="#ffffff"/>
            `}
            </g>
            ${lashesSvg}
          </g>

          <!-- Expressions, Front Hair & Accessories -->
          ${browsSvg}
          ${mouthSvg}
          ${hairFront}
          ${accSvg}
        </g>

        ${auraFrontSvg}
      </g>
    </svg>`;
  }

  /**
   * Bold-Ink Cel-Shaded Cartoon Boss SVG matching the character art style!
   */
  function renderBoss3DSVG(bossId, state) {
    const uid = 'bs' + (++svgUidCounter);
    const INK = '#141418';
    const animCls = state === 'hurt' ? 'boss-hurt-shake' : state === 'attack' ? 'boss-attack-lunge' : 'char-root-breathe';

    if (bossId === 'twk') {
      return `<svg viewBox="0 0 170 190" class="boss-3d-svg ${animCls}" aria-hidden="true">
        <ellipse cx="85" cy="176" rx="48" ry="10" fill="rgba(0,0,0,0.44)" class="ground-shadow-pulse"/>
        <ellipse cx="85" cy="154" rx="56" ry="13" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="10 6" class="aura-spin-slow"/>
        <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
          <ellipse cx="28" cy="92" rx="19" ry="15" fill="#facc15" transform="rotate(-22 28 92)" class="char-arm-l"/>
          <ellipse cx="142" cy="92" rx="19" ry="15" fill="#facc15" transform="rotate(22 142 92)" class="char-arm-r"/>
          <path d="M85 26 L138 46 V98 C138 134 114 156 85 166 C56 156 32 134 32 98 V46 Z" fill="#8b5cf6"/>
          <path d="M85 26 L138 46 V98 C138 134 114 156 85 166 Z" fill="#6d28d9" stroke="none" opacity="0.45"/>
          <path d="M85 26 L138 46 V98 C138 134 114 156 85 166 C56 156 32 134 32 98 V46 Z" fill="none" stroke="#facc15" stroke-width="4.5"/>
          <polygon points="58,34 68,10 85,24 102,10 112,34" fill="#facc15"/>
          <!-- Expressive Cartoon Boss Eyes -->
          <ellipse cx="67" cy="86" rx="13" ry="15" fill="#ffffff"/><circle cx="69" cy="87" r="4.5" fill="${INK}"/>
          <ellipse cx="103" cy="86" rx="13" ry="15" fill="#ffffff"/><circle cx="101" cy="87" r="4.5" fill="${INK}"/>
          <path d="M50 70 L82 80 M120 70 L88 80" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M66 118 L76 112 L85 119 L94 112 L104 118" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
          <rect x="61" y="132" width="48" height="19" rx="9" fill="#facc15"/>
          <text x="85" y="145" text-anchor="middle" font-size="11" font-weight="900" fill="${INK}" stroke="none">UUD</text>
        </g>
      </svg>`;
    }

    if (bossId === 'tiu') {
      return `<svg viewBox="0 0 170 190" class="boss-3d-svg ${animCls}" aria-hidden="true">
        <ellipse cx="85" cy="176" rx="48" ry="10" fill="rgba(0,0,0,0.44)" class="ground-shadow-pulse"/>
        <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
          <rect x="10" y="54" width="20" height="20" rx="5" fill="#a78bfa" transform="rotate(-18 20 64)" class="char-arm-l"/>
          <rect x="140" y="54" width="20" height="20" rx="5" fill="#fb923c" transform="rotate(18 150 64)" class="char-arm-r"/>
          <line x1="85" y1="14" x2="85" y2="38" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="85" cy="13" r="9" fill="#facc15"/>
          <rect x="34" y="38" width="102" height="100" rx="28" fill="#2563eb"/>
          <rect x="85" y="38" width="51" height="100" rx="24" fill="#1d4ed8" stroke="none" opacity="0.48"/>
          <rect x="34" y="38" width="102" height="100" rx="28" fill="none" stroke="${INK}" stroke-width="3.2"/>
          <rect x="46" y="60" width="78" height="38" rx="16" fill="#0f172a"/>
          <ellipse cx="68" cy="79" rx="11" ry="13" fill="#ffffff"/><circle cx="70" cy="79" r="4" fill="#0284c7"/>
          <ellipse cx="102" cy="79" rx="11" ry="13" fill="#ffffff"/><circle cx="100" cy="79" r="4" fill="#db2777"/>
          <path d="M54 64 L82 72 M116 64 L88 72" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
          <rect x="60" y="108" width="50" height="14" rx="7" fill="#0f172a"/>
          <line x1="73" y1="108" x2="73" y2="122" stroke="#38bdf8" stroke-width="2.6"/>
          <line x1="85" y1="108" x2="85" y2="122" stroke="#38bdf8" stroke-width="2.6"/>
          <line x1="97" y1="108" x2="97" y2="122" stroke="#38bdf8" stroke-width="2.6"/>
          <polygon points="62,138 108,138 98,158 72,158" fill="#334155"/>
          <ellipse cx="85" cy="162" rx="16" ry="5" fill="#38bdf8" stroke="none"/>
        </g>
      </svg>`;
    }

    if (bossId === 'raid') {
      return `<svg viewBox="0 0 180 195" class="boss-3d-svg ${animCls}" aria-hidden="true">
        <ellipse cx="90" cy="180" rx="54" ry="11" fill="rgba(0,0,0,0.52)" class="ground-shadow-pulse"/>
        <circle cx="90" cy="96" r="76" fill="none" stroke="#fde047" stroke-width="2.6" stroke-dasharray="12 8" class="aura-spin-slow" opacity="0.8"/>
        <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
          <path d="M48 94 C12 46 4 64 20 98 C6 112 22 130 50 118 Z" fill="#f97316" class="char-arm-l"/>
          <path d="M132 94 C168 46 176 64 160 98 C174 112 158 130 130 118 Z" fill="#f97316" class="char-arm-r"/>
          <path d="M56 46 L34 10 L70 38 M124 46 L146 10 L110 38" fill="#facc15"/>
          <path d="M90 30 L142 56 L132 148 L90 170 L48 148 L38 56 Z" fill="#dc2626"/>
          <path d="M90 30 L142 56 L132 148 L90 170 Z" fill="#991b1b" stroke="none" opacity="0.45"/>
          <path d="M90 30 L142 56 L132 148 L90 170 L48 148 L38 56 Z" fill="none" stroke="${INK}" stroke-width="3.4"/>
          <polygon points="62,40 74,14 90,30 106,14 118,40" fill="#facc15"/>
          <ellipse cx="70" cy="86" rx="13" ry="15" fill="#fef08a"/><circle cx="72" cy="87" r="4.5" fill="${INK}"/>
          <ellipse cx="110" cy="86" rx="13" ry="15" fill="#fef08a"/><circle cx="108" cy="87" r="4.5" fill="${INK}"/>
          <path d="M52 70 L86 80 M128 70 L94 80" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
          <path d="M64 116 L76 110 L84 118 L92 110 L100 118 L116 114" fill="none" stroke="#fef08a" stroke-width="4.2" stroke-linecap="round"/>
          <rect x="60" y="132" width="60" height="22" rx="10" fill="#18181b" stroke="#facc15" stroke-width="2.4"/>
          <text x="90" y="147" text-anchor="middle" font-size="11" font-weight="900" fill="#fde047" stroke="none">CAT 2026</text>
        </g>
      </svg>`;
    }

    // TKP Boss
    return `<svg viewBox="0 0 170 190" class="boss-3d-svg ${animCls}" aria-hidden="true">
      <ellipse cx="85" cy="176" rx="48" ry="10" fill="rgba(0,0,0,0.44)" class="ground-shadow-pulse"/>
      <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
        <path d="M22 98 C8 68 26 50 50 68 Z" fill="#be185d" class="char-arm-l"/>
        <path d="M148 98 C162 68 144 50 120 68 Z" fill="#be185d" class="char-arm-r"/>
        <circle cx="85" cy="100" r="54" fill="#ec4899"/>
        <path d="M85 46 A54 54 0 0 1 85 154 Z" fill="#be185d" stroke="none" opacity="0.38"/>
        <circle cx="85" cy="100" r="54" fill="none" stroke="${INK}" stroke-width="3.2"/>
        <polygon points="52,52 64,18 78,38 85,14 92,38 106,18 118,52" fill="#facc15"/>
        <ellipse cx="68" cy="96" rx="13" ry="15" fill="#ffffff"/><circle cx="70" cy="97" r="4.5" fill="${INK}"/>
        <ellipse cx="102" cy="96" rx="13" ry="15" fill="#ffffff"/><circle cx="100" cy="97" r="4.5" fill="${INK}"/>
        <path d="M52 80 L80 88 M118 80 L90 88" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M68 124 Q85 136 102 124" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="134" cy="134" r="15" fill="#facc15"/>
        <text x="134" y="139" text-anchor="middle" font-size="13" font-weight="900" fill="${INK}" stroke="none">5?</text>
      </g>
    </svg>`;
  }

  // ==================== 4 PULAU MANCING RPG (PROGRESSIVE CPNS DIFFICULTY) ====================
  const ISLANDS = [
    {
      id: 'teluk',
      name: 'Teluk Pemula',
      emoji: '🏝️',
      tier: 1,
      diffLabel: 'Lv.1 Dasar SKD',
      diffColor: '#4ade80',
      themeCls: 'island-teluk',
      unlockFish: 0,
      unlockCoins: 0,
      coinMult: 1.0,
      timeAdj: 4,
      desc: 'Perairan tenang untuk pemanasan. Soal SKD CPNS dasar & timer santai (+4d).'
    },
    {
      id: 'laguna',
      name: 'Laguna Karang',
      emoji: '🌴',
      tier: 2,
      diffLabel: 'Lv.2 Menengah SKD',
      diffColor: '#38bdf8',
      themeCls: 'island-laguna',
      unlockFish: 4,
      unlockCoins: 120,
      coinMult: 1.35,
      timeAdj: 1,
      desc: 'Terumbu karang tropis dengan ikan langka. Soal aplikasi TWK/TIU/TKP (Koin ×1.35)!'
    },
    {
      id: 'vulkanik',
      name: 'Laut Vulkanik HOTS',
      emoji: '🌋',
      tier: 3,
      diffLabel: 'Lv.3 Sulit / HOTS',
      diffColor: '#fb923c',
      themeCls: 'island-vulkanik',
      unlockFish: 9,
      unlockCoins: 300,
      coinMult: 1.7,
      timeAdj: -2,
      desc: 'Perairan panas penuh predator! Soal HOTS analitis & matriks (Koin ×1.7)!'
    },
    {
      id: 'nusantara',
      name: 'Samudra Nusantara Mythic',
      emoji: '🌌',
      tier: 4,
      diffLabel: 'Lv.4 Ekstrem Mythic',
      diffColor: '#e879f9',
      themeCls: 'island-nusantara',
      unlockFish: 14,
      unlockCoins: 550,
      coinMult: 2.2,
      timeAdj: -4,
      desc: 'Lautan aurora tempat Naga NIP & Leviathan! Soal HOTS tersulit (Koin ×2.2)!'
    }
  ];

  function getIsland(id) {
    return ISLANDS.find(i => i.id === id) || ISLANDS[0];
  }

  // ==================== BOLD-INK CEL-SHADED MINION SVG ====================
  function renderMinion3DSVG(minionId, state) {
    const INK = '#141418';
    const animCls = state === 'hurt' ? 'boss-hurt-shake' : state === 'attack' ? 'boss-attack-lunge' : 'char-root-breathe';

    const themes = {
      twk_m1: { hi: '#c4b5fd', mid: '#7c3aed', lo: '#4c1d95', eye: '#fde047', tag: 'EYD', horn: '#facc15' },
      twk_m2: { hi: '#fdba74', mid: '#ea580c', lo: '#9a3412', eye: '#fef08a', tag: 'UUD', horn: '#facc15' },
      tiu_m1: { hi: '#7dd3fc', mid: '#0284c7', lo: '#0c4a6e', eye: '#38bdf8', tag: '1-3-6', horn: '#38bdf8' },
      tiu_m2: { hi: '#a5b4fc', mid: '#4f46e5', lo: '#312e81', eye: '#f472b6', tag: 'P→Q', horn: '#c4b5fd' },
      tkp_m1: { hi: '#f9a8d4', mid: '#db2777', lo: '#831843', eye: '#fda4af', tag: 'PT 3', horn: '#f43f5e' },
      tkp_m2: { hi: '#fda4af', mid: '#e11d48', lo: '#881337', eye: '#fde047', tag: 'SOP', horn: '#fb7185' },
      raid_m1: { hi: '#fde047', mid: '#d97706', lo: '#78350f', eye: '#ef4444', tag: 'PG!', horn: '#facc15' },
      raid_m2: { hi: '#fca5a5', mid: '#dc2626', lo: '#7f1d1d', eye: '#fde047', tag: 'TIME', horn: '#fb923c' }
    };
    const t = themes[minionId] || themes.twk_m1;

    return `<svg viewBox="0 0 150 175" class="boss-3d-svg ${animCls}" aria-hidden="true">
      <ellipse cx="75" cy="160" rx="38" ry="8" fill="rgba(0,0,0,0.42)" class="ground-shadow-pulse"/>
      <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
        <!-- Chunky Cartoon Horns -->
        <polygon points="44,50 28,18 60,38" fill="${t.horn}"/>
        <polygon points="106,50 122,18 90,38" fill="${t.horn}"/>
        <!-- Cel-Shaded Monster Body -->
        <rect x="33" y="38" width="84" height="98" rx="30" fill="${t.mid}"/>
        <path d="M75 38 H87 A30 30 0 0 1 117 68 V106 A30 30 0 0 1 87 136 H75 Z" fill="${t.lo}" stroke="none" opacity="0.45"/>
        <rect x="33" y="38" width="84" height="98" rx="30" fill="none" stroke="${INK}" stroke-width="3.2"/>
        <!-- Big Cartoon Expressive Eyes -->
        <ellipse cx="59" cy="82" rx="12" ry="14" fill="#ffffff"/><circle cx="61" cy="83" r="4" fill="${INK}"/>
        <ellipse cx="91" cy="82" rx="12" ry="14" fill="#ffffff"/><circle cx="89" cy="83" r="4" fill="${INK}"/>
        <path d="M44 68 L72 76 M106 68 L78 76" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <!-- Cheeky Jagged Grin -->
        <path d="M56 106 L66 101 L75 107 L84 101 L94 106" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Tag Shield -->
        <rect x="49" y="116" width="52" height="17" rx="8" fill="#18181b" stroke="${t.horn}" stroke-width="2"/>
        <text x="75" y="128" text-anchor="middle" font-size="9.5" font-weight="900" fill="${t.eye}" stroke="none">${t.tag}</text>
      </g>
    </svg>`;
  }

  // ==================== RPG LEVEL & XP SYSTEM ====================
  function getRpgProgress(prof) {
    const xp = Math.max(0, Number(prof && prof.xp) || 0);
    // Level curve: Lv1=0, Lv2=100, Lv3=250, Lv4=450, Lv5=700 ...
    let level = 1;
    let curFloor = 0;
    let step = 100;
    while (xp >= curFloor + step && level < 30) {
      curFloor += step;
      level++;
      step += 50;
    }
    const inLevel = xp - curFloor;
    const pct = Math.min(100, Math.round((inLevel / step) * 100));
    const title = level >= 12 ? 'Legenda NIP'
      : level >= 8 ? 'Master CAT'
      : level >= 5 ? 'Ksatria SKD'
      : level >= 3 ? 'Pemburu PG'
      : 'Calon Pejuang';
    const bonusHp = Math.min(50, (level - 1) * 5);
    const bonusAtk = Math.min(18, (level - 1) * 2);
    return { xp, level, title, inLevel, need: step, pct, bonusHp, bonusAtk };
  }

  // ==================== ENEMY-THEMED 3D ARENA BACKGROUNDS (9 MUSUH UNIK!) ====================
  function renderEnemySceneSVG(enemyId) {
    const scenes = {
      twk_m1: {
        bg: 'linear-gradient(155deg,#2e1065 0%,#4c1d95 55%,#7c2d12 100%)',
        art: `<g opacity="0.24" fill="#fde68a">
          <rect x="30" y="25" width="44" height="54" rx="5" transform="rotate(-12 52 52)"/>
          <rect x="520" y="22" width="48" height="58" rx="5" transform="rotate(14 544 51)"/>
          <text x="150" y="58" font-size="28" font-weight="900">EYD V</text>
          <text x="410" y="70" font-size="24" font-weight="900">KBBI</text>
          <text x="290" y="42" font-size="18" font-weight="800">Aa Bb Cc</text>
        </g>`
      },
      twk_m2: {
        bg: 'linear-gradient(155deg,#431407 0%,#9a3412 50%,#1e1b4b 100%)',
        art: `<g opacity="0.22" fill="#fed7aa">
          <rect x="42" y="18" width="24" height="170" rx="4"/><rect x="34" y="14" width="40" height="10" rx="3"/>
          <rect x="128" y="26" width="22" height="160" rx="4"/><rect x="120" y="22" width="38" height="9" rx="3"/>
          <rect x="450" y="26" width="22" height="160" rx="4"/><rect x="442" y="22" width="38" height="9" rx="3"/>
          <rect x="530" y="18" width="24" height="170" rx="4"/><rect x="522" y="14" width="40" height="10" rx="3"/>
          <text x="300" y="54" text-anchor="middle" font-size="22" font-weight="900">UUD 1945</text>
        </g>`
      },
      twk: {
        bg: 'linear-gradient(155deg,#1e1b4b 0%,#581c87 50%,#b45309 100%)',
        art: `<g opacity="0.28">
          <polygon points="300,12 365,65 340,145 260,145 235,65" fill="none" stroke="#fde047" stroke-width="3"/>
          <path d="M80 120 L180 40 L260 120 M340 120 L420 40 L520 120" fill="none" stroke="#facc15" stroke-width="2.5"/>
          <circle cx="300" cy="76" r="24" fill="#facc15" opacity="0.4"/>
        </g>`
      },
      tiu_m1: {
        bg: 'linear-gradient(155deg,#082f49 0%,#0369a1 52%,#0f172a 100%)',
        art: `<g opacity="0.26" fill="#7dd3fc" font-family="monospace" font-weight="900">
          <text x="38" y="42" font-size="22">2, 4, 8, 16...</text>
          <text x="415" y="46" font-size="20">01011010</text>
          <text x="235" y="34" font-size="18">3/8 = 37.5%</text>
          <text x="85" y="96" font-size="18">a² - b²</text>
          <text x="455" y="96" font-size="20">P &gt; Q</text>
        </g>`
      },
      tiu_m2: {
        bg: 'linear-gradient(155deg,#1e1b4b 0%,#4338ca 52%,#312e81 100%)',
        art: `<g opacity="0.25" fill="none" stroke="#c4b5fd" stroke-width="2.5">
          <circle cx="110" cy="68" r="38"/><circle cx="148" cy="68" r="38"/>
          <circle cx="465" cy="68" r="38"/><circle cx="503" cy="68" r="38"/>
          <polygon points="300,18 326,64 300,110 274,64" fill="#a78bfa" opacity="0.35"/>
        </g>`
      },
      tiu: {
        bg: 'linear-gradient(155deg,#020617 0%,#1d4ed8 52%,#4c1d95 100%)',
        art: `<g opacity="0.28" stroke="#38bdf8" stroke-width="2" fill="none">
          <rect x="44" y="24" width="76" height="76" rx="10"/><line x1="69" y1="24" x2="69" y2="100"/><line x1="95" y1="24" x2="95" y2="100"/>
          <line x1="44" y1="49" x2="120" y2="49"/><line x1="44" y1="75" x2="120" y2="75"/>
          <rect x="480" y="24" width="76" height="76" rx="10"/><line x1="505" y1="24" x2="505" y2="100"/><line x1="531" y1="24" x2="531" y2="100"/>
          <line x1="480" y1="49" x2="556" y2="49"/><line x1="480" y1="75" x2="556" y2="75"/>
          <circle cx="300" cy="68" r="46" stroke="#f472b6" stroke-dasharray="8 6"/>
        </g>`
      },
      tkp_m1: {
        bg: 'linear-gradient(155deg,#4a044e 0%,#831843 55%,#1f1224 100%)',
        art: `<g opacity="0.24" fill="#f9a8d4">
          <ellipse cx="120" cy="64" rx="56" ry="22"/><ellipse cx="470" cy="54" rx="64" ry="24"/>
          <text x="120" y="72" text-anchor="middle" font-size="22" font-weight="900">? ? ?</text>
          <text x="470" y="62" text-anchor="middle" font-size="22" font-weight="900">POIN 3</text>
        </g>`
      },
      tkp_m2: {
        bg: 'linear-gradient(155deg,#4c0519 0%,#9f1239 50%,#1e293b 100%)',
        art: `<g opacity="0.24" stroke="#fda4af" stroke-width="3" fill="none">
          <circle cx="95" cy="68" r="34" stroke-dasharray="10 6"/><circle cx="95" cy="68" r="14"/>
          <circle cx="505" cy="68" r="34" stroke-dasharray="10 6"/><circle cx="505" cy="68" r="14"/>
          <line x1="300" y1="26" x2="300" y2="68"/><line x1="300" y1="68" x2="328" y2="68"/>
          <circle cx="300" cy="68" r="38"/>
        </g>`
      },
      tkp: {
        bg: 'linear-gradient(155deg,#500724 0%,#be185d 48%,#7e22ce 100%)',
        art: `<g opacity="0.28" fill="#fde047">
          <polygon points="240,86 264,34 288,66 300,26 312,66 336,34 360,86" opacity="0.6"/>
          <circle cx="90" cy="48" r="5"/><circle cx="150" cy="78" r="3.5"/><circle cx="460" cy="44" r="5"/><circle cx="520" cy="84" r="4"/>
          <text x="300" y="114" text-anchor="middle" font-size="16" font-weight="900">BerAKHLAK • POIN 5</text>
        </g>`
      },
      raid_m1: {
        bg: 'linear-gradient(155deg,#451a03 0%,#92400e 50%,#18181b 100%)',
        art: `<g opacity="0.26" stroke="#fde047" stroke-width="2.5" fill="none">
          <path d="M60 170 L60 40 L120 20 L180 40 L180 170 M420 170 L420 40 L480 20 L540 40 L540 170"/>
          <text x="300" y="64" text-anchor="middle" fill="#fde047" font-size="22" font-weight="900">PASSING GRADE GATE</text>
        </g>`
      },
      raid_m2: {
        bg: 'linear-gradient(155deg,#450a0a 0%,#991b1b 50%,#1e1b4b 100%)',
        art: `<g opacity="0.28" stroke="#fca5a5" stroke-width="3" fill="none">
          <circle cx="300" cy="76" r="52" stroke-dasharray="12 6"/><line x1="300" y1="36" x2="300" y2="76"/><line x1="300" y1="76" x2="338" y2="88"/>
          <text x="96" y="54" fill="#fde047" font-size="20" font-weight="900">00:05</text>
          <text x="466" y="54" fill="#fde047" font-size="20" font-weight="900">HOTS!</text>
        </g>`
      },
      raid: {
        bg: 'linear-gradient(155deg,#1c0a0a 0%,#7f1d1d 45%,#b45309 100%)',
        art: `<g opacity="0.32">
          <circle cx="300" cy="82" r="68" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="14 8"/>
          <polygon points="300,12 330,74 398,74 344,114 364,178 300,138 236,178 256,114 202,74 270,74" fill="none" stroke="#facc15" stroke-width="2.2"/>
          <text x="300" y="92" text-anchor="middle" fill="#fef08a" font-size="18" font-weight="900">FINAL RAID 2026</text>
        </g>`
      }
    };
    const sc = scenes[enemyId] || scenes.twk;
    return {
      bg: sc.bg,
      svg: `<svg class="enemy-scene-svg" viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true">${sc.art}</svg>`
    };
  }

  // ==================== 13 ACHIEVEMENTS RPG CPNS (+ mocacimocil & HADIAH KOSMETIK!) ====================
  const ACHIEVEMENTS = [
    {
      id: 'mocacimocil', emoji: '💖', title: 'mocacimocil', desc: 'Naik ke Level 2 RPG SKD untuk membuka Effect Love spesial!',
      reward: '💖 Effect Love (Animasi Hati Melayang)',
      check: (p) => getRpgProgress(p).level >= 2,
      prog: (p) => `Lv.${Math.min(2, getRpgProgress(p).level)}/2`
    },
    {
      id: 'first_fish', emoji: '🎣', title: 'Pemancing Pemula', desc: 'Tangkap ikan pertamamu di Mancing SKD',
      reward: '🌸 Tema Sakura + 💚 Aura Fokus',
      check: (p) => Object.keys(p.fishDex || {}).length >= 1,
      prog: (p) => `${Math.min(1, Object.keys(p.fishDex || {}).length)}/1`
    },
    {
      id: 'island_2', emoji: '🏝️', title: 'Penjelajah Pulau', desc: 'Buka minimal 2 Pulau Mancing SKD',
      reward: '🤵 Jas Eksekutif / 🌸 Kebaya Modern',
      check: (p) => (p.unlockedIslands || ['teluk']).length >= 2,
      prog: (p) => `${(p.unlockedIslands || ['teluk']).length}/2`
    },
    {
      id: 'island_all', emoji: '🌌', title: 'Penguasa 4 Samudra', desc: 'Buka semua 4 Pulau Mancing SKD',
      reward: '👑 Gelar Eksklusif Samudra',
      check: (p) => (p.unlockedIslands || ['teluk']).length >= 4,
      prog: (p) => `${(p.unlockedIslands || ['teluk']).length}/4`
    },
    {
      id: 'fish_10', emoji: '🐟', title: 'Kolektor 10 Ikan', desc: 'Kumpulkan 10 spesies ikan CPNS berbeda',
      reward: '🌊 Bonus Koleksi Samudra',
      check: (p) => Object.keys(p.fishDex || {}).length >= 10,
      prog: (p) => `${Math.min(10, Object.keys(p.fishDex || {}).length)}/10`
    },
    {
      id: 'fish_mythic', emoji: '🌹', title: 'Pemburu Rose & Diamond', desc: 'Tangkap ikan tier Diamond atau Rose!',
      reward: '🌹 Aura Galaksi Rose Mythic',
      check: (p) => !!p.mythicCaught || ['naga', 'leviathan', 'megalodon', 'paus', 'hiu', 'lumba', 'kraken', 'penjaga_asn'].some(id => (p.fishDex || {})[id] > 0),
      prog: (p) => (!!p.mythicCaught || ['naga', 'leviathan', 'megalodon', 'paus', 'hiu', 'lumba', 'kraken', 'penjaga_asn'].some(id => (p.fishDex || {})[id] > 0)) ? '1/1' : '0/1'
    },
    {
      id: 'rod_3', emoji: '🏪', title: 'Sultan Joran 3D', desc: 'Miliki minimal 3 Joran Pancing berbeda',
      reward: '🌊 Tema Web Samudra Cahaya',
      check: (p) => (p.ownedRods || ['bamboo']).length >= 3,
      prog: (p) => `${Math.min(3, (p.ownedRods || ['bamboo']).length)}/3`
    },
    {
      id: 'minion_3', emoji: '⚔️', title: 'Pembasmi Anak Buah', desc: 'Kalahkan 3 anak buah Boss di Dungeon RPG',
      reward: '🔥 Aura Api Pejuang',
      check: (p) => (p.minionsDefeated || 0) >= 3,
      prog: (p) => `${Math.min(3, p.minionsDefeated || 0)}/3`
    },
    {
      id: 'boss_twk', emoji: '🏛️', title: 'Penakluk Boss TWK', desc: 'Taklukkan Benteng TWK & Sang Penjaga Konstitusi',
      reward: '🛡️ Zirah Ksatria / ⚔️ Armor Valkyrie',
      check: (p) => (p.bossBadges || []).includes('twk'),
      prog: (p) => (p.bossBadges || []).includes('twk') ? '1/1' : '0/1'
    },
    {
      id: 'boss_tiu', emoji: '🧠', title: 'Penakluk Boss TIU', desc: 'Taklukkan Menara TIU & Dr. Logika Matriks',
      reward: '⚡ Tema Cyber Matrix + ⚡ Aura Petir',
      check: (p) => (p.bossBadges || []).includes('tiu'),
      prog: (p) => (p.bossBadges || []).includes('tiu') ? '1/1' : '0/1'
    },
    {
      id: 'boss_tkp', emoji: '👑', title: 'Penakluk Boss TKP', desc: 'Taklukkan Istana TKP & Master Dilema ASN',
      reward: '👑 Trofi Mahkota BerAKHLAK',
      check: (p) => (p.bossBadges || []).includes('tkp'),
      prog: (p) => (p.bossBadges || []).includes('tkp') ? '1/1' : '0/1'
    },
    {
      id: 'pass_pg', emoji: '🏆', title: 'Lulus Passing Grade', desc: 'Lulus semua PG (TWK, TIU, TKP) pada Tryout CAT',
      reward: '✨ Aura Emas PG + 👑 Tema Langit Emas',
      check: (p) => (p.tryouts || []).some(t => t.passedAll),
      prog: (p) => (p.tryouts || []).some(t => t.passedAll) ? '1/1' : '0/1'
    },
    {
      id: 'rpg_lv5', emoji: '⭐', title: 'Ksatria SKD Lv.5', desc: 'Capai Level 5 RPG di CPNS Master 2026',
      reward: '🤖 Jaket Cyber / ✨ Gaun Starlight', coinBonus: 150,
      check: (p) => getRpgProgress(p).level >= 5,
      prog: (p) => `Lv.${Math.min(5, getRpgProgress(p).level)}/5`
    },
    {
      id: 'game_typo', emoji: '✍️', title: 'Detektif EYD V', desc: 'Cetak skor ≥ 120 di Detektif Typo EYD V',
      reward: '🤵 Jas / 🌸 Kebaya + 100 🪙', coinBonus: 100, gameId: 'typo',
      check: (p) => ((p.highScores || {}).typo || 0) >= 120,
      prog: (p) => `${Math.min(120, (p.highScores || {}).typo || 0)}/120`
    },
    {
      id: 'game_tkp5', emoji: '🎯', title: 'Pemburu Poin 5', desc: 'Cetak skor ≥ 120 di Radar Poin 5 (TKP)',
      reward: '✨ Aura Emas PG + 120 🪙', coinBonus: 120, gameId: 'tkp5',
      check: (p) => ((p.highScores || {}).tkp5 || 0) >= 120,
      prog: (p) => `${Math.min(120, (p.highScores || {}).tkp5 || 0)}/120`
    },
    {
      id: 'game_memory', emoji: '🃏', title: 'Memori Kilat UUD', desc: 'Cetak skor ≥ 100 di Cocokkan Kartu',
      reward: '🌸 Tema Sakura Senja + 100 🪙', coinBonus: 100, gameId: 'memory',
      check: (p) => ((p.highScores || {}).memory || 0) >= 100,
      prog: (p) => `${Math.min(100, (p.highScores || {}).memory || 0)}/100`
    },
    {
      id: 'game_logic', emoji: '🔗', title: 'Raja Silogisme', desc: 'Cetak skor ≥ 120 di Logika Kilat',
      reward: '🌊 Tema Samudra Cahaya + 120 🪙', coinBonus: 120, gameId: 'logic',
      check: (p) => ((p.highScores || {}).logic || 0) >= 120,
      prog: (p) => `${Math.min(120, (p.highScores || {}).logic || 0)}/120`
    },
    {
      id: 'game_math', emoji: '⚡', title: 'Kalkulator Manusia', desc: 'Cetak skor ≥ 120 di Hitung Kilat & Deret',
      reward: '⚡ Aura Petir Cyber + 100 🪙', coinBonus: 100, gameId: 'math',
      check: (p) => ((p.highScores || {}).math || 0) >= 120,
      prog: (p) => `${Math.min(120, (p.highScores || {}).math || 0)}/120`
    },
    {
      id: 'game_trap', emoji: '🔥', title: 'Kebal Jebakan SKD', desc: 'Cetak skor ≥ 120 di Benar atau Jebakan?',
      reward: '🔥 Aura Api Pejuang + 100 🪙', coinBonus: 100, gameId: 'trap',
      check: (p) => ((p.highScores || {}).trap || 0) >= 120,
      prog: (p) => `${Math.min(120, (p.highScores || {}).trap || 0)}/120`
    },
    {
      id: 'game_matrix', emoji: '🧩', title: 'Master Matriks 2026', desc: 'Cetak skor ≥ 120 di Tebak Matriks 2026',
      reward: '⚡ Tema Cyber Matrix + 120 🪙', coinBonus: 120, gameId: 'matrix',
      check: (p) => ((p.highScores || {}).matrix || 0) >= 120,
      prog: (p) => `${Math.min(120, (p.highScores || {}).matrix || 0)}/120`
    },
    {
      id: 'arcade_all9', emoji: '🎮', title: 'Raja 9 Arcade SKD', desc: 'Cetak skor di seluruh 9 Mini Games CPNS Master!',
      reward: '👑 Tema Langit Emas + 250 🪙', coinBonus: 250,
      check: (p) => {
        const h = p.highScores || {};
        return ['fishing', 'typo', 'tkp5', 'boss', 'memory', 'logic', 'math', 'trap', 'matrix'].every(k => (h[k] || 0) > 0);
      },
      prog: (p) => {
        const h = p.highScores || {};
        const done = ['fishing', 'typo', 'tkp5', 'boss', 'memory', 'logic', 'math', 'trap', 'matrix'].filter(k => (h[k] || 0) > 0).length;
        return `${done}/9`;
      }
    },
    {
      id: 'boss_raid', emoji: '👹', title: 'Penakluk Raja CAT 2026', desc: 'Tumbangkan Final Raid Boss Raja CAT SKD 2026!',
      reward: '🔥 Pet Phoenix Rose + 300 🪙', coinBonus: 300,
      check: (p) => (p.bossBadges || []).includes('raid'),
      prog: (p) => (p.bossBadges || []).includes('raid') ? '1/1' : '0/1'
    },
    {
      id: 'game_mining',
      gameId: 'mining',
      emoji: '⛏️',
      title: 'Penambang Permata SKD',
      desc: 'Kumpulkan 5 jenis permata/fosil berbeda di Tambang Permata RPG.',
      reward: '🪙 +120 Koin & Gelar Penambang!',
      coinBonus: 120,
      check: (p) => Object.keys(p.oreDex || {}).length >= 5,
      prog: (p) => `${Math.min(5, Object.keys(p.oreDex || {}).length)}/5`
    },
    {
      id: 'duel_win', emoji: '⚔️', title: 'Juara Duel 1v1', desc: 'Menangkan minimal 1 Duel 1v1 melawan teman!',
      reward: '🪙 Bonus +100 Koin SKD', coinBonus: 100,
      check: (p) => (p.duelWins || 0) >= 1,
      prog: (p) => `${Math.min(1, p.duelWins || 0)}/1`
    }
  ];

  function claimNewAchievementCoins(prof) {
    if (!prof) return [];
    if (!Array.isArray(prof.claimedAchs)) prof.claimedAchs = [];
    const newlyClaimed = [];
    for (const a of ACHIEVEMENTS) {
      if (a.check(prof) && !prof.claimedAchs.includes(a.id)) {
        prof.claimedAchs.push(a.id);
        const bonus = a.coinBonus || 60;
        prof.coins = (typeof prof.coins === 'number' ? prof.coins : 60) + bonus;
        newlyClaimed.push({ id: a.id, emoji: a.emoji, title: a.title, reward: a.reward, coinBonus: bonus });
      }
    }
    return newlyClaimed;
  }

  function evaluateAchievements(prof) {
    return ACHIEVEMENTS.map(a => ({
      ...a,
      unlocked: !!a.check(prof),
      progress: a.prog(prof)
    }));
  }

  // ==================== OFFLINE CANVAS SHARE ACHIEVEMENT PNG CARD (+ CUSTOM CHARACTER!) ====================
  function svgStrToImage(svgStr) {
    return new Promise((resolve) => {
      try {
        const clean = svgStr.includes('xmlns=') ? svgStr : svgStr.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
        const blob = new Blob([clean], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
        img.src = url;
      } catch (e) { resolve(null); }
    });
  }

  async function downloadAchievementCard(prof, highlightAch) {
    const rpg = getRpgProgress(prof);
    const list = evaluateAchievements(prof);
    const unlocked = list.filter(a => a.unlocked);
    const fishCnt = Object.keys(prof.fishDex || {}).length;
    const bossCnt = (prof.bossBadges || []).length;
    const islandsCnt = (prof.unlockedIslands || ['teluk']).length;
    const coins = typeof prof.coins === 'number' ? prof.coins : 60;

    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1120;
    const ctx = canvas.getContext('2d');

    // Background rich gradient
    const bg = ctx.createLinearGradient(0, 0, 900, 1120);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.5, '#16161d');
    bg.addColorStop(1, '#3b0764');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 900, 1120);

    // Glow orbs
    const g1 = ctx.createRadialGradient(180, 200, 10, 180, 200, 320);
    g1.addColorStop(0, 'rgba(167,139,250,0.34)');
    g1.addColorStop(1, 'rgba(167,139,250,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 900, 1120);

    const g2 = ctx.createRadialGradient(740, 860, 10, 740, 860, 340);
    g2.addColorStop(0, 'rgba(251,146,60,0.28)');
    g2.addColorStop(1, 'rgba(251,146,60,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, 900, 1120);

    // Helper rounded rect
    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    // Main Card Frame
    roundRect(46, 46, 808, 1028, 42);
    ctx.fillStyle = 'rgba(28,28,38,0.88)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(216,180,254,0.45)';
    ctx.stroke();

    // Header badge
    roundRect(230, 86, 440, 48, 24);
    ctx.fillStyle = '#fb923c';
    ctx.fill();
    ctx.fillStyle = '#161618';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏆 ACHIEVEMENT • CPNS MASTER 2026', 450, 118);

    // Draw player's custom Bold-Ink Character on left of header!
    const avSvg = renderAvatarSVG(prof.avatar, { size: 180, pose: 'happy' });
    const avImg = await svgStrToImage(avSvg);
    if (avImg) {
      ctx.drawImage(avImg, 78, 140, 145, 200);
    }

    // Highlight Banner or Player Name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.fillText(highlightAch ? `${highlightAch.emoji} ${highlightAch.title}` : (prof.name || 'Pejuang NIP'), avImg ? 515 : 450, 214);

    ctx.fillStyle = '#d8b4fe';
    ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      highlightAch
        ? `Diraih oleh ${prof.name} • Lv.${rpg.level} ${rpg.title}`
        : `Lv.${rpg.level} ${rpg.title} • ${rpg.xp} XP`,
      avImg ? 515 : 450, 260
    );

    if (highlightAch) {
      ctx.fillStyle = '#d4d4d8';
      ctx.font = '20px system-ui, -apple-system, sans-serif';
      ctx.fillText(highlightAch.desc.slice(0, 44), avImg ? 515 : 450, 304);
    }

    // 4 Stat Boxes
    const stats = [
      ['🏆 Pencapaian', `${unlocked.length}/${list.length}`],
      ['🐟 Spesies Ikan', `${fishCnt}/24`],
      ['⚔️ Boss Takluk', `${bossCnt}/3`],
      ['🏝️ Pulau & Koin', `${islandsCnt}/4 • ${coins}🪙`]
    ];
    stats.forEach((st, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 92 + col * 366;
      const by = 345 + row * 124;
      roundRect(bx, by, 350, 106, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#a1a1aa';
      ctx.font = 'bold 20px system-ui, sans-serif';
      ctx.fillText(st[0], bx + 24, by + 40);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText(st[1], bx + 24, by + 84);
    });

    // Unlocked Badges Showcase
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('Lencana Pencapaian Terbuka', 450, 646);

    const showBadges = unlocked.slice(0, 8);
    if (showBadges.length === 0) {
      ctx.fillStyle = '#a1a1aa';
      ctx.font = '22px system-ui, sans-serif';
      ctx.fillText('Baru memulai petualangan SKD CPNS 2026!', 450, 720);
    } else {
      showBadges.forEach((b, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const bx = 92 + col * 366;
        const by = 674 + row * 68;
        roundRect(bx, by, 350, 56, 18);
        ctx.fillStyle = 'rgba(250,204,21,0.14)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(250,204,21,0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 21px system-ui, sans-serif';
        ctx.fillText(`${b.emoji} ${b.title}`, bx + 18, by + 35);
      });
    }

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#a1a1aa';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText('Main & Latihan SKD CPNS 2026 Gratis (Offline & Online):', 450, 984);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('heruabilerdo21.github.io/cpns-master', 450, 1018);
    ctx.fillStyle = '#71717a';
    ctx.font = '18px system-ui, sans-serif';
    ctx.fillText('CPNS Master 2026 • by Heru Abilerdo (@heruabilerd)', 450, 1052);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `achievement-${(prof.name || 'cpns').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    a.click();
  }

  window.CPNS.Avatar = {
    SKINS,
    HAIR_STYLES,
    HAIR_COLORS,
    BODIES,
    OUTFITS,
    OUTFIT_COLORS,
    ACCESSORIES,
    AURAS,
    WEB_THEMES,
    RODS,
    ISLANDS,
    PICKAXES,
    CAVES,
    ACHIEVEMENTS,
    DEFAULT_AVATAR,
    CESIL_SET_PRICE,
    BUNDLE_SETS,
    isSetOwned,
    getItemSet,
    isCesilSetOwned,
    normalizeAvatar,
    randomAvatar,
    getArcadeTotalPoints,
    isCosmeticUnlocked,
    getNextRewardTarget,
    getRod,
    getIsland,
    getPickaxe,
    getCave,
    getRpgProgress,
    evaluateAchievements,
    claimNewAchievementCoins,
    downloadAchievementCard,
    renderAvatarSVG,
    renderBoss3DSVG,
    renderMinion3DSVG,
    renderEnemySceneSVG
  };
})();
