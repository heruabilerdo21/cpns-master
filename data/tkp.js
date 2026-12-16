window.CPNS = window.CPNS || {};

// Setiap soal TKP memiliki bobot poin 1 sampai 5 di array `scores` (sesuai indeks options A-E).
window.CPNS.TKP_QUESTIONS = [
  {
    id: 'TKP-01',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Saat jam pelayanan hampir berakhir, datang seorang warga lansia dari desa jauh yang berkas permohonannya masih kurang satu lembar fotokopi KTP. Sikap Anda sebagai petugas loket adalah...',
    options: [
      'Menolak berkasnya dan meminta datang kembali besok pagi saat jam layanan dibuka',
      'Menerima berkas yang ada, membantu memfotokopikan KTP-nya di mesin fotokopi kantor jika memungkinkan, lalu menyelesaikan layanannya dengan ramah',
      'Meminta warga tersebut mencari tempat fotokopi di luar dan kembali lagi minggu depan',
      'Menyarankan warga tersebut menyuruh anaknya saja lain kali agar lebih lengkap',
      'Menerima berkasnya namun menunda pemrosesan sampai minggu depan'
    ],
    scores: [2, 5, 1, 3, 4],
    explanation: 'Poin 5 (B): Menunjukkan empati, inisiatif solutif, dan orientasi pelayanan prima terutama kepada kelompok rentan (lansia) tanpa melanggar prosedur kelengkapan berkas.'
  },
  {
    id: 'TKP-02',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Seorang pemohon layanan marah dengan suara keras di depan loket karena merasa antreannya terlalu lama. Bagaimana respons terbaik Anda?',
    options: [
      'Membalas dengan nada tegas agar pemohon menghormati petugas',
      'Mendiamkannya sampai emosinya reda sendiri lalu memanggil nomor berikutnya',
      'Tetap tenang, mendengarkan keluhannya dengan empati, meminta maaf atas ketidaknyamanan, dan menjelaskan perkiraan waktu layanan secara transparan',
      'Memanggil satpam untuk segera mengeluarkan pemohon dari ruang tunggu',
      'Menjelaskan bahwa keterlambatan bukan salah saya melainkan sistem yang lambat'
    ],
    scores: [2, 3, 5, 1, 4],
    explanation: 'Poin 5 (C): Pengendalian emosi, empati, permintaan maaf tulus, dan komunikasi solutif/transparan adalah standar emas penanganan komplain pelayanan publik.'
  },
  {
    id: 'TKP-03',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Instansi Anda baru saja meluncurkan aplikasi antrean daring, namun banyak warga lanjut usia yang kebingungan menggunakannya. Langkah yang paling tepat Anda lakukan adalah...',
    options: [
      'Tetap mewajibkan semua warga mendaftar lewat aplikasi tanpa pengecualian',
      'Mengusulkan meja pendampingan khusus dan jalur prioritas bagi lansia serta membantu memandu pendaftaran secara langsung dengan sabar',
      'Membiarkan warga belajar sendiri karena teknologi harus diikuti semua orang',
      'Meminta warga lansia membawa pendamping muda jika ingin dilayani',
      'Menyediakan brosur panduan tercetak saja di pintu masuk'
    ],
    scores: [2, 5, 1, 3, 4],
    explanation: 'Poin 5 (B): Menggabungkan inovasi digital dengan pelayanan inklusif—menyediakan pendampingan nyata dan jalur prioritas bagi kelompok rentan.'
  },
  {
    id: 'TKP-04',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Warga menawarkan sejumlah uang sebagai tanda terima kasih karena Anda telah membantu menyelesaikan surat keterangannya dengan cepat. Tindakan Anda adalah...',
    options: [
      'Menolak dengan santun sambil menjelaskan bahwa seluruh pelayanan sudah menjadi kewajiban ASN dan gratis sesuai aturan',
      'Menerimanya demi menghargai niat baik warga agar tidak tersinggung',
      'Menerima lalu memasukkannya ke kas uang makan bersama pegawai loket',
      'Menolak dengan nada keras dan menegur warga agar tidak menyuap',
      'Meminta warga membelikan makanan saja sebagai pengganti uang'
    ],
    scores: [5, 1, 2, 4, 3],
    explanation: 'Poin 5 (A): Menolak gratifikasi secara tegas namun tetap santun dan edukatif mencerminkan integritas serta pelayanan publik yang ramah.'
  },
  {
    id: 'TKP-05',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Anda menerima aduan masyarakat melalui media sosial resmi instansi terkait pelayanan yang lambat di salah satu unit kerja. Tindakan Anda sebagai admin layanan pengaduan adalah...',
    options: [
      'Menghapus komentar tersebut agar citra instansi tetap baik',
      'Membalas dengan ucapan terima kasih atas masukannya, meminta detail nomor tiket secara privat, dan meneruskannya ke unit terkait untuk ditindaklanjuti serta dipantau',
      'Menjelaskan di kolom komentar bahwa unit tersebut sedang kekurangan pegawai',
      'Membiarkan saja karena aduan di media sosial bukan jalur resmi',
      'Membalas singkat bahwa masukan akan ditampung tanpa tindak lanjut'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Respons cepat, terbuka terhadap kritik, menjaga privasi pelapor, dan memastikan tindak lanjut nyata menunjukkan orientasi pelayanan publik yang profesional.'
  },
  {
    id: 'TKP-06',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Seorang warga penyandang disabilitas tunarungu datang mengurus dokumen, sementara Anda belum fasih bahasa isyarat. Sikap Anda adalah...',
    options: [
      'Meminta warga tersebut menunggu sampai ada petugas lain yang bisa bahasa isyarat',
      'Menggunakan komunikasi tertulis yang jelas dan ramah (kertas/layar tablet) serta bahasa tubuh yang sopan untuk memastikan kebutuhannya terpenuhi dengan baik',
      'Menyarankan warga datang kembali bersama penerjemah pribadi',
      'Berbicara lebih keras agar warga tersebut bisa membaca gerak bibir',
      'Meminta petugas kebersihan membantu menebak keperluannya'
    ],
    scores: [3, 5, 2, 4, 1],
    explanation: 'Poin 5 (B): Kreatif, menghormati martabat penyandang disabilitas, dan langsung mencari media komunikasi efektif (tulisan/visual) agar layanan tetap prima.'
  },
  {
    id: 'TKP-07',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Teman akrab Anda datang ke kantor dan meminta didahulukan antreannya karena sedang terburu-buru. Sikap Anda adalah...',
    options: [
      'Mendahulukannya sebentar mumpung warga lain tidak memperhatikan',
      'Menolak permintaannya secara halus dan menjelaskan bahwa seluruh pemohon harus mengikuti urutan antrean demi keadilan bersama',
      'Meminta rekan loket sebelah yang melayaninya lebih dulu',
      'Mengambil berkasnya untuk diproses setelah jam pulang kantor secara pribadi',
      'Memarahinya karena tidak menghargai profesionalisme Anda'
    ],
    scores: [1, 5, 2, 3, 4],
    explanation: 'Poin 5 (B): Menegakkan keadilan, transparansi antrean, dan menolak nepotisme dengan komunikasi yang tetap santun.'
  },
  {
    id: 'TKP-08',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question: 'Saat sistem server pusat mengalami gangguan selama 30 menit sehingga ruang tunggu mulai penuh, hal pertama yang paling tepat Anda lakukan adalah...',
    options: [
      'Menutup loket sementara tanpa memberi pengumuman agar suasana tenang',
      'Menginformasikan kendala secara terbuka kepada warga, memberikan estimasi waktu penanganan, dan tetap melakukan verifikasi berkas manual terlebih dahulu agar saat server pulih proses lebih cepat',
      'Menunggu di dalam ruangan sampai tim IT memperbaiki server',
      'Meminta semua warga pulang dan kembali esok hari',
      'Menyampaikan bahwa gangguan berasal dari kantor pusat di Jakarta'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Proaktif, komunikatif, transparan, dan tetap mencari langkah mitigasi (pra-verifikasi manual) demi meminimalkan waktu tunggu masyarakat.'
  },
  {
    id: 'TKP-09',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question: 'Anda dipindahkan ke unit kerja baru yang seluruh anggotanya belum Anda kenal. Langkah awal yang paling efektif untuk membangun jejaring kerja adalah...',
    options: [
      'Menunggu rekan-rekan baru menyapa dan mengajak berkenalan terlebih dahulu',
      'Fokus menyelesaikan tugas di meja sendiri tanpa terlalu banyak berinteraksi',
      'Aktif memperkenalkan diri dengan ramah, mempelajari alur kerja tim, dan menawarkan bantuan pada tugas kolaboratif',
      'Hanya mendekati pimpinan unit agar cepat mendapat penilaian baik',
      'Berkenalan dengan satu orang yang duduk paling dekat saja'
    ],
    scores: [3, 2, 5, 1, 4],
    explanation: 'Poin 5 (C): Inisiatif membuka komunikasi, adaptif memahami alur kerja bersama, dan siap berkolaborasi adalah kunci utama jejaring kerja.'
  },
  {
    id: 'TKP-10',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question: 'Dalam sebuah proyek lintas instansi, terjadi perbedaan pendapat yang cukup tajam antara tim Anda dan tim dinas mitra mengenai pembagian peran. Sikap Anda adalah...',
    options: [
      'Mempertahankan usulan tim sendiri karena merasa paling sesuai aturan',
      'Menginisiasi dialog terbuka yang fokus pada tujuan bersama, mendengarkan perspektif mitra, dan menyepakati pembagian peran yang adil serta terdokumentasi',
      'Melaporkan tim mitra kepada atasan agar mereka ditegur',
      'Mengalah sepenuhnya agar rapat cepat selesai meskipun beban tim Anda jadi terlalu berat',
      'Menunda proyek sampai tim mitra mengubah sikapnya'
    ],
    scores: [2, 5, 3, 4, 1],
    explanation: 'Poin 5 (B): Mengedepankan komunikasi konstruktif, win-win solution, fokus pada tujuan bersama, dan kesepakatan yang jelas.'
  },
  {
    id: 'TKP-11',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question: 'Rekan satu tim Anda sedang mengalami musibah keluarga sehingga kesulitan menyelesaikan bagian laporannya menjelang tenggat waktu. Apa yang Anda lakukan?',
    options: [
      'Membiarkannya karena setiap pegawai harus bertanggung jawab atas porsi masing-masing',
      'Menyampaikan empati, berkoordinasi dengan ketua tim, dan membantu mengambil alih sebagian tugasnya agar target tim tetap tercapai tepat waktu',
      'Melaporkan kepada atasan agar rekan tersebut diganti dari tim',
      'Mengerjakan seluruh tugasnya secara diam-diam tanpa memberi tahu siapa pun',
      'Meminta tenggat waktu laporan diundur sampai rekan tersebut masuk kembali'
    ],
    scores: [1, 5, 2, 4, 3],
    explanation: 'Poin 5 (B): Menggabungkan kepedulian/solidaritas tim dengan koordinasi yang rapi kepada ketua tim agar pekerjaan tetap tuntas.'
  },
  {
    id: 'TKP-12',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question: 'Anda diundang menghadiri forum diskusi antar-instansi daerah mengenai inovasi pelayanan publik. Sikap Anda selama forum adalah...',
    options: [
      'Hadir sekadar mengisi daftar hadir lalu pulang lebih awal',
      'Aktif menyimak, berbagi praktik baik dari unit Anda, bertukar kontak profesional, dan mencatat gagasan yang bisa diterapkan di kantor',
      'Duduk di barisan belakang dan hanya mendengarkan tanpa mencatat',
      'Mengkritik kelemahan program instansi lain agar instansi Anda terlihat unggul',
      'Mengobrol santai dengan teman dari kantor sendiri sepanjang acara'
    ],
    scores: [1, 5, 4, 2, 3],
    explanation: 'Poin 5 (B): Memanfaatkan forum lintas instansi untuk membangun relasi produktif, saling belajar, dan membawa nilai tambah bagi organisasi.'
  },
  {
    id: 'TKP-13',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question: 'Seorang rekan kerja yang selama ini kurang akrab dengan Anda meminta bantuan data yang memang menjadi wewenang bagian Anda. Sikap Anda adalah...',
    options: [
      'Menunda pemberian data agar ia merasakan pentingnya menjaga hubungan baik',
      'Segera memberikan data yang dibutuhkan sesuai prosedur dengan sikap terbuka dan profesional',
      'Menyuruhnya meminta lewat surat resmi berlapis meskipun biasanya bisa lewat koordinasi cepat',
      'Memberikan data seadanya tanpa penjelasan tambahan',
      'Meminta rekan lain saja yang menyerahkan data tersebut'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Profesionalisme dalam jejaring kerja berarti tidak mencampuradukkan urusan pribadi dengan kolaborasi kerja—tetap membantu cepat sesuai prosedur.'
  },
  {
    id: 'TKP-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question: 'Ketika ide Anda dalam rapat tim tidak dipilih dan tim menyepakati ide milik rekan lain yang dianggap lebih realistis, reaksi Anda adalah...',
    options: [
      'Menerima keputusan bersama dengan lapang dada dan mendukung penuh pelaksanaannya agar sukses',
      'Diam saja dan tidak terlalu aktif saat tahap pelaksanaan nanti',
      'Tetap memaksakan ide sendiri di luar forum rapat',
      'Menerima keputusan namun berharap ide rekan tersebut menemui kendala',
      'Mengusulkan voting ulang sampai ide Anda dipertimbangkan lagi'
    ],
    scores: [5, 3, 2, 1, 4],
    explanation: 'Poin 5 (A): Menunjukkan kedewasaan kolaboratif—menghargai keputusan kolektif dan tetap berkomitmen penuh demi keberhasilan tim.'
  },
  {
    id: 'TKP-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question: 'Anda diminta menjadi koordinator kegiatan sosial kantor yang melibatkan berbagai divisi dengan jadwal kerja padat. Cara terbaik menjaga kekompakan tim adalah...',
    options: [
      'Mengerjakan sebagian besar tugas sendiri agar tidak merepotkan divisi lain',
      'Menyusun jadwal koordinasi singkat yang efisien, membagi tugas secara adil sesuai kapasitas tiap divisi, dan menjaga komunikasi rutin yang apresiatif',
      'Menyerahkan seluruh pembagian kerja kepada masing-masing divisi tanpa pemantauan',
      'Mengadakan rapat panjang setiap hari agar semua merasa diawasi',
      'Hanya mengajak divisi yang paling santai pekerjaannya'
    ],
    scores: [3, 5, 2, 4, 1],
    explanation: 'Poin 5 (B): Koordinasi yang menghargai waktu orang lain, pembagian peran proporsional, dan komunikasi apresiatif memperkuat sinergi lintas divisi.'
  },
  {
    id: 'TKP-16',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question: 'Anda ditempatkan di daerah terpencil yang memiliki adat istiadat dan bahasa daerah sangat berbeda dengan daerah asal Anda. Sikap yang paling tepat adalah...',
    options: [
      'Mempertahankan kebiasaan daerah asal dan meminta warga menyesuaikan diri',
      'Mempelajari adat istiadat setempat dengan rendah hati, menghormati kearifan lokal, dan beradaptasi sambil tetap menjunjung etika ASN',
      'Membatasi pergaulan hanya dengan sesama perantau di kantor',
      'Mengajukan mutasi secepatnya karena merasa tidak cocok dengan lingkungan',
      'Mengamati saja dari jauh tanpa terlibat dalam kegiatan warga'
    ],
    scores: [2, 5, 3, 1, 4],
    explanation: 'Poin 5 (B): Adaptabilitas budaya, penghormatan terhadap kearifan lokal, dan keterbukaan berbaur adalah inti kompetensi Sosial Budaya ASN sebagai perekat bangsa.'
  },
  {
    id: 'TKP-17',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question: 'Di grup WhatsApp lingkungan tempat tinggal, beredar pesan provokatif yang menyinggung kelompok agama tertentu dan memicu perdebatan panas. Sikap Anda adalah...',
    options: [
      'Ikut membela kelompok sendiri agar tidak kalah argumen',
      'Menyampaikan imbauan yang menyejukkan, mengingatkan agar mengecek kebenaran informasi sebelum menyebarkan, dan mengajak menjaga kerukunan bertetangga',
      'Langsung keluar dari grup tanpa berkomentar apa pun',
      'Meneruskan pesan tersebut ke grup lain untuk menanyakan kebenarannya',
      'Membaca saja sambil membiarkan perdebatan mereda sendiri'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): ASN berperan sebagai perekat dan pemersatu bangsa—berani menenangkan suasana secara bijak, mendorong tabayyun/cek fakta, dan merawat kerukunan.'
  },
  {
    id: 'TKP-18',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question: 'Rekan sekantor Anda yang berbeda keyakinan akan merayakan hari besar keagamaannya sementara jadwal piketnya bertepatan pada hari tersebut. Sikap Anda adalah...',
    options: [
      'Membiarkannya mencari pengganti sendiri karena jadwal sudah ditetapkan',
      'Menawarkan diri secara sukarela untuk bertukar jadwal piket agar ia dapat beribadah dan merayakan hari besarnya dengan tenang',
      'Bersedia menggantikan asalkan diberi imbalan tertentu',
      'Meminta atasan menghapus sistem piket saat hari raya',
      'Mengucapkan selamat saja tanpa membantu pengaturan piket'
    ],
    scores: [3, 5, 1, 2, 4],
    explanation: 'Poin 5 (B): Toleransi aktif melalui tindakan nyata (bertukar jadwal piket secara tulus) membangun harmoni dan rasa saling menghargai di lingkungan kerja.'
  },
  {
    id: 'TKP-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question: 'Dalam acara makan siang kantor, Anda melihat seorang rekan baru tidak memakan hidangan utama karena pantangan agama/budayanya. Tindakan Anda adalah...',
    options: [
      'Memintanya mencicipi sedikit saja untuk menghormati panitia',
      'Menghargai pilihannya, menanyakan dengan ramah makanan apa yang bisa ia konsumsi, dan membantu mencarikan/memesankan menu yang sesuai',
      'Mengabaikannya karena itu urusan pribadinya',
      'Bercanda tentang pantangan makanannya agar suasana cair',
      'Menyarankan panitia lain kali tidak perlu mengundangnya'
    ],
    scores: [2, 5, 4, 3, 1],
    explanation: 'Poin 5 (B): Peka terhadap keberagaman, menghormati keyakinan orang lain, dan berinisiatif memastikan semua rekan merasa dihargai dan inklusif.'
  },
  {
    id: 'TKP-20',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question: 'Saat rapat penyusunan program desa binaan, seorang tokoh masyarakat menyampaikan masukan dalam gaya bicara yang keras sesuai logat daerahnya. Reaksi Anda adalah...',
    options: [
      'Memotong pembicaraannya dan memintanya berbicara lebih pelan',
      'Memahami bahwa intonasi tersebut bagian dari karakter budaya setempat, tetap menyimak substansi masukannya dengan hormat, dan menanggapinya secara ramah',
      'Merasa tersinggung lalu menyerahkan pimpinan rapat kepada rekan lain',
      'Mencatat seadanya tanpa menanggapi masukannya',
      'Meminta moderator menertibkan gaya bicara tokoh tersebut'
    ],
    scores: [2, 5, 1, 3, 4],
    explanation: 'Poin 5 (B): Kecerdasan lintas budaya (cultural intelligence) ditunjukkan dengan tidak mudah salah paham terhadap gaya komunikasi daerah dan tetap fokus pada substansi.'
  },
  {
    id: 'TKP-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question: 'Lingkungan perumahan Anda mengadakan kerja bakti membersihkan saluran air pada hari Minggu, padahal Anda lelah setelah bekerja sepekan. Sikap Anda adalah...',
    options: [
      'Tidak ikut dan hanya menyumbang air minum dari dalam rumah',
      'Tetap meluangkan waktu ikut bergotong royong bersama warga untuk mempererat kebersamaan sekaligus menjaga kebersihan lingkungan',
      'Memilih beristirahat di rumah karena akhir pekan adalah hak pribadi',
      'Datang sebentar hanya untuk berfoto lalu pulang',
      'Menyuruh asisten rumah tangga mewakili sepenuhnya'
    ],
    scores: [4, 5, 2, 1, 3],
    explanation: 'Poin 5 (B): Berpartisipasi aktif dalam gotong royong memperkuat kohesi sosial dan menunjukkan keteladanan ASN di tengah masyarakat.'
  },
  {
    id: 'TKP-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question: 'Di tim Anda terdapat pegawai generasi senior dan generasi muda yang sering berbeda gaya kerja sehingga memicu ketegangan. Sebagai anggota tim, peran yang paling tepat Anda ambil adalah...',
    options: [
      'Memihak rekan yang seusia karena lebih sepaham',
      'Menjadi jembatan komunikasi dengan menghargai pengalaman senior serta gagasan segar generasi muda agar tercipta sinergi lintas generasi',
      'Menghindari diskusi kedua belah pihak agar tidak terbawa konflik',
      'Meminta pimpinan memisahkan ruangan kerja senior dan junior',
      'Menyarankan pegawai senior segera menyesuaikan diri sepenuhnya dengan cara kerja muda'
    ],
    scores: [2, 5, 4, 1, 3],
    explanation: 'Poin 5 (B): Merangkul keberagaman lintas generasi dan menjembatani kekuatan masing-masing mencerminkan kompetensi sosial budaya dan harmoni.'
  },
  {
    id: 'TKP-23',
    category: 'TKP',
    subtopic: 'Adaptasi terhadap Perkembangan TIK',
    question: 'Kantor Anda mulai beralih dari pengarsipan kertas ke sistem manajemen dokumen elektronik (e-Office), namun sebagian pegawai senior kesulitan mengoperasikannya. Sikap Anda adalah...',
    options: [
      'Fokus menggunakan sistem baru untuk pekerjaan sendiri saja',
      'Mempelajari sistem baru dengan cepat lalu berinisiatif membuat panduan singkat bergambar dan mendampingi rekan senior saat berlatih',
      'Mengusulkan kembali ke cara manual agar semua pegawai nyaman',
      'Meminta tim IT memberikan pelatihan ulang setiap minggu',
      'Mengambil alih seluruh input data milik rekan senior selamanya'
    ],
    scores: [3, 5, 1, 4, 2],
    explanation: 'Poin 5 (B): Adaptif terhadap teknologi sekaligus memberdayakan rekan kerja melalui berbagi pengetahuan (knowledge sharing) agar transformasi digital berhasil bersama.'
  },
  {
    id: 'TKP-24',
    category: 'TKP',
    subtopic: 'Adaptasi terhadap Perkembangan TIK',
    question: 'Anda menerima email dari alamat tidak dikenal yang mengaku dari admin pusat dan meminta Anda mengklik tautan serta memasukkan kata sandi akun kepegawaian. Tindakan paling tepat adalah...',
    options: [
      'Segera mengklik tautan agar akun tidak terblokir',
      'Tidak mengklik tautan maupun membagikan kata sandi, memverifikasi ke tim IT resmi, dan melaporkan email tersebut sebagai dugaan phishing agar rekan lain waspada',
      'Menghapus email tersebut tanpa memberi tahu siapa pun',
      'Membalas email untuk menanyakan identitas pengirim',
      'Meneruskan email ke grup kantor agar dicoba rekan lain'
    ],
    scores: [1, 5, 4, 2, 3],
    explanation: 'Poin 5 (B): Kesadaran keamanan siber (cybersecurity awareness) mencakup verifikasi kanal resmi, tidak mengklik tautan mencurigakan, dan melaporkan indikasi phishing untuk melindungi instansi.'
  },
  {
    id: 'TKP-25',
    category: 'TKP',
    subtopic: 'Adaptasi terhadap Perkembangan TIK',
    question: 'Pekerjaan rekapitulasi data bulanan di unit Anda selama ini memakan waktu 3 hari secara manual. Anda mengetahui cara mengotomatisasinya dengan rumus spreadsheet dalam 2 jam. Langkah Anda adalah...',
    options: [
      'Menggunakannya diam-diam agar memiliki banyak waktu luang pribadi',
      'Menguji keakuratan otomatisasi tersebut, menyampaikannya kepada atasan, dan membagikan template-nya agar efisiensi seluruh unit meningkat',
      'Tetap memakai cara manual supaya tidak dianggap mengubah kebiasaan lama',
      'Menggunakannya hanya untuk pekerjaan sendiri tanpa berbagi ke tim',
      'Menunggu perintah resmi pimpinan sebelum mencoba metode baru'
    ],
    scores: [1, 5, 2, 3, 4],
    explanation: 'Poin 5 (B): Pemanfaatan TIK untuk efisiensi yang dibarengi validasi akurasi, komunikasi ke atasan, dan berbagi manfaat ke seluruh tim adalah nilai tertinggi.'
  },
  {
    id: 'TKP-26',
    category: 'TKP',
    subtopic: 'Adaptasi terhadap Perkembangan TIK',
    question: 'Saat rapat daring (video conference) penting bersama instansi pusat, koneksi internet kantor mendadak tidak stabil. Sikap Anda sebagai penyaji materi adalah...',
    options: [
      'Langsung meninggalkan rapat dan menunggu jaringan kembali normal',
      'Segera beralih ke jaringan cadangan (tethering/hotspot), menonaktifkan kamera sementara agar audio tetap jernih, dan mengirim salinan salindia ke moderator sebagai cadangan',
      'Terus berbicara meski suara terputus-putus dan tidak terdengar',
      'Meminta rapat dibatalkan dan dijadwalkan ulang bulan depan',
      'Menyalahkan penyedia layanan internet di depan forum'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Sigap melakukan mitigasi teknis (hotspot cadangan, optimasi bandwidth, kirim materi ke moderator) agar komunikasi profesional tetap berjalan lancar.'
  },
  {
    id: 'TKP-27',
    category: 'TKP',
    subtopic: 'Adaptasi terhadap Perkembangan TIK',
    question: 'Anda diminta mengelola dokumen data pribadi penerima bantuan sosial di komputer kantor yang dipakai bersama. Praktik keamanan data terbaik adalah...',
    options: [
      'Menyimpan file di desktop tanpa kata sandi agar mudah dibuka siapa saja',
      'Menyimpan file di penyimpanan resmi terenkripsi/terproteksi akses, rutin logout setelah bekerja, dan tidak menyebarkan data pribadi warga ke pihak tidak berwenang',
      'Mengirimkan file data tersebut ke akun media sosial pribadi sebagai cadangan',
      'Menyalin data ke flashdisk pribadi tanpa izin atasan',
      'Mencetak seluruh data lalu membiarkannya di meja kerja'
    ],
    scores: [2, 5, 1, 3, 4],
    explanation: 'Poin 5 (B): Menjaga kerahasiaan data pribadi (UU PDP) dengan kontrol akses resmi, logout rutin, dan mencegah kebocoran data.'
  },
  {
    id: 'TKP-28',
    category: 'TKP',
    subtopic: 'Adaptasi terhadap Perkembangan TIK',
    question: 'Muncul perangkat lunak analisis data baru yang relevan untuk meningkatkan kualitas laporan kerja Anda, namun kantor belum mengadakan pelatihannya. Sikap Anda adalah...',
    options: [
      'Menunggu kantor membiayai kursus resmi baru mau belajar',
      'Berinisiatif belajar mandiri melalui dokumentasi/tutorial terpercaya di luar jam sibuk dan mencoba menerapkannya pada contoh data kerja',
      'Merasa perangkat lunak lama sudah cukup sampai pensiun',
      'Meminta pegawai magang saja yang mempelajarinya',
      'Membaca sekilas beritanya tanpa berniat mempraktikkan'
    ],
    scores: [3, 5, 1, 2, 4],
    explanation: 'Poin 5 (B): Semangat belajar mandiri (self-directed learning) dan keterbukaan pada teknologi baru untuk meningkatkan kinerja organisasi.'
  },
  {
    id: 'TKP-29',
    category: 'TKP',
    subtopic: 'Adaptasi terhadap Perkembangan TIK',
    question: 'Rekan kerja secara tidak sengaja mengunggah foto dokumen internal yang memuat informasi rahasia ke status media sosial pribadinya. Tindakan Anda adalah...',
    options: [
      'Mengambil tangkapan layar lalu menyebarkannya ke grup lain sebagai bahan candaan',
      'Segera menghubungi rekan tersebut secara pribadi dengan santun agar langsung menghapus unggahan tersebut dan mengingatkannya soal etika keamanan informasi',
      'Membiarkannya karena bukan tanggung jawab Anda',
      'Langsung menegurnya dengan keras di kolom komentar terbuka',
      'Menunggu atasan mengetahuinya sendiri'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Bertindak cepat mencegah meluasnya kebocoran informasi sekaligus menjaga etika komunikasi secara privat dan edukatif.'
  },
  {
    id: 'TKP-30',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Anda menerima dua tugas penting sekaligus dengan tenggat waktu berdekatan: satu dari atasan langsung dan satu lagi tugas rutin bulanan yang wajib selesai besok. Langkah terbaik Anda adalah...',
    options: [
      'Mengerjakan yang paling mudah dulu dan mengabaikan yang lebih sulit',
      'Membuat skala prioritas, menyusun jadwal pengerjaan terukur, dan berkomunikasi dengan atasan terkait estimasi penyelesaian agar keduanya tuntas berkualitas',
      'Menolak tugas tambahan dari atasan secara langsung',
      'Mengerjakan keduanya terburu-buru asal selesai tanpa memeriksa kualitas',
      'Menyerahkan salah satu tugas kepada rekan yang sedang santai tanpa izin atasan'
    ],
    scores: [2, 5, 3, 4, 1],
    explanation: 'Poin 5 (B): Manajemen waktu, prioritas yang jelas, komunikasi proaktif dengan atasan, dan menjaga standar mutu adalah ciri utama profesionalisme.'
  },
  {
    id: 'TKP-31',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Setelah laporan dikirim ke pimpinan, Anda baru menyadari terdapat kesalahan perhitungan angka pada salah satu tabel yang Anda susun. Sikap Anda adalah...',
    options: [
      'Diam saja sambil berharap pimpinan tidak memperhatikan bagian tabel tersebut',
      'Segera mengakui kekeliruan kepada pimpinan, mengirimkan revisi data yang sudah diperiksa ulang, dan mengevaluasi cara kerja agar tidak terulang',
      'Menyalahkan sumber data dari bagian lain agar tidak dianggap lalai',
      'Menunggu pimpinan menegur terlebih dahulu baru memperbaikinya',
      'Memperbaiki file di komputer sendiri tanpa melapor'
    ],
    scores: [2, 5, 1, 4, 3],
    explanation: 'Poin 5 (B): Akuntabilitas, keberanian mengakui kesalahan dengan cepat, langsung membawa solusi perbaikan, dan melakukan evaluasi diri.'
  },
  {
    id: 'TKP-32',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Di tengah jam kerja, urusan keluarga yang tidak mendesak muncul sehingga teman menyarankan Anda pulang lebih awal mumpung atasan sedang dinas luar. Sikap Anda adalah...',
    options: [
      'Pulang lebih awal karena pekerjaan hari ini sudah hampir selesai',
      'Tetap menyelesaikan kewajiban kerja sesuai jam dinas penuh, dan mengurus keperluan pribadi tersebut setelah jam kerja selesai',
      'Keluar sebentar selama 2 jam tanpa izin lalu kembali saat jam pulang',
      'Meminta rekan melakukan presensi pulang untuk Anda',
      'Mengajukan izin sakit padahal kondisi sehat'
    ],
    scores: [3, 5, 4, 1, 2],
    explanation: 'Poin 5 (B): Disiplin tinggi dan integritas tetap bekerja jujur meski tidak sedang diawasi langsung oleh pimpinan.'
  },
  {
    id: 'TKP-33',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Atasan memberikan kritik cukup tajam terhadap rancangan program kerja yang sudah Anda susun dengan susah payah. Reaksi Anda adalah...',
    options: [
      'Merasa kecewa dan kehilangan motivasi untuk memperbaikinya',
      'Menerima kritik secara objektif dengan kepala dingin, menanyakan poin perbaikan secara spesifik, dan menyempurnakan rancangan program tersebut',
      'Membela diri dengan menjelaskan betapa sulitnya menyusun rancangan itu',
      'Menyerahkan tugas penyusunan ulang kepada rekan lain',
      'Mengubah sedikit saja agar terlihat sudah direvisi'
    ],
    scores: [2, 5, 4, 1, 3],
    explanation: 'Poin 5 (B): Sikap terbuka terhadap umpan balik (growth mindset), profesional tidak baper, dan fokus pada peningkatan kualitas hasil kerja.'
  },
  {
    id: 'TKP-34',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Ketika menghadapi tugas baru yang berada di luar kebiasaan rutin Anda sebelumnya, sikap yang paling mencerminkan profesionalisme adalah...',
    options: [
      'Menolak karena bukan sesuai deskripsi tugas awal',
      'Mempelajari pedoman tugas tersebut dengan sungguh-sungguh, bertanya kepada pihak berpengalaman, dan berupaya menyelesaikannya sebaik mungkin',
      'Menerima dengan terpaksa dan mengerjakannya seadanya',
      'Meminta waktu penundaan selama mungkin hingga lupa',
      'Mengeluhkan beban kerja kepada rekan-rekan di kantor'
    ],
    scores: [2, 5, 4, 1, 3],
    explanation: 'Poin 5 (B): Siap menerima tantangan baru, mau belajar, berkonsultasi secara profesional, dan berkomitmen pada kinerja terbaik.'
  },
  {
    id: 'TKP-35',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Menjelang pemilihan kepala daerah, seorang kerabat mengajak Anda ikut berkampanye dan memasang atribut salah satu pasangan calon di akun media sosial Anda. Sikap Anda sebagai ASN adalah...',
    options: [
      'Ikut memasang dukungan memakai akun kedua agar tidak ketahuan',
      'Menolak dengan santun dan menjelaskan bahwa ASN wajib menjaga netralitas serta tidak berpihak kepada peserta pemilu mana pun',
      'Hanya memberi tombol suka (like) pada unggahan kampanye kerabat',
      'Hadir di acara kampanye asalkan tidak mengenakan seragam dinas',
      'Memasang foto bersama calon namun tanpa menuliskan kalimat dukungan'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Menjaga netralitas ASN secara utuh (termasuk di media sosial, tidak like/share/komen dukungan) sesuai amanat UU ASN.'
  },
  {
    id: 'TKP-36',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Anda menyelesaikan seluruh target pekerjaan mingguan lebih cepat satu hari dari tenggat yang ditetapkan. Hal paling produktif yang Anda lakukan adalah...',
    options: [
      'Menggunakan sisa waktu kerja untuk bermain gim dan menonton video',
      'Memeriksa kembali ketelitian hasil kerja, mendokumentasikan arsip dengan rapi, lalu menawarkan bantuan kepada tim atau menyiapkan pekerjaan pekan berikutnya',
      'Menunda penyerahan laporan sampai hari terakhir agar tidak diberi tugas tambahan',
      'Mengobrol santai keliling ruangan lain sampai jam pulang',
      'Pulang lebih awal karena target sudah terpenuhi'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Berorientasi kualitas (double check), proaktif membantu tim, dan mempersiapkan agenda kerja selanjutnya secara produktif.'
  },
  {
    id: 'TKP-37',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question: 'Anda ditugaskan melakukan perjalanan dinas luar kota dan mendapat uang harian sesuai standar biaya. Setelah kegiatan selesai, masih ada sisa biaya transportasi riil. Tindakan Anda adalah...',
    options: [
      'Membuat kuitansi fiktif agar anggaran terserap 100%',
      'Membuat pertanggungjawaban keuangan sesuai bukti pengeluaran sebenarnya (at cost) dan mengembalikan sisa anggaran sesuai ketentuan',
      'Menggunakan sisa anggaran transportasi untuk membeli oleh-oleh kantor',
      'Menyimpannya sebagai bonus kerja lembur di lapangan',
      'Menyerahkan kuitansi tanpa mencocokkan nominal sebenarnya'
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Poin 5 (B): Akuntabilitas dan integritas pengelolaan keuangan negara—melaporkan sesuai realisasi riil dan mengembalikan kelebihan anggaran.'
  },
  {
    id: 'TKP-38',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Seorang rekan kerja sering membagikan tautan artikel di grup kantor yang menolak Pancasila sebagai dasar negara dan mengajak mengganti sistem pemerintahan secara paksa. Tindakan paling tepat Anda adalah...',
    options: [
      'Ikut menyebarkan agar semua orang tahu ada sudut pandang lain',
      'Tidak terpancing, mengingatkan secara santun tentang komitmen kesetiaan ASN pada Pancasila dan UUD 1945, serta melaporkan kepada atasan/pejabat berwenang untuk pembinaan',
      'Membiarkannya saja selama pekerjaannya di kantor tetap beres',
      'Memarahinya dengan kata-kata kasar di grup kantor',
      'Memblokir nomornya lalu tidak mau bekerja sama lagi dengannya'
    ],
    scores: [1, 5, 2, 3, 4],
    explanation: 'Poin 5 (B): Tegas menolak paham anti-Pancasila, menjaga komunikasi elegan, dan menempuh jalur pelaporan resmi agar dilakukan pembinaan/pencegahan dini.'
  },
  {
    id: 'TKP-39',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Anda diundang menghadiri pengajian atau diskusi tertutup di lingkungan baru yang ternyata isinya menyebarkan kebencian terhadap pemeluk agama lain dan menganggap negara sebagai musuh. Sikap Anda adalah...',
    options: [
      'Tetap datang rutin agar tidak dikucilkan oleh tetangga',
      'Segera menarik diri secara bijak dari forum tersebut, tidak menyebarkan ajarannya, dan melaporkannya kepada tokoh masyarakat/aparat berwenang jika terindikasi membahayakan keamanan',
      'Berdebat keras di tengah forum seorang diri hingga menimbulkan keributan',
      'Mendengarkan saja namun tidak mengikutinya dan tidak memberi tahu siapa pun',
      'Mengajak rekan kantor datang untuk memastikan isinya bersama-sama'
    ],
    scores: [1, 5, 3, 4, 2],
    explanation: 'Poin 5 (B): Melindungi diri dari paparan paham intoleran/radikal sekaligus bertanggung jawab melaporkan indikasi ancaman keamanan melalui jalur berwenang.'
  },
  {
    id: 'TKP-40',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Di media sosial, Anda melihat unggahan berita yang mengadu domba dua suku bangsa disertai ajakan melakukan tindakan kekerasan. Langkah paling bijak sebagai warga negara dan ASN adalah...',
    options: [
      'Membagikan ulang sambil menulis komentar marah agar viral',
      'Tidak menyebarkan ulang, menggunakan fitur laporkan (report) pada platform terhadap konten ujaran kebencian, dan ikut menyebarkan narasi damai/literasi digital',
      'Mengabaikannya begitu saja tanpa melakukan apa pun',
      'Mengirimkannya ke grup keluarga untuk menakut-nakuti agar waspada',
      'Berdebat panjang dengan akun anonim di kolom komentar'
    ],
    scores: [1, 5, 4, 2, 3],
    explanation: 'Poin 5 (B): Memutus rantai provokasi, aktif melaporkan konten berbahaya lewat mekanisme resmi, dan memperkuat narasi moderasi serta persatuan.'
  },
  {
    id: 'TKP-41',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Sebuah kelompok kecil di kantor menolak mengikuti upacara bendera setiap hari Senin dengan alasan menganggap hormat bendera bertentangan dengan keyakinan sempit mereka. Sebagai rekan/atasan, langkah terbaik adalah...',
    options: [
      'Membiarkan saja demi kebebasan berpendapat masing-masing',
      'Mengajak berdialog secara persuasif tentang makna penghormatan simbol negara sebagai wujud cinta tanah air, sekaligus menegakkan disiplin ASN sesuai peraturan yang berlaku',
      'Mengucilkan mereka dari seluruh kegiatan kantor',
      'Ikut tidak mengikuti upacara agar tidak terjadi perpecahan',
      'Menyebarkan identitas mereka di media sosial agar mendapat sanksi sosial'
    ],
    scores: [2, 5, 3, 1, 4],
    explanation: 'Poin 5 (B): Memadukan pendekatan dialog edukatif (deradikalisasi/moderasi) dengan penegakan aturan disiplin ASN yang tegas dan proporsional.'
  },
  {
    id: 'TKP-42',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Anda menemukan selebaran anonim di ruang publik kantor yang berisi ajakan memboikot program resmi pemerintah dengan tuduhan tidak berdasar. Tindakan Anda adalah...',
    options: [
      'Mengambil satu untuk dibaca dan membiarkan sisanya di lokasi',
      'Mengamankan selebaran tersebut dan segera melaporkannya kepada bagian keamanan/pimpinan unit agar ditelusuri dan tidak menimbulkan keresahan',
      'Memfoto selebaran itu lalu mengunggahnya ke status pribadi',
      'Membuangnya ke tempat sampah tanpa memberi tahu pihak mana pun',
      'Membahas isi selebaran tersebut bersama tamu yang sedang mengantre'
    ],
    scores: [2, 5, 1, 4, 3],
    explanation: 'Poin 5 (B): Cekatan mencegah penyebaran propaganda meresahkan dan melaporkannya ke pihak keamanan/pimpinan secara prosedural.'
  },
  {
    id: 'TKP-43',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Menurut Anda, upaya pencegahan radikalisme yang paling efektif dilakukan oleh ASN di lingkungan kerja sehari-hari adalah...',
    options: [
      'Mencurigai setiap pegawai yang baru dikenal dan berbeda penampilan',
      'Menumbuhkan sikap moderat, inklusif, saling menghargai perbedaan, memperkuat wawasan kebangsaan, serta peka melaporkan potensi penyebaran paham ekstrem',
      'Melarang seluruh kegiatan keagamaan di kantor secara total',
      'Menyerahkan seluruh pencegahan hanya kepada aparat kepolisian dan BNPT',
      'Menghindari diskusi kebangsaan agar tidak sensitif'
    ],
    scores: [2, 5, 1, 4, 3],
    explanation: 'Poin 5 (B): Pencegahan radikalisme yang sehat mengedepankan moderasi, inklusivitas, edukasi wawasan kebangsaan, dan kewaspadaan dini tanpa prasangka diskriminatif.'
  },
  {
    id: 'TKP-44',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Seorang teman lama meminta bantuan sumbangan dana untuk sebuah organisasi yang belakangan Anda ketahui tidak memiliki izin resmi dan terafiliasi dengan kelompok ekstremis terlarang. Sikap Anda adalah...',
    options: [
      'Tetap menyumbang sedikit saja demi menjaga pertemanan',
      'Menolak dengan tegas namun santun, menyarankan menyalurkan donasi melalui lembaga resmi yang terdaftar dan transparan, serta mengingatkan risikonya',
      'Menyumbang secara anonim agar tidak terlacak',
      'Menolak tanpa alasan lalu memutuskan hubungan selamanya',
      'Membagikan nomor rekening donasi tersebut ke orang lain agar mereka yang menilai'
    ],
    scores: [2, 5, 1, 4, 3],
    explanation: 'Poin 5 (B): Menolak pendanaan kelompok terlarang secara tegas, tetap santun, serta mengedukasi penyaluran filantropi melalui lembaga resmi dan akuntabel.'
  },
  {
    id: 'TKP-45',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    question: 'Dalam kegiatan orientasi CPNS baru, Anda diminta mengusulkan topik pembinaan karakter untuk mencegah sikap intoleransi dan radikalisme. Gagasan terbaik yang Anda ajukan adalah...',
    options: [
      'Ceramah satu arah yang penuh ancaman sanksi pemecatan',
      'Lokakarya interaktif pengamalan Pancasila, literasi digital cek fakta, serta proyek kolaborasi lintas latar belakang budaya agar peserta merasakan langsung indahnya keberagaman',
      'Kewajiban menghafal seluruh pasal undang-undang tanpa diskusi',
      'Membatasi penggunaan internet seluruh peserta selama masa orientasi',
      'Memisahkan kelompok diskusi berdasarkan daerah asal masing-masing'
    ],
    scores: [3, 5, 4, 2, 1],
    explanation: 'Poin 5 (B): Pendekatan kolaboratif, literasi digital, dan pengalaman langsung bekerja sama dalam keberagaman jauh lebih efektif membangun ketahanan ideologi Pancasila.'
  }
];
