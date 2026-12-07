import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  Send,
  ShieldCheck,
  Plane,
  Coins,
  CheckCircle2,
  Lock,
  LogOut,
  Edit3,
  Upload,
  Settings,
  Database,
  Download,
  Copy,
  Check,
  RefreshCw,
  MessageCircle,
  Menu,
  Sparkles,
  Package,
  FolderPlus,
  UserCog,
  AlertCircle,
  ExternalLink
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'Ready Stock' | 'Pre-Order' | 'Limited';
  image: string;
  images?: string[];
  description: string;
  featured?: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface CustomRequestItem {
  id: string;
  customerName: string;
  whatsapp: string;
  itemName: string;
  storeOrLink: string;
  notes: string;
  image?: string;
  createdAt: string;
}

interface SiteSettings {
  topBannerText: string;
  waNumber: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroCaptionLeft: string;
  heroCaptionRight: string;
  flightLabel: string;
  flightInfo: string;
  rateLabel: string;
  rateInfo: string;
  guaranteeLabel: string;
  guaranteeInfo: string;
  catalogTitle: string;
  catalogSubtitle: string;
  requestTitle: string;
  requestSubtitle: string;
  howToTitle: string;
  howToSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;
  aboutTitle: string;
  aboutPara1: string;
  aboutPara2: string;
}

const EMBEDDED_GAS_URL: string = "";
const DEFAULT_SETTINGS: SiteSettings = {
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
};
const DEFAULT_CATEGORIES: string[] = [
  "Snack & Matcha",
  "Skincare & Beauty",
  "Fashion & Lifestyle",
  "Anime & Koleksi",
  "Elektronik & Gadget"
];
const INITIAL_PRODUCTS: Product[] = [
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
];

const GAS_CODE_STRING = "// ============================================================================\n// HAGO JP — GOOGLE APPS SCRIPT BACKEND (code.gs) — VERSI STABIL & ANTI-GAGAL\n// ============================================================================\n// CARA DEPLOY WAJIB:\n// 1. Buka Google Sheets -> Extensions -> Apps Script.\n// 2. Hapus semua kode lama, tempel SELURUH kode ini, lalu tekan Ctrl+S (Save).\n// 3. Klik \"Deploy\" -> \"Manage deployments\" -> ikon pensil (Edit) -> Version: \"New version\" -> \"Deploy\".\n//    (Jika belum pernah deploy: \"Deploy\" -> \"New deployment\" -> Type: \"Web app\"\n//     -> Execute as: \"Me\" -> Who has access: \"Anyone\" -> \"Deploy\").\n// 4. Salin \"Web app URL\" (/exec) ke Dashboard Admin -> tab \"GAS & PWA Code\" -> Simpan.\n// ============================================================================\n\nfunction getTargetSpreadsheet() {\n  const props = PropertiesService.getScriptProperties();\n  let ssId = props.getProperty('SPREADSHEET_ID');\n  let ss = null;\n\n  if (ssId) {\n    try {\n      ss = SpreadsheetApp.openById(ssId);\n    } catch (_) {\n      ss = null;\n    }\n  }\n\n  if (!ss) {\n    try {\n      ss = SpreadsheetApp.getActiveSpreadsheet();\n      if (ss) {\n        props.setProperty('SPREADSHEET_ID', ss.getId());\n      }\n    } catch (_) {\n      ss = null;\n    }\n  }\n\n  if (!ss) {\n    ss = SpreadsheetApp.create('HAGO_JP_Database');\n    props.setProperty('SPREADSHEET_ID', ss.getId());\n  }\n\n  return ss;\n}\n\nfunction doGet(e) {\n  try {\n    const params = (e && e.parameter) || {};\n    const action = params.action || 'getAll';\n\n    if (action === 'ping') {\n      const ss = getTargetSpreadsheet();\n      return jsonResponse({\n        success: true,\n        status: 'connected',\n        spreadsheetName: ss.getName(),\n        spreadsheetUrl: ss.getUrl(),\n        timestamp: new Date().toISOString()\n      });\n    }\n\n    if (action === 'getProducts') {\n      return jsonResponse({\n        success: true,\n        products: readSheetObjects('Products')\n      });\n    }\n\n    if (action === 'getRequests') {\n      return jsonResponse({\n        success: true,\n        requests: readSheetObjects('Requests')\n      });\n    }\n\n    if (action === 'deleteProduct' && params.id) {\n      deleteRowById('Products', params.id);\n      return jsonResponse({ success: true, id: params.id });\n    }\n\n    if (action === 'getAll') {\n      const configRaw = readKeyValue('Settings', 'config');\n      const catsRaw = readKeyValue('Settings', 'categories');\n      const adminRaw = readKeyValue('Settings', 'adminAccount');\n\n      let parsedSettings = null;\n      let parsedCategories = null;\n      let parsedAdmin = null;\n\n      try {\n        parsedSettings = configRaw ? JSON.parse(configRaw) : null;\n      } catch (_) {\n        parsedSettings = null;\n      }\n\n      try {\n        parsedCategories = catsRaw ? JSON.parse(catsRaw) : null;\n      } catch (_) {\n        parsedCategories = null;\n      }\n\n      try {\n        parsedAdmin = adminRaw ? JSON.parse(adminRaw) : null;\n      } catch (_) {\n        parsedAdmin = null;\n      }\n\n      return jsonResponse({\n        success: true,\n        products: readSheetObjects('Products'),\n        requests: readSheetObjects('Requests'),\n        settings: parsedSettings,\n        categories: parsedCategories,\n        adminAccount: parsedAdmin,\n        serverTime: new Date().toISOString()\n      });\n    }\n\n    return jsonResponse({ success: true, message: 'HAGO JP GAS Endpoint Active' });\n  } catch (err) {\n    return jsonResponse({\n      success: false,\n      error: err && err.message ? err.message : String(err)\n    });\n  }\n}\n\nfunction doPost(e) {\n  const lock = LockService.getScriptLock();\n  try {\n    lock.waitLock(20000);\n    const rawContents = (e && e.postData && e.postData.contents) || '{}';\n    const body = JSON.parse(rawContents);\n    const action = body.action || '';\n\n    if (action === 'uploadImage' && body.image) {\n      const url = saveBase64ImageToDrive(\n        body.image,\n        body.name || 'hago_' + Date.now()\n      );\n      return jsonResponse({ success: true, url: url });\n    }\n\n    if ((action === 'addProduct' || action === 'updateProduct') && body.data) {\n      const savedProduct = upsertObjectToSheet('Products', body.data);\n      return jsonResponse({\n        success: true,\n        id: savedProduct.id,\n        product: savedProduct\n      });\n    }\n\n    if (action === 'syncAllProducts' && Array.isArray(body.products)) {\n      const savedList = body.products.map(function (item) {\n        return upsertObjectToSheet('Products', item);\n      });\n      return jsonResponse({\n        success: true,\n        count: savedList.length,\n        products: savedList\n      });\n    }\n\n    if (action === 'deleteProduct' && body.id) {\n      deleteRowById('Products', body.id);\n      return jsonResponse({ success: true, id: body.id });\n    }\n\n    if (action === 'addRequest' && body.data) {\n      if (body.data.image && String(body.data.image).indexOf('data:image') === 0) {\n        body.data.image = saveBase64ImageToDrive(\n          body.data.image,\n          'req_' + (body.data.id || Date.now())\n        );\n      }\n      const savedReq = upsertObjectToSheet('Requests', body.data);\n      return jsonResponse({\n        success: true,\n        id: savedReq.id,\n        imageUrl: savedReq.image || ''\n      });\n    }\n\n    if (action === 'saveCategories' && Array.isArray(body.categories)) {\n      upsertKeyValue('Settings', 'categories', JSON.stringify(body.categories));\n      return jsonResponse({ success: true });\n    }\n\n    if (action === 'updateAdminAccount' && body.account) {\n      upsertKeyValue('Settings', 'adminAccount', JSON.stringify(body.account));\n      return jsonResponse({ success: true });\n    }\n\n    if (action === 'saveSettings') {\n      if (body.settings) {\n        upsertKeyValue('Settings', 'config', JSON.stringify(body.settings));\n      }\n      if (Array.isArray(body.categories)) {\n        upsertKeyValue('Settings', 'categories', JSON.stringify(body.categories));\n      }\n      if (Array.isArray(body.products)) {\n        body.products.forEach(function (item) {\n          upsertObjectToSheet('Products', item);\n        });\n      }\n      return jsonResponse({ success: true });\n    }\n\n    return jsonResponse({ success: true, action: action });\n  } catch (err) {\n    return jsonResponse({\n      success: false,\n      error: err && err.message ? err.message : String(err)\n    });\n  } finally {\n    try {\n      lock.releaseLock();\n    } catch (_) {}\n  }\n}\n\nfunction getOrCreateSheet(name, headers) {\n  const ss = getTargetSpreadsheet();\n  let sheet = ss.getSheetByName(name);\n  if (!sheet) {\n    sheet = ss.insertSheet(name);\n    if (headers && headers.length) {\n      sheet.appendRow(headers);\n    }\n  }\n  return sheet;\n}\n\nfunction readSheetObjects(name) {\n  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  if (values.length <= 1) return [];\n  const results = [];\n  for (let i = 1; i < values.length; i++) {\n    const raw = values[i][1];\n    if (!raw) continue;\n    try {\n      results.push(JSON.parse(raw));\n    } catch (_) {\n      results.push({ id: String(values[i][0]) });\n    }\n  }\n  return results;\n}\n\nfunction upsertObjectToSheet(name, obj) {\n  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);\n  const copy = JSON.parse(JSON.stringify(obj || {}));\n  const id = String(copy.id || Utilities.getUuid());\n  copy.id = id;\n\n  if (copy.image && String(copy.image).indexOf('data:image') === 0) {\n    copy.image = saveBase64ImageToDrive(copy.image, id + '_main');\n  }\n\n  if (Array.isArray(copy.images)) {\n    copy.images = copy.images.map(function (img, idx) {\n      if (img && String(img).indexOf('data:image') === 0) {\n        return saveBase64ImageToDrive(img, id + '_' + idx);\n      }\n      return img;\n    });\n    if (\n      (!copy.image || String(copy.image).indexOf('data:image') === 0) &&\n      copy.images.length > 0\n    ) {\n      copy.image = copy.images[0];\n    }\n  }\n\n  let serialized = JSON.stringify(copy);\n  if (serialized.length > 48000 && Array.isArray(copy.images) && copy.images.length > 1) {\n    copy.images = [copy.images[0]];\n    serialized = JSON.stringify(copy);\n  }\n\n  const values = sheet.getDataRange().getValues();\n  for (let i = 1; i < values.length; i++) {\n    if (String(values[i][0]) === id) {\n      sheet.getRange(i + 1, 2, 1, 2).setValues([[serialized, new Date()]]);\n      return copy;\n    }\n  }\n  sheet.appendRow([id, serialized, new Date()]);\n  return copy;\n}\n\nfunction saveBase64ImageToDrive(dataUrl, fileName) {\n  try {\n    const parts = String(dataUrl).split(',');\n    if (parts.length < 2) return dataUrl;\n    const mimeMatch = parts[0].match(/:(.*?);/);\n    const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';\n    const bytes = Utilities.base64Decode(parts[1]);\n    const blob = Utilities.newBlob(bytes, mimeType, fileName + '.jpg');\n\n    const folders = DriveApp.getFoldersByName('HAGO_JP_Uploads');\n    const folder = folders.hasNext()\n      ? folders.next()\n      : DriveApp.createFolder('HAGO_JP_Uploads');\n    const file = folder.createFile(blob);\n    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\n    return 'https://lh3.googleusercontent.com/d/' + file.getId() + '=w1200';\n  } catch (e) {\n    return dataUrl;\n  }\n}\n\nfunction deleteRowById(name, id) {\n  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  for (let i = values.length - 1; i >= 1; i--) {\n    if (String(values[i][0]) === String(id)) {\n      sheet.deleteRow(i + 1);\n    }\n  }\n}\n\nfunction readKeyValue(name, key) {\n  const sheet = getOrCreateSheet(name, ['key', 'value', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  for (let i = 1; i < values.length; i++) {\n    if (String(values[i][0]) === String(key)) {\n      return String(values[i][1] || '');\n    }\n  }\n  return '';\n}\n\nfunction upsertKeyValue(name, key, val) {\n  const sheet = getOrCreateSheet(name, ['key', 'value', 'updatedAt']);\n  const values = sheet.getDataRange().getValues();\n  for (let i = 1; i < values.length; i++) {\n    if (String(values[i][0]) === String(key)) {\n      sheet.getRange(i + 1, 2, 1, 2).setValues([[val, new Date()]]);\n      return;\n    }\n  }\n  sheet.appendRow([key, val, new Date()]);\n}\n\nfunction jsonResponse(payload) {\n  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(\n    ContentService.MimeType.JSON\n  );\n}";

