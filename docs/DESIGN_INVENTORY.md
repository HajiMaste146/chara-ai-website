# Inventaris Desain Stitch â€” Chara AI

Sumber: `Design/stitch_chara_ai_landing_page/` (folder hasil ekstrak; arsip asli tidak diubah).

## Halaman dan berkas

| File | Isi |
|---|---|
| `chara_ai_official_landing_page/code.html` | Landing page satu layar panjang, dengan navigasi, hero, showcase mockup, fitur, koin/Pro, FAQ, footer, serta switch bahasa ID/EN. |
| `chara_ai_legal_documentation/code.html` | Dokumen kebijakan privasi, ketentuan layanan, dan arsitektur lokal dalam panel/tab. |

Ekspor terdiri dari dua file HTML mandiri tanpa stylesheet, script, font, atau gambar lokal. Styling awal memakai Tailwind CDN dan konfigurasi inline. Website kini memakai empat aset aplikasi asli dari `Design/images/` yang disalin ke `public/assets/`: `logo-chara-ai.png`, `screen-beranda.jpg`, `screen-obrolan.jpg`, dan `screen-reward.jpg`. Ketiga screenshot asli berukuran 720×1640 (rasio 720:1640); ilustrasi mockup buatan pada landing page telah diganti. File sumber desain dan screenshot tetap utuh. Font Inter, Plus Jakarta Sans, dan Material Symbols disimpan lokal di `src/assets/`.

## Section landing page

1. Sticky navigation dengan brand, tautan section, switch bahasa, CTA unduh.
2. Hero dua kolom: badge local-first, judul dan CTA, trust row, dua mockup Android.
3. Enam kartu fitur: chat/roleplay karakter, asisten GPT dan pengelolaan karakter/Persona, ingatan yang dapat dikunci, pilihan layanan AI, data di perangkat dan cadangan, serta pilihan tampilan dan dua bahasa.
4. Panduan visual tiga langkah untuk membuat dan memasukkan API Key.
5. Koin dan Paket Pro: bonus awal, iklan video pilihan, serta Koin tanpa batas selama 14 hari.
6. FAQ berbentuk disclosure untuk privasi, asisten GPT, ingatan, API Key, Koin/Pro, dan pemindahan data.
7. Footer brand, tautan produk, dan tautan legal.

## Tipografi dan warna

- Display/headline/title: **Plus Jakarta Sans** (600, 700, 800).
- Body/label: **Inter** (400â€“700).
- Ikon: **Material Symbols Outlined** (font lokal).
- Warna dasar dari ekspor: `#0B0B0D`; surface `#141317`; surface tinggi `#1C1A21`; teks `#F5F5F7`; muted `#9E9EA7`; outline `#3A3528`.
- Aksen Stitch diselaraskan ke tema proyek: gold `#D4AF37`, light gold `#F5D27A`, deep gold `#9E6E1E`.

## Aset visual

- Logo resmi aplikasi dan tiga screenshot asli dari perangkat tersedia di `public/assets/` dengan nama file lowercase dan hyphen.
- `public/assets/og-card.png` berukuran 1200×630 dan menampilkan logo resmi pada latar Black & Gold.
- File font lokal Inter, Plus Jakarta Sans, dan Material Symbols Outlined berada di `src/assets/`, dengan definisi `@font-face` di `src/styles/fonts.css`.
- Ikon antarmuka berupa ligature Material Symbols, bukan file ikon lokal.
- Legal export tidak memiliki aset gambar tambahan.

## Komponen dan token layout

Header glassmorphic sticky, badge status, tombol utama/sekunder, kartu elevated, grid bento asimetris, dua kartu pricing, disclosure FAQ, serta footer minimal. Token sudut 8â€“28 px, gutter 4â€“32 px, lebar konten max 7xl, dan jarak section 80 px.
