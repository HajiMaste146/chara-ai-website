# PHASE 10 — Copy Ramah Pengguna dan Fitur Lengkap

## Ringkasan

Landing page Chara AI diperbarui dengan bahasa yang mudah dipahami pengunjung baru dan informasi fitur yang lebih lengkap. Halaman Tentang, Privasi, dan Ketentuan juga diselaraskan, termasuk bonus awal 20 Koin.

## Perubahan

- Hero kini mengutamakan unduhan Google Play, tetap menyediakan APK melalui konfigurasi tautan yang sudah ada, dan menampilkan mockup aplikasi.
- Enam kartu menjelaskan pembuatan karakter dan asisten AI, katalog komunitas, ingatan otomatis dan kunci ingatan, pilihan layanan AI, penyimpanan di perangkat dan cadangan, serta tampilan dan bahasa.
- Panduan visual tiga langkah membantu pengguna baru mendapatkan dan memasukkan API Key.
- Bagian Koin dan Paket Pro menjelaskan bonus 20 Koin, tambahan 10 Koin melalui iklan pilihan, serta Paket Pro Rp15.000 / 2 Minggu dengan akses tanpa batas dan bebas iklan.
- Delapan FAQ dan seluruh halaman informasi resmi memakai copy yang lebih langsung dan ramah pengguna.
- Kamus Bahasa Indonesia dan English dilengkapi secara simetris. Kartu fitur dan panduan API mengikuti tampilan Black & Gold yang responsif.

## Validasi

- Build: `npm run build` — **lulus, exit code 0**. Tailwind menampilkan peringatan bahwa daftar `caniuse-lite` sudah usang; build tetap berhasil.
- Kamus i18n: **169 kunci** pada masing-masing bahasa; tidak ada kunci yang hanya ada di satu bahasa dan seluruh atribut terjemahan HTML terpetakan.
- Pemeriksaan istilah teknis yang diminta dan bonus lama 15 Koin pada HTML serta kamus: **tidak ditemukan**.
- Browser preview: halaman utama serta halaman Tentang, Privasi, dan Ketentuan diperiksa dalam ID/EN pada 360px, 768px, dan 1440px. Semua ukuran lulus pemeriksaan tanpa overflow horizontal; pagination carousel dan FAQ juga berfungsi.
- Tautan Google Play resmi masih kosong di konfigurasi yang sudah ada, sehingga tombol menampilkan pemberitahuan ketersediaan sampai tautan resmi diisi. Tidak ada pemeriksaan visual lain yang wajib dilakukan untuk validasi ini.
