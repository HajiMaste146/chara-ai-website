# PHASE 09 - Penyeragaman Proporsi Kartu, Pembalikan Layer Mockup Hero, & Perampingan FAQ hingga Footer

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_08.md
- Approval: pending

## Tujuan

Menyempurnakan konsistensi visual dari bagian paling atas hingga footer pada browser Android (`360px`–`767px`) dengan membalik urutan depan-belakang kedua mockup ponsel di Hero, menghapus pill badge di atas headline, menyeragamkan tinggi & dimensi seluruh kartu carousel (Arsitektur/Fitur & Koin/Membership) beserta indikator gesernya, merampingkan daftar FAQ accordion, serta menata ulang bagian bawah halaman (CTA penutup & footer) agar ringkas dan proporsional.

## Bukti dan kondisi awal

- Evaluasi tangkapan layar mobile (`360px`) setelah PHASE 08:
  1. Pada mockup Hero, `Ruang Obrolan` masih berada di lapisan depan dan `Layar Beranda` di lapisan belakang.
  2. Pill badge `"Roleplay AI & asisten pintar untuk Android"` masih tampil di atas judul Hero dan mendorong tombol CTA utama keluar dari batas bawah layar pertama.
  3. Kartu pada carousel **Arsitektur/Fitur** dan **Koin/Membership** memiliki tinggi yang tidak sama (misalnya kartu *Koin Gratis* jauh lebih pendek dibanding kartu *Pro Membership*).
  4. Item akordeon pada section **Pertanyaan yang sering diajukan (FAQ)** terlalu besar padding dan tipografinya sehingga memenuhi layar.

## Scope

### Termasuk

- [x] **Pembalikan Layer Mockup & Pembersihan Hero (`index.html`, `src/styles/input.css`)**:
  - Memastikan gambar **Layar Beranda** (`screen-beranda.jpg`) berada di lapisan **DEPAN (`z-20`)** dan gambar **Ruang Obrolan** (`screen-obrolan.jpg`) berada di lapisan **BELAKANG (`z-10`)** baik di mobile maupun desktop.
  - Menghapus elemen pill badge `"Roleplay AI & asisten pintar untuk Android"` dari Hero section (dan membersihkan kunci i18n yang tidak lagi dipakai jika ada, tetap menjaga sinkronisasi kunci `ID` & `EN`).
  - Menyesuaikan jarak vertikal atas Hero agar tombol utama **Download for Android (APK)** tampil utuh pada layar pertama di perangkat `360px`.
- [x] **Penyeragaman Tinggi Kartu Carousel & Indikator Geser (`index.html`, `src/styles/input.css`, `src/scripts/main.js`)**:
  - Menerapkan `items-stretch` pada container horizontal carousel **Arsitektur/Fitur** maupun **Koin/Membership**, serta mengatur setiap kartu memakai `flex flex-col justify-between` dengan lebar seragam (`w-[76%] max-w-[265px]`) dan tinggi minimum yang konsisten sehingga semua kartu dalam satu section memiliki tinggi dan lebar yang identik.
  - Menyesuaikan ukuran tipografi harga pada kartu *Pro Membership* di mobile (`text-2xl sm:text-3xl`) agar tidak membuat kartu membengkak.
  - Menambahkan indikator titik (*pagination dots*) sinkron di bawah masing-masing carousel mobile agar pengguna mudah melihat posisi geser kartu.
  - Merampingkan kotak catatan informasi di bawah section Koin (`p-3 rounded-xl text-[11.5px]`).
- [x] **Perampingan Section FAQ Accordion (`index.html`, `src/styles/input.css`)**:
  - Memperkecil padding, border-radius, jarak antar-item, dan ukuran font pada daftar FAQ di mobile (`px-3.5 py-3 rounded-xl`, jarak `space-y-2`, pertanyaan `text-[13.5px] font-medium`, jawaban `text-[12.5px] leading-relaxed`).
- [x] **Penataan Konsisten Bagian Bawah Halaman (CTA Penutup & Footer)**:
  - Menyesuaikan skala kotak CTA penutup sebelum footer (`p-5 sm:p-8 rounded-2xl`, judul `text-lg sm:text-2xl`) dan menyusun tautan navigasi/legal di footer menjadi grid 2 kolom yang rapi pada mobile (`grid-cols-2 sm:grid-cols-3`) dengan jarak vertikal ringkas.
- [x] **Audit & Build Produksi**:
  - Verifikasi visual di `360px`, `768px`, dan `1440px` (`ID` & `EN`) bebas horizontal overflow, dan `npm run build` selesai dengan exit code `0`.

### Tidak termasuk

- Perubahan tautan konfigurasi di `src/scripts/links.js`.
- Perubahan konten halaman legal (`about.html`, `privacy.html`, `terms.html`) maupun `public/app-ads.txt`.

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Tukar posisi depan-belakang mockup ponsel (**Layar Beranda** `z-20` di depan, **Ruang Obrolan** `z-10` di belakang), hapus pill badge `"Roleplay AI & asisten pintar untuk Android"`, dan rapatkan spacing Hero agar CTA utama masuk layar pertama. | `index.html`, `src/styles/input.css`, `src/scripts/i18n.js` | Done |
| T2 | Seragamkan tinggi & dimensi seluruh kartu pada carousel **Arsitektur/Fitur** dan **Koin/Membership** (`items-stretch`, `flex-col justify-between`, tinggi/lebar identik), perkecil skala harga Pro di mobile, dan tambahkan indikator titik geser (*scroll dots*). | `index.html`, `src/styles/input.css`, `src/scripts/main.js` | Done |
| T3 | Rampingkan ukuran item **FAQ accordion**, kotak catatan Koin, **CTA penutup**, serta susun tautan **Footer** menjadi grid 2 kolom ringkas di mobile. | `index.html`, `src/styles/input.css` | Done |
| T4 | Uji responsivitas di `360px`, `768px`, dan `1440px` (`ID` & `EN`), perbarui status `PHASE_09.md` dan `README.md` menjadi `Done`, lalu jalankan `npm run build` (`exit code 0`). | `docs/plans/v1/`, `dist/` | Done |

## Acceptance criteria

- [x] Pada mockup Hero, **Layar Beranda** berada di depan dan **Ruang Obrolan** berada di belakang dengan komposisi rapi.
- [x] Kotak badge `"Roleplay AI & asisten pintar untuk Android"` sudah dihapus dan tombol **Download for Android (APK)** terlihat pada layar pertama di `360px`.
- [x] Seluruh kartu dalam carousel **Arsitektur/Fitur** memiliki lebar & tinggi yang sama persis, dan seluruh kartu dalam carousel **Koin/Membership** juga memiliki lebar & tinggi yang sama persis, dilengkapi indikator titik geser di mobile.
- [x] Daftar FAQ, kotak catatan Koin, CTA penutup, dan footer tampil ringkas, proporsional, dan konsisten sampai bagian paling bawah halaman.
- [x] Tidak ada horizontal overflow pada `360px`, `768px`, dan `1440px` (`ID` & `EN`), serta `npm run build` selesai dengan exit code `0`.