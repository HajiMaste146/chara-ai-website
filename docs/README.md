# Indeks Dokumentasi Website Chara AI

## Rencana

- [Ringkasan gabungan PHASE 01–09 — plan 1](<PHASE 01-09 plan 1.md>)
- [Arsip detail rencana v1](plans/v1/README.md) — indeks phase dan file sumber individual yang tetap dipertahankan.

## Deployment

- [Deployment checklist](DEPLOYMENT_CHECKLIST.md) — build `dist/`, publikasi HTTPS, pemeriksaan aset, Google Play Console, dan verifikasi `app-ads.txt`.

Sebelum rilis, bangun website dengan `npm run build` lalu publikasikan isi `dist/` sesuai checklist. Jangan mengganti URL resmi dengan tautan tebakan.

## Memperbarui tautan APK dan Google Play

Edit [`src/scripts/links.js`](../src/scripts/links.js), bukan HTML:

- Isi `APP_LINKS.apkDriveUrl` dengan URL APK Google Drive resmi.
- Isi `APP_LINKS.playStoreUrl` dengan URL listing Google Play resmi.
- Biarkan nilai tetap kosong sampai tujuan resmi tersedia; UI akan menampilkan pesan ketersediaan yang sudah dilokalisasi.
- Setelah perubahan, jalankan `npm run build` dan periksa kedua CTA serta output `dist/`.

