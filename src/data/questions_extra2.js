window.CPNS = window.CPNS || {};
window.CPNS.TWK_QUESTIONS = window.CPNS.TWK_QUESTIONS || [];
window.CPNS.TIU_QUESTIONS = window.CPNS.TIU_QUESTIONS || [];
window.CPNS.TKP_QUESTIONS = window.CPNS.TKP_QUESTIONS || [];

(function () {
  // ==================== +30 SOAL TIU SPESIAL (TIU-66 s.d. TIU-95) ====================
  // Meliputi: Kesetaraan Perkalian, Kecukupan Data, Perbandingan Senilai & Tidak Senilai,
  // Operasi Campuran & Perubahan Bentuk, Bilangan Bulat & Pecahan Campuran,
  // serta Penjumlahan/Pengurangan Pecahan dengan Penyebut Kelipatan Penyebut Lain!
  const EXTRA_TIU_2 = [
    // --- KESETARAAN PERKALIAN & PERUBAHAN BENTUK ---
    {
      id: 'TIU-66', category: 'TIU', subtopic: 'Numerik (Kesetaraan Perkalian)',
      question: 'Bentuk perkalian 25 × 48 setara dengan bentuk perkalian berikut, KECUALI...',
      options: ['100 × 12', '50 × 24', '75 × 16', '200 × 6', '40 × 28'],
      answer: 4,
      fastTip: '25 × 48 = (25×4) × (48÷4) = 100 × 12 = 1.200. Cek opsi E: 40 × 28 = 1.120 ≠ 1.200!',
      explanation: '25 × 48 = 1.200. Opsi A (100×12=1200), B (50×24=1200), C (75×16=1200), D (200×6=1200) semuanya setara. Hanya E (40×28=1.120) yang tidak setara.'
    },
    {
      id: 'TIU-67', category: 'TIU', subtopic: 'Numerik (Kesetaraan Perkalian)',
      question: 'Nilai dari 125 × 64 setara dengan...',
      options: ['1.000 × 6', '1.000 × 8', '500 × 12', '250 × 24', '800 × 9'],
      answer: 1,
      fastTip: 'Ingat pasangan sakti 125 × 8 = 1.000! Pecah 64 = 8 × 8 ⇒ (125 × 8) × 8 = 1.000 × 8 = 8.000!',
      explanation: '125 × 64 = 125 × (8 × 8) = (125 × 8) × 8 = 1.000 × 8 = 8.000.'
    },
    {
      id: 'TIU-68', category: 'TIU', subtopic: 'Numerik (Kesetaraan Perkalian)',
      question: 'Jika diketahui 36 × 15 = 540, maka hasil dari 18 × 45 adalah...',
      options: ['540', '720', '810', '900', '1.080'],
      answer: 2,
      fastTip: 'Bandingkan faktornya: 36→18 (÷2), 15→45 (×3). Jadi hasilnya 540 ÷ 2 × 3 = 270 × 3 = 810!',
      explanation: '18 = 36/2 dan 45 = 15×3, sehingga 18 × 45 = (36 × 15) × (3/2) = 540 × 3/2 = 810.'
    },
    {
      id: 'TIU-69', category: 'TIU', subtopic: 'Numerik (Kesetaraan Perkalian)',
      question: 'Bentuk 0,375 × 240 setara dengan...',
      options: ['3/8 × 240 = 90', '5/8 × 240 = 150', '3/4 × 240 = 180', '1/3 × 240 = 80', '3/5 × 240 = 144'],
      answer: 0,
      fastTip: 'Hafalan perubahan bentuk: 0,125 = 1/8 ⇒ 0,375 = 3/8. Maka 3/8 × 240 = 3 × 30 = 90!',
      explanation: '0,375 = 375/1000 = 3/8. Maka 3/8 × 240 = 3 × 30 = 90.'
    },
    {
      id: 'TIU-70', category: 'TIU', subtopic: 'Numerik (Kesetaraan Perkalian)',
      question: 'Diketahui 2,4 × 35 = 84. Nilai dari 0,24 × 350 + 24 × 3,5 adalah...',
      options: ['84', '126', '168', '210', '252'],
      answer: 2,
      fastTip: 'Geser koma saling meniadakan! 0,24×350 = 2,4×35 = 84, dan 24×3,5 = 2,4×35 = 84 ⇒ 84 + 84 = 168!',
      explanation: '0,24 × 350 = (2,4 ÷ 10) × (35 × 10) = 84. Begitu pula 24 × 3,5 = (2,4 × 10) × (35 ÷ 10) = 84. Total = 84 + 84 = 168.'
    },

    // --- PENJUMLAHAN & PENGURANGAN PECAHAN (PENYEBUT KELIPATAN PENYEBUT LAIN) ---
    {
      id: 'TIU-71', category: 'TIU', subtopic: 'Numerik (Pecahan Penyebut Kelipatan)',
      question: 'Hasil dari 3/4 + 5/8 − 1/2 adalah...',
      options: ['5/8', '3/4', '7/8', '9/8', '1'],
      answer: 2,
      fastTip: 'Penyebut terbesar = 8 (kelipatan 4 & 2)! Ubah semua ke /8: 6/8 + 5/8 − 4/8 = 7/8!',
      explanation: 'Karena 8 kelipatan dari 4 dan 2: 3/4 = 6/8 dan 1/2 = 4/8. Maka (6 + 5 − 4)/8 = 7/8.'
    },
    {
      id: 'TIU-72', category: 'TIU', subtopic: 'Numerik (Pecahan Penyebut Kelipatan)',
      question: 'Hasil dari 7/12 + 2/3 − 1/4 adalah...',
      options: ['5/6', '11/12', '1', '13/12', '7/6'],
      answer: 2,
      fastTip: '12 adalah kelipatan 3 & 4! Ubah ke /12: 7/12 + 8/12 − 3/12 = 12/12 = 1!',
      explanation: '2/3 = 8/12 dan 1/4 = 3/12. Maka 7/12 + 8/12 − 3/12 = 12/12 = 1.'
    },
    {
      id: 'TIU-73', category: 'TIU', subtopic: 'Numerik (Pecahan Penyebut Kelipatan)',
      question: 'Hasil dari 5/6 − 7/18 + 2/9 adalah...',
      options: ['1/2', '5/9', '2/3', '13/18', '7/9'],
      answer: 2,
      fastTip: '18 kelipatan 6 & 9! Ubah ke /18: 15/18 − 7/18 + 4/18 = 12/18 = 2/3!',
      explanation: '5/6 = 15/18 dan 2/9 = 4/18. Maka (15 − 7 + 4)/18 = 12/18, disederhanakan bagi 6 menjadi 2/3.'
    },
    {
      id: 'TIU-74', category: 'TIU', subtopic: 'Numerik (Pecahan Penyebut Kelipatan)',
      question: 'Hasil dari 4/5 + 7/15 − 2/3 adalah...',
      options: ['2/5', '7/15', '3/5', '11/15', '4/5'],
      answer: 2,
      fastTip: '15 kelipatan 5 & 3! Ubah ke /15: 12/15 + 7/15 − 10/15 = 9/15 = 3/5!',
      explanation: '4/5 = 12/15 dan 2/3 = 10/15. Maka (12 + 7 − 10)/15 = 9/15 = 3/5.'
    },
    {
      id: 'TIU-75', category: 'TIU', subtopic: 'Numerik (Pecahan Penyebut Kelipatan)',
      question: 'Nilai dari 11/16 − 3/8 + 1/4 adalah...',
      options: ['7/16', '1/2', '9/16', '5/8', '11/16'],
      answer: 2,
      fastTip: '16 kelipatan 8 & 4! Ubah ke /16: 11/16 − 6/16 + 4/16 = 9/16!',
      explanation: '3/8 = 6/16 dan 1/4 = 4/16. Maka (11 − 6 + 4)/16 = 9/16.'
    },

    // --- BILANGAN BULAT & PECAHAN CAMPURAN ---
    {
      id: 'TIU-76', category: 'TIU', subtopic: 'Numerik (Bilangan Bulat & Pecahan Campuran)',
      question: 'Hasil dari 3 1/4 + 2 5/8 − 1 1/2 adalah...',
      options: ['4 1/8', '4 1/4', '4 3/8', '4 1/2', '4 5/8'],
      answer: 2,
      fastTip: 'Pisahkan bulat & pecahan! Bulat: 3+2−1 = 4. Pecahan (/8): 2/8 + 5/8 − 4/8 = 3/8. Gabung ⇒ 4 3/8!',
      explanation: 'Bagian bulat: 3 + 2 − 1 = 4. Bagian pecahan: 1/4 + 5/8 − 1/2 = 2/8 + 5/8 − 4/8 = 3/8. Hasil: 4 3/8.'
    },
    {
      id: 'TIU-77', category: 'TIU', subtopic: 'Numerik (Bilangan Bulat & Pecahan Campuran)',
      question: 'Hasil dari 5 1/3 − 2 5/6 adalah...',
      options: ['2 1/6', '2 1/3', '2 1/2', '2 2/3', '3 1/2'],
      answer: 2,
      fastTip: 'Pinjam 1 dari 5: 5 2/6 = 4 8/6. Kurangi 2 5/6 ⇒ Bulat: 4−2=2; Pecahan: 8/6−5/6 = 3/6 = 1/2 ⇒ 2 1/2!',
      explanation: '5 1/3 = 5 2/6 = 4 8/6. Maka 4 8/6 − 2 5/6 = 2 3/6 = 2 1/2.'
    },
    {
      id: 'TIU-78', category: 'TIU', subtopic: 'Numerik (Bilangan Bulat & Pecahan Campuran)',
      question: 'Nilai dari (−24) + 18 × (−3) − (−30) adalah...',
      options: ['−108', '−48', '−12', '12', '48'],
      answer: 1,
      fastTip: 'KABATAKU! Kali dulu: 18 × (−3) = −54. Ingat −(−30) = +30. Jadi −24 − 54 + 30 = −78 + 30 = −48!',
      explanation: 'Prioritas perkalian: 18 × (−3) = −54. Kemudian −24 + (−54) − (−30) = −78 + 30 = −48.'
    },
    {
      id: 'TIU-79', category: 'TIU', subtopic: 'Numerik (Bilangan Bulat & Pecahan Campuran)',
      question: 'Hasil dari 2 2/5 × 1 2/3 ÷ 4/5 adalah...',
      options: ['3', '4', '5', '6', '8'],
      answer: 2,
      fastTip: 'Ubah ke pecahan biasa: 12/5 × 5/3 × 5/4. Coret 5 dgn 5, coret 12 dgn (3×4=12) ⇒ tersisa 5!',
      explanation: '2 2/5 = 12/5 dan 1 2/3 = 5/3. Maka (12/5 × 5/3) × 5/4 = 4 × 5/4 = 5.'
    },
    {
      id: 'TIU-80', category: 'TIU', subtopic: 'Numerik (Bilangan Bulat & Pecahan Campuran)',
      question: 'Seorang petugas memiliki tali sepanjang 6 1/4 meter. Tali tersebut dipotong 2 3/8 meter untuk mengikat arsip dan 1 1/2 meter untuk spanduk. Sisa tali petugas adalah...',
      options: ['2 1/8 meter', '2 1/4 meter', '2 3/8 meter', '2 1/2 meter', '2 5/8 meter'],
      answer: 2,
      fastTip: 'Ubah ke /8: 6 2/8 − (2 3/8 + 1 4/8) = 6 2/8 − 3 7/8 = 5 10/8 − 3 7/8 = 2 3/8 meter!',
      explanation: 'Total dipakai = 2 3/8 + 1 4/8 = 3 7/8 m. Sisa = 6 2/8 − 3 7/8 = 5 10/8 − 3 7/8 = 2 3/8 meter.'
    },

    // --- OPERASI CAMPURAN & PERUBAHAN BENTUK ---
    {
      id: 'TIU-81', category: 'TIU', subtopic: 'Numerik (Operasi Campuran & Perubahan Bentuk)',
      question: 'Hasil dari 1,25 + 3/4 × 20% − 0,4 adalah...',
      options: ['0,85', '0,90', '1,00', '1,05', '1,15'],
      answer: 2,
      fastTip: 'Ubah ke desimal: 3/4 = 0,75; 20% = 0,2. Kali dulu: 0,75 × 0,2 = 0,15. Maka 1,25 + 0,15 − 0,4 = 1,40 − 0,40 = 1,00!',
      explanation: '3/4 × 20% = 0,75 × 0,2 = 0,15. Kemudian 1,25 + 0,15 − 0,40 = 1,00.'
    },
    {
      id: 'TIU-82', category: 'TIU', subtopic: 'Numerik (Operasi Campuran & Perubahan Bentuk)',
      question: 'Urutan bilangan berikut dari yang TERKECIL ke TERBESAR adalah: 5/8 ; 65% ; 0,6 ; 7/12',
      options: [
        '7/12 ; 0,6 ; 5/8 ; 65%',
        '0,6 ; 7/12 ; 5/8 ; 65%',
        '7/12 ; 5/8 ; 0,6 ; 65%',
        '5/8 ; 7/12 ; 0,6 ; 65%',
        '0,6 ; 5/8 ; 7/12 ; 65%'
      ],
      answer: 0,
      fastTip: 'Ubah semua ke persen cepat: 7/12 ≈ 58,3%; 0,6 = 60%; 5/8 = 62,5%; 65% = 65%. Urutannya: 7/12 ; 0,6 ; 5/8 ; 65%!',
      explanation: '7/12 ≈ 0,583; 0,6 = 0,600; 5/8 = 0,625; 65% = 0,650. Urutan terkecil ke terbesar adalah 7/12 ; 0,6 ; 5/8 ; 65%.'
    },
    {
      id: 'TIU-83', category: 'TIU', subtopic: 'Numerik (Operasi Campuran & Perubahan Bentuk)',
      question: 'Hasil dari √144 + 2³ × 5 − 48 ÷ 6 adalah...',
      options: ['36', '40', '44', '48', '52'],
      answer: 2,
      fastTip: 'Hitung akar/pangkat & kali/bagi dulu: 12 + (8 × 5) − (48 ÷ 6) = 12 + 40 − 8 = 44!',
      explanation: '√144 = 12, 2³ = 8, 8×5 = 40, dan 48÷6 = 8. Maka 12 + 40 − 8 = 44.'
    },
    {
      id: 'TIU-84', category: 'TIU', subtopic: 'Numerik (Operasi Campuran & Perubahan Bentuk)',
      question: 'Bentuk desimal 0,45 jika diubah menjadi pecahan paling sederhana dan persen secara berturut-turut adalah...',
      options: ['9/20 dan 45%', '9/25 dan 45%', '4/9 dan 45%', '9/20 dan 4,5%', '11/25 dan 45%'],
      answer: 0,
      fastTip: '0,45 = 45/100 → bagi 5 atas-bawah = 9/20, dan bentuk persennya 45%!',
      explanation: '0,45 = 45/100 = 9/20 (disederhanakan dengan FPB 5) dan 0,45 × 100% = 45%.'
    },
    {
      id: 'TIU-85', category: 'TIU', subtopic: 'Numerik (Operasi Campuran & Perubahan Bentuk)',
      question: 'Nilai dari (2/3 + 1/6) ÷ (5/6 − 1/3) adalah...',
      options: ['1', '4/3', '5/3', '2', '5/2'],
      answer: 2,
      fastTip: 'Ubah ke /6! Pembilang: 4/6 + 1/6 = 5/6. Penyebut: 5/6 − 2/6 = 3/6. Coret /6 ⇒ 5/3!',
      explanation: '(4/6 + 1/6) ÷ (5/6 − 2/6) = (5/6) ÷ (3/6) = 5/6 × 6/3 = 5/3.'
    },

    // --- PERBANDINGAN SENILAI & BERBALIK NILAI (TIDAK SENILAI) ---
    {
      id: 'TIU-86', category: 'TIU', subtopic: 'Numerik (Perbandingan Senilai & Berbalik)',
      question: 'Sebuah mobil membutuhkan 6 liter bensin untuk menempuh jarak 78 km. Berapa liter bensin yang dibutuhkan untuk menempuh jarak 195 km dengan kondisi jalan sama?',
      options: ['12 liter', '14 liter', '15 liter', '16 liter', '18 liter'],
      answer: 2,
      fastTip: 'PERBANDINGAN SENILAI! Cari jarak per 1 liter: 78 ÷ 6 = 13 km/liter. Maka 195 ÷ 13 = 15 liter!',
      explanation: 'Ini perbandingan senilai: 6/78 = x/195 ⇒ x = (6 × 195)/78 = 195/13 = 15 liter.'
    },
    {
      id: 'TIU-87', category: 'TIU', subtopic: 'Numerik (Perbandingan Senilai & Berbalik)',
      question: 'Persediaan logistik di posko bencana cukup untuk 40 pengungsi selama 15 hari. Jika datang tambahan 20 pengungsi lagi, persediaan tersebut akan habis dalam waktu...',
      options: ['8 hari', '10 hari', '12 hari', '20 hari', '22,5 hari'],
      answer: 1,
      fastTip: 'BERBALIK NILAI (makin banyak orang, makin CEPAT habis)! Total orang = 40+20 = 60. Waktu = (40 × 15) ÷ 60 = 600 ÷ 60 = 10 hari!',
      explanation: 'Perbandingan berbalik nilai: 40 × 15 = 60 × t ⇒ t = 600 / 60 = 10 hari.'
    },
    {
      id: 'TIU-88', category: 'TIU', subtopic: 'Numerik (Perbandingan Senilai & Berbalik)',
      question: 'Jarak dua kota pada peta berskala 1 : 250.000 adalah 12 cm. Jarak sebenarnya kedua kota tersebut adalah...',
      options: ['25 km', '30 km', '35 km', '300 km', '3 km'],
      answer: 1,
      fastTip: 'Coret lima nol dari skala untuk langsung ke km: 250.000 cm = 2,5 km per cm! Maka 12 × 2,5 = 30 km!',
      explanation: 'Jarak sebenarnya = 12 × 250.000 cm = 3.000.000 cm = 30 km (dibagi 100.000).'
    },
    {
      id: 'TIU-89', category: 'TIU', subtopic: 'Numerik (Perbandingan Senilai & Berbalik)',
      question: 'Suatu pekerjaan direncanakan selesai oleh 15 pekerja dalam 24 hari. Setelah dikerjakan 8 hari, pekerjaan terhenti selama 4 hari karena hujan. Agar selesai tepat waktu, berapa TAMBAHAN pekerja yang diperlukan?',
      options: ['3 orang', '4 orang', '5 orang', '6 orang', '20 orang'],
      answer: 2,
      fastTip: 'Rumus kilat terhenti: Tambahan = (Pekerja × Hari Terhenti) ÷ Sisa Hari Efektif = (15 × 4) ÷ (24 − 8 − 4) = 60 ÷ 12 = 5 orang!',
      explanation: 'Sisa target = 15 × (24−8) = 15 × 16 = 240 orang-hari. Sisa waktu efektif = 24 − 8 − 4 = 12 hari. Total pekerja butuh = 240/12 = 20 orang. Tambahan = 20 − 15 = 5 orang.'
    },
    {
      id: 'TIU-90', category: 'TIU', subtopic: 'Numerik (Perbandingan Senilai & Berbalik)',
      question: 'Perbandingan uang A : B = 2 : 3 dan perbandingan uang B : C = 4 : 5. Jika jumlah uang A, B, dan C seluruhnya adalah Rp350.000, berapakah uang B?',
      options: ['Rp80.000', 'Rp100.000', 'Rp120.000', 'Rp140.000', 'Rp150.000'],
      answer: 2,
      fastTip: 'Samakan B (KPK 3 & 4 = 12): A:B:C = (2×4) : (3×4) : (5×3) = 8 : 12 : 15 (total 35 bagian). Uang B = 12/35 × 350.000 = Rp120.000!',
      explanation: 'A : B : C = 8 : 12 : 15. Jumlah rasio = 8 + 12 + 15 = 35. Uang B = (12/35) × Rp350.000 = Rp120.000.'
    },

    // --- KECUKUPAN DATA (DATA SUFFICIENCY HOTS) ---
    {
      id: 'TIU-91', category: 'TIU', subtopic: 'Numerik (Kecukupan Data)',
      question: 'Berapakah nilai bilangan bulat positif x?\n(1) x² = 25\n(2) x + 3 = 8\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut!',
      options: [
        'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup',
        'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup',
        'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup',
        'Pernyataan (1) SAJA cukup DAN pernyataan (2) SAJA cukup',
        'Pernyataan (1) dan pernyataan (2) tidak cukup'
      ],
      answer: 3,
      fastTip: 'Soal menyebut x BULAT POSITIF! Dari (1): x²=25 → x=+5 (cukup!). Dari (2): x+3=8 → x=5 (cukup!). Jadi masing-masing SAJA cukup (D)!',
      explanation: 'Karena diketahui x bilangan bulat positif, dari (1) x²=25 menghasilkan satu nilai unik x=5 (cukup). Dari (2) x=8−3=5 juga unik (cukup). Maka opsi D.'
    },
    {
      id: 'TIU-92', category: 'TIU', subtopic: 'Numerik (Kecukupan Data)',
      question: 'Berapakah luas persegi panjang ABCD?\n(1) Keliling persegi panjang ABCD adalah 36 cm\n(2) Panjangnya 2 cm lebih panjang daripada lebarnya\nPutuskan kecukupan pernyataan (1) dan (2)!',
      options: [
        'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup',
        'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup',
        'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup',
        'Pernyataan (1) SAJA cukup DAN pernyataan (2) SAJA cukup',
        'Pernyataan (1) dan pernyataan (2) tidak cukup'
      ],
      answer: 2,
      fastTip: 'Ada 2 variabel (p dan l) → butuh 2 persamaan! (1) beri p+l=18 (belum cukup), (2) beri p−l=2 (belum cukup). Gabung (1)&(2) ⇒ p=10, l=8 ⇒ Luas=80 (CUKUP bersama-sama = C)!',
      explanation: 'Masing-masing pernyataan hanya memberi 1 persamaan untuk 2 variabel (p dan l). Jika digabung: p+l=18 dan p−l=2 ⇒ p=10, l=8 ⇒ Luas = 80 cm².'
    },
    {
      id: 'TIU-93', category: 'TIU', subtopic: 'Numerik (Kecukupan Data)',
      question: 'Apakah bilangan bulat n merupakan bilangan genap?\n(1) n + 5 adalah bilangan ganjil\n(2) n > 10\nPutuskan kecukupan pernyataan (1) dan (2)!',
      options: [
        'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup',
        'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup',
        'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup',
        'Pernyataan (1) SAJA cukup DAN pernyataan (2) SAJA cukup',
        'Pernyataan (1) dan pernyataan (2) tidak cukup'
      ],
      answer: 0,
      fastTip: 'Cek (1): n + ganjil = ganjil ⇒ n PASTI GENAP (cukup!). Cek (2): n > 10 bisa 11 (ganjil) atau 12 (genap) → tidak cukup! Jadi (1) SAJA cukup (A)!',
      explanation: 'Dari (1), karena 5 ganjil dan n+5 ganjil, maka n pasti genap (cukup menjawab "Ya"). Pernyataan (2) tidak menentukan genap/ganjil.'
    },
    {
      id: 'TIU-94', category: 'TIU', subtopic: 'Numerik (Kecukupan Data)',
      question: 'Berapakah harga 1 buah pulpen?\n(1) Harga 2 pulpen dan 4 buku adalah Rp28.000\n(2) Harga 1 pulpen dan 2 buku adalah Rp14.000\nPutuskan kecukupan pernyataan (1) dan (2)!',
      options: [
        'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup',
        'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup',
        'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup',
        'Pernyataan (1) SAJA cukup DAN pernyataan (2) SAJA cukup',
        'Pernyataan (1) dan pernyataan (2) tidak cukup'
      ],
      answer: 4,
      fastTip: 'JEBAKAN KLASIK! Persamaan (1) adalah 2 × Persamaan (2) (identik/kelipatan)! Artinya kita cuma punya 1 persamaan untuk 2 variabel ⇒ TIDAK CUKUP (E)!',
      explanation: '2p + 4b = 28.000 sama persis dengan 2(p + 2b = 14.000). Kedua pernyataan sebenarnya memuat informasi yang sama sehingga nilai p tidak dapat ditentukan secara unik.'
    },
    {
      id: 'TIU-95', category: 'TIU', subtopic: 'Numerik (Kecukupan Data)',
      question: 'Berapakah kecepatan rata-rata perjalanan Budi dari Kota X ke Kota Y?\n(1) Jarak Kota X ke Kota Y adalah 180 km\n(2) Budi berangkat pukul 08.00 dan tiba pukul 11.00 tanpa berhenti\nPutuskan kecukupan pernyataan (1) dan (2)!',
      options: [
        'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup',
        'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup',
        'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup',
        'Pernyataan (1) SAJA cukup DAN pernyataan (2) SAJA cukup',
        'Pernyataan (1) dan pernyataan (2) tidak cukup'
      ],
      answer: 2,
      fastTip: 'Kecepatan = Jarak ÷ Waktu. (1) cuma kasih Jarak, (2) cuma kasih Waktu (3 jam). Bersama-sama ⇒ 180 ÷ 3 = 60 km/jam (C)!',
      explanation: 'Untuk menghitung v = s / t dibutuhkan jarak (s=180 km dari pernyataan 1) dan waktu tempuh (t=3 jam dari pernyataan 2) secara bersama-sama.'
    }
  ];

  // ==================== +10 SOAL TWK HOTS TAMBAHAN (TWK-61 s.d. TWK-70) ====================
  const EXTRA_TWK_2 = [
    {
      id: 'TWK-61', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Berdasarkan UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, urutan hierarki yang tepat tepat di bawah Undang-Undang / Perppu adalah...',
      options: ['Ketetapan MPR', 'Peraturan Pemerintah (PP)', 'Peraturan Presiden (Perpres)', 'Peraturan Menteri', 'Peraturan Daerah Provinsi'],
      answer: 1,
      fastTip: 'Urutan 7 Hierarki PUU: UUD → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota!',
      explanation: 'Hierarki Pasal 7 UU 12/2011: UUD 1945, Tap MPR, UU/Perppu, Peraturan Pemerintah (PP), Perpres, Perda Provinsi, Perda Kabupaten/Kota.'
    },
    {
      id: 'TWK-62', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights) seperti hak untuk hidup dan hak tidak disiksa dijamin dalam UUD NRI Tahun 1945 pada...',
      options: ['Pasal 27 ayat (1)', 'Pasal 28I ayat (1)', 'Pasal 29 ayat (2)', 'Pasal 31 ayat (1)', 'Pasal 33 ayat (3)'],
      answer: 1,
      fastTip: 'Pasal 28I ayat (1) = Non-derogable rights (hak hidup, tidak disiksa, kemerdekaan pikiran, beragama, tidak diperbudak, tidak dituntut hukum surut).',
      explanation: 'Pasal 28I ayat (1) UUD NRI 1945 menjamin hak-hak asasi yang tidak dapat dikurangi dalam keadaan apa pun.'
    },
    {
      id: 'TWK-63', category: 'TWK', subtopic: 'Nasionalisme',
      question: 'Konferensi Asia Afrika (KAA) di Bandung tahun 1955 melahirkan Dasasila Bandung yang mencerminkan politik luar negeri Indonesia yang...',
      options: ['Memihak blok Barat untuk keamanan regional', 'Bebas aktif, anti-kolonialisme, dan mengedepankan perdamaian dunia', 'Tertutup dari kerja sama internasional', 'Membentuk pakta pertahanan militer bersama negara superpower', 'Mengutamakan perluasan wilayah daratan Asia'],
      answer: 1,
      fastTip: 'KAA Bandung 1955 → Dasasila Bandung → Politik Luar Negeri BEBAS AKTIF & anti-penjajahan (sesuai Pembukaan UUD 1945 Alinea 1 & 4).',
      explanation: 'KAA 1955 menegaskan sikap bebas aktif Indonesia untuk menentang kolonialisme serta mendorong perdamaian dan solidaritas bangsa-bangsa Asia-Afrika.'
    },
    {
      id: 'TWK-64', category: 'TWK', subtopic: 'Bela Negara',
      question: 'Prinsip Wawasan Nusantara memandang seluruh kepulauan Indonesia dari Sabang sampai Merauke beserta laut dan udaranya sebagai...',
      options: ['Kumpulan wilayah otonom yang berdiri sendiri-sendiri', 'Satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan', 'Zona perdagangan bebas lintas negara tanpa batas kedaulatan', 'Wilayah federal berdasarkan kesamaan bahasa daerah', 'Daerah administratif khusus di bawah pengawasan militer'],
      answer: 1,
      fastTip: 'Wawasan Nusantara = Satu kesatuan IPOLEKSOSBUDHANKAM (Politik, Ekonomi, Sosbud, Hankam)!',
      explanation: 'Wawasan Nusantara adalah cara pandang bangsa Indonesia yang mengutamakan persatuan wilayah dan bangsa sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan.'
    },
    {
      id: 'TWK-65', category: 'TWK', subtopic: 'Integritas',
      question: 'Konflik kepentingan (conflict of interest) terjadi pada seorang ASN apabila...',
      options: [
        'Ia bekerja lembur untuk menyelesaikan laporan layanan publik',
        'Kepentingan pribadi atau keluarganya berpotensi memengaruhi objektivitas keputusan jabatannya',
        'Ia mengikuti pelatihan peningkatan kompetensi di luar kota',
        'Ia menyampaikan usulan perbaikan SOP dalam rapat resmi',
        'Ia menolak menerima hadiah dari pengguna layanan'
      ],
      answer: 1,
      fastTip: 'Konflik kepentingan = Benturan antara kepentingan PRIBADI/KELUARGA dengan tanggung jawab JABATAN publik!',
      explanation: 'Konflik kepentingan muncul saat situasi pribadi/keluarga/bisnis dapat mengganggu independensi dan objektivitas pejabat publik dalam mengambil keputusan.'
    },
    {
      id: 'TWK-66', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Penulisan singkatan gelar akademik berikut yang paling tepat sesuai EYD Edisi V adalah...',
      options: ['Dr. Heru Abilerdo S.Kom., M.Si', 'Dr. Heru Abilerdo, S.Kom., M.Si.', 'Dr Heru Abilerdo, S.Kom, M.Si.', 'Dr. Heru Abilerdo, S.kom., M.si.', 'Dr., Heru Abilerdo, S.Kom., M.Si.'],
      answer: 1,
      fastTip: 'Gelar di belakang nama: diawali koma setelah nama, tiap singkatan diakhiri titik, dipisah koma+spasi: "Nama, S.Kom., M.Si."!',
      explanation: 'Sesuai EYD V, gelar di depan nama tidak memakai koma (Dr. Heru...), gelar di belakang dipisahkan koma setelah nama dan diakhiri titik pada setiap unsur singkatannya.'
    },
    {
      id: 'TWK-67', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Imbuhan "meN-" yang peluluhannya benar sesuai kaidah K-T-S-P dalam bahasa Indonesia terdapat pada deretan kata...',
      options: [
        'mempengaruhi, mentaati, mensukseskan, mengkritik',
        'memengaruhi, menaati, menyukseskan, mengkritik',
        'memengaruhi, mentaati, menyukseskan, mengritik',
        'mempengaruhi, menaati, mensukseskan, mengkritik',
        'memengaruhi, menaati, mensukseskan, mengritik'
      ],
      answer: 1,
      fastTip: 'Aturan K-T-S-P: 1 huruf konsonan + vokal LULUH (pengaruh→memengaruhi, taat→menaati, sukses→menyukseskan). Kluster 2 konsonan TIDAK luluh (kritik→mengkritik)!',
      explanation: 'Kata dasar berawalan k, t, s, p diikuti vokal luluh (memengaruhi, menaati, menyukseskan), sedangkan gugus konsonan seperti "kr-" pada "kritik" tidak luluh (mengkritik).'
    },
    {
      id: 'TWK-68', category: 'TWK', subtopic: 'Empat Konsensus Kebangsaan',
      question: 'Menurut Pasal 23E UUD NRI Tahun 1945, lembaga negara yang bebas dan mandiri untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara adalah...',
      options: ['Kementerian Keuangan', 'Badan Pemeriksa Keuangan (BPK)', 'Bank Indonesia', 'Komisi Pemberantasan Korupsi', 'Otoritas Jasa Keuangan'],
      answer: 1,
      fastTip: 'Pasal 23E = BPK (auditor eksternal negara yang bebas & mandiri, hasilnya diserahkan ke DPR, DPD, DPRD).',
      explanation: 'Pasal 23E ayat (1) menetapkan BPK sebagai lembaga bebas dan mandiri pemeriksa pengelolaan dan tanggung jawab keuangan negara.'
    },
    {
      id: 'TWK-69', category: 'TWK', subtopic: 'Nasionalisme',
      question: 'Semangat cinta produk dalam negeri (Bangga Buatan Indonesia) yang dipraktikkan instansi pemerintah melalui pengadaan barang/jasa UMKM lokal merupakan pengamalan nasionalisme di bidang...',
      options: ['Militer', 'Ekonomi kerakyatan dan kemandirian bangsa', 'Hukum pidana internasional', 'Geopolitik maritim', 'Bahasa asing'],
      answer: 1,
      fastTip: 'Belanja produk lokal/UMKM = penguatan kemandirian ekonomi nasional (Nasionalisme Ekonomi)!',
      explanation: 'Memprioritaskan produk dalam negeri dan UMKM lokal menggerakkan perekonomian nasional serta memperkuat kemandirian bangsa.'
    },
    {
      id: 'TWK-70', category: 'TWK', subtopic: 'Bahasa Indonesia (EYD V)',
      question: 'Manakah penulisan bilangan dalam teks resmi berikut yang paling tepat sesuai EYD Edisi V?',
      options: [
        '15 peserta berhasil lulus ambang batas pada sesi pertama.',
        'Lima belas peserta berhasil lulus ambang batas pada sesi pertama.',
        'Peserta yang lulus berjumlah 3 orang.',
        'Kantor itu membeli 2 unit komputer baru.',
        'Sebanyak 1000-an dokumen telah diarsipkan.'
      ],
      answer: 1,
      fastTip: 'Bilangan di AWAL KALIMAT WAJIB ditulis dengan HURUF (bukan angka)! Dan 1–2 kata (tiga, dua) di tengah kalimat ditulis huruf kecuali rincian.',
      explanation: 'Sesuai EYD V, bilangan pada awal kalimat harus ditulis dengan huruf ("Lima belas peserta..."), bukan angka.'
    }
  ];

  // ==================== +10 SOAL TKP HOTS TAMBAHAN (TKP-76 s.d. TKP-85) ====================
  const EXTRA_TKP_2 = [
    {
      id: 'TKP-76', category: 'TKP', subtopic: 'Pelayanan Publik',
      question: 'Aplikasi pendaftaran daring instansi Anda tiba-tiba tidak bisa diakses warga karena trafik membludak menjelang batas akhir pendaftaran. Sebagai tim pelayanan, tindakan cepat Anda adalah...',
      options: [
        'Menunggu saja hingga trafik turun sendiri sambil membalas pesan seadanya',
        'Segera berkoordinasi dengan tim IT untuk perbaikan kapasitas server, mengumumkan informasi status secara transparan di seluruh kanal resmi, dan mengusulkan perpanjangan waktu jika diperlukan',
        'Menyalahkan warga karena baru mendaftar di menit-menit terakhir',
        'Mengumumkan gangguan di media sosial lalu menyerahkan seluruh penyelesaian ke tim IT',
        'Melaporkan gangguan ke pimpinan tanpa memberi pembaruan informasi ke publik'
      ],
      scores: [2, 5, 1, 4, 3],
      fastTip: 'Krisis layanan digital: Koordinasi IT + komunikasi transparan + solusi perpanjangan/alternatif = Poin 5!',
      explanation: 'Poin 5 (B): Tanggap krisis, transparan kepada publik, kolaboratif dengan tim teknis, dan berpihak pada kepastian layanan warga.'
    },
    {
      id: 'TKP-77', category: 'TKP', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Instansi Anda baru bermigrasi ke penyimpanan cloud resmi agar dokumen bisa diakses tim secara kolaboratif, namun Anda terbiasa menyimpan file di laptop pribadi. Sikap Anda adalah...',
      options: [
        'Mengunggah dokumen ke cloud resmi setelah melihat rekan lain berhasil melakukannya',
        'Menunggu pelatihan tatap muka resmi sebelum mulai memindahkan dokumen',
        'Mempelajari panduan keamanan cloud resmi, memindahkan dokumen kerja sesuai klasifikasi akses, dan rutin melakukan backup sesuai SOP',
        'Tetap menyimpan semua dokumen dinas di laptop pribadi karena merasa lebih nyaman',
        'Mengunggah semua file termasuk data pribadi dan dokumen rahasia ke folder publik kantor'
      ],
      scores: [4, 3, 5, 2, 1],
      fastTip: 'Adaptasi Cloud: Cepat belajar + ikuti aturan klasifikasi akses & backup SOP = Poin 5!',
      explanation: 'Poin 5 (C): Adaptif terhadap transformasi digital sekaligus tertib menjaga keamanan dan tata kelola dokumen instansi.'
    },
    {
      id: 'TKP-78', category: 'TKP', subtopic: 'Jejaring Kerja',
      question: 'Tim Anda bekerja secara hybrid (sebagian di kantor, sebagian dinas lapangan) sehingga beberapa informasi penting sering terlewat oleh anggota di lapangan. Solusi terbaik Anda adalah...',
      options: [
        'Mengusulkan papan tugas digital bersama dan ringkasan harian singkat di grup resmi agar seluruh anggota sinkron',
        'Mengirim pesan pribadi ke beberapa rekan lapangan ketika sempat',
        'Meminta tim lapangan rutin menelepon kantor setiap siang untuk menanyakan pembaruan',
        'Membiarkan tim lapangan mencari informasi sendiri saat kembali ke kantor',
        'Mengurangi koordinasi dengan tim lapangan agar pekerjaan di kantor tidak terganggu'
      ],
      scores: [5, 4, 3, 2, 1],
      fastTip: 'Kolaborasi tim hybrid → Manfaatkan papan tugas digital + update harian singkat = Poin 5!',
      explanation: 'Poin 5 (A): Memanfaatkan teknologi kolaborasi untuk memastikan kesetaraan informasi bagi seluruh anggota tim.'
    },
    {
      id: 'TKP-79', category: 'TKP', subtopic: 'Sosial Budaya',
      question: 'Anda menjadi ketua panitia bakti sosial kantor di desa terpencil. Sebagian warga lokal tampak sungkan menerima bantuan karena khawatir ada maksud politis. Langkah pendekatan Anda adalah...',
      options: [
        'Membagikan bantuan hanya kepada warga yang langsung datang tanpa perlu penjelasan tambahan',
        'Menjelaskan maksud kegiatan secara singkat lewat pengeras suara di balai desa',
        'Meminta aparatur desa saja yang membagikan bantuan sementara panitia menunggu di mobil',
        'Menemui kepala desa dan tokoh masyarakat secara santun, menjelaskan tujuan murni sosial non-politis, dan melibatkan warga setempat dalam pelaksanaannya',
        'Langsung membatalkan kegiatan karena merasa niat baik panitia tidak dihargai'
      ],
      scores: [2, 4, 3, 5, 1],
      fastTip: 'Pendekatan sosial: Kulo nuwun ke tokoh lokal + transparansi niat tulus + libatkan warga = Poin 5!',
      explanation: 'Poin 5 (D): Membangun kepercayaan masyarakat melalui komunikasi kultural yang santun, transparan, dan partisipatif.'
    },
    {
      id: 'TKP-80', category: 'TKP', subtopic: 'Profesionalisme',
      question: 'Di tengah pengerjaan proyek strategis, Anda ditawari pekerjaan sampingan oleh perusahaan swasta yang kebetulan merupakan mitra kerja binaan instansi Anda. Sikap Anda adalah...',
      options: [
        'Menerimanya menggunakan nama anggota keluarga agar tidak tercatat secara resmi',
        'Menolaknya dengan halus tanpa menjelaskan alasan agar tidak menyinggung',
        'Menanyakan dulu kepada rekan kerja apakah boleh diterima di luar jam dinas',
        'Mempertimbangkan tawaran tersebut sambil melihat apakah ada pengawasan atasan',
        'Menolak tawaran tersebut secara santun dan tegas untuk mencegah konflik kepentingan serta menjaga integritas jabatan sebagai ASN'
      ],
      scores: [1, 4, 3, 2, 5],
      fastTip: 'Mitra binaan instansi = POTENSI KONFLIK KEPENTINGAN! Wajib tolak santun & tegas demi integritas = Poin 5!',
      explanation: 'Poin 5 (E): Menjaga independensi dan menghindari benturan kepentingan dengan mitra binaan merupakan wujud profesionalisme dan integritas tinggi.'
    },
    {
      id: 'TKP-81', category: 'TKP', subtopic: 'Anti Radikalisme',
      question: 'Seorang mahasiswa magang di unit Anda mengunggah kutipan ekstremis yang membenarkan kekerasan atas nama ideologi di akun media sosial publiknya. Langkah pembinaan paling tepat adalah...',
      options: [
        'Melaporkan unggahan tersebut ke pembimbing magang tanpa berbicara langsung dengannya',
        'Mengajaknya berdiskusi secara empat mata dengan pendekatan edukatif wawasan kebangsaan, mengingatkan etika ruang publik, dan berkoordinasi dengan pembimbing magang',
        'Memberinya nasihat singkat di grup kerja agar semua peserta magang membaca',
        'Membiarkannya karena ia bukan pegawai tetap instansi',
        'Ikut berkomentar kasar di unggahannya agar ia merasa jera'
      ],
      scores: [4, 5, 3, 2, 1],
      fastTip: 'Pembinaan generasi muda: Dialog empat mata + edukasi kebangsaan + koordinasi pembimbing = Poin 5!',
      explanation: 'Poin 5 (B): Pendekatan dialogis, edukatif, dan terkoordinasi efektif mencegah radikalisasi generasi muda tanpa mempermalukan.'
    },
    {
      id: 'TKP-82', category: 'TKP', subtopic: 'Adaptasi terhadap Perkembangan TIK',
      question: 'Anda diminta membuat dashboard visualisasi kinerja bulanan menggunakan aplikasi BI baru yang belum pernah Anda kuasai sebelumnya, dengan tenggat waktu 5 hari. Sikap Anda adalah...',
      options: [
        'Meminta bantuan rekan yang ahli untuk mengerjakan sebagian besar dashboard sambil saya amati',
        'Meminta perpanjangan waktu ke atasan sambil mempelajari dasar aplikasinya perlahan',
        'Segera belajar mandiri dari dokumentasi/tutorial resmi, berkonsultasi dengan rekan yang paham, dan menyelesaikan dashboard tepat waktu',
        'Mengumpulkan laporan dalam bentuk tabel biasa saja karena belum sempat belajar',
        'Menolak tugas secara mentah-mentah karena belum pernah ikut pelatihan resmi'
      ],
      scores: [4, 3, 5, 2, 1],
      fastTip: 'Adaptif TIK + pembelajar cepat: Belajar mandiri + tanya rekan ahli + tuntaskan tepat waktu = Poin 5!',
      explanation: 'Poin 5 (C): Menunjukkan nilai Kompeten dan Adaptif dengan kemauan belajar cepat menghadapi tools digital baru.'
    },
    {
      id: 'TKP-83', category: 'TKP', subtopic: 'Pelayanan Publik',
      question: 'Seorang pemohon layanan dari luar kota lupa membawa satu dokumen pendukung yang sebenarnya sudah tersimpan di aplikasi identitas digital resmi (IKD) di ponselnya. Sikap Anda adalah...',
      options: [
        'Memverifikasi keabsahan dokumen digital resmi tersebut sesuai ketentuan digitalisasi layanan sehingga pemohon tetap dapat terlayani tanpa harus pulang pergi',
        'Mengarahkan pemohon mencetak tangkapan layar IKD di tempat fotokopi terdekat terlebih dahulu',
        'Menanyakan ke atasan apakah dokumen digital boleh dipakai sambil meminta pemohon menunggu lama',
        'Meminta pemohon kembali di hari lain membawa berkas fisik lengkap',
        'Meminta biaya cetak tambahan di luar tarif resmi sebagai syarat bantuan'
      ],
      scores: [5, 4, 3, 2, 1],
      fastTip: 'Pelayanan adaptif digital (verifikasi IKD resmi + permudah warga tanpa pungli) = Poin 5!',
      explanation: 'Poin 5 (A): Mengoptimalkan dokumen digital resmi (IKD) untuk memangkas birokrasi dan menghadirkan pelayanan cepat serta solutif.'
    },
    {
      id: 'TKP-84', category: 'TKP', subtopic: 'Jejaring Kerja',
      question: 'Dalam sebuah rapat evaluasi lintas bagian, terjadi kekeliruan data yang sebenarnya berasal dari divisi lain, namun pimpinan menegur tim Anda lebih dulu. Respons profesional Anda adalah...',
      options: [
        'Diam saja di rapat lalu menjelaskan secara pribadi ke pimpinan setelah rapat bubar',
        'Meminta maaf atas nama tim meski sebenarnya bukan kesalahan tim saya, tanpa memperbaiki sumber datanya',
        'Langsung menyalahkan divisi lain dengan nada tinggi di hadapan pimpinan',
        'Menjelaskan kronologi data secara objektif tanpa menyudutkan, lalu segera berkoordinasi dengan divisi terkait untuk memperbaikinya bersama',
        'Meninggalkan rapat karena merasa diperlakukan tidak adil oleh pimpinan'
      ],
      scores: [4, 3, 2, 5, 1],
      fastTip: 'Klarifikasi objektif berbasis fakta + jangan menyudutkan + fokus perbaikan bersama = Poin 5!',
      explanation: 'Poin 5 (D): Menjaga profesionalisme dan hubungan baik lintas divisi dengan komunikasi faktual yang berorientasi solusi.'
    },
    {
      id: 'TKP-85', category: 'TKP', subtopic: 'Profesionalisme',
      question: 'Setelah berhasil menyelesaikan target kerja tahunan lebih cepat 2 minggu dari jadwal, apa yang sebaiknya Anda lakukan pada waktu tersisa?',
      options: [
        'Mengisi waktu dengan merapikan arsip meja kerja sendiri sambil menunggu tugas baru',
        'Melapor ke atasan bahwa pekerjaan selesai lalu bersantai menunggu arahan berikutnya',
        'Menunda pelaporan selesai agar tidak langsung diberi pekerjaan tambahan',
        'Menggunakan jam kerja tersisa untuk urusan pribadi di luar kantor',
        'Melakukan evaluasi mutu hasil kerja, merapikan dokumentasi arsip, membantu rekan yang masih mengejar tenggat, serta merancang perbaikan untuk tahun berikutnya'
      ],
      scores: [4, 3, 2, 1, 5],
      fastTip: 'Selesai lebih cepat → Cek mutu + rapikan dokumentasi + bantu tim + siapkan inovasi = Poin 5!',
      explanation: 'Poin 5 (E): Mencerminkan etos kerja unggul, kolaborasi tim, dan semangat perbaikan berkelanjutan.'
    }
  ];

  window.CPNS.TIU_QUESTIONS.push(...EXTRA_TIU_2);
  window.CPNS.TWK_QUESTIONS.push(...EXTRA_TWK_2);
  window.CPNS.TKP_QUESTIONS.push(...EXTRA_TKP_2);
})();
