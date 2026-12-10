# PHASE 01 - Bootstrap Workspace, Inspeksi Desain Stitch, & Arsitektur Proyek Website

## Metadata

- Plan version: v1
- Status: Done
- Created: 2026-12-10
- Updated: 2026-12-10
- Approval: approved

## Tujuan

Menyiapkan repositori `F:\Developer\Proyek\Website_Chara AI`, mengekstrak dan menginventarisasi seluruh aset desain dari `Design\stitch_chara_ai_landing_page` tanpa mengubah arsip aslinya, serta membangun fondasi proyek website produksi yang ringan, responsif, dan terstruktur.

## Scope

### Termasuk

- [x] Inisialisasi `.gitignore` untuk dependency, build output, arsip ekstraksi, environment, dan file sementara.
- [x] Inspeksi folder ekspor Stitch dan pencatatan struktur, token, font, ikon, dan gambar di `docs/DESIGN_INVENTORY.md`.
- [x] Setup Vite multi-page untuk halaman utama dan halaman kerangka legal/tentang.
- [x] Integrasi tema **Minimalist Premium Black & Gold** dan switcher bahasa ID/EN dari desain.
- [x] Verifikasi `npm install` dan `npm run build` selesai dengan exit code 0.

### Tidak termasuk

- Penulisan copywriting final seluruh section (dikerjakan di `PHASE_02.md`).
- Pengisian penuh naskah dokumen legal & `app-ads.txt` (dikerjakan di `PHASE_03.md`).

## Rencana kerja

| ID | Tindakan | File/area terkait | Status |
|---|---|---|---|
| T1 | Periksa isi `Design\stitch_chara_ai_landing_page` (baik file `.zip` maupun folder hasil ekstrak) dan dokumentasikan daftar layar, komponen, palet warna, dan asetnya di `docs/DESIGN_INVENTORY.md`. | `Design/`, `docs/DESIGN_INVENTORY.md` | pending |
| T2 | Inisialisasi proyek web di root `F:\Developer\Proyek\Website_Chara AI` dengan konfigurasi build produksi yang cepat, clean routing untuk multi-halaman (`index.html`, `privacy.html`, `terms.html`, `about.html`), dan aset teroptimasi. | `package.json`, `vite.config.*`, `index.html`, `src/` | pending |
| T3 | Porting kerangka layout & design system dari ekspor Stitch ke struktur komponen modular yang rapi, memastikan tampilan awal ter-render di browser tanpa console error. | `src/styles/`, `src/components/`, `index.html` | pending |
| T4 | Jalankan build produksi (`npm run build`) dan pastikan artefak `dist/` terbentuk bersih tanpa broken asset path. | `dist/` | pending |

## Acceptance criteria

- [x] Folder sumber `Design\stitch_chara_ai_landing_page` tetap utuh dan tidak dimodifikasi.
- [x] `docs/DESIGN_INVENTORY.md` merangkum struktur file, font, warna, dan section dari ekspor Stitch.
- [x] Struktur proyek website terpasang rapi dengan dukungan multi-halaman (`index.html`, `privacy.html`, `terms.html`, `about.html`).
- [x] `npm run build` selesai dengan exit code `0`; seluruh aset lokal tersalin ke `dist/`.
