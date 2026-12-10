# PHASE 12 — Migrasi Tautan APK ke GitHub Releases

## Perubahan

- `APP_LINKS.apkReleaseUrl` sekarang menunjuk langsung ke asset `Chara-AI-v1.0.2-release.apk` pada GitHub Releases tag `v1.0.2`.
- Pengikatan tombol APK di `main.js` mempertahankan navigasi langsung tanpa tab baru. Tidak ada helper konversi Google Drive yang tersisa untuk dihapus.
- Teks fallback unduhan dibuat netral dan tautan Google Play tetap kosong sampai URL resmi tersedia.
- Dokumentasi indeks diperbarui.

## Build dan publikasi APK

- `flutter build apk --release --no-pub` berhasil dengan exit code 0; durasi 181,4 detik. APK hasil build berukuran **68.944.700 byte** (65,8 MB).
- APK disalin hanya ke folder build aplikasi:
  `F:\Developer\Proyek\CharaAI\CharaAI v1.02\build\app\outputs\flutter-apk\Chara-AI-v1.0.2-release.apk`
- APK hasil build dan salinan memiliki SHA-256 yang sama: `96E8174CFCB8CB190C1193CDEDB68AD8097FD29ABCFC99262BB4EEE72DDF6F17`.
- GitHub CLI tidak terpasang, sehingga rilis **belum diunggah**. Permintaan HTTP HEAD ke URL rilis yang dikonfigurasi menghasilkan **404**. Unggah file di atas secara manual ke repositori `HajiMaste146/chara-ai-website` sebagai asset rilis tag `v1.0.2`, lalu verifikasi URL publik sebelum mengumumkan unduhan.
- Tidak ada berkas APK di dalam folder website.

## Validasi website

- `npm run build` — berhasil, exit code 0. Peringatan `caniuse-lite` usang tidak menghalangi build.
- Konfigurasi tombol menunjuk ke URL GitHub Releases `v1.0.2`; `playStoreUrl` tetap kosong.
- URL GitHub belum dapat diverifikasi sebagai unduhan publik karena asset belum diunggah.

## File website yang diubah

- `index.html` — teks fallback unduhan diperbarui.
- `src/scripts/links.js` — URL langsung GitHub Releases dan nama properti APK diperbarui.
- `src/scripts/main.js` — pengikatan memakai properti `apkReleaseUrl`; APK tetap tidak membuka tab baru.
- `src/scripts/i18n.js` — teks fallback ID/EN diperbarui.
- `docs/README.md` — indeks fase dan petunjuk tautan dirapikan.

Build juga memperbarui `src/styles/generated.css` dan output `dist/`.
