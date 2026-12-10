# PHASE 03 - Halaman Legal Resmi Google Play & AdMob (`about.html`, `privacy.html`, `terms.html`) & `app-ads.txt`

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Depends on: PHASE_02.md
- Approval: approved

## Tujuan

Membangun tiga halaman dokumentasi resmi dan legal **Chara AI** (`about.html`, `privacy.html`, `terms.html`) yang mengikuti desain Stitch `chara_ai_legal_documentation/code.html` dengan tema **Minimalist Premium Black & Gold**, mendukung terjemahan penuh dwibahasa (`Indonesia` & `English`) via `chara_ai_lang`, serta memenuhi standar peninjauan **Google Play Console** (Data Safety & Kebijakan Privasi) dan **Google AdMob** (`app-ads.txt`).

## Scope

### Termasuk

- [x] **Porting Layout Dokumentasi Legal dari Stitch (`Design/stitch_chara_ai_landing_page/chara_ai_legal_documentation/code.html`)**:
  - Header konsisten dengan tautan kembali ke Beranda (`index.html`), navigasi tab/tautan antar halaman dokumentasi (`Tentang`, `Kebijakan Privasi`, `Ketentuan Layanan`), dan tombol switch bahasa `ID | EN` yang sinkron dengan `localStorage` (`chara_ai_lang`).
  - Sidebar/daftar isi (*Table of Contents*) untuk navigasi cepat antar pasal pada layar desktop maupun mobile, serta badge tanggal pembaruan dokumen (`10 Desember 2026` / `December 10, 2026`).
- [x] **Halaman 1: `about.html` — Tentang & Arsitektur Lokal (*About & Local-First Architecture*)**:
  - Identitas resmi **Chara AI** (*Character + Roleplay + AI*) sebagai aplikasi Android AI character roleplay & asisten percakapan.
  - Penjelasan arsitektur **100% Local-First**: seluruh riwayat chat, konfigurasi karakter, dan persona disimpan secara lokal di database SQLite perangkat tanpa server penyimpanan cloud milik developer, lengkap dengan fitur ekspor/impor backup JSON lokal.
  - Penjelasan **Isolasi Memori Ketat `(character_id, persona_id)`**: setiap pasangan karakter dan persona memiliki ruang memori dan ringkasan konteks terpisah.
  - Penjelasan **BYOK (*Bring Your Own Key*) & Android Keystore**: pengguna memakai API key Google Gemini pribadi yang dienkripsi tingkat perangkat keras menggunakan Android Keystore.
- [x] **Halaman 2: `privacy.html` — Kebijakan Privasi & Konteks AI (*Privacy Policy & AI Context*)**:
  - Disesuaikan untuk kebutuhan **Google Play Console Data Safety** & **Google AdMob**:
    1. **Prinsip Tanpa Pengumpulan Data Percakapan**: Developer tidak mengumpulkan, menyimpan, memantau, atau menjual isi obrolan, karakter, persona, maupun API key pengguna di server developer.
    2. **Pemrosesan AI Pihak Ketiga (BYOK)**: Saat pengguna mengirim pesan, prompt karakter, ringkasan memori sesi, dan pesan pengguna dikirim langsung dari perangkat pengguna ke API penyedia AI yang dikonfigurasi pengguna (seperti Google Gemini API) menggunakan API key pribadi pengguna, yang tunduk pada kebijakan privasi penyedia layanan AI tersebut.
    3. **Layanan Monetisasi Google (AdMob & Google Play Billing)**: Transparansi penggunaan Google AdMob untuk iklan video Rewarded (`+10 Koin`) dan Google Play Billing untuk Pro Membership 14 hari (`Rp15.000`), yang dapat memproses pengidentifikasi iklan/perangkat atau data transaksi sesuai Kebijakan Privasi Google.
    4. **Penyimpanan Lokal, Backup, & Penghapusan Data**: Penjelasan penyimpanan lokal terenkripsi (`Android Keystore`), pengecualian data koin/Pro dari ekspor JSON, serta hak penuh pengguna untuk menghapus riwayat obrolan atau melakukan *Reset Seluruh Data Lokal* langsung di aplikasi.
    5. **Informasi Kontak Resmi**: Menyatakan secara jujur bahwa saluran dukungan resmi akan dipublikasikan pada halaman ini saat peluncuran di Google Play (tanpa mengarang alamat email).
