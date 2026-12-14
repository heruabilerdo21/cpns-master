# CPNS Master 2026 — Aplikasi Belajar & Tryout CAT Offline

Aplikasi web modern untuk persiapan **SKD CPNS 2026** (mengacu pada **Kepmen PANRB No. 674 Tahun 2026**) yang **100% bisa dipakai offline** dan mendukung **multi-pengguna lokal**.

## Fitur Utama
1. **Simulasi Tryout CAT SKD 2026**
   - Pilihan paket: **Full SKD 2026 (110 Soal • 100 Menit)**, **Sedang (55 Soal • 50 Menit)**, dan **Kilat (25 Soal • 25 Menit)**.
   - Penilaian & Ambang Batas resmi (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166; bobot TKP 1–5).
   - Timer real-time, navigasi nomor soal, tandai ragu-ragu, auto-save sesi, shortcut keyboard (`A`–`E`, `←`/`→`), serta pembahasan lengkap setelah selesai.
2. **Latihan Soal Per Kategori & Sub-topik**
   - Bank **110 soal lengkap** (30 TWK, 35 TIU termasuk **Penalaran Induktif** & **Penalaran Matriks SVG**, serta 45 TKP termasuk **Adaptasi terhadap Perkembangan TIK**).
   - Pembahasan langsung muncul seketika, plus filter **Soal Tersimpan (Bookmark)** dan **Soal Pernah Salah**.
3. **Pusat Materi SKD 2026 & Flashcard Interaktif**
   - 11 modul rangkuman & tips cepat, catatan pribadi tersimpan offline, dan 12 kartu hafalan (flashcard) bolak-balik.
4. **Insight, Kalender Belajar & Analisis Kelemahan**
   - Kalender aktivitas bulanan dengan ikon ekspresif, grafik tren skor Tryout (SVG), analisis kelemahan otomatis per sub-topik dengan tombol 1-klik **"Latih"**, dan riwayat Tryout lengkap.
5. **Multi-Profil Lokal & Backup JSON**
   - Beberapa orang dapat memakai aplikasi di perangkat yang sama dengan progres masing-masing, serta ekspor/impor backup `.json` untuk pindah perangkat secara offline.

## Cara Menggunakan (100% Offline)
- **Cara Termudah (Laptop / PC):** Klik dua kali file `index.html` untuk langsung membukanya di Chrome, Edge, Firefox, atau Safari—tanpa internet dan tanpa instalasi!
- **Bagikan ke Orang Lain (Offline):** Kompres (ZIP) seluruh folder `cpns-master`, lalu kirim lewat flashdisk/WhatsApp. Penerima cukup ekstrak dan buka `index.html`.
- **Akses dari HP lewat WiFi Lokal / PWA:** Jalankan `jalankan_wifi_offline.bat` di laptop (membutuhkan Python), lalu buka alamat IP laptop port `8080` di browser HP pada WiFi yang sama (bisa *Add to Home Screen* agar tetap jalan offline).
