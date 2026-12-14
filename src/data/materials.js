window.CPNS = window.CPNS || {};

window.CPNS.SYLLABUS_2026 = {
  regulation: 'Kepmen PANRB No. 674 Tahun 2026',
  totalQuestions: 110,
  durationMinutes: 100,
  maxScore: 550,
  thresholds: {
    TWK: { count: 30, pass: 65, max: 150, label: 'Tes Wawasan Kebangsaan' },
    TIU: { count: 35, pass: 80, max: 175, label: 'Tes Intelegensia Umum' },
    TKP: { count: 45, pass: 166, max: 225, label: 'Tes Karakteristik Pribadi' }
  },
  changes2026: [
    { cat: 'TWK', text: 'Pilar Negara diperbarui menjadi Empat Konsensus Kebangsaan; Bahasa Negara menjadi Bahasa Indonesia.' },
    { cat: 'TIU', text: 'Verbal: Analogi diganti Penalaran Induktif (bersama Silogisme & Analitis). Figural: Ketidaksamaan diganti Penalaran Matriks (bersama Serial & Analogi).' },
    { cat: 'TKP', text: 'Teknologi Informasi diperbarui menjadi Adaptasi terhadap Perkembangan TIK.' }
  ]
};

window.CPNS.STUDY_MATERIALS = [
  // ==================== TWK (7 MODUL LENGKAP) ====================
  {
    id: 'mat-twk-1',
    category: 'TWK',
    number: '01',
    title: 'Nasionalisme & Linimasa Sejarah Kebangsaan',
    duration: '8 mnt',
    summary: 'Semangat kebangsaan, tonggak pergerakan nasional (1908–1957), Wawasan Nusantara, serta pembedaan nasionalisme vs chauvinisme.',
    keyPoints: [
      'Linimasa Pergerakan Nasional Wajib Hafal: Budi Utomo (20 Mei 1908 — dr. Soetomo, Hari Kebangkitan Nasional) → Sarekat Islam (1911) → Indische Partij (25 Des 1912 — Tiga Serangkai, partai politik pertama bertujuan kemerdekaan terbuka semua golongan) → Sumpah Pemuda / Kongres Pemuda II (28 Okt 1928 — peleburan identitas kedaerahan jadi satu bangsa).',
      'Menjelang Proklamasi: Sidang BPUPKI I (29 Mei–1 Juni 1945: merumuskan Dasar Negara — Yamin, Soepomo, Soekarno) → Piagam Jakarta (22 Juni 1945 — Panitia Sembilan) → Sidang BPUPKI II (10–17 Juli 1945: Rancangan UUD) → PPKI dibentuk (7 Agt 1945) → Rengasdengklok (16 Agt 1945: desakan golongan muda agar proklamasi lepas dari Jepang) → Proklamasi (17 Agt 1945) → Sidang PPKI I (18 Agt 1945: sahkan UUD 1945, pilih Soekarno-Hatta, bentuk KNIP).',
      'Deklarasi Djuanda (13 Desember 1957): Melahirkan konsep Negara Kepulauan (Archipelagic State) — laut di antara pulau-pulau Indonesia adalah pemersatu wilayah NKRI, bukan pemisah (diakui internasional lewat UNCLOS 1982).',
      'Istilah Penting: Nasionalisme (cinta bangsa & mendahulukan kepentingan negara), Patriotisme (rela berkorban demi bangsa), Chauvinisme (nasionalisme sempit/merendahkan bangsa lain — HARUS DIHINDARI), Primordialisme (fanatisme ikatan daerah/suku/golongan sejak lahir).'
    ],
    example: {
      q: 'Mengapa golongan muda membawa Soekarno-Hatta ke Rengasdengklok pada 16 Agustus 1945?',
      a: 'Agar proklamasi kemerdekaan segera dilaksanakan atas kekuatan bangsa Indonesia sendiri dan terbebas dari pengaruh/hadiah Jepang (PPKI).'
    },
    tips: 'Pada soal penalaran TWK Nasionalisme, hindari opsi yang bernada anti-asing berlebihan (chauvinisme). Pilih opsi yang cinta tanah air, bangga produk lokal, dan menjaga persatuan.'
  },
  {
    id: 'mat-twk-2',
    category: 'TWK',
    number: '02',
    title: 'Integritas, Antikorupsi & ASN BerAKHLAK',
    duration: '7 mnt',
    summary: '9 Nilai Integritas KPK, jenis-jenis tindak pidana korupsi, pencegahan konflik kepentingan, dan Core Values ASN BerAKHLAK (UU 20/2023).',
    keyPoints: [
      '9 Nilai Integritas KPK ("Jumat Bersepeda KK"): (1) Nilai Inti: Jujur, Disiplin, Tanggung Jawab; (2) Nilai Sikap: Adil, Berani, Peduli; (3) Nilai Etos Kerja: Kerja Keras, Mandiri, Sederhana.',
      '7 Kelompok Tindak Pidana Korupsi (UU 31/1999 jo. UU 20/2001): Kerugian keuangan negara, Suap-menyuap (ada kesepakatan transaksional), Penggelapan dalam jabatan, Pemerasan, Perbuatan curang, Benturan kepentingan dalam pengadaan, dan Gratifikasi.',
      'Aturan Gratifikasi: Pemberian terkait jabatan dianggap suap KECUALI penerima melaporkannya ke KPK paling lambat 30 hari kerja sejak diterima (Pasal 12C UU Tipikor).',
      'Core Values ASN BerAKHLAK (Pasal 4 UU No. 20 Tahun 2023 tentang ASN): Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.',
      'Benturan Kepentingan (Conflict of Interest): Jika ada relasi keluarga/bisnis dalam tender atau layanan, ASN wajib melaporkan secara tertulis ke atasan dan mengundurkan diri dari proses keputusan.'
    ],
    example: {
      q: 'Seorang panitia lelang mendapati peserta tender adalah perusahaan milik saudara kandungnya. Apa tindakan berintegritas tertinggi?',
      a: 'Mendeklarasikan benturan kepentingan secara resmi kepada atasan dan menarik diri dari tim evaluasi tender tersebut.'
    },
    tips: 'Bedakan "Integritas" (jujur, taat aturan, berani tolak suap meski tidak diawasi) dengan "Bela Negara" (rela berkorban menjaga kedaulatan/keselamatan bangsa).'
  },
  {
    id: 'mat-twk-3',
    category: 'TWK',
    number: '03',
    title: 'Bela Negara & Sistem Pertahanan (Sishankamrata)',
    duration: '6 mnt',
    summary: 'Dasar hukum bela negara, 5 nilai dasar bela negara, 4 jalur implementasi (UU 3/2002), Sishankamrata, dan ancaman nonmiliter era digital.',
    keyPoints: [
      'Dasar Hukum: Pasal 27 ayat (3) UUD 1945 ("Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara") & Pasal 30 ayat (1)–(2) UUD 1945.',
      'Sishankamrata (Pasal 30 ayat 2): TNI & Polri = Kekuatan Utama; Rakyat = Kekuatan Pendukung.',
      '4 Jalur Bela Negara (UU No. 3 Tahun 2002 Pasal 9): (1) Pendidikan Kewarganegaraan, (2) Pelatihan dasar kemiliteran secara wajib, (3) Pengabdian sebagai prajurit TNI, (4) Pengabdian sesuai dengan profesi (paling sering keluar di soal!).',
      '5 Nilai Dasar Bela Negara: Cinta tanah air, Sadar berbangsa & bernegara, Setia pada Pancasila sebagai ideologi negara, Rela berkorban untuk bangsa & negara, serta Memiliki kemampuan awal bela negara.',
      'Ancaman Nonmiliter Modern: Serangan siber, penyebaran hoaks & polarisasi SARA (dimensi ideologi/sosbud), narkotika, pencurian ikan (illegal fishing), dan radikalisme digital.'
    ],
    example: {
      q: 'Guru yang sukarela mengajar di wilayah 3T atau tenaga medis yang turun menangani wabah di pedalaman termasuk jalur bela negara apa?',
      a: 'Pengabdian sesuai dengan profesi (UU No. 3 Tahun 2002 Pasal 9 ayat 2 huruf d).'
    },
    tips: 'Jangan terkecoh mengira bela negara hanya soal militer! Melawan hoaks, taat pajak, dan mengabdi lewat profesi adalah wujud bela negara nonfisik.'
  },
  {
    id: 'mat-twk-4',
    category: 'TWK',
    number: '04',
    title: 'Empat Konsensus: Pancasila & Pengamalannya',
    duration: '8 mnt',
    summary: 'Kedudukan Pancasila, ideologi terbuka (3 dimensi), serta pembedaan butir pengamalan Sila 1 hingga Sila 5 dalam soal studi kasus.',
    keyPoints: [
      'Kedudukan Pancasila: (1) Dasar Negara / Sumber segala sumber hukum (UU 12/2011 Pasal 2), (2) Pandangan Hidup Bangsa (Way of Life), (3) Ideologi Terbuka, (4) Perjanjian Luhur Bangsa.',
      '3 Dimensi Ideologi Terbuka (Alfian): Idealis (cita-cita luhur), Normatif (dijabarkan dalam UUD & peraturan), Realistis (mencerminkan kenyataan hidup yang tumbuh di masyarakat).',
      'Kunci Membedakan Kasus Sila 1–5 di Soal TWK:',
      '• Sila 1 (Ketuhanan): Kebebasan beribadah, toleransi antarumat beragama, tidak memaksakan agama.',
      '• Sila 2 (Kemanusiaan): Persamaan derajat/HAM, tenggang rasa, anti-perundungan/diskriminasi, aksi kemanusiaan universal (membantu korban bencana termasuk di luar negeri).',
      '• Sila 3 (Persatuan): Cinta tanah air, rela berkorban untuk bangsa, bangga produk/budaya Indonesia, menjaga keutuhan NKRI & Bhinneka Tunggal Ika.',
      '• Sila 4 (Kerakyatan): Musyawarah mufakat, menghargai pendapat berbeda, tidak memaksakan kehendak, melaksanakan hasil keputusan bersama dengan tanggung jawab.',
      '• Sila 5 (Keadilan Sosial): Menjaga keseimbangan hak & kewajiban, adil tidak pilih kasih, tidak bergaya hidup mewah/boros, menghargai karya orang lain, menolak penyalahgunaan wewenang yang merugikan kepentingan umum.'
    ],
    example: {
      q: 'Bedakan: "Menggalang dana untuk korban gempa di negara sahabat" vs "Mengutamakan produk UMKM dalam negeri". Sila ke berapa masing-masing?',
      a: 'Korban gempa lintas negara = Sila ke-2 (kemanusiaan universal). Mengutamakan produk dalam negeri = Sila ke-3 (cinta tanah air/persatuan).'
    },
    tips: 'Sering tertukar antara Sila 2 vs Sila 5! Ingat: Sila 2 fokus pada "martabat/HAM/empati manusia", sedangkan Sila 5 fokus pada "keadilan distribusi, hak vs kewajiban, hidup sederhana, & kepentingan umum".'
  },
  {
    id: 'mat-twk-5',
    category: 'TWK',
    number: '05',
    title: 'Empat Konsensus: UUD 1945 & Lembaga Negara',
    duration: '10 mnt',
    summary: '4 kali Amandemen UUD 1945, pasal-pasal krusial wajib hafal, serta tabel lengkap wewenang MPR, DPR, DPD, Presiden, MA, MK, KY, dan BPK.',
    keyPoints: [
      '4 Kali Amandemen UUD 1945: I (1999 — batasi kekuasaan Presiden maks 2 periode), II (2000 — Pemda, DPR, HAM Pasal 28A–J, Hankam), III (2001 — bentuk DPD, MK, KY, pemilu Presiden langsung), IV (2002 — hapus DPA, pendidikan min 20% APBN/APBD, perekonomian).',
      'Pasal Wajib Hafal: Pasal 1(3) Negara Hukum; Pasal 7 Presiden 5 tahun maks 2 periode; Pasal 8(3) Triumvirat (Menlu, Mendagri, Menhan); Pasal 14(1) Grasi & Rehabilitasi → MA (GR-MA); Pasal 14(2) Amnesti & Abolisi → DPR (AA-DPR); Pasal 20A(2) Hak DPR: Interpelasi (minta keterangan), Angket (penyelidikan), Menyatakan Pendapat; Pasal 31(4) Anggaran pendidikan minimal 20%; Pasal 33(3) Bumi/air/kekayaan alam dikuasai negara untuk kemakmuran rakyat; Pasal 37(5) Bentuk NKRI tidak dapat diubah.',
      'Wewenang Lembaga Yudikatif: (1) MA (Pasal 24A): Kasasi & uji peraturan di bawah UU terhadap UU; (2) MK (Pasal 24C): Uji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran parpol, sengketa hasil pemilu, serta wajib memutus pendapat DPR soal pemakzulan Presiden; (3) KY (Pasal 24B): Mengusulkan pengangkatan hakim agung & menjaga kehormatan/kode etik hakim.',
      'Lembaga Lainnya: MPR (ubah & tetapkan UUD, lantik Presiden/Wapres); DPD (ajukan & ikut bahas RUU terkait otonomi daerah); BPK (Pasal 23E — memeriksa pengelolaan & tanggung jawab keuangan negara, hasil diserahkan ke DPR, DPD, DPRD).'
    ],
    example: {
      q: 'Jika sebuah Peraturan Pemerintah (PP) diduga bertentangan dengan Undang-Undang, lembaga manakah yang berwenang mengujinya?',
      a: 'Mahkamah Agung (MA) sesuai Pasal 24A ayat (1). Ingat: UU vs UUD → MK; Peraturan di bawah UU vs UU → MA.'
    },
    tips: 'Hafalkan 3 pasangan cepat: GR-MA (Grasi/Rehabilitasi-MA), AA-DPR (Amnesti/Abolisi-DPR), MK-UU (Uji UU ke UUD), MA-Bawah UU.'
  },
  {
    id: 'mat-twk-6',
    category: 'TWK',
    number: '06',
    title: 'Empat Konsensus: NKRI & Bhinneka Tunggal Ika',
    duration: '7 mnt',
    summary: 'Asas otonomi daerah (6 urusan absolut pusat), konsep negara kesatuan, sejarah Kitab Sutasoma, serta ancaman terhadap kebinekaan.',
    keyPoints: [
      'NKRI & Desentralisasi (UU No. 23 Tahun 2014): Indonesia negara kesatuan berbentuk republik dengan asas Desentralisasi (otonomi daerah), Dekonsentrasi (pelimpahan wewenang pusat ke gubernur sebagai wakil pusat), dan Tugas Pembantuan.',
      '6 Urusan Pemerintahan Absolut Pusat (Pasal 10 UU 23/2014 — "PO-PER-KE-YUS-MON-AG"): Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & Fiskal Nasional, dan Agama.',
      'Bhinneka Tunggal Ika: Diambil dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit (awalnya mengajarkan kerukunan umat Hindu Siwa & Buddha). Ditetapkan resmi sebagai semboyan negara pada Lambang Garuda Pancasila (PP No. 66 Tahun 1951 & Pasal 36A UUD 1945).',
      'Sikap Penghambat Kebinekaan: Etnosentrisme (menganggap budaya sendiri paling unggul), Eksklusivisme (menutup diri dari kelompok berbeda), Stereotip/Prasangka, dan Diskriminasi. Lawannya: Inklusivitas, Multikulturalisme, dan Moderasi.'
    ],
    example: {
      q: 'Manakah yang BUKAN termasuk urusan pemerintahan absolut pusat: Agama, Moneter, Pendidikan Dasar, atau Yustisi?',
      a: 'Pendidikan Dasar (termasuk urusan pemerintahan konkuren/wajib pelayanan dasar yang dibagi antara pusat dan daerah).'
    },
    tips: 'Jika soal menanyakan peran ASN di masyarakat majemuk, selalu pilih "ASN sebagai perekat dan pemersatu bangsa" yang memberi pelayanan setara tanpa diskriminasi.'
  },
  {
    id: 'mat-twk-7',
    category: 'TWK',
    number: '07',
    title: 'Bahasa Indonesia (EYD V, Kata Baku & Paragraf)',
    duration: '9 mnt',
    summary: 'Daftar lengkap kata baku EYD V, syarat kalimat efektif, tanda baca (koma, titik dua, huruf kapital/miring), serta teknik cepat ide pokok.',
    keyPoints: [
      'Daftar Kata Baku vs Tidak Baku Sering Keluar (EYD V): apotek (✗ apotik), analisis (✗ analisa), risiko (✗ resiko), aktivitas (✗ aktifitas), efektif (✗ efektip), ekstrem (✗ ekstrim), izin (✗ ijin), sistem (✗ sistim), mengubah (✗ merubah), kualitas (✗ kwalitas), jadwal (✗ jadual), praktik (✗ praktek), nasihat (✗ nasehat), objektif (✗ obyektif), karier (✗ karir), antre (✗ antri), atlet (✗ atlit), hakikat (✗ hakekat), sekadar (✗ sekedar), standar (✗ standart), teknologi (✗ tehnologi), hierarki (✗ hirarki).',
      'Ciri Kalimat Efektif: (1) Punya Subjek & Predikat jelas (JANGAN awali subjek dengan preposisi "Bagi/Di/Dalam/Untuk"); (2) Hemat/tidak pleonasme (✗ "para hadirin sekalian", ✗ "agar supaya", ✗ "sangat indah sekali"); (3) Tidak pakai konjungsi ganda (✗ "Karena... maka", ✗ "Meskipun... tetapi"); (4) Kata kerja transitif seperti "membahas", "mendiskusikan", "mengetahui" TIDAK perlu ditambah "tentang".',
      'Aturan Tanda Koma (,): Dipakai jika anak kalimat mendahului induk kalimat ("Jika rajin berlatih, ia akan lulus"), dipakai sebelum "melainkan/sedangkan/tetapi", dipakai di perincian ≥ 3 unsur sebelum "dan". TIDAK dipakai jika induk kalimat mendahului anak kalimat ("Ia hadir meskipun hujan").',
      'Penulisan Judul EYD V: Kapital di awal setiap kata KECUALI kata tugas (di, ke, dari, dan, yang, dalam, untuk, pada, terhadap, dengan) bila tidak di posisi awal atau akhir judul.',
      'Teknik Ide Pokok & Simpulan Paragraf: Baca kalimat pertama & kalimat terakhir dulu. Ide pokok harus bersifat umum dan menaungi seluruh kalimat penjelas (tidak boleh terlalu sempit atau menambah informasi di luar teks).'
    ],
    example: {
      q: 'Perbaiki kalimat tidak efektif: "Karena kurang persiapan, sehingga peserta itu tidak lolos passing grade."',
      a: 'Hapus salah satu konjungsi: "Karena kurang persiapan, peserta itu tidak lolos passing grade."'
    },
    tips: 'Bedakan awalan "di-" (digabung jika kata kerja pasif: ditulis, diproses) vs kata depan "di" (dipisah jika menunjukkan tempat/waktu: di kantor, di sana, di era digital).'
  },

  // ==================== TIU (3 MODUL LENGKAP) ====================
  {
    id: 'mat-tiu-1',
    category: 'TIU',
    number: '01',
    title: 'Verbal: Silogisme, Penalaran Induktif & Analitis',
    duration: '10 mnt',
    summary: 'Hukum logika deduktif & ekuivalensi, panduan lengkap subtes BARU 2026 Penalaran Induktif, serta teknik tabel cepat Penalaran Analitis.',
    keyPoints: [
      'Rumus Silogisme & Ekuivalensi Wajib Hafal:',
      '• Modus Ponens: P → Q, P ∴ Q. | Modus Tollens: P → Q, ~Q ∴ ~P. | Silogisme Hipotetis: P → Q, Q → R ∴ P → R.',
      '• Ekuivalensi Implikasi: (P → Q) ≡ (~Q → ~P) ≡ (~P ∨ Q). Artinya "Jika rajin maka lulus" sama maknanya dengan "Jika tidak lulus maka tidak rajin" atau "Tidak rajin atau lulus".',
      '• Negasi Kuantor (De Morgan): Negasi "Semua P dan Q" = "Ada/Beberapa (~P atau ~Q)". Negasi "Semua A adalah B" = "Ada A yang bukan B".',
      '• Kuantor Kombinasi: Semua + Semua = Semua; Semua + Sebagian = Sebagian; Sebagian + Sebagian = TIDAK dapat disimpulkan secara pasti.',
      'Penalaran Induktif (KISI-KISI BARU 2026!): Menguji kemampuan menyimpulkan pola dari data/kasus spesifik. 4 tipe soalnya: (1) Generalisasi — pilih simpulan proporsional ("cenderung/umumnya"), HINDARI kata mutlak ("pasti semua/selalu/satu-satunya"); (2) Prediksi Kausal — pola berulang A+B → C; (3) Memperkuat Argumen — beri mekanisme logis penghubung sebab-akibat; (4) Melemahkan Argumen — tunjukkan penyebab alternatif (confounding factor) atau contoh penyangkal.',
      'Penalaran Analitis (Urutan / Posisi / Meja Bundar / Jadwal): Gambar slot langsung di kertas buram, isi syarat yang PASTI terlebih dulu ("Budi di kursi 3"), lalu syarat berpasangan ("Q tepat setelah S"), baru syarat negatif ("Eka bukan di ujung").'
    ],
    example: {
      q: 'Premis: "Jika lulus SKD maka ikut SKB." Apa pernyataan yang ekuivalen (setara maknanya)?',
      a: 'Kontraposisinya (~Q → ~P): "Jika tidak ikut SKB, maka tidak lulus SKD."'
    },
    tips: 'Di soal Silogisme, abaikan asumsi dunia nyata—kebenaran mutlak hanya berasal dari premis soal. Di soal Induktif, curigai opsi dengan kata ekstrem ("semua", "tidak mungkin", "satu-satunya").'
  },
  {
    id: 'mat-tiu-2',
    category: 'TIU',
    number: '02',
    title: 'Numerik: Rumus Cepat, Deret & Soal Cerita',
    duration: '11 mnt',
    summary: 'Tabel pecahan istimewa, aljabar cepat, 6 pola deret angka, perbandingan senilai/berbalik nilai, JKW (berpapasan/menyusul), untung-rugi & peluang.',
    keyPoints: [
      'Tabel Pecahan Istimewa: 12,5% = 1/8; 25% = 1/4; 37,5% = 3/8; 50% = 1/2; 62,5% = 5/8; 75% = 3/4; 87,5% = 7/8; 16,67% = 1/6; 33,33% = 1/3; 66,67% = 2/3; 20% = 1/5; 40% = 2/5.',
      'Aljabar Kilat: a² − b² = (a + b)(a − b); (a + b)² = a² + 2ab + b²; ab + ac = a(b + c).',
      '6 Pola Deret Angka: (1) Tetap (+k / ×k); (2) Bertingkat (+2, +4, +6, +8); (3) Larik 2 / Lompat 1 suku; (4) Larik 3 / Lompat 2 suku; (5) Fibonacci (Un = U(n-1) + U(n-2)); (6) Kuadrat/Kubik ± k (n²±1, n³).',
      'Perbandingan: Senilai (a1/b1 = a2/b2 — jarak vs bensin); Berbalik Nilai (a1×b1 = a2×b2 — jumlah pekerja vs hari). Kerja Bersama 2 pihak: t = (t1 × t2) / (t1 + t2).',
      'Jarak-Kecepatan-Waktu (JKW): J = K × W. Berpapasan (berangkat bersamaan): t = Jarak / (K1 + K2). Menyusul (K2 mengejar K1 yang berangkat duluan): t = Selisih Jarak / (K2 − K1).',
      'Aritmatika Sosial & Statistika: Harga Awal sebelum diskon d% = Harga Akhir / (1 − d%). Untung% = (Jual − Beli)/Beli × 100%. Rata-rata gabungan: Xgab = (n1·X1 + n2·X2) / (n1 + n2).',
      'Peluang & Kombinatorika Dasar: Peluang P(A) = n(A)/n(S); Permutasi (urutan penting, misal ketua-sekretaris): nPr = n!/(n−r)!; Kombinasi (urutan tidak penting, misal jabat tangan/tim): nCr = n!/[r!(n−r)!].'
    ],
    example: {
      q: 'Mobil A (50 km/jam) dan Mobil B (70 km/jam) berjarak 240 km, berangkat bersamaan saling mendekat pukul 08.00. Pukul berapa berpapasan?',
      a: 't = 240 / (50 + 70) = 240 / 120 = 2 jam → berpapasan pukul 10.00.'
    },
    tips: 'Jangan menghitung angka besar sampai selesai jika tidak perlu! Cek angka satuan terakhir (digit belakang) atau lakukan pencoretan pecahan untuk menghemat 30–40 detik per soal.'
  },
  {
    id: 'mat-tiu-3',
    category: 'TIU',
    number: '03',
    title: 'Figural: Serial, Analogi & Penalaran Matriks 2026',
    duration: '8 mnt',
    summary: 'Strategi visual 15 detik untuk Serial Gambar, Analogi Transformasi, serta bedah 4 pola utama Penalaran Matriks 3×3 (baru 2026).',
    keyPoints: [
      'Serial Gambar (Kelanjutan Pola): Pecah per elemen! Lacak (1) Rotasi sudut (45°, 90°, 180° searah/berlawanan jarum jam), (2) Pergerakan titik mengelilingi sisi, (3) Penambahan/pengurangan sisi atau garis (+1/−1), (4) Pergantian isian (kosong ↔ arsir ↔ penuh).',
      'Analogi Gambar (G1 → G2 :: G3 → ?): Identifikasi operasi transformasi seperti tukar luar-dalam, pencerminan horizontal/vertikal, invers warna hitam↔putih, atau penjumlahan sudut bangun.',
      '4 Pola Utama Penalaran Matriks 3×3 (KISI-KISI BARU 2026!):',
      '• Pola 1 — Distribusi Latin Square: Setiap baris & kolom wajib memuat 3 bentuk, 3 warna, dan 3 jumlah elemen berbeda tanpa pengulangan.',
      '• Pola 2 — Penjumlahan / Overlay Garis: Kotak 1 + Kotak 2 digabung menjadi Kotak 3.',
      '• Pola 3 — Eliminasi (XOR): Gabungkan Kotak 1 & Kotak 2, tetapi garis/titik yang muncul di KEDUANYA saling menghilangkan.',
      '• Pola 4 — Rotasi Progresif per Baris/Kolom: Setiap bergeser ke kanan berputar 90° searah jarum jam, tiap turun ke bawah bertambah 1 elemen.'
    ],
    example: {
      q: 'Pada matriks 3×3 berpola Distribusi, baris ke-3 sudah berisi Segitiga Biru dan Lingkaran Oranye. Apa isi kotak ke-3?',
      a: 'Bentuk yang belum ada = Persegi; warna yang belum ada = Ungu → Persegi Ungu.'
    },
    tips: 'Teknik Eliminasi Cepat: Pilih 1 ciri paling mencolok dulu (misal arah panah atau warna), langsung coret 3 opsi yang salah — kamu bisa menghemat banyak waktu di TIU Figural!'
  },

  // ==================== TKP (6 MODUL TERPISAH LENGKAP) ====================
  {
    id: 'mat-tkp-1',
    category: 'TKP',
    number: '01',
    title: 'TKP: Pelayanan Publik',
    duration: '6 mnt',
    summary: 'Memahami standar pelayanan prima, penanganan komplain warga marah, prioritas kelompok rentan, dan penolakan gratifikasi secara santun.',
    keyPoints: [
      'Kata Kunci Poin 5: Ramah, empati, responsif, solutif tanpa melanggar SOP, adil/non-diskriminatif, transparan soal estimasi waktu/biaya, serta ramah kelompok rentan (lansia, penyandang disabilitas, ibu hamil).',
      'Rumus Penanganan Komplain: Tetap tenang (jangan terpancing emosi) → Dengarkan keluhan sampai selesai → Minta maaf atas ketidaknyamanan → Beri solusi konkret/estimasi transparan.',
      'Bedah Poin 5 vs Poin 4: Poin 4 biasanya sudah sopan tetapi PASIF ("menjelaskan prosedur saja" atau "meminta menunggu"). Poin 5 selalu PROAKTIF + SOLUTIF ("membantu mengarahkan/pra-verifikasi/menyediakan pendampingan" tanpa melanggar aturan).',
      'Jebakan Umum (Poin 1–2): Mendahulukan kerabat/teman, menerima uang terima kasih meski ikhlas, atau melanggar SOP demi terlihat baik.'
    ],
    example: {
      q: 'Saat server pusat down 30 menit dan antrean menumpuk, apa beda jawaban Poin 5 vs Poin 4?',
      a: 'Poin 4: Menginformasikan gangguan ke warga dan meminta menunggu. Poin 5: Menginformasikan secara transparan + estimasi waktu + tetap melakukan pra-verifikasi berkas manual agar begitu server pulih proses jauh lebih cepat!'
    },
    tips: 'Prinsip emas Pelayanan Publik: Kepuasan & kemudahan masyarakat adalah prioritas utama, selama 100% tetap dalam koridor SOP dan bebas pungli.'
  },
  {
    id: 'mat-tkp-2',
    category: 'TKP',
    number: '02',
    title: 'TKP: Jejaring Kerja',
    duration: '6 mnt',
    summary: 'Membangun kolaborasi lintas unit, menyelesaikan perbedaan pendapat tim secara konstruktif, dan menjaga solidaritas kerja profesional.',
    keyPoints: [
      'Kata Kunci Poin 5: Proaktif membuka komunikasi, aktif membangun relasi lintas instansi, fokus pada tujuan bersama (win-win solution), terbuka menerima ide rekan yang lebih baik, dan koordinasi terstruktur.',
      'Saat Rekan Tim Kesulitan/Musibah: Poin 5 menggabungkan empati + koordinasi ketua tim + kesediaan membantu membagi beban agar target bersama tercapai (BUKAN mengerjakan diam-diam tanpa koordinasi atau menunda deadline begitu saja).',
      'Bedah Poin 5 vs Poin 4: Poin 4 mau bekerja sama bila diminta atau mengalah agar cepat selesai. Poin 5 aktif menginisiasi dialog terbuka, mendengarkan semua pihak, dan menyepakati pembagian peran yang adil.',
      'Jebakan Umum: Mencampuradukkan ketidaksukaan pribadi dengan permintaan data/koordinasi dinas.'
    ],
    example: {
      q: 'Usulanmu ditolak rapat dan tim memilih ide rekan lain yang lebih realistis. Sikap Poin 5 adalah...',
      a: 'Menerima keputusan kolektif dengan lapang dada dan mendukung penuh pelaksanaannya agar target tim berhasil.'
    },
    tips: 'Dalam Jejaring Kerja, selalu pilih opsi yang memperkuat sinergi tim, saling menghargai, dan menjaga komunikasi tetap profesional.'
  },
  {
    id: 'mat-tkp-3',
    category: 'TKP',
    number: '03',
    title: 'TKP: Sosial Budaya',
    duration: '6 mnt',
    summary: 'Adaptasi di daerah penempatan baru, toleransi aktif di tempat kerja, kecerdasan lintas budaya, dan peran ASN sebagai perekat bangsa.',
    keyPoints: [
      'Kata Kunci Poin 5: Adaptif & rendah hati mempelajari adat setempat, menghormati kearifan lokal, toleransi AKTIF (tindakan nyata), menenangkan konflik SARA dengan bijak, dan menjadi jembatan lintas generasi (senior-junior).',
      'Kecerdasan Lintas Budaya: Tidak mudah tersinggung oleh intonasi/logat bicara daerah yang terdengar keras; tetap fokus pada substansi dan menanggapi dengan hormat.',
      'Bedah Poin 5 vs Poin 4: Poin 4 bersikap toleran pasif ("mengucapkan selamat saja" atau "membiarkan perdebatan mereda sendiri"). Poin 5 melakukan tindakan nyata yang menyejukkan ("menawarkan bertukar jadwal piket hari raya" atau "mengingatkan cek fakta & menjaga kerukunan").',
      'Jebakan Umum: Meminta mutasi karena beda budaya, memaksa orang lain menyesuaikan budaya kita, atau ikut terpancing debat SARA di grup.'
    ],
    example: {
      q: 'Rekan berbeda agama kena jadwal piket tepat di hari raya besarnya. Apa pilihan Poin 5?',
      a: 'Menawarkan diri secara sukarela bertukar jadwal piket agar ia bisa beribadah dan merayakan hari besarnya dengan tenang.'
    },
    tips: 'Ingat fungsi ASN di UU ASN: Perekat dan Pemersatu Bangsa. Pilih opsi yang inklusif, hangat, dan merangkul perbedaan.'
  },
  {
    id: 'mat-tkp-4',
    category: 'TKP',
    number: '04',
    title: 'TKP: Adaptasi terhadap Perkembangan TIK',
    duration: '6 mnt',
    summary: 'Kisi-kisi diperbarui 2026! Transformasi digital kerja, otomatisasi efisien, pemberdayaan rekan senior, keamanan siber, dan perlindungan data pribadi.',
    keyPoints: [
      'Kata Kunci Poin 5: Cepat belajar mandiri teknologi baru, memanfaatkan TIK untuk efisiensi kerja secara akurat lalu membagikannya ke tim, mendampingi rekan senior beradaptasi (empowering), serta disiplin keamanan siber.',
      'Keamanan Siber & Data Pribadi (UU PDP): Tolak tautan phishing + verifikasi kanal resmi + lapor tim IT agar rekan lain aman; simpan data warga di sistem terproteksi + rutin logout di komputer bersama.',
      'Bedah Poin 5 vs Poin 4: Poin 4 memakai teknologi baru hanya untuk diri sendiri atau sekadar menghapus email phishing tanpa melapor. Poin 5 membawa dampak positif ke seluruh unit (berbagi template/panduan, melaporkan ancaman siber ke tim IT, menegur kebocoran data secara privat & cepat).',
      'Jebakan Umum: Mengambil alih selamanya pekerjaan rekan senior yang gagap teknologi (tidak memberdayakan) atau kembali ke cara manual.'
    ],
    example: {
      q: 'Kamu menemukan rumus otomatisasi laporan yang menghemat waktu dari 3 hari menjadi 2 jam. Langkah Poin 5 adalah...',
      a: 'Menguji keakuratannya dulu, menyampaikan ke atasan, lalu membagikan template-nya agar kinerja seluruh unit ikut meningkat.'
    },
    tips: 'Cek dua kata kunci utama di TIK 2026: "Berbagi/Memberdayakan" (untuk inovasi & pendampingan) dan "Aman + Lapor Resmi" (untuk keamanan siber/data).'
  },
  {
    id: 'mat-tkp-5',
    category: 'TKP',
    number: '05',
    title: 'TKP: Profesionalisme',
    duration: '6 mnt',
    summary: 'Skala prioritas saat deadline padat, akuntabilitas saat berbuat salah, netralitas ASN di Pemilu/Pilkada, dan integritas anggaran dinas.',
    keyPoints: [
      'Kata Kunci Poin 5: Fokus & tuntas sesuai target, membuat skala prioritas + komunikasi proaktif ke atasan, berani mengakui kesalahan + langsung membawa revisi, terbuka terhadap kritik (growth mindset), disiplin waktu meski tidak diawasi.',
      'Netralitas ASN: Wajib netral 100% dalam Pemilu/Pilkada—dilarang berkampanye, memasang atribut, maupun memberi like/share/komentar dukungan di media sosial (termasuk memakai akun pribadi/kedua).',
      'Akuntabilitas Keuangan Dinas: Pertanggungjawaban perjalanan dinas harus sesuai bukti pengeluaran sebenarnya (at cost) dan sisa anggaran wajib dikembalikan sesuai ketentuan.',
      'Bedah Poin 5 vs Poin 4: Poin 4 menyelesaikan tugas cepat lalu bersantai atau menunggu ditegur baru memperbaiki salah. Poin 5 melakukan pengecekan ulang (quality control), mendokumentasikan rapi, dan proaktif menyiapkan agenda kerja berikutnya.'
    ],
    example: {
      q: 'Setelah laporan terkirim ke pimpinan, kamu sadar ada salah hitung di satu tabel. Tindakan Poin 5 adalah...',
      a: 'Segera mengakui kekeliruan secara jujur, mengirim revisi yang sudah diperiksa ulang, dan mengevaluasi cara kerja agar tidak terulang.'
    },
    tips: 'Jika ada konflik antara "tugas dinas mendesak" vs "urusan pribadi tidak darurat", profesionalisme selalu menuntut penyelesaian kewajiban dinas terlebih dahulu.'
  },
  {
    id: 'mat-tkp-6',
    category: 'TKP',
    number: '06',
    title: 'TKP: Anti Radikalisme',
    duration: '6 mnt',
    summary: 'Deteksi dini paham intoleran/ekstremis, sikap moderat namun tegas, pemutusan rantai hoaks provokatif, serta pelaporan melalui jalur resmi.',
    keyPoints: [
      'Rumus Emas Poin 5 Anti Radikalisme: Tegas menolak paham anti-Pancasila & kekerasan secara santun + Tidak menyebarkan provokasi + Mengedepankan dialog moderasi/edukasi + Melaporkan indikasi ancaman ke pimpinan/pihak berwenang.',
      'Di Ruang Digital: Jangan ikut berkomentar emosi atau meneruskan unggahan adu domba SARA. Gunakan fitur Report platform dan sebarkan literasi cek fakta serta narasi persatuan.',
      'Bedah Poin 5 vs Poin 4: Poin 4 hanya menjauh/diam/memblokir tanpa melapor padahal ada indikasi penyebaran paham berbahaya di instansi. Poin 5 tetap tenang & elegan, menjaga lingkungan kerja, dan menempuh jalur pembinaan/pelaporan resmi.',
      'Jebakan Umum (Poin 1–3): Main hakim sendiri, mempermalukan di media sosial, mencurigai orang hanya dari penampilan fisik, atau pasif membiarkan penyebaran paham anti-NKRI.'
    ],
    example: {
      q: 'Rekan kerja sering mengirim artikel anti-Pancasila dan ajakan mengganti sistem negara secara paksa di grup kantor. Sikap Poin 5 adalah...',
      a: 'Mengingatkan secara santun soal kesetiaan ASN pada Pancasila & UUD 1945, sekaligus melaporkan ke atasan/pejabat berwenang untuk pembinaan resmi.'
    },
    tips: 'Hindari dua kutub ekstrem: terlalu pasif ("biarkan saja") maupun terlalu reaktif/emosional ("marahi kasar/viralkan"). Poin 5 selalu TEGAS + SANTUN + PROSEDURAL!'
  }
];

