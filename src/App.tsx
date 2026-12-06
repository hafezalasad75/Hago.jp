import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  Plus,
  Minus,
  Trash2,
  Edit3,
  Lock,
  Unlock,
  CheckCircle2,
  Plane,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  ExternalLink,
  X,
  Menu,
  Code2,
  Download,
  Copy,
  Check,
  Save,
  Settings,
  Package,
  Layers,
  Inbox,
  UserCog,
  ArrowUpDown,
  MapPin,
  Clock,
  Send
} from 'lucide-react';

const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyT12PmJ1ONDDfA8TcfDtEWoPUs6GK1DQMl-7MB9jKYPACnzV5IiEd3hxEVVr2_diuWDg/exec";

type PageKey = 'home' | 'katalog' | 'request' | 'cara-order' | 'tentang';
type AdminTabKey = 'products' | 'categories' | 'requests' | 'content' | 'account' | 'code';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'Ready Stock' | 'Pre-Order' | 'Limited';
  image: string;
  images?: string[];
  description: string;
  popular?: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface RequestItem {
  id: string;
  customerName: string;
  whatsapp: string;
  itemName: string;
  category: string;
  productLink: string;
  quantity: number;
  notes: string;
  image?: string;
  createdAt: string;
}

interface OrderStep {
  number: string;
  title: string;
  desc: string;
}

interface WebsiteSettings {
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  accentColor: string;
  promoBanner: string;
  gasUrl: string;
  flightScheduleLabel: string;
  flightScheduleValue: string;
  exchangeRateLabel: string;
  exchangeRateValue: string;
  guaranteeLabel: string;
  guaranteeValue: string;
  pages: {
    homeTitle: string;
    homeSubtitle: string;
    catalogTitle: string;
    catalogSubtitle: string;
    requestTitle: string;
    requestSubtitle: string;
    orderTitle: string;
    orderSubtitle: string;
    orderSteps: OrderStep[];
    aboutTitle: string;
    aboutParagraph1: string;
    aboutParagraph2: string;
  };
}

interface AdminAccount {
  username: string;
  password: string;
}

const DEFAULT_CATEGORIES = [
  "Fashion",
  "Skincare",
  "Kosmetik",
  "Snack Jepang",
  "Anime",
  "Figure",
  "Elektronik",
  "Aksesoris"
];
const INITIAL_PRODUCTS: Product[] = [
  {
    "id": "PRD-101",
    "name": "Anessa Perfect UV Sunscreen Skincare Milk (60ml)",
    "category": "Skincare",
    "status": "Ready Stock",
    "description": "Sunscreen favorit Jepang dengan perlindungan UV tinggi, tekstur ringan, dan tahan air serta keringat.",
    "price": 0,
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
    ]
  }
];
const INITIAL_SETTINGS: WebsiteSettings = {
  "brandName": "HAGO JP",
  "tagline": "YOUR PERSONAL SHOPPING PARTNER",
  "whatsappNumber": "6289638452981",
  "accentColor": "#D91A1A",
  "promoBanner": "JP OPEN TRIP TOKYO – OSAKA! Close PO: 12 Des • Estimasi Tiba Indo: 18 Des • Jaminan 100% Original Jepang",
  "gasUrl": "https://script.google.com/macros/s/AKfycbyT12PmJ1ONDDfA8TcfDtEWoPUs6GK1DQMl-7MB9jKYPACnzV5IiEd3hxEVVr2_diuWDg/exec",
  "flightScheduleLabel": "Jadwal Terbang",
  "flightScheduleValue": "Tiap Jumat (Tokyo → Jakarta)",
  "exchangeRateLabel": "Kurs Jastip",
  "exchangeRateValue": "Rp 112 / ¥1 (All-in Tax Free)",
  "guaranteeLabel": "Jaminan Produk",
  "guaranteeValue": "100% Original & Struk Toko Resmi",
  "pages": {
    "homeTitle": "Belanja Langsung dari Jepang Tanpa Ribet.",
    "homeSubtitle": "Tim kami berbelanja langsung di toko resmi Tokyo, Shibuya, Akihabara, hingga Osaka—membawakan produk pilihan Anda dengan aman dan transparan sampai Indonesia.",
    "catalogTitle": "Katalog Produk Jastip",
    "catalogSubtitle": "Pilihan kurasi produk terbaik dari Jepang yang siap dipesan atau sudah tersedia ready stock.",
    "requestTitle": "Request Barang Custom dari Jepang",
    "requestSubtitle": "Tidak menemukan barang incaran di katalog? Isi detail produknya dan langsung kirim ke WhatsApp Admin HAGO JP.",
    "orderTitle": "Alur Pemesanan Jastip Jepang – Indonesia",
    "orderSubtitle": "Proses sederhana, jelas, dan terpantau dari pembelian di Jepang hingga paket diterima di rumah Anda.",
    "orderSteps": [
      {
        "number": "01",
        "title": "Pilih Produk atau Kirim Request",
        "desc": "Masukkan produk ke keranjang atau isi formulir request barang impian Anda, lalu kirim otomatis ke WhatsApp Admin."
      },
      {
        "number": "02",
        "title": "Konfirmasi Harga & Ketersediaan",
        "desc": "Admin HAGO JP akan mengecek ketersediaan stok di toko Jepang dan mengirimkan rincian harga transparan."
      },
      {
        "number": "03",
        "title": "Pembayaran & Pembelian di Jepang",
        "desc": "Setelah pembayaran dikonfirmasi, tim personal shopper kami membeli langsung barang Anda beserta bukti struk."
      },
      {
        "number": "04",
        "title": "Pengiriman Jepang – Indonesia",
        "desc": "Barang dikemas aman, diterbangkan sesuai jadwal, dan diteruskan ke alamat Anda di seluruh Indonesia."
      }
    ],
    "aboutTitle": "Tentang HAGO JP",
    "aboutParagraph1": "HAGO JP hadir sebagai personal shopping partner terpercaya untuk membantu Anda mendapatkan produk asli Jepang—mulai dari skincare, kosmetik, snack, fashion, figure anime, hingga elektronik dan aksesoris.",
    "aboutParagraph2": "Kami mengutamakan kejujuran, keaslian produk, pengemasan rapi, serta komunikasi yang cepat agar pengalaman jastip Anda terasa seperti berbelanja langsung di Jepang."
  }
};
const DEFAULT_ADMIN_ACCOUNT: AdminAccount = {
  "username": "admin",
  "password": "japan2026"
};
const GOOGLE_APPS_SCRIPT_CODE = "const SPREADSHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();\n\nfunction doGet(e) {\n  const action = (e && e.parameter && e.parameter.action) || 'getAll';\n  if (action === 'getProducts') {\n    return jsonResponse({ products: readSheetObjects('Products') });\n  }\n  if (action === 'getRequests') {\n    return jsonResponse({ requests: readSheetObjects('Requests') });\n  }\n  if (action === 'getAll') {\n    const configRaw = readKeyValue('Settings', 'config');\n    const catsRaw = readKeyValue('Settings', 'categories');\n    return jsonResponse({\n      products: readSheetObjects('Products'),\n      requests: readSheetObjects('Requests'),\n      settings: configRaw ? JSON.parse(configRaw) : null,\n      categories: catsRaw ? JSON.parse(catsRaw) : null\n    });\n  }\n  return jsonResponse({ status: 'ok', message: 'HAGO JP API Ready' });\n}\n\nfunction doPost(e) {\n  try {\n    const rawContents = (e && e.postData && e.postData.contents) || '{}';\n    const body = JSON.parse(rawContents);\n    const action = body.action || '';\n\n    if ((action === 'addProduct' || action === 'updateProduct') && body.data) {\n      upsertObjectToSheet('Products', body.data);\n      return jsonResponse({ success: true, id: body.data.id });\n    }\n    if (action === 'deleteProduct' && body.id) {\n      deleteRowById('Products', body.id);\n      return jsonResponse({ success: true, id: body.id });\n    }\n    if (action === 'addRequest' && body.data) {\n      upsertObjectToSheet('Requests', body.data);\n      return jsonResponse({ success: true, id: body.data.id });\n    }\n    if (action === 'saveCategories' && Array.isArray(body.categories)) {\n      upsertKeyValue('Settings', 'categories', JSON.stringify(body.categories));\n      return jsonResponse({ success: true });\n    }\n    if (action === 'saveSettings') {\n      if (body.settings) {\n        upsertKeyValue('Settings', 'config', JSON.stringify(body.settings));\n      }\n      if (Array.isArray(body.categories)) {\n        upsertKeyValue('Settings', 'categories', JSON.stringify(body.categories));\n      }\n      return jsonResponse({ success: true });\n    }\n    return jsonResponse({ success: true, action: action });\n  } catch (err) {\n    return jsonResponse({ success: false, error: err.message });\n  }\n}\n\nfunction getOrCreateSheet(name, headers) {\n  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);\n  let sheet = ss.getSheetByName(name);\n  if (!sheet) {\n    sheet = ss.insertSheet(name);\n    if (headers && headers.length) sheet.appendRow(headers);\n  }\n  return sheet;\n}\n\nfunction readSheetObjects(name) {\n  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  if (values.length <= 1) return [];\n  return values.slice(1).map((row) => {\n    try {\n      return JSON.parse(row[1]);\n    } catch (_) {\n      return { id: row[0] };\n    }\n  });\n}\n\nfunction upsertObjectToSheet(name, obj) {\n  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);\n  const id = String(obj.id || Utilities.getUuid());\n  obj.id = id;\n  const serialized = JSON.stringify(obj);\n  const values = sheet.getDataRange().getValues();\n  for (let i = 1; i < values.length; i++) {\n    if (String(values[i][0]) === id) {\n      sheet.getRange(i + 1, 2, 1, 2).setValues([[serialized, new Date()]]);\n      return;\n    }\n  }\n  sheet.appendRow([id, serialized, new Date()]);\n}\n\nfunction deleteRowById(name, id) {\n  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  for (let i = values.length - 1; i >= 1; i--) {\n    if (String(values[i][0]) === String(id)) {\n      sheet.deleteRow(i + 1);\n    }\n  }\n}\n\nfunction readKeyValue(name, key) {\n  const sheet = getOrCreateSheet(name, ['key', 'value', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  for (let i = 1; i < values.length; i++) {\n    if (String(values[i][0]) === String(key)) {\n      return String(values[i][1] || '');\n    }\n  }\n  return '';\n}\n\nfunction upsertKeyValue(name, key, val) {\n  const sheet = getOrCreateSheet(name, ['key', 'value', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  for (let i = 1; i < values.length; i++) {\n    if (String(values[i][0]) === String(key)) {\n      sheet.getRange(i + 1, 2, 1, 2).setValues([[val, new Date()]]);\n      return;\n    }\n  }\n  sheet.appendRow([key, val, new Date()]);\n}\n\nfunction jsonResponse(payload) {\n  return ContentService.createTextOutput(JSON.stringify(payload))\n    .setMimeType(ContentService.MimeType.JSON);\n}";

const HagoLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className='flex items-center gap-3 select-none'>
    <svg viewBox='0 0 240 165' className={compact ? 'h-10 w-auto' : 'h-12 sm:h-14 w-auto'} aria-label='Logo HAGO JP'>
      <circle cx='148' cy='62' r='46' fill='#D91A1A' />
      <text x='10' y='74' fill='#1E1E1E' fontSize='62' fontWeight='900' letterSpacing='-3' fontFamily='system-ui, -apple-system, sans-serif'>HA</text>
      <text x='10' y='138' fill='#1E1E1E' fontSize='64' fontWeight='900' letterSpacing='-3' fontFamily='system-ui, -apple-system, sans-serif'>GO</text>
      <g fill='#1E1E1E'>
        <rect x='147' y='28' width='2' height='14' />
        <path d='M132 45 L148 40 L164 45 L161 48 L135 48 Z' />
        <path d='M128 55 L148 50 L168 55 L164 58 L132 58 Z' />
        <path d='M124 65 L148 60 L172 65 L167 68 L129 68 Z' />
        <path d='M120 75 L148 70 L176 75 L170 78 L126 78 Z' />
        <path d='M116 85 L148 80 L180 85 L173 88 L123 88 Z' />
        <rect x='131' y='88' width='34' height='14' rx='1' />
      </g>
      <text x='130' y='138' fill='#1E1E1E' fontSize='36' fontWeight='900' letterSpacing='-1' fontFamily='system-ui, -apple-system, sans-serif'>JP</text>
    </svg>
    <div className='hidden sm:block border-l border-stone-200 pl-3'>
      <div className='font-black tracking-tight text-lg leading-none text-[#1E1E1E]'>HAGO <span className='text-[#D91A1A]'>JP</span></div>
      <div className='text-[10px] font-bold tracking-[0.14em] text-stone-500 mt-1 uppercase'>YOUR PERSONAL SHOPPING PARTNER</div>
    </div>
  </div>
);

const JapanHeroIllustration: React.FC<{ accentColor: string }> = ({ accentColor }) => (
  <div className='relative rounded-3xl bg-white border border-stone-200/90 shadow-lg p-6 overflow-hidden'>
    <svg viewBox='0 0 420 260' className='w-full h-auto' role='img' aria-label='Ilustrasi Gunung Fuji, Gerbang Torii, dan Sakura'>
      <defs><linearGradient id='skyGrad' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stopColor='#FFF5F7' /><stop offset='100%' stopColor='#FFFFFF' /></linearGradient></defs>
      <rect width='420' height='260' rx='20' fill='url(#skyGrad)' />
      <circle cx='310' cy='78' r='44' fill={accentColor} opacity='0.92' />
      <path d='M35 62 Q50 48 68 58 Q84 46 100 62 L112 62 L112 68 L30 68 Z' fill='#F3EFEA' />
      <path d='M55 210 L185 82 L315 210 Z' fill='#232323' />
      <path d='M185 82 L145 122 L162 130 L176 121 L185 132 L195 121 L210 130 L225 122 Z' fill='#FFFFFF' />
      <g fill={accentColor}><path d='M275 135 Q325 126 375 135 L370 144 Q325 137 280 144 Z' /><rect x='285' y='148' width='80' height='7' rx='2' /><rect x='297' y='142' width='9' height='68' /><rect x='344' y='142' width='9' height='68' /></g>
      <rect x='0' y='210' width='420' height='50' fill='#FAF8F5' /><line x1='0' y1='210' x2='420' y2='210' stroke='#E7E5E4' strokeWidth='2' />
      <circle cx='90' cy='105' r='5' fill='#FFB7C5' /><circle cx='118' cy='84' r='4' fill='#FF9EB5' /><circle cx='242' cy='64' r='4.5' fill='#FFB7C5' /><circle cx='382' cy='96' r='5' fill='#FFB7C5' />
    </svg>
    <div className='mt-3 flex items-center justify-between text-xs text-stone-500'><span className='font-semibold text-[#1E1E1E]'>Tokyo • Shibuya • Akihabara • Osaka</span><span className='font-medium text-[#D91A1A]'>Personal Shopping Partner</span></div>
  </div>
);

