# PHASE 08 - Skala Proporsional Mobile, Urutan Mockup Hero, & Horizontal Swipe Cards

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_07.md
- Approval: completed

## Tujuan

Menjadikan pengalaman membuka website Chara AI di browser Android (`360px`â€“`767px`) terasa ringkas, proporsional, dan nyaman digulir dengan menempatkan mockup ponsel ringkas di bagian paling atas Hero (**Layar Beranda** di depan, **Ruang Obrolan** di belakang), memperkecil skala tipografi/padding mobile secara menyeluruh, serta mengubah daftar kartu **Arsitektur/Fitur** dan kartu **Koin/Monetisasi** menjadi slider gulir ke samping (*horizontal scroll snap*) di mobile.

## Bukti dan kondisi awal

- Dari pengujian di browser Android (`360px`):
  1. Ukuran teks H1, H2, judul kartu, dan padding elemen masih terlalu besar sehingga satu elemen memenuhi layar HP.
  2. Mockup ponsel berada di bawah tombol CTA Hero, bukan di bagian atas sebelum judul `"Hidupkan karakter..."`.
  3. Ukuran mockup ponsel terlalu besar dan `Ruang Obrolan` menutupi `Layar Beranda` di belakangnya.
  4. Kartu bagian **Arsitektur & Fitur** serta bagian **Koin / Monetisasi** tersusun memanjang ke bawah (`stack`) dengan ukuran kotak terlalu besar.

## Scope

### Termasuk

- [x] **Urutan & Layering Mockup Ponsel di Hero (`index.html`, `src/styles/input.css`)**:
  - Pada viewport mobile (`< 1024px`), menampilkan mockup ponsel **di atas** badge & judul `"Hidupkan karakter. Kendalikan ceritamu. Jaga privasimu."` (`order-first lg:order-last`), sementara di desktop (`>= 1024px`) tetap berdampingan di kolom kanan.
  - Memperkecil ukuran mockup di mobile menjadi ringkas (`w-[138px]`â€“`w-[155px]` per ponsel, total tinggi container `~270px`â€“`300px`) agar langsung terlihat di layar pertama bersama judul utama.
  - Menukar urutan lapisan (*z-index*): **`Layar Beranda` (`screen-beranda.jpg`) berada di DEPAN (`z-20`)** dan **`Ruang Obrolan` (`screen-obrolan.jpg`) berada di BELAKANG (`z-10`)** dengan sudut/offset yang memperlihatkan kedua layar secara jelas.
- [x] **Skala Tipografi, Tombol, & Padding Ringkas untuk Mobile (`< 768px`)**:
  - Memperkecil skala tipografi mobile di seluruh halaman agar proporsional di layar HP:
    * Hero H1: `text-[1.45rem] leading-[1.2] sm:text-3xl lg:text-[3.25rem] lg:leading-[1.1]`
    * Hero subtitle: `text-[13px] leading-relaxed sm:text-base`
    * Section eyebrow: `text-[10px] tracking-[0.16em]`
    * Section H2: `text-[1.3rem] leading-[1.25] sm:text-2xl lg:text-4xl`
    * Judul kartu: `text-[15px] leading-snug sm:text-lg`
    * Isi teks kartu: `text-[12.5px] leading-relaxed sm:text-sm`
  - Memperkecil tinggi & padding tombol CTA di mobile (`py-2.5 px-4 text-[13px] min-h-[42px] rounded-xl`) serta padding section (`py-10 sm:py-16 lg:py-24`).
- [x] **Horizontal Scroll-Snap untuk Kartu Arsitektur/Fitur & Kartu Koin (`index.html`, `src/styles/input.css`)**:
  - Mengubah grid kartu **Arsitektur & Fitur** (*"Cerita dan kendali tetap di tanganmu"*) dan grid kartu **Koin / Monetisasi** (*15 Koin Awal, +10 Koin Rewarded Video, Paket Pro, dll.*) pada mobile (`< 768px`) menjadi baris gulir horizontal (`flex overflow-x-auto snap-x snap-mandatory gap-3 pb-3 -mx-4 px-4`) dengan lebar kartu ringkas (`w-[74%] max-w-[270px] shrink-0 snap-start`) dan padding kompak (`p-4`), sehingga pengguna dapat menggeser ke samping tanpa menggulir panjang ke bawah.
  - Mempertahankan tampilan grid multi-kolom pada tablet/desktop (`md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:mx-0 md:px-0`).
- [x] **Audit & Build Produksi**:
  - Verifikasi visual di `360px`, `768px`, dan `1440px` (`ID` & `EN`) bebas horizontal overflow halaman (`documentElement.scrollWidth <= window.innerWidth`), dan `npm run build` selesai dengan exit code `0`.

### Tidak termasuk

- Perubahan tautan konfigurasi di `src/scripts/links.js`.
- Perubahan konten halaman legal (`about.html`, `privacy.html`, `terms.html`) maupun `public/app-ads.txt`.

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Ubah urutan kolom Hero agar mockup ponsel tampil paling atas di mobile (`order-first lg:order-last`), perkecil dimensi mockup ponsel mobile, dan posisikan **Layar Beranda** (`z-20`) di depan serta **Ruang Obrolan** (`z-10`) di belakang. | `index.html`, `src/styles/input.css` | Done |
| T2 | Perkecil skala tipografi, tombol CTA, badge, dan jarak vertikal section pada layar mobile (`< 768px`) di seluruh halaman utama. | `index.html`, `src/styles/input.css` | Done |
| T3 | Ubah container kartu **Arsitektur/Fitur** dan kartu **Koin/Monetisasi** menjadi horizontal scroll-snap (`overflow-x-auto snap-x`) yang ringkas di mobile (`< 768px`), tetap grid di `>= 768px`. | `index.html`, `src/styles/input.css` | Done |
| T4 | Uji responsivitas di `360px`, `768px`, dan `1440px` (`ID` & `EN`), perbarui status `PHASE_08.md` dan `README.md` menjadi `Done`, lalu jalankan `npm run build` (`exit code 0`). | `docs/plans/v1/`, `dist/` | Done |

## Acceptance criteria

- [x] Pada mobile (`360px`), mockup ponsel tampil tepat di atas badge & judul `"Hidupkan karakter..."` dengan ukuran ringkas sehingga layar pertama menampilkan preview aplikasi beserta judul utama.
- [x] Pada mockup ponsel, gambar **Layar Beranda** berada di lapisan depan dan **Ruang Obrolan** berada di lapisan belakang dengan kedua tampilan terlihat jelas.
- [x] Ukuran teks, tombol CTA, dan jarak antar-elemen di mobile jauh lebih ringkas dan proporsional untuk layar HP Android.
- [x] Kartu bagian **Arsitektur/Fitur** dan kartu bagian **Koin/Monetisasi** berukuran kompak dan dapat digeser ke samping (*horizontal swipe*) di mobile tanpa menyebabkan horizontal overflow pada body halaman.
- [x] `npm run build` selesai dengan exit code `0`.