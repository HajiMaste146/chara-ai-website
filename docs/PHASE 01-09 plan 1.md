# Chara AI — Ringkasan Rencana Website Phase 01–09 (Plan 1)

## Metadata & arsitektur website

- **Produk:** Website resmi Chara AI
- **Stack:** Vite multi-page dengan `index.html`, `about.html`, `privacy.html`, dan `terms.html`; Tailwind CSS.
- **Lokalisasi:** `ID`/`EN` persisten di `localStorage` (`chara_ai_lang`).
- **Tautan unduhan terpusat:** `src/scripts/links.js` melalui `APP_LINKS.apkDriveUrl` dan `APP_LINKS.playStoreUrl`.
- **AdMob:** `public/app-ads.txt` memuat publisher `pub-2838098757607858`.
- **Aset:** screenshot/logo asli dari `Design/images/`, disalin untuk publikasi ke `public/assets/`.
- **Responsivitas:** audit mobile `360px` hingga desktop `1440px`.
- **Deploy:** GitHub `HajiMaste146/chara-ai-website` dan Vercel, sesuai informasi proyek yang diberikan.
- **Visual:** Minimalist Premium Black & Gold; copy menekankan local-first dan BYOK.

## Indeks status

Status mengikuti indeks arsip [`plans/v1/README.md`](plans/v1/README.md). Setiap phase mencatat build `npm run build` berhasil; hasil audit tambahan dijelaskan per phase di bawah.

| Phase | Status | Fokus |
|---|---|---|
| [PHASE 01](plans/v1/PHASE_01.md) | Done | Bootstrap proyek, inventaris Stitch, Vite multi-page |
| [PHASE 02](plans/v1/PHASE_02.md) | Done | Landing page penuh dan i18n |
| [PHASE 03](plans/v1/PHASE_03.md) | Done | Halaman legal, `app-ads.txt` |
| [PHASE 04](plans/v1/PHASE_04.md) | Done | SEO, OpenGraph, responsivitas dan deployment checklist |
| [PHASE 05](plans/v1/PHASE_05.md) | Done | Logo dan screenshot asli |
| [PHASE 06](plans/v1/PHASE_06.md) | Done | CTA APK/Play Store dan konfigurasi link |
| [PHASE 07](plans/v1/PHASE_07.md) | Done | Penyempurnaan Hero mobile |
| [PHASE 08](plans/v1/PHASE_08.md) | Done | Carousel swipe dan skala mobile |
| [PHASE 09](plans/v1/PHASE_09.md) | Done | Proporsi kartu, FAQ, footer dan Hero |
| [PHASE 10](PHASE_10.md) | Done | Copy ramah pengguna, enam kelompok fitur, panduan API Key, dan penawaran Koin/Pro |

## Ringkasan per phase

### PHASE 01 — Bootstrap & arsitektur

- **Tujuan:** menyiapkan proyek produksi ringan dan menginventarisasi arsip desain Stitch.
- **Perubahan kunci:** struktur Vite multi-page (`index.html`, `about.html`, `privacy.html`, `terms.html`), tema Black & Gold, fondasi switcher ID/EN, `.gitignore` dan `docs/DESIGN_INVENTORY.md`.
- **Audit/build:** `npm run build` berhasil (exit code 0); inventaris aset/desain dicatat. Tidak ada audit viewport rinci yang dinyatakan.

### PHASE 02 — Landing page & i18n

- **Tujuan:** mengisi seluruh landing page dengan konten produk yang akurat dan interaksi responsif.
- **Perubahan kunci:** header/mobile navigation, Hero, fitur, Coins & Pro, FAQ, footer, kamus `src/scripts/i18n.js` dan persistensi `localStorage` lintas halaman.
- **Audit/build:** i18n seluruh teks/atribut halaman utama dan navigasi diuji menurut acceptance criteria; `npm run build` berhasil (exit code 0).

### PHASE 03 — Legal & AdMob

- **Tujuan:** membuat halaman resmi Tentang, Privasi, Ketentuan dan memenuhi kebutuhan publikasi AdMob.
- **Perubahan kunci:** `about.html`, `privacy.html`, `terms.html`, sinkronisasi bahasa, TOC/navigasi; `public/app-ads.txt` dengan baris `google.com, pub-2838098757607858, DIRECT, f08c47fec0942fa0`; script `preview`.
- **Audit/build:** isi ID/EN dan publikasi `dist/app-ads.txt` tanpa BOM dinyatakan lolos; `npm run build` berhasil (exit code 0).