export function App() {
  const [activePage, setActivePage] = useState<PageKey>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => setToastMessage(msg);
  useEffect(() => { if (!toastMessage) return; const timer = setTimeout(() => setToastMessage(null), 3200); return () => clearTimeout(timer); }, [toastMessage]);
  const [settings, setSettings] = useState<WebsiteSettings>(() => { try { const saved = localStorage.getItem('hago_jp_settings_v1'); if (saved) { const parsed = JSON.parse(saved); return { ...INITIAL_SETTINGS, ...parsed, gasUrl: parsed.gasUrl || GAS_WEB_APP_URL, pages: { ...INITIAL_SETTINGS.pages, ...(parsed.pages || {}), orderSteps: parsed.pages?.orderSteps || INITIAL_SETTINGS.pages.orderSteps } }; } } catch {} return INITIAL_SETTINGS; });
  const [adminAccount, setAdminAccount] = useState<AdminAccount>(() => { try { const saved = localStorage.getItem('hago_jp_admin_account_v1'); if (saved) return { ...DEFAULT_ADMIN_ACCOUNT, ...JSON.parse(saved) }; } catch {} return DEFAULT_ADMIN_ACCOUNT; });
  const [products, setProducts] = useState<Product[]>(() => { try { const saved = localStorage.getItem('hago_jp_products_v1'); if (saved) { const parsed = JSON.parse(saved); if (Array.isArray(parsed) && parsed.length > 0) return parsed; } } catch {} return INITIAL_PRODUCTS; });
  const [categories, setCategories] = useState<string[]>(() => { try { const saved = localStorage.getItem('hago_jp_categories_v1'); if (saved) { const parsed = JSON.parse(saved); if (Array.isArray(parsed) && parsed.length > 0) return parsed; } } catch {} return DEFAULT_CATEGORIES; });
  const [requests, setRequests] = useState<RequestItem[]>(() => { try { const saved = localStorage.getItem('hago_jp_requests_v1'); if (saved) return JSON.parse(saved); } catch {} return []; });
  useEffect(() => { try { localStorage.setItem('hago_jp_settings_v1', JSON.stringify(settings)); } catch {} }, [settings]);
  useEffect(() => { try { localStorage.setItem('hago_jp_admin_account_v1', JSON.stringify(adminAccount)); } catch {} }, [adminAccount]);
  useEffect(() => { try { localStorage.setItem('hago_jp_products_v1', JSON.stringify(products)); } catch {} }, [products]);
  useEffect(() => { try { localStorage.setItem('hago_jp_categories_v1', JSON.stringify(categories)); } catch {} }, [categories]);
  useEffect(() => { try { localStorage.setItem('hago_jp_requests_v1', JSON.stringify(requests)); } catch {} }, [requests]);
  const syncToGoogleSheets = async (payload: Record<string, unknown>) => { const targetUrl = (settings.gasUrl || GAS_WEB_APP_URL).trim(); if (!targetUrl) return; try { await fetch(targetUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }); } catch {} };
  useEffect(() => { const targetUrl = (settings.gasUrl || GAS_WEB_APP_URL).trim(); if (!targetUrl) return; let cancelled = false; const sep = targetUrl.includes('?') ? '&' : '?'; fetch(`${targetUrl}${sep}action=getAll&_t=${Date.now()}`, { cache: 'no-store' }).then((res) => (res.ok ? res.json() : null)).then((data) => { if (cancelled || !data) return; const remoteList = Array.isArray(data) ? data : data.products; if (Array.isArray(remoteList) && remoteList.length > 0) { setProducts((prev) => { const localMap = new Map<string, Product>(prev.map((item) => [item.id, item])); return remoteList.map((item: Product): Product => { const localMatch = localMap.get(item.id); const parsedImages = Array.isArray(item.images) && item.images.length > 0 ? item.images : localMatch?.images || (item.image ? [item.image] : []); return { ...item, name: item.name || localMatch?.name || 'Produk Jepang', category: item.category || localMatch?.category || 'Skincare', status: item.status || localMatch?.status || 'Pre-Order', description: item.description || localMatch?.description || '', price: Number(item.price) || 0, image: item.image || parsedImages[0] || '', images: parsedImages }; }); }); } if (data.settings && typeof data.settings === 'object') { setSettings((prev) => ({ ...prev, ...data.settings, whatsappNumber: (data.settings.whatsappNumber && String(data.settings.whatsappNumber).trim()) || prev.whatsappNumber, gasUrl: data.settings.gasUrl || prev.gasUrl || GAS_WEB_APP_URL, pages: { ...prev.pages, ...(data.settings.pages || {}), orderSteps: data.settings.pages?.orderSteps || prev.pages.orderSteps } })); } if (Array.isArray(data.categories) && data.categories.length > 0) setCategories(data.categories); if (Array.isArray(data.requests)) setRequests(data.requests); }).catch(() => {}); return () => { cancelled = true; }; }, [settings.gasUrl]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const filteredProducts = useMemo(() => { const list = products.filter((p) => { const matchCat = selectedCategory === 'Semua' || p.category === selectedCategory; const q = searchQuery.trim().toLowerCase(); const matchQuery = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q); return matchCat && matchQuery; }); if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price); if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price); return list; }, [products, selectedCategory, searchQuery, sortBy]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeDetailImage, setActiveDetailImage] = useState<string>('');
  useEffect(() => { if (selectedProduct) setActiveDetailImage((selectedProduct.images && selectedProduct.images[0]) || selectedProduct.image); }, [selectedProduct]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerNotes, setBuyerNotes] = useState('');
  const addToCart = (product: Product, qty = 1) => { setCart((prev) => { const existingIndex = prev.findIndex((item) => item.product.id === product.id); if (existingIndex > -1) { const next = [...prev]; next[existingIndex] = { ...next[existingIndex], quantity: next[existingIndex].quantity + qty }; return next; } return [...prev, { product, quantity: qty }]; }); showToast(`"${product.name}" ditambahkan ke keranjang!`); };
  const updateCartQty = (productId: string, delta: number) => setCart((prev) => prev.map((item) => item.product.id === productId ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item).filter((item) => item.quantity > 0));
  const removeFromCart = (productId: string) => setCart((prev) => prev.filter((item) => item.product.id !== productId));
  const totalCartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const totalCartPrice = useMemo(() => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [cart]);
  const formatRupiah = (amount: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  const cleanWaNumber = (raw: string) => { let digits = String(raw || '').replace(/\D/g, ''); if (!digits) return '6281234567890'; if (digits.startsWith('0')) digits = '62' + digits.slice(1); return digits; };
  const handleOrderSingleProductWA = (product: Product) => { const wa = cleanWaNumber(settings.whatsappNumber); const text = [`Halo *${settings.brandName}*, saya ingin memesan produk berikut:`, `• Nama Produk: *${product.name}*`, `• Kategori: ${product.category}`, `• Harga Estimasi: ${formatRupiah(product.price)}`, `• Status: ${product.status}`, 'Mohon info ketersediaan dan detail pembayarannya.'].join('\n'); window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer'); };
  const handleCheckoutCartWA = (e: React.FormEvent) => { e.preventDefault(); if (cart.length === 0) return; const wa = cleanWaNumber(settings.whatsappNumber); const itemLines = cart.map((item, i) => `${i + 1}. *${item.product.name}* (${item.quantity}x) — ${formatRupiah(item.product.price * item.quantity)}`); const text = [`Halo *${settings.brandName}*, saya ingin checkout pesanan jastip:`, buyerName.trim() ? `• Nama: *${buyerName.trim()}*` : null, '• Daftar Barang:', ...itemLines, `• Total Estimasi: *${formatRupiah(totalCartPrice)}*`, buyerNotes.trim() ? `• Catatan: ${buyerNotes.trim()}` : null, 'Mohon konfirmasi pesanan saya ya.'].filter(Boolean).join('\n'); window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer'); showToast('Membuka WhatsApp untuk checkout keranjang...'); };
  const [reqForm, setReqForm] = useState({ customerName: '', whatsapp: '', itemName: '', category: 'Skincare', productLink: '', quantity: 1, notes: '', image: '' });
  const handleRequestImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onloadend = () => { setReqForm((prev) => ({ ...prev, image: reader.result as string })); showToast('Foto referensi request berhasil dilampirkan.'); }; reader.readAsDataURL(file); };
  const handleRequestSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!reqForm.itemName.trim()) { showToast('Silakan isi nama barang yang ingin di-request.'); return; } const newReq: RequestItem = { id: `REQ-${Date.now().toString().slice(-5)}`, customerName: reqForm.customerName.trim() || 'Pelanggan', whatsapp: reqForm.whatsapp.trim() || '-', itemName: reqForm.itemName.trim(), category: reqForm.category, productLink: reqForm.productLink.trim(), quantity: Math.max(1, Number(reqForm.quantity) || 1), notes: reqForm.notes.trim(), image: reqForm.image, createdAt: new Date().toLocaleString('id-ID') }; setRequests((prev) => [newReq, ...prev]); syncToGoogleSheets({ action: 'addRequest', data: newReq }); const wa = cleanWaNumber(settings.whatsappNumber); const lines = [`Halo *${settings.brandName}*, saya ingin *REQUEST BARANG JEPANG*:`, `• Nama: *${newReq.customerName}*`, newReq.whatsapp !== '-' ? `• No. WA: ${newReq.whatsapp}` : null, `• Nama Barang: *${newReq.itemName}*`, `• Kategori: ${newReq.category}`, `• Jumlah: ${newReq.quantity}`, newReq.productLink ? `• Link Produk: ${newReq.productLink}` : null, newReq.notes ? `• Catatan: ${newReq.notes}` : null, newReq.image ? '• Lampiran Foto: Ada (akan saya kirimkan di chat ini)' : null].filter(Boolean).join('\n'); window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines)}`, '_blank', 'noopener,noreferrer'); showToast('Request dikirim ke WhatsApp Admin & dicatat!'); };
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginInput, setLoginInput] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [adminTab, setAdminTab] = useState<AdminTabKey>('products');
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<{ name: string; category: string; price: number; status: 'Ready Stock' | 'Pre-Order' | 'Limited'; image: string; images: string[]; description: string; popular: boolean }>({ name: '', category: 'Skincare', price: 0, status: 'Pre-Order', image: '', images: [], description: '', popular: false });
  const handleMultiProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => { const files = Array.from(e.target.files || []); if (files.length === 0) return; Promise.all(files.map((file) => new Promise<string>((resolve) => { const reader = new FileReader(); reader.onloadend = () => resolve(reader.result as string); reader.readAsDataURL(file); }))).then((loadedImages) => { setProductForm((prev) => { const merged = [...prev.images, ...loadedImages]; return { ...prev, images: merged, image: prev.image || merged[0] || '' }; }); showToast(`${loadedImages.length} foto produk berhasil ditambahkan!`); }); e.target.value = ''; };
  const handleRemoveProductImage = (indexToRemove: number) => setProductForm((prev) => { const nextImages = prev.images.filter((_, idx) => idx !== indexToRemove); return { ...prev, images: nextImages, image: nextImages[0] || '' }; });
  const handleSaveProduct = (e: React.FormEvent) => { e.preventDefault(); if (!productForm.name.trim() || productForm.price <= 0) { showToast('Nama produk dan harga wajib diisi dengan benar.'); return; } const fallbackImg = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'; const gallery = productForm.images.length > 0 ? productForm.images : [productForm.image.trim() || fallbackImg]; const finalImage = gallery[0] || fallbackImg; if (editingProduct) { const updated: Product = { ...productForm, name: productForm.name.trim(), id: editingProduct.id, image: finalImage, images: gallery }; setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? updated : p))); syncToGoogleSheets({ action: 'updateProduct', data: updated }); showToast('Produk & foto berhasil diperbarui!'); } else { const created: Product = { ...productForm, name: productForm.name.trim(), id: `PRD-${Math.floor(100 + Math.random() * 900)}`, image: finalImage, images: gallery }; setProducts((prev) => [created, ...prev]); syncToGoogleSheets({ action: 'addProduct', data: created }); showToast('Produk baru berhasil ditambahkan ke katalog!'); } setShowProductForm(false); setEditingProduct(null); setProductForm({ name: '', category: categories[0] || 'Skincare', price: 0, status: 'Pre-Order', image: '', images: [], description: '', popular: false }); };
  const handleDeleteProduct = (id: string) => { setProducts((prev) => prev.filter((p) => p.id !== id)); syncToGoogleSheets({ action: 'deleteProduct', id }); showToast('Produk dihapus dari katalog.'); };
  const [newCategoryName, setNewCategoryName] = useState('');
  const handleAddCategory = (e: React.FormEvent) => { e.preventDefault(); const trimmed = newCategoryName.trim(); if (!trimmed) return; if (categories.some((c) => c.toLowerCase() === trimmed.toLowerCase())) { showToast('Kategori sudah ada.'); return; } const nextCats = [...categories, trimmed]; setCategories(nextCats); setNewCategoryName(''); syncToGoogleSheets({ action: 'saveCategories', categories: nextCats }); showToast(`Kategori "${trimmed}" ditambahkan.`); };
  const handleDeleteCategory = (catToDelete: string) => { const nextCats = categories.filter((c) => c !== catToDelete); setCategories(nextCats); if (selectedCategory === catToDelete) setSelectedCategory('Semua'); syncToGoogleSheets({ action: 'saveCategories', categories: nextCats }); showToast(`Kategori "${catToDelete}" dihapus.`); };
  const handleSaveAllAdminSettings = () => { const normalizedWa = cleanWaNumber(settings.whatsappNumber); const updatedSettings: WebsiteSettings = { ...settings, whatsappNumber: normalizedWa }; setSettings(updatedSettings); try { localStorage.setItem('hago_jp_settings_v1', JSON.stringify(updatedSettings)); localStorage.setItem('hago_jp_products_v1', JSON.stringify(products)); localStorage.setItem('hago_jp_categories_v1', JSON.stringify(categories)); } catch {} syncToGoogleSheets({ action: 'saveSettings', settings: updatedSettings, categories }); showToast(`Pengaturan disimpan! Nomor WA aktif: +${normalizedWa}`); };
  const [accountForm, setAccountForm] = useState({ currentPassword: '', newUsername: adminAccount.username, newPassword: '', confirmPassword: '' });
  useEffect(() => { setAccountForm((prev) => ({ ...prev, newUsername: adminAccount.username })); }, [adminAccount.username]);
  const handleUpdateAdminAccount = (e: React.FormEvent) => { e.preventDefault(); if (accountForm.currentPassword !== adminAccount.password) { showToast('Password admin saat ini tidak sesuai.'); return; } if (!accountForm.newUsername.trim()) { showToast('Username baru tidak boleh kosong.'); return; } if (accountForm.newPassword && accountForm.newPassword.length < 4) { showToast('Password baru minimal 4 karakter.'); return; } if (accountForm.newPassword && accountForm.newPassword !== accountForm.confirmPassword) { showToast('Konfirmasi password baru tidak cocok.'); return; } const updatedAccount: AdminAccount = { username: accountForm.newUsername.trim(), password: accountForm.newPassword ? accountForm.newPassword : adminAccount.password }; setAdminAccount(updatedAccount); setAccountForm({ currentPassword: '', newUsername: updatedAccount.username, newPassword: '', confirmPassword: '' }); syncToGoogleSheets({ action: 'updateAdminAccount', username: updatedAccount.username }); showToast('Username & password admin berhasil diperbarui!'); };
  const [copiedCode, setCopiedCode] = useState(false);
  const handleCopyGasCode = () => { navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE).then(() => { setCopiedCode(true); showToast('Kode Google Apps Script (code.gs) berhasil disalin!'); setTimeout(() => setCopiedCode(false), 2000); }); };
  const accent = settings.accentColor || '#D91A1A';
  return (
    <div className='min-h-screen bg-white text-[#1E1E1E] flex flex-col selection:bg-[#FFB7C5]/50 selection:text-[#1E1E1E]'>
      {settings.promoBanner && <div style={{ backgroundColor: accent }} className='text-white text-xs sm:text-sm font-medium py-2 px-4 text-center tracking-wide'>{settings.promoBanner}</div>}
      {toastMessage && <div className='fixed bottom-24 right-5 z-50 bg-[#1E1E1E] text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center gap-2.5 max-w-xs'><CheckCircle2 className='w-4 h-4 text-emerald-400 shrink-0' /><span>{toastMessage}</span></div>}
      <header className='sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-stone-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4'>
          <button type='button' onClick={() => { setActivePage('home'); setMobileMenuOpen(false); }} className='text-left focus:outline-none'><HagoLogo /></button>
          <nav className='hidden md:flex items-center gap-6 text-sm font-semibold'>
            {([['home', 'Home'], ['katalog', 'Katalog'], ['request', 'Request Barang'], ['cara-order', 'Cara Order'], ['tentang', 'Tentang Kami']] as Array<[PageKey, string]>).map(([key, label]) => (
              <button key={key} type='button' onClick={() => setActivePage(key)} style={{ color: activePage === key ? accent : undefined }} className={`transition-colors hover:opacity-80 ${activePage === key ? 'font-extrabold' : 'text-[#1E1E1E]'}`}>{label}</button>
            ))}
          </nav>
          <div className='flex items-center gap-2.5'>
            {isAdminLoggedIn && <button type='button' onClick={() => setShowLoginModal(true)} className='hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 text-[#1E1E1E]'><Settings className='w-3.5 h-3.5' /><span>Panel Admin</span></button>}
            <button type='button' onClick={() => setCartOpen(true)} className='relative inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-stone-200 hover:border-stone-300 bg-white text-sm font-bold text-[#1E1E1E] shadow-xs transition-all' aria-label='Buka Keranjang Belanja'><ShoppingBag className='w-4 h-4' /><span className='hidden sm:inline'>Keranjang</span><span style={{ backgroundColor: accent }} className='text-white text-xs font-extrabold px-2 py-0.5 rounded-full min-w-[22px] text-center'>{totalCartCount}</span></button>
            <button type='button' onClick={() => setMobileMenuOpen((prev) => !prev)} className='md:hidden p-2.5 rounded-xl border border-stone-200 text-[#1E1E1E]' aria-label='Toggle Menu'>{mobileMenuOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}</button>
          </div>
        </div>
        {mobileMenuOpen && <div className='md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1'>{([['home', 'Home'], ['katalog', 'Katalog'], ['request', 'Request Barang'], ['cara-order', 'Cara Order'], ['tentang', 'Tentang Kami']] as Array<[PageKey, string]>).map(([key, label]) => <button key={key} type='button' onClick={() => { setActivePage(key); setMobileMenuOpen(false); }} style={{ color: activePage === key ? accent : undefined }} className='w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold hover:bg-stone-50'>{label}</button>)}</div>}
      </header>
      <main className='flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14'>
        {activePage === 'home' && (
          <>
            <section className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'>
              <div className='lg:col-span-7 space-y-5'>
                <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-xs font-bold text-[#1E1E1E]'><Sparkles className='w-3.5 h-3.5' style={{ color: accent }} /><span>{settings.brandName} • {settings.tagline}</span></div>
                <h1 className='text-3xl sm:text-5xl font-black tracking-tight text-[#1E1E1E] leading-[1.15]'>{settings.pages.homeTitle}</h1>
                <p className='text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl'>{settings.pages.homeSubtitle}</p>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1'>
                  <div className='p-4 rounded-2xl bg-stone-50/90 border border-stone-200'><div className='flex items-center gap-2 text-xs font-bold text-stone-500'><Plane className='w-4 h-4' style={{ color: accent }} /><span>{settings.flightScheduleLabel}</span></div><div className='text-sm font-extrabold text-[#1E1E1E] mt-1.5'>{settings.flightScheduleValue}</div></div>
                  <div className='p-4 rounded-2xl bg-stone-50/90 border border-stone-200'><div className='flex items-center gap-2 text-xs font-bold text-stone-500'><ArrowUpDown className='w-4 h-4' style={{ color: accent }} /><span>{settings.exchangeRateLabel}</span></div><div className='text-sm font-extrabold text-[#1E1E1E] mt-1.5'>{settings.exchangeRateValue}</div></div>
                  <div className='p-4 rounded-2xl bg-stone-50/90 border border-stone-200'><div className='flex items-center gap-2 text-xs font-bold text-stone-500'><ShieldCheck className='w-4 h-4' style={{ color: accent }} /><span>{settings.guaranteeLabel}</span></div><div className='text-sm font-extrabold text-[#1E1E1E] mt-1.5'>{settings.guaranteeValue}</div></div>
                </div>
                <div className='flex flex-wrap gap-3 pt-2'>
                  <button type='button' onClick={() => setActivePage('katalog')} style={{ backgroundColor: accent }} className='px-6 py-3.5 rounded-xl text-white text-sm font-bold shadow-sm hover:opacity-95 transition-opacity'>Jelajahi Katalog</button>
                  <button type='button' onClick={() => setActivePage('request')} className='px-6 py-3.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-[#1E1E1E] text-sm font-bold transition-colors'>Request Barang Custom</button>
                </div>
              </div>
              <div className='lg:col-span-5'><JapanHeroIllustration accentColor={accent} /></div>
            </section>
            <section className='space-y-6'>
              <div className='flex flex-wrap items-end justify-between gap-4'><div><span style={{ color: accent }} className='text-xs font-extrabold uppercase tracking-wider'>Pilihan Favorit</span><h2 className='text-2xl sm:text-3xl font-black text-[#1E1E1E] mt-1'>Produk Populer dari Jepang</h2></div><button type='button' onClick={() => setActivePage('katalog')} className='text-sm font-bold underline underline-offset-4 hover:opacity-80' style={{ color: accent }}>Lihat Semua Katalog →</button></div>
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
                {products.slice(0, 4).map((prod) => (
                  <div key={prod.id} className='group rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between'>
                    <div>
                      <div onClick={() => setSelectedProduct(prod)} className='relative aspect-[4/3] bg-stone-100 overflow-hidden cursor-pointer'><img src={prod.image} alt={prod.name} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300' /><span className='absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#1E1E1E] shadow-xs'>{prod.status}</span>{prod.images && prod.images.length > 1 && <span className='absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-semibold'>+{prod.images.length} foto</span>}</div>
                      <div className='p-4'><div className='text-[11px] font-bold uppercase tracking-wider text-stone-400'>{prod.category}</div><h3 onClick={() => setSelectedProduct(prod)} className='font-bold text-sm text-[#1E1E1E] mt-1 line-clamp-2 cursor-pointer hover:underline'>{prod.name}</h3><div style={{ color: accent }} className='font-black text-base mt-2.5'>{formatRupiah(prod.price)}</div></div>
                    </div>
                    <div className='px-4 pb-4 flex items-center gap-2'><button type='button' onClick={() => addToCart(prod)} className='flex-1 py-2.5 px-3 rounded-xl bg-[#1E1E1E] hover:bg-stone-800 text-white text-xs font-bold transition-colors'>+ Keranjang</button><button type='button' onClick={() => handleOrderSingleProductWA(prod)} className='py-2.5 px-3 rounded-xl border border-stone-200 hover:bg-stone-50 text-xs font-bold text-[#1E1E1E] flex items-center gap-1'><MessageCircle className='w-3.5 h-3.5 text-emerald-600' /><span>WA</span></button></div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
        {activePage === 'katalog' && (
          <section className='space-y-6'>
            <div className='flex flex-col md:flex-row md:items-end justify-between gap-4'>
              <div><h1 className='text-2xl sm:text-4xl font-black text-[#1E1E1E]'>{settings.pages.catalogTitle}</h1><p className='text-sm sm:text-base text-stone-600 mt-1'>{settings.pages.catalogSubtitle}</p></div>
              <div className='flex flex-wrap items-center gap-2.5'><div className='relative'><Search className='w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2' /><input type='text' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder='Cari nama produk...' className='pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[#1E1E1E]' /></div><select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'default' | 'price-asc' | 'price-desc')} className='px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-medium bg-white focus:outline-none'><option value='default'>Urutkan: Terbaru</option><option value='price-asc'>Harga: Terendah ke Tinggi</option><option value='price-desc'>Harga: Tertinggi ke Rendah</option></select></div>
            </div>
            <div className='flex flex-wrap gap-2'>{['Semua', ...categories].map((cat) => { const active = selectedCategory === cat; return <button key={cat} type='button' onClick={() => setSelectedCategory(cat)} style={active ? { backgroundColor: accent } : undefined} className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${active ? 'text-white shadow-xs' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}>{cat}</button>; })}</div>
            {filteredProducts.length === 0 ? (
              <div className='rounded-3xl border border-dashed border-stone-300 p-12 text-center space-y-3'><p className='font-bold text-stone-700'>Produk tidak ditemukan.</p><p className='text-sm text-stone-500'>Coba kata kunci lain atau request barang custom langsung ke WhatsApp Admin.</p><button type='button' onClick={() => setActivePage('request')} style={{ backgroundColor: accent }} className='px-5 py-2.5 rounded-xl text-white text-xs font-bold'>Request Barang Sekarang</button></div>
            ) : (
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
                {filteredProducts.map((prod) => (
                  <div key={prod.id} className='group rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between'>
                    <div>
                      <div onClick={() => setSelectedProduct(prod)} className='relative aspect-[4/3] bg-stone-100 overflow-hidden cursor-pointer'><img src={prod.image} alt={prod.name} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300' /><span className='absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#1E1E1E]'>{prod.status}</span>{prod.images && prod.images.length > 1 && <span className='absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-semibold'>+{prod.images.length} foto</span>}</div>
                      <div className='p-4'><div className='text-[11px] font-bold uppercase tracking-wider text-stone-400'>{prod.category}</div><h3 onClick={() => setSelectedProduct(prod)} className='font-bold text-sm text-[#1E1E1E] mt-1 line-clamp-2 cursor-pointer hover:underline'>{prod.name}</h3><p className='text-xs text-stone-500 mt-1.5 line-clamp-2'>{prod.description}</p><div style={{ color: accent }} className='font-black text-base mt-3'>{formatRupiah(prod.price)}</div></div>
                    </div>
                    <div className='px-4 pb-4 flex items-center gap-2'><button type='button' onClick={() => addToCart(prod)} className='flex-1 py-2.5 px-3 rounded-xl bg-[#1E1E1E] hover:bg-stone-800 text-white text-xs font-bold transition-colors'>+ Keranjang</button><button type='button' onClick={() => handleOrderSingleProductWA(prod)} className='py-2.5 px-3 rounded-xl border border-stone-200 hover:bg-stone-50 text-xs font-bold text-[#1E1E1E] flex items-center gap-1'><MessageCircle className='w-3.5 h-3.5 text-emerald-600' /><span>WA</span></button></div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
        {activePage === 'request' && (
          <section className='max-w-2xl mx-auto'>
            <div className='rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs space-y-6'>
              <div><span style={{ color: accent }} className='text-xs font-extrabold uppercase tracking-wider'>Langsung ke WhatsApp Admin</span><h1 className='text-2xl sm:text-3xl font-black text-[#1E1E1E] mt-1'>{settings.pages.requestTitle}</h1><p className='text-sm text-stone-600 mt-1.5'>{settings.pages.requestSubtitle}</p></div>
              <form onSubmit={handleRequestSubmit} className='space-y-4'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  <div><label className='block text-xs font-bold text-stone-700 mb-1.5'>Nama Anda</label><input type='text' value={reqForm.customerName} onChange={(e) => setReqForm({ ...reqForm, customerName: e.target.value })} placeholder='Contoh: Rina' className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[#1E1E1E]' /></div>
                  <div><label className='block text-xs font-bold text-stone-700 mb-1.5'>Nomor WhatsApp Anda</label><input type='text' value={reqForm.whatsapp} onChange={(e) => setReqForm({ ...reqForm, whatsapp: e.target.value })} placeholder='0812xxxxxxxx' className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[#1E1E1E]' /></div>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                  <div className='sm:col-span-2'><label className='block text-xs font-bold text-stone-700 mb-1.5'>Nama Barang yang Diinginkan *</label><input type='text' required value={reqForm.itemName} onChange={(e) => setReqForm({ ...reqForm, itemName: e.target.value })} placeholder='Contoh: Matcha Uji Ceremonial / Tas Jepang' className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[#1E1E1E]' /></div>
                  <div><label className='block text-xs font-bold text-stone-700 mb-1.5'>Kategori</label><select value={reqForm.category} onChange={(e) => setReqForm({ ...reqForm, category: e.target.value })} className='w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm bg-white focus:outline-none'>{categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}</select></div>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                  <div className='sm:col-span-2'><label className='block text-xs font-bold text-stone-700 mb-1.5'>Link Produk (Opsional)</label><input type='text' value={reqForm.productLink} onChange={(e) => setReqForm({ ...reqForm, productLink: e.target.value })} placeholder='https://...' className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[#1E1E1E]' /></div>
                  <div><label className='block text-xs font-bold text-stone-700 mb-1.5'>Jumlah</label><input type='number' min={1} value={reqForm.quantity} onChange={(e) => setReqForm({ ...reqForm, quantity: Number(e.target.value) || 1 })} className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[#1E1E1E]' /></div>
                </div>
                <div><label className='block text-xs font-bold text-stone-700 mb-1.5'>Foto Referensi Barang (Opsional)</label><input type='file' accept='image/*' onChange={handleRequestImageUpload} className='w-full text-xs text-stone-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-stone-100 file:text-[#1E1E1E] file:font-bold' />{reqForm.image && <img src={reqForm.image} alt='Preview Referensi' className='mt-2.5 w-24 h-24 object-cover rounded-xl border border-stone-200' />}</div>
                <div><label className='block text-xs font-bold text-stone-700 mb-1.5'>Catatan Tambahan (Varian, Ukuran, Warna, dll.)</label><textarea rows={3} value={reqForm.notes} onChange={(e) => setReqForm({ ...reqForm, notes: e.target.value })} placeholder='Tuliskan detail tambahan agar tim kami mudah mencarinya...' className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[#1E1E1E]' /></div>
                <button type='submit' style={{ backgroundColor: accent }} className='w-full py-3.5 px-6 rounded-xl text-white font-bold text-sm shadow-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-2'><Send className='w-4 h-4' /><span>Kirim Request Langsung ke WhatsApp</span></button>
              </form>
            </div>
          </section>
        )}
        {activePage === 'cara-order' && (
          <section className='space-y-6'>
            <div className='max-w-2xl'><h1 className='text-2xl sm:text-4xl font-black text-[#1E1E1E]'>{settings.pages.orderTitle}</h1><p className='text-sm sm:text-base text-stone-600 mt-1.5'>{settings.pages.orderSubtitle}</p></div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>{settings.pages.orderSteps.map((step) => <div key={step.number} className='p-6 rounded-3xl border border-stone-200 bg-white space-y-2.5'><div style={{ color: accent }} className='text-2xl font-black tracking-tight'>{step.number}</div><h2 className='text-lg font-extrabold text-[#1E1E1E]'>{step.title}</h2><p className='text-sm text-stone-600 leading-relaxed'>{step.desc}</p></div>)}</div>
          </section>
        )}
        {activePage === 'tentang' && (
          <section className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'>
            <div className='lg:col-span-7 space-y-4'><span style={{ color: accent }} className='text-xs font-extrabold uppercase tracking-wider'>{settings.tagline}</span><h1 className='text-2xl sm:text-4xl font-black text-[#1E1E1E]'>{settings.pages.aboutTitle}</h1><p className='text-sm sm:text-base text-stone-600 leading-relaxed'>{settings.pages.aboutParagraph1}</p><p className='text-sm sm:text-base text-stone-600 leading-relaxed'>{settings.pages.aboutParagraph2}</p></div>
            <div className='lg:col-span-5'><div className='rounded-3xl border border-stone-200 bg-stone-50 p-6 space-y-4'><div className='flex items-center gap-2.5 text-sm font-bold text-[#1E1E1E]'><MapPin className='w-4 h-4' style={{ color: accent }} /><span>Base Operasional: Tokyo – Jakarta</span></div><div className='flex items-center gap-2.5 text-sm font-bold text-[#1E1E1E]'><Clock className='w-4 h-4' style={{ color: accent }} /><span>{settings.flightScheduleValue}</span></div><div className='flex items-center gap-2.5 text-sm font-bold text-[#1E1E1E]'><ShieldCheck className='w-4 h-4' style={{ color: accent }} /><span>{settings.guaranteeValue}</span></div></div></div>
          </section>
        )}
      </main>
      <a href={`https://wa.me/${cleanWaNumber(settings.whatsappNumber)}?text=${encodeURIComponent(`Halo *${settings.brandName}*, saya ingin bertanya seputar jastip Jepang.`)}`} target='_blank' rel='noopener noreferrer' className='fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-lg transition-transform hover:scale-105' aria-label='Chat WhatsApp Admin'><MessageCircle className='w-4 h-4' /><span>Chat WA</span></a>
      <footer className='border-t border-stone-200 bg-white mt-12'><div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between text-xs text-stone-500'><div><span className='font-bold text-[#1E1E1E]'>{settings.brandName}</span> — {settings.tagline}</div><div className='flex items-center gap-2'><span>© {new Date().getFullYear()}</span><button type='button' onClick={() => setShowLoginModal(true)} className='p-1.5 rounded-lg text-stone-400 hover:text-[#1E1E1E] hover:bg-stone-100 transition-colors' title='Akses Admin' aria-label='Akses Admin'><Lock className='w-3.5 h-3.5' /></button></div></div></footer>
      {selectedProduct && (
        <div className='fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4'>
          <div className='bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2'>
            <div className='bg-stone-100 flex flex-col justify-between'><img src={activeDetailImage || selectedProduct.image} alt={selectedProduct.name} className='w-full h-64 sm:h-72 object-cover' />{selectedProduct.images && selectedProduct.images.length > 1 && <div className='flex gap-2 p-3 overflow-x-auto bg-white/95 border-t border-stone-200'>{selectedProduct.images.map((imgUrl, idx) => <button key={idx} type='button' onClick={() => setActiveDetailImage(imgUrl)} className={`w-12 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${(activeDetailImage || selectedProduct.image) === imgUrl ? 'scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`} style={(activeDetailImage || selectedProduct.image) === imgUrl ? { borderColor: accent } : undefined}><img src={imgUrl} alt={`${selectedProduct.name} ${idx + 1}`} className='w-full h-full object-cover' /></button>)}</div>}</div>
            <div className='p-6 flex flex-col justify-between space-y-5'><div><div className='flex items-start justify-between gap-2'><span className='text-[11px] font-bold uppercase tracking-wider text-stone-400'>{selectedProduct.category} • {selectedProduct.status}</span><button type='button' onClick={() => setSelectedProduct(null)} className='p-1 rounded-lg hover:bg-stone-100 text-stone-500'><X className='w-5 h-5' /></button></div><h3 className='text-lg font-black text-[#1E1E1E] mt-1'>{selectedProduct.name}</h3><div style={{ color: accent }} className='text-xl font-black mt-2'>{formatRupiah(selectedProduct.price)}</div><p className='text-sm text-stone-600 mt-3 leading-relaxed'>{selectedProduct.description}</p></div><div className='flex flex-col gap-2'><button type='button' onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className='w-full py-3 rounded-xl bg-[#1E1E1E] hover:bg-stone-800 text-white text-sm font-bold'>+ Tambah ke Keranjang</button><button type='button' onClick={() => handleOrderSingleProductWA(selectedProduct)} style={{ backgroundColor: accent }} className='w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2'><MessageCircle className='w-4 h-4' /><span>Pesan via WhatsApp</span></button></div></div>
          </div>
        </div>
      )}
      {cartOpen && (
        <div className='fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end'>
          <div className='bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl'>
            <div className='p-5 border-b border-stone-200 flex items-center justify-between'><div className='flex items-center gap-2'><ShoppingBag className='w-5 h-5' style={{ color: accent }} /><h2 className='font-black text-lg text-[#1E1E1E]'>Keranjang Belanja</h2></div><button type='button' onClick={() => setCartOpen(false)} className='p-1.5 rounded-xl hover:bg-stone-100'><X className='w-5 h-5' /></button></div>
            <div className='flex-1 overflow-y-auto p-5 space-y-4'>{cart.length === 0 ? <div className='text-center py-14 space-y-2'><p className='font-bold text-stone-700'>Keranjang masih kosong</p><p className='text-xs text-stone-500'>Pilih produk dari katalog untuk mulai mengumpulkan pesanan jastip Anda.</p></div> : cart.map((item) => <div key={item.product.id} className='flex gap-3 p-3 rounded-2xl border border-stone-200 bg-white'><img src={item.product.image} alt={item.product.name} className='w-16 h-16 rounded-xl object-cover shrink-0 bg-stone-100' /><div className='flex-1 min-w-0'><h3 className='text-xs font-bold text-[#1E1E1E] line-clamp-2'>{item.product.name}</h3><div style={{ color: accent }} className='text-xs font-black mt-1'>{formatRupiah(item.product.price * item.quantity)}</div><div className='flex items-center justify-between mt-2'><div className='inline-flex items-center gap-1.5 border border-stone-200 rounded-lg px-1.5 py-0.5'><button type='button' onClick={() => updateCartQty(item.product.id, -1)} className='p-0.5 hover:bg-stone-100 rounded'><Minus className='w-3 h-3' /></button><span className='text-xs font-bold px-1'>{item.quantity}</span><button type='button' onClick={() => updateCartQty(item.product.id, 1)} className='p-0.5 hover:bg-stone-100 rounded'><Plus className='w-3 h-3' /></button></div><button type='button' onClick={() => removeFromCart(item.product.id)} className='p-1 text-stone-400 hover:text-red-600'><Trash2 className='w-4 h-4' /></button></div></div></div>)}</div>
            {cart.length > 0 && <form onSubmit={handleCheckoutCartWA} className='p-5 border-t border-stone-200 bg-stone-50 space-y-3'><input type='text' value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder='Nama penerima (opsional)' className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-xs' /><input type='text' value={buyerNotes} onChange={(e) => setBuyerNotes(e.target.value)} placeholder='Catatan tambahan (opsional)' className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-xs' /><div className='flex items-center justify-between text-sm font-black pt-1'><span>Total Estimasi</span><span style={{ color: accent }}>{formatRupiah(totalCartPrice)}</span></div><button type='submit' style={{ backgroundColor: accent }} className='w-full py-3 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2'><MessageCircle className='w-4 h-4' /><span>Checkout via WhatsApp</span></button></form>}
          </div>
        </div>
      )}
      {showLoginModal && (
        <div className='fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4'>
          <div className='bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200'>
            <div className='sticky top-0 z-10 bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between gap-3'>
              <div className='flex items-center gap-2.5'>{isAdminLoggedIn ? <Unlock className='w-5 h-5 text-emerald-600' /> : <Lock className='w-5 h-5' style={{ color: accent }} />}<h2 className='font-black text-lg text-[#1E1E1E]'>{isAdminLoggedIn ? `Dashboard Admin — ${settings.brandName}` : 'Login Admin'}</h2></div>
              <div className='flex items-center gap-2'>{isAdminLoggedIn && <><button type='button' onClick={handleSaveAllAdminSettings} style={{ backgroundColor: accent }} className='px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5'><Save className='w-3.5 h-3.5' /><span>Simpan Pengaturan</span></button><button type='button' onClick={() => setIsAdminLoggedIn(false)} className='px-3 py-2 rounded-xl border border-stone-200 text-xs font-bold text-stone-600 hover:bg-stone-50'>Logout</button></>}<button type='button' onClick={() => setShowLoginModal(false)} className='p-2 rounded-xl hover:bg-stone-100 text-stone-500'><X className='w-5 h-5' /></button></div>
            </div>
            <div className='p-6'>
              {!isAdminLoggedIn ? (
                <form onSubmit={(e) => { e.preventDefault(); if (loginInput.username.trim() === adminAccount.username && loginInput.password === adminAccount.password) { setIsAdminLoggedIn(true); setLoginError(''); showToast('Berhasil masuk ke Dashboard Admin.'); } else setLoginError('Username atau password salah.'); }} className='max-w-sm mx-auto space-y-4 py-6'>
                  <div><label className='block text-xs font-bold text-stone-700 mb-1'>Username Admin</label><input type='text' required value={loginInput.username} onChange={(e) => setLoginInput({ ...loginInput, username: e.target.value })} className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm' /></div>
                  <div><label className='block text-xs font-bold text-stone-700 mb-1'>Password Admin</label><input type='password' required value={loginInput.password} onChange={(e) => setLoginInput({ ...loginInput, password: e.target.value })} className='w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm' /></div>
                  {loginError && <p className='text-xs font-bold text-red-600'>{loginError}</p>}
                  <button type='submit' className='w-full py-3 rounded-xl bg-[#1E1E1E] text-white text-sm font-bold'>Masuk Dashboard</button>
                </form>
              ) : (
                <div className='space-y-6'>
                  <div className='flex flex-wrap gap-2 border-b border-stone-200 pb-4'>
                    {([['products', 'Katalog Produk', Package], ['categories', 'Kategori', Layers], ['requests', 'Request Masuk', Inbox], ['content', 'Konten, WA & Info', Settings], ['account', 'Akun Admin', UserCog], ['code', 'GAS & PWA Code', Code2]] as Array<[AdminTabKey, string, React.ComponentType<{ className?: string }>]>).map(([key, label, IconComp]) => (
                      <button key={key} type='button' onClick={() => setAdminTab(key)} className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${adminTab === key ? 'bg-[#1E1E1E] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}><IconComp className='w-3.5 h-3.5' /><span>{label}</span></button>
                    ))}
                  </div>
                  {adminTab === 'products' && (
                    <div className='space-y-5'>
                      <div className='flex items-center justify-between'><h3 className='font-black text-base text-[#1E1E1E]'>Kelola Katalog Produk ({products.length})</h3><button type='button' onClick={() => { setEditingProduct(null); setProductForm({ name: '', category: categories[0] || 'Skincare', price: 0, status: 'Pre-Order', image: '', images: [], description: '', popular: false }); setShowProductForm(true); }} style={{ backgroundColor: accent }} className='px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5'><Plus className='w-4 h-4' /><span>Tambah Produk</span></button></div>
                      {showProductForm && (
                        <form onSubmit={handleSaveProduct} className='p-5 rounded-2xl border border-stone-200 bg-stone-50/70 space-y-4'>
                          <div className='flex items-center justify-between'><h4 className='font-bold text-sm text-[#1E1E1E]'>{editingProduct ? `Edit: ${editingProduct.name}` : 'Tambah Produk Baru'}</h4><button type='button' onClick={() => setShowProductForm(false)} className='text-xs font-bold text-stone-500 hover:text-stone-800'>Tutup</button></div>
                          <div className='grid grid-cols-1 sm:grid-cols-3 gap-3.5'><div className='sm:col-span-2'><label className='block text-xs font-bold mb-1'>Nama Produk *</label><input type='text' required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Kategori</label><select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm'>{categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}</select></div></div>
                          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3.5'><div><label className='block text-xs font-bold mb-1'>Harga (IDR) *</label><input type='number' min={1} required value={productForm.price || ''} onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) || 0 })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Status Stok</label><select value={productForm.status} onChange={(e) => setProductForm({ ...productForm, status: e.target.value as 'Ready Stock' | 'Pre-Order' | 'Limited' })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm'><option value='Ready Stock'>Ready Stock</option><option value='Pre-Order'>Pre-Order</option><option value='Limited'>Limited</option></select></div></div>
                          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3.5'><div><label className='block text-xs font-bold mb-1'>URL Foto Utama (Opsional)</label><input type='text' value={productForm.image} onChange={(e) => setProductForm((prev) => ({ ...prev, image: e.target.value, images: e.target.value ? [e.target.value, ...prev.images.filter((x) => x !== e.target.value)] : prev.images }))} placeholder='https://...' className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Upload Foto Produk (Bisa Lebih dari 1)</label><input type='file' accept='image/*' multiple onChange={handleMultiProductImageUpload} className='w-full text-xs text-stone-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:bg-stone-200 file:text-[#1E1E1E] file:font-bold' /></div></div>
                          {productForm.images.length > 0 && <div className='space-y-1.5'><div className='text-xs font-bold text-stone-600'>Foto Produk Terpilih ({productForm.images.length} foto — foto ke-1 jadi foto utama):</div><div className='flex flex-wrap gap-2.5'>{productForm.images.map((imgSrc, idx) => <div key={idx} className='relative w-16 h-16 rounded-xl overflow-hidden border border-stone-300 bg-white'><img src={imgSrc} alt={`Foto ${idx + 1}`} className='w-full h-full object-cover' /><button type='button' onClick={() => handleRemoveProductImage(idx)} className='absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/75 text-white text-xs flex items-center justify-center hover:bg-red-600' title='Hapus foto'>×</button></div>)}</div></div>}
                          <div><label className='block text-xs font-bold mb-1'>Deskripsi</label><textarea rows={2} value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm' /></div>
                          <div className='flex justify-end gap-2'><button type='submit' style={{ backgroundColor: accent }} className='px-5 py-2.5 rounded-xl text-white text-xs font-bold'>Simpan Produk</button></div>
                        </form>
                      )}
                      <div className='divide-y divide-stone-200 border border-stone-200 rounded-2xl overflow-hidden'>
                        {products.map((prod) => (
                          <div key={prod.id} className='p-3.5 bg-white flex items-center justify-between gap-3'>
                            <div className='flex items-center gap-3 min-w-0'><img src={prod.image} alt={prod.name} className='w-12 h-12 rounded-xl object-cover bg-stone-100 shrink-0' /><div className='min-w-0'><div className='text-xs font-bold text-[#1E1E1E] truncate'>{prod.name}</div><div className='text-[11px] text-stone-500'>{prod.category} • {formatRupiah(prod.price)} • {(prod.images && prod.images.length) || 1} foto</div></div></div>
                            <div className='flex items-center gap-1.5 shrink-0'><button type='button' onClick={() => { setEditingProduct(prod); setProductForm({ name: prod.name, category: prod.category, price: prod.price, status: prod.status, image: prod.image, images: prod.images && prod.images.length > 0 ? prod.images : [prod.image], description: prod.description, popular: Boolean(prod.popular) }); setShowProductForm(true); }} className='p-2 rounded-lg hover:bg-stone-100 text-stone-600' title='Edit'><Edit3 className='w-4 h-4' /></button><button type='button' onClick={() => handleDeleteProduct(prod.id)} className='p-2 rounded-lg hover:bg-red-50 text-red-600' title='Hapus'><Trash2 className='w-4 h-4' /></button></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {adminTab === 'categories' && (
                    <div className='space-y-4 max-w-xl'><form onSubmit={handleAddCategory} className='flex gap-2'><input type='text' value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder='Nama kategori baru...' className='flex-1 px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /><button type='submit' className='px-4 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold'>Tambah</button></form><div className='flex flex-wrap gap-2'>{categories.map((cat) => <span key={cat} className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 text-xs font-bold text-[#1E1E1E]'><span>{cat}</span><button type='button' onClick={() => handleDeleteCategory(cat)} className='text-stone-400 hover:text-red-600'>×</button></span>)}</div></div>
                  )}
                  {adminTab === 'requests' && (
                    <div className='space-y-3'>{requests.length === 0 ? <p className='text-sm text-stone-500'>Belum ada data request tersimpan.</p> : requests.map((r) => <div key={r.id} className='p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2'><div><div className='text-xs font-bold text-[#1E1E1E]'>{r.itemName} ({r.quantity}x) — <span className='text-stone-500'>{r.category}</span></div><div className='text-[11px] text-stone-500 mt-0.5'>Pemohon: {r.customerName} ({r.whatsapp}) • {r.createdAt}</div>{r.notes && <p className='text-xs text-stone-600 mt-1'>{r.notes}</p>}</div>{r.productLink && <a href={r.productLink} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1 text-xs font-bold underline' style={{ color: accent }}><span>Link</span><ExternalLink className='w-3.5 h-3.5' /></a>}</div>)}</div>
                  )}
                  {adminTab === 'content' && (
                    <div className='space-y-6'>
                      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'><div><label className='block text-xs font-bold mb-1'>Nama Brand</label><input type='text' value={settings.brandName} onChange={(e) => setSettings({ ...settings, brandName: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Nomor WhatsApp Admin</label><input type='text' value={settings.whatsappNumber} onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })} placeholder='6281234567890' className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Warna Aksen Tema</label><div className='flex items-center gap-2'><input type='color' value={settings.accentColor} onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })} className='w-11 h-10 rounded-lg border border-stone-200 cursor-pointer' /><input type='text' value={settings.accentColor} onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })} className='flex-1 px-3 py-2 rounded-xl border border-stone-200 text-sm' /></div></div></div>
                      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl border border-stone-200 bg-stone-50/70'><div className='space-y-2'><div className='text-xs font-black text-[#1E1E1E]'>Jadwal Terbang</div><input type='text' value={settings.flightScheduleLabel} onChange={(e) => setSettings({ ...settings, flightScheduleLabel: e.target.value })} className='w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs' /><input type='text' value={settings.flightScheduleValue} onChange={(e) => setSettings({ ...settings, flightScheduleValue: e.target.value })} className='w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs font-semibold' /></div><div className='space-y-2'><div className='text-xs font-black text-[#1E1E1E]'>Kurs Jastip</div><input type='text' value={settings.exchangeRateLabel} onChange={(e) => setSettings({ ...settings, exchangeRateLabel: e.target.value })} className='w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs' /><input type='text' value={settings.exchangeRateValue} onChange={(e) => setSettings({ ...settings, exchangeRateValue: e.target.value })} className='w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs font-semibold' /></div><div className='space-y-2'><div className='text-xs font-black text-[#1E1E1E]'>Jaminan Produk</div><input type='text' value={settings.guaranteeLabel} onChange={(e) => setSettings({ ...settings, guaranteeLabel: e.target.value })} className='w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs' /><input type='text' value={settings.guaranteeValue} onChange={(e) => setSettings({ ...settings, guaranteeValue: e.target.value })} className='w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs font-semibold' /></div></div>
                      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'><div><label className='block text-xs font-bold mb-1'>Judul Home</label><input type='text' value={settings.pages.homeTitle} onChange={(e) => setSettings({ ...settings, pages: { ...settings.pages, homeTitle: e.target.value } })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Judul Katalog</label><input type='text' value={settings.pages.catalogTitle} onChange={(e) => setSettings({ ...settings, pages: { ...settings.pages, catalogTitle: e.target.value } })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Judul Request Barang</label><input type='text' value={settings.pages.requestTitle} onChange={(e) => setSettings({ ...settings, pages: { ...settings.pages, requestTitle: e.target.value } })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Judul Cara Order</label><input type='text' value={settings.pages.orderTitle} onChange={(e) => setSettings({ ...settings, pages: { ...settings.pages, orderTitle: e.target.value } })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div className='sm:col-span-2'><label className='block text-xs font-bold mb-1'>Judul Tentang Kami</label><input type='text' value={settings.pages.aboutTitle} onChange={(e) => setSettings({ ...settings, pages: { ...settings.pages, aboutTitle: e.target.value } })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div className='sm:col-span-2'><label className='block text-xs font-bold mb-1'>Deskripsi Tentang Kami</label><textarea rows={2} value={settings.pages.aboutParagraph1} onChange={(e) => setSettings({ ...settings, pages: { ...settings.pages, aboutParagraph1: e.target.value } })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div></div>
                      <button type='button' onClick={handleSaveAllAdminSettings} style={{ backgroundColor: accent }} className='px-5 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5'><Save className='w-4 h-4' /><span>Simpan Pengaturan</span></button>
                    </div>
                  )}
                  {adminTab === 'account' && (
                    <form onSubmit={handleUpdateAdminAccount} className='max-w-md space-y-4'><div><label className='block text-xs font-bold mb-1'>Password Saat Ini *</label><input type='password' required value={accountForm.currentPassword} onChange={(e) => setAccountForm({ ...accountForm, currentPassword: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Username Baru *</label><input type='text' required value={accountForm.newUsername} onChange={(e) => setAccountForm({ ...accountForm, newUsername: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Password Baru (Kosongkan jika tidak diubah)</label><input type='password' value={accountForm.newPassword} onChange={(e) => setAccountForm({ ...accountForm, newPassword: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><div><label className='block text-xs font-bold mb-1'>Konfirmasi Password Baru</label><input type='password' value={accountForm.confirmPassword} onChange={(e) => setAccountForm({ ...accountForm, confirmPassword: e.target.value })} className='w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm' /></div><button type='submit' className='px-5 py-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold'>Simpan Akun Admin</button></form>
                  )}
                  {adminTab === 'code' && (
                    <div className='space-y-4'><div className='flex flex-wrap items-center justify-between gap-3'><div><h3 className='font-black text-sm text-[#1E1E1E]'>Google Apps Script (`code.gs`)</h3><p className='text-xs text-stone-500'>Salin kode backend Google Sheets di bawah ini.</p></div><button type='button' onClick={handleCopyGasCode} className='px-3.5 py-2 rounded-xl border border-stone-200 text-xs font-bold flex items-center gap-1.5 hover:bg-stone-50'>{copiedCode ? <Check className='w-3.5 h-3.5 text-emerald-600' /> : <Copy className='w-3.5 h-3.5' />}<span>{copiedCode ? 'Tersalin' : 'Salin code.gs'}</span></button></div><pre className='p-4 rounded-2xl bg-[#1E1E1E] text-stone-100 text-xs overflow-x-auto max-h-72'><code>{GOOGLE_APPS_SCRIPT_CODE}</code></pre></div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;