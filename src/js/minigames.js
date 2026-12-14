window.CPNS = window.CPNS || {};

(function () {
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
      // Pecahan istimewa %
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
      // Selisih kuadrat a^2 - b^2
      const diff = randInt(1, 5) * 5;
      const b = randInt(1, 7) * 5;
      const a = b + diff;
      const ans = (a + b) * (a - b);
      const pack = makeNumericOptions(ans, [-200, -100, -50, 50, 100, 200, 150, -150]);
      return { tag: 'Aljabar Cepat', prompt: `${a}² − ${b}² = ?`, ...pack };
    }

    if (mode === 2) {
      // Deret Angka (Aritmatika / Bertingkat / Geometri / Fibonacci)
      const sub = randInt(0, 3);
      let seq = [], ans = 0;
      if (sub === 0) {
        const start = randInt(2, 18);
        const step = randInt(3, 11);
        for (let i = 0; i < 5; i++) seq.push(start + i * step);
        ans = start + 5 * step;
      } else if (sub === 1) {
        // Bertingkat +d, +2d, +3d...
        const start = randInt(2, 12);
        const d = randInt(2, 4);
        let cur = start;
        seq.push(cur);
        for (let i = 1; i <= 4; i++) { cur += i * d; seq.push(cur); }
        ans = cur + 5 * d;
      } else if (sub === 2) {
        // ×2 + k
        const start = randInt(1, 4);
        const k = randInt(1, 3);
        let cur = start;
        seq.push(cur);
        for (let i = 0; i < 4; i++) { cur = cur * 2 + k; seq.push(cur); }
        ans = cur * 2 + k;
      } else {
        // Fibonacci
        const a = randInt(1, 5), b = randInt(2, 7);
        seq = [a, b, a + b, a + 2 * b, 2 * a + 3 * b];
        ans = seq[3] + seq[4];
      }
      const pack = makeNumericOptions(ans, [-8, -4, -2, -1, 1, 2, 4, 8]);
      return { tag: 'Deret Angka', prompt: `${seq.join(', ')}, ...`, ...pack };
    }

    if (mode === 3) {
      // Distributif cepat: k*a + k*b
      const k = randInt(6, 18);
      const sumTarget = [20, 30, 40, 50, 100][randInt(0, 4)];
      const a = randInt(4, sumTarget - 4);
      const b = sumTarget - a;
      const ans = k * sumTarget;
      const pack = makeNumericOptions(ans, [-k * 5, -k * 2, k * 2, k * 5, -50, 50, -100, 100]);
      return { tag: 'Hitung Cepat', prompt: `(${k} × ${a}) + (${k} × ${b}) = ?`, ...pack };
    }

    // Perbandingan Kuantitatif P vs Q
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

    const inner = `<g transform="rotate(${rotDeg || 0} 32 32)">${shapeSvg}${dotsSvg}</g>`;
    return inner;
  }

  function tileSVG(cell) {
    return `<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="13" fill="#23232c" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
      ${drawCellItem(cell.shape, cell.color.hex, cell.dots, cell.rot)}
    </svg>`;
  }

  function generateMatrixPuzzle(level) {
    // Latin square permutation for shapes and colors (every row & col has all 3!)
    const shapeOrder = shuffle(MATRIX_SHAPES);
    const colorOrder = shuffle(MATRIX_COLORS);
    const shiftShape = randInt(0, 1) ? 1 : 2;
    const shiftColor = shiftShape === 1 ? 2 : 1; // Ensure color & shape don't lock together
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

    // Render 3x3 SVG board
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

  window.CPNS.MiniGames = {
    TRAP_CARDS,
    generateMathQuestion,
    generateMatrixPuzzle,
    tileSVG,
    shuffle
  };
})();