### PHASE 04 — SEO, aksesibilitas & deploy

- **Tujuan:** melengkapi metadata browser/SEO dan memvalidasi empat halaman di layar 360–1440px.
- **Perubahan kunci:** favicon, web manifest, OG card, OpenGraph/Twitter metadata, JSON-LD `SoftwareApplication`, `robots.txt`, dan [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md).
- **Audit/build:** responsivitas 360–1440px, fokus keyboard, ARIA, i18n dan aset lokal diaudit; `npm run build` berhasil (exit code 0).

### PHASE 05 — Aset aplikasi asli

- **Tujuan:** mengganti ilustrasi placeholder dengan logo dan screenshot produk.
- **Perubahan kunci:** `Design/images/Logo_Aplikasi.png`, `Layar_Beranda.jpg`, `Ruang Obrolan.jpg`, `Layar_Reward.jpg` dipakai sebagai aset publik (`public/assets/`); halaman HTML, favicon/manifest, OG card dan `docs/DESIGN_INVENTORY.md` diselaraskan.
- **Audit/build:** rasio gambar dan responsivitas 360–1440px dinyatakan lolos; `npm run build` berhasil (exit code 0).

### PHASE 06 — CTA dan link terpusat

- **Tujuan:** menyederhanakan Hero dan menyiapkan tautan unduhan tanpa URL palsu.
- **Perubahan kunci:** galeri tiga tab dihapus; CTA APK dan Google Play disediakan; `src/scripts/links.js` mengatur `APP_LINKS.apkDriveUrl`/`playStoreUrl` dan fallback pesan ketersediaan.
- **Audit/build:** sinkronisasi key i18n, responsivitas 360–1440px dan console dinyatakan lolos; `npm run build` berhasil (exit code 0).

### PHASE 07 — Hero mobile

- **Tujuan:** memperbaiki proporsi CTA, tipografi dan mockup pada viewport mobile.
- **Perubahan kunci:** kelas layout di `index.html`/`src/styles/input.css`, CTA seragam, Hero terpusat di mobile, mockup lebih terbaca dan ruang kosong dikurangi.
- **Audit/build:** pengujian 360px, 768px, 1440px untuk ID/EN tanpa overflow; `npm run build` berhasil (exit code 0).

### PHASE 08 — Carousel & skala mobile

- **Tujuan:** membuat Hero lebih ringkas dan kartu fitur/monetisasi dapat digeser horizontal.
- **Perubahan kunci:** mockup Beranda di depan, mockup di atas Hero mobile, tipografi/padding lebih ringkas, carousel scroll-snap di bawah 768px dan grid pada layar lebih lebar.
- **Audit/build:** 360px, 768px, 1440px ID/EN dan `documentElement.scrollWidth <= window.innerWidth` dinyatakan lulus; `npm run build` berhasil (exit code 0).

### PHASE 09 — Konsistensi kartu hingga footer

- **Tujuan:** merapikan layering mockup, tinggi kartu, FAQ, CTA penutup dan footer mobile.
- **Perubahan kunci:** `index.html`, `src/styles/input.css`, `src/scripts/main.js`, `src/scripts/i18n.js`; pagination dots, kartu carousel setinggi/selebar seragam, FAQ ringkas, footer grid mobile.
- **Audit/build:** responsivitas 360px, 768px, 1440px ID/EN tanpa overflow; `npm run build` berhasil (exit code 0). Metadata phase menyebut status `Done`, sementara approval masih `pending`.

### PHASE 10 — Copy ramah pengguna dan fitur lengkap

- **Tujuan:** menjelaskan manfaat Chara AI dengan bahasa yang mudah dipahami pengunjung baru dan melengkapi konten landing page.
- **Perubahan kunci:** enam kelompok fitur, panduan tiga langkah API Key, penawaran 20 Koin gratis, iklan opsional, Paket Pro Rp15.000/2 Minggu, delapan FAQ, serta penyelarasan halaman Tentang, Privasi, dan Ketentuan.
- **Audit/build:** hasil build, sinkronisasi kamus ID/EN, dan pemeriksaan tampilan dicatat dalam [laporan PHASE 10](PHASE_10.md).

