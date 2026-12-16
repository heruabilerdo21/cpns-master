window.CPNS = window.CPNS || {};

(function () {
  // ==================== HELPERS ====================
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ==================== GAME 2 DATA: BENAR ATAU JEBAKAN? ====================
  const TRAP_CARDS = [
    { cat: 'TWK', stmt: 'Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung (MA).', isTrue: true, note: 'Benar! Pasal 14 ayat (1) UUD 1945: GR-MA (Grasi & Rehabilitasi → MA).' },
    { cat: 'TWK', stmt: 'Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan Mahkamah Konstitusi (MK).', isTrue: false, note: 'Jebakan! Pasal 14 ayat (2) UUD 1945: Amnesti & Abolisi memperhatikan DPR (AA-DPR).' },
    { cat: 'TWK', stmt: 'Kata "apotik", "resiko", dan "aktifitas" merupakan kata baku sesuai EYD Edisi V.', isTrue: false, note: 'Jebakan! Bentuk bakunya adalah "apotek", "risiko", dan "aktivitas".' },
    { cat: 'TWK', stmt: 'Bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan berdasarkan Pasal 37 ayat (5) UUD 1945.', isTrue: true, note: 'Benar! Pasal 37 ayat (5) secara tegas melarang perubahan bentuk NKRI.' },
    { cat: 'TWK', stmt: 'Mahkamah Agung (MA) berwenang menguji Undang-Undang terhadap UUD 1945.', isTrue: false, note: 'Jebakan! Menguji UU terhadap UUD adalah wewenang MK (Pasal 24C). MA menguji peraturan di bawah UU.' },
    { cat: 'TWK', stmt: 'Urusan agama, yustisi, dan moneter nasional termasuk urusan pemerintahan absolut milik pemerintah pusat.', isTrue: true, note: 'Benar! 6 urusan absolut pusat: PO-PER-KE-YUS-MON-AG.' },
    { cat: 'TWK', stmt: 'Deklarasi Djuanda (13 Desember 1957) menegaskan laut di antara pulau-pulau Indonesia sebagai pemersatu wilayah NKRI.', isTrue: true, note: 'Benar! Deklarasi Djuanda melahirkan konsep Negara Kepulauan (Archipelagic State).' },
    { cat: 'TWK', stmt: 'Kalimat "Bagi seluruh peserta ujian harap membawa kartu peserta" sudah merupakan kalimat efektif.', isTrue: false, note: 'Jebakan! Kata depan "Bagi" di awal membuat kalimat kehilangan subjek.' },
    { cat: 'TWK', stmt: 'Core Values ASN BerAKHLAK mencakup Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.', isTrue: true, note: 'Benar! Tercantum juga dalam Pasal 4 UU No. 20 Tahun 2023 tentang ASN.' },
    { cat: 'TWK', stmt: 'Menerima parsel mewah dari rekanan setelah proyek selesai boleh saja asal tidak ada kesepakatan di awal.', isTrue: false, note: 'Jebakan! Itu tetap gratifikasi terkait jabatan yang wajib ditolak atau dilaporkan ke KPK maks 30 hari kerja.' },
    { cat: 'TWK', stmt: 'Dalam Sishankamrata (Pasal 30 ayat 2), rakyat adalah kekuatan utama dan TNI/Polri sebagai kekuatan pendukung.', isTrue: false, note: 'Jebakan terbalik! TNI & Polri adalah kekuatan utama, sedangkan rakyat adalah kekuatan pendukung.' },
    { cat: 'TWK', stmt: 'Penulisan judul "Peran ASN dalam Pelayanan Publik di Era Digital" sudah tepat sesuai EYD V.', isTrue: true, note: 'Benar! Kata tugas "dalam" dan "di" ditulis huruf kecil jika bukan di awal/akhir judul.' },
    { cat: 'TWK', stmt: 'Jika Presiden & Wapres berhalangan tetap bersamaan, pelaksana tugasnya adalah Menlu, Mendagri, dan Menhan.', isTrue: true, note: 'Benar! Pasal 8 ayat (3) UUD 1945 (Triumvirat).' },
    { cat: 'TWK', stmt: 'Etnosentrisme adalah sikap menghargai keberagaman suku dan budaya bangsa lain.', isTrue: false, note: 'Jebakan! Etnosentrisme justru sikap menganggap suku/budaya sendiri paling unggul dan merendahkan budaya lain.' },
    { cat: 'TIU', stmt: 'Pecahan istimewa 37,5% senilai dengan 3/8.', isTrue: true, note: 'Benar! 1/8 = 12,5%, jadi 3/8 = 3 × 12,5% = 37,5%.' },
    { cat: 'TIU', stmt: 'Ingkaran (negasi) dari "Semua ASN jujur dan disiplin" adalah "Semua ASN tidak jujur dan tidak disiplin".', isTrue: false, note: 'Jebakan! Hukum De Morgan: negasinya adalah "Ada/Beberapa ASN yang tidak jujur ATAU tidak disiplin".' },
    { cat: 'TIU', stmt: 'Pada SKD CPNS 2026 (Kepmen 674/2026), TIU Verbal mengganti Analogi dengan Penalaran Induktif.', isTrue: true, note: 'Benar! TIU Verbal 2026 terdiri dari Silogisme, Penalaran Induktif, dan Analitis.' },
    { cat: 'TIU', stmt: 'Pada SKD CPNS 2026, TIU Figural mengganti Ketidaksamaan dengan Penalaran Matriks.', isTrue: true, note: 'Benar! TIU Figural 2026 mencakup Serial, Analogi, dan Penalaran Matriks.' },
    { cat: 'TIU', stmt: 'Jika P → Q benar dan ~Q benar, maka kesimpulan yang sah adalah ~P (Modus Tollens).', isTrue: true, note: 'Benar! Contoh: Jika hujan maka jalan basah; jalan tidak basah, maka tidak hujan.' },
    { cat: 'TIU', stmt: 'Nilai 65² - 35² sama dengan 30² yaitu 900.', isTrue: false, note: 'Jebakan fatal! a² - b² = (a+b)(a-b) = (65+35)(65-35) = 100 × 30 = 3.000.' },
    { cat: 'TIU', stmt: 'Jika 10 pekerja selesai dalam 12 hari, maka 20 pekerja menyelesaikan pekerjaan sama dalam 24 hari.', isTrue: false, note: 'Jebakan! Ini perbandingan BERBALIK nilai: pekerja 2× lebih banyak, waktu jadi 1/2× = 6 hari.' },
    { cat: 'TIU', stmt: 'Dalam Penalaran Induktif, simpulan yang menggunakan kata "cenderung" lebih kuat daripada klaim mutlak "pasti semua".', isTrue: true, note: 'Benar! Generalisasi induktif yang sah selalu proporsional, bukan klaim mutlak tanpa bukti total.' },
    { cat: 'TKP', stmt: 'Memberi tombol "like" pada unggahan kampanye kerabat di medsos saat Pilkada tetap melanggar netralitas ASN.', isTrue: true, note: 'Benar! ASN wajib netral penuh, termasuk tidak like, share, atau komentar dukungan kampanye.' },
    { cat: 'TKP', stmt: 'Saat rekan senior kesulitan memakai aplikasi e-Office baru, pilihan Poin 5 adalah mengerjakan seluruh tugasnya selamanya.', isTrue: false, note: 'Jebakan! Poin 5 adalah memberdayakan: membuat panduan singkat & mendampinginya berlatih hingga mandiri.' },
    { cat: 'TKP', stmt: 'Ketika warga marah di loket karena antrean lama, langkah Poin 5 adalah tenang, berempati, minta maaf, dan beri info estimasi.', isTrue: true, note: 'Benar! Kombinasi kontrol emosi + empati + solusi transparan selalu bernilai 5.' },
    { cat: 'TKP', stmt: 'Jika menerima email mencurigakan meminta password akun kantor, cukup hapus saja tanpa melapor ke tim IT.', isTrue: false, note: 'Jebakan! Poin 5 adalah tidak klik tautan, verifikasi kanal resmi, DAN melaporkan dugaan phishing ke tim IT agar rekan lain aman.' },
    { cat: 'TKP', stmt: 'Ambang batas (Passing Grade) TKP Kebutuhan Umum SKD CPNS 2026 adalah 166 dari 45 soal.', isTrue: true, note: 'Benar! PG Umum 2026: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166 (total 110 soal, 100 menit).' },
    { cat: 'TKP', stmt: 'Saat tahu teman dekat antre di loket dan terburu-buru, mendahulukannya sebentar adalah wujud pelayanan ramah.', isTrue: false, note: 'Jebakan! Mendahulukan kenalan melanggar asas keadilan pelayanan publik; tolak dengan santun dan ikuti antrean.' }
  ];

  // ==================== GAME 1 GENERATOR: HITUNG KILAT & DERET DASH ====================
  function makeNumericOptions(correct, stepHints) {
    const set = new Set([correct]);
    const deltas = stepHints || [-10, -5, -2, -1, 1, 2, 5, 10, 4, -4, 8, -8];
    let guard = 0;
    while (set.size < 4 && guard < 40) {
      guard++;
      const d = deltas[randInt(0, deltas.length - 1)];
      const cand = correct + d;
      if (cand >= 0 && cand !== correct) set.add(cand);
    }
    while (set.size < 4) set.add(correct + set.size * 3);
    const opts = shuffle(Array.from(set));
    return { options: opts.map(String), answer: opts.indexOf(correct) };
  }

  function generateMathQuestion(level) {
    const mode = randInt(0, 4);

    if (mode === 0) {
      const specials = [
        { pct: '12,5%', num: 1, den: 8 },
        { pct: '25%', num: 1, den: 4 },
        { pct: '37,5%', num: 3, den: 8 },
        { pct: '62,5%', num: 5, den: 8 },
        { pct: '75%', num: 3, den: 4 },
        { pct: '87,5%', num: 7, den: 8 },
        { pct: '20%', num: 1, den: 5 },
        { pct: '40%', num: 2, den: 5 }
      ];
      const sp = specials[randInt(0, specials.length - 1)];
      const mult = randInt(2, 12 + Math.min(8, level));
      const base = sp.den * mult * (randInt(0, 1) ? 10 : 1);
      const ans = Math.round((base / sp.den) * sp.num);
      const pack = makeNumericOptions(ans, [-20, -10, -5, 5, 10, 20, -base / sp.den, base / sp.den].map(Math.round));
      return { tag: 'Pecahan Cepat', prompt: `${sp.pct} dari ${base} = ?`, ...pack };
    }

    if (mode === 1) {
      const diff = randInt(1, 5) * 5;
      const b = randInt(1, 7) * 5;
      const a = b + diff;
      const ans = (a + b) * (a - b);
      const pack = makeNumericOptions(ans, [-200, -100, -50, 50, 100, 200, 150, -150]);
      return { tag: 'Aljabar Cepat', prompt: `${a}² − ${b}² = ?`, ...pack };
    }

    if (mode === 2) {
      const sub = randInt(0, 3);
      let seq = [], ans = 0;
      if (sub === 0) {
        const start = randInt(2, 18);
        const step = randInt(3, 11);
        for (let i = 0; i < 5; i++) seq.push(start + i * step);
        ans = start + 5 * step;
      } else if (sub === 1) {
        const start = randInt(2, 12);
        const d = randInt(2, 4);
        let cur = start;
        seq.push(cur);
        for (let i = 1; i <= 4; i++) { cur += i * d; seq.push(cur); }
        ans = cur + 5 * d;
      } else if (sub === 2) {
        const start = randInt(1, 4);
        const k = randInt(1, 3);
        let cur = start;
        seq.push(cur);
        for (let i = 0; i < 4; i++) { cur = cur * 2 + k; seq.push(cur); }
        ans = cur * 2 + k;
      } else {
        const a = randInt(1, 5), b = randInt(2, 7);
        seq = [a, b, a + b, a + 2 * b, 2 * a + 3 * b];
        ans = seq[3] + seq[4];
      }
      const pack = makeNumericOptions(ans, [-8, -4, -2, -1, 1, 2, 4, 8]);
      return { tag: 'Deret Angka', prompt: `${seq.join(', ')}, ...`, ...pack };
    }

    if (mode === 3) {
      const k = randInt(6, 18);
      const sumTarget = [20, 30, 40, 50, 100][randInt(0, 4)];
      const a = randInt(4, sumTarget - 4);
      const b = sumTarget - a;
      const ans = k * sumTarget;
      const pack = makeNumericOptions(ans, [-k * 5, -k * 2, k * 2, k * 5, -50, 50, -100, 100]);
      return { tag: 'Hitung Cepat', prompt: `(${k} × ${a}) + (${k} × ${b}) = ?`, ...pack };
    }

    const a = randInt(2, 9) * 10;
    const pPct = [20, 25, 30, 40, 50][randInt(0, 4)];
    const pVal = (pPct / 100) * a;
    const qBase = randInt(3, 12) * 10;
    const qFrac = [[1, 2], [1, 3], [2, 5], [1, 4], [3, 5]][randInt(0, 4)];
    const qVal = (qFrac[0] / qFrac[1]) * qBase;
    const answer = pVal > qVal ? 0 : pVal < qVal ? 1 : 2;
    return {
      tag: 'Perbandingan P vs Q',
      prompt: `P = ${pPct}% × ${a}   |   Q = ${qFrac[0]}/${qFrac[1]} × ${qBase}`,
      options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q'],
      answer
    };
  }

  // ==================== GAME 3 GENERATOR: TEBAK MATRIKS VISUAL 2026 ====================
  const MATRIX_SHAPES = ['circle', 'square', 'triangle'];
  const MATRIX_COLORS = [
    { id: 'purple', hex: '#a78bfa', name: 'Ungu' },
    { id: 'blue', hex: '#60a5fa', name: 'Biru' },
    { id: 'orange', hex: '#fb923c', name: 'Oranye' }
  ];

  function drawCellItem(shape, colorHex, dots, rotDeg) {
    let shapeSvg = '';
    if (shape === 'circle') {
      shapeSvg = `<circle cx="32" cy="32" r="17" fill="${colorHex}"/>`;
    } else if (shape === 'square') {
      shapeSvg = `<rect x="16" y="16" width="32" height="32" rx="5" fill="${colorHex}"/>`;
    } else {
      shapeSvg = `<polygon points="32,13 50,48 14,48" fill="${colorHex}"/>`;
    }

    let dotsSvg = '';
    if (dots === 1) {
      dotsSvg = `<circle cx="32" cy="33" r="4" fill="#161618"/>`;
    } else if (dots === 2) {
      dotsSvg = `<circle cx="26" cy="34" r="3.4" fill="#161618"/><circle cx="38" cy="34" r="3.4" fill="#161618"/>`;
    } else if (dots === 3) {
      dotsSvg = `<circle cx="32" cy="27" r="3" fill="#161618"/><circle cx="26" cy="38" r="3" fill="#161618"/><circle cx="38" cy="38" r="3" fill="#161618"/>`;
    }

    return `<g transform="rotate(${rotDeg || 0} 32 32)">${shapeSvg}${dotsSvg}</g>`;
  }

  function tileSVG(cell) {
    return `<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="13" fill="#23232c" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
      ${drawCellItem(cell.shape, cell.color.hex, cell.dots, cell.rot)}
    </svg>`;
  }

  function generateMatrixPuzzle(level) {
    const shapeOrder = shuffle(MATRIX_SHAPES);
    const colorOrder = shuffle(MATRIX_COLORS);
    const shiftShape = randInt(0, 1) ? 1 : 2;
    const shiftColor = shiftShape === 1 ? 2 : 1;
    const useDots = level >= 3;
    const useRot = level >= 6;
    const dotOrder = shuffle([1, 2, 3]);

    const grid = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const sIdx = (c + r * shiftShape) % 3;
        const cIdx = (c + r * shiftColor) % 3;
        const dIdx = (c + r) % 3;
        grid.push({
          shape: shapeOrder[sIdx],
          color: colorOrder[cIdx],
          dots: useDots ? dotOrder[dIdx] : 0,
          rot: useRot ? ((r + c) % 3) * 90 : 0
        });
      }
    }

    const target = grid[8];
    const keyOf = (x) => `${x.shape}|${x.color.id}|${x.dots}|${x.rot}`;
    const opts = [target];
    const seen = new Set([keyOf(target)]);

    let guard = 0;
    while (opts.length < 4 && guard < 60) {
      guard++;
      const cand = {
        shape: MATRIX_SHAPES[randInt(0, 2)],
        color: MATRIX_COLORS[randInt(0, 2)],
        dots: useDots ? randInt(1, 3) : 0,
        rot: useRot ? [0, 90, 180][randInt(0, 2)] : 0
      };
      const k = keyOf(cand);
      if (!seen.has(k)) {
        seen.add(k);
        opts.push(cand);
      }
    }

    const shuffledOpts = shuffle(opts);
    const answer = shuffledOpts.findIndex(o => keyOf(o) === keyOf(target));

    let cellsSvg = '';
    for (let i = 0; i < 8; i++) {
      const r = Math.floor(i / 3), c = i % 3;
      const x = 8 + c * 74, y = 8 + r * 74;
      cellsSvg += `<g transform="translate(${x},${y})">
        <rect width="64" height="64" rx="13" fill="#23232c" stroke="#3f3f4e" stroke-width="1.5"/>
        ${drawCellItem(grid[i].shape, grid[i].color.hex, grid[i].dots, grid[i].rot)}
      </g>`;
    }
    cellsSvg += `<g transform="translate(156,156)">
      <rect width="64" height="64" rx="13" fill="#2c2240" stroke="#f472b6" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="32" y="42" text-anchor="middle" fill="#f9a8d4" font-size="25" font-weight="800">?</text>
    </g>`;

    const boardSvg = `<svg viewBox="0 0 228 228" class="matrix-board-svg" role="img" aria-label="Puzzle Matriks 3x3">${cellsSvg}</svg>`;
    const ruleHint = useRot
      ? 'Aturan: Setiap baris & kolom memuat 3 bentuk, 3 warna, 3 jumlah titik, serta rotasi 90°!'
      : useDots
        ? 'Aturan: Setiap baris & kolom memuat 3 bentuk, 3 warna, dan 1–3 titik berbeda!'
        : 'Aturan: Setiap baris & kolom memuat 3 bentuk dan 3 warna berbeda tanpa berulang!';

    return { boardSvg, options: shuffledOpts, answer, ruleHint, tileSVG };
  }

  // ==================== GAME 4 DATA: DETEKTIF TYPO EYD V (TWK BAHASA) ====================
  const TYPO_CASES = [
    { tokens: ['Petugas', 'kesehatan', 'mengambil', 'obat', 'di', 'apotik', 'resmi.'], wrongIdx: 5, correct: 'apotek', rule: 'Baku EYD V/KBBI: "apotek" (bukan apotik), turunannya apoteker.' },
    { tokens: ['ASN', 'wajib', 'memetakan', 'resiko', 'kebocoran', 'data', 'publik.'], wrongIdx: 3, correct: 'risiko', rule: 'Baku KBBI: "risiko" (memakai huruf i, bukan e).' },
    { tokens: ['Semua', 'aktifitas', 'pelayanan', 'tetap', 'berjalan', 'lancar', 'hari', 'ini.'], wrongIdx: 1, correct: 'aktivitas', rule: 'Baku KBBI: "aktivitas" (huruf v, bukan f; akhiran -itas serapan -ity).' },
    { tokens: ['Kebijakan', 'baru', 'itu', 'bertujuan', 'merubah', 'pola', 'kerja', 'birokrasi.'], wrongIdx: 4, correct: 'mengubah', rule: 'Kata dasarnya "ubah", bukan "rubah". Jadi imbuhannya "mengubah"!' },
    { tokens: ['Tim', 'melakukan', 'analisa', 'mendalam', 'terhadap', 'laporan', 'anggaran.'], wrongIdx: 2, correct: 'analisis', rule: 'Baku KBBI: "analisis" (bukan analisa), sama seperti hipotesis & sintesis.' },
    { tokens: ['Dokter', 'tersebut', 'membuka', 'praktek', 'di', 'puskesmas', 'kecamatan.'], wrongIdx: 3, correct: 'praktik', rule: 'Baku KBBI: "praktik" (huruf i), kata sifatnya "praktis".' },
    { tokens: ['Pemohon', 'wajib', 'membawa', 'surat', 'ijin', 'usaha', 'yang', 'asli.'], wrongIdx: 4, correct: 'izin', rule: 'Baku KBBI: "izin" (huruf z, bukan j), sama seperti asas & zaman.' },
    { tokens: ['Cuaca', 'ekstrim', 'tidak', 'menghalangi', 'distribusi', 'bantuan', 'logistik.'], wrongIdx: 1, correct: 'ekstrem', rule: 'Baku KBBI: "ekstrem" (huruf e, bukan i).' },
    { tokens: ['Instansi', 'terus', 'meningkatkan', 'kwalitas', 'layanan', 'berbasis', 'digital.'], wrongIdx: 3, correct: 'kualitas', rule: 'Baku KBBI: "kualitas" (ku-, bukan kw-), sama seperti kuantitas & jadwal.' },
    { tokens: ['Warga', 'diminta', 'antri', 'dengan', 'tertib', 'di', 'loket', 'pelayanan.'], wrongIdx: 2, correct: 'antre', rule: 'Baku KBBI: "antre" (akhiran -e, bukan -i), turunannya "antrean".' },
    { tokens: ['Panitia', 'telah', 'mengumumkan', 'jadual', 'seleksi', 'SKD', 'CPNS', '2026.'], wrongIdx: 3, correct: 'jadwal', rule: 'Baku KBBI: "jadwal" (huruf w, bukan u).' },
    { tokens: ['Pimpinan', 'memberikan', 'nasehat', 'penting', 'soal', 'integritas', 'pegawai.'], wrongIdx: 2, correct: 'nasihat', rule: 'Baku KBBI: "nasihat" (huruf i, bukan e).' },
    { tokens: ['Sistim', 'keamanan', 'siber', 'pemerintah', 'diperkuat', 'secara', 'berkala.'], wrongIdx: 0, correct: 'Sistem', rule: 'Baku KBBI: "sistem" (huruf e, bukan i), turunannya "sistematis".' },
    { tokens: ['Pelatihan', 'ini', 'bukan', 'sekedar', 'formalitas', 'administrasi', 'tahunan.'], wrongIdx: 3, correct: 'sekadar', rule: 'Baku KBBI: "sekadar" (dari kata dasar "kadar", bukan keder).' },
    { tokens: ['Pengembangan', 'karir', 'ASN', 'mengutamakan', 'sistem', 'merit', 'terbuka.'], wrongIdx: 1, correct: 'karier', rule: 'Baku KBBI: "karier" (memakai -ie-, bukan -i-).' },
    { tokens: ['Rapat', 'menghasilkan', 'langkah', 'konkrit', 'untuk', 'percepatan', 'layanan.'], wrongIdx: 3, correct: 'konkret', rule: 'Baku KBBI: "konkret" (huruf e, bukan i).' },
    { tokens: ['Peserta', 'harus', 'memenuhi', 'standart', 'kompetensi', 'yang', 'ditetapkan.'], wrongIdx: 3, correct: 'standar', rule: 'Baku KBBI: "standar" (tanpa huruf t di akhir).' },
    { tokens: ['Penilaian', 'kinerja', 'harus', 'bersifat', 'obyektif', 'dan', 'terukur.'], wrongIdx: 4, correct: 'objektif', rule: 'Baku KBBI: "objektif" (huruf j, bukan y), sama seperti objek & subjek.' },
    { tokens: ['Data', 'kependudukan', 'tidak', 'boleh', 'di jual', 'kepada', 'pihak', 'ketiga.'], wrongIdx: 4, correct: 'dijual', rule: 'Imbuhan pasif "di-" pada kata kerja harus DIGABUNG: "dijual" (bukan dipisah).' },
    { tokens: ['Dokumen', 'resmi', 'tersebut', 'harus', 'disahkan', 'dimana', 'pemohon', 'berdomisili?'], wrongIdx: 5, correct: 'di mana', rule: 'Kata depan penunjuk tempat "di mana" wajib DIPISAH (bukan digabung).' },
    { tokens: ['Ia', 'mempelajari', 'tehnik', 'pengolahan', 'data', 'statistik', 'modern.'], wrongIdx: 2, correct: 'teknik', rule: 'Baku KBBI: "teknik" (huruf k, bukan h), sama seperti teknologi.' },
    { tokens: ['Peneliti', 'memilih', 'metoda', 'survei', 'daring', 'untuk', 'mengumpulkan', 'data.'], wrongIdx: 2, correct: 'metode', rule: 'Baku KBBI: "metode" (akhiran -e, bukan -a).' },
    { tokens: ['Para', 'atlit', 'nasional', 'diterima', 'secara', 'resmi', 'di', 'istana.'], wrongIdx: 1, correct: 'atlet', rule: 'Baku KBBI: "atlet" (huruf e, bukan i), turunannya "atletik".' },
    { tokens: ['Pegawai', 'dilarang', 'menerima', 'hadiah', 'secara', 'subyektif', 'dari', 'rekanan.'], wrongIdx: 5, correct: 'subjektif', rule: 'Baku KBBI: "subjektif" (huruf j, bukan y).' }
  ];

  // ==================== GAME 5 DATA: RADAR POIN 5 (DUEL TKP POIN 5 vs 4) ====================
  const TKP5_DUELS = [
    {
      aspect: 'Pelayanan Publik',
      scenario: 'Warga lansia marah karena antrean online gagal dan ia sudah menunggu 1 jam.',
      opt5: 'Menenangkannya dengan empati, meminta maaf, membantu pendaftaran di loket prioritas, lalu memberi estimasi waktu jelas.',
      opt4: 'Meminta maaf dengan sopan dan memintanya mengisi formulir manual terlebih dahulu sambil menunggu dipanggil.',
      reason: 'Poin 5 memadukan empati + aksi langsung loket prioritas + transparansi estimasi!'
    },
    {
      aspect: 'Adaptasi TIK 2026',
      scenario: 'Kantor menerapkan aplikasi e-Arsip baru, namun 3 pegawai senior kesulitan menggunakannya.',
      opt5: 'Membuat panduan ringkas bergambar dan meluangkan waktu mendampingi mereka praktik hingga mahir mandiri.',
      opt4: 'Membantu menginputkan dokumen milik pegawai senior tersebut setiap kali mereka mengalami kesulitan.',
      reason: 'Poin 5 selalu MEMBERDAYAKAN agar mandiri, bukan mengerjakan tugasnya terus-menerus!'
    },
    {
      aspect: 'Adaptasi TIK 2026',
      scenario: 'Anda menerima email mirip surat resmi kantor yang meminta login ulang password akun dinas.',
      opt5: 'Tidak mengklik tautan, memverifikasi lewat kanal resmi, dan segera melaporkan dugaan phishing ke tim IT agar rekan lain waspada.',
      opt4: 'Langsung menghapus email mencurigakan tersebut dari kotak masuk agar tidak sengaja terklik.',
      reason: 'Poin 5 melindungi DIRI + ORGANISASI dengan melapor ke tim IT (cegah korban lain)!'
    },
    {
      aspect: 'Profesionalisme',
      scenario: 'Teman akrab Anda datang ke loket layanan dan meminta berkasnya didahulukan karena terburu-buru.',
      opt5: 'Menolak permintaan secara santun, menjelaskan asas keadilan antrean, dan tetap melayani ramah sesuai urutan nomornya.',
      opt4: 'Menolak permintaannya dengan tegas tanpa banyak bicara agar tidak terlihat memihak di depan warga lain.',
      reason: 'Poin 5 menggabungkan ketegasan aturan + komunikasi santun + edukasi layanan!'
    },
    {
      aspect: 'Jejaring Kerja',
      scenario: 'Proyek lintas bidang macet karena perbedaan format data antara divisi Anda dan divisi keuangan.',
      opt5: 'Menginisiasi rapat koordinasi singkat untuk menyepakati satu format baku bersama yang bisa langsung dipakai kedua divisi.',
      opt4: 'Mengirimkan data sesuai format divisi Anda lalu meminta divisi keuangan menyesuaikan sendiri jika diperlukan.',
      reason: 'Poin 5 proaktif membangun jembatan kolaborasi & standar bersama (win-win)!'
    },
    {
      aspect: 'Sosial Budaya',
      scenario: 'Anda dipindahtugaskan ke daerah terpencil dengan bahasa dan adat istiadat yang sangat berbeda.',
      opt5: 'Aktif mempelajari bahasa lokal, menghormati adat setempat, dan merangkul tokoh masyarakat untuk mendukung layanan.',
      opt4: 'Tetap fokus bekerja profesional sesuai SOP nasional sambil bersikap sopan kepada warga sekitar.',
      reason: 'Poin 5 menunjukkan adaptasi budaya aktif + pelibatan masyarakat lokal!'
    },
    {
      aspect: 'Anti Radikalisme',
      scenario: 'Di grup WA kantor, seorang rekan membagikan berita provokatif bernada SARA yang belum terverifikasi.',
      opt5: 'Meluruskan secara santun berbasis fakta resmi, mengingatkan etika bermedsos ASN, dan mengajak cek sumber sebelum menyebar.',
      opt4: 'Memilih tidak ikut berkomentar dan langsung menghapus pesan tersebut dari ponsel pribadi Anda.',
      reason: 'Poin 5 aktif mencegah perpecahan (tabayyun & edukasi santun), bukan pasif diam!'
    },
    {
      aspect: 'Anti Radikalisme',
      scenario: 'Kerabat dekat Anda mencalonkan diri di Pilkada dan meminta Anda minimal me-like unggahan kampanyenya.',
      opt5: 'Menolak secara kekeluargaan namun tegas dengan menjelaskan aturan netralitas ASN termasuk larangan like/share di medsos.',
      opt4: 'Tidak me-like unggahan tersebut, namun tetap hadir di acara kampanye akbar sebagai bentuk dukungan keluarga.',
      reason: 'Netralitas ASN mutlak! Hadir di kampanye maupun like medsos sama-sama pelanggaran.'
    },
    {
      aspect: 'Profesionalisme',
      scenario: 'Anda baru sadar ada kesalahan angka pada laporan yang baru saja Anda kirim ke atasan 10 menit lalu.',
      opt5: 'Segera mengakui kesalahan secara terbuka, mengirim revisi yang sudah diverifikasi ulang, dan membuat checklist pencegahan.',
      opt4: 'Diam-diam mengunggah file revisi ke folder bersama tanpa memberi tahu atasan agar tidak menimbulkan kepanikan.',
      reason: 'Poin 5 menjunjung akuntabilitas: transparan + cepat perbaiki + cegah berulang!'
    },
    {
      aspect: 'Pelayanan Publik',
      scenario: 'Server antrean online mendadak error saat ruang tunggu sedang penuh oleh 40 pemohon layanan.',
      opt5: 'Mengumumkan kendala secara transparan, mengaktifkan prosedur antrean cadangan manual, dan berkoordinasi dengan tim IT.',
      opt4: 'Menutup sementara loket layanan hingga tim IT selesai memperbaiki server agar data tidak berantakan.',
      reason: 'Poin 5 menjaga keberlangsungan layanan (solusi darurat + komunikasi terbuka)!'
    },
    {
      aspect: 'Jejaring Kerja',
      scenario: 'Rekan satu tim tiba-tiba sakit keras H-1 sebelum presentasi penting ke pimpinan.',
      opt5: 'Segera berkoordinasi dengan tim untuk membagi porsi materinya, menyiapkan bahan presentasi, dan melapor ke pimpinan.',
      opt4: 'Meminta izin pimpinan untuk menunda jadwal presentasi sampai rekan tersebut sembuh total.',
      reason: 'Poin 5 solutif, solidaritas tim tinggi, dan menjaga target tetap tercapai!'
    },
    {
      aspect: 'Adaptasi TIK 2026',
      scenario: 'Rekan kerja mengusulkan menyimpan salinan database NIK warga di flashdisk pribadi biar praktis kerja di rumah.',
      opt5: 'Menolak usulan secara santun, menjelaskan risiko kebocoran data UU PDP, dan menyarankan akses resmi VPN/cloud instansi.',
      opt4: 'Menyetujui sementara asalkan flashdisk tersebut diberi kata sandi dan tidak dipinjamkan ke orang lain.',
      reason: 'Data pribadi warga (UU PDP) wajib dilindungi di kanal resmi terenkripsi, bukan flashdisk pribadi!'
    },
    {
      aspect: 'Profesionalisme',
      scenario: 'Setelah proyek selesai memuaskan, vendor mengirimkan parsel mewah ke rumah Anda sebagai tanda terima kasih.',
      opt5: 'Menolak dengan santun sesuai kode etik ASN, atau jika terlanjur diterima segera melaporkannya ke UPG/KPK maksimal 30 hari kerja.',
      opt4: 'Menerimanya lalu membagikannya ke seluruh staf kantor agar tidak dinikmati secara pribadi.',
      reason: 'Gratifikasi terkait jabatan tetap dilarang meski dibagi-bagi ke staf lain!'
    },
    {
      aspect: 'Sosial Budaya',
      scenario: 'Rapat evaluasi tim dijadwalkan tepat pada jam ibadah penting rekan kerja yang berbeda agama.',
      opt5: 'Mengusulkan penyesuaian jam rapat atau memberi jeda waktu ibadah agar semua anggota tetap nyaman dan terwakili.',
      opt4: 'Tetap melanjutkan rapat sesuai jadwal dan mengirimkan notulensi hasilnya kepada rekan tersebut nanti.',
      reason: 'Poin 5 aktif menghadirkan inklusivitas & toleransi beragama di lingkungan kerja!'
    },
    {
      aspect: 'Pelayanan Publik',
      scenario: 'Pemohon penyandang disabilitas tunanetra datang sendirian untuk mengurus berkas administrasi.',
      opt5: 'Segera menyambut ramah, memandu dengan sopan ke kursi prioritas, membacakan isi formulir secara jelas, dan mendampingi hingga tuntas.',
      opt4: 'Memintanya menunggu di ruang tunggu sampai ada anggota keluarganya yang bisa datang membantu.',
      reason: 'Poin 5 menghadirkan pelayanan inklusif tanpa diskriminasi sejak langkah pertama!'
    },
    {
      aspect: 'Jejaring Kerja',
      scenario: 'Ide inovasi Anda ditolak dalam rapat karena dianggap terlalu mahal, sementara ide rekan lain dipilih.',
      opt5: 'Menerima keputusan rapat dengan lapang dada dan aktif mendukung penyempurnaan ide rekan demi keberhasilan tim.',
      opt4: 'Menerima keputusan rapat namun memilih mengerjakan tugas rutin sendiri tanpa ikut terlibat dalam ide tersebut.',
      reason: 'Poin 5 kolaboratif dan mendahulukan tujuan tim di atas ego pribadi!'
    },
    {
      aspect: 'Adaptasi TIK 2026',
      scenario: 'Anda menemukan celah bug kecil di portal layanan publik yang bisa memperlambat unggah berkas warga.',
      opt5: 'Mendokumentasikan tangkapan layar & langkah reproduksi bug lalu melaporkannya lengkap ke tim pengembang untuk segera diperbaiki.',
      opt4: 'Membiarkannya karena bukan tugas pokok bidang Anda dan layanan masih tetap bisa dipakai pelan-pelan.',
      reason: 'Poin 5 menunjukkan inisiatif perbaikan berkelanjutan (continuous improvement)!'
    },
    {
      aspect: 'Profesionalisme',
      scenario: 'Atasan memberi tugas mendadak di Jumat sore menjelang jam pulang, padahal Anda sudah janji santai dengan teman.',
      opt5: 'Mengonfirmasi tenggat waktu, menyelesaikan bagian paling mendesak secara tuntas, lalu menjadwal ulang pertemuan pribadi.',
      opt4: 'Mengerjakan seadanya selama 15 menit lalu melanjutkan sisanya pada Senin pagi agar tidak batal janji.',
      reason: 'Poin 5 mengutamakan tanggung jawab dinas secara profesional dan komunikatif!'
    }
  ];

  // ==================== GAME 6 DATA: MEMORY MATCH (COCOKKAN KARTU) ====================
  const MEMORY_DECKS = {
    uud: {
      name: 'Pasal UUD & TWK',
      emoji: '📜',
      pairs: [
        ['Pasal 14(1)', 'Grasi & Rehab (MA)'],
        ['Pasal 14(2)', 'Amnesti & Abolisi (DPR)'],
        ['Pasal 24C', 'MK Uji UU thd UUD'],
        ['Pasal 37(5)', 'Bentuk NKRI Final'],
        ['Pasal 30(2)', 'Sishankamrata'],
        ['Pasal 8(3)', 'Triumvirat Plt Presiden'],
        ['13 Des 1957', 'Deklarasi Djuanda'],
        ['PO-PER-KE-YUS-MON-AG', '6 Urusan Absolut'],
        ['UU 20/2023', 'ASN BerAKHLAK']
      ]
    },
    tiu: {
      name: 'Pecahan & Rumus TIU',
      emoji: '⚡',
      pairs: [
        ['12,5%', '1 / 8'],
        ['37,5%', '3 / 8'],
        ['62,5%', '5 / 8'],
        ['87,5%', '7 / 8'],
        ['16,67%', '1 / 6'],
        ['33,33%', '1 / 3'],
        ['a² − b²', '(a + b)(a − b)'],
        ['Modus Tollens', 'P→Q, ~Q ⇒ ~P'],
        ['Negasi "Semua"', 'Ada / Beberapa tidak']
      ]
    },
    skd26: {
      name: 'Kisi-Kisi SKD 2026',
      emoji: '🎯',
      pairs: [
        ['Kepmen 674/2026', 'Aturan SKD 2026'],
        ['PG TWK Umum', 'Min 65 (30 soal)'],
        ['PG TIU Umum', 'Min 80 (35 soal)'],
        ['PG TKP Umum', 'Min 166 (45 soal)'],
        ['TIU Verbal Baru', 'Penalaran Induktif'],
        ['TIU Figural Baru', 'Penalaran Matriks'],
        ['TKP TIK 2026', 'Keamanan & Digital'],
        ['EYD V Baku', 'Apotek & Risiko'],
        ['Skor Maks SKD', '550 (100 menit)']
      ]
    }
  };

  function createMemoryBoard(deckId) {
    const deck = MEMORY_DECKS[deckId] || MEMORY_DECKS.uud;
    const chosen = shuffle(deck.pairs).slice(0, 6);
    const cards = [];
    chosen.forEach((pair, pid) => {
      cards.push({ uid: `${pid}_a`, pairId: pid, text: pair[0], side: 'A', matched: false });
      cards.push({ uid: `${pid}_b`, pairId: pid, text: pair[1], side: 'B', matched: false });
    });
    return { deckId: deckId || 'uud', deckName: deck.name, emoji: deck.emoji, cards: shuffle(cards) };
  }

  // ==================== GAME 7 DATA: BOSS BATTLE RPG (ANAK BUAH + BOSS) ====================
  const BOSS_ROSTER = [
    {
      id: 'twk',
      category: 'TWK',
      dungeonName: 'Benteng Konstitusi TWK',
      name: 'Sang Penjaga Konstitusi',
      title: 'Boss TWK • Benteng 4 Konsensus',
      badgeName: '🏛️ Penakluk TWK',
      maxHp: 100,
      color: '#a78bfa',
      bgGrad: 'linear-gradient(135deg, #4c1d95, #7c3aed)',
      minions: [
        { id: 'twk_m1', name: 'Prajurit Typo', title: 'Anak Buah 1 • Penjaga Gerbang EYD', maxHp: 45, tier: 1, coins: 25, xp: 30, taunt: 'Lewati aku dulu! Coba jawab soal dasar TWK ini!' },
        { id: 'twk_m2', name: 'Ksatria Pasal', title: 'Anak Buah 2 • Panglima UUD 1945', maxHp: 65, tier: 2, coins: 35, xp: 45, taunt: 'Lumayan! Sekarang rasakan ujian pasal & konsensus!' }
      ],
      taunts: [
        'Kau mengalahkan anak buahku? Hadapi kekuatan Konstitusi sejati!',
        'Hati-hati jebakan kata baku EYD V!',
        'Integritasmu sedang diuji!'
      ]
    },
    {
      id: 'tiu',
      category: 'TIU',
      dungeonName: 'Menara Logika TIU',
      name: 'Dr. Logika Matriks',
      title: 'Boss TIU • Penguasa Deret & Pola',
      badgeName: '🧠 Penakluk TIU',
      maxHp: 120,
      color: '#60a5fa',
      bgGrad: 'linear-gradient(135deg, #1e3a8a, #2563eb)',
      minions: [
        { id: 'tiu_m1', name: 'Drone Deret', title: 'Anak Buah 1 • Pengintai Hitung Cepat', maxHp: 45, tier: 1, coins: 25, xp: 30, taunt: 'Bip bop! Selesaikan hitungan dasar ini dulu!' },
        { id: 'tiu_m2', name: 'Golem Silogisme', title: 'Anak Buah 2 • Penjaga Penalaran', maxHp: 65, tier: 2, coins: 35, xp: 45, taunt: 'Logika dasarmu oke, tapi sanggupkah tembus silogismeku?' }
      ],
      taunts: [
        'Anak buahku kalah? Matriks 3×3 dan induktif ini tak semudah itu!',
        'Hitung cepat sebelum timer habis!',
        'Logikamu cukup tajam melawan jurus induktifku?'
      ]
    },
    {
      id: 'tkp',
      category: 'TKP',
      dungeonName: 'Istana Dilema TKP',
      name: 'Master Dilema ASN',
      title: 'Boss TKP • Penjaga Poin 5',
      badgeName: '👑 Penakluk TKP',
      maxHp: 120,
      color: '#f472b6',
      bgGrad: 'linear-gradient(135deg, #831843, #db2777)',
      minions: [
        { id: 'tkp_m1', name: 'Bayangan Poin 3', title: 'Anak Buah 1 • Penggoda Emosi', maxHp: 45, tier: 1, coins: 25, xp: 30, taunt: 'Jangan terpancing opsi Poin 3! Pilih sikap ASN terbaik!' },
        { id: 'tkp_m2', name: 'Birokrat Kaku', title: 'Anak Buah 2 • Penjaga SOP Lama', maxHp: 65, tier: 2, coins: 35, xp: 45, taunt: 'Pelayanan publik & adaptasi TIK menantimu!' }
      ],
      taunts: [
        'Semua opsi tampak baik... mana yang benar-benar bernilai 5?',
        'Poin 4 saja belum cukup untuk Critical Hit!',
        'Tunjukkan sikap ASN BerAKHLAK sejati!'
      ]
    },
    {
      id: 'raid',
      category: 'ALL',
      isRaid: true,
      dungeonName: '🔥 FINAL RAID • Singgasana CAT 2026',
      name: 'Raja CAT SKD 2026',
      title: 'FINAL RAID BOSS • Campuran TWK + TIU + TKP HOTS',
      badgeName: '👹 Penakluk Raja CAT',
      maxHp: 210,
      color: '#facc15',
      bgGrad: 'linear-gradient(135deg, #450a0a, #b91c1c, #d97706)',
      minions: [
        { id: 'raid_m1', name: 'Penjaga Ambang Batas', title: 'Raid Stage 1 • Penguji Passing Grade', maxHp: 75, tier: 2, coins: 45, xp: 50, taunt: 'Hanya pejuang tangguh yang boleh melangkah ke Singgasana CAT!' },
        { id: 'raid_m2', name: 'Algojo Timer CAT', title: 'Raid Stage 2 • Pemburu Detik Akhir', maxHp: 95, tier: 3, coins: 65, xp: 70, taunt: 'Detik terus berjalan! Tunjukkan akurasi HOTS-mu sekarang!' }
      ],
      taunts: [
        'SELAMAT DATANG DI FINAL RAID! Buktikan kamu layak meraih NIP 2026!',
        'Soal campuran TWK, TIU & TKP HOTS ini adalah ujian sejati!',
        'Jangan gentar! Critical Hit beruntun adalah satu-satunya jalan menang!'
      ]
    }
  ];

  function bossAvatarSVG(bossId, hurt) {
    const shakeCls = hurt ? 'boss-hurt-shake' : 'mascot-body-breathe';
    if (bossId === 'twk') {
      return `<svg viewBox="0 0 110 110" width="92" height="92" class="${shakeCls}" aria-hidden="true">
        <defs><linearGradient id="bTwk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c4b5fd"/><stop offset="100%" stop-color="#6d28d9"/></linearGradient></defs>
        <path d="M55 10 L92 24 V56 C92 78 75 94 55 102 C35 94 18 78 18 56 V24 Z" fill="url(#bTwk)" stroke="#fde68a" stroke-width="3.5"/>
        <path d="M36 42 L48 48 M74 42 L62 48" stroke="#161618" stroke-width="4" stroke-linecap="round"/>
        <circle cx="43" cy="54" r="5.5" fill="#161618"/><circle cx="67" cy="54" r="5.5" fill="#161618"/>
        <circle cx="44.5" cy="52.5" r="2" fill="#fde047"/><circle cx="68.5" cy="52.5" r="2" fill="#fde047"/>
        <path d="M44 72 Q55 64 66 72" fill="none" stroke="#161618" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="44,18 55,6 66,18" fill="#facc15"/>
      </svg>`;
    }
    if (bossId === 'tiu') {
      return `<svg viewBox="0 0 110 110" width="92" height="92" class="${shakeCls}" aria-hidden="true">
        <defs><linearGradient id="bTiu" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>
        <line x1="55" y1="8" x2="55" y2="22" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
        <circle cx="55" cy="8" r="5" fill="#facc15"/>
        <rect x="20" y="22" width="70" height="68" rx="20" fill="url(#bTiu)" stroke="#bfdbfe" stroke-width="3"/>
        <rect x="30" y="39" width="50" height="22" rx="11" fill="#0f172a"/>
        <circle cx="44" cy="50" r="5.5" fill="#38bdf8"/><circle cx="66" cy="50" r="5.5" fill="#f472b6"/>
        <rect x="38" y="70" width="34" height="8" rx="4" fill="#0f172a"/>
        <line x1="46" y1="70" x2="46" y2="78" stroke="#93c5fd" stroke-width="2"/>
        <line x1="55" y1="70" x2="55" y2="78" stroke="#93c5fd" stroke-width="2"/>
        <line x1="64" y1="70" x2="64" y2="78" stroke="#93c5fd" stroke-width="2"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 110 110" width="92" height="92" class="${shakeCls}" aria-hidden="true">
      <defs><linearGradient id="bTkp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f9a8d4"/><stop offset="100%" stop-color="#be185d"/></linearGradient></defs>
      <circle cx="55" cy="58" r="38" fill="url(#bTkp)" stroke="#fbcfe8" stroke-width="3"/>
      <polygon points="32,26 44,12 55,24 66,12 78,26" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <path d="M36 48 L48 52 M74 48 L62 52" stroke="#161618" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="43" cy="58" r="5" fill="#161618"/><circle cx="67" cy="58" r="5" fill="#161618"/>
      <circle cx="44" cy="56.5" r="1.8" fill="#fff"/><circle cx="68" cy="56.5" r="1.8" fill="#fff"/>
      <path d="M43 75 Q55 82 67 75" fill="none" stroke="#161618" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`;
  }

  // ==================== GAME 8 DATA: LOGIKA KILAT (TIU SILOGISME & INDUKTIF 2026) ====================
  // verdict: 'valid' (Sah), 'fallacy' (Salah/Sesat), 'undecidable' (Tak Dapat Disimpulkan)
  const LOGIC_CASES = [
    {
      tag: 'Silogisme',
      premises: ['Semua peserta SKD wajib membawa KTP asli.', 'Raka adalah peserta SKD.'],
      conclusion: 'Raka wajib membawa KTP asli.',
      verdict: 'valid',
      note: 'Sah! Modus Ponens / silogisme kategoris langsung: Semua A→B, X∈A ⇒ X∈B.'
    },
    {
      tag: 'Silogisme',
      premises: ['Jika lulus PG dan masuk peringkat 3× formasi, maka lanjut ke SKB.', 'Dina tidak lanjut ke SKB.'],
      conclusion: 'Dina tidak lulus PG atau tidak masuk peringkat 3× formasi.',
      verdict: 'valid',
      note: 'Sah! Modus Tollens + De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q.'
    },
    {
      tag: 'Silogisme',
      premises: ['Semua ASN harus netral.', 'Sebagian warga kota ini adalah ASN.'],
      conclusion: 'Semua warga kota ini harus netral.',
      verdict: 'fallacy',
      note: 'Salah (overgeneralization)! Premis khusus (sebagian) tidak bisa melahirkan simpulan "Semua". Yang sah: "Sebagian warga harus netral."'
    },
    {
      tag: 'Silogisme',
      premises: ['Jika hujan deras, lapangan upacara basah.', 'Lapangan upacara sedang basah.'],
      conclusion: 'Pasti sedang terjadi hujan deras.',
      verdict: 'undecidable',
      note: 'Tidak dapat disimpulkan (Affirming the Consequent)! Lapangan bisa basah karena disiram petugas.'
    },
    {
      tag: 'Silogisme',
      premises: ['Semua pegawai bidang IT menguasai Python.', 'Sebagian pegawai kantor X adalah pegawai bidang IT.'],
      conclusion: 'Sebagian pegawai kantor X menguasai Python.',
      verdict: 'valid',
      note: 'Sah! Irisan "Sebagian kantor X" berada di dalam himpunan bidang IT yang semuanya menguasai Python.'
    },
    {
      tag: 'Silogisme',
      premises: ['Sebagian peserta tryout berasal dari Jawa.', 'Sebagian orang dari Jawa menyukai kopi.'],
      conclusion: 'Sebagian peserta tryout pasti menyukai kopi.',
      verdict: 'undecidable',
      note: 'Tidak dapat disimpulkan! Dua premis partikular ("Sebagian + Sebagian") tidak menjamin ada irisan langsung.'
    },
    {
      tag: 'Negasi Logika',
      premises: ['Pernyataan awal: "Semua pelamar CPNS 2026 memakai baju putih dan sepatu hitam."'],
      conclusion: 'Ingkarannya: "Ada pelamar CPNS 2026 yang tidak memakai baju putih atau tidak memakai sepatu hitam."',
      verdict: 'valid',
      note: 'Sah! Ingkaran "Semua (P dan Q)" adalah "Ada/Beberapa (~P ATAU ~Q)".'
    },
    {
      tag: 'Negasi Logika',
      premises: ['Pernyataan awal: "Jika nilai TIU minimal 80, maka lulus ambang batas TIU."'],
      conclusion: 'Ingkarannya: "Jika nilai TIU kurang dari 80, maka tidak lulus ambang batas TIU."',
      verdict: 'fallacy',
      note: 'Salah! Itu invers, bukan negasi. Negasi P→Q adalah (P ∧ ~Q): "Nilai TIU ≥ 80 tetapi tidak lulus."'
    },
    {
      tag: 'Induktif 2026',
      premises: ['Dari 500 peserta yang rutin latihan 30 menit/hari, 88% lulus Passing Grade.', 'Dari 500 peserta yang belajar SKS H-1, hanya 19% yang lulus.'],
      conclusion: 'Latihan rutin harian cenderung meningkatkan peluang kelulusan Passing Grade.',
      verdict: 'valid',
      note: 'Sah secara Induktif! Kata "cenderung" proporsional dengan data empiris sampel besar.'
    },
    {
      tag: 'Induktif 2026',
      premises: ['Tiga loket pelayanan yang memakai antrean digital mengalami penurunan keluhan sebesar 65%.'],
      conclusion: 'Semua instansi yang memakai aplikasi digital pasti bebas 100% dari keluhan warga.',
      verdict: 'fallacy',
      note: 'Sesat pikir (Hasty Generalization)! Klaim mutlak "pasti bebas 100%" melampaui bukti yang ada.'
    },
    {
      tag: 'Silogisme',
      premises: ['Tidak ada pegawai berintegritas yang menerima suap.', 'Budi menerima suap dari vendor.'],
      conclusion: 'Budi bukan pegawai berintegritas.',
      verdict: 'valid',
      note: 'Sah! Jika himpunan berintegritas terpisah total dari penerima suap, maka Budi pasti di luar himpunan berintegritas.'
    },
    {
      tag: 'Silogisme',
      premises: ['Jika sistem e-Office aktif, proses surat lebih cepat.', 'Jika proses surat lebih cepat, kepuasan warga meningkat.'],
      conclusion: 'Jika sistem e-Office aktif, maka kepuasan warga meningkat.',
      verdict: 'valid',
      note: 'Sah! Silogisme Hipotetis (rantai implikasi): P→Q dan Q→R ⇒ P→R.'
    },
    {
      tag: 'Silogisme',
      premises: ['Jika belajar materi TWK, nilai TWK naik.', 'Arif tidak belajar materi TWK hari ini.'],
      conclusion: 'Nilai TWK Arif pasti turun.',
      verdict: 'undecidable',
      note: 'Tidak dapat disimpulkan (Denying the Antecedent)! Dari P→Q dan ~P tidak bisa disimpulkan ~Q.'
    },
    {
      tag: 'Induktif 2026',
      premises: ['Di kota A, kenaikan penjualan es krim bersamaan dengan kenaikan jumlah orang berenang di pantai.'],
      conclusion: 'Makan es krim adalah penyebab utama orang pergi berenang.',
      verdict: 'fallacy',
      note: 'Sesat pikir (Korelasi ≠ Kausalitas)! Keduanya dipicu faktor ketiga yaitu cuaca panas/liburan.'
    },
    {
      tag: 'Silogisme',
      premises: ['Semua ruang ujian CAT dilengkapi kamera pengawas.', 'Ruang Mawar tidak dilengkapi kamera pengawas.'],
      conclusion: 'Ruang Mawar bukan ruang ujian CAT.',
      verdict: 'valid',
      note: 'Sah! Kontraposisi langsung: CAT → Kamera; ~Kamera ⇒ ~CAT.'
    },
    {
      tag: 'Silogisme',
      premises: ['Semua buku di rak A adalah buku hukum.', 'Sebagian buku tebal ada di rak A.'],
      conclusion: 'Sebagian buku tebal adalah buku hukum.',
      verdict: 'valid',
      note: 'Sah! Buku tebal yang berada di rak A otomatis merupakan buku hukum.'
    },
    {
      tag: 'Silogisme',
      premises: ['Semua kucing adalah mamalia.', 'Semua paus adalah mamalia.'],
      conclusion: 'Sebagian kucing adalah paus.',
      verdict: 'fallacy',
      note: 'Salah (Undistributed Middle)! Dua himpunan dalam kategori besar sama tidak berarti saling beririsan.'
    },
    {
      tag: 'Induktif 2026',
      premises: ['Selama 4 bulan berturut-turut, waktu tunggu loket rata-rata turun dari 45 menit menjadi 14 menit pasca pelatihan petugas.'],
      conclusion: 'Pelatihan petugas berpotensi besar berkontribusi mempercepat layanan loket.',
      verdict: 'valid',
      note: 'Sah secara Induktif! Menggunakan kata terukur "berpotensi besar" sesuai tren data.'
    }
  ];

  // ==================== GAME 9 DATA: MANCING SKD RPG (4 PULAU • 24 IKAN • BRONZE→ROSE!) ====================
  const FISH_TIERS = {
    Bronze:  { id: 'Bronze',  label: '🥉 Bronze',  sizeTag: 'Kecil',          scale: 0.86, color: '#e59a5c', hi: '#fde2c4', mid: '#cd7f32', lo: '#7c3a14', glow: 'rgba(205,127,50,0.6)',   cls: 'tier-bronze' },
    Silver:  { id: 'Silver',  label: '🥈 Silver',  sizeTag: 'Sedang',         scale: 1.02, color: '#e2e8f0', hi: '#ffffff', mid: '#cbd5e1', lo: '#475569', glow: 'rgba(226,232,240,0.7)',  cls: 'tier-silver' },
    Gold:    { id: 'Gold',    label: '🥇 Gold',    sizeTag: 'Besar',          scale: 1.20, color: '#facc15', hi: '#fef9c3', mid: '#eab308', lo: '#854d0e', glow: 'rgba(250,204,21,0.82)',  cls: 'tier-gold' },
    Diamond: { id: 'Diamond', label: '💎 Diamond', sizeTag: 'Raksasa',        scale: 1.38, color: '#38bdf8', hi: '#e0f2fe', mid: '#38bdf8', lo: '#0369a1', glow: 'rgba(56,189,248,0.9)',   cls: 'tier-diamond' },
    Rose:    { id: 'Rose',    label: '🌹 Rose',    sizeTag: 'KOLOSAL MYTHIC', scale: 1.56, color: '#fb7185', hi: '#ffe4e6', mid: '#f43f5e', lo: '#881337', glow: 'rgba(251,113,133,0.95)', cls: 'tier-rose' }
  };

  let fishSvgUid = 0;
  function renderFish3DSVG(fish, size, opts) {
    const t = FISH_TIERS[fish.rarity] || FISH_TIERS.Bronze;
    const o = opts || {};
    const uid = 'fs' + (++fishSvgUid);
    const baseSz = size || 88;
    const mult = o.scaleByRarity ? t.scale : (o.dexScale ? (0.86 + (t.scale - 0.86) * 0.35) : 1);
    const sz = Math.round(baseSz * mult);
    const hSz = Math.round(sz * 0.76);
    const id = fish.id || 'mas';

    // Tier-scaled background aura (Gold -> Diamond -> Rose makin epik & badass!)
    let auraBg = '';
    if (fish.rarity === 'Gold') {
      auraBg = `
        <ellipse cx="80" cy="60" rx="64" ry="42" fill="url(#${uid}_aura)" opacity="0.55"/>
        <circle cx="80" cy="60" r="46" fill="none" stroke="${t.hi}" stroke-width="1.4" stroke-dasharray="6 6" opacity="0.5"/>
      `;
    } else if (fish.rarity === 'Diamond') {
      auraBg = `
        <ellipse cx="80" cy="60" rx="70" ry="48" fill="url(#${uid}_aura)" opacity="0.78"/>
        <polygon points="80,6 146,60 80,114 14,60" fill="none" stroke="#bae6fd" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.65"/>
        <path d="M18 26 L30 34 L22 44 M142 26 L130 34 L138 44 M20 96 L34 86 M140 96 L126 86" fill="none" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>
      `;
    } else if (fish.rarity === 'Rose') {
      auraBg = `
        <ellipse cx="80" cy="60" rx="74" ry="52" fill="url(#${uid}_aura)" opacity="0.92"/>
        <circle cx="80" cy="60" r="52" fill="none" stroke="#fda4af" stroke-width="2.2" stroke-dasharray="9 5" opacity="0.85"/>
        <circle cx="80" cy="60" r="43" fill="none" stroke="#fde047" stroke-width="1.4" stroke-dasharray="3 6" opacity="0.72"/>
        <path d="M14 22 L32 34 L18 46 M146 22 L128 34 L142 46 M16 98 L34 84 L22 76 M144 98 L126 84 L138 76" fill="none" stroke="#ffe4e6" stroke-width="2.5" stroke-linecap="round"/>
      `;
    }

    // 24 Bentuk Spesies Ikan Unik (Makin langka makin detail, tajam & badass!)
    let bodySvg = '';
    const g = `url(#${uid}_g)`;
    const g2 = `url(#${uid}_g2)`;

    if (id === 'mas') {
      // Ikan Mas Koki gemoy berekor kipas belah
      bodySvg = `
        <path d="M46 60 C24 34 14 42 22 60 C14 78 24 86 46 60 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <path d="M64 36 Q78 20 94 36 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.3"/>
        <path d="M66 84 Q78 96 90 83 Z" fill="${g2}"/>
        <ellipse cx="82" cy="60" rx="34" ry="25" fill="${g}" stroke="${t.hi}" stroke-width="2"/>
        <ellipse cx="78" cy="48" rx="18" ry="6" fill="rgba(255,255,255,0.4)"/>
        <path d="M62 54 Q68 60 62 66 M74 51 Q80 60 74 69" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="101" cy="54" r="6" fill="#0f172a" stroke="#fff" stroke-width="1.6"/><circle cx="99.5" cy="52" r="2.2" fill="#fff"/>
        <path d="M110 64 Q114 62 116 59" fill="none" stroke="#18181b" stroke-width="2" stroke-linecap="round"/>
      `;
    } else if (id === 'cupang') {
      // Cupang Halfmoon bersirip kain rumbai lebar elegan
      bodySvg = `
        <path d="M52 60 C22 22 10 40 16 60 C10 80 22 98 52 60 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <path d="M50 48 C48 16 86 14 96 42 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.5"/>
        <path d="M50 72 C52 104 86 102 96 76 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.4"/>
        <ellipse cx="86" cy="60" rx="28" ry="15" fill="${g}" stroke="${t.hi}" stroke-width="2"/>
        <path d="M22 48 L48 56 M20 60 L48 60 M22 72 L48 64" stroke="rgba(255,255,255,0.45)" stroke-width="1.4"/>
        <circle cx="103" cy="56" r="5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><circle cx="101.8" cy="54.5" r="1.8" fill="#fff"/>
      `;
    } else if (id === 'udang') {
      // Udang melengkung beruas dengan antena panjang & ekor kipas
      bodySvg = `
        <path d="M112 46 Q136 28 148 34 M110 50 Q134 38 144 46" fill="none" stroke="${t.hi}" stroke-width="2" stroke-linecap="round"/>
        <polygon points="34,76 18,64 22,82 14,90 36,86" fill="${g2}" stroke="${t.hi}" stroke-width="1.4"/>
        <path d="M36 78 C36 44 74 32 108 46 C120 52 118 68 102 68 C82 68 62 66 48 84 Z" fill="${g}" stroke="${t.hi}" stroke-width="2"/>
        <path d="M52 52 Q58 64 52 74 M68 44 Q74 58 68 68 M84 42 Q90 56 84 67" fill="none" stroke="${t.lo}" stroke-width="2.2" opacity="0.7"/>
        <path d="M74 68 L68 82 M84 68 L80 83 M94 68 L92 82" stroke="${t.hi}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="106" cy="51" r="4.5" fill="#0f172a" stroke="#fff" stroke-width="1.4"/><circle cx="105" cy="49.8" r="1.6" fill="#fff"/>
      `;
    } else if (id === 'cumi') {
      // Cumi-cumi aerodinamis bersirip panah + 6 tentakel
      bodySvg = `
        <path d="M56 54 Q30 42 16 48 M56 58 Q28 54 14 60 M56 62 Q30 68 16 74 M58 66 Q36 78 24 88 M60 50 Q38 34 26 28" fill="none" stroke="${g2}" stroke-width="5" stroke-linecap="round"/>
        <polygon points="108,34 144,60 108,86 118,60" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <path d="M58 46 Q96 36 136 60 Q96 84 58 74 Z" fill="${g}" stroke="${t.hi}" stroke-width="2"/>
        <ellipse cx="92" cy="52" rx="18" ry="5" fill="rgba(255,255,255,0.35)"/>
        <circle cx="68" cy="55" r="5.5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><circle cx="66.5" cy="53.5" r="2" fill="#fff"/>
      `;
    } else if (id === 'kepiting') {
      // Kepiting Pancasila dengan 2 capit raksasa terangkat & 6 kaki
      bodySvg = `
        <path d="M46 66 L22 76 M48 74 L26 88 M54 80 L38 96 M114 66 L138 76 M112 74 L134 88 M106 80 L122 96" stroke="${t.lo}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M44 52 C24 38 24 18 42 20 C36 28 42 36 50 32 C54 20 62 28 56 44 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <path d="M116 52 C136 38 136 18 118 20 C124 28 118 36 110 32 C106 20 98 28 104 44 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <ellipse cx="80" cy="68" rx="38" ry="24" fill="${g}" stroke="${t.hi}" stroke-width="2.2"/>
        <ellipse cx="80" cy="56" rx="22" ry="7" fill="rgba(255,255,255,0.35)"/>
        <line x1="66" y1="48" x2="62" y2="36" stroke="${t.hi}" stroke-width="3.5"/><circle cx="62" cy="34" r="5.5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/>
        <line x1="94" y1="48" x2="98" y2="36" stroke="${t.hi}" stroke-width="3.5"/><circle cx="98" cy="34" r="5.5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/>
        <path d="M68 74 Q80 80 92 74" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
      `;
    } else if (id === 'buntal') {
      // Ikan Buntal menggembung penuh duri tajam di sekeliling
      bodySvg = `
        <g fill="${t.hi}" stroke="${t.lo}" stroke-width="1.2">
          <polygon points="80,14 75,28 85,28"/><polygon points="80,106 75,92 85,92"/>
          <polygon points="34,60 48,55 48,65"/><polygon points="126,60 112,55 112,65"/>
          <polygon points="48,26 56,38 64,31"/><polygon points="112,26 104,38 96,31"/>
          <polygon points="48,94 56,82 64,89"/><polygon points="112,94 104,82 96,89"/>
        </g>
        <polygon points="40,60 22,46 26,60 22,74" fill="${g2}" stroke="${t.hi}" stroke-width="1.5"/>
        <circle cx="80" cy="60" r="34" fill="${g}" stroke="${t.hi}" stroke-width="2.2"/>
        <ellipse cx="82" cy="76" rx="22" ry="12" fill="rgba(255,255,255,0.38)"/>
        <circle cx="96" cy="52" r="7" fill="#0f172a" stroke="#fff" stroke-width="1.8"/><circle cx="94" cy="50" r="2.4" fill="#fff"/>
        <circle cx="107" cy="63" r="4" fill="#0f172a"/>
      `;
    } else if (id === 'lobster') {
      // Lobster lapis baja bersegmen + 2 capit pedang
      bodySvg = `
        <path d="M108 48 Q138 22 152 26 M108 54 Q140 36 150 44" fill="none" stroke="${t.hi}" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="34,62 12,44 20,62 12,80" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <path d="M102 46 L128 24 C144 24 146 40 132 46 L114 48 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <path d="M102 74 L128 96 C144 96 146 80 132 74 L114 72 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <rect x="34" y="45" width="76" height="30" rx="15" fill="${g}" stroke="${t.hi}" stroke-width="2.2"/>
        <path d="M52 46 V74 M66 46 V74 M80 46 V74" stroke="${t.lo}" stroke-width="2.4"/>
        <circle cx="100" cy="54" r="4.8" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><circle cx="98.5" cy="52.5" r="1.8" fill="#fff"/>
      `;
    } else if (id === 'ubur') {
      // Ubur-Ubur neon bercahaya + tentakel melambai
      bodySvg = `
        <path d="M56 64 Q48 84 56 104 M68 66 Q62 88 70 108 M80 66 Q86 88 78 110 M92 66 Q98 86 90 106 M104 64 Q112 84 104 102" fill="none" stroke="${t.hi}" stroke-width="3.6" stroke-linecap="round" opacity="0.9"/>
        <path d="M40 62 C40 20 120 20 120 62 Q100 72 80 64 Q60 72 40 62 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.4"/>
        <ellipse cx="74" cy="40" rx="18" ry="8" fill="rgba(255,255,255,0.45)"/>
        <circle cx="68" cy="52" r="4.5" fill="#0f172a" stroke="#fff" stroke-width="1.4"/>
        <circle cx="92" cy="52" r="4.5" fill="#0f172a" stroke="#fff" stroke-width="1.4"/>
      `;
    } else if (id === 'tuna') {
      // Tuna Kilat CAT torpedo aerodinamis + ekor sabit tajam + garis kecepatan
      bodySvg = `
        <polygon points="36,60 10,28 24,60 10,92" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <polygon points="72,38 84,18 96,38" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <polygon points="74,82 86,98 96,80" fill="${g2}"/>
        <path d="M34 60 C46 32 108 30 140 60 C108 90 46 88 34 60 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.2"/>
        <path d="M46 56 L124 56 M54 64 L118 64" stroke="#ffffff" stroke-width="2.2" opacity="0.65"/>
        <circle cx="118" cy="53" r="5.5" fill="#0f172a" stroke="#fde047" stroke-width="1.8"/><circle cx="116.5" cy="51.5" r="2" fill="#fff"/>
        <path d="M126 64 L138 61" stroke="#0f172a" stroke-width="2.2"/>
      `;
    } else if (id === 'belut') {
      // Belut Listrik Logika berlekuk S + petir menyala
      bodySvg = `
        <path d="M18 76 C32 34 62 34 76 62 C90 90 116 86 138 48" fill="none" stroke="${t.lo}" stroke-width="20" stroke-linecap="round"/>
        <path d="M18 76 C32 34 62 34 76 62 C90 90 116 86 138 48" fill="none" stroke="${g}" stroke-width="15" stroke-linecap="round"/>
        <path d="M26 42 L38 30 L34 44 L48 32 M86 92 L98 80 L94 94 L110 82 M106 32 L116 20 L114 34 L126 24" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="133" cy="46" r="5.5" fill="#0f172a" stroke="#fde047" stroke-width="1.6"/><circle cx="132" cy="44.5" r="1.8" fill="#fff"/>
      `;
    } else if (id === 'penyu') {
      // Penyu Konstitusi tempurung heksagonal emas + 4 sirip dayung kuat
      bodySvg = `
        <ellipse cx="104" cy="36" rx="18" ry="9" transform="rotate(-32 104 36)" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <ellipse cx="104" cy="84" rx="18" ry="9" transform="rotate(32 104 84)" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <ellipse cx="44" cy="44" rx="12" ry="7" transform="rotate(24 44 44)" fill="${g2}"/>
        <ellipse cx="44" cy="76" rx="12" ry="7" transform="rotate(-24 44 76)" fill="${g2}"/>
        <ellipse cx="130" cy="60" rx="16" ry="12" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <ellipse cx="76" cy="60" rx="42" ry="29" fill="${g}" stroke="${t.hi}" stroke-width="2.6"/>
        <polygon points="76,42 94,51 94,69 76,78 58,69 58,51" fill="none" stroke="${t.hi}" stroke-width="2.2" opacity="0.8"/>
        <circle cx="135" cy="56" r="4.8" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><circle cx="134" cy="54.8" r="1.7" fill="#fff"/>
      `;
    } else if (id === 'ikan_layar') {
      // Ikan Layar EYD bermoncong pedang tajam + sirip layar raksasa!
      bodySvg = `
        <path d="M50 48 C56 10 98 8 112 42 L94 48 Z" fill="${g2}" stroke="${t.hi}" stroke-width="2"/>
        <path d="M64 44 L66 18 M78 44 L82 14 M92 44 L98 20" stroke="${t.hi}" stroke-width="1.5" opacity="0.7"/>
        <polygon points="34,62 8,32 22,62 8,92" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <polygon points="116,56 154,59 116,64" fill="${t.hi}" stroke="${t.lo}" stroke-width="1.2"/>
        <path d="M32 62 C48 42 102 42 126 60 C102 78 48 78 32 62 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.2"/>
        <circle cx="110" cy="55" r="5" fill="#0f172a" stroke="#fff" stroke-width="1.6"/><circle cx="108.8" cy="53.6" r="1.8" fill="#fff"/>
      `;
    } else if (id === 'gurita') {
      // Gurita Matriks berkubah besar & 8 tentakel kuat
      bodySvg = `
        <path d="M52 72 Q22 72 18 92 M58 76 Q34 94 36 108 M70 78 Q58 98 64 110 M84 78 Q94 98 88 110 M98 76 Q116 94 112 108 M106 72 Q134 72 138 92" fill="none" stroke="${g2}" stroke-width="7" stroke-linecap="round"/>
        <path d="M46 66 C44 20 116 20 114 66 C114 82 46 82 46 66 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.4"/>
        <ellipse cx="74" cy="38" rx="18" ry="8" fill="rgba(255,255,255,0.38)"/>
        <circle cx="66" cy="60" r="6.2" fill="#0f172a" stroke="#fde047" stroke-width="1.8"/><circle cx="64.5" cy="58.5" r="2" fill="#fff"/>
        <circle cx="94" cy="60" r="6.2" fill="#0f172a" stroke="#fde047" stroke-width="1.8"/><circle cx="92.5" cy="58.5" r="2" fill="#fff"/>
      `;
    } else if (id === 'singa_laut') {
      // Singa Laut gagah mendongak dengan sirip besar
      bodySvg = `
        <polygon points="34,76 12,66 20,82 10,94 38,88" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <path d="M32 82 C40 52 78 52 94 34 C106 20 124 24 128 38 C130 50 118 58 114 70 C108 88 54 94 32 82 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.2"/>
        <path d="M84 74 Q98 98 116 94 Q102 80 96 70 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <path d="M126 42 L142 38 M126 46 L142 48" stroke="${t.hi}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="116" cy="36" r="5" fill="#0f172a" stroke="#fff" stroke-width="1.5"/><circle cx="114.8" cy="34.5" r="1.8" fill="#fff"/>
      `;
    } else if (id === 'buaya') {
      // Buaya Jebakan TKP bermoncong panjang bergigi tajam & punggung berduri
      bodySvg = `
        <path d="M14 66 Q44 48 64 56 L146 54 L148 66 L108 70 L144 74 L140 82 L64 80 Q38 82 14 66 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.2"/>
        <polygon points="48,50 56,38 64,50 72,38 80,50 88,38 96,50" fill="${g2}" stroke="${t.hi}" stroke-width="1.4"/>
        <polygon points="116,66 120,73 124,66 128,73 132,66 136,73 140,66" fill="#ffffff"/>
        <circle cx="104" cy="52" r="6" fill="#facc15" stroke="#0f172a" stroke-width="1.8"/><rect x="103" y="48" width="2.2" height="8" fill="#0f172a"/>
      `;
    } else if (id === 'bintang_garuda') {
      // Bintang Laut Garuda 5 sudut kristal emas + permata tengah
      bodySvg = `
        <polygon points="80,10 96,42 132,46 104,70 112,106 80,88 48,106 56,70 28,46 64,42" fill="${g}" stroke="${t.hi}" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="80,26 90,48 112,51 95,66 100,88 80,77 60,88 65,66 48,51 70,48" fill="${g2}" opacity="0.65"/>
        <polygon points="80,44 92,60 80,76 68,60" fill="#ffffff" stroke="${t.hi}" stroke-width="1.8"/>
      `;
    } else if (id === 'lumba') {
      // Lumba-Lumba TIK cyber melompat aerodinamis + visor neon!
      bodySvg = `
        <path d="M26 84 C12 72 16 58 30 66 C48 26 108 24 134 52 L148 58 L134 66 C112 78 66 74 36 86 L24 100 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.4"/>
        <path d="M74 34 Q82 14 96 34 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <path d="M88 68 Q94 92 78 90 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.6"/>
        <path d="M108 48 L128 50 L122 57 L106 54 Z" fill="#fef08a" stroke="#ffffff" stroke-width="1.4"/>
        <path d="M52 54 L88 48 L100 54" fill="none" stroke="#e0f2fe" stroke-width="2" stroke-dasharray="4 3"/>
      `;
    } else if (id === 'hiu') {
      // Hiu Emas SKD predator ganas! Sirip dorsal tinggi, rahang bergigi tajam, mata menyala!
      bodySvg = `
        <polygon points="34,62 6,22 24,62 12,96" fill="${g2}" stroke="${t.hi}" stroke-width="2"/>
        <path d="M68 40 C74 8 92 10 102 38 Z" fill="${g2}" stroke="${t.hi}" stroke-width="2.2"/>
        <path d="M78 82 L64 104 L98 84 Z" fill="${g2}" stroke="${t.hi}" stroke-width="1.8"/>
        <path d="M30 62 C44 34 106 28 148 54 C138 66 122 72 106 72 L134 76 C110 88 54 88 30 62 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.4"/>
        <path d="M110 66 L140 62 L132 74 L108 72 Z" fill="#450a0a"/>
        <polygon points="113,66 117,72 121,65 125,72 129,64 133,71 137,63" fill="#ffffff"/>
        <path d="M88 54 V66 M94 54 V66 M100 54 V66" stroke="#0c4a6e" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="114,48 124,45 120,53" fill="#fef08a" stroke="#ef4444" stroke-width="1.2"/>
      `;
    } else if (id === 'penjaga_asn') {
      // Penjaga Samudra ASN (Triton kristal memegang trisula cahaya!)
      bodySvg = `
        <path d="M126 16 V104 M114 26 L126 14 L138 26 M114 26 V42 H138 V26" fill="none" stroke="#fde047" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M36 92 C16 80 18 60 36 68 C52 60 58 46 68 38 C82 26 100 34 102 52 C104 72 82 94 46 100 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.4"/>
        <polygon points="72,30 82,12 92,30" fill="#fde047" stroke="#ffffff" stroke-width="1.5"/>
        <circle cx="88" cy="46" r="5" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M46 72 Q64 62 78 72" fill="none" stroke="#e0f2fe" stroke-width="2.2"/>
      `;
    } else if (id === 'kraken') {
      // Kraken Silogisme monster raksasa bermata menyala + mahkota duri + tentakel ganas!
      bodySvg = `
        <path d="M48 64 C16 48 10 74 26 94 M56 72 C24 88 26 110 48 108 M70 76 C56 102 72 114 84 104 M90 76 C104 102 88 114 76 104 M104 72 C136 88 134 110 112 108 M112 64 C144 48 150 74 134 94" fill="none" stroke="${g2}" stroke-width="8" stroke-linecap="round"/>
        <polygon points="54,32 62,10 74,26 80,6 86,26 98,10 106,32" fill="${t.hi}" stroke="${t.lo}" stroke-width="1.6"/>
        <path d="M44 64 C40 18 120 18 116 64 C114 84 46 84 44 64 Z" fill="${g}" stroke="${t.hi}" stroke-width="2.6"/>
        <polygon points="56,50 72,56 58,62" fill="#fde047" stroke="#ef4444" stroke-width="1.4"/>
        <polygon points="104,50 88,56 102,62" fill="#fde047" stroke="#ef4444" stroke-width="1.4"/>
      `;
    } else if (id === 'megalodon') {
      // Megalodon Matriks HIU PURBA RAKSASA berzirah kristal diamond & rahang kolosal!
      bodySvg = `
        <polygon points="32,62 4,14 26,62 8,106" fill="${g2}" stroke="#ffffff" stroke-width="2.2"/>
        <path d="M60 38 C68 2 94 4 108 36 Z" fill="${g2}" stroke="#ffffff" stroke-width="2.4"/>
        <polygon points="74,84 56,112 100,86" fill="${g2}" stroke="#ffffff" stroke-width="2"/>
        <path d="M26 62 C44 26 112 20 154 50 C142 64 128 70 110 70 L144 80 C114 96 52 94 26 62 Z" fill="${g}" stroke="#ffffff" stroke-width="2.6"/>
        <!-- Armor kristal di punggung & bekas luka badass -->
        <polygon points="62,40 76,30 92,40 78,48" fill="#e0f2fe" opacity="0.8"/>
        <path d="M98 40 L106 50 M104 38 L112 48" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M108 66 L146 58 L138 78 L106 74 Z" fill="#450a0a"/>
        <polygon points="110,66 115,74 120,64 125,74 130,62 135,73 141,60" fill="#ffffff"/>
        <polygon points="116,44 130,41 124,52" fill="#f43f5e" stroke="#ffffff" stroke-width="1.4"/>
      `;
    } else if (id === 'paus') {
      // Paus Passing Grade KOLOSAL tier Rose + air mancur bintang + konstelasi!
      bodySvg = `
        <path d="M104 28 Q96 8 82 14 M104 28 Q112 8 126 14" fill="none" stroke="#ffe4e6" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M24 66 C6 42 4 62 18 70 C4 82 12 96 32 76 Z" fill="${g2}" stroke="#ffe4e6" stroke-width="2"/>
        <path d="M24 72 C36 28 110 20 146 54 C152 66 146 84 122 88 C86 94 46 88 24 72 Z" fill="${g}" stroke="#ffe4e6" stroke-width="2.8"/>
        <path d="M74 84 C96 86 122 86 142 74 C128 92 94 94 74 84 Z" fill="#ffe4e6" opacity="0.72"/>
        <path d="M74 52 L88 44 L104 54 L118 42" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="3 3"/>
        <circle cx="74" cy="52" r="2.6" fill="#fef08a"/><circle cx="88" cy="44" r="2.6" fill="#fef08a"/><circle cx="104" cy="54" r="2.6" fill="#fef08a"/>
        <circle cx="128" cy="60" r="6" fill="#fef08a" stroke="#881337" stroke-width="2"/><circle cx="126.5" cy="58.5" r="2.2" fill="#ffffff"/>
      `;
    } else if (id === 'leviathan') {
      // Leviathan Konstitusi MONSTER NAGA LAUT PURBA bersirip pedang & tanduk kristal!
      bodySvg = `
        <path d="M12 84 C26 24 62 20 76 62 C90 104 120 96 142 46" fill="none" stroke="${t.lo}" stroke-width="26" stroke-linecap="round"/>
        <path d="M12 84 C26 24 62 20 76 62 C90 104 120 96 142 46" fill="none" stroke="${g}" stroke-width="19" stroke-linecap="round"/>
        <polygon points="34,34 44,12 56,34 72,44 86,28 94,54" fill="${t.hi}" stroke="#fde047" stroke-width="1.6"/>
        <polygon points="122,38 140,14 134,42 152,22 144,48" fill="#fde047" stroke="#ffffff" stroke-width="1.4"/>
        <path d="M126 42 L154 46 L148 64 L124 58 Z" fill="${g2}" stroke="#ffe4e6" stroke-width="2.2"/>
        <polygon points="134,48 146,46 142,54" fill="#fef08a" stroke="#ef4444" stroke-width="1.3"/>
      `;
    } else {
      // naga: NAGA NIP ROSE — MAKHLUK MYTHIC PALING BADASS (Sayap energi, tanduk emas, kumis api, mahkota cahaya!)
      bodySvg = `
        <!-- Sayap Energi Rose Kolosal -->
        <path d="M72 52 C42 6 12 14 18 44 C26 36 38 40 44 50 C20 50 12 68 28 78 C42 70 54 66 66 64 Z" fill="${g2}" stroke="#fde047" stroke-width="2"/>
        <!-- Ekor Naga Berapi -->
        <path d="M22 92 C44 106 70 90 88 70" fill="none" stroke="${g}" stroke-width="16" stroke-linecap="round"/>
        <polygon points="22,92 4,84 12,102 26,104" fill="#fde047" stroke="#ffffff" stroke-width="1.5"/>
        <!-- Tubuh & Leher Naga Perkasa -->
        <path d="M46 74 C60 40 94 34 122 44 L148 48 L142 66 L116 66 C100 84 68 92 46 74 Z" fill="${g}" stroke="#ffe4e6" stroke-width="2.6"/>
        <!-- Tanduk Naga Emas Kembar -->
        <path d="M114 40 L102 10 L122 36 M124 40 L132 10 L134 40" fill="#fde047" stroke="#ffffff" stroke-width="1.5"/>
        <!-- Kumis Naga Panjang Bercahaya -->
        <path d="M142 60 Q154 74 140 88 M146 54 Q158 62 152 74" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Sisik Berlian & Mata Api -->
        <polygon points="74,58 84,50 94,58 84,66" fill="#ffe4e6" opacity="0.85"/>
        <polygon points="124,48 138,46 133,55" fill="#fef08a" stroke="#ffffff" stroke-width="1.4"/>
      `;
    }

    const sparkle = (fish.rarity === 'Gold' || fish.rarity === 'Diamond' || fish.rarity === 'Rose')
      ? `<g fill="#ffffff" opacity="0.95">
           <polygon points="22,18 24.5,24 30.5,26.5 24.5,29 22,35 19.5,29 13.5,26.5 19.5,24"/>
           <polygon points="138,16 140,21 145,23 140,25 138,30 136,25 131,23 136,21"/>
           ${fish.rarity === 'Rose' ? '<polygon points="80,4 82,10 88,12 82,14 80,20 78,14 72,12 78,10" fill="#fde047"/>' : ''}
         </g>` : '';

    return `<svg viewBox="0 0 160 120" width="${sz}" height="${hSz}" class="fish-3d-icon fish-tier-${fish.rarity.toLowerCase()}" aria-hidden="true">
      <defs>
        <radialGradient id="${uid}_g" cx="35%" cy="28%" r="74%">
          <stop offset="0%" stop-color="${t.hi}"/>
          <stop offset="52%" stop-color="${t.mid}"/>
          <stop offset="100%" stop-color="${t.lo}"/>
        </radialGradient>
        <linearGradient id="${uid}_g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.hi}"/>
          <stop offset="55%" stop-color="${t.color}"/>
          <stop offset="100%" stop-color="${t.lo}"/>
        </linearGradient>
        <radialGradient id="${uid}_aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${t.color}" stop-opacity="0.72"/>
          <stop offset="65%" stop-color="${t.hi}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${t.color}" stop-opacity="0"/>
        </radialGradient>
        <filter id="${uid}_f"><feDropShadow dx="0" dy="5" stdDeviation="${fish.rarity === 'Rose' ? 6 : fish.rarity === 'Diamond' ? 5 : 4}" flood-color="${t.color}" flood-opacity="0.82"/></filter>
      </defs>
      ${auraBg}
      <g filter="url(#${uid}_f)">
        ${bodySvg}
        ${sparkle}
      </g>
    </svg>`;
  }

  const FISH_SPECIES = [
    // Pulau 1: Teluk Pemula (6 ikan)
    { id: 'mas', island: 'teluk', name: 'Ikan Mas Pintar', emoji: '🐟', rarity: 'Bronze', rColor: '#e59a5c', weight: 32, points: 35, timeSec: 26, desc: 'Ikan lincah pemanasan SKD dasar!' },
    { id: 'cupang', island: 'teluk', name: 'Cupang BerAKHLAK', emoji: '🐠', rarity: 'Bronze', rColor: '#e59a5c', weight: 28, points: 40, timeSec: 26, desc: 'Kecil, warna-warni, penuh semangat ASN!' },
    { id: 'udang', island: 'teluk', name: 'Udang Silogisme', emoji: '🦐', rarity: 'Bronze', rColor: '#e59a5c', weight: 22, points: 45, timeSec: 25, desc: 'Gesit berbelok seperti premis logika.' },
    { id: 'kepiting', island: 'teluk', name: 'Kepiting Pancasila', emoji: '🦀', rarity: 'Silver', rColor: '#e2e8f0', weight: 16, points: 60, timeSec: 24, desc: 'Capit kuat penjaga nilai persatuan!' },
    { id: 'buntal', island: 'teluk', name: 'Buntal EYD V', emoji: '🐡', rarity: 'Silver', rColor: '#e2e8f0', weight: 13, points: 68, timeSec: 23, desc: 'Berduri seperti jebakan kata tidak baku!' },
    { id: 'penyu', island: 'teluk', name: 'Penyu Konstitusi', emoji: '🐢', rarity: 'Gold', rColor: '#facc15', weight: 7, points: 115, timeSec: 22, desc: 'Penjaga bijak Empat Konsensus di Teluk Pemula.' },

    // Pulau 2: Laguna Karang (6 ikan)
    { id: 'cumi', island: 'laguna', name: 'Cumi Deret Angka', emoji: '🦑', rarity: 'Bronze', rColor: '#e59a5c', weight: 26, points: 65, timeSec: 23, desc: 'Punya banyak tentakel pola bilangan.' },
    { id: 'lobster', island: 'laguna', name: 'Lobster Integritas', emoji: '🦞', rarity: 'Silver', rColor: '#e2e8f0', weight: 22, points: 85, timeSec: 22, desc: 'Bercangkang keras anti gratifikasi!' },
    { id: 'ubur', island: 'laguna', name: 'Ubur-Ubur Induktif', emoji: '🪼', rarity: 'Silver', rColor: '#e2e8f0', weight: 18, points: 92, timeSec: 21, desc: 'Melayang halus seperti generalisasi 2026.' },
    { id: 'ikan_layar', island: 'laguna', name: 'Ikan Layar EYD', emoji: '🐟', rarity: 'Gold', rColor: '#facc15', weight: 13, points: 125, timeSec: 20, desc: 'Meluncur kencang membedah kalimat efektif!' },
    { id: 'gurita', island: 'laguna', name: 'Gurita Matriks', emoji: '🐙', rarity: 'Gold', rColor: '#facc15', weight: 10, points: 140, timeSec: 20, desc: 'Cerdas mengatur 8 lengan seperti matriks 3×3!' },
    { id: 'lumba', island: 'laguna', name: 'Lumba-Lumba TIK', emoji: '🐬', rarity: 'Diamond', rColor: '#38bdf8', weight: 6, points: 195, timeSec: 19, desc: 'Super pintar & adaptif era digital!' },

    // Pulau 3: Laut Vulkanik HOTS (6 ikan)
    { id: 'tuna', island: 'vulkanik', name: 'Tuna Kilat CAT', emoji: '🐟', rarity: 'Silver', rColor: '#e2e8f0', weight: 25, points: 110, timeSec: 20, desc: 'Berenang super cepat mengejar waktu CAT!' },
    { id: 'belut', island: 'vulkanik', name: 'Belut Listrik Logika', emoji: '🐍', rarity: 'Silver', rColor: '#e2e8f0', weight: 20, points: 125, timeSec: 19, desc: 'Menyengat dengan soal analitis bertingkat!' },
    { id: 'singa_laut', island: 'vulkanik', name: 'Singa Laut BerAKHLAK', emoji: '🦭', rarity: 'Gold', rColor: '#facc15', weight: 16, points: 155, timeSec: 19, desc: 'Tangguh menjaga pelayanan publik prima!' },
    { id: 'buaya', island: 'vulkanik', name: 'Buaya Jebakan TKP', emoji: '🐊', rarity: 'Gold', rColor: '#facc15', weight: 13, points: 175, timeSec: 18, desc: 'Suka menyamar sebagai opsi Poin 4!' },
    { id: 'hiu', island: 'vulkanik', name: 'Hiu Emas SKD', emoji: '🦈', rarity: 'Diamond', rColor: '#38bdf8', weight: 8, points: 240, timeSec: 18, desc: 'Predator ganas ambang batas Passing Grade!' },
    { id: 'paus', island: 'vulkanik', name: 'Paus Passing Grade', emoji: '🐋', rarity: 'Rose', rColor: '#fb7185', weight: 4, points: 330, timeSec: 17, desc: 'Raksasa lautan Rose dengan poin spektakuler!' },

    // Pulau 4: Samudra Nusantara Mythic (6 ikan)
    { id: 'bintang_garuda', island: 'nusantara', name: 'Bintang Laut Garuda', emoji: '⭐', rarity: 'Gold', rColor: '#facc15', weight: 24, points: 190, timeSec: 18, desc: 'Bersinar emas di dasar Samudra Nusantara!' },
    { id: 'penjaga_asn', island: 'nusantara', name: 'Penjaga Samudra ASN', emoji: '🧜', rarity: 'Diamond', rColor: '#38bdf8', weight: 18, points: 255, timeSec: 17, desc: 'Penjaga kebijaksanaan HOTS tingkat tinggi!' },
    { id: 'kraken', island: 'nusantara', name: 'Kraken Silogisme', emoji: '🐙', rarity: 'Diamond', rColor: '#38bdf8', weight: 15, points: 285, timeSec: 17, desc: 'Raksasa logika dengan 1000 premis!' },
    { id: 'megalodon', island: 'nusantara', name: 'Megalodon Matriks', emoji: '🦈', rarity: 'Diamond', rColor: '#38bdf8', weight: 10, points: 350, timeSec: 16, desc: 'Hiu purba berlian penguasa Matriks 2026!' },
    { id: 'leviathan', island: 'nusantara', name: 'Leviathan Konstitusi', emoji: '🐳', rarity: 'Rose', rColor: '#fb7185', weight: 6, points: 440, timeSec: 15, desc: 'Makhluk samudra Rose legendaris penjaga NKRI!' },
    { id: 'naga', island: 'nusantara', name: 'Naga NIP Rose', emoji: '🐉', rarity: 'Rose', rColor: '#fb7185', weight: 4, points: 520, timeSec: 15, desc: 'Ikan mitos tier Rose paling langka untuk Master SKD!' }
  ];

  function rollFishByIsland(islandId, luck, timingQuality) {
    const localPool = FISH_SPECIES.filter(f => f.island === (islandId || 'teluk'));
    const pool = localPool.length > 0 ? localPool : FISH_SPECIES;
    const bonusLuck = Math.min(luck || 0, 18);

    // Roblox Precision Timing Effect:
    // - 'perfect' => Ikan bagus! Peluang Gold/Diamond/Rose melonjak tajam, Bronze hampir 0!
    // - 'miss'    => Ikan biasa aja! Hanya ikan Bronze/Silver/paling umum di pulau itu!
    const weighted = pool.map(f => {
      let w = f.weight;
      if (timingQuality === 'perfect') {
        if (f.rarity === 'Bronze') w = Math.max(1, w * 0.08);
        else if (f.rarity === 'Silver') w = w * 0.45;
        else if (f.rarity === 'Gold') w = w * 3.1 + bonusLuck * 1.6;
        else if (f.rarity === 'Diamond') w = w * 3.8 + bonusLuck * 1.8;
        else if (f.rarity === 'Rose') w = w * 4.4 + bonusLuck * 1.5;
      } else if (timingQuality === 'miss') {
        if (f.rarity === 'Bronze') w = w * 3.6;
        else if (f.rarity === 'Silver') w = w * 2.2;
        else if (f.rarity === 'Gold') w = islandId === 'nusantara' ? w * 3.0 : Math.max(0.5, w * 0.1);
        else if (f.rarity === 'Diamond') w = 0;
        else if (f.rarity === 'Rose') w = 0;
      } else {
        if (f.rarity === 'Gold') w += bonusLuck * 1.1;
        if (f.rarity === 'Diamond') w += bonusLuck * 1.0;
        if (f.rarity === 'Rose') w += bonusLuck * 0.75;
      }
      return { fish: f, w };
    });

    const total = weighted.reduce((s, x) => s + x.w, 0);
    if (total <= 0) return pool[0];
    let r = Math.random() * total;
    for (const item of weighted) {
      r -= item.w;
      if (r <= 0) return item.fish;
    }
    return pool[0];
  }

  function rollFish(streak) {
    return rollFishByIsland('teluk', streak);
  }

  // Classify our 110 pure CPNS SKD questions into Difficulty Tiers 1..4
  // Tier 1 = Dasar/Pendek, Tier 2 = Menengah, Tier 3 = Sulit/HOTS, Tier 4 = Ekstrem HOTS
  function getQuestionTier(q) {
    if (!q) return 1;
    let score = 0;
    const len = (q.question || '').length;
    if (len >= 210) score += 3;
    else if (len >= 150) score += 2;
    else if (len >= 105) score += 1;

    const st = (q.subtopic || '').toLowerCase();
    if (q.figureSvg || st.includes('matriks') || st.includes('analitis') || st.includes('induktif')) score += 2;
    else if (st.includes('silogisme') || st.includes('cerita') || st.includes('perbandingan') || st.includes('tik') || st.includes('radikalisme')) score += 1;

    if (score <= 1) return 1;
    if (score === 2) return 2;
    if (score === 3) return 3;
    return 4;
  }

  function pickQuestionByTier(allQuestions, targetTier, catFilter, usedIds) {
    const used = usedIds || [];
    const basePool = allQuestions.filter(q => !catFilter || catFilter === 'ALL' || q.category === catFilter);
    // Prefer exact tier first, then ±1 adjacent tier, then full category pool
    const tryPools = [
      basePool.filter(q => getQuestionTier(q) === targetTier && !used.includes(q.id)),
      basePool.filter(q => Math.abs(getQuestionTier(q) - targetTier) <= 1 && !used.includes(q.id)),
      basePool.filter(q => !used.includes(q.id)),
      basePool.filter(q => getQuestionTier(q) === targetTier),
      basePool
    ];
    for (const p of tryPools) {
      if (p.length > 0) return p[randInt(0, p.length - 1)];
    }
    return allQuestions[0];
  }

  function pickQuestionByTiming(allQuestions, islandTier, catFilter, usedIds, timingQuality) {
    const used = usedIds || [];
    const basePool = allQuestions.filter(q => !catFilter || catFilter === 'ALL' || q.category === catFilter);
    let wantDiff = null;
    if (timingQuality === 'perfect') {
      // PERFECT => Soal bagus & nyaman (75% Pemula Normal, 25% Medium!)
      wantDiff = Math.random() < 0.75 ? 'pemula' : 'medium';
    } else if (timingQuality === 'miss') {
      // MISS => Kemungkinan besar soal SUSAH (80% Hard HOTS, 20% Medium!)
      wantDiff = Math.random() < 0.8 ? 'hard' : 'medium';
    }
    if (wantDiff) {
      const freshMatch = basePool.filter(q => (q.difficulty || 'medium') === wantDiff && !used.includes(q.id));
      if (freshMatch.length > 0) return freshMatch[randInt(0, freshMatch.length - 1)];
      const anyMatch = basePool.filter(q => (q.difficulty || 'medium') === wantDiff);
      if (anyMatch.length > 0) return anyMatch[randInt(0, anyMatch.length - 1)];
    }
    return pickQuestionByTier(allQuestions, islandTier || 1, catFilter, usedIds);
  }

  // ==================== 16 PERMATA & FOSIL 3D (TAMBANG PERMATA SKD RPG!) ====================
  const ORE_SPECIES = [
    // Gua 1: Gua Batu Pemula (4 permata)
    { id: 'batu_bara', cave: 'gua_batu', name: 'Batu Bara Semangat', emoji: '🪨', rarity: 'Bronze', rColor: '#e59a5c', weight: 34, points: 38, sellVal: 18, timeSec: 25, desc: 'Bahan bakar belajar SKD setiap pagi!' },
    { id: 'tembaga_uud', cave: 'gua_batu', name: 'Bijih Tembaga UUD', emoji: '🟠', rarity: 'Bronze', rColor: '#e59a5c', weight: 28, points: 46, sellVal: 22, timeSec: 25, desc: 'Logam kokoh pondasi Empat Konsensus.' },
    { id: 'perak_eyd', cave: 'gua_batu', name: 'Kristal Perak EYD V', emoji: '⚪', rarity: 'Silver', rColor: '#e2e8f0', weight: 18, points: 68, sellVal: 36, timeSec: 23, desc: 'Mengilap rapi bebas typo kata tidak baku!' },
    { id: 'topaz_twk', cave: 'gua_batu', name: 'Topaz Emas TWK', emoji: '🟡', rarity: 'Gold', rColor: '#facc15', weight: 8, points: 120, sellVal: 68, timeSec: 21, desc: 'Permata emas pertama penjaga Gua Batu!' },

    // Gua 2: Gua Kristal Biru (4 permata)
    { id: 'kuarsa_tiu', cave: 'gua_kristal', name: 'Kuarsa Deret Angka', emoji: '🔷', rarity: 'Silver', rColor: '#e2e8f0', weight: 26, points: 86, sellVal: 46, timeSec: 22, desc: 'Pola kristalnya serapi barisan aritmatika!' },
    { id: 'kecubung_logika', cave: 'gua_kristal', name: 'Kecubung Silogisme', emoji: '🟣', rarity: 'Silver', rColor: '#e2e8f0', weight: 22, points: 98, sellVal: 54, timeSec: 21, desc: 'Ungu jernih tajam membedah premis!' },
    { id: 'safir_cat', cave: 'gua_kristal', name: 'Safir Kilat CAT', emoji: '🔵', rarity: 'Gold', rColor: '#facc15', weight: 14, points: 145, sellVal: 86, timeSec: 20, desc: 'Permata biru mulia penakluk timer 100 menit!' },
    { id: 'berlian_matriks', cave: 'gua_kristal', name: 'Berlian Matriks 2026', emoji: '💎', rarity: 'Diamond', rColor: '#38bdf8', weight: 7, points: 215, sellVal: 145, timeSec: 19, desc: 'Berlian 9 sisi khusus Penalaran Matriks 2026!' },

    // Gua 3: Kawah Magma HOTS (4 permata)
    { id: 'obsidian_tkp', cave: 'kawah_magma', name: 'Obsidian Poin 5', emoji: '🖤', rarity: 'Gold', rColor: '#facc15', weight: 24, points: 160, sellVal: 96, timeSec: 19, desc: 'Terbentuk dari keteguhan sikap ASN BerAKHLAK!' },
    { id: 'rubi_integritas', cave: 'kawah_magma', name: 'Rubi Integritas KPK', emoji: '❤️', rarity: 'Gold', rColor: '#facc15', weight: 18, points: 185, sellVal: 112, timeSec: 18, desc: 'Merah menyala simbol kejujuran tanpa kompromi!' },
    { id: 'zamrud_berakhlak', cave: 'kawah_magma', name: 'Zamrud BerAKHLAK', emoji: '💚', rarity: 'Diamond', rColor: '#38bdf8', weight: 10, points: 260, sellVal: 175, timeSec: 17, desc: 'Zamrud murni berlian untuk calon ASN teladan!' },
    { id: 'meteor_rose', cave: 'kawah_magma', name: 'Meteor Rose Passing Grade', emoji: '☄️', rarity: 'Rose', rColor: '#fb7185', weight: 5, points: 350, sellVal: 245, timeSec: 16, desc: 'Batu meteorit Rose super langka dari Kawah Magma!' },

    // Gua 4: Inti Nusantara Mythic (4 permata)
    { id: 'emas_nusantara', cave: 'inti_garuda', name: 'Batangan Emas Nusantara', emoji: '🥇', rarity: 'Gold', rColor: '#facc15', weight: 22, points: 205, sellVal: 130, timeSec: 18, desc: 'Emas murni 24 karat dari inti bumi Nusantara!' },
    { id: 'fosil_garuda', cave: 'inti_garuda', name: 'Fosil Sayap Garuda', emoji: '🦅', rarity: 'Diamond', rColor: '#38bdf8', weight: 15, points: 310, sellVal: 210, timeSec: 17, desc: 'Relik berlian berkilau penjaga kedaulatan NKRI!' },
    { id: 'kristal_nip', cave: 'inti_garuda', name: 'Kristal NIP 2026 Rose', emoji: '🌹', rarity: 'Rose', rColor: '#fb7185', weight: 8, points: 430, sellVal: 295, timeSec: 16, desc: 'Kristal Rose mitos impian setiap pejuang CPNS!' },
    { id: 'hati_pancasila', cave: 'inti_garuda', name: 'Permata Bintang Garuda', emoji: '👑', rarity: 'Rose', rColor: '#fb7185', weight: 4, points: 540, sellVal: 360, timeSec: 15, desc: 'Harta karun terdalam & termahal di Tambang SKD 2026!' }
  ];

  function renderOre3DSVG(ore, size) {
    if (!ore) return '';
    const t = FISH_TIERS[ore.rarity] || FISH_TIERS.Bronze;
    const sz = size || 88;
    const INK = '#141418';
    const isRare = ore.rarity === 'Diamond' || ore.rarity === 'Rose';
    const aura = isRare
      ? `<circle cx="60" cy="60" r="50" fill="${t.color}" opacity="0.24" class="avatar-aura-pulse"/>
         <circle cx="60" cy="60" r="44" fill="none" stroke="${t.hi}" stroke-width="2" stroke-dasharray="8 6" class="aura-spin-slow"/>`
      : '';
    let shape = '';
    if (ore.id === 'fosil_garuda' || ore.id === 'hati_pancasila') {
      // Bentuk Mahkota/Bintang Kristal Mythic!
      shape = `
        <polygon points="60,10 76,38 108,42 84,66 90,102 60,84 30,102 36,66 12,42 44,38" fill="${t.color}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="60,22 70,42 92,45 76,62 80,86 60,74 40,86 44,62 28,45 50,42" fill="${t.hi}" opacity="0.72"/>
        <polygon points="60,36 72,56 60,76 48,56" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
      `;
    } else if (ore.rarity === 'Rose' || ore.rarity === 'Diamond') {
      // Kristal Berlian Multi-Faset Tajam!
      shape = `
        <polygon points="60,10 98,38 86,98 60,112 34,98 22,38" fill="${t.color}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="60,10 98,38 60,52 22,38" fill="${t.hi}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="60,52 98,38 86,98 60,112" fill="${t.lo}" opacity="0.55"/>
        <polygon points="60,20 76,36 60,48 44,36" fill="#ffffff" opacity="0.8"/>
      `;
    } else if (ore.rarity === 'Gold') {
      // Bongkahan Emas / Permata Heksagonal!
      shape = `
        <polygon points="34,20 86,20 104,54 84,96 36,96 16,54" fill="${t.color}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="44,32 76,32 88,54 74,82 46,82 32,54" fill="${t.hi}" stroke="${INK}" stroke-width="2"/>
        <polygon points="42,36 64,36 52,58" fill="#ffffff" opacity="0.72"/>
      `;
    } else {
      // Bongkahan Batu Bijih & Kristal Dasar
      shape = `
        <polygon points="24,42 52,18 92,28 104,64 82,98 34,96 16,72" fill="#475569" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="48,24 66,44 52,66 32,52" fill="${t.color}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="74,40 94,54 82,78 62,64" fill="${t.hi}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="48" cy="40" r="4" fill="#ffffff" opacity="0.8"/>
      `;
    }
    const spark = ore.rarity !== 'Bronze'
      ? `<polygon points="18,22 21,28 27,30 21,32 18,38 15,32 9,30 15,28" fill="#fef08a" stroke="${INK}" stroke-width="1" class="aura-twinkle-1"/>
         <polygon points="102,18 105,24 111,26 105,28 102,34 99,28 93,26 99,24" fill="#ffffff" stroke="${INK}" stroke-width="1" class="aura-twinkle-2"/>`
      : '';
    return `<svg viewBox="0 0 120 120" width="${sz}" height="${sz}" class="ore-3d-svg" aria-hidden="true">${aura}${shape}${spark}</svg>`;
  }

  function rollOreByCave(caveId, luck, timingQuality) {
    const localPool = ORE_SPECIES.filter(o => o.cave === (caveId || 'gua_batu'));
    const pool = localPool.length > 0 ? localPool : ORE_SPECIES;
    const bonusLuck = Math.min(luck || 0, 18);
    const weighted = pool.map(o => {
      let w = o.weight;
      if (timingQuality === 'perfect') {
        if (o.rarity === 'Bronze') w = Math.max(1, w * 0.08);
        else if (o.rarity === 'Silver') w = w * 0.45;
        else if (o.rarity === 'Gold') w = w * 3.1 + bonusLuck * 1.6;
        else if (o.rarity === 'Diamond') w = w * 3.8 + bonusLuck * 1.8;
        else if (o.rarity === 'Rose') w = w * 4.5 + bonusLuck * 1.6;
      } else if (timingQuality === 'miss') {
        if (o.rarity === 'Bronze') w = w * 3.6;
        else if (o.rarity === 'Silver') w = w * 2.3;
        else if (o.rarity === 'Gold') w = caveId === 'inti_garuda' ? w * 3.0 : Math.max(0.6, w * 0.12);
        else w = 0;
      } else {
        if (o.rarity === 'Gold') w += bonusLuck * 1.1;
        if (o.rarity === 'Diamond') w += bonusLuck * 1.0;
        if (o.rarity === 'Rose') w += bonusLuck * 0.8;
      }
      return { ore: o, w };
    });
    const total = weighted.reduce((s, x) => s + x.w, 0);
    if (total <= 0) return pool[0];
    let r = Math.random() * total;
    for (const item of weighted) {
      r -= item.w;
      if (r <= 0) return item.ore;
    }
    return pool[0];
  }

  window.CPNS.MiniGames = {
    TRAP_CARDS,
    TYPO_CASES,
    TKP5_DUELS,
    MEMORY_DECKS,
    BOSS_ROSTER,
    LOGIC_CASES,
    FISH_TIERS,
    FISH_SPECIES,
    ORE_SPECIES,
    renderFish3DSVG,
    renderOre3DSVG,
    generateMathQuestion,
    generateMatrixPuzzle,
    createMemoryBoard,
    bossAvatarSVG,
    rollFish,
    rollFishByIsland,
    rollOreByCave,
    getQuestionTier,
    pickQuestionByTier,
    pickQuestionByTiming,
    tileSVG,
    shuffle,
    randInt
  };
})();
