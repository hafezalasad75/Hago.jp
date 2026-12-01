# HAGO JP — Your Personal Shopping Partner (Jastip Jepang – Indonesia)

Website resmi jasa titip (JASTIP) Jepang – Indonesia berbasis **React + TypeScript + Tailwind CSS + PWA + Google Apps Script**.

## Struktur Folder
- `index.html` — Halaman utama & konfigurasi PWA
- `package.json` — Daftar dependensi proyek (Vite + React + Lucide)
- `src/App.tsx` — Seluruh komponen UI, Katalog, Request Barang langsung WA, dan Dashboard Admin
- `src/main.tsx` — Entry point aplikasi React
- `src/index.css` — Konfigurasi Tailwind CSS
- `public/manifest.json` — Konfigurasi Progressive Web App (PWA)
- `public/service-worker.js` — Service worker untuk offline cache
- `google-apps-script/code.gs` — Skrip backend Google Sheets & Google Drive

## Cara Menjalankan di Lokal
```bash
npm install
npm run dev
```

## Cara Deploy ke GitHub Pages / Vercel / Netlify
1. Upload seluruh isi folder ZIP ini ke repository GitHub Anda.
2. Hubungkan repository ke Vercel atau Netlify (Framework Preset: **Vite**).
3. Selesai! Website siap digunakan.
