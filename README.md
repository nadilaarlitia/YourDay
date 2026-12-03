# Birthday Letter — Static Web

Halaman web ucapan ulang tahun interaktif bernuansa *midnight starlight & vintage letter* (Indonesia–Inggris), siap langsung di-deploy ke **Vercel** tanpa build step.

## Struktur File
- `index.html` — Struktur halaman (amplop, tiup lilin, surat, kartu kenangan, dan P.S.)
- `config.js` — **File utama untuk diedit** (nama, umur, isi surat, kenangan, catatan rahasia)
- `styles.css` — Tampilan, animasi amplop, lilin, dan polaroid 3D
- `script.js` — Logika transisi, animasi bintang/percikan cahaya, dan musik lembut (Web Audio API)
- `vercel.json` — Konfigurasi static site untuk Vercel

## Cara Personalisasi
1. Buka file `config.js`.
2. Ubah nilai di dalam `window.BIRTHDAY_CONFIG`, misalnya:
   - `recipientName`: nama/panggilan dia
   - `senderName`: nama/panggilan kamu
   - `age`: isi angka umur (misal `"23"`) atau biarkan `""`
   - `letterParagraphs`: ubah atau tambah paragraf surat
   - `memories`: ubah judul, caption, dan catatan di balik kartu
3. *(Opsional)* Jika ingin memakai foto asli di kartu polaroid:
   - Buat folder `assets` di dalam folder proyek ini.
   - Masukkan foto (misalnya `foto1.jpg`).
   - Isi `image: "assets/foto1.jpg"` pada item di `memories` dalam `config.js`.

## Cara Deploy ke Vercel
Karena proyek ini murni HTML/CSS/JS statis, kamu bisa langsung deploy dengan salah satu cara berikut:

### Opsi 1: Lewat GitHub + Vercel Dashboard (Paling Praktis)
1. Push folder ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com), pilih **Add New Project**.
3. Import repository tersebut.
4. Di bagian **Framework Preset**, pilih **Other** (biarkan Build Command kosong dan Output Directory `.`).
5. Klik **Deploy**.

### Opsi 2: Lewat Vercel CLI
Jalankan perintah ini di dalam folder proyek:
```bash
npx vercel
```
Lalu ikuti prompt di terminal (`npx vercel --prod` untuk langsung ke production).
