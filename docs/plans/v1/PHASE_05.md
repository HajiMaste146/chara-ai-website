# PHASE 05 - Integrasi Logo Asli Aplikasi & Tangkapan Layar Nyata (`Design/images/`)

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_04.md
- Approval: completed

## Tujuan

Mengganti ikon/logo placeholder dan seluruh ilustrasi mockup buatan pada website **Chara AI** dengan aset asli yang tersimpan di `Design/images/` (`Logo_Aplikasi.png`, `Layar_Beranda.jpg`, `Ruang Obrolan.jpg`, dan `Layar_Reward.jpg`), sekaligus menyelaraskan favicon, manifest, serta kartu pratinjau OpenGraph dengan ikon aplikasi resmi.

## Bukti dan kondisi awal

- Aset asli aplikasi tersedia di `F:\Developer\Proyek\Website_Chara AI\Design\images`:
  - `Logo_Aplikasi.png` — ikon aplikasi resmi Chara AI.
  - `Layar_Beranda.jpg` — screenshot asli halaman Beranda & daftar karakter privat.
  - `Ruang Obrolan.jpg` — screenshot asli ruang obrolan roleplay & isolasi persona.
  - `Layar_Reward.jpg` — screenshot asli halaman Reward & Koin (Black & Gold).
- Pada hasil PHASE 04, header/footer masih memakai ikon bintang generik dan hero/showcase masih menampilkan ilustrasi buatan.

## Scope

### Termasuk

- [x] **Penggantian Logo Resmi di Seluruh Halaman (`Logo_Aplikasi.png`)**:
  - Menyalin `Design/images/Logo_Aplikasi.png` ke `public/assets/logo-chara-ai.png` (serta mempertahankan `Design/images/` asli tetap utuh).
  - Menampilkan `logo-chara-ai.png` pada brand mark **Navbar** dan **Footer** di keempat halaman (`index.html`, `about.html`, `privacy.html`, `terms.html`) dengan sudut membulat rapi dan border emas halus.
  - Menjadikan `logo-chara-ai.png` sebagai ikon browser/perangkat (`<link rel="icon">`, `<link rel="apple-touch-icon">`, dan `icons` di `public/site.webmanifest`) serta menyematkannya pada kartu OpenGraph `public/assets/og-card.png`.
- [x] **Penggantian Gambar Ilustrasi dengan Tangkapan Layar Aplikasi Asli**:
  - Menyalin tiga tangkapan layar asli dari `Design/images/` ke `public/assets/` dengan penamaan web-friendly tanpa spasi:
    * `Design/images/Layar_Beranda.jpg` -> `public/assets/screen-beranda.jpg`
    * `Design/images/Ruang Obrolan.jpg` -> `public/assets/screen-obrolan.jpg`
    * `Design/images/Layar_Reward.jpg` -> `public/assets/screen-reward.jpg`
  - Menghapus ilustrasi/mockup buatan pada `index.html` dan menggantinya dengan bingkai perangkat ponsel (*Black & Gold phone frame*) yang menampilkan screenshot asli aplikasi secara tajam dan proporsional:
    * **Hero Showcase**: Komposisi dual-phone atau showcase interaktif yang menonjolkan **Ruang Obrolan** (`screen-obrolan.jpg`) dan **Layar Beranda** (`screen-beranda.jpg`) dengan pendar cahaya emas lembut.
    * **Galeri Tampilan Aplikasi / Section Koin & Pro**: Menampilkan **Layar Reward** (`screen-reward.jpg`) dan pratinjau layar aplikasi lainnya lengkap dengan keterangan dwibahasa (`ID` & `EN`) dan atribut `alt` yang deskriptif.
- [x] **Pembaruan Dokumentasi & Verifikasi Build**:
  - Memperbarui `docs/DESIGN_INVENTORY.md` untuk mencatat penggunaan 4 aset asli dari `Design/images/`.
  - Memastikan responsivitas (`360px`–`1440px`), rasio aspek screenshot tidak terdistorsi (`aspect-ratio` / `object-cover` / `object-top` yang presisi), serta `npm run build` selesai dengan exit code `0`.

### Tidak termasuk

- Penghapusan atau modifikasi file sumber di `Design/images/` maupun `Design/stitch_chara_ai_landing_page/`.
- Pengubahan konten pasal legal pada `privacy.html`, `terms.html`, dan `about.html` selain pembaruan logo brand dan metadata ikon.

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Salin `Logo_Aplikasi.png`, `Layar_Beranda.jpg`, `Ruang Obrolan.jpg`, dan `Layar_Reward.jpg` dari `Design/images/` ke `public/assets/` (`logo-chara-ai.png`, `screen-beranda.jpg`, `screen-obrolan.jpg`, `screen-reward.jpg`), dan bersihkan file ilustrasi dummy yang tidak lagi dipakai. | `Design/images/`, `public/assets/` | Done |
| T2 | Ganti logo di Navbar, Footer, Favicon, Apple Touch Icon, `site.webmanifest`, dan `og-card.png` pada seluruh halaman (`index.html`, `about.html`, `privacy.html`, `terms.html`) menggunakan `logo-chara-ai.png`. | `index.html`, `about.html`, `privacy.html`, `terms.html`, `public/site.webmanifest`, `public/assets/og-card.png` | Done |
| T3 | Ganti seluruh ilustrasi mockup buatan di `index.html` dengan bingkai ponsel Black & Gold yang menampilkan screenshot asli (`screen-beranda.jpg`, `screen-obrolan.jpg`, `screen-reward.jpg`), lengkap dengan terjemahan `ID` & `EN` di `src/scripts/i18n.js` serta styling responsif di `src/styles/input.css`. | `index.html`, `src/styles/input.css`, `src/scripts/i18n.js`, `src/scripts/main.js` | Done |
| T4 | Perbarui `docs/DESIGN_INVENTORY.md`, `docs/plans/v1/PHASE_05.md`, dan `docs/plans/v1/README.md`, lalu jalankan `npm run build` (`exit code 0`) dan verifikasi seluruh aset di `dist/assets/`. | `docs/`, `dist/` | Done |

## Acceptance criteria

- [x] File asli di `Design/images/` tetap utuh dan tidak diubah.
- [x] Logo asli `Logo_Aplikasi.png` (`./assets/logo-chara-ai.png`) tampil di Navbar, Footer, Favicon/Manifest, dan OpenGraph card di keempat halaman HTML.
- [x] Seluruh ilustrasi buatan di halaman utama telah diganti dengan tangkapan layar asli aplikasi (`screen-beranda.jpg`, `screen-obrolan.jpg`, `screen-reward.jpg`) dalam bingkai ponsel rapi tanpa gambar terpotong aneh atau horizontal overflow di layar `360px`–`1440px`.
- [x] Kamus `i18n.js` (`ID` & `EN`) mencakup seluruh keterangan screenshot dan `alt` gambar secara lengkap dan sinkron.
- [x] `npm run build` selesai dengan exit code `0` dan semua aset gambar terbit bersih di `dist/assets/`.