function cleanWaNumber(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '6281234567890';
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('8')) return '62' + digits;
  return digits;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount || 0);
}

async function compressImageFile(
  file: File,
  maxDimension = 1000,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('Gagal memproses gambar'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
}

export function App() {
  const [activeTab, setActiveTab] = useState<
    'home' | 'catalog' | 'request' | 'howto' | 'about' | 'admin'
  >('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('hago_jp_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [categories, setCategories] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('hago_jp_categories');
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
    } catch {
      return DEFAULT_CATEGORIES;
    }
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem('hago_jp_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [requests, setRequests] = useState<CustomRequestItem[]>(() => {
    try {
      const saved = localStorage.getItem('hago_jp_requests');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [adminAccount, setAdminAccount] = useState<{
    username: string;
    password: string;
  }>(() => {
    try {
      const saved = localStorage.getItem('hago_jp_admin_account');
      return saved
        ? JSON.parse(saved)
        : { username: 'admin', password: 'japan2026' };
    } catch {
      return { username: 'admin', password: 'japan2026' };
    }
  });

  const [gasUrl, setGasUrl] = useState<string>(() => {
    return localStorage.getItem('hago_jp_gas_url') || EMBEDDED_GAS_URL || '';
  });

  const [gasStatus, setGasStatus] = useState<'idle' | 'syncing' | 'connected' | 'error'>('idle');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeModalImageIdx, setActiveModalImageIdx] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const [reqName, setReqName] = useState('');
  const [reqWa, setReqWa] = useState('');
  const [reqItem, setReqItem] = useState('');
  const [reqStore, setReqStore] = useState('');
  const [reqNotes, setReqNotes] = useState('');
  const [reqImage, setReqImage] = useState('');
  const [isUploadingReqImage, setIsUploadingReqImage] = useState(false);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [adminSubTab, setAdminSubTab] = useState<
    'products' | 'categories' | 'requests' | 'content' | 'account' | 'gas'
  >('products');

  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState(DEFAULT_CATEGORIES[0] || 'Umum');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStatus, setProdStatus] = useState<'Ready Stock' | 'Pre-Order' | 'Limited'>('Pre-Order');
  const [prodImages, setProdImages] = useState<string[]>([]);
  const [prodImageUrlInput, setProdImageUrlInput] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodFeatured, setProdFeatured] = useState(true);
  const [isUploadingProdImg, setIsUploadingProdImg] = useState(false);

  const [newCategoryName, setNewCategoryName] = useState('');
  const [currentPassInput, setCurrentPassInput] = useState('');
  const [newAdminUser, setNewAdminUser] = useState(adminAccount.username);
  const [newAdminPass, setNewAdminPass] = useState('');
  const [isUploadingHeroImg, setIsUploadingHeroImg] = useState(false);
  const [copiedGas, setCopiedGas] = useState(false);

  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
  } | null>(null);

  const showToast = (
    message: string,
    type: 'success' | 'error' | 'info' = 'success'
  ) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    try { localStorage.setItem('hago_jp_products', JSON.stringify(products)); } catch {}
  }, [products]);

  useEffect(() => {
    try { localStorage.setItem('hago_jp_categories', JSON.stringify(categories)); } catch {}
  }, [categories]);

  useEffect(() => {
    try { localStorage.setItem('hago_jp_settings', JSON.stringify(settings)); } catch {}
  }, [settings]);

  useEffect(() => {
    try { localStorage.setItem('hago_jp_requests', JSON.stringify(requests)); } catch {}
  }, [requests]);

  useEffect(() => {
    try { localStorage.setItem('hago_jp_admin_account', JSON.stringify(adminAccount)); } catch {}
  }, [adminAccount]);

  const isValidGasUrl = (url: string) =>
    url.trim().startsWith('https://script.google.com/macros/s/');

  const postToGas = async (payload: Record<string, unknown>, targetUrl = gasUrl) => {
    if (!isValidGasUrl(targetUrl)) return null;
    try {
      const res = await fetch(targetUrl.trim(), {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return await res.json();
    } catch {
      return null;
    }
  };

  const uploadSingleImageToCloud = async (
    base64Data: string,
    prefix: string
  ): Promise<string> => {
    if (!isValidGasUrl(gasUrl)) return base64Data;
    const res = await postToGas({
      action: 'uploadImage',
      image: base64Data,
      name: prefix + '_' + Date.now()
    });
    if (res && res.success && res.url) return String(res.url);
    return base64Data;
  };

  const fetchRemoteData = async (targetUrl = gasUrl, silent = true) => {
    if (!isValidGasUrl(targetUrl)) return;
    setGasStatus('syncing');
    try {
      const separator = targetUrl.includes('?') ? '&' : '?';
      const res = await fetch(
        targetUrl.trim() + separator + 'action=getAll&_t=' + Date.now(),
        { method: 'GET', redirect: 'follow' }
      );
      const data = await res.json();
      if (data && data.success) {
        if (Array.isArray(data.products) && data.products.length > 0) {
          const localMap = new Map<string, Product>(products.map((p) => [p.id, p]));
          const merged: Product[] = data.products.map((rp: Partial<Product>) => {
            const id = String(rp.id || '');
            const localMatch = localMap.get(id);
            const imgs =
              Array.isArray(rp.images) && rp.images.length > 0
                ? rp.images
                : rp.image
                ? [rp.image]
                : localMatch?.images || [];
            return {
              id,
              name: rp.name || localMatch?.name || 'Produk Jepang',
              category: rp.category || localMatch?.category || categories[0] || 'Umum',
              price: Number(rp.price ?? localMatch?.price ?? 0),
              status: rp.status || localMatch?.status || 'Pre-Order',
              image: rp.image || imgs[0] || localMatch?.image || '',
              images: imgs,
              description: rp.description || localMatch?.description || '',
              featured: rp.featured !== undefined ? Boolean(rp.featured) : true
            };
          });
          setProducts(merged);
        }
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(data.categories);
        }
        if (Array.isArray(data.requests)) {
          setRequests(data.requests);
        }
        if (data.settings && typeof data.settings === 'object') {
          setSettings((prev) => ({
            ...prev,
            ...data.settings,
            waNumber: data.settings.waNumber
              ? cleanWaNumber(data.settings.waNumber)
              : prev.waNumber
          }));
        }
        if (data.adminAccount && data.adminAccount.username) {
          setAdminAccount(data.adminAccount);
        }
        setGasStatus('connected');
        if (!silent) showToast('Data berhasil disinkronkan dari Google Sheets!', 'success');
      } else {
        setGasStatus('error');
        if (!silent) showToast('Gagal membaca data dari Google Sheets.', 'error');
      }
    } catch {
      setGasStatus('error');
      if (!silent) showToast('Koneksi ke Google Apps Script gagal.', 'error');
    }
  };

  useEffect(() => {
    if (isValidGasUrl(gasUrl)) {
      fetchRemoteData(gasUrl, true);
    }
  }, []);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(product.name + ' masuk keranjang!', 'success');
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalCartItems = useMemo(
    () => cart.reduce((sum, i) => sum + i.quantity, 0),
    [cart]
  );

  const totalCartPrice = useMemo(
    () => cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [cart]
  );

  const openWhatsApp = (text: string) => {
    const wa = cleanWaNumber(settings.waNumber);
    window.open('https://wa.me/' + wa + '?text=' + encodeURIComponent(text), '_blank');
  };

  const handleCheckoutWa = () => {
    if (cart.length === 0) return;
    const lines = cart.map(
      (i, idx) =>
        (idx + 1) + '. ' + i.product.name + ' (' + i.quantity + 'x) — ' + formatRupiah(i.product.price * i.quantity)
    );
    const msg =
      'Halo Admin HAGO JP! Saya ingin order jastip:\n\n' +
      lines.join('\n') +
      '\n\n*Estimasi Total:* ' +
      formatRupiah(totalCartPrice) +
      '\nMohon konfirmasi ketersediaan & detail pembayarannya ya.';
    openWhatsApp(msg);
  };

  const handleRequestImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingReqImage(true);
    try {
      const compressed = await compressImageFile(file, 900, 0.8);
      const uploadedUrl = await uploadSingleImageToCloud(compressed, 'req');
      setReqImage(uploadedUrl);
      showToast('Foto referensi berhasil diunggah!', 'success');
    } catch {
      showToast('Gagal mengunggah foto.', 'error');
    } finally {
      setIsUploadingReqImage(false);
      e.target.value = '';
    }
  };

  const handleHeroImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingHeroImg(true);
    try {
      const compressed = await compressImageFile(file, 1200, 0.82);
      const uploadedUrl = await uploadSingleImageToCloud(compressed, 'hero');
      setSettings((prev) => ({ ...prev, heroImage: uploadedUrl }));
      showToast('Gambar Hero berhasil diunggah! Klik Simpan Semua Perubahan.', 'success');
    } catch {
      showToast('Gagal mengunggah gambar Hero.', 'error');
    } finally {
      setIsUploadingHeroImg(false);
      e.target.value = '';
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqName.trim() || !reqItem.trim()) {
      showToast('Nama dan nama barang wajib diisi.', 'error');
      return;
    }

    const newReq: CustomRequestItem = {
      id: 'req-' + Date.now(),
      customerName: reqName.trim(),
      whatsapp: reqWa.trim(),
      itemName: reqItem.trim(),
      storeOrLink: reqStore.trim(),
      notes: reqNotes.trim(),
      image: reqImage,
      createdAt: new Date().toLocaleString('id-ID')
    };

    setRequests((prev) => [newReq, ...prev]);
    if (isValidGasUrl(gasUrl)) {
      await postToGas({ action: 'addRequest', data: newReq });
    }

    const imgLine =
      reqImage && reqImage.startsWith('http')
        ? '\n*Foto Referensi:* ' + reqImage
        : reqImage
        ? '\n*Foto Referensi:* (Terlampir di sistem Admin HAGO JP)'
        : '';

    const waText =
      'Halo Admin HAGO JP! Saya ingin *Request Barang Custom Jepang*:\n\n*Nama:* ' +
      newReq.customerName +
      '\n*No. WA:* ' +
      (newReq.whatsapp || '-') +
      '\n*Barang Dicari:* ' +
      newReq.itemName +
      '\n*Toko / Link:* ' +
      (newReq.storeOrLink || '-') +
      '\n*Catatan:* ' +
      (newReq.notes || '-') +
      imgLine +
      '\n\nMohon info estimasi harganya ya!';

    showToast('Request tersimpan & mengarahkan ke WhatsApp...', 'success');
    openWhatsApp(waText);

    setReqName('');
    setReqWa('');
    setReqItem('');
    setReqStore('');
    setReqNotes('');
    setReqImage('');
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser.trim() === adminAccount.username && loginPass === adminAccount.password) {
      setIsAdminLoggedIn(true);
      setLoginPass('');
      showToast('Selamat datang di Dashboard Admin HAGO JP!', 'success');
    } else {
      showToast('Username atau password admin salah.', 'error');
    }
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setProdName('');
    setProdCategory(categories[0] || DEFAULT_CATEGORIES[0] || 'Umum');
    setProdPrice('');
    setProdStatus('Pre-Order');
    setProdImages([]);
    setProdImageUrlInput('');
    setProdDesc('');
    setProdFeatured(true);
  };

  const handleEditProductClick = (p: Product) => {
    setEditingProductId(p.id);
    setProdName(p.name);
    setProdCategory(p.category);
    setProdPrice(String(p.price));
    setProdStatus(p.status);
    setProdImages(
      Array.isArray(p.images) && p.images.length > 0
        ? p.images
        : p.image
        ? [p.image]
        : []
    );
    setProdDesc(p.description);
    setProdFeatured(Boolean(p.featured));
    setAdminSubTab('products');
  };

  const handleProductMultiImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setIsUploadingProdImg(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const compressed = await compressImageFile(file, 1000, 0.8);
        const url = await uploadSingleImageToCloud(compressed, 'prod');
        uploadedUrls.push(url);
      }
      setProdImages((prev) => [...prev, ...uploadedUrls]);
      showToast(uploadedUrls.length + ' foto produk berhasil ditambahkan!', 'success');
    } catch {
      showToast('Gagal mengunggah beberapa foto.', 'error');
    } finally {
      setIsUploadingProdImg(false);
      e.target.value = '';
    }
  };

  const handleAddProductImageUrl = () => {
    if (!prodImageUrlInput.trim()) return;
    setProdImages((prev) => [...prev, prodImageUrlInput.trim()]);
    setProdImageUrlInput('');
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodPrice) {
      showToast('Nama produk dan harga wajib diisi.', 'error');
      return;
    }

    const finalImages =
      prodImages.length > 0
        ? prodImages
        : ['https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=80'];

    const productObj: Product = {
      id: editingProductId || 'jp-' + Date.now(),
      name: prodName.trim(),
      category: prodCategory,
      price: Number(prodPrice) || 0,
      status: prodStatus,
      image: finalImages[0],
      images: finalImages,
      description: prodDesc.trim(),
      featured: prodFeatured
    };

    const updatedProducts = editingProductId
      ? products.map((p) => (p.id === editingProductId ? productObj : p))
      : [productObj, ...products];

    setProducts(updatedProducts);
    resetProductForm();

    if (isValidGasUrl(gasUrl)) {
      setGasStatus('syncing');
      const res = await postToGas({
        action: editingProductId ? 'updateProduct' : 'addProduct',
        data: productObj
      });
      if (res && res.success) {
        setGasStatus('connected');
        showToast('Produk tersimpan & tersinkronisasi ke Google Sheets!', 'success');
      } else {
        setGasStatus('error');
        showToast('Tersimpan lokal, namun gagal sinkron ke Google Sheets.', 'error');
      }
    } else {
      showToast(editingProductId ? 'Produk berhasil diperbarui!' : 'Produk baru ditambahkan!', 'success');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (isValidGasUrl(gasUrl)) {
      await postToGas({ action: 'deleteProduct', id });
    }
    showToast('Produk dihapus.', 'info');
  };

  const handleSaveAllSettings = async () => {
    const normalizedSettings: SiteSettings = {
      ...settings,
      waNumber: cleanWaNumber(settings.waNumber)
    };
    setSettings(normalizedSettings);
    localStorage.setItem('hago_jp_settings', JSON.stringify(normalizedSettings));
    localStorage.setItem('hago_jp_categories', JSON.stringify(categories));
    localStorage.setItem('hago_jp_products', JSON.stringify(products));

    if (isValidGasUrl(gasUrl)) {
      setGasStatus('syncing');
      const res = await postToGas({
        action: 'saveSettings',
        settings: normalizedSettings,
        categories,
        products
      });
      if (res && res.success) {
        setGasStatus('connected');
        showToast('Semua pengaturan & katalog berhasil disimpan ke Google Sheets!', 'success');
      } else {
        setGasStatus('error');
        showToast('Tersimpan di browser, namun gagal sinkron ke Google Sheets.', 'error');
      }
    } else {
      showToast('Semua perubahan berhasil disimpan!', 'success');
    }
  };

  const handleUpdateAdminAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPassInput !== adminAccount.password) {
      showToast('Password saat ini tidak sesuai.', 'error');
      return;
    }
    if (!newAdminUser.trim() || newAdminPass.length < 4) {
      showToast('Username wajib diisi dan password minimal 4 karakter.', 'error');
      return;
    }
    const updated = { username: newAdminUser.trim(), password: newAdminPass };
    setAdminAccount(updated);
    setCurrentPassInput('');
    setNewAdminPass('');
    if (isValidGasUrl(gasUrl)) {
      await postToGas({ action: 'updateAdminAccount', account: updated });
    }
    showToast('Username & password admin berhasil diperbarui!', 'success');
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'Semua' || p.category === selectedCategory;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const featuredProducts = useMemo(
    () => products.filter((p) => p.featured).slice(0, 4),
    [products]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] text-slate-900 font-sans">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-bounce">
          <div
            className={
              'px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2.5 ' +
              (toast.type === 'error'
                ? 'bg-rose-600 text-white border-rose-700'
                : toast.type === 'info'
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-emerald-600 text-white border-emerald-700')
            }
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      <div className="bg-red-700 text-white text-xs font-medium py-2 px-4 text-center tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>{settings.topBannerText}</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="relative flex items-center gap-1.5">
              <div className="font-black text-xl leading-none tracking-tighter text-slate-900">
                <div>HA</div>
                <div>GO</div>
              </div>
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-slate-900 fill-current">
                  <path d="M12 2L8 6h8l-4-4zm-5 6l-2 2h14l-2-2H7zm-1 4l-2 2h16l-2-2H6zm2 4v5h3v-3h2v3h3v-5H8z" />
                </svg>
              </div>
              <span className="text-[10px] font-black text-slate-700 self-end">JP</span>
            </div>
            <div className="hidden sm:block h-8 w-px bg-slate-200 mx-1" />
            <div className="hidden sm:block">
              <div className="font-extrabold text-sm tracking-wide text-slate-900">
                HAGO <span className="text-red-600">JP</span>
              </div>
              <div className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                YOUR PERSONAL SHOPPING PARTNER
              </div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-bold">
            {[
              { id: 'home', label: 'Home' },
              { id: 'catalog', label: 'Katalog' },
              { id: 'request', label: 'Request Barang' },
              { id: 'howto', label: 'Cara Order' },
              { id: 'about', label: 'Tentang Kami' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as typeof activeTab)}
                className={
                  'transition-colors ' +
                  (activeTab === item.id ? 'text-red-600' : 'text-slate-700 hover:text-red-600')
                }
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {isAdminLoggedIn && (
              <button
                onClick={() => setActiveTab('admin')}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 border border-slate-200"
              >
                <Settings className="w-3.5 h-3.5 text-rose-600" />
                <span>Panel Admin</span>
              </button>
            )}

            <button
              onClick={() => setCartOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 shadow-sm flex items-center gap-2 text-sm font-bold text-slate-800"
            >
              <ShoppingBag className="w-4 h-4 text-slate-700" />
              <span>Keranjang</span>
              <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs font-extrabold flex items-center justify-center">
                {totalCartItems}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl border border-slate-200 text-slate-700"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'catalog', label: 'Katalog' },
              { id: 'request', label: 'Request Barang' },
              { id: 'howto', label: 'Cara Order' },
              { id: 'about', label: 'Tentang Kami' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as typeof activeTab);
                  setMobileMenuOpen(false);
                }}
                className={
                  'block w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold ' +
                  (activeTab === item.id
                    ? 'bg-rose-50 text-red-600'
                    : 'text-slate-700 hover:bg-slate-50')
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="space-y-16 pb-16">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-sm text-[11px] font-extrabold tracking-wider text-slate-700 uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                    <span>{settings.heroBadge}</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-slate-950 leading-[1.08]">
                    {settings.heroTitle}
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                    {settings.heroSubtitle}
                  </p>

                  <div className="grid sm:grid-cols-3 gap-3 pt-1">
                    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600">
                        <Plane className="w-3.5 h-3.5" />
                        <span>{settings.flightLabel}</span>
                      </div>
                      <p className="font-bold text-slate-900 text-xs mt-1">{settings.flightInfo}</p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700">
                        <Coins className="w-3.5 h-3.5" />
                        <span>{settings.rateLabel}</span>
                      </div>
                      <p className="font-bold text-slate-900 text-xs mt-1">{settings.rateInfo}</p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{settings.guaranteeLabel}</span>
                      </div>
                      <p className="font-bold text-slate-900 text-xs mt-1">{settings.guaranteeInfo}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => setActiveTab('catalog')}
                      className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-600/20 flex items-center gap-2 transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Jelajahi Katalog</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('request')}
                      className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-sm flex items-center gap-2 transition-all"
                    >
                      <span>Request Barang Custom</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-white rounded-3xl p-5 shadow-xl shadow-slate-200/60 border border-slate-100 space-y-4">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-b from-rose-50/80 via-white to-stone-100 border border-slate-100 flex items-center justify-center">
                      {settings.heroImage ? (
                        <img
                          src={settings.heroImage}
                          alt="Hero Showcase"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <svg viewBox="0 0 400 280" className="w-full h-full">
                          <rect width="400" height="230" fill="#fdf2f4" />
                          <rect y="230" width="400" height="50" fill="#f1efe9" />
                          <circle cx="305" cy="82" r="34" fill="#dc2626" />
                          <circle cx="255" cy="58" r="4" fill="#fda4af" />
                          <circle cx="115" cy="112" r="5" fill="#fda4af" />
                          <circle cx="355" cy="108" r="5" fill="#fda4af" />
                          <ellipse cx="92" cy="56" rx="34" ry="8" fill="#ece9e2" />
                          <polygon points="180,82 65,230 295,230" fill="#18181b" />
                          <polygon points="180,82 145,128 164,122 180,134 196,122 215,128" fill="#ffffff" />
                          <rect x="285" y="148" width="8" height="82" fill="#dc2626" />
                          <rect x="333" y="148" width="8" height="82" fill="#dc2626" />
                          <path d="M270 140 Q313 150 356 140 L352 149 Q313 156 274 149 Z" fill="#b91c1c" />
                          <rect x="276" y="164" width="74" height="7" rx="2" fill="#dc2626" />
                        </svg>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs pt-1 px-1">
                      <span className="font-semibold text-slate-700">{settings.heroCaptionLeft}</span>
                      <span className="font-bold text-red-600 shrink-0">{settings.heroCaptionRight}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-red-600">
                    PILIHAN FAVORIT
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                    Produk Jastip Terpopuler
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="text-sm font-bold text-red-600 hover:text-red-700"
                >
                  Lihat Semua Katalog →
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group"
                  >
                    <div
                      onClick={() => {
                        setSelectedProduct(product);
                        setActiveModalImageIdx(0);
                      }}
                      className="relative aspect-square bg-slate-100 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-white/95 text-slate-800 shadow-sm">
                        {product.status}
                      </span>
                      {product.images && product.images.length > 1 && (
                        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-900/80 text-white">
                          +{product.images.length - 1} foto
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-[11px] font-bold text-rose-600">{product.category}</div>
                        <h3
                          onClick={() => {
                            setSelectedProduct(product);
                            setActiveModalImageIdx(0);
                          }}
                          className="font-extrabold text-sm text-slate-900 line-clamp-2 mt-1 cursor-pointer hover:text-red-600"
                        >
                          {product.name}
                        </h3>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="font-black text-slate-900 text-sm">{formatRupiah(product.price)}</div>
                        <button
                          onClick={() => addToCart(product)}
                          className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Titip</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'catalog' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900">{settings.catalogTitle}</h1>
              <p className="text-slate-600 text-sm max-w-2xl">{settings.catalogSubtitle}</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="flex flex-wrap gap-2">
                {['Semua', ...categories].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={
                      'px-4 py-2 rounded-xl text-xs font-bold transition-all ' +
                      (selectedCategory === cat
                        ? 'bg-red-600 text-white shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-red-300')
                    }
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari produk Jepang..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <p className="font-bold text-slate-700">Produk tidak ditemukan untuk filter ini.</p>
                <button
                  onClick={() => setActiveTab('request')}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                >
                  Ajukan Request Barang Custom
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                  >
                    <div
                      onClick={() => {
                        setSelectedProduct(product);
                        setActiveModalImageIdx(0);
                      }}
                      className="relative aspect-square bg-slate-100 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-white/95 text-slate-800 shadow-sm">
                        {product.status}
                      </span>
                      {product.images && product.images.length > 1 && (
                        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-900/80 text-white">
                          {product.images.length} foto
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-[11px] font-bold text-rose-600">{product.category}</div>
                        <h3
                          onClick={() => {
                            setSelectedProduct(product);
                            setActiveModalImageIdx(0);
                          }}
                          className="font-extrabold text-sm text-slate-900 mt-1 cursor-pointer hover:text-red-600"
                        >
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">{product.description}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="font-black text-slate-900 text-sm">{formatRupiah(product.price)}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              openWhatsApp(
                                'Halo Admin HAGO JP! Saya mau tanya produk: *' +
                                  product.name +
                                  '* (' +
                                  formatRupiah(product.price) +
                                  ')'
                              )
                            }
                            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                            title="Tanya via WA"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => addToCart(product)}
                            className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                          >
                            + Keranjang
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'request' && (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900">{settings.requestTitle}</h1>
              <p className="text-sm text-slate-600">{settings.requestSubtitle}</p>
            </div>

            <form
              onSubmit={handleSubmitRequest}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap *</label>
                  <input
                    type="text"
                    required
                    value={reqName}
                    onChange={(e) => setReqName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp Anda</label>
                  <input
                    type="text"
                    value={reqWa}
                    onChange={(e) => setReqWa(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Barang / Varian / Ukuran *</label>
                <input
                  type="text"
                  required
                  value={reqItem}
                  onChange={(e) => setReqItem(e.target.value)}
                  placeholder="Contoh: Seiko 5 Sports SBSA225 atau Uniqlo U Airism Size L"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Toko di Jepang / Link Referensi</label>
                <input
                  type="text"
                  value={reqStore}
                  onChange={(e) => setReqStore(e.target.value)}
                  placeholder="Contoh: Don Quijote Shibuya / Bic Camera / Link URL"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Upload Foto Referensi Barang (Opsional)</label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer text-xs font-bold text-slate-700 flex items-center gap-2">
                    <Upload className="w-4 h-4 text-red-600" />
                    <span>{isUploadingReqImage ? 'Mengunggah foto...' : 'Pilih Foto Referensi'}</span>
                    <input type="file" accept="image/*" onChange={handleRequestImageUpload} className="hidden" />
                  </label>
                  {reqImage && (
                    <div className="flex items-center gap-2">
                      <img src={reqImage} alt="Preview" className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                      <button type="button" onClick={() => setReqImage('')} className="text-xs text-rose-600 font-bold">
                        Hapus
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Tambahan</label>
                <textarea
                  rows={3}
                  value={reqNotes}
                  onChange={(e) => setReqNotes(e.target.value)}
                  placeholder="Warna cadangan, batas harga maksimal, dll."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isUploadingReqImage}
                className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/20"
              >
                <Send className="w-4 h-4" />
                <span>{isUploadingReqImage ? 'Mengunggah foto...' : 'Kirim Request & Lanjut ke WhatsApp'}</span>
              </button>
            </form>
          </section>
        )}

        {activeTab === 'howto' && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900">{settings.howToTitle}</h1>
              <p className="text-sm text-slate-600">{settings.howToSubtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { num: '01', title: settings.step1Title, desc: settings.step1Desc },
                { num: '02', title: settings.step2Title, desc: settings.step2Desc },
                { num: '03', title: settings.step3Title, desc: settings.step3Desc },
                { num: '04', title: settings.step4Title, desc: settings.step4Desc }
              ].map((step) => (
                <div key={step.num} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
                  <span className="inline-block px-3 py-1 rounded-xl bg-rose-50 text-red-600 font-black text-xs">
                    LANGKAH {step.num}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'about' && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
            <h1 className="text-3xl font-black text-slate-900">{settings.aboutTitle}</h1>
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>{settings.aboutPara1}</p>
              <p>{settings.aboutPara2}</p>
            </div>
          </section>
        )}

        {activeTab === 'admin' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
            {!isAdminLoggedIn ? (
              <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 text-red-600 flex items-center justify-center mx-auto">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-black text-slate-900">Login Admin HAGO JP</h2>
                  <p className="text-xs text-slate-500">
                    Kelola katalog, konten website, dan sinkronisasi Google Sheets
                  </p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Username</label>
                    <input
                      type="text"
                      required
                      value={loginUser}
                      onChange={(e) => setLoginUser(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                    <input
                      type="password"
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm"
                  >
                    Masuk Dashboard Admin
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-5 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-slate-900">Dashboard Admin HAGO JP</h2>
                    <div className="flex items-center gap-2 text-xs mt-1">
                      <span
                        className={
                          'inline-block w-2 h-2 rounded-full ' +
                          (gasStatus === 'connected'
                            ? 'bg-emerald-500'
                            : gasStatus === 'syncing'
                            ? 'bg-amber-500'
                            : 'bg-slate-400')
                        }
                      />
                      <span className="text-slate-500 font-semibold">
                        Status Cloud:{' '}
                        {gasStatus === 'connected'
                          ? 'Terhubung Google Sheets'
                          : gasStatus === 'syncing'
                          ? 'Menyinkronkan...'
                          : 'Penyimpanan Lokal (Atur GAS URL untuk sinkronisasi publik)'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleSaveAllSettings}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Simpan Semua Perubahan</span>
                    </button>
                    <button
                      onClick={() => setIsAdminLoggedIn(false)}
                      className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'products', label: 'Produk & Multi-Foto', icon: Package },
                    { id: 'categories', label: 'Kategori', icon: FolderPlus },
                    { id: 'requests', label: 'Request Masuk (' + requests.length + ')', icon: Send },
                    { id: 'content', label: 'Konten, WA & Info', icon: Edit3 },
                    { id: 'account', label: 'Akun Admin', icon: UserCog },
                    { id: 'gas', label: 'GAS & PWA Code', icon: Database }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setAdminSubTab(tab.id as typeof adminSubTab)}
                        className={
                          'px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ' +
                          (adminSubTab === tab.id
                            ? 'bg-red-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 border border-slate-200 hover:border-red-300')
                        }
                      >
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {adminSubTab === 'products' && (
                  <div className="grid lg:grid-cols-12 gap-6">
                    <form
                      onSubmit={handleSaveProduct}
                      className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 space-y-4 h-fit"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-base text-slate-900">
                          {editingProductId ? 'Edit Produk' : 'Tambah Produk Baru'}
                        </h3>
                        {editingProductId && (
                          <button
                            type="button"
                            onClick={resetProductForm}
                            className="text-xs font-bold text-slate-500 hover:text-slate-800"
                          >
                            Batal Edit
                          </button>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Nama Produk *</label>
                        <input
                          type="text"
                          required
                          value={prodName}
                          onChange={(e) => setProdName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                          <select
                            value={prodCategory}
                            onChange={(e) => setProdCategory(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                          >
                            {categories.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
                          <select
                            value={prodStatus}
                            onChange={(e) =>
                              setProdStatus(e.target.value as 'Ready Stock' | 'Pre-Order' | 'Limited')
                            }
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                          >
                            <option value="Pre-Order">Pre-Order</option>
                            <option value="Ready Stock">Ready Stock</option>
                            <option value="Limited">Limited</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Harga (IDR) *</label>
                        <input
                          type="number"
                          required
                          value={prodPrice}
                          onChange={(e) => setProdPrice(e.target.value)}
                          placeholder="250000"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700">
                          Foto Produk (Bisa Upload Banyak Foto)
                        </label>
                        <label className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-red-400 cursor-pointer flex items-center justify-center gap-2 text-xs font-bold text-slate-700">
                          <Upload className="w-4 h-4 text-red-600" />
                          <span>
                            {isUploadingProdImg ? 'Mengunggah foto...' : 'Upload Foto dari Perangkat (Multi)'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleProductMultiImageUpload}
                            className="hidden"
                          />
                        </label>

                        <div className="flex gap-2">
                          <input
                            type="url"
                            value={prodImageUrlInput}
                            onChange={(e) => setProdImageUrlInput(e.target.value)}
                            placeholder="Atau tempel URL foto..."
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={handleAddProductImageUrl}
                            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold"
                          >
                            + URL
                          </button>
                        </div>

                        {prodImages.length > 0 && (
                          <div className="grid grid-cols-4 gap-2 pt-1">
                            {prodImages.map((img, idx) => (
                              <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group">
                                <img src={img} alt={'Foto ' + (idx + 1)} className="w-full h-full object-cover" />
                                <button
                                  type="button"
                                  onClick={() => setProdImages((prev) => prev.filter((_, i) => i !== idx))}
                                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px]"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Produk</label>
                        <textarea
                          rows={3}
                          value={prodDesc}
                          onChange={(e) => setProdDesc(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                        />
                      </div>

                      <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={prodFeatured}
                          onChange={(e) => setProdFeatured(e.target.checked)}
                          className="rounded text-red-600"
                        />
                        <span>Tampilkan di Pilihan Favorit Halaman Home</span>
                      </label>

                      <button
                        type="submit"
                        disabled={isUploadingProdImg}
                        className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm"
                      >
                        {editingProductId ? 'Update Produk' : 'Simpan Produk Baru'}
                      </button>
                    </form>

                    <div className="lg:col-span-7 space-y-3">
                      {products.map((p) => (
                        <div
                          key={p.id}
                          className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover border border-slate-100 shrink-0" />
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-rose-600">{p.category} • {p.status}</div>
                              <h4 className="font-extrabold text-sm text-slate-900 truncate">{p.name}</h4>
                              <div className="text-xs font-bold text-slate-600 mt-0.5">
                                {formatRupiah(p.price)} • {p.images?.length || 1} foto
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => handleEditProductClick(p)}
                              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                              title="Edit"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600"
                              title="Hapus"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminSubTab === 'categories' && (
                  <div className="max-w-xl bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                    <h3 className="font-extrabold text-base text-slate-900">Kelola Kategori Produk</h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Nama kategori baru..."
                        className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newCategoryName.trim()) return;
                          setCategories((prev) => [...prev, newCategoryName.trim()]);
                          setNewCategoryName('');
                        }}
                        className="px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                      >
                        Tambah
                      </button>
                    </div>
                    <div className="space-y-2">
                      {categories.map((cat, idx) => (
                        <div key={idx} className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold">
                          <span>{cat}</span>
                          <button
                            onClick={() => setCategories((prev) => prev.filter((_, i) => i !== idx))}
                            className="text-rose-600 text-xs font-bold"
                          >
                            Hapus
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminSubTab === 'requests' && (
                  <div className="space-y-3">
                    {requests.length === 0 ? (
                      <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 text-sm text-slate-500">
                        Belum ada request custom dari pelanggan.
                      </div>
                    ) : (
                      requests.map((r) => (
                        <div key={r.id} className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="text-xs text-slate-400">{r.createdAt}</div>
                            <h4 className="font-extrabold text-base text-slate-900">{r.itemName}</h4>
                            <p className="text-xs text-slate-600">
                              Pemesan: <strong>{r.customerName}</strong> ({r.whatsapp || '-'})
                            </p>
                            {r.storeOrLink && <p className="text-xs text-slate-600">Toko/Link: {r.storeOrLink}</p>}
                            {r.notes && <p className="text-xs text-slate-500">Catatan: {r.notes}</p>}
                          </div>
                          {r.image && (
                            <img src={r.image} alt={r.itemName} className="w-20 h-20 rounded-xl object-cover border border-slate-200" />
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {adminSubTab === 'content' && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                      <label className="block text-xs font-extrabold text-emerald-800">
                        Nomor WhatsApp Admin (Boleh format 08... atau 628...)
                      </label>
                      <input
                        type="text"
                        value={settings.waNumber}
                        onChange={(e) => setSettings({ ...settings, waNumber: e.target.value })}
                        placeholder="081234567890"
                        className="w-full sm:w-80 px-4 py-2.5 rounded-xl border border-emerald-300 bg-white text-sm font-bold"
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <label className="block text-xs font-extrabold text-rose-700">Kartu 1: Jadwal Terbang</label>
                        <input
                          type="text"
                          value={settings.flightLabel}
                          onChange={(e) => setSettings({ ...settings, flightLabel: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                        />
                        <input
                          type="text"
                          value={settings.flightInfo}
                          onChange={(e) => setSettings({ ...settings, flightInfo: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                        />
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <label className="block text-xs font-extrabold text-amber-700">Kartu 2: Kurs Jastip</label>
                        <input
                          type="text"
                          value={settings.rateLabel}
                          onChange={(e) => setSettings({ ...settings, rateLabel: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                        />
                        <input
                          type="text"
                          value={settings.rateInfo}
                          onChange={(e) => setSettings({ ...settings, rateInfo: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                        />
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <label className="block text-xs font-extrabold text-emerald-700">Kartu 3: Jaminan Produk</label>
                        <input
                          type="text"
                          value={settings.guaranteeLabel}
                          onChange={(e) => setSettings({ ...settings, guaranteeLabel: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                        />
                        <input
                          type="text"
                          value={settings.guaranteeInfo}
                          onChange={(e) => setSettings({ ...settings, guaranteeInfo: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-extrabold text-sm text-slate-900">
                        Edit Banner Atas, Isi Menu Home, Kartu Visual Hero, Katalog, Request, Cara Order & Tentang Kami
                      </h3>

                      <div>
                        <label className="block text-xs font-bold text-rose-700 mb-1">
                          Banner Pengumuman Paling Atas (Bar Merah Atas)
                        </label>
                        <input
                          type="text"
                          value={settings.topBannerText}
                          onChange={(e) => setSettings({ ...settings, topBannerText: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50/40 text-sm font-semibold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Badge & Judul Utama Hero</label>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={settings.heroBadge}
                            onChange={(e) => setSettings({ ...settings, heroBadge: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                          />
                          <input
                            type="text"
                            value={settings.heroTitle}
                            onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Deskripsi Subjudul Hero (Teks di Bawah Judul Utama)
                        </label>
                        <textarea
                          rows={3}
                          value={settings.heroSubtitle}
                          onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                        />
                      </div>

                      <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-extrabold text-rose-700">
                            Kartu Visual Hero Kanan (Ilustrasi / Foto & Caption)
                          </label>
                          {settings.heroImage && (
                            <button
                              type="button"
                              onClick={() => setSettings({ ...settings, heroImage: '' })}
                              className="text-xs font-bold text-rose-600 hover:underline"
                            >
                              Reset ke Ilustrasi Gunung Fuji Default
                            </button>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2">
                          <label className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-rose-400 cursor-pointer text-xs font-bold text-slate-700 flex items-center justify-center gap-2 shrink-0">
                            <Upload className="w-4 h-4 text-rose-600" />
                            <span>{isUploadingHeroImg ? 'Mengunggah...' : 'Upload Foto / Banner'}</span>
                            <input type="file" accept="image/*" onChange={handleHeroImageUpload} className="hidden" />
                          </label>
                          <input
                            type="url"
                            value={settings.heroImage}
                            onChange={(e) => setSettings({ ...settings, heroImage: e.target.value })}
                            placeholder="Atau tempel URL foto kustom (kosongkan untuk ilustrasi Fuji)..."
                            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">Teks Kiri Bawah Kartu</label>
                            <input
                              type="text"
                              value={settings.heroCaptionLeft}
                              onChange={(e) => setSettings({ ...settings, heroCaptionLeft: e.target.value })}
                              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">Teks Kanan Bawah Kartu</label>
                            <input
                              type="text"
                              value={settings.heroCaptionRight}
                              onChange={(e) => setSettings({ ...settings, heroCaptionRight: e.target.value })}
                              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700">Judul & Subjudul Menu Katalog</label>
                          <input
                            type="text"
                            value={settings.catalogTitle}
                            onChange={(e) => setSettings({ ...settings, catalogTitle: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                          />
                          <textarea
                            rows={2}
                            value={settings.catalogSubtitle}
                            onChange={(e) => setSettings({ ...settings, catalogSubtitle: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700">Judul & Subjudul Menu Request Barang</label>
                          <input
                            type="text"
                            value={settings.requestTitle}
                            onChange={(e) => setSettings({ ...settings, requestTitle: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                          />
                          <textarea
                            rows={2}
                            value={settings.requestSubtitle}
                            onChange={(e) => setSettings({ ...settings, requestSubtitle: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        <label className="block text-xs font-bold text-slate-700">Konten Menu Cara Order (Langkah 01 – 04)</label>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <input type="text" value={settings.howToTitle} onChange={(e) => setSettings({ ...settings, howToTitle: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
                          <input type="text" value={settings.howToSubtitle} onChange={(e) => setSettings({ ...settings, howToSubtitle: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                          <input type="text" value={settings.step1Title} onChange={(e) => setSettings({ ...settings, step1Title: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
                          <input type="text" value={settings.step1Desc} onChange={(e) => setSettings({ ...settings, step1Desc: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                          <input type="text" value={settings.step2Title} onChange={(e) => setSettings({ ...settings, step2Title: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
                          <input type="text" value={settings.step2Desc} onChange={(e) => setSettings({ ...settings, step2Desc: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                          <input type="text" value={settings.step3Title} onChange={(e) => setSettings({ ...settings, step3Title: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
                          <input type="text" value={settings.step3Desc} onChange={(e) => setSettings({ ...settings, step3Desc: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                          <input type="text" value={settings.step4Title} onChange={(e) => setSettings({ ...settings, step4Title: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
                          <input type="text" value={settings.step4Desc} onChange={(e) => setSettings({ ...settings, step4Desc: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        <label className="block text-xs font-bold text-slate-700">Konten Menu Tentang Kami</label>
                        <input type="text" value={settings.aboutTitle} onChange={(e) => setSettings({ ...settings, aboutTitle: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
                        <textarea rows={2} value={settings.aboutPara1} onChange={(e) => setSettings({ ...settings, aboutPara1: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                        <textarea rows={2} value={settings.aboutPara2} onChange={(e) => setSettings({ ...settings, aboutPara2: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveAllSettings}
                      className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
                    >
                      Simpan Semua Perubahan
                    </button>
                  </div>
                )}

                {adminSubTab === 'account' && (
                  <form onSubmit={handleUpdateAdminAccount} className="max-w-md bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                    <h3 className="font-extrabold text-base text-slate-900">Ubah Username & Password Admin</h3>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Password Saat Ini *</label>
                      <input type="password" required value={currentPassInput} onChange={(e) => setCurrentPassInput(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Username Baru *</label>
                      <input type="text" required value={newAdminUser} onChange={(e) => setNewAdminUser(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Password Baru (Min. 4 karakter) *</label>
                      <input type="password" required value={newAdminPass} onChange={(e) => setNewAdminPass(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
                    </div>
                    <button type="submit" className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm">
                      Simpan Akun Admin Baru
                    </button>
                  </form>
                )}

                {adminSubTab === 'gas' && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
                    <div className="space-y-3">
                      <h3 className="font-extrabold text-base text-slate-900">Koneksi Google Apps Script Web App (/exec)</h3>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="url"
                          value={gasUrl}
                          onChange={(e) => setGasUrl(e.target.value)}
                          placeholder="https://script.google.com/macros/s/.../exec"
                          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            localStorage.setItem('hago_jp_gas_url', gasUrl.trim());
                            fetchRemoteData(gasUrl.trim(), false);
                          }}
                          className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Simpan & Tes Koneksi</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleDownloadGithubZip}
                        className="px-5 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download ZIP GitHub</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(GAS_CODE_STRING);
                          setCopiedGas(true);
                          setTimeout(() => setCopiedGas(false), 2000);
                          showToast('Kode code.gs berhasil disalin!', 'success');
                        }}
                        className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-2"
                      >
                        {copiedGas ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        <span>{copiedGas ? 'Tersalin!' : 'Salin Kode code.gs'}</span>
                      </button>
                    </div>

                    <pre className="p-4 rounded-2xl bg-slate-950 text-slate-100 text-[11px] overflow-x-auto max-h-80 font-mono">
                      {GAS_CODE_STRING}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200/80 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-800">HAGO JP</strong> — Your Personal Shopping Partner. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => openWhatsApp('Halo Admin HAGO JP! Saya ingin bertanya seputar jastip Jepang.')}
              className="font-bold text-emerald-700 hover:underline flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat WhatsApp Admin</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              title="Admin Access"
              aria-label="Admin Access"
              className="p-1.5 rounded-lg text-slate-300 hover:text-slate-600 transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      <button
        onClick={() => openWhatsApp('Halo Admin HAGO JP! Saya mau tanya info open trip jastip Jepang.')}
        className="fixed bottom-5 left-5 z-40 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl flex items-center gap-2 text-xs font-bold"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">Chat WA Admin</span>
      </button>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="grid md:grid-cols-2">
              <div className="p-4 bg-slate-50 space-y-3">
                <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200">
                  <img
                    src={(selectedProduct.images && selectedProduct.images[activeModalImageIdx]) || selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedProduct.images && selectedProduct.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {selectedProduct.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveModalImageIdx(i)}
                        className={
                          'w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 ' +
                          (activeModalImageIdx === i ? 'border-red-600' : 'border-transparent opacity-70')
                        }
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-rose-50 text-red-600 text-[11px] font-extrabold">
                      {selectedProduct.category} • {selectedProduct.status}
                    </span>
                    <button onClick={() => setSelectedProduct(null)} className="p-1.5 rounded-xl bg-slate-100 text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="text-xl font-black text-slate-900">{selectedProduct.name}</h3>
                  <div className="text-lg font-black text-red-600">{formatRupiah(selectedProduct.price)}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
                  >
                    + Masuk Keranjang
                  </button>
                  <button
                    onClick={() =>
                      openWhatsApp(
                        'Halo Admin HAGO JP! Saya mau pesan *' +
                          selectedProduct.name +
                          '* (' +
                          formatRupiah(selectedProduct.price) +
                          ')'
                      )
                    }
                    className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>WA</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col justify-between p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-black text-lg text-slate-900">Keranjang Titipan ({totalCartItems})</h3>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-xl bg-slate-100 text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-sm text-slate-500">Keranjang titipan Anda masih kosong.</div>
              ) : (
                cart.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <img src={product.image} alt={product.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-slate-900 truncate">{product.name}</h4>
                      <div className="text-xs font-extrabold text-red-600 mt-0.5">{formatRupiah(product.price * quantity)}</div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <button onClick={() => updateCartQty(product.id, -1)} className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold">{quantity}</span>
                        <button onClick={() => updateCartQty(product.id, 1)} className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-600">Estimasi Total</span>
                  <span className="font-black text-lg text-slate-900">{formatRupiah(totalCartPrice)}</span>
                </div>
                <button
                  onClick={handleCheckoutWa}
                  className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Checkout via WhatsApp Admin</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