- [x] **Halaman 3: `terms.html` — Ketentuan Layanan (*Terms of Service*)**:
  - Ketentuan penggunaan **Chara AI**, kelayakan usia pengguna, dan tanggung jawab pengguna atas prompt/konten yang dibuat serta kepatuhan terhadap ketentuan penyedia model AI (Google Gemini).
  - Ketentuan **BYOK (*Bring Your Own Key*)**: Pengguna bertanggung jawab menjaga kerahasiaan API key pribadi serta mengelola kuota/tagihan pada akun penyedia API masing-masing.
  - Ketentuan **Sistem Koin & Pro Membership**:
    * Bonus awal **15 Koin** gratis bagi pengguna baru (`1 pesan AI = 1 koin`, hanya dipotong saat balasan AI berhasil diterima).
    * Tambahan **+10 Koin** opsional melalui tayangan video iklan Google AdMob Rewarded.
    * **Pro Membership (`Rp15.000 / 2 Minggu` / 14 hari)** untuk akses pesan AI tanpa batas pemotongan koin aplikasi selama masa berlaku, ditransaksikan melalui Google Play Billing.
    * Saldo koin dan status Pro tersimpan terenkripsi secara lokal di perangkat dan tidak termasuk dalam file backup JSON.
  - Batasan tanggung jawab (*Disclaimer*) atas akurasi maupun sifat respons yang dihasilkan AI.
- [x] **Verifikasi `public/app-ads.txt` & Script `preview`**:
  - Pastikan `public/app-ads.txt` terbit bersih di `dist/app-ads.txt` tanpa BOM dengan konten:
    `google.com, pub-2838098757607858, DIRECT, f08c47fec0942fa0`
  - Tambahkan `"preview": "vite preview"` ke `package.json`.

### Tidak termasuk

- Perubahan pada folder referensi `Design/stitch_chara_ai_landing_page`.
- Pengisian alamat email atau tautan Google Play Store fiktif sebelum aplikasi resmi rilis.
- Meta tag OpenGraph gambar sosial media dan favicon multi-ukuran (dikerjakan di `PHASE_04.md`).

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Periksa struktur & gaya visual `Design/stitch_chara_ai_landing_page/chara_ai_legal_documentation/code.html` dan susun template bersama untuk halaman dokumentasi Black & Gold. | `Design/stitch_chara_ai_landing_page/chara_ai_legal_documentation/code.html`, `src/styles/input.css` | Done |
| T2 | Perluas kamus dwibahasa `ID` & `EN` di `src/scripts/i18n.js` serta perilaku navigasi/TOC di `src/scripts/main.js` untuk mendukung penuh `about.html`, `privacy.html`, dan `terms.html`. | `src/scripts/i18n.js`, `src/scripts/main.js` | Done |
| T3 | Implementasikan konten lengkap `about.html`, `privacy.html`, dan `terms.html` sesuai standar Google Play Console & AdMob. | `about.html`, `privacy.html`, `terms.html` | Done |
| T4 | Tambahkan script `"preview": "vite preview"` di `package.json`, verifikasi `public/app-ads.txt`, dan jalankan `npm run build` hingga bersih (`exit code 0`). | `package.json`, `public/app-ads.txt`, `dist/` | Done |

## Acceptance criteria

- [x] `about.html`, `privacy.html`, dan `terms.html` menampilkan tata letak dokumentasi rapi berbasis referensi Stitch dengan tema **Minimalist Premium Black & Gold**, daftar isi pasal, dan navigasi antar-halaman yang berfungsi.
- [x] Switch bahasa `ID` / `EN` menerjemahkan seluruh konten pada `about.html`, `privacy.html`, dan `terms.html` serta menyinkronkan `localStorage` (`chara_ai_lang`) dengan halaman utama `index.html`.
- [x] Seluruh fakta produk di ketiga halaman konsisten dengan aplikasi aktual: *local-first SQLite*, isolasi memori `(character_id, persona_id)`, *BYOK + Android Keystore*, *15 Koin awal*, *1 pesan AI = 1 koin*, *+10 Koin via video iklan*, dan *Pro Membership Rp15.000 / 14 hari (2 Minggu)*.
- [x] Tidak ada teks placeholder (*Lorem ipsum*), alamat email fiktif, atau tautan Play Store palsu.
- [x] `dist/app-ads.txt` berisi baris `google.com, pub-2838098757607858, DIRECT, f08c47fec0942fa0` tanpa BOM, dan `npm run build` selesai dengan exit code `0`.
