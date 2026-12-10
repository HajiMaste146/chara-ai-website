# Indeks Dokumentasi Website Chara AI

## Rencana

- [Ringkasan gabungan PHASE 01–09 — plan 1](<PHASE 01-09 plan 1.md>)
- [Laporan PHASE 10](PHASE_10.md) — pembaruan copy, fitur, panduan API Key, dan isi Paket Pro.
- [Laporan PHASE 11](PHASE_11.md) — sinkronisasi klaim website dengan implementasi aplikasi dan tautan APK langsung.
- [Laporan PHASE 12](PHASE_12.md) — migrasi unduhan APK ke GitHub Releases.

## Deployment

- [Deployment checklist](DEPLOYMENT_CHECKLIST.md) — build `dist/`, publikasi HTTPS, pemeriksaan aset, Google Play Console, dan verifikasi `app-ads.txt`.

Sebelum rilis, bangun website dengan `npm run build` lalu publikasikan isi `dist/` sesuai checklist. Jangan mengganti URL resmi dengan tautan tebakan.

## Memperbarui tautan APK dan Google Play

Edit [`src/scripts/links.js`](../src/scripts/links.js), bukan HTML:

- Isi `APP_LINKS.apkReleaseUrl` dengan URL asset APK GitHub Releases yang sudah diterbitkan.
- Isi `APP_LINKS.playStoreUrl` dengan URL listing Google Play resmi.
- Pastikan asset rilis sudah tersedia sebelum mempublikasikan website. Biarkan tautan Play Store kosong sampai listing resminya tersedia.
- Setelah perubahan, jalankan `npm run build` dan periksa kedua CTA serta output `dist/`.