window.CPNS.FLASHCARDS = [
  // TWK (14 kartu)
  { id: 'fc-1', cat: 'TWK', front: 'Pasal 14 UUD 1945: Pertimbangan Grasi/Rehabilitasi vs Amnesti/Abolisi?', back: 'GR-MA: Grasi & Rehabilitasi memperhatikan Mahkamah Agung (ayat 1).\nAA-DPR: Amnesti & Abolisi memperhatikan DPR (ayat 2).' },
  { id: 'fc-2', cat: 'TWK', front: 'Siapa pelaksana tugas jika Presiden & Wapres berhalangan tetap bersamaan (Pasal 8 ayat 3)?', back: 'Triumvirat: Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama (maks 30 hari MPR bersidang).' },
  { id: 'fc-3', cat: 'TWK', front: 'Sebutkan 6 Urusan Pemerintahan Absolut Pusat (UU 23/2014)!', back: 'PO-PER-KE-YUS-MON-AG:\nPolitik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & Fiskal Nasional, Agama.' },
  { id: 'fc-4', cat: 'TWK', front: 'Apa saja 9 Nilai Integritas KPK (Jumat Bersepeda KK)?', back: 'Inti: Jujur, Disiplin, Tanggung Jawab\nSikap: Adil, Berani, Peduli\nEtos Kerja: Kerja Keras, Mandiri, Sederhana' },
  { id: 'fc-5', cat: 'TWK', front: 'Beda kewenangan uji peraturan MA (Pasal 24A) vs MK (Pasal 24C)?', back: 'MK: Menguji Undang-Undang terhadap UUD 1945.\nMA: Menguji peraturan di bawah UU (PP, Perpres, Perda) terhadap UU.' },
  { id: 'fc-6', cat: 'TWK', front: 'Sebutkan 7 Core Values ASN BerAKHLAK (UU No. 20 Tahun 2023)!', back: 'Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.' },
  { id: 'fc-7', cat: 'TWK', front: 'Batas waktu pelaporan gratifikasi ke KPK agar tidak dianggap suap?', back: 'Paling lambat 30 hari kerja sejak tanggal gratifikasi diterima (Pasal 12C UU Tipikor).' },
  { id: 'fc-8', cat: 'TWK', front: 'Dalam Sishankamrata (Pasal 30 ayat 2), siapa Kekuatan Utama & Kekuatan Pendukung?', back: 'Kekuatan Utama: TNI dan Polri.\nKekuatan Pendukung: Rakyat.' },
  { id: 'fc-9', cat: 'TWK', front: 'Apa isi Pasal 37 ayat (5) UUD NRI Tahun 1945?', back: 'Khusus mengenai bentuk Negara Kesatuan Republik Indonesia (NKRI) TIDAK dapat dilakukan perubahan.' },
  { id: 'fc-10', cat: 'TWK', front: 'Apa beda 3 hak utama DPR: Interpelasi, Angket, dan Menyatakan Pendapat?', back: 'Interpelasi: Meminta keterangan pemerintah.\nAngket: Melakukan penyelidikan kebijakan strategis.\nMenyatakan Pendapat: Sikap atas kebijakan/kejadian luar biasa.' },
  { id: 'fc-11', cat: 'TWK', front: 'Bentuk baku EYD V dari: apotik, resiko, aktifitas, ekstrim, merubah, ijin, sistim?', back: 'apotek, risiko, aktivitas, ekstrem, mengubah, izin, sistem.' },
  { id: 'fc-12', cat: 'TWK', front: 'Kapan tanda koma (,) dipakai atau TIDAK dipakai antara induk & anak kalimat?', back: 'Anak kalimat di depan → PAKAI koma ("Meski hujan, ia hadir").\nInduk kalimat di depan → TANPA koma ("Ia hadir meski hujan").' },
  { id: 'fc-13', cat: 'TWK', front: 'Apa makna utama Deklarasi Djuanda (13 Desember 1957)?', back: 'Konsep Negara Kepulauan (Archipelagic State): laut di antara pulau-pulau Indonesia adalah satu kesatuan wilayah pemersatu NKRI.' },
  { id: 'fc-14', cat: 'TWK', front: 'Beda 3 dimensi Pancasila sebagai Ideologi Terbuka?', back: 'Idealis: cita-cita luhur.\nNormatif: dijabarkan dalam UUD/aturan.\nRealistis: tumbuh nyata dalam kehidupan masyarakat.' },

  // TIU (12 kartu)
  { id: 'fc-15', cat: 'TIU', front: 'Pecahan istimewa dari 12,5%, 37,5%, 62,5%, dan 87,5%?', back: '12,5% = 1/8\n37,5% = 3/8\n62,5% = 5/8\n87,5% = 7/8' },
  { id: 'fc-16', cat: 'TIU', front: 'Pecahan istimewa dari 16,67%, 33,33%, 66,67%, dan 20%?', back: '16,67% = 1/6\n33,33% = 1/3\n66,67% = 2/3\n20% = 1/5' },
  { id: 'fc-17', cat: 'TIU', front: 'Negasi (ingkaran) dari pernyataan "Semua A adalah P dan Q"?', back: 'Ada/Sebagian A yang bukan P ATAU bukan Q (Hukum De Morgan).' },
  { id: 'fc-18', cat: 'TIU', front: 'Apa 2 pernyataan yang ekuivalen dengan implikasi P → Q?', back: '1) Kontraposisi: ~Q → ~P\n2) Disjungsi: ~P ∨ Q ("Tidak P atau Q")' },
  { id: 'fc-19', cat: 'TIU', front: 'Rumus cepat kerja bersama (2 keran / 2 pekerja) & perbandingan berbalik nilai?', back: 'Kerja bersama: t = (t1 × t2) / (t1 + t2)\nBerbalik nilai: Orang1 × Waktu1 = Orang2 × Waktu2' },
  { id: 'fc-20', cat: 'TIU', front: 'Rumus cepat Berpapasan vs Menyusul (Jarak-Kecepatan-Waktu)?', back: 'Berpapasan (berangkat bareng): t = Jarak / (K1 + K2)\nMenyusul: t = Selisih Jarak / (K2 − K1)' },
  { id: 'fc-21', cat: 'TIU', front: 'Rumus cepat mencari Harga Awal sebelum diskon d%?', back: 'Harga Awal = Harga Akhir / (1 − d%)\nContoh: Diskon 20% jadi Rp240rb → 240rb / 0,8 = Rp300rb.' },
  { id: 'fc-22', cat: 'TIU', front: 'Rumus cepat selisih kuadrat a² − b²?', back: 'a² − b² = (a + b)(a − b)\nContoh: 75² − 25² = 100 × 50 = 5.000.' },
  { id: 'fc-23', cat: 'TIU', front: 'Apa perubahan kisi-kisi TIU SKD CPNS 2026 (Kepmen 674/2026)?', back: 'Verbal: Analogi → Penalaran Induktif.\nFigural: Ketidaksamaan → Penalaran Matriks.' },
  { id: 'fc-24', cat: 'TIU', front: 'Trik menjawab soal Penalaran Induktif (BARU 2026)?', back: 'Hindari kata mutlak ("pasti semua/selalu/satu-satunya"). Pilih simpulan proporsional ("cenderung/umumnya"). Untuk melemahkan argumen, cari faktor penyebab alternatif.' },
  { id: 'fc-25', cat: 'TIU', front: 'Sebutkan 3 pola paling umum pada Penalaran Matriks 3×3 (BARU 2026)!', back: '1) Distribusi Latin Square (tiap baris/kolom 3 bentuk & 3 warna unik)\n2) Overlay (Kotak 1 + Kotak 2 = Kotak 3)\n3) Eliminasi XOR (garis kembar saling hapus)' },
  { id: 'fc-26', cat: 'TIU', front: 'Beda kapan pakai Permutasi (nPr) vs Kombinasi (nCr)?', back: 'Permutasi: urutan PENTING (juara 1-2-3, ketua-sekretaris).\nKombinasi: urutan TIDAK penting (jabat tangan, pilih 3 orang panitia).' },

  // TKP (10 kartu)
  { id: 'fc-27', cat: 'TKP', front: 'Nilai Ambang Batas (Passing Grade) SKD 2026 Kebutuhan Umum?', back: 'TWK ≥ 65 (30 soal)\nTIU ≥ 80 (35 soal)\nTKP ≥ 166 (45 soal)\nTotal 110 soal | 100 menit | Maks 550' },
  { id: 'fc-28', cat: 'TKP', front: 'Urutan 4 langkah Poin 5 menangani warga marah di loket?', back: '1) Tetap tenang\n2) Dengarkan dengan empati\n3) Minta maaf atas ketidaknyamanan\n4) Beri solusi & estimasi waktu transparan' },
  { id: 'fc-29', cat: 'TKP', front: 'Rumus Poin 5 saat rekan kerja senior kesulitan memakai aplikasi e-Office baru?', back: 'Pelajari cepat + buat panduan singkat + dampingi rekan berlatih hingga mandiri (memberdayakan, BUKAN mengambil alih tugasnya selamanya).' },
  { id: 'fc-30', cat: 'TKP', front: 'Rumus Poin 5 menghadapi email mencurigakan (phishing) meminta password kantor?', back: 'JANGAN klik/isi password + verifikasi ke kanal resmi + LAPORKAN ke tim IT agar rekan lain waspada.' },
  { id: 'fc-31', cat: 'TKP', front: 'Rumus Poin 5 soal Anti Radikalisme di lingkungan kerja?', back: 'Tolak tegas secara santun + jangan sebar provokasi + dialog edukatif/moderasi + laporkan melalui jalur resmi/pimpinan.' },
  { id: 'fc-32', cat: 'TKP', front: 'Sikap Poin 5 saat menyadari ada kesalahan hitung di laporan yang sudah dikirim ke atasan?', back: 'Segera mengakui kekeliruan secara jujur + langsung kirim revisi yang sudah diperiksa ulang + evaluasi diri.' },
  { id: 'fc-33', cat: 'TKP', front: 'Sikap Poin 5 saat rekan tim tertimpa musibah menjelang deadline?', back: 'Sampaikan empati + koordinasi dengan ketua tim + bantu mengambil alih sebagian tugas agar target tim tuntas tepat waktu.' },
  { id: 'fc-34', cat: 'TKP', front: 'Batas netralitas ASN di media sosial menjelang Pemilu/Pilkada?', back: 'Netral 100%: tidak boleh kampanye, pasang atribut, like, share, atau komentar dukungan (bahkan lewat akun pribadi/kedua).' },
  { id: 'fc-35', cat: 'TKP', front: 'Sikap Poin 5 melayani warga lansia/disabilitas saat sistem antrean beralih ke aplikasi?', back: 'Usulkan meja pendampingan & jalur prioritas kelompok rentan, serta pandu secara langsung dengan sabar dan ramah.' },
  { id: 'fc-36', cat: 'TKP', front: 'Beda jawaban Poin 5 vs Poin 4 secara umum di TKP?', back: 'Poin 4 sudah baik tetapi cenderung pasif/untuk diri sendiri. Poin 5 PROAKTIF, SOLUTIF, berdampak positif bagi tim/masyarakat, dan tetap taat SOP!' }
];
