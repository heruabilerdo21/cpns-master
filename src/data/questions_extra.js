window.CPNS = window.CPNS || {};
window.CPNS.TWK_QUESTIONS = window.CPNS.TWK_QUESTIONS || [];
window.CPNS.TIU_QUESTIONS = window.CPNS.TIU_QUESTIONS || [];
window.CPNS.TKP_QUESTIONS = window.CPNS.TKP_QUESTIONS || [];

(function () {
  // ==================== +30 SOAL TWK BARU (TWK-31 s.d. TWK-60) ====================
  const EXTRA_TWK = [
    {
      id: 'TWK-31', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Berdasarkan Pasal 14 ayat (2) UUD NRI Tahun 1945, dalam memberikan amnesti dan abolisi, Presiden wajib memperhatikan pertimbangan dari...',
      options: ['Mahkamah Agung (MA)', 'Mahkamah Konstitusi (MK)', 'Dewan Perwakilan Rakyat (DPR)', 'Majelis Permusyawaratan Rakyat (MPR)', 'Komisi Yudisial (KY)'],
      answer: 2,
      fastTip: 'Hafalan cepat: GR-MA (Grasi & Rehabilitasi → MA), AA-DPR (Amnesti & Abolisi → DPR).',
      explanation: 'Pasal 14 ayat (2) UUD NRI 1945 menyatakan Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan DPR karena keduanya bernuansa politis/kepentingan negara.'
    },
    {
      id: 'TWK-32', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Perubahan terhadap bentuk Negara Kesatuan Republik Indonesia secara tegas dilarang dalam UUD NRI Tahun 1945, tepatnya pada...',
      options: ['Pasal 1 ayat (1)', 'Pasal 18 ayat (1)', 'Pasal 25A', 'Pasal 37 ayat (4)', 'Pasal 37 ayat (5)'],
      answer: 4,
      fastTip: 'Pasal 37 ayat (5) = Ayat terakhir UUD 1945 = "Khusus mengenai bentuk NKRI tidak dapat dilakukan perubahan".',
      explanation: 'Pasal 37 ayat (5) UUD NRI Tahun 1945 secara eksplisit menegaskan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.'
    },
    {
      id: 'TWK-33', category: 'TWK', subtopic: 'Nasionalisme',
      question: 'Sumpah Pemuda 28 Oktober 1928 menandai perubahan besar strategi perjuangan bangsa Indonesia dari yang sebelumnya bersifat kedaerahan menjadi...',
      options: ['Perjuangan bersenjata gerilya di tiap kerajaan lokal', 'Perjuangan persatuan nasional lintas suku, agama, dan bahasa', 'Diplomasi ekonomi dengan perusahaan dagang Eropa', 'Pembentukan negara bagian federal di seluruh nusantara', 'Penguatan politik isolasi terhadap budaya luar'],
      answer: 1,
      fastTip: 'Kata kunci Sumpah Pemuda 1928 = "Satu Tanah Air, Satu Bangsa, Satu Bahasa" → persatuan nasional lintas daerah.',
      explanation: 'Sumpah Pemuda menyatukan berbagai organisasi pemuda daerah (Jong Java, Jong Sumatranen Bond, Jong Celebes, dll.) menjadi satu kesadaran kebangsaan Indonesia.'
    },
    {
      id: 'TWK-34', category: 'TWK', subtopic: 'Nasionalisme',
      question: 'Sikap merasa suku atau budayanya paling unggul sehingga merendahkan budaya kelompok lain yang dapat mengancam keutuhan NKRI disebut...',
      options: ['Patriotisme', 'Chauvinisme', 'Etnosentrisme', 'Nasionalisme inklusif', 'Kosmopolitanisme'],
      answer: 2,
      fastTip: 'Etno = suku/budaya, sentris = pusat → Etnosentrisme = menganggap suku/budaya sendiri paling tinggi.',
      explanation: 'Etnosentrisme adalah sikap menilai budaya lain dengan standar budayanya sendiri dan merasa paling unggul. (Chauvinisme mengacu pada cinta tanah air secara berlebihan hingga merendahkan bangsa lain).'
    },
    {
      id: 'TWK-35', category: 'TWK', subtopic: 'Bela Negara',
      question: 'Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) menurut Pasal 30 ayat (2) UUD NRI 1945, kedudukan rakyat adalah sebagai...',
      options: ['Kekuatan utama pertahanan', 'Kekuatan utama keamanan', 'Kekuatan pendukung', 'Komponen komando militer', 'Lembaga pengawas anggaran pertahanan'],
      answer: 2,
      fastTip: 'Pasal 30 ayat (2): TNI & Polri = Kekuatan UTAMA; Rakyat = Kekuatan PENDUKUNG.',
      explanation: 'Pasal 30 ayat (2) UUD NRI 1945 menetapkan usaha pertahanan dan keamanan negara dilaksanakan melalui Sishankamrata oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.'
    },
    {
      id: 'TWK-36', category: 'TWK', subtopic: 'Bela Negara',
      question: 'Seorang guru ASN di wilayah 3T (Terdepan, Terluar, Tertinggal) tetap mengajar dengan penuh dedikasi dan melatih literasi digital anak-anak perbatasan. Tindakan ini merupakan wujud bela negara melalui...',
      options: ['Pelatihan dasar kemiliteran secara wajib', 'Pengabdian sebagai prajurit TNI secara sukarela', 'Pengabdian sesuai profesi untuk mencerdaskan bangsa', 'Mobilisasi umum komponen cadangan', 'Operasi militer selain perang'],
      answer: 2,
      fastTip: 'UU 23/2019: 4 bentuk Bela Negara = PPKn, Latsarmil, Prajurit TNI, dan Pengabdian sesuai PROFESI.',
      explanation: 'Bela negara tidak hanya memanggul senjata; melaksanakan tugas profesi secara jujur, berdedikasi, dan berdampak bagi bangsa merupakan pengabdian sesuai profesi.'
    },
    {
      id: 'TWK-37', category: 'TWK', subtopic: 'Integritas',
      question: 'Menurut ketentuan UU Tipikor, pegawai negeri atau penyelenggara negara yang menerima gratifikasi yang berhubungan dengan jabatannya wajib melaporkan kepada KPK paling lambat...',
      options: ['7 hari kalender sejak diterima', '14 hari kerja sejak diterima', '30 hari kerja sejak diterima', '45 hari kalender sejak diterima', '60 hari kerja sejak diterima'],
      answer: 2,
      fastTip: 'Angka emas gratifikasi KPK: 30 HARI KERJA (bukan hari kalender!).',
      explanation: 'Berdasarkan Pasal 12C UU No. 20 Tahun 2001, ancaman pidana gratifikasi tidak berlaku jika penerima melapor ke KPK paling lambat 30 hari kerja terhitung sejak tanggal gratifikasi diterima.'
    },
    {
      id: 'TWK-38', category: 'TWK', subtopic: 'Integritas',
      question: 'Di bawah ini yang termasuk dalam 7 Core Values ASN "BerAKHLAK" yang tercantum dalam UU No. 20 Tahun 2023 tentang ASN adalah...',
      options: ['Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif', 'Berani, Amanah, Kreatif, Humanis, Lugas, Aktif, Konsisten', 'Berwibawa, Adil, Komunikatif, Handal, Loyal, Aman, Kooperatif', 'Bersih, Akuntabel, Kritis, Harmonis, Luwes, Adaptif, Komitmen', 'Berintegritas, Akurat, Kompeten, Hemat, Loyal, Aktif, Kolaboratif'],
      answer: 0,
      fastTip: 'Singkatan resmi: Ber-A-K-H-L-A-K = Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.',
      explanation: 'Core Values ASN BerAKHLAK (Pasal 4 UU 20/2023) adalah Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.'
    },
    {
      id: 'TWK-39', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Manakah deretan kata berikut yang SELURUHNYA merupakan kata baku sesuai KBBI dan EYD Edisi V?',
      options: ['Apotik, risiko, aktivitas, jadwal', 'Apotek, risiko, aktivitas, jadwal', 'Apotek, resiko, aktifitas, jadual', 'Apotek, risiko, aktifitas, jadwal', 'Apotik, resiko, aktivitas, jadual'],
      answer: 1,
      fastTip: 'Baku: apotEk (e), rIsiko (i), aktiVitas (v), jadWal (w).',
      explanation: 'Bentuk baku yang tepat menurut KBBI adalah apotek, risiko, aktivitas, dan jadwal.'
    },
    {
      id: 'TWK-40', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Manakah kalimat berikut yang merupakan kalimat EFEKTIF sesuai kaidah bahasa Indonesia?',
      options: [
        'Bagi semua peserta ujian SKD harap memasuki ruangan sekarang.',
        'Dalam rapat evaluasi kemarin membahas percepatan layanan digital.',
        'Para hadirin sekalian dimohon berdiri sejenak.',
        'Semua peserta ujian SKD wajib membawa kartu peserta dan KTP asli.',
        'Ia naik ke atas panggung untuk menerima penghargaan.'
      ],
      answer: 3,
      fastTip: 'Coret kalimat yang diawali preposisi tanpa subjek ("Bagi...", "Dalam...") dan pleonasme ("Para hadirin sekalian", "naik ke atas").',
      explanation: 'Opsi D memiliki subjek jelas ("Semua peserta ujian SKD"), predikat ("wajib membawa"), dan objek yang hemat tanpa pleonasme.'
    },
    {
      id: 'TWK-41', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Penulisan huruf kapital pada judul karangan berikut yang paling sesuai dengan EYD Edisi V adalah...',
      options: [
        'Transformasi Layanan Publik Di Era Kecerdasan Buatan',
        'Transformasi Layanan Publik di Era Kecerdasan Buatan',
        'Transformasi layanan publik di era kecerdasan buatan',
        'Transformasi Layanan Publik Di era Kecerdasan Buatan',
        'TRANSFORMASI Layanan Publik di Era Kecerdasan Buatan'
      ],
      answer: 1,
      fastTip: 'Dalam judul, kata tugas/depan ("di, ke, dari, dalam, dan, untuk, yang") ditulis huruf KECIL kecuali di awal/akhir judul.',
      explanation: 'Menurut EYD V, setiap kata pada judul diawali huruf kapital kecuali partikel/kata tugas seperti "di" yang tidak terletak pada posisi awal.'
    },
    {
      id: 'TWK-42', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Penggunaan kata "di" yang benar sesuai EYD Edisi V terdapat pada kalimat...',
      options: [
        'Berkas itu harus di verifikasi sebelum di kirim ke pusat.',
        'Dimana pun bertugas, ASN wajib menjaga etika pelayanan.',
        'Surat keputusan tersebut disimpan di dalam lemari arsip besi.',
        'Ia bekerja keras disaat rekan-rekannya sedang beristirahat.',
        'Formulir pendaftaran dapat diunduh disitus resmi instansi.'
      ],
      answer: 2,
      fastTip: '"di" + KATA KERJA = digabung (disimpan, diunduh). "di" + TEMPAT = dipisah (di dalam, di mana, di situs).',
      explanation: '"disimpan" (imbuhan pasif, digabung) dan "di dalam" (kata depan tempat, dipisah) keduanya sudah tepat pada opsi C.'
    },
    {
      id: 'TWK-43', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Deklarasi Djuanda pada 13 Desember 1957 memiliki arti sangat penting bagi kedaulatan NKRI karena...',
      options: [
        'Menetapkan sistem pemerintahan parlementer di Indonesia',
        'Menegaskan bahwa laut di antara pulau-pulau Indonesia adalah bagian utuh wilayah NKRI sebagai Negara Kepulauan',
        'Membubarkan Republik Indonesia Serikat menjadi negara kesatuan',
        'Menentukan batas darat Indonesia dengan seluruh negara Asia Tenggara',
        'Melahirkan organisasi kerja sama ekonomi ASEAN'
      ],
      answer: 1,
      fastTip: 'Deklarasi Djuanda 1957 = Laut PEMERSATU pulau = Konsep Negara Kepulauan (diakui UNCLOS 1982).',
      explanation: 'Deklarasi Djuanda mengubah konsep laut dari pemisah pulau menjadi pemersatu wilayah NKRI dan kemudian diakui internasional melalui UNCLOS 1982.'
    },
    {
      id: 'TWK-44', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Enam urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat berdasarkan UU Pemerintahan Daerah adalah...',
      options: [
        'Pendidikan, kesehatan, pekerjaan umum, sosial, perhubungan, dan agama',
        'Politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama',
        'Pertanian, kelautan, pariwisata, perdagangan, pertahanan, dan moneter',
        'Politik luar negeri, pendidikan dasar, keamanan, yustisi, pajak daerah, dan agama',
        'Pertahanan, keamanan, ketenagakerjaan, lingkungan hidup, moneter, dan kesehatan'
      ],
      answer: 1,
      fastTip: 'Jembatan keledai sakti: PO-PER-KE-YUS-MON-AG (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter, Agama).',
      explanation: 'Pasal 10 UU No. 23 Tahun 2014 menetapkan 6 urusan absolut pemerintah pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, serta agama.'
    },
    {
      id: 'TWK-45', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Lembaga negara yang berwenang memutus perselisihan tentang hasil pemilihan umum (PHPU) menurut Pasal 24C ayat (1) UUD NRI 1945 adalah...',
      options: ['Mahkamah Agung', 'Mahkamah Konstitusi', 'Komisi Pemilihan Umum', 'Badan Pengawas Pemilu', 'Dewan Kehormatan Penyelenggara Pemilu'],
      answer: 1,
      fastTip: '4 Wewenang MK (Pasal 24C): Uji UU thd UUD, Sengketa Lembaga Negara, Bubarkan Parpol, Sengketa Hasil Pemilu.',
      explanation: 'Mahkamah Konstitusi (MK) berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk memutus perselisihan hasil pemilu.'
    },
    {
      id: 'TWK-46', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Semboyan "Bhinneka Tunggal Ika" yang terdapat pada pita cengkeraman Garuda Pancasila berasal dari kitab Sutasoma karya...',
      options: ['Mpu Prapanca', 'Mpu Tantular', 'Mpu Sedah', 'Mpu Panuluh', 'Mpu Gandring'],
      answer: 1,
      fastTip: 'Sutasoma → Mpu Tantular ("Bhinneka Tunggal Ika"). Negarakertagama → Mpu Prapanca ("Pancasila").',
      explanation: 'Semboyan Bhinneka Tunggal Ika dikutip dari Kakawin Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit.'
    },
    {
      id: 'TWK-47', category: 'TWK', subtopic: 'Nasionalisme',
      question: 'Organisasi pergerakan modern pertama di Indonesia yang berdiri pada 20 Mei 1908 dan diperingati sebagai Hari Kebangkitan Nasional adalah...',
      options: ['Sarekat Islam', 'Indische Partij', 'Budi Utomo', 'Perhimpunan Indonesia', 'Taman Siswa'],
      answer: 2,
      fastTip: '20 Mei 1908 = Budi Utomo (dr. Sutomo & dr. Wahidin Sudirohusodo) = Hari Kebangkitan Nasional.',
      explanation: 'Budi Utomo didirikan di STOVIA Batavia pada 20 Mei 1908 oleh dr. Sutomo dkk. atas gagasan dr. Wahidin Sudirohusodo.'
    },
    {
      id: 'TWK-48', category: 'TWK', subtopic: 'Integritas',
      question: 'Seorang pejabat pengadaan menolak permintaan saudaranya agar perusahaan keluarga dimenangkan dalam tender instansi. Sikap tersebut menunjukkan upaya nyata mencegah praktik...',
      options: ['Sentralisasi', 'Nepotisme', 'Birokratisasi', 'Oligopoli', 'Desentralisasi'],
      answer: 1,
      fastTip: 'Mengutamakan keluarga/kerabat dalam jabatan atau proyek negara = NEPOTISME.',
      explanation: 'Nepotisme adalah setiap perbuatan penyelenggara negara secara melawan hukum yang menguntungkan kepentingan keluarganya dan/atau kroninya di atas kepentingan masyarakat, bangsa, dan negara.'
    },
    {
      id: 'TWK-49', category: 'TWK', subtopic: 'Integritas',
      question: 'Nilai anti-korupsi yang tercermin ketika seorang bendahara kantor menyusun laporan realisasi anggaran secara jujur, rapi, dan dapat diaudit kapan saja adalah...',
      options: ['Keberanian dan kesederhanaan', 'Akuntabilitas dan transparansi', 'Simpati dan solidaritas', 'Loyalitas personal kepada atasan', 'Efisiensi biaya rapat'],
      answer: 1,
      fastTip: 'Laporan dapat dipertanggungjawabkan + terbuka diaudit = Akuntabilitas & Transparansi.',
      explanation: 'Akuntabilitas berarti bertanggung jawab penuh atas pengelolaan sumber daya publik, sementara transparansi memastikan informasi dapat diperiksa secara terbuka.'
    },
    {
      id: 'TWK-50', category: 'TWK', subtopic: 'Bela Negara',
      question: 'Ancaman nonmiliter yang paling relevan dihadapi ASN di era transformasi digital 2026 berupa penyebaran hoaks pemecah belah bangsa dan serangan ransomware terhadap data publik termasuk dimensi ancaman...',
      options: ['Agresi militer teritorial', 'Siber dan ideologi/sosial', 'Spionase batas darat', 'Blokade laut tradisional', 'Invasi udara'],
      answer: 1,
      fastTip: 'Ransomware = Siber; Hoaks pemecah belah = Ideologi/Sosial (keduanya ancaman NONMILITER).',
      explanation: 'Ancaman nonmiliter tidak menggunakan kekuatan bersenjata tetapi mampu membahayakan kedaulatan data, stabilitas sosial, dan persatuan bangsa.'
    },
    {
      id: 'TWK-51', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Dalam struktur UUD NRI Tahun 1945, Pembukaan (Preambule) terdiri atas 4 alinea. Pokok pikiran bahwa negara hendak mewujudkan keadilan sosial bagi seluruh rakyat Indonesia terkandung dalam alinea...',
      options: ['Alinea pertama', 'Alinea kedua', 'Alinea ketiga', 'Alinea keempat', 'Penjelasan umum'],
      answer: 3,
      fastTip: 'Alinea 4 memuat: Tujuan Negara, Bentuk Negara, dan Dasar Negara (Pancasila termasuk Keadilan Sosial).',
      explanation: 'Alinea keempat Pembukaan UUD 1945 memuat tujuan negara, penyusunan UUD, bentuk negara berkedaulatan rakyat, dan rumusan lima sila Pancasila.'
    },
    {
      id: 'TWK-52', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Jika suatu Rancangan Undang-Undang (RUU) yang telah disetujui bersama oleh DPR dan Presiden tidak disahkan oleh Presiden dalam waktu 30 hari, maka menurut Pasal 20 ayat (5) UUD NRI 1945...',
      options: [
        'RUU tersebut otomatis batal dan tidak boleh diajukan lagi',
        'RUU tersebut sah menjadi Undang-Undang dan wajib diundangkan',
        'RUU tersebut dikembalikan ke MPR untuk pemungutan suara',
        'RUU tersebut diuji terlebih dahulu oleh Mahkamah Agung',
        'Presiden berhak mengeluarkan Perppu sebagai pengganti mutlak'
      ],
      answer: 1,
      fastTip: 'Pasal 20 ayat (5): 30 hari tidak diteken Presiden setelah disetujui bersama → TETAP SAH menjadi UU!',
      explanation: 'Pasal 20 ayat (5) UUD NRI 1945 mengatur bahwa RUU yang sudah disetujui bersama DPR & Presiden otomatis sah menjadi UU dan wajib diundangkan setelah 30 hari.'
    },
    {
      id: 'TWK-53', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Pasangan kata baku yang benar untuk menggantikan kata tidak baku "merubah", "analisa", dan "praktek" adalah...',
      options: [
        'mengubah, analisis, praktik',
        'merobah, analisis, praktek',
        'mengubah, analisa, praktik',
        'mengubahkan, analisis, praktis',
        'berubah, analis, praktik'
      ],
      answer: 0,
      fastTip: 'Kata dasar "ubah" → mengubah; serapan -ysis → analisis; kata benda → praktik (kata sifatnya praktis).',
      explanation: 'Menurut KBBI dan EYD V, bentuk baku ketiganya adalah mengubah, analisis, dan praktik.'
    },
    {
      id: 'TWK-54', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Bacalah paragraf berikut: "Digitalisasi layanan kependudukan mempercepat proses cetak dokumen dari tiga hari menjadi lima belas menit. Warga pun tidak perlu lagi antre panjang sejak subuh. Selain itu, transparansi biaya menjadi lebih terjamin karena seluruh tahapan tercatat otomatis di sistem." Gagasan utama paragraf tersebut adalah...',
      options: [
        'Warga sering datang sejak subuh di kantor kependudukan',
        'Proses cetak dokumen sebelumnya memerlukan waktu tiga hari',
        'Manfaat digitalisasi layanan kependudukan bagi efisiensi dan transparansi',
        'Seluruh tahapan administrasi harus memakai komputer terbaru',
        'Biaya administrasi kependudukan dihapuskan oleh pemerintah daerah'
      ],
      answer: 2,
      fastTip: 'Cari kalimat utama (kalimat 1 + rangkuman kalimat penjelas) → inti umumnya adalah manfaat digitalisasi layanan.',
      explanation: 'Paragraf deduktif tersebut memaparkan dampak positif digitalisasi layanan kependudukan (lebih cepat, mengurangi antrean, dan transparan).'
    },
    {
      id: 'TWK-55', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Penggunaan tanda koma (,) yang tepat sesuai EYD Edisi V terdapat pada kalimat...',
      options: [
        'Meskipun hujan deras peserta tetap mengikuti upacara dengan khidmat.',
        'Peserta wajib membawa kartu ujian, KTP asli dan pensil kayu.',
        'Oleh karena itu, setiap ASN wajib menjaga kerahasiaan data pribadi warga.',
        'Kepala dinas mengatakan bahwa, layanan daring akan diperluas.',
        'Ia tidak datang ke rapat, karena sedang dinas luar kota.'
      ],
      answer: 2,
      fastTip: 'Konjungsi antarkalimat di awal ("Oleh karena itu,", "Namun,", "Selain itu,") WAJIB diikuti koma! Jangan taruh koma setelah "bahwa".',
      explanation: 'Opsi C tepat karena ungkapan penghubung antarkalimat "Oleh karena itu" di awal kalimat wajib diikuti tanda koma.'
    },
    {
      id: 'TWK-56', category: 'TWK', subtopic: 'Nasionalisme',
      question: 'Peristiwa Rengasdengklok pada 16 Agustus 1945 dilatarbelakangi oleh perbedaan pandangan antara golongan muda dan golongan tua mengenai...',
      options: [
        'Pemilihan bentuk negara federal atau kesatuan',
        'Waktu dan cara pelaksanaan Proklamasi Kemerdekaan Indonesia agar bebas dari pengaruh Jepang',
        'Penentuan ibu kota sementara Republik Indonesia',
        'Pembentukan tentara keamanan rakyat di daerah',
        'Isi dasar negara dalam Piagam Jakarta'
      ],
      answer: 1,
      fastTip: 'Rengasdengklok = Golongan Muda ingin Proklamasi SEGERA tanpa campur tangan PPKI buatan Jepang.',
      explanation: 'Golongan muda mengamankan Soekarno-Hatta ke Rengasdengklok agar proklamasi segera dilakukan atas kekuatan bangsa sendiri tanpa menunggu persetujuan Jepang.'
    },
    {
      id: 'TWK-57', category: 'TWK', subtopic: 'Bela Negara',
      question: 'Salah satu dari 5 nilai dasar Bela Negara adalah "Kemampuan Awal Bela Negara" yang secara fisik maupun psikis dalam kehidupan sehari-hari ASN diwujudkan dengan...',
      options: [
        'Menjaga kebugaran jasmani, kecerdasan emosional, dan terus meningkatkan kompetensi kerja',
        'Membeli perlengkapan militer secara pribadi di rumah',
        'Menghindari kerja sama dengan pegawai dari daerah lain',
        'Mengutamakan proyek yang menghasilkan honorarium besar',
        'Bekerja lembur tanpa memperhatikan kesehatan fisik'
      ],
      answer: 0,
      fastTip: 'Kemampuan Awal Bela Negara = sehat jasmani-rohani, cerdas emosional/intelektual, & tangguh menghadapi perubahan.',
      explanation: 'Kemampuan awal bela negara mencakup kesiapan psikis (kecerdasan emosional, integritas, kompetensi) dan kesiapan fisik (menjaga kesehatan & kebugaran).'
    },
    {
      id: 'TWK-58', category: 'TWK', subtopic: 'Integritas',
      question: 'Dalam UU No. 20 Tahun 2023 tentang ASN, asas "Sistem Merit" dalam manajemen ASN berarti kebijakan dan pengelolaan ASN didasarkan pada...',
      options: [
        'Kedekatan emosional dengan pimpinan instansi',
        'Senioritas usia dan lama masa kerja semata',
        'Kualifikasi, kompetensi, dan kinerja secara adil tanpa diskriminasi',
        'Asal daerah dan kuota kelompok politik tertentu',
        'Rekomendasi tertulis dari pejabat sebelumnya'
      ],
      answer: 2,
      fastTip: 'Sistem Merit = 3K: Kualifikasi, Kompetensi, Kinerja (adil & bebas diskriminasi!).',
      explanation: 'Sistem Merit menjamin rekrutmen, promosi, dan pengembangan karier ASN berdasarkan kualifikasi, kompetensi, dan kinerja secara adil serta wajar.'
    },
    {
      id: 'TWK-59', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Presiden memegang kekuasaan pemerintahan menurut UUD, namun dalam menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain, Presiden harus mendapat persetujuan dari...',
      options: ['Mahkamah Agung', 'Dewan Perwakilan Rakyat (DPR)', 'Dewan Perwakilan Daerah (DPD)', 'Badan Pemeriksa Keuangan (BPK)', 'Mahkamah Konstitusi'],
      answer: 1,
      fastTip: 'Pasal 11 ayat (1) UUD 1945: Perang, Damai, Perjanjian Internasional → Persetujuan DPR.',
      explanation: 'Sesuai Pasal 11 ayat (1) UUD NRI Tahun 1945, Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain.'
    },
    {
      id: 'TWK-60', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Kalimat berikut yang penulisan kata serapannya SELURUHNYA baku sesuai EYD Edisi V adalah...',
      options: [
        'Standart kualitas tehnik di laboratorium itu sudah sangat konkrit.',
        'Standar kualitas teknik di laboratorium itu sudah sangat konkret.',
        'Standar kwalitas teknik di laboratorium itu sudah sangat konkrit.',
        'Standart kualitas teknik di laboratorium itu sudah sangat konkret.',
        'Standar kwalitas tehnik di laboratorium itu sudah sangat konkret.'
      ],
      answer: 1,
      fastTip: 'Baku: Standar (tanpa t), kualitas (ku-), teknik (k), konkret (e).',
      explanation: 'Semua kata serapan pada opsi B (standar, kualitas, teknik, konkret) telah sesuai dengan KBBI dan EYD Edisi V.'
    }
  ];

  // ==================== +30 SOAL TIU BARU (TIU-36 s.d. TIU-65) ====================
  const EXTRA_TIU = [
    {
      id: 'TIU-36', category: 'TIU', subtopic: 'Verbal (Silogisme)',
      question: 'Semua pegawai yang lulus pelatihan keamanan siber mendapat sertifikat digital. Sebagian staf bagian umum lulus pelatihan keamanan siber. Simpulan yang paling tepat adalah...',
      options: [
        'Semua staf bagian umum mendapat sertifikat digital',
        'Sebagian staf bagian umum mendapat sertifikat digital',
        'Tidak ada staf bagian umum yang mendapat sertifikat digital',
        'Semua pemilik sertifikat digital adalah staf bagian umum',
        'Sebagian staf bagian umum tidak pernah mengikuti pelatihan'
      ],
      answer: 1,
      fastTip: 'Semua A → B; Sebagian C adalah A ⇒ Sebagian C → B. Cari langsung opsi "Sebagian staf... mendapat sertifikat".',
      explanation: 'Premis mayor universal ("Semua") + premis minor partikular ("Sebagian") menghasilkan simpulan partikular: sebagian staf bagian umum mendapat sertifikat digital.'
    },
    {
      id: 'TIU-37', category: 'TIU', subtopic: 'Verbal (Silogisme)',
      question: 'Jika sistem e-Office mengalami gangguan, maka pengiriman surat dinas ditunda. Hari ini pengiriman surat dinas berjalan tepat waktu (tidak ditunda). Simpulan yang sah adalah...',
      options: [
        'Sistem e-Office hari ini mengalami gangguan ringan',
        'Sistem e-Office hari ini tidak mengalami gangguan',
        'Sebagian surat dinas dikirim secara manual',
        'Besok sistem e-Office pasti akan mengalami gangguan',
        'Tidak dapat ditarik kesimpulan apa pun'
      ],
      answer: 1,
      fastTip: 'Modus Tollens: P → Q dan ~Q benar ⇒ ~P pasti benar!',
      explanation: 'Dengan aturan Modus Tollens (jika P→Q dan ~Q, maka ~P), karena pengiriman surat tidak ditunda, maka sistem e-Office tidak mengalami gangguan.'
    },
    {
      id: 'TIU-38', category: 'TIU', subtopic: 'Verbal (Silogisme)',
      question: 'Ingkaran (negasi) yang tepat dari pernyataan "Semua peserta CAT membawa kartu ujian dan berpakaian rapi" adalah...',
      options: [
        'Semua peserta CAT tidak membawa kartu ujian dan tidak berpakaian rapi',
        'Tidak ada peserta CAT yang membawa kartu ujian',
        'Ada peserta CAT yang tidak membawa kartu ujian atau tidak berpakaian rapi',
        'Sebagian peserta CAT membawa kartu ujian tetapi berpakaian rapi',
        'Jika peserta membawa kartu ujian, maka ia tidak berpakaian rapi'
      ],
      answer: 2,
      fastTip: 'Hukum De Morgan: Negasi "Semua (P dan Q)" = "Ada/Beberapa (~P ATAU ~Q)".',
      explanation: 'Ingkaran kuantor universal "Semua" adalah "Ada/Beberapa", dan ingkaran konjungsi "P dan Q" adalah "~P atau ~Q".'
    },
    {
      id: 'TIU-39', category: 'TIU', subtopic: 'Verbal (Penalaran Induktif)',
      question: 'Data empat dinas perizinan menunjukkan bahwa setelah formulir daring disederhanakan dari 12 kolom menjadi 5 kolom, kesalahan pengisian oleh pemohon turun rata-rata 48%. Simpulan induktif yang paling kuat adalah...',
      options: [
        'Formulir 5 kolom pasti menghilangkan 100% kesalahan pengisian di seluruh dunia',
        'Penyederhanaan jumlah kolom formulir daring cenderung mengurangi tingkat kesalahan pengisian oleh pemohon',
        'Pemohon layanan tidak mampu mengisi formulir yang lebih dari 5 kolom',
        'Dinas perizinan tidak lagi memerlukan petugas verifikasi berkas',
        'Jumlah pemohon layanan meningkat dua kali lipat setiap bulan'
      ],
      answer: 1,
      fastTip: 'Induktif 2026: Hindari kata mutlak ("pasti 100%"), pilih generalisasi proporsional ("cenderung / berpotensi") yang sesuai data.',
      explanation: 'Generalisasi induktif yang kuat selalu proporsional dengan bukti empiris ("cenderung mengurangi"), tidak melampaui data.'
    },
    {
      id: 'TIU-40', category: 'TIU', subtopic: 'Verbal (Penalaran Induktif)',
      question: 'Di sebuah kota, tercatat bahwa setiap bulan Desember penjualan payung meningkat tajam, dan pada bulan yang sama jumlah kunjungan pasien flu juga meningkat. Seorang analis menyimpulkan bahwa "membeli payung menyebabkan seseorang terkena flu". Kelemahan utama penalaran induktif tersebut adalah...',
      options: [
        'Sampel hanya diambil dari satu toko payung',
        'Menganggap korelasi dua kejadian sebagai hubungan sebab-akibat langsung padahal ada faktor pemicu bersama (musim hujan)',
        'Harga payung di bulan Desember lebih mahal dari bulan lain',
        'Tidak mencantumkan merek payung yang paling laris',
        'Pasien flu lebih suka menggunakan jas hujan'
      ],
      answer: 1,
      fastTip: 'Korelasi ≠ Kausalitas! Dua kejadian naik bersamaan sering dipicu faktor ketiga (confounding variable: musim hujan).',
      explanation: 'Kenaikan penjualan payung dan kasus flu sama-sama dipicu oleh faktor ketiga yaitu musim hujan/cuaca dingin, bukan saling menyebabkan.'
    },
    {
      id: 'TIU-41', category: 'TIU', subtopic: 'Verbal (Penalaran Induktif)',
      question: 'Selama 6 bulan terakhir, 9 dari 10 desa yang rutin menggelar musyawarah transparansi anggaran berhasil menyelesaikan proyek infrastruktur tepat waktu. Pernyataan manakah yang jika benar akan MEMPERLEMAH kesimpulan bahwa musyawarah adalah faktor utama ketepatan waktu?',
      options: [
        'Warga desa sangat antusias menghadiri musyawarah bulanan',
        'Kesembilan desa tersebut kebetulan memiliki kontraktor pelaksana dan akses logistik yang jauh lebih baik dibandingkan desa lainnya',
        'Notulensi musyawarah selalu ditempel di papan pengumuman balai desa',
        'Kepala desa memimpin langsung rapat evaluasi proyek',
        'Anggaran infrastruktur desa tahun ini sama dengan tahun lalu'
      ],
      answer: 1,
      fastTip: 'Cara MEMPERLEMAH simpulan induktif = tunjukkan ada PENYEBAB ALTERNATIF lain yang lebih menentukan!',
      explanation: 'Keberadaan penyebab alternatif (kualitas kontraktor & akses logistik yang lebih baik) melemahkan klaim bahwa musyawarah semata yang menentukan ketepatan waktu.'
    },
    {
      id: 'TIU-42', category: 'TIU', subtopic: 'Verbal (Analitis)',
      question: 'Lima peserta SKD (Ani, Budi, Citra, Doni, Eka) meraih nilai berbeda. Nilai Citra lebih tinggi daripada Budi, tetapi lebih rendah daripada Eka. Nilai Doni lebih tinggi daripada Ani, tetapi lebih rendah daripada Budi. Siapakah yang meraih nilai tertinggi kedua?',
      options: ['Ani', 'Budi', 'Citra', 'Doni', 'Eka'],
      answer: 2,
      fastTip: 'Urutkan cepat dengan tanda ">": Eka > Citra > Budi > Doni > Ani. Tertinggi ke-2 = Citra!',
      explanation: 'Dari premis: Eka > Citra > Budi dan Budi > Doni > Ani. Urutan lengkap dari tertinggi: Eka (1), Citra (2), Budi (3), Doni (4), Ani (5).'
    },
    {
      id: 'TIU-43', category: 'TIU', subtopic: 'Verbal (Analitis)',
      question: 'Enam pegawai (P, Q, R, S, T, U) duduk melingkar di meja bundar. P duduk tepat berhadapan dengan S. Q duduk tepat di sebelah kanan P. T duduk di antara S dan R. Jika U duduk tepat di sebelah kiri P, siapakah yang duduk berhadapan dengan Q?',
      options: ['P', 'R', 'S', 'T', 'U'],
      answer: 3,
      fastTip: 'Gambar lingkaran 6 kursi (1–6): P=1, S=4. Kanan P (2)=Q, Kiri P (6)=U. Antara S(4) & U(6) adalah 5; karena T antara S & R maka R=3 (samping Q) dan T=5! Berhadapan dengan Q(2) adalah 5 = T!',
      explanation: 'Urutan searah jarum jam: P(1) – U(6) – T(5) – S(4) – R(3) – Q(2) (atau sebaliknya: P=1, kanan=Q=2, R=3, S=4, T=5, U=6). Kursi berhadapan dengan 2(Q) adalah 5(T).'
    },
    {
      id: 'TIU-44', category: 'TIU', subtopic: 'Verbal (Analitis)',
      question: 'Jadwal piket loket dari Senin sampai Jumat diisi bergantian oleh Fajar, Gita, Hadi, Indah, dan Joko (satu orang per hari). Gita piket tepat setelah Fajar. Hadi tidak piket di hari Kamis atau Jumat. Joko piket pada hari Rabu. Indah piket tepat sebelum Joko. Pada hari apakah Fajar piket?',
      options: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
      answer: 3,
      fastTip: 'Isi yg pasti: Rab=Joko, Sel=Indah. Sisa Sen, Kam, Jum. Hadi bukan Kam/Jum ⇒ Hadi=Senin! Pasangan Fajar-Gita berurutan ⇒ Fajar=Kamis, Gita=Jumat!',
      explanation: 'Rabu = Joko, Selasa = Indah. Karena Hadi tidak piket Kamis/Jumat, maka Hadi = Senin. Pasangan berurutan Fajar lalu Gita menempati Kamis dan Jumat, sehingga Fajar piket pada hari Kamis.'
    },
    {
      id: 'TIU-45', category: 'TIU', subtopic: 'Numerik (Berhitung)',
      question: 'Hasil dari 37,5% × 240 + 62,5% × 240 − 12,5% × 160 adalah...',
      options: ['200', '210', '220', '230', '240'],
      answer: 2,
      fastTip: 'Gabungkan yg punya ×240: (37,5% + 62,5%) × 240 = 100% × 240 = 240. Lalu kurangi 1/8 × 160 = 20 ⇒ 240 − 20 = 220!',
      explanation: '(37,5% + 62,5%) × 240 = 100% × 240 = 240. Sedangkan 12,5% = 1/8, sehingga 1/8 × 160 = 20. Hasil akhir: 240 − 20 = 220.'
    },
    {
      id: 'TIU-46', category: 'TIU', subtopic: 'Numerik (Berhitung)',
      question: 'Nilai dari (85² − 15²) / 70 adalah...',
      options: ['70', '85', '100', '115', '140'],
      answer: 2,
      fastTip: 'Pakai a²−b² = (a+b)(a−b) = (85+15)(85−15) = 100 × 70. Dibagi 70 → coret 70 → langsung 100!',
      explanation: '(85² − 15²) / 70 = ((85 + 15)(85 − 15)) / 70 = (100 × 70) / 70 = 100.'
    },
    {
      id: 'TIU-47', category: 'TIU', subtopic: 'Numerik (Berhitung)',
      question: 'Hasil dari 18 × 47 + 18 × 53 − 18 × 20 adalah...',
      options: ['1.240', '1.360', '1.440', '1.520', '1.800'],
      answer: 2,
      fastTip: 'Distributif: keluarkan 18 → 18 × (47 + 53 − 20) = 18 × (100 − 20) = 18 × 80 = 1.440!',
      explanation: 'Dengan sifat distributif: 18 × (47 + 53 − 20) = 18 × 80 = 1.440.'
    },
    {
      id: 'TIU-48', category: 'TIU', subtopic: 'Numerik (Deret Angka)',
      question: 'Tentukan angka berikutnya pada deret: 4, 7, 13, 22, 34, 49, ...',
      options: ['64', '65', '66', '67', '70'],
      answer: 3,
      fastTip: 'Cek selisihnya: +3, +6, +9, +12, +15 → selanjutnya +18! 49 + 18 = 67.',
      explanation: 'Deret bertingkat dengan beda kelipatan 3: +3, +6, +9, +12, +15, maka suku berikutnya 49 + 18 = 67.'
    },
    {
      id: 'TIU-49', category: 'TIU', subtopic: 'Numerik (Deret Angka)',
      question: 'Lanjutkan pola deret dua larik berikut: 5, 40, 10, 36, 15, 32, 20, ..., ...',
      options: ['28, 25', '25, 28', '28, 24', '26, 25', '30, 25'],
      answer: 0,
      fastTip: 'Larik ganjil (+5): 5, 10, 15, 20, [25]. Larik genap (−4): 40, 36, 32, [28]. Urutannya: 28, 25!',
      explanation: 'Pola loncat 1: posisi ganjil naik +5 (5,10,15,20,25) dan posisi genap turun −4 (40,36,32,28). Dua suku berikutnya adalah 28 dan 25.'
    },
    {
      id: 'TIU-50', category: 'TIU', subtopic: 'Numerik (Deret Angka)',
      question: 'Bilangan yang tepat untuk mengisi titik-titik pada deret: 3, 6, 11, 22, 27, 54, ... adalah...',
      options: ['57', '59', '61', '81', '108'],
      answer: 1,
      fastTip: 'Pola bergantian ×2 lalu +5: 3(×2)=6, 6(+5)=11, 11(×2)=22, 22(+5)=27, 27(×2)=54, maka 54(+5) = 59!',
      explanation: 'Operasi berselang-seling ×2 dan +5. Setelah 27 × 2 = 54, langkah selanjutnya adalah 54 + 5 = 59.'
    },
    {
      id: 'TIU-51', category: 'TIU', subtopic: 'Numerik (Deret Angka)',
      question: 'Tentukan huruf berikutnya pada deret: A, C, F, J, O, ...',
      options: ['S', 'T', 'U', 'V', 'W'],
      answer: 2,
      fastTip: 'Ubah ke angka: A(1), C(3), F(6), J(10), O(15). Selisih: +2, +3, +4, +5 → lanjut +6 = 21 = U!',
      explanation: 'Posisi alfabet: 1 (+2)→ 3 (+3)→ 6 (+4)→ 10 (+5)→ 15 (+6)→ 21 yaitu huruf U.'
    },
    {
      id: 'TIU-52', category: 'TIU', subtopic: 'Numerik (Perbandingan Kuantitatif)',
      question: 'Diketahui P = 40% dari 150 dan Q = 3/5 dari 100. Hubungan yang tepat antara P dan Q adalah...',
      options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'],
      answer: 2,
      fastTip: 'P = 0,4 × 150 = 60. Q = 3/5 × 100 = 60. Sama persis → P = Q!',
      explanation: 'P = (40/100) × 150 = 60. Q = (3/5) × 100 = 60. Jadi P = Q.'
    },
    {
      id: 'TIU-53', category: 'TIU', subtopic: 'Numerik (Perbandingan Kuantitatif)',
      question: 'Jika x > 2, diketahui P = 3x + 4 dan Q = 2x + 6. Hubungan yang pasti benar antara P dan Q adalah...',
      options: ['P > Q', 'P < Q', 'P = Q', '2P = Q', 'Tidak dapat ditentukan'],
      answer: 0,
      fastTip: 'Kurangkan langsung: P − Q = (3x+4) − (2x+6) = x − 2. Karena x > 2 maka x − 2 > 0 ⇒ P > Q!',
      explanation: 'P − Q = x − 2. Karena diketahui x > 2, maka P − Q selalu positif sehingga P > Q.'
    },
    {
      id: 'TIU-54', category: 'TIU', subtopic: 'Numerik (Soal Cerita)',
      question: 'Suatu proyek pengarsipan digital dapat diselesaikan oleh 12 petugas dalam waktu 15 hari. Jika pimpinan ingin proyek selesai dalam 10 hari, berapa banyak TAMBAHAN petugas yang dibutuhkan?',
      options: ['4 orang', '6 orang', '8 orang', '12 orang', '18 orang'],
      answer: 1,
      fastTip: 'Berbalik nilai: Total pekerja = (12 × 15) / 10 = 18 orang. HATI-HATI ditanya TAMBAHAN → 18 − 12 = 6 orang!',
      explanation: 'Perbandingan berbalik nilai: P₂ = (12 × 15) / 10 = 18 petugas. Tambahan petugas = 18 − 12 = 6 orang.'
    },
    {
      id: 'TIU-55', category: 'TIU', subtopic: 'Numerik (Soal Cerita)',
      question: 'Sebuah mobil dinas melaju dari Kota A ke Kota B berjarak 210 km dengan kecepatan rata-rata 70 km/jam. Jika berangkat pukul 07.45 dan istirahat 15 menit di perjalanan, pukul berapa mobil tiba di Kota B?',
      options: ['10.45', '11.00', '11.15', '11.30', '10.30'],
      answer: 1,
      fastTip: 'Waktu jalan = 210 / 70 = 3 jam. Tambah istirahat 15 menit = 3 jam 15 menit. 07.45 + 3j 15m = 11.00!',
      explanation: 't = Jarak / Kecepatan = 210 / 70 = 3 jam. Total durasi termasuk istirahat = 3 jam 15 menit. Tiba: 07.45 + 03.15 = 11.00.'
    },
    {
      id: 'TIU-56', category: 'TIU', subtopic: 'Numerik (Soal Cerita)',
      question: 'Harga sebuah buku panduan SKD adalah Rp120.000. Toko memberi diskon 20%, lalu pembeli mendapat tambahan potongan 10% dari harga setelah diskon. Berapa yang harus dibayar pembeli?',
      options: ['Rp84.000', 'Rp86.400', 'Rp88.000', 'Rp90.000', 'Rp96.000'],
      answer: 1,
      fastTip: 'Jebakan diskon bertingkat (BUKAN 30%!): 120.000 × 0,8 = 96.000 → × 0,9 = 86.400!',
      explanation: 'Setelah diskon 20%: 80% × 120.000 = Rp96.000. Setelah diskon lagi 10%: 90% × 96.000 = Rp86.400.'
    },
    {
      id: 'TIU-57', category: 'TIU', subtopic: 'Numerik (Soal Cerita)',
      question: 'Rata-rata nilai tryout 4 orang peserta adalah 410. Setelah peserta ke-5 bergabung, rata-rata nilai kelimanya naik menjadi 420. Berapakah nilai peserta ke-5 tersebut?',
      options: ['430', '440', '450', '460', '470'],
      answer: 3,
      fastTip: 'Trik cepat rata-rata: 420 + (4 orang × kenaikan 10) = 420 + 40 = 460!',
      explanation: 'Total 4 orang = 4 × 410 = 1.640. Total 5 orang = 5 × 420 = 2.100. Nilai peserta ke-5 = 2.100 − 1.640 = 460.'
    },
    {
      id: 'TIU-58', category: 'TIU', subtopic: 'Numerik (Soal Cerita)',
      question: 'Perbandingan umur Rina dan Sinta saat ini adalah 3 : 5. Jika selisih umur mereka adalah 8 tahun, berapakah jumlah umur mereka berdua 4 tahun yang akan datang?',
      options: ['32 tahun', '36 tahun', '40 tahun', '44 tahun', '48 tahun'],
      answer: 2,
      fastTip: 'Selisih rasio 5−3 = 2 bagian = 8 tahun ⇒ 1 bagian = 4 tahun. Jumlah sekarang = (3+5)×4 = 32. 4 tahun lagi (+4 tiap orang = +8) ⇒ 32 + 8 = 40!',
      explanation: 'Rina = 3×4 = 12 th, Sinta = 5×4 = 20 th. 4 tahun lagi: 16 + 24 = 40 tahun.'
    },
    {
      id: 'TIU-59', category: 'TIU', subtopic: 'Numerik (Soal Cerita)',
      question: 'Mesin fotokopi A mampu mencetak 600 lembar dalam 10 menit, sedangkan mesin B mampu mencetak 600 lembar dalam 15 menit. Jika kedua mesin bekerja bersama-sama, berapa menit waktu untuk mencetak 600 lembar?',
      options: ['5 menit', '6 menit', '7,5 menit', '8 menit', '12,5 menit'],
      answer: 1,
      fastTip: 'Rumus cepat kerja bersama: (t₁ × t₂) / (t₁ + t₂) = (10 × 15) / (10 + 15) = 150 / 25 = 6 menit!',
      explanation: 'Kecepatan gabungan = 1/10 + 1/15 = 5/30 = 1/6 pekerjaan per menit, sehingga selesai dalam 6 menit.'
    },
    {
      id: 'TIU-60', category: 'TIU', subtopic: 'Figural (Penalaran Matriks)',
      question: 'Perhatikan pola matriks 3×3 berikut (setiap baris & kolom memuat 3 bentuk dan 3 warna berbeda tanpa berulang). Unsur yang tepat untuk mengisi kotak (?) adalah...',
      figureSvg: '<svg viewBox="0 0 228 228" class="matrix-board-svg" role="img" aria-label="Matriks 3x3"><g transform="translate(8,8)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><circle cx="32" cy="32" r="16" fill="#a78bfa"/></g><g transform="translate(82,8)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><rect x="17" y="17" width="30" height="30" rx="5" fill="#60a5fa"/></g><g transform="translate(156,8)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><polygon points="32,14 49,48 15,48" fill="#fb923c"/></g><g transform="translate(8,82)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><rect x="17" y="17" width="30" height="30" rx="5" fill="#fb923c"/></g><g transform="translate(82,82)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><polygon points="32,14 49,48 15,48" fill="#a78bfa"/></g><g transform="translate(156,82)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><circle cx="32" cy="32" r="16" fill="#60a5fa"/></g><g transform="translate(8,156)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><polygon points="32,14 49,48 15,48" fill="#60a5fa"/></g><g transform="translate(82,156)"><rect width="64" height="64" rx="12" fill="#23232c" stroke="#3f3f4e"/><circle cx="32" cy="32" r="16" fill="#fb923c"/></g><g transform="translate(156,156)"><rect width="64" height="64" rx="12" fill="#2c2240" stroke="#f472b6" stroke-width="2" stroke-dasharray="5 4"/><text x="32" y="42" text-anchor="middle" fill="#f9a8d4" font-size="24" font-weight="800">?</text></g></svg>',
      options: ['Lingkaran Ungu', 'Persegi Ungu', 'Segitiga Ungu', 'Persegi Biru', 'Persegi Oranye'],
      answer: 1,
      fastTip: 'Cek baris 3: sudah ada Segitiga (Biru) & Lingkaran (Oranye) → yang kurang: Bentuk PERSEGI & Warna UNGU!',
      explanation: 'Setiap baris dan kolom memuat {Lingkaran, Persegi, Segitiga} dan {Ungu, Biru, Oranye}. Baris ke-3 belum memiliki Persegi dan belum memiliki warna Ungu ⇒ Persegi Ungu.'
    },
    {
      id: 'TIU-61', category: 'TIU', subtopic: 'Figural (Serial)',
      question: 'Sebuah anak panah mula-mula menunjuk ke arah UTARA (atas). Pada langkah ke-1 panah berputar 90° searah jarum jam, langkah ke-2 berputar 90° searah jarum jam lagi, dan seterusnya. Ke arah manakah panah menunjuk pada langkah ke-6?',
      options: ['Utara (Atas)', 'Timur (Kanan)', 'Selatan (Bawah)', 'Barat (Kiri)', 'Timur Laut'],
      answer: 2,
      fastTip: '4 kali putar 90° = kembali ke awal (Utara). Sisa 6 mod 4 = 2 kali putar 90° ⇒ Utara → Timur → SELATAN!',
      explanation: 'Setiap 4 langkah panah kembali ke Utara (langkah ke-4 = Utara). Langkah ke-5 = Timur, langkah ke-6 = Selatan.'
    },
    {
      id: 'TIU-62', category: 'TIU', subtopic: 'Figural (Analogi)',
      question: 'Perhatikan hubungan figural berikut: [Segitiga besar putih dengan 1 titik hitam di dalam] berubah menjadi [Segitiga kecil hitam dengan 2 titik putih di dalam]. Maka [Persegi besar putih dengan 2 titik hitam di dalam] akan berubah menjadi...',
      options: [
        'Persegi besar hitam dengan 2 titik putih di dalam',
        'Persegi kecil hitam dengan 3 titik putih di dalam',
        'Persegi kecil putih dengan 3 titik hitam di dalam',
        'Lingkaran kecil hitam dengan 3 titik putih di dalam',
        'Persegi kecil hitam dengan 1 titik putih di dalam'
      ],
      answer: 1,
      fastTip: '3 aturan transformasi: Besar→Kecil, Warna terbalik (Putih↔Hitam), Titik +1! Persegi besar putih 2 titik ⇒ Persegi kecil hitam 3 titik putih.',
      explanation: 'Aturan perubahan: ukuran mengecil, warna bangun dan titik saling bertukar (putih↔hitam), dan jumlah titik bertambah 1 (2→3).'
    },
    {
      id: 'TIU-63', category: 'TIU', subtopic: 'Figural (Penalaran Matriks)',
      question: 'Pada sebuah matriks 3×3 berisi titik-titik hitam, baris pertama memiliki (2, 4, 6) titik dan baris kedua memiliki (3, 5, 8) titik. Jika baris ketiga dimulai dengan (1, 6, ?), pola penjumlahan kolom-ke-1 + kolom-ke-2 = kolom-ke-3 menghasilkan jumlah titik pada (?) sebanyak...',
      options: ['5 titik', '6 titik', '7 titik', '8 titik', '9 titik'],
      answer: 2,
      fastTip: 'Cek aturan: Baris 1: 2+4=6 ✓; Baris 2: 3+5=8 ✓; maka Baris 3: 1+6 = 7 titik!',
      explanation: 'Setiap baris mengikuti pola penjumlahan dua kotak pertama sama dengan kotak ketiga: 1 + 6 = 7 titik.'
    },
    {
      id: 'TIU-64', category: 'TIU', subtopic: 'Verbal (Penalaran Induktif)',
      question: 'Sebuah survei menunjukkan bahwa 82% pegawai yang mengikuti program mentoring kerja selama 3 bulan merasa lebih percaya diri mengoperasikan aplikasi keuangan baru. Namun survei tersebut hanya diikuti oleh 15 pegawai yang mendaftar secara sukarela. Kritik metodologis paling tepat terhadap generalisasi hasil survei tersebut adalah...',
      options: [
        'Program mentoring seharusnya berlangsung selama 2 tahun penuh',
        'Ukuran sampel sangat kecil dan bersifat sukarela (selection bias) sehingga belum tentu mewakili seluruh pegawai',
        'Aplikasi keuangan baru pasti terlalu rumit untuk semua orang',
        'Persentase 82% tidak bisa dihitung dari 15 orang secara bulat',
        'Survei tidak menanyakan merek komputer yang dipakai peserta'
      ],
      answer: 1,
      fastTip: 'Induktif 2026: Sampel kecil + sukarela = BIAS SELEKSI (tidak representatif untuk seluruh populasi)!',
      explanation: 'Dalam penalaran induktif, sampel kecil yang dipilih secara sukarela rentan bias karena peserta sukarela biasanya memang sudah termotivasi sejak awal.'
    },
    {
      id: 'TIU-65', category: 'TIU', subtopic: 'Numerik (Perbandingan Kuantitatif)',
      question: 'Seorang peserta menjawab 26 soal TWK benar (skor +5/soal) dan 20 soal TIU benar (skor +5/soal). Jika P = total skor TWK + TIU peserta tersebut dan Q = 225, maka hubungan P dan Q adalah...',
      options: ['P > Q', 'P < Q', 'P = Q', 'P = Q + 15', 'Tidak dapat ditentukan'],
      answer: 0,
      fastTip: 'P = (26 + 20) × 5 = 46 × 5 = 230. Bandingkan dengan Q = 225 ⇒ P > Q!',
      explanation: 'Total soal benar = 26 + 20 = 46 soal. P = 46 × 5 = 230. Karena 230 > 225, maka P > Q.'
    }
  ];

  // ==================== +30 SOAL TKP BARU (TKP-46 s.d. TKP-75) ====================
  const EXTRA_TKP = [
    {
      id: 'TKP-46', category: 'TKP', subtopic: 'Pelayanan Publik',
      question: 'Seorang ibu membawa bayi yang menangis kencang saat mengantre di ruang pelayanan publik yang padat. Nomor antreannya masih 15 urutan lagi. Tindakan Anda sebagai petugas adalah...',
      options: [
        'Membiarkannya tetap menunggu di kursi biasa agar adil bagi semua pemohon',
        'Mengarahkan ibu tersebut ke ruang laktasi/kursi prioritas ibu menyusui dan memfasilitasi layanan jalur prioritas sesuai SOP kelompok rentan',
        'Memintanya keluar sebentar sampai bayinya berhenti menangis',
        'Menyuruh petugas kebersihan menenangkan bayinya',
        'Langsung memotong antrean tanpa memberi tahu pemohon lain'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Pelayanan inklusif kelompok rentan (ibu menyusui/lansia/disabilitas) + sesuai SOP = Poin 5!',
      explanation: 'Poin 5 (B): Pelayanan publik prima wajib ramah kelompok rentan dengan menyediakan ruang laktasi dan jalur prioritas resmi sesuai standar layanan.'
    },
    {
      id: 'TKP-47', category: 'TKP', subtopic: 'Pelayanan Publik',
      question: 'Warga mengirim keluhan melalui media sosial resmi instansi tentang kesalahan cetak nama pada surat keterangannya. Sebagai admin layanan, langkah pertama terbaik Anda adalah...',
      options: [
        'Menghapus komentar tersebut agar citra instansi tidak rusak',
        'Membalas dengan sopan, meminta maaf atas kekeliruan, mengarahkan ke kanal pesan pribadi untuk data pribadi, dan segera memproses perbaikan gratis',
        'Menyalahkan warga karena tidak memeriksa berkas sebelum pulang',
        'Membiarkan komentar tersebut hingga atasan membacanya minggu depan',
        'Meminta warga mengunggah foto KTP-nya di kolom komentar publik'
      ],
      scores: [1, 5, 2, 3, 4],
      fastTip: 'Tangani komplain medsos: Sopan + Minta maaf + Lindungi data pribadi (DM) + Solusi cepat = Poin 5!',
      explanation: 'Poin 5 (B): Respons cepat, empati, melindungi privasi data warga (tidak meminta KTP di kolom publik), dan memberi perbaikan tuntas.'
    },
    {
      id: 'TKP-48', category: 'TKP', subtopic: 'Pelayanan Publik',
      question: 'Anda bertugas di loket informasi dan mendapati banyak pemohon yang selalu menanyakan persyaratan yang sama berulang-ulang setiap hari. Inisiatif terbaik Anda adalah...',
      options: [
        'Tetap menjawab seadanya meski mulai merasa lelah',
        'Mengusulkan papan infografis persyaratan yang jelas, QR code panduan digital, dan daftar cek mandiri di pintu masuk',
        'Meminta pemohon mencari sendiri infonya di internet sebelum datang',
        'Menempelkan fotokopi peraturan setebal 20 halaman di dinding',
        'Mengurangi jam buka loket informasi agar tidak kewalahan'
      ],
      scores: [3, 5, 2, 4, 1],
      fastTip: 'Inovasi pelayanan berkelanjutan (infografis + QR digital + checklist mandiri) selalu Poin 5!',
      explanation: 'Poin 5 (B): Proaktif menciptakan solusi informatif yang mudah dipahami semua kalangan dan meningkatkan efisiensi layanan.'
    },
    {
      id: 'TKP-49', category: 'TKP', subtopic: 'Pelayanan Publik',
      question: 'Menjelang libur panjang, jumlah pemohon layanan meningkat dua kali lipat sementara satu rekan loket sedang cuti melahirkan. Sikap Anda adalah...',
      options: [
        'Mengeluh kepada pemohon bahwa pegawai sedang kurang',
        'Berkoordinasi dengan atasan untuk mengatur pembagian tugas sementara, mengoptimalkan alur antrean, dan tetap melayani ramah sesuai jam layanan',
        'Mempercepat layanan dengan melewati tahap verifikasi berkas',
        'Menutup loket lebih awal ketika kuota hari biasanya sudah tercapai',
        'Bekerja santai seperti biasa meski antrean menumpuk'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Tetap jaga kualitas + koordinasi tim + jangan langgar SOP verifikasi = Poin 5!',
      explanation: 'Poin 5 (B): Mengutamakan koordinasi tim, menjaga kualitas verifikasi, dan mempertahankan keramahan layanan meski beban meningkat.'
    },
    {
      id: 'TKP-50', category: 'TKP', subtopic: 'Pelayanan Publik',
      question: 'Seorang warga merasa sangat terbantu dengan pelayanan Anda lalu menyelipkan uang tunai ke dalam map berkas sebagai "uang terima kasih". Sikap Anda adalah...',
      options: [
        'Menerimanya secara diam-diam karena itu diberikan secara ikhlas',
        'Menolak secara halus dan santun sambil menjelaskan bahwa seluruh layanan gratis dan sudah menjadi kewajiban ASN',
        'Memarahinya di depan umum karena dianggap mencoba menyuap',
        'Menerimanya lalu memasukkannya ke kas makan siang pegawai',
        'Memintanya memberikan langsung di luar jam kantor saja'
      ],
      scores: [1, 5, 3, 2, 4],
      fastTip: 'Tolak gratifikasi dengan SANTUN + EDUKASI (bukan marah-marah, bukan juga dibagi ke kas kantor) = Poin 5!',
      explanation: 'Poin 5 (B): Menolak pungli/gratifikasi secara tegas namun tetap santun dan edukatif mencerminkan integritas serta pelayanan prima.'
    },
    {
      id: 'TKP-51', category: 'TKP', subtopic: 'Jejaring Kerja',
      question: 'Unit Anda harus berkolaborasi dengan dinas lain untuk program pengentasan stunting, namun komunikasi antar-staf sering lambat karena berbeda aplikasi kerja. Langkah Anda adalah...',
      options: [
        'Menunggu surat resmi tertulis saja meski memakan waktu lama',
        'Menginisiasi kanal koordinasi resmi bersama, menyepakati jadwal sinkronisasi rutin, dan membagi PIC yang jelas di tiap instansi',
        'Mengerjakan bagian unit sendiri tanpa peduli progres dinas lain',
        'Melaporkan dinas lain kepada pimpinan karena dianggap lamban',
        'Meminta proyek dipisahkan saja agar tidak perlu berkoordinasi'
      ],
      scores: [3, 5, 2, 4, 1],
      fastTip: 'Jejaring Kerja Poin 5 = Inisiatif bangun jembatan komunikasi + PIC jelas + sinergi lintas instansi!',
      explanation: 'Poin 5 (B): Kolaboratif membangun tata kelola koordinasi yang efektif lintas instansi demi tujuan bersama.'
    },
    {
      id: 'TKP-52', category: 'TKP', subtopic: 'Jejaring Kerja',
      question: 'Seorang rekan kerja baru tampak canggung dan belum akrab dengan tim sehingga ragu bertanya saat kesulitan memahami alur kerja. Sikap Anda adalah...',
      options: [
        'Menunggu ia bertanya terlebih dahulu agar tidak terkesan ikut campur',
        'Menyapa ramah, mengenalkannya kepada anggota tim lain, dan menawarkan pendampingan singkat agar ia cepat beradaptasi',
        'Membiarkannya belajar mandiri seperti pengalaman saya dulu',
        'Melaporkan kepada atasan bahwa pegawai baru kurang proaktif',
        'Menyuruhnya membaca dokumen SOP tebal sendirian di mejanya'
      ],
      scores: [3, 5, 2, 1, 4],
      fastTip: 'Rangkul rekan baru secara hangat + bantu onboarding hingga nyaman = Poin 5!',
      explanation: 'Poin 5 (B): Menciptakan lingkungan kerja suportif, harmonis, dan mempercepat kolaborasi tim.'
    },
    {
      id: 'TKP-53', category: 'TKP', subtopic: 'Jejaring Kerja',
      question: 'Dua rekan dalam tim Anda berselisih pendapat tajam mengenai metode penyajian data laporan hingga suasana rapat menjadi tegang. Sebagai sesama anggota tim, Anda...',
      options: [
        'Memihak rekan yang paling dekat secara personal',
        'Menjadi penengah netral, merangkum keunggulan kedua usulan secara objektif, dan mengajak tim mengambil jalan tengah berbasis data',
        'Keluar dari ruang rapat sampai mereka selesai berdebat',
        'Diam saja sambil bermain ponsel karena bukan ketua tim',
        'Meminta rapat dibubarkan dan menyerahkan keputusan penuh ke atasan'
      ],
      scores: [1, 5, 2, 3, 4],
      fastTip: 'Konflik tim → Penengah objektif + fokus solusi berbasis data (win-win) = Poin 5!',
      explanation: 'Poin 5 (B): Mampu mengelola konflik secara konstruktif, menjaga harmoni, dan mengarahkan tim kembali ke tujuan bersama.'
    },
    {
      id: 'TKP-54', category: 'TKP', subtopic: 'Jejaring Kerja',
      question: 'Anda mendapat undangan lokakarya lintas kementerian tentang inovasi pelayanan publik di sela rutinitas kantor. Respons terbaik Anda adalah...',
      options: [
        'Menolaknya karena takut pekerjaan rutin terganggu',
        'Mengatur penyelesaian tugas prioritas, meminta izin atasan, aktif membangun jejaring di lokakarya, lalu membagikan ilmunya ke tim',
        'Hadir hanya untuk mengisi daftar absen lalu pulang lebih awal',
        'Datang namun hanya duduk diam tanpa berinteraksi dengan peserta lain',
        'Menyuruh rekan lain yang lebih senggang tanpa berdiskusi dulu'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Manfaatkan peluang jejaring + tetap jaga tugas utama + transfer ilmu ke tim = Poin 5!',
      explanation: 'Poin 5 (B): Menunjukkan keterbukaan belajar, tanggung jawab tugas, perluasan jejaring, dan semangat berbagi pengetahuan.'
    },
    {
      id: 'TKP-55', category: 'TKP', subtopic: 'Jejaring Kerja',
      question: 'Saat proyek tim berhasil meraih penghargaan instansi, atasan memuji kontribusi Anda secara khusus di depan umum. Sikap Anda adalah...',
      options: [
        'Mengakui bahwa keberhasilan itu memang berkat kerja keras saya pribadi',
        'Berterima kasih dengan rendah hati dan menegaskan bahwa capaian tersebut merupakan hasil kerja sama seluruh anggota tim',
        'Merasa tidak layak dan menolak penghargaan tersebut',
        'Diam saja tanpa menyebutkan peran rekan-rekan lain',
        'Mengusulkan agar bonus hanya diberikan kepada saya dan ketua tim'
      ],
      scores: [2, 5, 3, 4, 1],
      fastTip: 'Kerendahan hati + apresiasi kontribusi seluruh tim = Poin 5!',
      explanation: 'Poin 5 (B): Memperkuat kepercayaan dan solidaritas tim dengan mengapresiasi kontribusi kolektif.'
    },
    {
      id: 'TKP-56', category: 'TKP', subtopic: 'Sosial Budaya',
      question: 'Di lingkungan tempat tinggal dinas yang baru, warga memiliki tradisi gotong royong setiap hari Minggu pagi yang berbeda dengan kebiasaan di kota asal Anda. Sikap Anda adalah...',
      options: [
        'Tidak ikut karena hari Minggu adalah waktu istirahat pribadi',
        'Ikut berpartisipasi aktif dalam gotong royong sambil mengenal tetangga dan menghormati tradisi setempat',
        'Hanya menyumbang uang konsumsi tanpa pernah hadir bertatap muka',
        'Mengkritik tradisi tersebut karena dianggap kurang modern',
        'Menunggu diundang secara resmi oleh ketua RT baru mau keluar rumah'
      ],
      scores: [2, 5, 4, 1, 3],
      fastTip: 'Adaptasi sosial budaya = Terjun aktif berbaur & menghormati kearifan lokal = Poin 5!',
      explanation: 'Poin 5 (B): Menunjukkan keterbukaan, kepekaan sosial, dan integrasi harmonis dengan masyarakat setempat.'
    },
    {
      id: 'TKP-57', category: 'TKP', subtopic: 'Sosial Budaya',
      question: 'Saat jam makan siang bersama di kantor, seorang rekan dari daerah lain membawa makanan khas yang aromanya cukup menyengat bagi sebagian orang. Sikap Anda adalah...',
      options: [
        'Menyindirnya di depan rekan lain agar tidak membawa makanan itu lagi',
        'Tetap bersikap sopan, menghargai keberagaman kuliner, dan menjaga suasana makan siang tetap nyaman bagi semua',
        'Langsung pindah meja sambil menutup hidung secara mencolok',
        'Membuat aturan tidak tertulis melarang makanan daerah di ruang makan',
        'Membicarakannya di grup chat khusus tanpa dirinya'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Toleransi + sopan santun + hargai keragaman budaya = Poin 5!',
      explanation: 'Poin 5 (B): Menghormati keragaman latar belakang budaya rekan kerja serta menjaga etika pergaulan harmonis.'
    },
    {
      id: 'TKP-58', category: 'TKP', subtopic: 'Sosial Budaya',
      question: 'Anda ditugaskan mensosialisasikan program pemerintah di daerah yang mayoritas warganya lebih nyaman berkomunikasi menggunakan bahasa daerah. Langkah terbaik Anda adalah...',
      options: [
        'Tetap menggunakan bahasa teknis birokrasi yang kaku agar terlihat resmi',
        'Menggandeng tokoh lokal/penerjemah daerah, mempelajari sapaan lokal, dan menyampaikan materi dengan contoh dekat keseharian warga',
        'Meminta warga belajar bahasa formal terlebih dahulu sebelum sosialisasi',
        'Hanya membagikan brosur teks panjang lalu langsung pulang',
        'Mempersingkat acara menjadi 5 menit karena sulit berkomunikasi'
      ],
      scores: [2, 5, 1, 4, 3],
      fastTip: 'Komunikasi lintas budaya: Gandeng tokoh lokal + bahasa membumi + pelajari sapaan lokal = Poin 5!',
      explanation: 'Poin 5 (B): Strategi komunikasi inklusif yang menghargai budaya lokal memastikan pesan program pemerintah benar-benar dipahami warga.'
    },
    {
      id: 'TKP-59', category: 'TKP', subtopic: 'Sosial Budaya',
      question: 'Dalam sebuah kepanitiaan acara kantor, muncul usulan tema dekorasi yang hanya menonjolkan satu budaya tertentu padahal pegawai berasal dari berbagai suku dan agama. Sikap Anda adalah...',
      options: [
        'Menyetujui saja asalkan acaranya cepat selesai',
        'Mengusulkan tema Nusantara inklusif yang merepresentasikan keberagaman budaya seluruh pegawai secara harmonis',
        'Memprotes keras dan menolak menjadi panitia',
        'Mengusulkan budaya daerah asal saya sendiri saja yang dipakai',
        'Diam saja meski merasa kurang adil'
      ],
      scores: [3, 5, 2, 1, 4],
      fastTip: 'Keberagaman → Dorong representasi inklusif Nusantara secara santun = Poin 5!',
      explanation: 'Poin 5 (B): Mengedepankan persatuan dalam keberagaman (Bhinneka Tunggal Ika) secara konstruktif.'
    },
    {
      id: 'TKP-60', category: 'TKP', subtopic: 'Sosial Budaya',
      question: 'Seorang rekan kerja sedang menjalankan ibadah puasa di hari tertentu sementara Anda tidak. Saat makan di ruang kerja bersama, sikap yang paling tepat adalah...',
      options: [
        'Makan dengan bebas di dekat mejanya karena itu hak pribadi',
        'Menghormatinya dengan makan di ruang pantry/kantin yang disediakan agar suasana kerja tetap saling menghargai',
        'Menyuruhnya pindah ruangan saat jam makan siang',
        'Tidak makan seharian agar terlihat sama dengannya',
        'Mengajaknya berbuka lebih awal sebagai candaan'
      ],
      scores: [2, 5, 1, 4, 3],
      fastTip: 'Toleransi beragama yang dewasa & tenggang rasa = Poin 5!',
      explanation: 'Poin 5 (B): Wujud nyata tenggang rasa dan penghormatan terhadap keyakinan rekan kerja tanpa bersikap berlebihan.'
    },
    {
      id: 'TKP-61', category: 'TKP', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Instansi Anda mulai memanfaatkan alat Kecerdasan Buatan (AI) untuk membantu merangkum naskah dinas. Rekan Anda hendak memasukkan dokumen rahasia berisi data NIK dan rekening warga ke situs AI publik gratis. Sikap Anda adalah...',
      options: [
        'Membiarkannya agar pekerjaan selesai lebih cepat',
        'Segera mengingatkan dengan santun tentang risiko kebocoran data pribadi (UU PDP), melarang input data sensitif ke AI publik, dan menyarankan anonimisasi atau kanal resmi instansi',
        'Ikut mengunggah data rahasia lain untuk menguji kehebatan AI tersebut',
        'Melarang total penggunaan teknologi digital apa pun di kantor',
        'Menunggu terjadi kebocoran data dulu baru melapor ke pimpinan'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'TIK 2026: Adaptif AI = YA, tetapi WAJIB jaga kerahasiaan data/UU PDP (jangan masukkan data rahasia ke AI publik)!',
      explanation: 'Poin 5 (B): Pemanfaatan AI di birokrasi harus dibarengi literasi keamanan siber dan kepatuhan UU Pelindungan Data Pribadi (UU PDP).'
    },
    {
      id: 'TKP-62', category: 'TKP', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Kantor mewajibkan penggunaan autentikasi dua faktor (2FA) dan penggantian kata sandi berkala pada portal kerja, namun beberapa rekan mengeluh karena dianggap merepotkan. Respons Anda adalah...',
      options: [
        'Ikut mengeluh dan mencari cara mematikan fitur 2FA',
        'Langsung mengaktifkan 2FA pada akun sendiri, menjelaskan manfaatnya mencegah peretasan, dan membantu rekan yang bingung cara mengaturnya',
        'Menulis kata sandi di kertas tempel pada layar monitor agar tidak lupa',
        'Menggunakan kata sandi sederhana "123456" supaya mudah diingat',
        'Membiarkan rekan lain tidak mengaktifkannya selama akun saya aman'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Keamanan siber: Teladani dulu + edukasi manfaat + bantu rekan setting 2FA = Poin 5!',
      explanation: 'Poin 5 (B): Proaktif menerapkan keamanan informasi, mengedukasi, dan membantu rekan beradaptasi dengan standar keamanan TIK.'
    },
    {
      id: 'TKP-63', category: 'TKP', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Anda diminta membuat rekap data bulanan dari 500 baris laporan yang biasanya dikerjakan manual selama 2 hari. Anda tahu fitur rumus/otomasi spreadsheet dapat menyelesaikannya dalam 1 jam. Langkah Anda adalah...',
      options: [
        'Tetap mengerjakannya secara manual agar terlihat sibuk selama 2 hari',
        'Membuat template otomatis yang akurat, memverifikasi hasilnya, lalu membagikan template tersebut kepada tim agar kinerja seluruh unit meningkat',
        'Menggunakan rumus otomatis secara diam-diam tanpa memberi tahu siapa pun',
        'Menyerahkan pekerjaan ke staf magang saja',
        'Mengabaikan validasi data asalkan cepat selesai'
      ],
      scores: [2, 5, 4, 1, 3],
      fastTip: 'Otomasi TIK + tetap verifikasi akurasi + bagikan template ke tim = Poin 5!',
      explanation: 'Poin 5 (B): Mengoptimalkan TIK untuk efisiensi kerja secara akuntabel sekaligus mendiseminasikan inovasi kepada tim.'
    },
    {
      id: 'TKP-64', category: 'TKP', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Saat rapat daring (video conference) penting bersama instansi daerah, koneksi internet Anda tiba-tiba tidak stabil sehingga suara terputus-putus. Tindakan profesional Anda adalah...',
      options: [
        'Langsung keluar dari rapat tanpa memberi kabar apa pun',
        'Segera beralih ke jaringan cadangan/tethering, mematikan kamera sementara demi kestabilan audio, dan menginformasikan kondisi dengan sopan di kolom chat',
        'Tetap berbicara terus meski peserta lain tidak bisa mendengar',
        'Menyalahkan panitia rapat atas gangguan jaringan',
        'Menunggu rapat selesai baru menanyakan hasilnya besok'
      ],
      scores: [1, 5, 2, 3, 4],
      fastTip: 'Kendala teknis rapat daring: Cari jaringan cadangan + matikan kamera untuk stabilkan suara + konfirmasi di chat = Poin 5!',
      explanation: 'Poin 5 (B): Menunjukkan kesiapan teknis (problem solving digital) dan etika komunikasi daring yang profesional.'
    },
    {
      id: 'TKP-65', category: 'TKP', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Anda menerima pesan WhatsApp dari nomor tidak dikenal mengaku sebagai pimpinan yang meminta dikirimkan file berekstensi `.apk` atau kode OTP segera. Langkah terbaik Anda adalah...',
      options: [
        'Langsung mengirimkan kode OTP karena takut dianggap tidak patuh',
        'Tidak memberikan OTP/tidak menginstal file, melakukan verifikasi langsung ke nomor resmi pimpinan, dan memperingatkan grup kantor tentang modus penipuan tersebut',
        'Membalas pesan dengan marah-marah',
        'Memblokir nomornya saja tanpa memberi tahu rekan lain',
        'Mencoba menginstal file `.apk` di ponsel cadangan karena penasaran'
      ],
      scores: [1, 5, 3, 4, 2],
      fastTip: 'Anti-phishing/social engineering: Tolak OTP/APK + verifikasi kanal resmi + peringatkan rekan kantor = Poin 5!',
      explanation: 'Poin 5 (B): Melindungi aset digital pribadi sekaligus mencegah rekan kerja lain menjadi korban penipuan siber.'
    },
    {
      id: 'TKP-66', category: 'TKP', subtopic: 'Profesionalisme',
      question: 'Anda diberikan dua tugas penting dengan tenggat waktu hampir bersamaan dari atasan langsung dan ketua tim proyek. Sikap profesional Anda adalah...',
      options: [
        'Mengerjakan salah satunya saja dan melupakan tugas lainnya',
        'Memetakan tingkat urgensi keduanya, berkomunikasi terbuka dengan atasan & ketua tim untuk menyepakati prioritas, lalu menuntaskan keduanya tepat waktu',
        'Menolak tugas kedua secara sepihak karena merasa terbebani',
        'Mengerjakan keduanya terburu-buru tanpa memeriksa kualitas',
        'Menyerahkan tugas tersebut ke rekan kerja tanpa izin atasan'
      ],
      scores: [1, 5, 2, 4, 3],
      fastTip: 'Bentrok deadline → Skala prioritas + komunikasi terbuka + tuntaskan berkualitas = Poin 5!',
      explanation: 'Poin 5 (B): Manajemen waktu yang matang, komunikasi proaktif, dan komitmen pada kualitas hasil kerja.'
    },
    {
      id: 'TKP-67', category: 'TKP', subtopic: 'Profesionalisme',
      question: 'Saat mengevaluasi kinerja bulanan, atasan memberi kritik tajam bahwa gaya penulisan laporan Anda masih terlalu bertele-tele. Respons Anda adalah...',
      options: [
        'Membela diri bahwa laporan saya sudah lengkap dan panjang',
        'Menerima masukan dengan terbuka, menanyakan contoh format ringkas yang diharapkan, dan segera memperbaiki laporan berikutnya',
        'Merasa tersinggung lalu mengurangi komunikasi dengan atasan',
        'Tetap menulis dengan gaya lama karena sudah terbiasa',
        'Meminta rekan lain menuliskan laporan saya seterusnya'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Growth mindset: Terima kritik terbuka + minta standar jelas + langsung perbaiki = Poin 5!',
      explanation: 'Poin 5 (B): Profesional sejati memandang umpan balik konstruktif sebagai bahan bakar peningkatan kompetensi.'
    },
    {
      id: 'TKP-68', category: 'TKP', subtopic: 'Profesionalisme',
      question: 'Anda menemukan ketidaksesuaian data anggaran kecil pada draf laporan sebelum dicetak, padahal rekan yang menyusunnya sedang terburu-buru ingin segera menyerahkannya. Tindakan Anda adalah...',
      options: [
        'Membiarkannya karena selisih angkanya sangat kecil',
        'Menyampaikan temuan secara sopan, bersama-sama memeriksa sumber data asli, dan memastikan angka diperbaiki sebelum diserahkan',
        'Menyebarkan kesalahan rekan tersebut ke grup besar kantor',
        'Mengubah angkanya secara sepihak tanpa memberi tahu rekan tersebut',
        'Menandatangani saja agar tidak memperlambat pengiriman'
      ],
      scores: [2, 5, 1, 4, 3],
      fastTip: 'Integritas + ketelitian: Koreksi santun + cek bukti asli sebelum diserahkan = Poin 5!',
      explanation: 'Poin 5 (B): Akuntabilitas tidak mengenal kompromi pada kesalahan data sekecil apa pun, disampaikan secara etis dan kolaboratif.'
    },
    {
      id: 'TKP-69', category: 'TKP', subtopic: 'Profesionalisme',
      question: 'Karena keterbatasan anggaran, perjalanan dinas yang biasanya memakai fasilitas lengkap kini dialihkan ke skema hemat sesuai aturan efisiensi negara. Sikap Anda adalah...',
      options: [
        'Menolak tugas dinas luar tersebut karena fasilitas berkurang',
        'Menerima kebijakan efisiensi dengan lapang dada, tetap menjalankan misi dinas secara maksimal, dan mempertanggungjawabkan biaya secara transparan',
        'Membuat nota pengeluaran tambahan agar anggaran tetap maksimal',
        'Mengeluh di media sosial mengenai kebijakan kantor',
        'Menjalankan tugas sekadarnya saja sesuai besarnya fasilitas'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Komitmen tugas + dukung efisiensi negara + pertanggungjawaban jujur = Poin 5!',
      explanation: 'Poin 5 (B): Mendahulukan kepentingan negara, profesional dalam keterbatasan, serta jujur dalam pertanggungjawaban anggaran.'
    },
    {
      id: 'TKP-70', category: 'TKP', subtopic: 'Profesionalisme',
      question: 'Anda melihat fasilitas printer dan kertas kantor sering dipakai seorang rekan untuk mencetak tugas kuliah pribadinya dalam jumlah banyak. Sikap Anda adalah...',
      options: [
        'Ikut memakai fasilitas kantor untuk keperluan pribadi agar adil',
        'Mengingatkannya secara pribadi dan santun tentang aturan penggunaan barang milik negara (BMN) hanya untuk kepentingan dinas',
        'Membiarkannya karena tidak mau merusak pertemanan',
        'Memfotonya diam-diam lalu mengunggahnya ke media sosial',
        'Mematikan printer setiap kali ia mendekat'
      ],
      scores: [1, 5, 3, 2, 4],
      fastTip: 'Jaga aset negara (BMN) + tegur secara santun & pribadi = Poin 5!',
      explanation: 'Poin 5 (B): Peduli pada akuntabilitas aset negara sekaligus menjaga etika menegur rekan kerja secara bermartabat.'
    },
    {
      id: 'TKP-71', category: 'TKP', subtopic: 'Anti Radikalisme',
      question: 'Di lingkungan tempat tinggal Anda, muncul selebaran anonim yang menghasut warga agar menolak simbol-simbol negara dan mengajak memboikot kegiatan masyarakat umum. Langkah paling tepat Anda sebagai ASN adalah...',
      options: [
        'Mengabaikannya karena itu bukan urusan kantor saya',
        'Tetap tenang, mengedukasi warga sekitar untuk tidak terprovokasi, dan melaporkan temuan selebaran tersebut kepada ketua RT/RW serta aparat berwenang',
        'Ikut menyebarkan foto selebaran tersebut ke semua grup WA tanpa keterangan',
        'Mendatangi penyebar selebaran sendirian dengan emosi',
        'Memindahkan tempat tinggal segera tanpa melapor'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Anti Radikalisme Poin 5: Tenang + edukasi/cegah provokasi + lapor jalur resmi (RT/aparat)!',
      explanation: 'Poin 5 (B): Deteksi dini, pencegahan provokasi, dan pelaporan melalui jalur resmi aparat merupakan peran strategis ASN menjaga NKRI.'
    },
    {
      id: 'TKP-72', category: 'TKP', subtopic: 'Anti Radikalisme',
      question: 'Seorang rekan kerja mulai sering melontarkan ujaran intoleran yang merendahkan pemeluk agama lain dan menganggap sistem Pancasila tidak layak diikuti. Respons terbaik Anda adalah...',
      options: [
        'Membiarkannya karena itu dianggap kebebasan berpendapat',
        'Mengajaknya berdialog santun dengan argumen konstitusi & nilai BerAKHLAK, serta bila tetap memprovokasi/menyebar paham anti-Pancasila melaporkannya melalui mekanisme pembinaan atasan',
        'Langsung memusuhinya dan mengajak seluruh pegawai mengucilkannya',
        'Ikut mendengarkan tanpa pernah menanggapi agar aman',
        'Berdebat keras di ruang pelayanan di depan warga'
      ],
      scores: [2, 5, 3, 4, 1],
      fastTip: 'Dialog persuasif + jaga nilai Pancasila + lapor mekanisme pembinaan resmi jika berlanjut = Poin 5!',
      explanation: 'Poin 5 (B): Memadukan pendekatan persuasif/dialogis dengan ketegasan menjaga ideologi Pancasila dan mekanisme pembinaan organisasi.'
    },
    {
      id: 'TKP-73', category: 'TKP', subtopic: 'Anti Radikalisme',
      question: 'Menjelang pemilihan kepala daerah, Anda diundang menjadi anggota grup pesan yang ternyata berisi kampanye dan ujaran kebencian terhadap salah satu pasangan calon. Tindakan Anda adalah...',
      options: [
        'Tetap berada di grup secara pasif untuk memantau berita',
        'Segera keluar dari grup setelah menyampaikan dengan sopan bahwa sebagai ASN wajib menjaga netralitas penuh dan menolak ujaran kebencian',
        'Ikut memberi stiker tertawa pada candaan bernada kebencian',
        'Mengajak rekan kantor lain masuk ke grup tersebut',
        'Menunggu pemilu selesai baru keluar dari grup'
      ],
      scores: [3, 5, 1, 2, 4],
      fastTip: 'Netralitas ASN = Tegas keluar dari grup kampanye/kebencian dengan sikap santun = Poin 5!',
      explanation: 'Poin 5 (B): Menunjukkan integritas netralitas ASN dan sikap tegas menolak konten provokatif/ujaran kebencian.'
    },
    {
      id: 'TKP-74', category: 'TKP', subtopic: 'Anti Radikalisme',
      question: 'Sebuah artikel daring yang tampak meyakinkan menuduh instansi pemerintah tertentu memihak kelompok tertentu dan memicu kemarahan warganet. Sebelum menanggapi atau membagikan informasi tersebut, langkah terbaik Anda adalah...',
      options: [
        'Langsung meneruskannya ke grup keluarga agar mereka waspada',
        'Melakukan verifikasi fakta (cek silang) melalui kanal resmi pemerintah dan media kredibel, tidak menyebarkan info belum terverifikasi, serta membantu meluruskan jika ada yang keliru',
        'Menulis komentar emosional membela atau menyerang di kolom komentar',
        'Mempercayainya langsung karena sudah dibagikan ribuan kali',
        'Mengubah sedikit judulnya lalu memposting ulang'
      ],
      scores: [2, 5, 1, 3, 4],
      fastTip: 'Saring sebelum sharing (Tabayyun / verifikasi kanal resmi + bantu luruskan fakta) = Poin 5!',
      explanation: 'Poin 5 (B): Literasi informasi dan verifikasi fakta mencegah eskalasi hoaks serta menjaga persatuan masyarakat.'
    },
    {
      id: 'TKP-75', category: 'TKP', subtopic: 'Anti Radikalisme',
      question: 'Instansi Anda mengadakan seminar penguatan moderasi beragama dan wawasan kebangsaan bagi seluruh pegawai. Pandangan dan sikap Anda adalah...',
      options: [
        'Menganggap seminar itu membosankan dan hanya formalitas',
        'Mengikuti dengan antusias, aktif berdiskusi, dan menerapkan prinsip saling menghormati serta inklusivitas dalam pelayanan sehari-hari',
        'Datang hanya untuk mendapatkan sertifikat kehadiran saja',
        'Meminta izin tidak hadir karena merasa wawasan saya sudah cukup',
        'Hadir namun sibuk mengerjakan hal lain selama pemateri berbicara'
      ],
      scores: [2, 5, 3, 1, 4],
      fastTip: 'Aktif mendukung moderasi & wawasan kebangsaan + terapkan nyata di pelayanan = Poin 5!',
      explanation: 'Poin 5 (B): Komitmen nyata memperkuat moderasi, toleransi, dan persatuan bangsa di lingkungan birokrasi dan pelayanan publik.'
    }
  ];

  window.CPNS.TWK_QUESTIONS.push(...EXTRA_TWK);
  window.CPNS.TIU_QUESTIONS.push(...EXTRA_TIU);
  window.CPNS.TKP_QUESTIONS.push(...EXTRA_TKP);
})();
