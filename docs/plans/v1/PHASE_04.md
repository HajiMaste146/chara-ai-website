# PHASE 04 - Optimasi SEO, Favicon & OpenGraph, Audit Responsivitas (`360px`–`1440px`), & Kesiapan Deploy Produksi

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_03.md
- Approval: completed

## Tujuan

Menyempurnakan identitas visual browser/media sosial (favicon, web manifest, kartu pratinjau OpenGraph Black & Gold), melengkapi metadata SEO & struktur data `SoftwareApplication`, mengaudit responsivitas seluruh empat halaman pada rentang layar `360px` hingga `1440px`, serta memverifikasi artefak `dist/` siap dipublikasikan untuk kebutuhan Google Play Console dan Google AdMob.

## Scope

### Termasuk

- [x] **Identitas Ikon Browser & Web Manifest (`public/`)**:
  - Membuat set favicon bertema **Black & Gold** (`public/favicon.svg`, `public/apple-touch-icon.png` atau ikon PNG standar, dan `public/site.webmanifest`) serta menautkannya secara konsisten di `index.html`, `about.html`, `privacy.html`, dan `terms.html`.
- [x] **Metadata SEO, OpenGraph, & JSON-LD**:
  - Melengkapi `<meta name="description">`, `<meta name="theme-color" content="#0B0B0D">`, tag OpenGraph (`og:title`, `og:description`, `og:type`, `og:site_name`, `og:image`), dan Twitter Card pada keempat halaman HTML.
  - Membuat aset kartu pratinjau OpenGraph (`public/assets/og-card.png` atau `.jpg`, rasio `1200×630`) bergaya Minimalist Premium Black & Gold untuk pratinjau tautan.
  - Menambahkan skema terstruktur `application/ld+json` (`SoftwareApplication`) pada `index.html` yang mencerminkan **Chara AI** (*Android*, model *local-first* & *BYOK*, bonus awal *15 Koin*, dan *Pro Membership Rp15.000 / 14 hari*).
  - Menambahkan `public/robots.txt` yang mengizinkan pengindeksan halaman utama, halaman legal, dan `app-ads.txt`.
- [x] **Audit Responsivitas (`360px`–`1440px`) & Aksesibilitas**:
  - Memastikan tidak ada *horizontal overflow* pada viewport sempit `360px` (setara layar ponsel `720×1640` DPR `2x`), tablet `768px`, hingga desktop `1440px` di seluruh empat halaman (`index.html`, `about.html`, `privacy.html`, `terms.html`).
  - Memastikan fokus keyboard (`:focus-visible`), atribut ARIA (`aria-expanded`, `aria-current`), dan sinkronisasi switcher bahasa `ID | EN` (`chara_ai_lang`) berjalan mulus tanpa console error.
- [x] **Verifikasi Artefak Produksi (`dist/`) & Panduan Peluncuran (`docs/DEPLOYMENT_CHECKLIST.md`)**:
  - Memastikan seluruh aset terbundel lokal di `dist/` tanpa dependensi CDN eksternal yang berisiko gagal muat, `dist/app-ads.txt` terbit identik tanpa BOM, dan `npm run build` selesai dengan exit code `0`.
  - Menyusun `docs/DEPLOYMENT_CHECKLIST.md` berisi langkah deploy ke static hosting serta daftar pembaruan pasca-rilis (tautan Google Play Store, email dukungan resmi, verifikasi URL Kebijakan Privasi di Play Console, dan verifikasi `app-ads.txt` di AdMob).

### Tidak termasuk

- Perubahan pada folder referensi asli `Design/stitch_chara_ai_landing_page`.
- Pembuatan domain fiktif, alamat email palsu, atau URL Google Play Store palsu sebelum aplikasi resmi diterbitkan.

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Buat `public/favicon.svg`, `public/site.webmanifest`, `public/assets/og-card.png` (atau `.jpg`), dan `public/robots.txt` dengan tema Minimalist Premium Black & Gold. | `public/` | Done |
| T2 | Pasang `<link rel="icon">`, `<link rel="manifest">`, meta description, OpenGraph, Twitter Card pada `index.html`, `about.html`, `privacy.html`, dan `terms.html`, serta JSON-LD `SoftwareApplication` pada `index.html`. | `index.html`, `about.html`, `privacy.html`, `terms.html` | Done |
| T3 | Audit CSS responsif (`360px`–`1440px`), aksesibilitas fokus/ARIA, integritas tautan internal, dan kesesuaian seluruh kunci `i18n` (`ID` & `EN`). | `src/styles/input.css`, `src/scripts/i18n.js`, `src/scripts/main.js` | Done |
| T4 | Buat `docs/DEPLOYMENT_CHECKLIST.md`, jalankan `npm run build` (`exit code 0`), verifikasi seluruh file output di `dist/`, dan perbarui status Phase 04 menjadi `Done`. | `docs/DEPLOYMENT_CHECKLIST.md`, `dist/`, `docs/plans/v1/` | Done |

## Acceptance criteria

- [x] Keempat halaman (`index.html`, `about.html`, `privacy.html`, `terms.html`) memiliki favicon, meta description, OpenGraph, dan `theme-color` `#0B0B0D` yang valid tanpa domain atau kontak fiktif.
- [x] `index.html` memuat JSON-LD `SoftwareApplication` yang akurat dan `public/robots.txt` terbit di `dist/robots.txt`.
- [x] Audit responsivitas dari `360px` hingga `1440px` bersih dari pemotongan teks maupun *horizontal scroll* pada seluruh halaman.
- [x] `dist/` berisi seluruh HTML, CSS, JS, font, gambar, favicon, `robots.txt`, dan `app-ads.txt` (identik dengan `public/app-ads.txt`, tanpa BOM) tanpa broken link.
- [x] `npm run build` selesai dengan exit code `0` dan status `PHASE_04.md` + `README.md` diperbarui ke `Done`.