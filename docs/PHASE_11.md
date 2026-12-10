# PHASE 11 — Sinkronisasi Website dengan Aplikasi

## Temuan dan pembaruan

- Audit aplikasi PHASE 21 tidak menemukan katalog karakter publik/komunitas. Klaim katalog, berbagi, ulasan, pelaporan, dan pemblokiran konten dihapus dari landing page dan diganti dengan fitur asisten GPT, mode Curhat/Rancang Karakter/Draf Persona, serta duplikasi karakter.
- Website kini menyebut provider yang tersedia (Google Gemini, OpenRouter, Groq, dan pilihan lain di pengaturan) dan tema aplikasi Gelap, AMOLED, atau Terang. Klaim Black & Gold di aplikasi tidak dipakai sebagai klaim fitur.
- Data obrolan dan profil tersimpan di perangkat; API Key tidak dimasukkan ke cadangan. Copy website tidak lagi menyatakan bahwa API Key terenkripsi.
- Audit aplikasi tidak menemukan penonaktifan iklan saat Pro aktif. Semua janji “bebas iklan” di website dihapus; Paket Pro dijelaskan sebagai Koin tanpa batas selama 14 hari.
- Bonus baru konsisten 20 Koin. Pemotongan 1 Koin hanya setelah balasan berhasil diterima, hadiah iklan opsional +10 Koin, dan Paket Pro Rp15.000 / 2 Minggu tetap dicantumkan.
- Tautan APK Drive yang sebelumnya menuju folder diganti dengan tautan file langsung:
  `https://drive.usercontent.google.com/download?id=1iY4j4ULK3zPCDwo1suA6m0KZmibLkM-G&export=download&confirm=t`
  Tombol APK memakai URL tersebut tanpa membuka tab baru dan menyertakan nama file unduhan. Respons URL terverifikasi sebagai `200 OK`, `application/octet-stream`, dengan `Content-Disposition: attachment`. Tautan Play Store masih kosong dan tetap menampilkan fallback yang dilokalkan.
- Indeks dokumentasi dan inventaris fitur website diperbarui.

## Validasi

- `npm run build` — berhasil, exit code 0. Terdapat peringatan lama bahwa data `caniuse-lite` sudah usang; tidak menghalangi build.
- Kamus ID/EN simetris: **169 kunci per bahasa**. Seluruh **163 kunci** yang dirujuk atribut terjemahan HTML tersedia pada kedua bahasa.
- Pencarian jargon yang dilarang, klaim katalog publik, klaim bebas iklan, dan bonus 15 Koin pada HTML/kamus — **tidak ditemukan**.
- Pemeriksaan browser otomatis pada beranda, Tentang, Privasi, dan Ketentuan: **24 kombinasi** (ID/EN × 360/768/1440 px), tanpa horizontal overflow.
- Atribut tombol APK pada browser: tautan langsung, tanpa `target` tab baru, dengan nama unduhan `Chara-AI-v1.0.2-release.apk`.

## File sumber yang diubah

- `index.html` — klaim fitur, FAQ, SEO, dan keterangan Koin/Pro diselaraskan.
- `terms.html` — keterangan Paket Pro diperbarui.
- `src/scripts/i18n.js` — copy ID/EN diperbarui secara simetris.
- `src/scripts/links.js` — URL APK diganti ke unduhan file langsung.
- `src/scripts/main.js` — tombol APK mengunduh tanpa membuka tab baru.
- `docs/DESIGN_INVENTORY.md` — inventaris fitur dikoreksi.
- `docs/README.md` — indeks fase diperbarui.

`npm run build` juga memperbarui output terbangun di `dist/` dan stylesheet terkompilasi di `src/styles/generated.css`.
