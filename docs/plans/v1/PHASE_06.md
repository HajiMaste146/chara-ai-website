# PHASE 06 - Penghapusan Galeri Tampilan Nyata & Pembaruan Tombol CTA Hero (APK Google Drive & Google Play Store)

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_05.md
- Approval: completed

## Tujuan

Menyederhanakan alur visual halaman utama (`index.html`) dengan menghapus section galeri tambahan *"Lihat aplikasi lebih dekat / Tampilan nyata Chara AI"*, serta memperbarui dua tombol CTA utama di Hero section menjadi **Download for Android (APK)** (yang terhubung ke konfigurasi tautan Google Drive APK) dan **Unduh di Google Play Store**, menggantikan tombol *Arsitektur & Privasi* yang sudah terwakili menu *Tentang* di navigasi atas.

## Scope

### Termasuk

- [x] **Penghapusan Section Galeri *"Lihat aplikasi lebih dekat / Tampilan nyata Chara AI"***:
  - Menghapus blok HTML section galeri interaktif 3-tab (*Beranda*, *Ruang Obrolan*, *Reward & Koin*) dari `index.html` sambil tetap mempertahankan dual-phone showcase pada Hero section.
  - Membersihkan kode JavaScript tab preview yang tidak lagi dipakai di `src/scripts/main.js`, aturan CSS khusus galeri di `src/styles/input.css`, serta kunci `i18n` terkait di `src/scripts/i18n.js` agar kamus `id` dan `en` tetap sinkron 100%.
- [x] **Pembaruan Dua Tombol CTA pada Hero Section (`index.html`)**:
  - Menghapus tombol sekunder *Arsitektur & Privasi* pada Hero section (karena tautan *Tentang* sudah tersedia di navbar atas).
  - Menyusun dua tombol CTA berdampingan (responsif bertumpuk di layar sempit `360px`):
    1. **Tombol Utama (Emas)**: `Download for Android (APK)` — mengarah ke file APK di Google Drive.
    2. **Tombol Sekunder (Dark/Gold Outline)**: `Unduh di Google Play Store` (ID) / `Download on Google Play Store` (EN).
- [x] **Konfigurasi Tautan Terpusat (`src/scripts/links.js`)**:
  - Menyediakan satu file konfigurasi terpusat `src/scripts/links.js` berisi `APP_LINKS.apkDriveUrl` dan `APP_LINKS.playStoreUrl` (bernilai kosong `""` sebelum link resmi diisi, tanpa URL palsu) sehingga pengguna cukup menempelkan link Google Drive APK dan link Google Play Store di satu tempat.
  - Saat salah satu `APP_LINKS` URL diisi, tombol terkait otomatis membuka tujuan di tab baru dengan `rel="noopener noreferrer"`. Tombol yang URL-nya masih kosong menampilkan pemberitahuan rapi di bawah tombol bahwa tautan APK Google Drive dan Google Play Store akan segera tersedia.
- [x] **Pembaruan Panduan Deploy (`docs/DEPLOYMENT_CHECKLIST.md`) & Verifikasi Build**:
  - Mencatat lokasi file `src/scripts/links.js` pada `docs/DEPLOYMENT_CHECKLIST.md` untuk pengisian tautan Google Drive APK dan Google Play Store.
  - Memastikan `npm run build` selesai dengan exit code `0` dan tampilan responsif `360px`–`1440px` bersih tanpa console error.

### Tidak termasuk

- Perubahan pada folder sumber `Design/images/` maupun `Design/stitch_chara_ai_landing_page/`.
- Pembuatan URL Google Drive atau URL Google Play Store fiktif.

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Buat file konfigurasi tautan `src/scripts/links.js` untuk `APP_LINKS.apkDriveUrl` (Google Drive APK) dan `APP_LINKS.playStoreUrl` (Google Play Store), lalu hubungkan ke `src/scripts/main.js`. | `src/scripts/links.js`, `src/scripts/main.js` | Done |
| T2 | Hapus section *"Lihat aplikasi lebih dekat / Tampilan nyata Chara AI"* dari `index.html`, perbarui dua tombol CTA di Hero menjadi `Download for Android (APK)` dan `Unduh di Google Play Store`, serta bersihkan CSS/JS/i18n yang tidak terpakai. | `index.html`, `src/styles/input.css`, `src/scripts/i18n.js`, `src/scripts/main.js` | Done |
| T3 | Perbarui `docs/DEPLOYMENT_CHECKLIST.md`, `docs/plans/v1/PHASE_06.md`, dan `docs/plans/v1/README.md` menjadi `Done`, lalu jalankan `npm run build` (`exit code 0`) dan verifikasi responsivitas. | `docs/`, `dist/` | Done |

## Acceptance criteria

- [x] Section *"Lihat aplikasi lebih dekat / Tampilan nyata Chara AI"* sudah hilang sepenuhnya dari `index.html`.
- [x] Hero section menampilkan tepat dua tombol CTA: **Download for Android (APK)** dan **Unduh di Google Play Store** (tombol *Arsitektur & Privasi* sudah dihapus).
- [x] Tersedia file konfigurasi khusus `src/scripts/links.js` dengan komentar jelas untuk memasukkan link Google Drive APK dan link Google Play Store tanpa perlu mengedit HTML.
- [x] Seluruh kunci `i18n` (`id` & `en`) sinkron 100%, tidak ada horizontal overflow pada `360px`–`1440px`, dan `npm run build` selesai dengan exit code `0`.
