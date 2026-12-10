# PHASE 07 - Penyempurnaan Tata Letak Mobile (`360px`â€“`768px`) pada Hero & Section Halaman Utama

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_06.md
- Approval: completed

## Tujuan

Memperbaiki proporsi visual dan ritme vertikal halaman utama (`index.html`) ketika dibuka di browser Android (`360px`â€“`768px`) tanpa merusak tampilan desktop (`1024px`â€“`1440px`), mencakup penyeragaman bentuk tombol CTA, perataan dan skala tipografi mobile, pembesaran mockup ponsel agar screenshot terbaca tajam, serta penghapusan ruang kosong berlebih di bawah mockup.

## Bukti dan kondisi awal

- Hasil pengujian langsung di browser Android (`360px` viewport):
  1. Tombol `Download for Android (APK)` (`rounded-full`) dan `Unduh di Google Play Store` (`rounded-xl`) memiliki sudut pembulatan yang berbeda.
  2. Badge atas terpecah 2 baris dan headline rata kiri memakan 4 baris besar sehingga kedua tombol CTA terpisah saat di-scroll.
  3. Tiga pill pilar (`SQLite lokal`, `Enkripsi Keystore`, `Memori terisolasi`) rata kiri sehingga baris kedua tampak timpang.
  4. Dua mockup ponsel berdampingan di layar `360px` menjadi terlalu kecil dan wadahnya menyisakan ruang hitam kosong tinggi di bawah mockup sebelum judul section berikutnya.

## Scope

### Termasuk

- [x] **Penyeragaman Bentuk & Proporsi Tombol CTA (`index.html`, `src/styles/input.css`)**:
  - Menyamakan `border-radius` (sama-sama `rounded-2xl` atau `rounded-full`), tinggi minimum (`min-h-[50px]`), dan padding antara tombol **Download for Android (APK)** dan **Unduh di Google Play Store** di seluruh ukuran layar.
- [x] **Tipografi & Perataan Mobile yang Rapi (`< 1024px`)**:
  - Mengatur perataan teks Hero dan badge atas menjadi rata tengah di mobile (`text-center items-center lg:text-left lg:items-start`).
  - Memperkecil padding/font badge atas di mobile agar tampil ringkas dalam 1 baris pada layar `360px`.
  - Menyesuaikan skala judul utama di mobile (`text-[1.95rem] leading-[1.16] sm:text-4xl lg:text-5xl`) dan jarak antar-elemen agar lebih padat, elegan, dan langsung menampilkan kedua tombol CTA secara utuh.
  - Mengatur chip pilar (`SQLite lokal`, `Enkripsi Keystore`, `Memori terisolasi`) menjadi `justify-center lg:justify-start` dengan jarak seimbang.
- [x] **Skala Mockup Ponsel & Pemangkasan Ruang Kosong Mobile**:
  - Menyesuaikan komposisi mockup ponsel pada mobile (`< 640px`): menampilkan ponsel utama (`screen-obrolan.jpg`) dengan lebar lebih besar (`~225px`â€“`245px`) dan ponsel pendamping (`screen-beranda.jpg`) bertumpuk rapi di belakang/sampingnya sehingga teks di dalam screenshot tetap terbaca jelas di layar HP.
  - Menghapus ketinggian minimum (`min-h`) tetap yang memicu ruang hitam kosong berlebih di bawah mockup ponsel pada mobile, sehingga jarak ke section fitur berikutnya proporsional.
- [x] **Audit & Build Produksi**:
  - Memastikan tampilan pada `360px`, `768px`, dan `1440px` (dalam Bahasa Indonesia maupun Inggris) bersih tanpa horizontal overflow, dan `npm run build` selesai dengan exit code `0`.

### Tidak termasuk

- Perubahan tautan konfigurasi di `src/scripts/links.js` (`apkDriveUrl` sudah terisi).
- Perubahan konten halaman legal (`about.html`, `privacy.html`, `terms.html`) maupun `public/app-ads.txt`.

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Perbarui kelas layout Hero section pada `index.html` dan `src/styles/input.css`: perataan tengah di mobile (`< lg`), badge 1 baris, skala headline mobile yang ringkas, penyeragaman bentuk `border-radius` kedua tombol CTA, serta perataan chip pilar. | `index.html`, `src/styles/input.css` | Done |
| T2 | Perbaiki komposisi dan tinggi container mockup ponsel pada mobile (`360px`â€“`640px`) agar ukuran ponsel lebih besar/terbaca dan tidak meninggalkan ruang hitam kosong di bawah mockup. | `index.html`, `src/styles/input.css` | Done |
| T3 | Uji responsivitas di `360px`, `768px`, dan `1440px` untuk bahasa `ID` dan `EN`, perbarui status `PHASE_07.md` dan `README.md` menjadi `Done`, lalu jalankan `npm run build` (`exit code 0`). | `docs/plans/v1/`, `dist/` | Done |

## Acceptance criteria

- [x] Tombol **Download for Android (APK)** dan **Unduh di Google Play Store** memiliki bentuk sudut (`border-radius`), tinggi, dan proporsi yang seragam di mobile maupun desktop.
- [x] Pada layar mobile `360px`, badge atas tampil 1 baris, judul/deskripsi/CTA tersusun simetris, dan jarak antar-elemen rapat serta elegan.
- [x] Mockup ponsel di layar mobile tampak proporsional (screenshot terbaca jelas) dan tidak ada ruang hitam kosong berlebih di bawah mockup sebelum section berikutnya.
- [x] Tidak ada horizontal overflow pada `360px`, `768px`, dan `1440px` (ID & EN), serta `npm run build` selesai dengan exit code `0`.