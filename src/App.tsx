import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, Search, Plus, Minus, Trash2, X, Send, ShieldCheck, Plane, Coins, CheckCircle2, Lock, LogOut, Edit3, Upload, Settings, Database, Download, Copy, Check, RefreshCw, MessageCircle, Menu, Sparkles, Package, FolderPlus, UserCog, AlertCircle, ExternalLink } from 'lucide-react';
export function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'request' | 'howto' | 'about' | 'admin'>('home');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [settings, setSettings] = useState(() => {
    try { const s = localStorage.getItem('hago_jp_settings'); return s ? JSON.parse(s) : {
  "topBannerText": "JP OPEN TRIP TOKYO – OSAKA! Close PO: 12 Des • Estimasi Tiba Indo: 18 Des • Jaminan 100% Original Jepang",
  "waNumber": "6281234567890",
  "heroBadge": "HAGO JP • YOUR PERSONAL SHOPPING PARTNER",
  "heroTitle": "Belanja Langsung dari Jepang Tanpa Ribet.",
  "heroSubtitle": "Tim kami berbelanja langsung di toko resmi Tokyo, Shibuya, Akihabara, hingga Osaka—membawakan produk pilihan Anda dengan aman dan transparan sampai Indonesia.",
  "heroImage": "",
  "heroCaptionLeft": "Tokyo • Shibuya • Akihabara • Osaka",
  "heroCaptionRight": "Personal Shopping Partner",
  "flightLabel": "Jadwal Terbang",
  "flightInfo": "19 Desember 2026 (Jepang → Jakarta)",
  "rateLabel": "Kurs Jastip",
  "rateInfo": "Rp 114 / ¥1 (belum termasuk BeaCukai)",
  "guaranteeLabel": "Jaminan Produk",
  "guaranteeInfo": "100% Original & Struk Toko Resmi",
  "catalogTitle": "Katalog Pilihan Jepang",
  "catalogSubtitle": "Pilih barang favorit langsung dari katalog atau titip beli barang impian Anda dari Jepang.",
  "requestTitle": "Request Barang Custom Jepang",
  "requestSubtitle": "Tidak menemukan barang di katalog? Kirimkan nama, foto referensi, atau tautan toko Jepang—tim kami akan mencarikannya langsung.",
  "howToTitle": "Cara Order Jastip HAGO JP",
  "howToSubtitle": "Proses mudah, transparan, dan terpercaya dalam 4 langkah.",
  "step1Title": "Pilih Katalog / Kirim Request",
  "step1Desc": "Pilih produk dari katalog atau kirim foto/link barang incaran Anda dari toko resmi Jepang.",
  "step2Title": "Konfirmasi Harga & DP",
  "step2Desc": "Admin menghitung total harga sesuai kurs berjalan dan mengonfirmasi ketersediaan stok.",
  "step3Title": "Live Shopping di Jepang",
  "step3Desc": "Tim kami membelanjakan pesanan langsung di toko Jepang lengkap dengan bukti foto & struk.",
  "step4Title": "Handcarry & Pengiriman Indo",
  "step4Desc": "Barang dibawa pulang ke Indonesia dan dikirim ke alamat Anda dengan packing aman.",
  "aboutTitle": "Tentang HAGO JP",
  "aboutPara1": "HAGO JP adalah layanan jasa titip (personal shopping partner) terpercaya yang berbasis di Jepang dan Indonesia. Kami membantu Anda mendapatkan berbagai produk autentik mulai dari snack eksklusif, skincare & kosmetik, fashion, hingga koleksi hobi dan elektronik.",
  "aboutPara2": "Setiap barang dibeli langsung oleh tim kami di toko resmi Tokyo, Shibuya, Akihabara, dan Osaka—lengkap dengan dokumentasi pembelian agar Anda berbelanja dengan tenang."
}; } catch { return {
  "topBannerText": "JP OPEN TRIP TOKYO – OSAKA! Close PO: 12 Des • Estimasi Tiba Indo: 18 Des • Jaminan 100% Original Jepang",
  "waNumber": "6281234567890",
  "heroBadge": "HAGO JP • YOUR PERSONAL SHOPPING PARTNER",
  "heroTitle": "Belanja Langsung dari Jepang Tanpa Ribet.",
  "heroSubtitle": "Tim kami berbelanja langsung di toko resmi Tokyo, Shibuya, Akihabara, hingga Osaka—membawakan produk pilihan Anda dengan aman dan transparan sampai Indonesia.",
  "heroImage": "",
  "heroCaptionLeft": "Tokyo • Shibuya • Akihabara • Osaka",
  "heroCaptionRight": "Personal Shopping Partner",
  "flightLabel": "Jadwal Terbang",
  "flightInfo": "19 Desember 2026 (Jepang → Jakarta)",
  "rateLabel": "Kurs Jastip",
  "rateInfo": "Rp 114 / ¥1 (belum termasuk BeaCukai)",
  "guaranteeLabel": "Jaminan Produk",
  "guaranteeInfo": "100% Original & Struk Toko Resmi",
  "catalogTitle": "Katalog Pilihan Jepang",
  "catalogSubtitle": "Pilih barang favorit langsung dari katalog atau titip beli barang impian Anda dari Jepang.",
  "requestTitle": "Request Barang Custom Jepang",
  "requestSubtitle": "Tidak menemukan barang di katalog? Kirimkan nama, foto referensi, atau tautan toko Jepang—tim kami akan mencarikannya langsung.",
  "howToTitle": "Cara Order Jastip HAGO JP",
  "howToSubtitle": "Proses mudah, transparan, dan terpercaya dalam 4 langkah.",
  "step1Title": "Pilih Katalog / Kirim Request",
  "step1Desc": "Pilih produk dari katalog atau kirim foto/link barang incaran Anda dari toko resmi Jepang.",
  "step2Title": "Konfirmasi Harga & DP",
  "step2Desc": "Admin menghitung total harga sesuai kurs berjalan dan mengonfirmasi ketersediaan stok.",
  "step3Title": "Live Shopping di Jepang",
  "step3Desc": "Tim kami membelanjakan pesanan langsung di toko Jepang lengkap dengan bukti foto & struk.",
  "step4Title": "Handcarry & Pengiriman Indo",
  "step4Desc": "Barang dibawa pulang ke Indonesia dan dikirim ke alamat Anda dengan packing aman.",
  "aboutTitle": "Tentang HAGO JP",
  "aboutPara1": "HAGO JP adalah layanan jasa titip (personal shopping partner) terpercaya yang berbasis di Jepang dan Indonesia. Kami membantu Anda mendapatkan berbagai produk autentik mulai dari snack eksklusif, skincare & kosmetik, fashion, hingga koleksi hobi dan elektronik.",
  "aboutPara2": "Setiap barang dibeli langsung oleh tim kami di toko resmi Tokyo, Shibuya, Akihabara, dan Osaka—lengkap dengan dokumentasi pembelian agar Anda berbelanja dengan tenang."
}; }
  });
  const [products, setProducts] = useState(() => {
    try { const s = localStorage.getItem('hago_jp_products'); return s ? JSON.parse(s) : [
  {
    "id": "jp-001",
    "name": "Tokyo Banana Original & Caramel Set (8 pcs)",
    "category": "Snack & Matcha",
    "price": 245000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Oleh-oleh ikonik stasiun Tokyo dengan tekstur bolu lembut dan isian krim pisang custard khas Jepang. Fresh beli menjelang jadwal terbang.",
    "featured": true
  },
  {
    "id": "jp-002",
    "name": "Uji Matcha Ceremonial Grade Kyoto 40g",
    "category": "Snack & Matcha",
    "price": 380000,
    "status": "Ready Stock",
    "image": "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Bubuk matcha murni panen pertama dari Uji, Kyoto. Aroma umami kuat tanpa rasa pahit berlebih, cocok untuk usucha maupun matcha latte premium.",
    "featured": true
  },
  {
    "id": "jp-003",
    "name": "Shiseido Fino Premium Touch Hair Mask 230g",
    "category": "Skincare & Beauty",
    "price": 195000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Masker rambut terlaris di drugstore Jepang (Matsumoto Kiyoshi / Don Quijote) dengan kandungan royal jelly EX untuk rambut lembut berkilau.",
    "featured": true
  },
  {
    "id": "jp-004",
    "name": "Onitsuka Tiger Mexico 66 White / Directoire Blue",
    "category": "Fashion & Lifestyle",
    "price": 2150000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Dibeli langsung di store resmi Onitsuka Tiger Omotesando / Shibuya lengkap dengan box original dan struk pembelian.",
    "featured": true
  }
]; } catch { return [
  {
    "id": "jp-001",
    "name": "Tokyo Banana Original & Caramel Set (8 pcs)",
    "category": "Snack & Matcha",
    "price": 245000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Oleh-oleh ikonik stasiun Tokyo dengan tekstur bolu lembut dan isian krim pisang custard khas Jepang. Fresh beli menjelang jadwal terbang.",
    "featured": true
  },
  {
    "id": "jp-002",
    "name": "Uji Matcha Ceremonial Grade Kyoto 40g",
    "category": "Snack & Matcha",
    "price": 380000,
    "status": "Ready Stock",
    "image": "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Bubuk matcha murni panen pertama dari Uji, Kyoto. Aroma umami kuat tanpa rasa pahit berlebih, cocok untuk usucha maupun matcha latte premium.",
    "featured": true
  },
  {
    "id": "jp-003",
    "name": "Shiseido Fino Premium Touch Hair Mask 230g",
    "category": "Skincare & Beauty",
    "price": 195000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Masker rambut terlaris di drugstore Jepang (Matsumoto Kiyoshi / Don Quijote) dengan kandungan royal jelly EX untuk rambut lembut berkilau.",
    "featured": true
  },
  {
    "id": "jp-004",
    "name": "Onitsuka Tiger Mexico 66 White / Directoire Blue",
    "category": "Fashion & Lifestyle",
    "price": 2150000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
    ],
    "description": "Dibeli langsung di store resmi Onitsuka Tiger Omotesando / Shibuya lengkap dengan box original dan struk pembelian.",
    "featured": true
  }
]; }
  });
  const [categories] = useState<string[]>([
  "Snack & Matcha",
  "Skincare & Beauty",
  "Fashion & Lifestyle",
  "Anime & Koleksi",
  "Elektronik & Gadget"
]);
  const [gasUrl] = useState<string>("");
  useEffect(() => { localStorage.setItem('hago_jp_settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('hago_jp_products', JSON.stringify(products)); }, [products]);
  const handleDownloadGithubZip = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  return <div className='min-h-screen bg-[#faf9f6] text-slate-900 p-6'><div className='max-w-5xl mx-auto flex items-center justify-between'><h1 className='font-black text-xl'>HAGO JP</h1><button onClick={() => setActiveTab(activeTab === 'admin' ? 'home' : 'admin')} className='px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold'>{activeTab === 'admin' ? 'Kembali ke Home' : 'Admin'}</button></div><div className='max-w-5xl mx-auto mt-8 bg-white p-6 rounded-3xl border border-slate-200'>{activeTab === 'admin' && !isAdminLoggedIn ? (<form onSubmit={(e) => { e.preventDefault(); if (loginUser === 'admin' && loginPass === 'japan2026') setIsAdminLoggedIn(true); }} className='max-w-sm space-y-3'><input type='text' value={loginUser} onChange={(e) => setLoginUser(e.target.value)} placeholder='Username' className='w-full px-3 py-2 rounded-xl border text-sm' /><input type='password' value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder='Password' className='w-full px-3 py-2 rounded-xl border text-sm' /><button type='submit' className='w-full py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold'>Login</button></form>) : activeTab === 'admin' ? (<div className='space-y-4'><div className='flex items-center justify-between'><h2 className='font-black text-lg'>Dashboard Admin</h2><button onClick={handleDownloadGithubZip} className='px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5'><Download className='w-3.5 h-3.5' /><span>Download ZIP GitHub</span></button></div><p className='text-xs text-slate-500'>GAS URL: {gasUrl || 'Belum diatur'} • Total Produk: {products.length} • Kategori: {categories.length}</p></div>) : (<div className='space-y-3'><span className='text-xs font-bold text-red-600'>{settings.heroBadge}</span><h2 className='text-3xl font-black'>{settings.heroTitle}</h2><p className='text-sm text-slate-600'>{settings.heroSubtitle}</p></div>)}</div></div>;
}
export default App;