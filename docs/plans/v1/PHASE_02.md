# PHASE 02 - Implementasi Penuh Landing Page Chara AI & Sistem Dwibahasa (ID / EN)

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_01.md
- Approval: approved

## Tujuan

Mengisi dan menyempurnakan seluruh section halaman utama (`index.html`) **Chara AI** berdasarkan inventaris desain Stitch dengan copywriting produk yang akurat, interaksi UI yang hidup (FAQ accordion, navigasi mobile, animasi halus tema Black & Gold), serta sistem translasi dwibahasa penuh (`Indonesia` & `English`) yang persisten di `localStorage`.

## Scope

### Termasuk

- [x] **Header & Navigasi Responsif**:
  - Brand logo/wordmark **Chara AI** (*Character + Roleplay + AI*), menu navigasi cepat (`Fitur`, `Koin & Pro`, `FAQ`, `Tentang`), tombol switch bahasa `ID | EN` yang persisten, serta drawer/menu mobile responsif.
- [x] **Hero Section**:
  - Headline & subheadline yang menegaskan pengalaman *AI Character Roleplay & Smart Assistant* dengan privasi *local-first* dan kontrol penuh *BYOK (Bring Your Own Key)*.
  - Tombol CTA utama (*Unduh di Google Play* / *Get it on Google Play* dengan anchor/placeholder siap tautan Play Store) dan CTA sekunder (*Pelajari Arsitektur Lokal* -> `about.html`).
  - Visual showcase dari aset Stitch dengan aksen cahaya emas lembut (`#D4AF37` / `#F5D27A`) dan badge pilar utama (*100% Local SQLite*, *Android Keystore Encryption*, *Isolated Character Memory*).
- [x] **Section Fitur Utama (4 Pilar Chara AI)**:
  - **1. Arsitektur Local-First & Backup JSON**: Seluruh riwayat chat, karakter, dan persona tersimpan lokal di SQLite perangkat (tanpa server penyimpanan developer), lengkap dengan ekspor/impor backup JSON lokal.
  - **2. Isolasi Memori `(Karakter × Persona)`**: Memori dan ringkasan percakapan terisolasi ketat per pasangan karakter dan persona sehingga konteks tidak pernah tercampur.
  - **3. BYOK (Bring Your Own Key) & Keystore**: Pengguna memakai API key Gemini pribadi yang dienkripsi perangkat keras via Android Keystore tanpa perantara server pihak ketiga.
  - **4. Roleplay Karakter & Asisten AI**: Kustomisasi karakter terfokus (*First Message*, *Memory*, *Aturan Karakter*), mode asisten AI cepat, serta dukungan antarmuka dwibahasa (`ID` / `EN`).
- [x] **Section Coins & Pro Membership (Selaras Mekanisme Aplikasi)**:
  - Penjelasan transparan ekonomi koin aplikasi:
    * **Bonus Pengguna Baru**: **15 Koin** gratis langsung tersedia saat pertama kali menggunakan aplikasi (`1 pesan AI = 1 koin`, hanya dipotong saat balasan AI berhasil diterima).
    * **Koin Gratis (+10 Koin)**: Dapatkan tambahan **+10 Koin** kapan saja dengan menonton video singkat (Google AdMob Rewarded).
    * **Pro Membership (`Rp15.000 / 2 Minggu`)**: Akses pesan AI tanpa batas (`∞ Unlimited`) selama **14 hari** penuh melalui Google Play Billing.
  - Catatan kejelasan BYOK: Koin/Pro mengatur kuota penggunaan fitur di dalam aplikasi Chara AI dan terpisah dari kuota API key pribadi pengguna.
- [x] **Section FAQ Interaktif (Accordion)**:
  - Daftar pertanyaan umum yang dapat dibuka-tutup (5–6 item) mencakup keamanan data lokal, cara kerja BYOK/API Key, sistem Koin & Pro 14 hari, isolasi memori karakter, serta backup data lokal.
- [x] **Footer Lengkap**:
  - Identitas **Chara AI**, ringkasan singkat aplikasi, navigasi ke halaman legal resmi (`privacy.html`, `terms.html`, `about.html`), tautan `app-ads.txt`, dan email kontak dukungan resmi.
- [x] **Engine Dwibahasa Penuh (`src/scripts/i18n.ts` atau `.js`)**:
  - Kamus terjemahan lengkap `id` dan `en` untuk seluruh teks, atribut `aria-label`, dan `document.title` halaman utama.
  - Menyimpan pilihan bahasa di `localStorage` (`chara_ai_lang`) sehingga sinkron saat berpindah antar halaman.

### Tidak termasuk

- Penulisan naskah panjang dokumen legal pada `privacy.html`, `terms.html`, dan `about.html` (dikerjakan di `PHASE_03.md`).
- Optimasi meta OpenGraph gambar & favicon multi-ukuran (dikerjakan di `PHASE_04.md`).
- Perubahan apa pun pada folder referensi `Design/stitch_chara_ai_landing_page`.

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Bangun kamus terjemahan lengkap `ID` & `EN` beserta modul pengelola bahasa persisten (`localStorage` + update `html[lang]`) untuk seluruh section landing page. | `src/scripts/` | Done |
| T2 | Lengkapi konten & struktur HTML/CSS `index.html` (Navbar + mobile menu, Hero, 4 Kartu Fitur, Kartu Ekonomi Koin & Pro Membership, FAQ Accordion, Footer) dengan tema Minimalist Premium Black & Gold berbasis aset Stitch. | `index.html`, `src/styles/`, `src/assets/` | Done |
| T3 | Tambahkan interaktivitas UI ringan tanpa dependensi berat: FAQ accordion, mobile navigation toggle, active section highlight, dan smooth anchor scroll. | `src/scripts/` | Done |
| T4 | Jalankan `npm run build` dan verifikasi tidak ada broken link, missing i18n key, maupun error bundling. | `dist/` | Done |

## Acceptance criteria

- [x] Seluruh section pada `index.html` (Navbar, Hero, Fitur, Koin & Pro, FAQ, Footer) terisi penuh dengan copywriting **Chara AI** yang akurat dan bebas teks placeholder/Lorem Ipsum.
- [x] Tombol switch bahasa `ID` / `EN` menerjemahkan 100% elemen teks di halaman utama secara instan dan menyimpan preferensi di `localStorage`.
- [x] Accordion FAQ, tombol navigasi mobile, dan seluruh tautan menuju `privacy.html`, `terms.html`, serta `about.html` berfungsi normal.
- [x] Detail monetisasi pada halaman sesuai aplikasi aktual: **15 Koin awal**, **1 pesan AI = 1 koin**, **+10 Koin via video iklan**, dan **Pro Membership Rp15.000 / 14 hari (2 Minggu)**.
- [x] `npm run build` selesai dengan exit code `0`.
