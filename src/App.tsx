import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, Search, Plus, Minus, Trash2, X, Send, ShieldCheck, Plane, Coins, CheckCircle2, Lock, LogOut, Edit3, Upload, Settings, Database, Download, Copy, Check, RefreshCw, MessageCircle, Menu, Sparkles, Package, FolderPlus, UserCog, AlertCircle, ExternalLink } from 'lucide-react';
export function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'request' | 'howto' | 'about' | 'admin'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [adminSubTab, setAdminSubTab] = useState<'products' | 'categories' | 'requests' | 'content' | 'account' | 'gas'>('products');
  const [adminAccount, setAdminAccount] = useState(() => {
    try { const s = localStorage.getItem('hago_jp_admin_account'); return s ? JSON.parse(s) : {
  "username": "admin",
  "password": "japan2026"
}; } catch { return {
  "username": "admin",
  "password": "japan2026"
}; }
  });
  const [settings, setSettings] = useState(() => {
    try { const s = localStorage.getItem('hago_jp_settings'); return s ? { ...({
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
}), ...JSON.parse(s) } : {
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
  const [categories, setCategories] = useState<string[]>(() => {
    try { const s = localStorage.getItem('hago_jp_categories'); return s ? JSON.parse(s) : [
  "Snack & Matcha",
  "Skincare & Beauty",
  "Fashion & Lifestyle",
  "Anime & Koleksi",
  "Elektronik & Gadget"
]; } catch { return [
  "Snack & Matcha",
  "Skincare & Beauty",
  "Fashion & Lifestyle",
  "Anime & Koleksi",
  "Elektronik & Gadget"
]; }
  });
  const [requests, setRequests] = useState<any[]>(() => {
    try { const s = localStorage.getItem('hago_jp_requests'); return s ? JSON.parse(s) : []; } catch { return []; }
  });
  const [gasUrl, setGasUrl] = useState<string>(() => localStorage.getItem('hago_jp_gas_url') || "");
  const [gasStatus, setGasStatus] = useState<'idle' | 'syncing' | 'connected' | 'error'>('idle');
  const [cart, setCart] = useState<{ product: any; quantity: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [activeModalImageIdx, setActiveModalImageIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [toast, setToast] = useState<string | null>(null);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<string>(([
  "Snack & Matcha",
  "Skincare & Beauty",
  "Fashion & Lifestyle",
  "Anime & Koleksi",
  "Elektronik & Gadget"
])[0] || 'Snack & Matcha');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStatus, setProdStatus] = useState<'Ready Stock' | 'Pre-Order' | 'Limited'>('Pre-Order');
  const [prodImages, setProdImages] = useState<string[]>([]);
  const [prodDesc, setProdDesc] = useState('');
  const [prodFeatured, setProdFeatured] = useState(true);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [reqName, setReqName] = useState('');
  const [reqWa, setReqWa] = useState('');
  const [reqItem, setReqItem] = useState('');
  const [reqStore, setReqStore] = useState('');
  const [reqNotes, setReqNotes] = useState('');
  const [reqImage, setReqImage] = useState('');
  const [currentPassInput, setCurrentPassInput] = useState('');
  const [newAdminUser, setNewAdminUser] = useState(adminAccount.username || 'admin');
  const [newAdminPass, setNewAdminPass] = useState('');
  const notify = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };
  useEffect(() => { try { localStorage.setItem('hago_jp_settings', JSON.stringify(settings)); } catch {} }, [settings]);
  useEffect(() => { try { localStorage.setItem('hago_jp_products', JSON.stringify(products)); } catch {} }, [products]);
  useEffect(() => { try { localStorage.setItem('hago_jp_categories', JSON.stringify(categories)); } catch {} }, [categories]);
  useEffect(() => { try { localStorage.setItem('hago_jp_requests', JSON.stringify(requests)); } catch {} }, [requests]);
  useEffect(() => { try { localStorage.setItem('hago_jp_admin_account', JSON.stringify(adminAccount)); } catch {} }, [adminAccount]);
  useEffect(() => { try { localStorage.setItem('hago_jp_gas_url', gasUrl); } catch {} }, [gasUrl]);
  const postGas = async (payload: Record<string, unknown>) => {
    if (!gasUrl || !gasUrl.startsWith('https://script.google.com/macros/s/')) return null;
    try {
      const res = await fetch(gasUrl.trim(), { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      return await res.json();
    } catch { return null; }
  };
  const fetchLive = async (silent = true) => {
    if (!gasUrl || !gasUrl.startsWith('https://script.google.com/macros/s/')) return;
    setGasStatus('syncing');
    try {
      const sep = gasUrl.includes('?') ? '&' : '?';
      const res = await fetch(gasUrl.trim() + sep + 'action=getAll&_t=' + Date.now(), { redirect: 'follow' });
      const data = await res.json();
      if (data && data.success) {
        if (Array.isArray(data.products) && data.products.length > 0) setProducts(data.products);
        if (Array.isArray(data.categories) && data.categories.length > 0) setCategories(data.categories);
        if (Array.isArray(data.requests)) setRequests(data.requests);
        if (data.settings && typeof data.settings === 'object') setSettings((prev: any) => ({ ...prev, ...data.settings }));
        if (data.adminAccount && data.adminAccount.username) setAdminAccount(data.adminAccount);
        setGasStatus('connected');
        if (!silent) notify('Data tersinkron dari Google Sheets!');
      } else { setGasStatus('error'); if (!silent) notify('Gagal sinkron dari Google Sheets'); }
    } catch { setGasStatus('error'); if (!silent) notify('Koneksi GAS gagal'); }
  };
  useEffect(() => { fetchLive(true); }, []);
  const compressFile = (file: File): Promise<string> => new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 960; let w = img.width; let h = img.height;
        if (w > maxDim || h > maxDim) { if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; } else { w = Math.round((w * maxDim) / h); h = maxDim; } }
        const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d'); if (ctx) ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const f of files) {
      let dataUrl = await compressFile(f);
      const up = await postGas({ action: 'uploadImage', image: dataUrl, name: 'prod_' + Date.now() });
      if (up && up.success && up.url) dataUrl = String(up.url);
      setProdImages((prev) => [...prev, dataUrl]);
    }
    e.target.value = '';
    notify('Foto produk siap!');
  };
  const handleReqUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    let dataUrl = await compressFile(f);
    const up = await postGas({ action: 'uploadImage', image: dataUrl, name: 'req_' + Date.now() });
    if (up && up.success && up.url) dataUrl = String(up.url);
    setReqImage(dataUrl); e.target.value = ''; notify('Foto referensi siap!');
  };
  const saveProdForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const imgs = prodImages.length > 0 ? prodImages : ['https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=80'];
    const item = { id: editingProductId || ('jp-' + Date.now()), name: prodName.trim(), category: prodCategory, price: Number(prodPrice) || 0, status: prodStatus, image: imgs[0], images: imgs, description: prodDesc.trim(), featured: prodFeatured };
    const nextList = editingProductId ? products.map((p: any) => p.id === editingProductId ? item : p) : [item, ...products];
    setProducts(nextList);
    setEditingProductId(null); setProdName(''); setProdPrice(''); setProdImages([]); setProdDesc('');
    const res = await postGas({ action: editingProductId ? 'updateProduct' : 'addProduct', data: item });
    notify(res && res.success ? 'Produk tersimpan & sinkron ke Google Sheets!' : 'Produk tersimpan!');
  };
  const saveAllSettings = async () => {
    const digits = String(settings.waNumber || '').replace(/\D/g, '');
    const cleanWa = digits.startsWith('0') ? '62' + digits.slice(1) : digits.startsWith('8') ? '62' + digits : (digits || '6281234567890');
    const nextSettings = { ...settings, waNumber: cleanWa };
    setSettings(nextSettings);
    const res = await postGas({ action: 'saveSettings', settings: nextSettings, categories, products });
    notify(res && res.success ? 'Semua perubahan tersimpan ke Google Sheets!' : 'Semua perubahan tersimpan!');
  };
  const addToCart = (p: any) => {
    setCart((prev) => { const f = prev.find((i) => i.product.id === p.id); return f ? prev.map((i) => i.product.id === p.id ? { ...i, quantity: i.quantity + 1 } : i) : [...prev, { product: p, quantity: 1 }]; });
    notify(p.name + ' masuk keranjang!');
  };
  const waClean = (() => { const d = String(settings.waNumber || '').replace(/\D/g, ''); if (!d) return '6281234567890'; if (d.startsWith('0')) return '62' + d.slice(1); if (d.startsWith('8')) return '62' + d; return d; })();
  const handleDownloadGithubZip = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const filtered = products.filter((p: any) => (selectedCategory === 'Semua' || p.category === selectedCategory) && (String(p.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || String(p.description || '').toLowerCase().includes(searchQuery.toLowerCase())));
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + Number(i.product.price || 0) * i.quantity, 0);
  return (
    <div className='min-h-screen flex flex-col bg-[#faf9f6] text-slate-900'>
      {toast && <div className='fixed bottom-5 right-5 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-2xl text-xs font-bold shadow-xl'>{toast}</div>}
      <div className='bg-red-700 text-white text-xs font-medium py-2 px-4 text-center'>{settings.topBannerText}</div>
      <header className='sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4'>
          <button onClick={() => setActiveTab('home')} className='flex items-center gap-3 text-left'>
            <div className='font-black text-xl leading-none tracking-tighter'><div>HA</div><div>GO</div></div>
            <div className='w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-slate-900 font-black text-xs'>JP</div>
            <div><div className='font-extrabold text-sm'>HAGO <span className='text-red-600'>JP</span></div><div className='text-[10px] font-bold tracking-widest text-slate-500 uppercase'>YOUR PERSONAL SHOPPING PARTNER</div></div>
          </button>
          <nav className='hidden md:flex items-center gap-7 text-sm font-bold'>
            {[['home','Home'],['catalog','Katalog'],['request','Request Barang'],['howto','Cara Order'],['about','Tentang Kami']].map(([id,lbl]) => (
              <button key={id} onClick={() => setActiveTab(id as any)} className={activeTab === id ? 'text-red-600' : 'text-slate-700 hover:text-red-600'}>{lbl}</button>
            ))}
          </nav>
          <div className='flex items-center gap-2'>
            {isAdminLoggedIn && <button onClick={() => setActiveTab('admin')} className='px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold'>Panel Admin</button>}
            <button onClick={() => setCartOpen(true)} className='px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-bold flex items-center gap-2'><ShoppingBag className='w-4 h-4' /><span>Keranjang</span><span className='w-5 h-5 rounded-full bg-red-600 text-white text-xs font-extrabold flex items-center justify-center'>{cartCount}</span></button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className='md:hidden p-2 rounded-xl border border-slate-200'><Menu className='w-5 h-5' /></button>
          </div>
        </div>
        {mobileMenuOpen && <div className='md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1'>{[['home','Home'],['catalog','Katalog'],['request','Request Barang'],['howto','Cara Order'],['about','Tentang Kami']].map(([id,lbl]) => <button key={id} onClick={() => { setActiveTab(id as any); setMobileMenuOpen(false); }} className='block w-full text-left px-3 py-2 rounded-xl text-sm font-bold'>{lbl}</button>)}</div>}
      </header>
      <main className='flex-1'>
        {activeTab === 'home' && (
          <div className='space-y-16 pb-16'>
            <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 grid lg:grid-cols-12 gap-10 items-center'>
              <div className='lg:col-span-7 space-y-6'>
                <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-extrabold tracking-wider text-slate-700 uppercase'><Sparkles className='w-3.5 h-3.5 text-rose-600' /><span>{settings.heroBadge}</span></div>
                <h1 className='text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-slate-950 leading-[1.08]'>{settings.heroTitle}</h1>
                <p className='text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed'>{settings.heroSubtitle}</p>
                <div className='grid sm:grid-cols-3 gap-3'>
                  <div className='p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm'><div className='flex items-center gap-1.5 text-xs font-bold text-rose-600'><Plane className='w-3.5 h-3.5' /><span>{settings.flightLabel}</span></div><p className='font-bold text-slate-900 text-xs mt-1'>{settings.flightInfo}</p></div>
                  <div className='p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm'><div className='flex items-center gap-1.5 text-xs font-bold text-amber-700'><Coins className='w-3.5 h-3.5' /><span>{settings.rateLabel}</span></div><p className='font-bold text-slate-900 text-xs mt-1'>{settings.rateInfo}</p></div>
                  <div className='p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm'><div className='flex items-center gap-1.5 text-xs font-bold text-emerald-700'><ShieldCheck className='w-3.5 h-3.5' /><span>{settings.guaranteeLabel}</span></div><p className='font-bold text-slate-900 text-xs mt-1'>{settings.guaranteeInfo}</p></div>
                </div>
                <div className='flex flex-wrap gap-3 pt-2'>
                  <button onClick={() => setActiveTab('catalog')} className='px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-600/20 flex items-center gap-2'><ShoppingBag className='w-4 h-4' /><span>Jelajahi Katalog</span></button>
                  <button onClick={() => setActiveTab('request')} className='px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-sm'>Request Barang Custom</button>
                </div>
              </div>
              <div className='lg:col-span-5'>
                <div className='bg-white rounded-3xl p-5 shadow-xl border border-slate-100 space-y-4'>
                  <div className='aspect-[4/3] rounded-2xl overflow-hidden bg-rose-50/70 flex items-center justify-center'>
                    {settings.heroImage ? <img src={settings.heroImage} alt='Hero' className='w-full h-full object-cover' /> : <svg viewBox='0 0 400 280' className='w-full h-full'><rect width='400' height='230' fill='#fdf2f4'/><rect y='230' width='400' height='50' fill='#f1efe9'/><circle cx='305' cy='82' r='34' fill='#dc2626'/><polygon points='180,82 65,230 295,230' fill='#18181b'/><polygon points='180,82 145,128 164,122 180,134 196,122 215,128' fill='#ffffff'/><rect x='285' y='148' width='8' height='82' fill='#dc2626'/><rect x='333' y='148' width='8' height='82' fill='#dc2626'/><rect x='276' y='164' width='74' height='7' rx='2' fill='#dc2626'/></svg>}
                  </div>
                  <div className='flex items-center justify-between text-xs px-1'><span className='font-semibold text-slate-700'>{settings.heroCaptionLeft}</span><span className='font-bold text-red-600'>{settings.heroCaptionRight}</span></div>
                </div>
              </div>
            </section>
            <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6'>
              <div className='flex items-end justify-between'><div><span className='text-xs font-extrabold text-red-600 uppercase'>PILIHAN FAVORIT</span><h2 className='text-2xl sm:text-3xl font-black text-slate-900 mt-1'>Produk Jastip Terpopuler</h2></div><button onClick={() => setActiveTab('catalog')} className='text-sm font-bold text-red-600'>Lihat Semua Katalog →</button></div>
              <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                {products.filter((p: any) => p.featured !== false).slice(0, 4).map((p: any) => (
                  <div key={p.id} className='bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm flex flex-col'>
                    <div onClick={() => { setSelectedProduct(p); setActiveModalImageIdx(0); }} className='aspect-square bg-slate-100 overflow-hidden cursor-pointer relative'><img src={p.image} alt={p.name} className='w-full h-full object-cover' /><span className='absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-white/95'>{p.status}</span></div>
                    <div className='p-4 flex-1 flex flex-col justify-between space-y-3'><div><div className='text-[11px] font-bold text-rose-600'>{p.category}</div><h3 className='font-extrabold text-sm text-slate-900 line-clamp-2 mt-1'>{p.name}</h3></div><div className='pt-2 border-t border-slate-100 flex items-center justify-between'><span className='font-black text-sm'>Rp {Number(p.price || 0).toLocaleString('id-ID')}</span><button onClick={() => addToCart(p)} className='px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-bold'>+ Titip</button></div></div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
        {activeTab === 'catalog' && (
          <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8'>
            <div><h1 className='text-3xl font-black'>{settings.catalogTitle}</h1><p className='text-sm text-slate-600 mt-1'>{settings.catalogSubtitle}</p></div>
            <div className='flex flex-col md:flex-row gap-4 justify-between'><div className='flex flex-wrap gap-2'>{['Semua', ...categories].map((c: string) => <button key={c} onClick={() => setSelectedCategory(c)} className={selectedCategory === c ? 'px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold' : 'px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold'}>{c}</button>)}</div><div className='relative w-full md:w-72'><Search className='w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2' /><input type='text' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder='Cari produk...' className='w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs' /></div></div>
            <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>{filtered.map((p: any) => <div key={p.id} className='bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col'><div onClick={() => { setSelectedProduct(p); setActiveModalImageIdx(0); }} className='aspect-square bg-slate-100 overflow-hidden cursor-pointer'><img src={p.image} alt={p.name} className='w-full h-full object-cover' /></div><div className='p-4 flex-1 flex flex-col justify-between space-y-3'><div><div className='text-[11px] font-bold text-rose-600'>{p.category} • {p.status}</div><h3 className='font-extrabold text-sm mt-1'>{p.name}</h3><p className='text-xs text-slate-500 line-clamp-2 mt-1'>{p.description}</p></div><div className='pt-2 border-t border-slate-100 flex items-center justify-between'><span className='font-black text-sm'>Rp {Number(p.price || 0).toLocaleString('id-ID')}</span><div className='flex gap-1.5'><a href={'https://wa.me/' + waClean + '?text=' + encodeURIComponent('Halo Admin HAGO JP, mau tanya: ' + p.name)} target='_blank' rel='noreferrer' className='p-2 rounded-xl bg-emerald-50 text-emerald-700'><MessageCircle className='w-4 h-4' /></a><button onClick={() => addToCart(p)} className='px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-bold'>+ Keranjang</button></div></div></div></div>)}</div>
          </section>
        )}
        {activeTab === 'request' && (
          <section className='max-w-2xl mx-auto px-4 py-12 space-y-6'><div><h1 className='text-3xl font-black'>{settings.requestTitle}</h1><p className='text-sm text-slate-600 mt-1'>{settings.requestSubtitle}</p></div><form onSubmit={async (e) => { e.preventDefault(); const entry = { id: 'req-' + Date.now(), customerName: reqName, whatsapp: reqWa, itemName: reqItem, storeOrLink: reqStore, notes: reqNotes, image: reqImage, createdAt: new Date().toLocaleString('id-ID') }; setRequests((prev: any[]) => [entry, ...prev]); await postGas({ action: 'addRequest', data: entry }); const msg = 'Halo Admin HAGO JP! Request Barang:\nNama: ' + reqName + '\nWA: ' + (reqWa || '-') + '\nBarang: ' + reqItem + '\nToko/Link: ' + (reqStore || '-') + '\nCatatan: ' + (reqNotes || '-') + (reqImage && reqImage.startsWith('http') ? '\nFoto: ' + reqImage : ''); window.open('https://wa.me/' + waClean + '?text=' + encodeURIComponent(msg), '_blank'); setReqName(''); setReqWa(''); setReqItem(''); setReqStore(''); setReqNotes(''); setReqImage(''); }} className='bg-white rounded-3xl p-6 border border-slate-200 space-y-4'><input required value={reqName} onChange={(e) => setReqName(e.target.value)} placeholder='Nama Lengkap' className='w-full px-4 py-2.5 rounded-xl border text-sm' /><input value={reqWa} onChange={(e) => setReqWa(e.target.value)} placeholder='No. WhatsApp' className='w-full px-4 py-2.5 rounded-xl border text-sm' /><input required value={reqItem} onChange={(e) => setReqItem(e.target.value)} placeholder='Nama Barang / Varian' className='w-full px-4 py-2.5 rounded-xl border text-sm' /><input value={reqStore} onChange={(e) => setReqStore(e.target.value)} placeholder='Toko di Jepang / Link' className='w-full px-4 py-2.5 rounded-xl border text-sm' /><label className='px-4 py-2.5 rounded-xl bg-slate-100 cursor-pointer text-xs font-bold inline-flex items-center gap-2'><Upload className='w-4 h-4 text-red-600' /><span>Upload Foto Referensi</span><input type='file' accept='image/*' onChange={handleReqUpload} className='hidden' /></label>{reqImage && <img src={reqImage} alt='Ref' className='w-16 h-16 rounded-xl object-cover border' />}<textarea rows={3} value={reqNotes} onChange={(e) => setReqNotes(e.target.value)} placeholder='Catatan Tambahan' className='w-full px-4 py-2.5 rounded-xl border text-sm' /><button type='submit' className='w-full py-3.5 rounded-2xl bg-red-600 text-white font-bold text-sm flex items-center justify-center gap-2'><Send className='w-4 h-4' /><span>Kirim ke WhatsApp Admin</span></button></form></section>
        )}
        {activeTab === 'howto' && (<section className='max-w-5xl mx-auto px-4 py-12 space-y-6'><div><h1 className='text-3xl font-black'>{settings.howToTitle}</h1><p className='text-sm text-slate-600 mt-1'>{settings.howToSubtitle}</p></div><div className='grid sm:grid-cols-2 gap-6'>{[['01',settings.step1Title,settings.step1Desc],['02',settings.step2Title,settings.step2Desc],['03',settings.step3Title,settings.step3Desc],['04',settings.step4Title,settings.step4Desc]].map(([n,t,d]) => <div key={n} className='bg-white rounded-3xl p-6 border border-slate-200 space-y-2'><span className='px-3 py-1 rounded-xl bg-rose-50 text-red-600 text-xs font-black'>LANGKAH {n}</span><h3 className='text-lg font-extrabold'>{t}</h3><p className='text-sm text-slate-600'>{d}</p></div>)}</div></section>)}
        {activeTab === 'about' && (<section className='max-w-4xl mx-auto px-4 py-12 space-y-4'><h1 className='text-3xl font-black'>{settings.aboutTitle}</h1><div className='bg-white rounded-3xl p-6 border border-slate-200 space-y-3 text-sm text-slate-600 leading-relaxed'><p>{settings.aboutPara1}</p><p>{settings.aboutPara2}</p></div></section>)}
        {activeTab === 'admin' && (!isAdminLoggedIn ? (<div className='max-w-md mx-auto my-12 bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-4'><div className='text-center'><Lock className='w-8 h-8 text-red-600 mx-auto mb-2' /><h2 className='text-xl font-black'>Login Admin HAGO JP</h2></div><form onSubmit={(e) => { e.preventDefault(); if (loginUser.trim() === adminAccount.username && loginPass === adminAccount.password) { setIsAdminLoggedIn(true); setLoginPass(''); notify('Berhasil masuk!'); } else notify('Username atau password salah'); }} className='space-y-3'><input type='text' value={loginUser} onChange={(e) => setLoginUser(e.target.value)} placeholder='Username' className='w-full px-4 py-2.5 rounded-xl border text-sm' /><input type='password' value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder='Password' className='w-full px-4 py-2.5 rounded-xl border text-sm' /><button type='submit' className='w-full py-3 rounded-xl bg-red-600 text-white font-bold text-sm'>Masuk</button></form></div>) : (
          <section className='max-w-6xl mx-auto px-4 py-10 space-y-6'>
            <div className='bg-white rounded-3xl p-5 border border-slate-200 flex flex-wrap items-center justify-between gap-3'><div><h2 className='text-xl font-black'>Dashboard Admin</h2><p className='text-xs text-slate-500'>Status: {gasStatus}</p></div><div className='flex gap-2'><button onClick={saveAllSettings} className='px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5'><CheckCircle2 className='w-4 h-4' /><span>Simpan Semua Perubahan</span></button><button onClick={() => setIsAdminLoggedIn(false)} className='px-3.5 py-2.5 rounded-xl bg-slate-100 text-xs font-bold flex items-center gap-1.5'><LogOut className='w-4 h-4' /><span>Keluar</span></button></div></div>
            <div className='flex flex-wrap gap-2'>{[['products','Produk & Multi-Foto'],['categories','Kategori'],['requests','Request (' + requests.length + ')'],['content','Konten, WA & Info'],['account','Akun Admin'],['gas','GAS & ZIP']].map(([id,lbl]) => <button key={id} onClick={() => setAdminSubTab(id as any)} className={adminSubTab === id ? 'px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold' : 'px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold'}>{lbl}</button>)}</div>
            {adminSubTab === 'products' && (<div className='grid lg:grid-cols-12 gap-6'><form onSubmit={saveProdForm} className='lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 space-y-3 h-fit'><h3 className='font-extrabold text-base'>{editingProductId ? 'Edit Produk' : 'Tambah Produk'}</h3><input required value={prodName} onChange={(e) => setProdName(e.target.value)} placeholder='Nama Produk' className='w-full px-3.5 py-2.5 rounded-xl border text-sm' /><div className='grid grid-cols-2 gap-2'><select value={prodCategory} onChange={(e) => setProdCategory(e.target.value)} className='px-3 py-2.5 rounded-xl border text-xs font-bold bg-white'>{categories.map((c: string) => <option key={c} value={c}>{c}</option>)}</select><select value={prodStatus} onChange={(e) => setProdStatus(e.target.value as any)} className='px-3 py-2.5 rounded-xl border text-xs font-bold bg-white'><option value='Pre-Order'>Pre-Order</option><option value='Ready Stock'>Ready Stock</option><option value='Limited'>Limited</option></select></div><input type='number' required value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} placeholder='Harga (IDR)' className='w-full px-3.5 py-2.5 rounded-xl border text-sm' /><label className='w-full py-2.5 px-3 rounded-xl border-2 border-dashed border-slate-300 cursor-pointer flex items-center justify-center gap-2 text-xs font-bold'><Upload className='w-4 h-4 text-red-600' /><span>Upload Banyak Foto</span><input type='file' accept='image/*' multiple onChange={handleMultiUpload} className='hidden' /></label>{prodImages.length > 0 && <div className='grid grid-cols-4 gap-2'>{prodImages.map((img, i) => <div key={i} className='relative aspect-square rounded-xl overflow-hidden border'><img src={img} alt='' className='w-full h-full object-cover' /><button type='button' onClick={() => setProdImages((prev) => prev.filter((_, idx) => idx !== i))} className='absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px]'>×</button></div>)}</div>}<textarea rows={2} value={prodDesc} onChange={(e) => setProdDesc(e.target.value)} placeholder='Deskripsi' className='w-full px-3.5 py-2.5 rounded-xl border text-sm' /><label className='flex items-center gap-2 text-xs font-bold'><input type='checkbox' checked={prodFeatured} onChange={(e) => setProdFeatured(e.target.checked)} /><span>Tampilkan di Pilihan Favorit</span></label><button type='submit' className='w-full py-3 rounded-xl bg-red-600 text-white font-bold text-sm'>{editingProductId ? 'Update Produk' : 'Simpan Produk'}</button></form><div className='lg:col-span-7 space-y-3'>{products.map((p: any) => <div key={p.id} className='bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between gap-3'><div className='flex items-center gap-3 min-w-0'><img src={p.image} alt={p.name} className='w-14 h-14 rounded-xl object-cover shrink-0' /><div className='min-w-0'><div className='text-[11px] font-bold text-rose-600'>{p.category} • {p.status}</div><div className='font-extrabold text-sm truncate'>{p.name}</div><div className='text-xs text-slate-600'>Rp {Number(p.price || 0).toLocaleString('id-ID')} • {(p.images && p.images.length) || 1} foto</div></div></div><div className='flex gap-1.5'><button onClick={() => { setEditingProductId(p.id); setProdName(p.name); setProdCategory(p.category); setProdPrice(String(p.price)); setProdStatus(p.status); setProdImages(Array.isArray(p.images) && p.images.length ? p.images : p.image ? [p.image] : []); setProdDesc(p.description || ''); setProdFeatured(p.featured !== false); }} className='p-2 rounded-xl bg-slate-100'><Edit3 className='w-4 h-4' /></button><button onClick={async () => { setProducts((prev: any[]) => prev.filter((x) => x.id !== p.id)); await postGas({ action: 'deleteProduct', id: p.id }); }} className='p-2 rounded-xl bg-rose-50 text-rose-600'><Trash2 className='w-4 h-4' /></button></div></div>)}</div></div>)}
            {adminSubTab === 'categories' && (<div className='max-w-lg bg-white rounded-3xl p-6 border border-slate-200 space-y-3'><h3 className='font-extrabold'>Kelola Kategori</h3><div className='flex gap-2'><input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder='Kategori baru...' className='flex-1 px-3 py-2 rounded-xl border text-sm' /><button type='button' onClick={() => { if (newCategoryName.trim()) { setCategories((prev) => [...prev, newCategoryName.trim()]); setNewCategoryName(''); } }} className='px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold'>Tambah</button></div><div className='space-y-2'>{categories.map((c: string, i: number) => <div key={i} className='flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border text-xs font-bold'><span>{c}</span><button onClick={() => setCategories((prev) => prev.filter((_, idx) => idx !== i))} className='text-rose-600'>Hapus</button></div>)}</div></div>)}
            {adminSubTab === 'requests' && (<div className='space-y-3'>{requests.length === 0 ? <div className='bg-white rounded-3xl p-8 border text-center text-xs text-slate-500'>Belum ada request masuk.</div> : requests.map((r: any) => <div key={r.id} className='bg-white rounded-2xl p-4 border flex items-start justify-between gap-3'><div className='space-y-1'><div className='text-[11px] text-slate-400'>{r.createdAt}</div><div className='font-extrabold text-sm'>{r.itemName}</div><div className='text-xs text-slate-600'>Pemesan: {r.customerName} ({r.whatsapp || '-'})</div>{r.notes && <div className='text-xs text-slate-500'>{r.notes}</div>}</div>{r.image && <img src={r.image} alt='' className='w-16 h-16 rounded-xl object-cover border' />}</div>)}</div>)}
            {adminSubTab === 'content' && (<div className='bg-white rounded-3xl p-6 border border-slate-200 space-y-4'><div className='grid sm:grid-cols-2 gap-3'><div><label className='block text-xs font-bold mb-1'>Nomor WhatsApp</label><input value={settings.waNumber} onChange={(e) => setSettings({ ...settings, waNumber: e.target.value })} className='w-full px-3 py-2 rounded-xl border text-sm font-bold' /></div><div><label className='block text-xs font-bold mb-1'>Banner Pengumuman Atas</label><input value={settings.topBannerText} onChange={(e) => setSettings({ ...settings, topBannerText: e.target.value })} className='w-full px-3 py-2 rounded-xl border text-sm' /></div></div><div className='grid sm:grid-cols-3 gap-3'><input value={settings.flightInfo} onChange={(e) => setSettings({ ...settings, flightInfo: e.target.value })} placeholder='Jadwal Terbang' className='px-3 py-2 rounded-xl border text-xs' /><input value={settings.rateInfo} onChange={(e) => setSettings({ ...settings, rateInfo: e.target.value })} placeholder='Kurs Jastip' className='px-3 py-2 rounded-xl border text-xs' /><input value={settings.guaranteeInfo} onChange={(e) => setSettings({ ...settings, guaranteeInfo: e.target.value })} placeholder='Jaminan Produk' className='px-3 py-2 rounded-xl border text-xs' /></div><input value={settings.heroTitle} onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })} placeholder='Judul Hero' className='w-full px-3 py-2 rounded-xl border text-sm font-bold' /><textarea rows={2} value={settings.heroSubtitle} onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })} placeholder='Subjudul Hero' className='w-full px-3 py-2 rounded-xl border text-sm' /><div className='grid sm:grid-cols-3 gap-3'><input value={settings.heroImage} onChange={(e) => setSettings({ ...settings, heroImage: e.target.value })} placeholder='URL Gambar Hero (kosong = Fuji)' className='px-3 py-2 rounded-xl border text-xs' /><input value={settings.heroCaptionLeft} onChange={(e) => setSettings({ ...settings, heroCaptionLeft: e.target.value })} placeholder='Caption Kiri' className='px-3 py-2 rounded-xl border text-xs' /><input value={settings.heroCaptionRight} onChange={(e) => setSettings({ ...settings, heroCaptionRight: e.target.value })} placeholder='Caption Kanan' className='px-3 py-2 rounded-xl border text-xs' /></div><button onClick={saveAllSettings} className='px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold'>Simpan Semua Perubahan</button></div>)}
            {adminSubTab === 'account' && (<form onSubmit={async (e) => { e.preventDefault(); if (currentPassInput !== adminAccount.password) { notify('Password saat ini salah'); return; } const nextAcc = { username: newAdminUser.trim() || 'admin', password: newAdminPass || adminAccount.password }; setAdminAccount(nextAcc); setCurrentPassInput(''); setNewAdminPass(''); await postGas({ action: 'updateAdminAccount', account: nextAcc }); notify('Akun admin tersimpan!'); }} className='max-w-md bg-white rounded-3xl p-6 border border-slate-200 space-y-3'><h3 className='font-extrabold'>Ubah Akun Admin</h3><input type='password' required value={currentPassInput} onChange={(e) => setCurrentPassInput(e.target.value)} placeholder='Password Saat Ini' className='w-full px-3 py-2 rounded-xl border text-sm' /><input required value={newAdminUser} onChange={(e) => setNewAdminUser(e.target.value)} placeholder='Username Baru' className='w-full px-3 py-2 rounded-xl border text-sm' /><input type='password' required value={newAdminPass} onChange={(e) => setNewAdminPass(e.target.value)} placeholder='Password Baru' className='w-full px-3 py-2 rounded-xl border text-sm' /><button type='submit' className='w-full py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold'>Simpan Akun</button></form>)}
            {adminSubTab === 'gas' && (<div className='bg-white rounded-3xl p-6 border border-slate-200 space-y-3'><h3 className='font-extrabold'>URL Google Apps Script (/exec)</h3><div className='flex gap-2'><input value={gasUrl} onChange={(e) => setGasUrl(e.target.value)} placeholder='https://script.google.com/macros/s/.../exec' className='flex-1 px-3 py-2 rounded-xl border text-xs font-mono' /><button onClick={() => fetchLive(false)} className='px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1'><RefreshCw className='w-3.5 h-3.5' /><span>Tes & Tarik Data</span></button></div></div>)}
          </section>
        ))}
      </main>
      <footer className='bg-white border-t border-slate-200 py-8 mt-auto'><div className='max-w-7xl mx-auto px-4 flex items-center justify-between text-xs text-slate-500'><div>© {new Date().getFullYear()} <strong>HAGO JP</strong></div><div className='flex items-center gap-3'><a href={'https://wa.me/' + waClean} target='_blank' rel='noreferrer' className='font-bold text-emerald-700'>Chat WhatsApp Admin</a><button onClick={() => setActiveTab('admin')} title='Admin' className='p-1.5 text-slate-300 hover:text-slate-600'><Lock className='w-3.5 h-3.5' /></button></div></div></footer>
      {selectedProduct && <div className='fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4'><div className='bg-white rounded-3xl max-w-xl w-full p-6 space-y-4'><div className='flex justify-between items-start'><h3 className='font-black text-lg'>{selectedProduct.name}</h3><button onClick={() => setSelectedProduct(null)}><X className='w-5 h-5' /></button></div><img src={(selectedProduct.images && selectedProduct.images[activeModalImageIdx]) || selectedProduct.image} alt='' className='w-full aspect-square object-cover rounded-2xl' />{selectedProduct.images && selectedProduct.images.length > 1 && <div className='flex gap-2'>{selectedProduct.images.map((im: string, idx: number) => <button key={idx} onClick={() => setActiveModalImageIdx(idx)} className='w-12 h-12 rounded-xl overflow-hidden border'><img src={im} alt='' className='w-full h-full object-cover' /></button>)}</div>}<p className='text-xs text-slate-600'>{selectedProduct.description}</p><div className='flex items-center justify-between'><span className='font-black text-base'>Rp {Number(selectedProduct.price || 0).toLocaleString('id-ID')}</span><button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className='px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold'>+ Masuk Keranjang</button></div></div></div>}
      {cartOpen && <div className='fixed inset-0 z-50 bg-black/50 flex justify-end'><div className='bg-white w-full max-w-md h-full p-6 flex flex-col justify-between'><div className='space-y-3 overflow-y-auto'><div className='flex justify-between items-center'><h3 className='font-black text-lg'>Keranjang ({cartCount})</h3><button onClick={() => setCartOpen(false)}><X className='w-5 h-5' /></button></div>{cart.map(({ product, quantity }) => <div key={product.id} className='flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border'><img src={product.image} alt='' className='w-12 h-12 rounded-xl object-cover' /><div className='flex-1 min-w-0'><div className='text-xs font-bold truncate'>{product.name}</div><div className='text-xs font-black text-red-600'>Rp {(Number(product.price || 0) * quantity).toLocaleString('id-ID')}</div></div><div className='flex items-center gap-1.5'><button onClick={() => setCart((prev) => prev.map((x) => x.product.id === product.id ? { ...x, quantity: x.quantity - 1 } : x).filter((x) => x.quantity > 0))} className='w-6 h-6 rounded bg-white border'><Minus className='w-3 h-3 mx-auto' /></button><span className='text-xs font-bold'>{quantity}</span><button onClick={() => setCart((prev) => prev.map((x) => x.product.id === product.id ? { ...x, quantity: x.quantity + 1 } : x))} className='w-6 h-6 rounded bg-white border'><Plus className='w-3 h-3 mx-auto' /></button></div></div>)}</div><div className='pt-4 border-t space-y-3'><div className='flex justify-between font-black'><span>Total</span><span>Rp {cartTotal.toLocaleString('id-ID')}</span></div><button onClick={() => { const lines = cart.map((i) => '- ' + i.product.name + ' (' + i.quantity + 'x)').join('\n'); window.open('https://wa.me/' + waClean + '?text=' + encodeURIComponent('Halo Admin HAGO JP! Order:\n' + lines + '\nTotal: Rp ' + cartTotal.toLocaleString('id-ID')), '_blank'); }} className='w-full py-3 rounded-2xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-2'><MessageCircle className='w-4 h-4' /><span>Checkout WhatsApp</span></button></div></div></div>}
    </div>
  );
}
export default App;