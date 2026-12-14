window.CPNS = window.CPNS || {};
window.CPNS.TWK_QUESTIONS = window.CPNS.TWK_QUESTIONS || [];
window.CPNS.TIU_QUESTIONS = window.CPNS.TIU_QUESTIONS || [];
window.CPNS.TKP_QUESTIONS = window.CPNS.TKP_QUESTIONS || [];

(function () {
  // ==================== +30 SOAL BERTINGKAT (PEMULA NORMAL, MEDIUM, HARD) ====================
  // Catatan: Level "Pemula" tetap berstandar CPNS normal (TIDAK terlalu gampang),
  // cocok untuk pemula yang baru mulai belajar agar paham alur dasar tanpa langsung kewalahan!
  // Setiap soal dilengkapi stepsNormal (step-by-step lengkap) & stepsFast (cara cepat step-by-step).

  const TIERED_TWK = [
    // --- TWK PEMULA (STANDAR CPNS NORMAL) ---
    {
      id: 'TWK-86', category: 'TWK', difficulty: 'pemula', subtopic: 'Empat Konsensus (UUD 1945)',
      question: 'Seorang warga mengajukan permohonan uji materi terhadap sebuah Undang-Undang karena dinilai bertentangan dengan UUD 1945. Lembaga negara yang berwenang mengadili dan memutus permohonan tersebut adalah...',
      options: ['Mahkamah Agung (MA)', 'Mahkamah Konstitusi (MK)', 'Komisi Yudisial (KY)', 'Majelis Permusyawaratan Rakyat (MPR)', 'Dewan Perwakilan Rakyat (DPR)'],
      answer: 1,
      fastTip: 'Kunci: UU vs UUD → MK (Pasal 24C). Kalau peraturan di bawah UU vs UU → MA (Pasal 24A).',
      stepsFast: [
        'Tangkap 2 kata kunci di soal: "uji Undang-Undang" terhadap "UUD 1945".',
        'Gunakan rumus hafalan cepat: UU vs UUD = MK; di bawah UU (PP/Perpres/Perda) vs UU = MA.',
        'Langsung pilih B (Mahkamah Konstitusi) dalam < 10 detik!'
      ],
      stepsNormal: [
        'Identifikasi inti kasus: warga menguji apakah sebuah Undang-Undang melanggar konstitusi (UUD 1945).',
        'Rujuk Pasal 24C ayat (1) UUD 1945: Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji UU terhadap UUD.',
        'Eliminasi pengecoh: MA menguji peraturan di bawah UU (Pasal 24A), KY menjaga kode etik hakim (Pasal 24B), sedangkan MPR/DPR bukan lembaga yudikatif.',
        'Kesimpulan: Jawaban tepat adalah Mahkamah Konstitusi (B).'
      ],
      explanation: 'Sesuai Pasal 24C ayat (1) UUD 1945, kewenangan menguji Undang-Undang terhadap UUD 1945 (judicial review) adalah milik Mahkamah Konstitusi (MK).'
    },
    {
      id: 'TWK-87', category: 'TWK', difficulty: 'pemula', subtopic: 'Integritas & Antikorupsi',
      question: 'Seorang pejabat pelayanan publik menerima bingkisan bernilai jutaan rupiah dari rekanan proyek saat hari raya. Agar tetap berintegritas dan tidak terjerat pidana gratifikasi menurut UU Tipikor, tindakan hukum yang wajib dilakukan adalah...',
      options: [
        'Menyimpan bingkisan tersebut asalkan tidak memengaruhi keputusan proyek',
        'Membagikannya kepada seluruh staf kantor agar tidak dinikmati sendiri',
        'Melaporkannya kepada KPK paling lambat 30 hari kerja sejak tanggal diterima',
        'Mengembalikannya secara diam-diam tanpa membuat catatan apa pun',
        'Melaporkannya saat pemeriksaan audit tahunan akhir tahun'
      ],
      answer: 2,
      fastTip: 'Aturan emas gratifikasi (Pasal 12C UU Tipikor): Lapor KPK maksimal 30 hari kerja!',
      stepsFast: [
        'Deteksi kata kunci: "pejabat menerima bingkisan dari rekanan" = kasus Gratifikasi.',
        'Ingat angka keramat UU Tipikor Pasal 12C: batas lapor KPK = 30 hari kerja.',
        'Cari opsi yang menyebut lapor KPK 30 hari kerja → langsung ketemu C!'
      ],
      stepsNormal: [
        'Kenali jenis kasus: pemberian bingkisan dari rekanan kepada pejabat terkait jabatan termasuk gratifikasi.',
        'Berdasarkan Pasal 12B & 12C UU No. 20 Tahun 2001, gratifikasi dianggap suap KECUALI penerima melaporkannya kepada KPK paling lambat 30 hari kerja sejak diterima.',
        'Opsi A dan B tetap melanggar hukum meski dibagikan ke staf, sedangkan opsi E sudah melewati batas waktu.',
        'Kesimpulan: Wajib melapor ke KPK maksimal 30 hari kerja (C).'
      ],
      explanation: 'Pasal 12C UU No. 20 Tahun 2001 menetapkan bahwa ketentuan gratifikasi dianggap suap tidak berlaku apabila penerima melaporkan gratifikasi ke KPK paling lambat 30 hari kerja sejak diterima.'
    },
    {
      id: 'TWK-88', category: 'TWK', difficulty: 'pemula', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Manakah kalimat berikut yang seluruh ejaan kata bakunya sudah tepat sesuai kaidah EYD V dan KBBI?',
      options: [
        'Tim analis sedang melakukan analisa resiko proyek sebelum ijin diterbitkan.',
        'Pasien membeli obat di apotik setelah mendapat nasehat dari dokter jaga.',
        'Jadwal praktik klinik telah diubah untuk meningkatkan kualitas pelayanan pasien.',
        'Para atlit nasional berlatih secara aktifitas penuh agar tampil efektip.',
        'Sistim antri online mempermudah masyarakat mengurus dokumen kependudukan.'
      ],
      answer: 2,
      fastTip: 'Cek kata jebakan cepat: analisa✗, apotik✗, atlit✗, sistim✗ → sisa opsi C (jadwal, praktik, diubah, kualitas)!',
      stepsFast: [
        'Scan cepat kata jebakan EYD V di tiap opsi: A (analisa/resiko/ijin ✗), B (apotik/nasehat ✗), D (atlit/efektip ✗), E (sistim/antri ✗).',
        'Verifikasi opsi C: jadwal ✓, praktik ✓, diubah ✓, kualitas ✓.',
        'Langsung pilih C tanpa perlu membaca ulang panjang!'
      ],
      stepsNormal: [
        'Periksa kebakuan kata di setiap pilihan menurut KBBI & EYD V.',
        'Opsi A salah: seharusnya analisis, risiko, izin. Opsi B salah: seharusnya apotek, nasihat.',
        'Opsi D salah: seharusnya atlet, aktivitas, efektif. Opsi E salah: seharusnya sistem, antre.',
        'Opsi C seluruhnya baku: jadwal, praktik, diubah, kualitas → Jawaban C.'
      ],
      explanation: 'Kata baku yang benar: jadwal (bukan jadual), praktik (bukan praktek), diubah (bukan dirubah), kualitas (bukan kwalitas).'
    },
    {
      id: 'TWK-89', category: 'TWK', difficulty: 'pemula', subtopic: 'Empat Konsensus (Pancasila)',
      question: 'Seorang kepala dinas selalu mengajak seluruh staf berdiskusi sebelum menetapkan jadwal piket layanan akhir pekan, lalu menghormati dan menjalankan hasil keputusan bersama meski berbeda dari usulan pribadinya. Sikap tersebut paling tepat mencerminkan pengamalan Pancasila sila ke...',
      options: ['Kesatu', 'Kedua', 'Ketiga', 'Keempat', 'Kelima'],
      answer: 3,
      fastTip: 'Kata kunci "berdiskusi/musyawarah + hormati hasil keputusan bersama" = Sila ke-4!',
      stepsFast: [
        'Garis bawahi perilaku inti: "mengajak berdiskusi" dan "menjalankan hasil keputusan bersama".',
        'Hubungkan ke kata kunci sila: Musyawarah & hormati hasil bersama = Sila ke-4.',
        'Pilih D dengan yakin!'
      ],
      stepsNormal: [
        'Identifikasi nilai yang ditonjolkan dalam studi kasus: pengambilan keputusan secara demokratis dan ketaatan pada hasil musyawarah.',
        'Cek butir pengamalan Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan): mengutamakan musyawarah, tidak memaksakan kehendak, serta menerima dan melaksanakan hasil keputusan musyawarah dengan iktikad baik.',
        'Kesimpulan: Paling tepat Sila Keempat (D).'
      ],
      explanation: 'Mengutamakan musyawarah untuk mufakat dan melaksanakan keputusan bersama dengan penuh tanggung jawab merupakan inti pengamalan Sila ke-4 Pancasila.'
    },

    // --- TWK MEDIUM (MENENGAH / TERAPAN 2 LANGKAH) ---
    {
      id: 'TWK-90', category: 'TWK', difficulty: 'medium', subtopic: 'Empat Konsensus (NKRI & Otonomi)',
      question: 'Pemerintah Provinsi X berencana menerbitkan Peraturan Daerah untuk mengatur pencetakan mata uang lokal khusus transaksi wisata dan membentuk perjanjian pertahanan dengan negara tetangga. Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, rencana tersebut tidak sah karena...',
      options: [
        'Harus mendapat persetujuan DPRD Kabupaten terlebih dahulu',
        'Pertahanan dan moneter nasional merupakan urusan pemerintahan absolut milik pemerintah pusat',
        'Provinsi hanya berwenang menjalankan asas dekonsentrasi di bidang pariwisata',
        'Kebijakan tersebut termasuk urusan pilihan yang wajib diajukan lewat DPD',
        'Pemerintah daerah dilarang melakukan inovasi di sektor pariwisata'
      ],
      answer: 1,
      fastTip: 'Hafalan 6 Urusan Absolut Pusat: PO-PER-KE-YUS-MON-AG (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter, Agama)!',
      stepsFast: [
        'Identifikasi objek kebijakan di soal: "mata uang (Moneter)" & "Pertahanan".',
        'Cek jembatan keledai 6 Urusan Absolut Pusat (PO-PER-KE-YUS-MON-AG): Pertahanan & Moneter ada di dalamnya!',
        'Karena itu kewenangan mutlak pusat, Perda otomatis tidak sah → pilih B!'
      ],
      stepsNormal: [
        'Analisis dua hal yang ingin diatur oleh Provinsi X: mata uang (kebijakan moneter) dan kerja sama pertahanan.',
        'Rujuk Pasal 10 UU No. 23 Tahun 2014: terdapat 6 urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat, yaitu Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & fiskal nasional, serta Agama.',
        'Pemerintah daerah dilarang mengatur urusan absolut melalui Perda meskipun bertujuan mendorong wisata.',
        'Kesimpulan: Jawaban yang benar adalah B.'
      ],
      explanation: 'Menurut Pasal 10 UU No. 23 Tahun 2014, pertahanan serta moneter dan fiskal nasional adalah urusan pemerintahan absolut yang mutlak menjadi wewenang Pemerintah Pusat.'
    },
    {
      id: 'TWK-91', category: 'TWK', difficulty: 'medium', subtopic: 'Bela Negara & Sishankamrata',
      question: 'Sebuah tim insinyur perangkat lunak ASN membangun sistem keamanan siber untuk melindungi data kependudukan nasional dari serangan peretas lintas negara. Jika dianalisis berdasarkan UU No. 3 Tahun 2002 dan spektrum ancaman pertahanan, peran tersebut merupakan...',
      options: [
        'Komponen utama pertahanan menghadapi ancaman militer konvensional',
        'Bela negara jalur pengabdian sesuai profesi dalam menghadapi ancaman nonmiliter',
        'Pelatihan dasar kemiliteran wajib bagi aparatur sipil negara',
        'Tugas eksklusif TNI dan Polri karena menyangkut keamanan informasi',
        'Wujud primordialisme digital untuk membatasi akses internet warga'
      ],
      answer: 1,
      fastTip: '2 kunci: "Insinyur/profesi" = jalur pengabdian sesuai profesi; "serangan siber" = ancaman nonmiliter → B!',
      stepsFast: [
        'Pecah soal jadi 2 cek: (1) Siapa & lewat apa? Insinyur ASN pakai keahliannya → Jalur Profesi.',
        '(2) Jenis ancamannya apa? Peretas/siber (bukan senjata/tentara) → Ancaman Nonmiliter.',
        'Gabungkan keduanya → langsung cocok dengan opsi B!'
      ],
      stepsNormal: [
        'Identifikasi jalur bela negara (Pasal 9 ayat 2 UU No. 3 Tahun 2002): terdapat 4 jalur, yaitu PKn, pelatihan dasar militer, pengabdian TNI, dan pengabdian sesuai profesi.',
        'Insinyur IT yang mengamankan data negara menjalankan jalur pengabdian sesuai profesi.',
        'Identifikasi jenis ancaman: serangan siber terhadap data kependudukan tergolong ancaman nonmiliter berdimensi teknologi informasi.',
        'Kesimpulan: Bela negara jalur profesi menghadapi ancaman nonmiliter (B).'
      ],
      explanation: 'Menggunakan keahlian profesional untuk melindungi infrastruktur digital negara adalah bentuk bela negara melalui pengabdian sesuai profesi dalam menghadapi ancaman nonmiliter.'
    },
    {
      id: 'TWK-92', category: 'TWK', difficulty: 'medium', subtopic: 'Bahasa Indonesia (Kalimat Efektif)',
      question: 'Perhatikan kalimat berikut: "Bagi seluruh peserta seleksi CPNS yang telah lulus tahap administrasi harap segera mencetak kartu ujian." Alasan utama kalimat tersebut TIDAK efektif adalah...',
      options: [
        'Menggunakan kata tidak baku pada kata "administrasi"',
        'Mengalami ketidakjelasan subjek karena diawali preposisi "Bagi"',
        'Mengandung makna ambigu pada frasa "kartu ujian"',
        'Menggunakan dua kata kerja pasif secara bersamaan',
        'Tidak mencantumkan tanda koma sebelum kata "harap"'
      ],
      answer: 1,
      fastTip: 'Aturan sakti Kalimat Efektif: Preposisi (Bagi/Di/Untuk/Dalam) di awal kalimat membunuh Subjek!',
      stepsFast: [
        'Lihat kata pertama kalimat: "Bagi seluruh peserta..." → ada preposisi "Bagi" di depan subjek!',
        'Ingat hukum kalimat efektif: Subjek TIDAK BOLEH didahului preposisi (Bagi/Untuk/Dalam/Kepada).',
        'Langsung pilih B (ketidakjelasan subjek karena preposisi "Bagi")!'
      ],
      stepsNormal: [
        'Uraikan unsur kalimat: "Bagi seluruh peserta..." berfungsi sebagai Keterangan (bukan Subjek) karena diawali preposisi "Bagi".',
        'Akibatnya kalimat hanya berisi Keterangan + Predikat ("harap segera mencetak") + Objek ("kartu ujian") tanpa Subjek.',
        'Perbaikan yang benar: hapus kata "Bagi" → "Seluruh peserta seleksi CPNS yang telah lulus tahap administrasi harap segera mencetak kartu ujian."',
        'Kesimpulan: Jawaban tepat adalah B.'
      ],
      explanation: 'Penggunaan kata depan (preposisi) "Bagi" di awal kalimat membuat subjek berubah menjadi keterangan, sehingga kalimat kehilangan subjek yang jelas.'
    },

    // --- TWK HARD (HOTS / PENALARAN KOMPLEKS) ---
    {
      id: 'TWK-93', category: 'TWK', difficulty: 'hard', subtopic: 'Empat Konsensus (UUD 1945 & Checks and Balances)',
      question: 'DPR mengajukan pendapat bahwa Presiden diduga melakukan pelanggaran hukum berat berupa pengkhianatan terhadap negara. Berdasarkan mekanisme konstitusional Pasal 7A dan 7B UUD 1945, urutan tahapan yang BENAR hingga Presiden dapat diberhentikan adalah...',
      options: [
        'DPR langsung memberhentikan Presiden melalui hak angket → MPR melantik Wapres',
        'DPR mengajukan usul ke MK → MK wajib memutus paling lama 90 hari → jika terbukti, DPR gelar paripurna meneruskan ke MPR → MPR memutus paling lama 30 hari',
        'DPR melapor ke MA → MA memutus dalam 60 hari → MPR melakukan referendum rakyat',
        'MPR membentuk panitia khusus → MK memberi pertimbangan tidak mengikat → Presiden diberhentikan',
        'DPR dan DPD bersama-sama memutus pemberhentian → MK mengesahkan dalam 30 hari'
      ],
      answer: 1,
      fastTip: 'Alur Pemakzulan Pasal 7B: DPR → MK (90 hari, wajib periksa) → DPR Paripurna → MPR (30 hari)!',
      stepsFast: [
        'Hafalkan alur sakti pemakzulan Pasal 7B: DPR → MK (90 hari) → DPR → MPR (30 hari).',
        'Eliminasi cepat: A salah (DPR tak bisa langsung pecat), C salah (bukan MA), D salah (putusan MK wajib), E salah (DPD tak ikut).',
        'Cek B: urutannya tepat persis DPR → MK (90 hari) → DPR → MPR (30 hari)!'
      ],
      stepsNormal: [
        'Rujuk Pasal 7B UUD 1945 tentang prosedur pemberhentian Presiden/Wapres dalam masa jabatan.',
        'Tahap 1: Usul pemberhentian diajukan DPR kepada MPR hanya dengan terlebih dahulu mengajukan permintaan kepada MK untuk memeriksa, mengadili, dan memutus pendapat DPR.',
        'Tahap 2: MK wajib memeriksa, mengadili, dan memutus paling lama 90 hari setelah permintaan DPR diterima.',
        'Tahap 3: Apabila MK memutuskan terbukti, DPR menyelenggarakan sidang paripurna untuk meneruskan usul ke MPR, dan MPR wajib menyelenggarakan sidang untuk memutus paling lama 30 hari sejak menerima usul (kuorum 3/4, disetujui min 2/3 yang hadir).',
        'Kesimpulan: Urutan paling tepat adalah B.'
      ],
      explanation: 'Pasal 7B UUD 1945 mengatur mekanisme checks and balances: DPR mengusulkan ke MK → MK memutus maks 90 hari → bila terbukti, DPR meneruskan ke MPR → MPR memutus maks 30 hari.'
    },
    {
      id: 'TWK-94', category: 'TWK', difficulty: 'hard', subtopic: 'Nasionalisme & Penalaran Konstitusional',
      question: 'Sebuah kebijakan daerah mewajibkan seluruh pegawai menggunakan kain tenun lokal setiap Kamis, namun di sisi lain melarang warga pendatang dari provinsi lain melamar menjadi tenaga kontrak daerah meski memiliki kompetensi tinggi. Analisis konstitusional yang paling tepat atas dua kebijakan tersebut adalah...',
      options: [
        'Keduanya merupakan wujud nasionalisme sejati dan pelestarian kearifan lokal',
        'Kebijakan pertama mencerminkan cinta budaya lokal (Sila ke-3), sedangkan kebijakan kedua melanggar prinsip NKRI, kesetaraan warga negara, serta termasuk primordialisme sempit',
        'Kebijakan pertama melanggar HAM berpakaian, sedangkan kebijakan kedua sah demi otonomi daerah',
        'Keduanya melanggar prinsip Bhinneka Tunggal Ika karena memaksakan identitas daerah',
        'Kebijakan kedua dapat dibenarkan selama disetujui oleh tokoh adat setempat'
      ],
      answer: 1,
      fastTip: 'Pisahkan 2 kebijakan: Tenun lokal = positif (Sila 3/budaya); Larang warga provinsi lain = Primordialisme & langgar kesetaraan NKRI → B!',
      stepsFast: [
        'Beri tanda (+/-) pada 2 kebijakan: Kebijakan 1 (pakai tenun lokal) = (+), Kebijakan 2 (larang pendatang melamar) = (− diskriminasi/primordialisme).',
        'Cari opsi yang menilai (+ lalu −): hanya opsi B!',
        'Eliminasi A (+/+), C (−/+), D (−/−), E (membenarkan diskriminasi).'
      ],
      stepsNormal: [
        'Evaluasi Kebijakan 1: mewajibkan kain tenun lokal memajukan ekonomi kreatif dan kebanggaan budaya nasional tanpa merugikan pihak lain (sejalan dengan Sila ke-3 & Pasal 32 UUD 1945).',
        'Evaluasi Kebijakan 2: melarang WNI dari provinsi lain melamar pekerjaan publik bertentangan dengan Pasal 27 ayat (2) & Pasal 28D ayat (3) UUD 1945 tentang hak memperoleh kesempatan yang sama dalam pemerintahan, serta mencerminkan primordialisme sempit.',
        'Kesimpulan: Kebijakan 1 positif, kebijakan 2 melanggar prinsip NKRI & kesetaraan (B).'
      ],
      explanation: 'Mempromosikan tenun lokal adalah kebanggaan budaya (Sila ke-3), namun mendiskriminasi WNI asal daerah lain dalam kesempatan kerja publik adalah bentuk primordialisme yang melanggar prinsip kesetaraan dalam NKRI.'
    },
    {
      id: 'TWK-95', category: 'TWK', difficulty: 'hard', subtopic: 'Empat Konsensus (Pancasila — Pembedaan Sila 2 vs Sila 5)',
      question: 'Manakah pasangan perilaku berikut yang SECARA BERURUTAN paling tepat mencerminkan pengamalan Sila Kedua dan Sila Kelima Pancasila?',
      options: [
        'Menghormati ibadah rekan kerja; mengikuti musyawarah RT',
        'Menggalang bantuan medis untuk korban gempa di negara tetangga; menolak fasilitas mobil dinas mewah demi efisiensi anggaran pelayanan publik',
        'Mengutamakan membeli produk UMKM lokal; menjaga kebersihan lingkungan kampung',
        'Menolak praktik pungutan liar di loket; mengutamakan kepentingan bangsa di atas pribadi',
        'Menghargai pendapat minoritas dalam rapat; membantu korban banjir lintas suku'
      ],
      answer: 1,
      fastTip: 'Sila 2 = Kemanusiaan/HAM universal (lintas negara); Sila 5 = Keadilan sosial & hidup tidak boros/mewah untuk kepentingan umum → B!',
      stepsFast: [
        'Kunci Sila 2: empati kemanusiaan universal (bantu korban gempa negara tetangga).',
        'Kunci Sila 5: tidak bergaya hidup mewah/boros & utamakan keadilan kepentingan umum (tolak mobil dinas mewah demi anggaran publik).',
        'Cek opsi B: urutan persis Sila 2 lalu Sila 5!'
      ],
      stepsNormal: [
        'Bedakan batas tegas Sila 2 vs Sila 5 yang sering jadi soal jebakan HOTS TWK:',
        'Sila 2 (Kemanusiaan yang Adil dan Beradab) fokus pada martabat manusia, HAM, dan solidaritas kemanusiaan universal termasuk antarbangsa → contoh: bantuan medis korban gempa negara tetangga.',
        'Sila 5 (Keadilan Sosial) fokus pada keseimbangan hak-kewajiban, tidak bergaya hidup mewah/boros, dan keadilan distribusi kepentingan umum → contoh: menolak fasilitas mewah demi efisiensi anggaran publik.',
        'Cek opsi lain: A (Sila 1 & 4), C (Sila 3 & 5), D (Sila 5 & 3), E (Sila 4 & 2).',
        'Kesimpulan: Jawaban paling tepat adalah B.'
      ],
      explanation: 'Solidaritas kemanusiaan lintas negara adalah pengamalan Sila ke-2, sedangkan menolak gaya hidup mewah/pemborosan demi keadilan anggaran pelayanan publik adalah pengamalan Sila ke-5.'
    }
  ];

  const TIERED_TIU = [
    // --- TIU PEMULA (STANDAR CPNS NORMAL — BUKAN TERLALU GAMPANG!) ---
    {
      id: 'TIU-96', category: 'TIU', difficulty: 'pemula', subtopic: 'Numerik (Deret Angka)',
      question: 'Tentukan dua angka berikutnya pada deret: 4, 7, 12, 19, 28, ..., ...',
      options: ['37, 48', '39, 52', '38, 50', '39, 50', '40, 54'],
      answer: 1,
      fastTip: 'Cari selisih antar suku: +3, +5, +7, +9 → lanjut +11 dan +13! 28+11 = 39; 39+13 = 52!',
      stepsFast: [
        'Hitung lompatan selisih: 4→7 (+3), 7→12 (+5), 12→19 (+7), 19→28 (+9).',
        'Pola jelas: bilangan ganjil naik +2 terus → berikutnya +11 dan +13.',
        'Hitung cepat: 28 + 11 = 39; 39 + 13 = 52 → langsung pilih B!'
      ],
      stepsNormal: [
        'Tulis selisih antar dua bilangan berurutan: 7−4=3, 12−7=5, 19−12=7, 28−19=9.',
        'Terlihat selisih bertambah 2 setiap langkah (deret tingkat dua / bilangan ganjil berurutan).',
        'Suku ke-6 = 28 + 11 = 39. Suku ke-7 = 39 + 13 = 52.',
        'Kesimpulan: Dua angka berikutnya adalah 39, 52 (B).'
      ],
      explanation: 'Pola selisih bertambah +3, +5, +7, +9, sehingga dua lompatan berikutnya adalah +11 (28+11=39) dan +13 (39+13=52).'
    },
    {
      id: 'TIU-97', category: 'TIU', difficulty: 'pemula', subtopic: 'Numerik (Perbandingan Senilai)',
      question: 'Sebuah mesin fotokopi kantor mampu mencetak 180 lembar dokumen dalam waktu 6 menit. Berapa lembar dokumen yang dapat dicetak mesin tersebut dalam 15 menit dengan kecepatan sama?',
      options: ['360 lembar', '420 lembar', '450 lembar', '480 lembar', '540 lembar'],
      answer: 2,
      fastTip: 'Cari laju 1 menit: 180 ÷ 6 = 30 lembar/menit → 30 × 15 = 450 lembar!',
      stepsFast: [
        'Kenali jenis perbandingan: waktu makin lama → hasil makin banyak = Perbandingan Senilai.',
        'Bagi dulu ke 1 menit: 180 ÷ 6 = 30 lembar/menit.',
        'Kalikan 15 menit: 30 × 15 = 450 lembar → pilih C!'
      ],
      stepsNormal: [
        'Identifikasi hubungan: semakin lama waktu kerja mesin, semakin banyak lembar tercetak (senilai).',
        'Susun proporsi: 180 / 6 = x / 15.',
        'Sederhanakan 180 / 6 = 30, lalu kalikan silang: x = 30 × 15 = 450.',
        'Kesimpulan: Mesin mencetak 450 lembar (C).'
      ],
      explanation: 'Perbandingan senilai: kecepatan = 180 ÷ 6 = 30 lembar/menit, sehingga dalam 15 menit menghasilkan 30 × 15 = 450 lembar.'
    },
    {
      id: 'TIU-98', category: 'TIU', difficulty: 'pemula', subtopic: 'Verbal (Silogisme)',
      question: 'Semua peserta yang lolos SKD mengikuti tes SKB. Sebagian pendaftar instansi X tidak mengikuti tes SKB. Simpulan yang paling tepat adalah...',
      options: [
        'Semua pendaftar instansi X tidak lolos SKD',
        'Sebagian pendaftar instansi X tidak lolos SKD',
        'Sebagian peserta yang lolos SKD adalah pendaftar instansi X',
        'Semua yang mengikuti SKB adalah pendaftar instansi X',
        'Tidak ada pendaftar instansi X yang lolos SKD'
      ],
      answer: 1,
      fastTip: 'Modus Tollens + Sebagian: Semua P→Q; Sebagian ~Q ⇒ Sebagian ~P ("Sebagian pendaftar instansi X tidak lolos SKD")!',
      stepsFast: [
        'Ubah ke simbol: P = lolos SKD, Q = ikut SKB. Premis 1: Semua P → Q. Premis 2: Sebagian ~Q.',
        'Terapkan hukum cepat: Ada kata "Sebagian" → kesimpulan WAJIB "Sebagian" (coret A, D, E!).',
        'Pakai Modus Tollens (~Q ⇒ ~P): Sebagian pendaftar X tidak lolos SKD → pilih B!'
      ],
      stepsNormal: [
        'Premis 1: Jika lolos SKD (P), maka ikut SKB (Q). Kontraposisinya: Jika tidak ikut SKB (~Q), maka tidak lolos SKD (~P).',
        'Premis 2: Sebagian pendaftar instansi X tidak ikut SKB (~Q).',
        'Gabungkan dengan kontraposisi: Sebagian pendaftar instansi X pasti tidak lolos SKD (~P).',
        'Kesimpulan: Jawaban tepat adalah B.'
      ],
      explanation: 'Menggunakan kontraposisi (Modus Tollens): karena semua yang lolos SKD ikut SKB, maka sebagian pendaftar yang tidak ikut SKB dipastikan tidak lolos SKD.'
    },
    {
      id: 'TIU-99', category: 'TIU', difficulty: 'pemula', subtopic: 'Numerik (Pecahan & Persentase)',
      question: 'Harga sebuah buku panduan CPNS adalah Rp120.000. Jika toko memberikan diskon 25%, berapakah harga yang harus dibayar pembeli?',
      options: ['Rp80.000', 'Rp85.000', 'Rp90.000', 'Rp95.000', 'Rp100.000'],
      answer: 2,
      fastTip: 'Diskon 25% (= 1/4) berarti bayar 3/4-nya! 120.000 ÷ 4 = 30.000 → 3 × 30.000 = Rp90.000!',
      stepsFast: [
        'Ubah diskon 25% menjadi pecahan istimewa: 25% = 1/4 → harga bayar = 3/4.',
        'Bagi 120.000 dengan 4 = 30.000 (nilai diskon).',
        'Kurangkan 120.000 − 30.000 = Rp90.000 → langsung pilih C!'
      ],
      stepsNormal: [
        'Hitung besaran diskon: 25% × Rp120.000 = (25/100) × 120.000 = 1/4 × 120.000 = Rp30.000.',
        'Kurangkan harga awal dengan diskon: Rp120.000 − Rp30.000 = Rp90.000.',
        'Kesimpulan: Pembeli membayar Rp90.000 (C).'
      ],
      explanation: 'Diskon 25% dari Rp120.000 adalah Rp30.000, sehingga harga bayarnya Rp120.000 − Rp30.000 = Rp90.000.'
    },

    // --- TIU MEDIUM (MENENGAH / TERAPAN 2 LANGKAH) ---
    {
      id: 'TIU-100', category: 'TIU', difficulty: 'medium', subtopic: 'Numerik (Perbandingan Berbalik Nilai)',
      question: 'Sebuah proyek digitalisasi arsip direncanakan selesai dalam 24 hari oleh 15 orang pegawai. Setelah bekerja 6 hari, pekerjaan terpaksa terhenti selama 3 hari karena gangguan server. Agar proyek tetap selesai tepat waktu, berapa TAMBAHAN pegawai yang diperlukan?',
      options: ['2 orang', '3 orang', '4 orang', '5 orang', '6 orang'],
      answer: 1,
      fastTip: 'Rumus kilat proyek berhenti: Tambahan = (Pekerja × Hari Berhenti) ÷ Sisa Hari Efektif = (15 × 3) ÷ (24 − 6 − 3) = 45 ÷ 15 = 3 orang!',
      stepsFast: [
        'Hitung sisa hari efektif: 24 − 6 (sudah kerja) − 3 (berhenti) = 15 hari.',
        'Pakai rumus super cepat CPNS: Tambahan = (Pekerja Awal × Lama Berhenti) ÷ Sisa Hari Efektif.',
        'Masukkan angka: (15 × 3) ÷ 15 = 3 orang → langsung pilih B!'
      ],
      stepsNormal: [
        'Total beban kerja = 24 × 15 = 360 orang-hari.',
        'Beban kerja yang sudah diselesaikan (6 hari) = 6 × 15 = 90 orang-hari. Sisa beban = 360 − 90 = 270 orang-hari.',
        'Sisa waktu efektif = 24 − 6 − 3 = 15 hari. Total pekerja dibutuhkan = 270 ÷ 15 = 18 orang.',
        'Yang ditanya TAMBAHAN pekerja = 18 − 15 = 3 orang (B).'
      ],
      explanation: 'Sisa beban kerja 18 hari × 15 orang = 270 orang-hari harus diselesaikan dalam sisa 15 hari, sehingga butuh 18 orang (tambahan 3 orang).'
    },
    {
      id: 'TIU-101', category: 'TIU', difficulty: 'medium', subtopic: 'Numerik (Operasi Campuran & Perubahan Bentuk)',
      question: 'Nilai dari 37,5% × 48 + 2 1/4 ÷ 3/8 adalah...',
      options: ['18', '20', '22', '24', '26'],
      answer: 3,
      fastTip: 'Ubah ke pecahan sakti: 37,5% = 3/8 → (3/8)×48 = 18; lalu (9/4)×(8/3) = 6 ⇒ 18 + 6 = 24!',
      stepsFast: [
        'Kerjakan perkalian kiri dulu: 37,5% = 3/8 ⇒ (3/8) × 48 = 3 × 6 = 18.',
        'Kerjakan pembagian kanan: 2 1/4 = 9/4, balik 3/8 jadi × 8/3 ⇒ (9/4) × (8/3) = 3 × 2 = 6.',
        'Jumlahkan keduanya: 18 + 6 = 24 → pilih D!'
      ],
      stepsNormal: [
        'Ingat urutan operasi (KABATAKU): kerjakan perkalian dan pembagian sebelum penjumlahan.',
        'Bagian 1: 37,5% = 375/1000 = 3/8. Maka 3/8 × 48 = 144/8 = 18.',
        'Bagian 2: 2 1/4 = 9/4. Maka (9/4) ÷ (3/8) = (9/4) × (8/3) = 72/12 = 6.',
        'Total = 18 + 6 = 24 (D).'
      ],
      explanation: '37,5% × 48 = 3/8 × 48 = 18, dan 2 1/4 ÷ 3/8 = 9/4 × 8/3 = 6. Maka 18 + 6 = 24.'
    },
    {
      id: 'TIU-102', category: 'TIU', difficulty: 'medium', subtopic: 'Verbal (Penalaran Analitis)',
      question: 'Lima berkas pelamar (A, B, C, D, E) disusun berurutan dari nilai tertinggi ke terendah. Nilai B lebih tinggi dari C tetapi lebih rendah dari A. Nilai D lebih tinggi dari A, sedangkan E berada tepat di antara B dan C. Berkas siapakah yang berada pada urutan ke-3?',
      options: ['Berkas A', 'Berkas B', 'Berkas C', 'Berkas D', 'Berkas E'],
      answer: 1,
      fastTip: 'Susun rantai dari besar ke kecil: D > A > B > E > C! Posisi ke-3 langsung kelihatan = B!',
      stepsFast: [
        'Tulis simbol > dari kalimat pertama: A > B > C.',
        'Sisipkan D > A di depan → D > A > B > C.',
        'Sisipkan E tepat antara B dan C → D > A > B > E > C. Urutan ke-3 = B!'
      ],
      stepsNormal: [
        'Terjemahkan syarat 1 ("B lebih tinggi dari C, lebih rendah dari A"): A > B > C.',
        'Terjemahkan syarat 2 ("D lebih tinggi dari A"): D > A > B > C.',
        'Terjemahkan syarat 3 ("E tepat di antara B dan C"): D > A > B > E > C.',
        'Hitung dari urutan ke-1 (tertinggi): (1) D, (2) A, (3) B, (4) E, (5) C → Urutan ke-3 adalah Berkas B (B).'
      ],
      explanation: 'Urutan lengkap dari tertinggi ke terendah adalah D > A > B > E > C, sehingga posisi ke-3 ditempati oleh Berkas B.'
    },

    // --- TIU HARD (HOTS / PENALARAN KOMPLEKS) ---
    {
      id: 'TIU-103', category: 'TIU', difficulty: 'hard', subtopic: 'Numerik (Kecukupan Data)',
      question: 'Berapakah usia Andi saat ini? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Lima tahun lalu, usia Andi sama dengan setengah usia Budi saat itu.\n(2) Selisih usia Budi dan Andi saat ini adalah 8 tahun.',
      options: [
        'Pernyataan (1) SAJA cukup, tetapi (2) saja tidak cukup',
        'Pernyataan (2) SAJA cukup, tetapi (1) saja tidak cukup',
        'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup',
        'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup',
        'Pernyataan (1) dan (2) tidak cukup untuk menjawab'
      ],
      answer: 2,
      fastTip: '2 variabel (A & B) butuh 2 persamaan! (1) beri rasio 5 thn lalu, (2) beri selisih B−A=8 → gabungkan langsung ketemu A = 13! Jawab C!',
      stepsFast: [
        'Cek jumlah variabel: ada 2 orang (Andi = A, Budi = B) → 1 persamaan saja pasti TIDAK cukup (coret A, B, D!).',
        'Cek apakah (1) dan (2) independen: (1) A−5 = ½(B−5) ⇒ B−2A = −5; (2) B−A = 8.',
        'Dua persamaan linear berbeda pasti punya solusi tunggal (A = 13, B = 21) → langsung pilih C tanpa wajib hitung detail!'
      ],
      stepsNormal: [
        'Uji Pernyataan (1) saja: A − 5 = ½(B − 5) ⇒ 2A − B = 5. Ada 2 variabel, belum cukup mencari A.',
        'Uji Pernyataan (2) saja: B − A = 8 ⇒ B = A + 8. Masih 2 variabel, belum cukup.',
        'Gabungkan (1) & (2): substitusikan B = A + 8 ke 2A − B = 5 ⇒ 2A − (A + 8) = 5 ⇒ A = 13 tahun.',
        'Kesimpulan: Kedua pernyataan bersama-sama cukup, satu saja tidak cukup (C).'
      ],
      explanation: 'Dari (1) didapat 2A − B = 5 dan dari (2) didapat B − A = 8. Jika digabungkan diperoleh A = 13 tahun, sehingga keduanya bersama-sama cukup.'
    },
    {
      id: 'TIU-104', category: 'TIU', difficulty: 'hard', subtopic: 'Verbal (Penalaran Induktif 2026)',
      question: 'Data evaluasi 5 unit layanan publik menunjukkan: Unit 1 menerapkan antrean digital (waktu tunggu turun 42%), Unit 2 menerapkan antrean digital (turun 38%), Unit 3 tetap manual (waktu tunggu naik 5%), Unit 4 menerapkan antrean digital (turun 45%), dan Unit 5 tetap manual (tidak berubah). Simpulan induktif yang PALING KUAT berdasarkan data tersebut adalah...',
      options: [
        'Antrean digital pasti menghilangkan seluruh keluhan masyarakat di semua instansi Indonesia',
        'Penerapan sistem antrean digital cenderung berkorelasi kuat dengan penurunan waktu tunggu layanan dibanding sistem manual',
        'Unit 3 dan Unit 5 memiliki pegawai yang kurang disiplin dibanding unit lainnya',
        'Semua unit layanan manual akan ditutup dalam waktu dekat',
        'Waktu tunggu layanan hanya dipengaruhi oleh ketersediaan komputer'
      ],
      answer: 1,
      fastTip: 'Hukum Penalaran Induktif 2026: Coret kata mutlak/ekstrem ("pasti semua", "hanya", "akan ditutup") & asumsi luar data → pilih yang proporsional (B)!',
      stepsFast: [
        'Eliminasi jebakan over-generalisasi: A ("pasti seluruh"), D ("semua akan ditutup"), E ("hanya dipengaruhi").',
        'Eliminasi asumsi luar teks: C menuduh "kurang disiplin" padahal tidak ada di data.',
        'Sisa B: akurat, terukur ("cenderung berkorelasi kuat"), dan 100% sesuai data 5 unit!'
      ],
      stepsNormal: [
        'Amati pola empiris dari 5 kasus: ketiga unit yang memakai antrean digital mengalami penurunan waktu tunggu signifikan (38%–45%), sedangkan dua unit manual stagnan/naik.',
        'Prinsip penalaran induktif: simpulan ditarik secara probabilistik/proporsional sesuai bukti sampel, tidak boleh melampaui data (overgeneralization).',
        'Opsi B merangkum pola data dengan tepat tanpa menambah asumsi di luar bukti.',
        'Kesimpulan: Jawaban paling kuat adalah B.'
      ],
      explanation: 'Simpulan induktif yang sah harus mencerminkan kecenderungan data sampel tanpa membuat klaim mutlak ("pasti semua"/"hanya") atau asumsi di luar data.'
    },
    {
      id: 'TIU-105', category: 'TIU', difficulty: 'hard', subtopic: 'Numerik (Kecepatan Berpapasan Beda Waktu)',
      question: 'Kota P dan Kota Q berjarak 260 km. Mobil A berangkat dari P menuju Q pukul 07.00 dengan kecepatan 60 km/jam. Setengah jam kemudian, Mobil B berangkat dari Q menuju P dengan kecepatan 55 km/jam. Pada pukul berapakah kedua mobil akan berpapasan?',
      options: ['09.00', '09.15', '09.30', '09.45', '10.00'],
      answer: 2,
      fastTip: 'Hitung jarak curi start A (0,5 jam × 60 = 30 km) → sisa 230 km ÷ (60+55) = 230 ÷ 115 = 2 jam dari 07.30 = 09.30!',
      stepsFast: [
        'Hitung jarak duluan Mobil A (07.00→07.30 = ½ jam): ½ × 60 = 30 km.',
        'Kurangkan jarak sisa: 260 − 30 = 230 km. Jumlahkan kecepatan berlawanan: 60 + 55 = 115 km/jam.',
        'Waktu papasan = 230 ÷ 115 = 2 jam → tambahkan ke jam berangkat B (07.30 + 2 jam = 09.30) → C!'
      ],
      stepsNormal: [
        'Mobil A berangkat lebih awal 30 menit (0,5 jam), menempuh jarak = 60 × 0,5 = 30 km.',
        'Pada pukul 07.30, sisa jarak antara A dan B = 260 − 30 = 230 km.',
        'Karena saling mendekat (berpapasan), kecepatan relatif = vA + vB = 60 + 55 = 115 km/jam.',
        'Waktu bertemu setelah 07.30 = 230 / 115 = 2 jam → 07.30 + 02.00 = pukul 09.30 (C).'
      ],
      explanation: 'Setelah 0,5 jam Mobil A menempuh 30 km (sisa 230 km). Waktu papasan = 230 / (60 + 55) = 2 jam sejak 07.30, yaitu pukul 09.30.'
    }
  ];

  const TIERED_TKP = [
    // --- TKP PEMULA (STANDAR CPNS NORMAL) ---
    {
      id: 'TKP-86', category: 'TKP', difficulty: 'pemula', subtopic: 'Pelayanan Publik',
      question: 'Seorang warga lansia tampak kebingungan mengisi formulir permohonan layanan di ruang tunggu yang cukup ramai. Sebagai petugas loket yang sedang mendapat giliran jeda singkat, sikap Anda adalah...',
      options: [
        'Menghampiri lansia tersebut dengan ramah, menanyakan keperluannya, dan membantunya mengisi formulir secara jelas',
        'Memintanya meminta bantuan kepada pengunjung lain yang duduk di sebelahnya',
        'Menunggu sampai ia datang sendiri ke meja loket agar sesuai urutan antrean',
        'Memberikan selebaran tata cara pengisian dari jauh agar ia membacanya sendiri',
        'Menegurnya karena seharusnya membawa pendamping keluarga saat mengurus berkas'
      ],
      scores: [5, 2, 3, 4, 1],
      fastTip: 'Pelayanan Publik Poin 5 = Proaktif + Empati + Solutif langsung (hampiri & bantu ramah → A)!',
      stepsFast: [
        'Cek kata kunci TKP Pelayanan Publik: kelompok rentan (lansia) butuh bantuan proaktif.',
        'Eliminasi pasif/kasar: E (menegur=1), B (lempar ke orang lain=2), C (tunggu pasif=3).',
        'Bandingkan A vs D: A langsung hampiri & bantu ramah (5) vs D hanya beri selebaran (4) → pilih A!'
      ],
      stepsNormal: [
        'Identifikasi aspek TKP: Pelayanan Publik yang ramah, responsif, dan ramah kelompok rentan.',
        'Nilai setiap opsi: A (proaktif menghampiri & membantu langsung = 5), D (membantu tapi kurang personal = 4), C (patuh prosedur tapi pasif = 3), B (melempar tanggung jawab = 2), E (tidak berempati/menyalahkan = 1).',
        'Kesimpulan: Poin 5 adalah opsi A.'
      ],
      explanation: 'Pelayanan publik prima menuntut sikap proaktif dan empati terutama kepada warga lansia/rentan dengan membantunya langsung secara ramah.'
    },
    {
      id: 'TKP-87', category: 'TKP', difficulty: 'pemula', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Instansi Anda mulai menerapkan aplikasi presensi dan pelaporan kinerja digital versi baru. Beberapa rekan senior terlihat kesulitan menggunakannya di hari pertama. Sikap Anda yang paling tepat adalah...',
      options: [
        'Fokus menyelesaikan laporan pribadi dulu dan membiarkan tim IT yang menangani mereka',
        'Mengeluh karena aplikasi baru terasa lebih rumit dari cara manual sebelumnya',
        'Mempelajari fitur aplikasi baru dengan cepat lalu menawarkan bantuan memandu rekan senior langkah demi langkah',
        'Menyarankan rekan senior untuk tetap memakai cara manual sementara waktu',
        'Meminta atasan menunda penerapan aplikasi sampai semua pegawai mahir sendiri'
      ],
      scores: [3, 1, 5, 2, 4],
      fastTip: 'Adaptasi TIK Poin 5 = Kuasai teknologi baru duluan + bantu rekan beradaptasi (kolaboratif) → C!',
      stepsFast: [
        'Cek rumus TKP Adaptasi TIK 2026: "Belajar cepat + Ajak/bantu tim ikut adaptif".',
        'Coret anti-perubahan: B (mengeluh=1), D (kembali ke manual=2).',
        'Pilih C karena menggabungkan adaptif (cepat kuasai) + kolaboratif (pandu rekan senior)!'
      ],
      stepsNormal: [
        'Identifikasi aspek: Adaptasi terhadap Perkembangan TIK sekaligus nilai BerAKHLAK (Adaptif & Kolaboratif).',
        'Opsi C menunjukkan inisiatif belajar mandiri serta berbagi pengetahuan agar transformasi digital unit berjalan mulus (Poin 5).',
        'Opsi E masih mencoba memberi solusi transisi (4), A individualistis (3), D menolak sistem baru (2), B resisten/mengeluh (1).',
        'Kesimpulan: Poin tertinggi adalah C.'
      ],
      explanation: 'ASN adaptif TIK tidak hanya cepat mempelajari sistem digital baru, tetapi juga membantu rekan kerja agar seluruh unit sukses bertransformasi.'
    },
    {
      id: 'TKP-88', category: 'TKP', difficulty: 'pemula', subtopic: 'Jejaring Kerja',
      question: 'Anda ditugaskan mengoordinasikan kegiatan lintas divisi yang melibatkan beberapa rekan yang belum pernah bekerja sama dengan Anda sebelumnya. Langkah awal terbaik yang Anda lakukan adalah...',
      options: [
        'Membagi tugas sepihak lewat pesan singkat agar hemat waktu tanpa rapat',
        'Menginisiasi perkenalan singkat, menyamakan tujuan kegiatan, dan menyepakati pembagian peran secara terbuka',
        'Menunggu divisi lain menghubungi Anda terlebih dahulu supaya tidak terkesan mendominasi',
        'Mengerjakan sebagian besar tugas sendiri agar hasilnya sesuai standar pribadi',
        'Meminta atasan mengganti anggota tim dengan rekan yang sudah akrab'
      ],
      scores: [2, 5, 3, 4, 1],
      fastTip: 'Jejaring Kerja Poin 5 = Bangun komunikasi terbuka + samakan visi + kolaborasi lintas tim → B!',
      stepsFast: [
        'Kata kunci Jejaring Kerja: membangun relasi produktif lintas divisi.',
        'Coret sikap tertutup: E (minta ganti tim=1), A (sepihak=2), C (pasif menunggu=3).',
        'Pilih B karena membuka komunikasi & menyepakati peran secara kolaboratif!'
      ],
      stepsNormal: [
        'Tujuan Jejaring Kerja adalah membangun kerja sama efektif dengan berbagai pihak termasuk rekan baru.',
        'Opsi B (perkenalan + samakan tujuan + sepakati peran) menciptakan sinergi sejak awal (Poin 5).',
        'Opsi D bertanggung jawab tapi tidak kolaboratif (4), C terlalu pasif (3), A otoriter/sepihak (2), E menolak jejaring baru (1).',
        'Kesimpulan: Opsi B bernilai 5.'
      ],
      explanation: 'Membangun kejelasan tujuan dan kesepakatan peran sejak awal adalah fondasi jejaring kerja dan kolaborasi lintas divisi yang efektif.'
    },

    // --- TKP MEDIUM (MENENGAH / DILEMA KERJA) ---
    {
      id: 'TKP-89', category: 'TKP', difficulty: 'medium', subtopic: 'Profesionalisme',
      question: 'Menjelang batas akhir pengiriman laporan triwulan, Anda menyadari ada satu tabel data dari rekan tim yang angkanya tidak sinkron. Jika diperbaiki hari ini Anda harus lembur 2 jam, sedangkan jika dibiarkan kemungkinan besar tidak langsung terdeteksi. Sikap Anda adalah...',
      options: [
        'Mengirim laporan apa adanya agar tepat waktu, lalu memperbaiki jika nanti ditanyakan auditor',
        'Menghubungi rekan tim untuk verifikasi data sekarang juga dan menyelesaikannya secara akurat meski harus lembur',
        'Menunda pengiriman laporan hingga minggu depan tanpa memberi tahu atasan',
        'Menghapus tabel yang tidak sinkron tersebut agar laporan terlihat rapi',
        'Melaporkan kesalahan rekan tim ke atasan tanpa mencoba mengonfirmasi kepadanya dulu'
      ],
      scores: [2, 5, 1, 1, 4],
      fastTip: 'Profesionalisme Poin 5 = Akurat + Tanggung Jawab + Kolaborasi verifikasi (jangan korbankan kebenaran data!) → B!',
      stepsFast: [
        'Kenali dilema: "Kecepatan/nyaman vs Akurasi & Integritas Data".',
        'Coret manipulasi/lalai: C & D (menunda tanpa izin / hapus data = 1), A (kirim data salah = 2).',
        'Bandingkan B vs E: B langsung verifikasi & perbaiki tuntas (5), E langsung mengadu tanpa konfirmasi (4) → pilih B!'
      ],
      stepsNormal: [
        'Profesionalisme ASN menuntut ketuntasan, akurasi data, dan tanggung jawab terhadap kualitas keluaran.',
        'Opsi B menyelesaikan akar masalah bersama rekan secara akurat dan tepat waktu (Poin 5).',
        'Opsi E menjaga integritas namun kurang membangun koordinasi tim terlebih dahulu (Poin 4).',
        'Kesimpulan: Jawaban Poin 5 adalah B.'
      ],
      explanation: 'Menjaga akurasi laporan dengan segera memverifikasi dan memperbaikinya menunjukkan profesionalisme, akuntabilitas, dan tanggung jawab tinggi.'
    },
    {
      id: 'TKP-90', category: 'TKP', difficulty: 'medium', subtopic: 'Sosial Budaya',
      question: 'Anda baru dipindahtugaskan ke daerah yang memiliki tradisi komunikasi dan tempo kerja berbeda dari daerah asal Anda. Beberapa warga berbicara dengan intonasi tegas yang awalnya membuat Anda merasa tidak nyaman. Sikap Anda yang paling bijak adalah...',
      options: [
        'Menjaga jarak dengan warga setempat dan hanya berinteraksi seperlunya saja',
        'Mempelajari konteks budaya setempat, tidak berprasangka buruk, dan menyesuaikan gaya komunikasi dengan tetap ramah dan santun',
        'Meminta warga mengubah cara bicaranya agar lebih pelan saat berbicara dengan Anda',
        'Mengajukan mutasi kembali ke daerah asal secepat mungkin',
        'Tetap melayani sesuai prosedur meski dalam hati merasa kurang cocok dengan budaya lokal'
      ],
      scores: [2, 5, 3, 1, 4],
      fastTip: 'Sosial Budaya Poin 5 = Pahami konteks budaya lokal + buang prasangka + adaptif & santun → B!',
      stepsFast: [
        'Cari kata kunci Sosial Budaya: "beda intonasi/tradisi daerah".',
        'Coret penolakan budaya: D (minta mutasi=1), A (jaga jarak=2), C (paksa warga berubah=3).',
        'Bandingkan B vs E: B aktif belajar budaya & beradaptasi hangat (5), E sekadar tahan dalam hati (4) → B!'
      ],
      stepsNormal: [
        'Aspek Sosial Budaya mengukur kemampuan beradaptasi dan bekerja efektif dalam masyarakat majemuk.',
        'Intonasi tegas di berbagai daerah Nusantara sering kali bukan kemarahan melainkan karakter tutur budaya.',
        'Opsi B mencerminkan kepekaan lintas budaya, bebas prasangka, dan adaptasi komunikasi yang positif (Poin 5).',
        'Kesimpulan: Poin 5 adalah B.'
      ],
      explanation: 'Kepekaan sosial budaya ditunjukkan dengan memahami karakter budaya setempat tanpa prasangka serta menyesuaikan komunikasi secara ramah.'
    },
    {
      id: 'TKP-91', category: 'TKP', difficulty: 'medium', subtopic: 'Anti Radikalisme',
      question: 'Di grup percakapan pegawai, seorang rekan membagikan tautan artikel provokatif yang menyudutkan kelompok agama tertentu dan mengajak memboikot layanan bagi kelompok tersebut. Tindakan Anda yang paling tepat adalah...',
      options: [
        'Membiarkannya saja agar tidak menimbulkan perdebatan di grup kantor',
        'Ikut membagikan ulang karena merasa informasi tersebut penting diketahui orang lain',
        'Menyampaikan imbauan secara santun dan tegas bahwa ASN wajib netral, menolak ujaran kebencian, serta melaporkan konten bermuatan intoleransi sesuai prosedur jika berlanjut',
        'Langsung keluar dari grup tanpa memberikan tanggapan apa pun',
        'Membalas dengan kata-kata keras di grup agar rekan tersebut merasa malu'
      ],
      scores: [2, 1, 5, 3, 4],
      fastTip: 'Anti Radikalisme Poin 5 = Tegas tolak intoleransi/hoaks + santun + jaga netralitas ASN + lapor sesuai prosedur → C!',
      stepsFast: [
        'Deteksi isu: konten provokatif SARA & ajakan diskriminasi layanan = Intoleransi/Radikalisme.',
        'Coret ikut menyebar (B=1) dan diam membiarkan (A=2).',
        'Pilih C: tegas mengingatkan netralitas ASN dengan santun + eskalasi terukur (bukan emosi seperti E)!'
      ],
      stepsNormal: [
        'ASN wajib berperan sebagai perekat dan pemersatu bangsa serta menolak segala bentuk intoleransi dan diskriminasi layanan.',
        'Opsi C menegakkan nilai Pancasila dan netralitas ASN secara elegan, tegas, namun tetap konstruktif dan sesuai prosedur (Poin 5).',
        'Opsi E berani menolak namun cara penyampaiannya emosional/kontraproduktif (4), D menghindari masalah (3), A permisif (2), B menyebarkan kebencian (1).',
        'Kesimpulan: Opsi C bernilai 5.'
      ],
      explanation: 'Sikap anti radikalisme ASN menggabungkan ketegasan menolak ujaran kebencian/diskriminasi dengan cara komunikasi santun dan prosedur pelaporan yang benar.'
    },

    // --- TKP HARD (HOTS / DILEMA ETIKA & PRIORITAS KOMPLEKS) ---
    {
      id: 'TKP-92', category: 'TKP', difficulty: 'hard', subtopic: 'Pelayanan Publik & Profesionalisme',
      question: 'Sistem antrean online instansi Anda tiba-tiba mengalami gangguan selama 30 menit saat antrean warga sangat padat. Beberapa warga mulai emosi dan merekam video untuk diviralkan, sementara kepala unit sedang rapat di luar kantor. Langkah paling tepat yang Anda ambil saat itu adalah...',
      options: [
        'Menutup loket sementara sampai sistem pulih total agar petugas tidak disalahkan warga',
        'Meminta satpam melarang warga merekam video dan menyuruh mereka pulang dulu',
        'Segera menyampaikan permohonan maaf secara terbuka dan tenang, mengaktifkan pencatatan antrean manual darurat sembari berkoordinasi dengan tim IT dan melaporkan status ke pimpinan',
        'Menunggu arahan tertulis dari kepala unit dulu agar tidak melampaui wewenang',
        'Tetap melayani warga yang paling tenang saja dan mengabaikan warga yang sedang marah'
      ],
      scores: [2, 1, 5, 4, 3],
      fastTip: 'Krisis Layanan Poin 5 = Tenang + Minta Maaf Transparan + Solusi Darurat (kontinjensi) + Koordinasi IT/Pimpinan → C!',
      stepsFast: [
        'Analisis krisis: sistem down + warga emosi + direkam → butuh manajemen krisis proaktif.',
        'Coret aksi pemicu viral negatif: B (larang rekam/usir=1), A (tutup loket=2), E (diskriminasi=3).',
        'Bandingkan C vs D: D terlalu lama menunggu di tengah krisis (4), C langsung aksi darurat + komunikasi transparan + lapor pimpinan (5)!'
      ],
      stepsNormal: [
        'Saat gangguan layanan terjadi, masyarakat membutuhkan kepastian informasi dan solusi darurat agar layanan tidak lumpuh.',
        'Opsi C mencakup 4 unsur sempurna: empati (permohonan maaf tenang), kontinuitas layanan (antrean manual darurat), penyelesaian akar masalah (koordinasi IT), dan akuntabilitas (lapor pimpinan).',
        'Opsi D taat hierarki tetapi kurang sigap meredam situasi krisis (Poin 4).',
        'Kesimpulan: Jawaban Poin 5 adalah C.'
      ],
      explanation: 'Manajemen krisis pelayanan publik menuntut ketenangan, transparansi informasi, langkah kontinjensi darurat, dan koordinasi cepat dengan tim teknis serta pimpinan.'
    },
    {
      id: 'TKP-93', category: 'TKP', difficulty: 'hard', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Unit kerja Anda menerima instruksi mendadak untuk memigrasikan arsip sensitif ke sistem cloud baru dalam 3 hari. Anda menemukan celah pengaturan akses publik yang berisiko membocorkan data pribadi warga jika migrasi langsung dijalankan. Sikap paling tepat adalah...',
      options: [
        'Tetap menjalankan migrasi sesuai jadwal agar target kinerja unit tercapai tepat waktu',
        'Menghentikan seluruh pekerjaan migrasi tanpa memberi tahu siapa pun sampai celah hilang sendiri',
        'Segera mendokumentasikan temuan celah keamanan, mengoordinasikannya dengan tim keamanan siber & pimpinan untuk menutup celah terlebih dahulu, lalu menyiapkan percepatan migrasi yang aman',
        'Memindahkan sebagian arsip yang tidak terlalu penting saja tanpa melaporkan celah keamanan',
        'Mengumumkan celah keamanan tersebut di media sosial agar tim IT cepat memperbaikinya'
      ],
      scores: [2, 3, 5, 4, 1],
      fastTip: 'Keamanan Data TIK Poin 5 = Lindungi data warga + lapor internal/tim siber + siapkan solusi aman (JANGAN umbar ke medsos / biarkan bocor) → C!',
      stepsFast: [
        'Deteksi dilema HOTS: "Deadline cepat vs Risiko kebocoran data pribadi warga".',
        'Coret berbahaya: E (umbar celah ke medsos = 1!), A (biarkan data bocor = 2).',
        'Pilih C: eskalasi keamanan ke tim siber & pimpinan + tetap komit percepatan migrasi aman!'
      ],
      stepsNormal: [
        'Dalam era digital ASN, perlindungan data pribadi warga (UU PDP) adalah prioritas utama di atas sekadar mengejar cepat.',
        'Opsi C menunjukkan literasi keamanan siber tinggi: dokumentasi celah, koordinasi resmi internal (responsible disclosure), sekaligus rencana percepatan setelah aman (Poin 5).',
        'Opsi D mengurangi risiko tapi membiarkan celah tak tertangani (4), B pasif tanpa komunikasi (3), A abai risiko kebocoran (2), E membahayakan keamanan nasional/instansi (1).',
        'Kesimpulan: Poin 5 adalah C.'
      ],
      explanation: 'Adaptasi TIK profesional menuntut kesadaran keamanan informasi (security-first) melalui koordinasi resmi untuk menutup celah sebelum migrasi data sensitif.'
    },
    {
      id: 'TKP-94', category: 'TKP', difficulty: 'hard', subtopic: 'Anti Radikalisme & Sosial Budaya',
      question: 'Saat menjadi ketua panitia rekrutmen relawan kegiatan sosial instansi, Anda mengetahui salah satu kandidat terbaik memiliki rekam jejak aktif menyebarkan narasi penolakan terhadap ideologi Pancasila dan mengajak mendirikan sistem negara di luar NKRI di media sosial publiknya. Keputusan Anda adalah...',
      options: [
        'Tetap meloloskannya karena kemampuan teknisnya paling tinggi di antara semua pelamar',
        'Meloloskannya sementara sambil berharap pandangannya berubah setelah bergabung',
        'Menerapkan prinsip kehati-hatian dan objektivitas dengan memverifikasi rekam jejak sesuai kriteria integritas kebangsaan, mendiskusikannya bersama tim panitia, dan tidak meloloskan kandidat yang terbukti bertentangan dengan Pancasila & NKRI',
        'Menyebarkan tangkapan layar akun pribadinya ke publik agar diberi sanksi sosial',
        'Mengundurkan diri dari kepanitiaan agar tidak ikut bertanggung jawab'
      ],
      scores: [1, 2, 5, 3, 4],
      fastTip: 'Anti Radikalisme HOTS Poin 5 = Verifikasi objektif + jaga syarat setia Pancasila/NKRI + keputusan tim profesional (tanpa doxing) → C!',
      stepsFast: [
        'Cek batas merah ASN: kesetiaan pada Pancasila & NKRI adalah syarat mutlak (tidak bisa ditukar skill teknis!).',
        'Coret A (loloskan = 1), B (kompromi ideologi = 2), D (doxing/main hakim sendiri = 3).',
        'Pilih C: verifikasi objektif + putusan tim panitia + tegas tolak paham anti-NKRI!'
      ],
      stepsNormal: [
        'Integritas kebangsaan dan kesetiaan pada Pancasila/UUD 1945/NKRI tidak dapat ditawar demi kecakapan teknis semata.',
        'Opsi C menjalankan tata kelola seleksi yang adil dan akuntabel: verifikasi fakta, keputusan kolektif panitia, serta ketegasan menjaga nilai kebangsaan tanpa melanggar etika privasi/doxing (Poin 5).',
        'Opsi E menjaga jarak tapi tidak menyelesaikan tanggung jawab jabatan (4).',
        'Kesimpulan: Jawaban Poin 5 adalah C.'
      ],
      explanation: 'Seleksi di lingkungan instansi publik wajib memverifikasi integritas kebangsaan secara objektif dan tegas menolak kandidat yang bertentangan dengan Pancasila dan NKRI.'
    },
    {
      id: 'TKP-95', category: 'TKP', difficulty: 'hard', subtopic: 'Jejaring Kerja & Profesionalisme',
      question: 'Dalam proyek kolaborasi antarinstansi, pihak mitra terlambat menyerahkan bahan utama sehingga jadwal peluncuran program terancam mundur. Beberapa anggota tim Anda mulai menyalahkan pihak mitra di forum rapat bersama. Sebagai koordinator tim, langkah terbaik Anda adalah...',
      options: [
        'Mendukung tim Anda menyalahkan mitra agar pihak mitra jera dan cepat bekerja',
        'Meredakan suasana secara profesional, mengajak kedua pihak fokus memetakan hambatan teknis, menyusun rencana percepatan bersama, dan memperjelas jadwal tindak lanjut',
        'Memutuskan kerja sama secara sepihak dan melaporkan mitra ke pimpinan tertinggi',
        'Meminta maaf atas nama mitra lalu mengambil alih seluruh pekerjaan mitra tanpa berdiskusi',
        'Menunda rapat hingga suasana tenang tanpa menetapkan tenggat baru'
      ],
      scores: [1, 5, 2, 4, 3],
      fastTip: 'Konflik Mitra HOTS Poin 5 = Redam saling salahkan + fokus solusi bersama + timeline baru yang jelas → B!',
      stepsFast: [
        'Identifikasi masalah: konflik & saling menyalahkan antarinstansi saat deadline mepet.',
        'Coret destruktif: A (ikut menyalahkan = 1), C (putus sepihak = 2), E (tunda tanpa tenggat = 3).',
        'Pilih B: jaga relasi jejaring kerja + fokus solusi percepatan konkret + timeline jelas!'
      ],
      stepsNormal: [
        'Koordinator lintas instansi harus menjadi jembatan solusi, bukan memperkeruh konflik.',
        'Opsi B menjaga profesionalisme dan hubungan kemitraan jangka panjang sekaligus memastikan target program tetap terkawal melalui rencana percepatan terukur (Poin 5).',
        'Opsi D berniat baik namun mengambil alih sepihak dapat membebani tim dan merusak batas wewenang (Poin 4).',
        'Kesimpulan: Jawaban Poin 5 adalah B.'
      ],
      explanation: 'Menyelesaikan keterlambatan kolaborasi secara solutif, objektif, dan terukur tanpa saling menyalahkan mencerminkan jejaring kerja dan kepemimpinan profesional.'
    }
  ];

  // Tambahkan ke bank soal utama!
  window.CPNS.TWK_QUESTIONS.push(...TIERED_TWK);
  window.CPNS.TIU_QUESTIONS.push(...TIERED_TIU);
  window.CPNS.TKP_QUESTIONS.push(...TIERED_TKP);

  // ==================== SMART DIFFICULTY CLASSIFIER UNTUK SEMUA 280 SOAL ====================
  // Membagi seluruh soal yang belum bertanda ke:
  // 'pemula' (Standar CPNS Normal — tidak terlalu gampang, pas buat awal belajar),
  // 'medium' (Menengah terapan), dan 'hard' (HOTS / penalaran kompleks).
  function inferDifficulty(q, idx) {
    if (q.difficulty) return q.difficulty;
    const sub = (q.subtopic || '').toLowerCase();
    const txt = (q.question || '').toLowerCase();
    const len = txt.length;

    // Indikator soal HARD (HOTS / multi-langkah / kecukupan data / matriks / analitis panjang)
    if (
      sub.includes('kecukupan data') ||
      sub.includes('matriks') ||
      sub.includes('induktif') ||
      sub.includes('analitis') ||
      txt.includes('kecuali') && len > 135 ||
      len > 225 ||
      (q.category === 'TIU' && (txt.includes('berpapasan') || txt.includes('terhenti') || txt.includes('perbandingan berbalik')))
    ) {
      return idx % 4 === 0 ? 'medium' : 'hard';
    }

    // Indikator soal PEMULA (Standar CPNS Normal — 1 konsep inti, panjang wajar)
    if (
      len < 130 ||
      sub.includes('kesetaraan perkalian') ||
      sub.includes('penyebut kelipatan') ||
      sub.includes('deret') && len < 95 ||
      sub.includes('eyd') && len < 145
    ) {
      return idx % 3 === 0 ? 'medium' : 'pemula';
    }

    // Sisanya dibagi seimbang antara pemula, medium, hard
    const mod = idx % 10;
    if (mod <= 2) return 'pemula';
    if (mod <= 6) return 'medium';
    return 'hard';
  }

  [window.CPNS.TWK_QUESTIONS, window.CPNS.TIU_QUESTIONS, window.CPNS.TKP_QUESTIONS].forEach(arr => {
    arr.forEach((q, idx) => {
      q.difficulty = inferDifficulty(q, idx);
    });
  });

  // ==================== SMART STEP-BY-STEP BUILDER (CARA NORMAL & CARA CEPAT) ====================
  function splitToSteps(rawText, fallbackPrefix) {
    if (!rawText) return [];
    const cleaned = String(rawText).trim();
    // Pecah berdasarkan panah (→ / ⇒), titik-koma, atau batas kalimat yang jelas
    let parts = cleaned
      .split(/(?:\s*(?:⇒|→)\s*|\.\s+(?=[A-Z0-9(])|;\s+)/)
      .map(s => s.trim().replace(/\.$/, ''))
      .filter(s => s.length > 3);

    if (parts.length === 1 && cleaned.length > 90) {
      // Coba pecah pada koma panjang atau kata hubung ", sehingga " / ", maka "
      parts = cleaned
        .split(/(?:,\s*(?:sehingga|maka|karena|sedangkan|namun|lalu)\s+)/i)
        .map(s => s.trim().replace(/\.$/, ''))
        .filter(s => s.length > 3);
    }

    if (parts.length === 0) return [cleaned];
    if (parts.length === 1 && fallbackPrefix) {
      return [fallbackPrefix, parts[0]];
    }
    return parts.slice(0, 4);
  }

  function buildQuestionSteps(q) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const fastSteps = Array.isArray(q.stepsFast) && q.stepsFast.length > 0
      ? q.stepsFast
      : splitToSteps(
          q.fastTip || 'Identifikasi kata kunci inti soal, lalu eliminasi opsi yang bertentangan dengan aturan dasar.',
          q.category === 'TIU'
            ? 'Tandai angka/pola inti soal lalu ubah ke bentuk paling sederhana.'
            : q.category === 'TKP'
              ? 'Eliminasi opsi pasif/emosional, bandingkan 2 opsi paling proaktif & solutif.'
              : 'Tangkap kata kunci pasal/konsep pada soal, coret opsi yang jelas menyimpang.'
        );

    let normalSteps = Array.isArray(q.stepsNormal) && q.stepsNormal.length > 0
      ? q.stepsNormal
      : splitToSteps(
          q.explanation || 'Analisis pernyataan soal dan sesuaikan dengan kisi-kisi SKD CPNS 2026.',
          `Pahami inti pertanyaan pada subtopik ${q.subtopic || q.category}.`
        );

    if (!Array.isArray(q.stepsNormal)) {
      if (q.category === 'TKP' && Array.isArray(q.scores)) {
        const bestIdx = q.scores.indexOf(Math.max(...q.scores));
        if (bestIdx >= 0 && !normalSteps[normalSteps.length - 1].includes('Poin 5')) {
          normalSteps = [...normalSteps, `Kesimpulan: Pilihan paling ideal bernilai Poin 5 adalah opsi ${letters[bestIdx]}.`];
        }
      } else if (typeof q.answer === 'number') {
        const keyLet = letters[q.answer] || '';
        if (keyLet && !normalSteps[normalSteps.length - 1].includes(`(${keyLet})`) && !normalSteps[normalSteps.length - 1].includes(`opsi ${keyLet}`)) {
          normalSteps = [...normalSteps, `Kesimpulan: Jawaban yang paling tepat adalah opsi ${keyLet}.`];
        }
      }
    }

    return { fastSteps, normalSteps };
  }

  function getDifficultyMeta(diff) {
    if (diff === 'pemula') return { id: 'pemula', label: 'Pemula (Normal)', short: '🟢 Pemula', cls: 'diff-pemula', desc: 'Standar CPNS normal — pas untuk bangun fondasi' };
    if (diff === 'hard') return { id: 'hard', label: 'Hard (HOTS)', short: '🔴 Hard', cls: 'diff-hard', desc: 'Penalaran kompleks & jebakan opsi mirip' };
    return { id: 'medium', label: 'Medium', short: '🟡 Medium', cls: 'diff-medium', desc: 'Analisis 2 langkah & soal terapan' };
  }

  window.CPNS.Tiered = {
    buildQuestionSteps,
    getDifficultyMeta
  };
})();
