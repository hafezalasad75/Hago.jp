# HAGO JP — Personal Shopping Partner Jepang

Website Jastip Jepang dengan integrasi katalog produk, keranjang belanja, request barang custom, checkout WhatsApp Admin, dan sinkronisasi database Google Sheets + Google Drive (`code.gs`).

## Cara Deploy ke GitHub & Vercel
1. Upload seluruh isi folder ini ke repository GitHub Anda.
2. Import repository ke Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Pasang `code.gs` di Google Apps Script Anda dengan akses **Anyone** dan masukkan URL `/exec` pada Dashboard Admin.