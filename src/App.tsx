import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  Sparkles,
  Plane,
  RefreshCw,
  ShieldCheck,
  Send,
  Lock,
  LogOut,
  Edit3,
  Upload,
  Image as ImageIcon,
  MessageCircle,
  Download,
  Code2,
  Settings,
  Package,
  ClipboardList,
  UserCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Link2
} from 'lucide-react';
import {
  EMBEDDED_GAS_URL,
  EMBEDDED_SETTINGS,
  EMBEDDED_CATEGORIES,
  EMBEDDED_PRODUCTS,
  EMBEDDED_ADMIN_ACCOUNT
} from './hagoEmbeddedConfig';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'Ready Stock' | 'Pre-Order' | 'Limited';
  image: string;
  images: string[];
  description: string;
  featured?: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface CustomRequest {
  id: string;
  customerName: string;
  whatsapp: string;
  itemName: string;
  referenceLink: string;
  notes: string;
  image?: string;
  createdAt: string;
}

interface SiteSettings {
  topBanner: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroCaptionLeft: string;
  heroCaptionRight: string;
  flightSchedule: string;
  exchangeRate: string;
  productGuarantee: string;
  adminWhatsapp: string;
  howToOrderIntro: string;
  howToOrderSteps: string[];
  aboutTitle: string;
  aboutBody: string;
  [key: string]: any;
}

type PageTab = 'home' | 'katalog' | 'request' | 'cara-order' | 'tentang';
type AdminTab = 'products' | 'categories' | 'requests' | 'content' | 'account' | 'gas';

const DEFAULT_CATEGORIES: string[] = EMBEDDED_CATEGORIES;
const DEFAULT_PRODUCTS: Product[] = EMBEDDED_PRODUCTS as Product[];
const DEFAULT_SETTINGS: SiteSettings = EMBEDDED_SETTINGS as SiteSettings;

const STORAGE_KEYS = {
  products: 'hago_jp_products_v3',
  categories: 'hago_jp_categories_v3',
  settings: 'hago_jp_settings_v3',
  requests: 'hago_jp_requests_v3',
  gasUrl: 'hago_jp_gas_url_v3',
  adminAcc: 'hago_jp_admin_acc_v3',
  buildVer: 'hago_jp_build_ver'
};

const APP_BUILD_VERSION = '2026.12.09.02';

function normalizeWhatsappNumber(raw: string): string {
  const digits = String(raw || '').replace(/D/g, '');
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

function compressImageFile(file: File, maxWidth = 1000, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result || ''));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export function App() {
  const [activePage, setActivePage] = useState<PageTab>('home');
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.products);
      return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
    } catch {
      return DEFAULT_PRODUCTS;
    }
  });
  const [categories, setCategories] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.categories);
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
    } catch {
      return DEFAULT_CATEGORIES;
    }
  });
  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.settings);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  const [requests, setRequests] = useState<CustomRequest[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.requests);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [gasUrl, setGasUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.gasUrl) || EMBEDDED_GAS_URL || '';
    } catch {
      return EMBEDDED_GAS_URL || '';
    }
  });
  const [adminAccount, setAdminAccount] = useState<{ username: string; password: string }>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.adminAcc);
      return saved ? JSON.parse(saved) : EMBEDDED_ADMIN_ACCOUNT;
    } catch {
      return EMBEDDED_ADMIN_ACCOUNT;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');

  const [reqName, setReqName] = useState('');
  const [reqWa, setReqWa] = useState('');
  const [reqItem, setReqItem] = useState('');
  const [reqLink, setReqLink] = useState('');
  const [reqNotes, setReqNotes] = useState('');
  const [reqImage, setReqImage] = useState('');
  const [isUploadingReqImage, setIsUploadingReqImage] = useState(false);

  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [adminTab, setAdminTab] = useState<AdminTab>('products');
  const [gasStatus, setGasStatus] = useState<'idle' | 'syncing' | 'connected' | 'error'>('idle');
  const [gasInfoMsg, setGasInfoMsg] = useState('');

  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState(DEFAULT_CATEGORIES[0] || 'Snack & Matcha');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStatus, setProdStatus] = useState<'Ready Stock' | 'Pre-Order' | 'Limited'>('Pre-Order');
  const [prodImages, setProdImages] = useState<string[]>([]);
  const [prodImageUrlInput, setProdImageUrlInput] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodFeatured, setProdFeatured] = useState(true);
  const [isUploadingProdImg, setIsUploadingProdImg] = useState(false);

  const [newCategoryName, setNewCategoryName] = useState('');
  const [newAdminUser, setNewAdminUser] = useState(adminAccount.username);
  const [newAdminPass, setNewAdminPass] = useState(adminAccount.password);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3600);
  };

  useEffect(() => { try { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)); } catch {} }, [products]);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories)); } catch {} }, [categories]);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings)); } catch {} }, [settings]);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(requests)); } catch {} }, [requests]);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEYS.gasUrl, gasUrl); } catch {} }, [gasUrl]);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEYS.adminAcc, JSON.stringify(adminAccount)); } catch {} }, [adminAccount]);

  const isValidGasUrl = (url: string) => url.trim().startsWith('https://script.google.com/macros/s/');

  const postToGas = async (payload: Record<string, unknown>, targetUrl = gasUrl) => {
    if (!isValidGasUrl(targetUrl)) return null;
    try {
      const formBody = new URLSearchParams();
      formBody.append('payload', JSON.stringify(payload));
      const res = await fetch(targetUrl.trim(), {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: formBody.toString()
      });
      return await res.json();
    } catch {
      return null;
    }
  };

  const fetchRemoteData = async (targetUrl = gasUrl) => {
    if (!isValidGasUrl(targetUrl)) return;
    setGasStatus('syncing');
    try {
      const sep = targetUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${targetUrl.trim()}${sep}action=getAll&t=${Date.now()}`, {
        cache: 'no-store'
      });
      const data = await res.json();
      if (data && data.success) {
        if (Array.isArray(data.products) && data.products.length > 0) {
          const normalized: Product[] = data.products.map((p: Partial<Product>) => {
            const imgs = Array.isArray(p.images) && p.images.length > 0 ? p.images : p.image ? [p.image] : ['https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=80'];
            return {
              id: String(p.id || `jp-${Date.now()}`),
              name: String(p.name || 'Produk Jepang'),
              category: String(p.category || DEFAULT_CATEGORIES[0]),
              price: Number(p.price) || 0,
              status: p.status === 'Ready Stock' || p.status === 'Limited' ? p.status : 'Pre-Order',
              image: imgs[0],
              images: imgs,
              description: String(p.description || ''),
              featured: Boolean(p.featured)
            };
          });
          setProducts(normalized);
        }
        if (Array.isArray(data.categories) && data.categories.length > 0) setCategories(data.categories);
        if (data.settings && typeof data.settings === 'object') setSettings((prev) => ({ ...prev, ...data.settings }));
        if (Array.isArray(data.requests)) setRequests(data.requests);
        if (data.adminAccount?.username && data.adminAccount?.password) setAdminAccount(data.adminAccount);
        setGasStatus('connected');
      } else {
        setGasStatus('error');
      }
    } catch {
      setGasStatus('error');
    }
  };

  useEffect(() => {
    try {
      const prevVer = localStorage.getItem(STORAGE_KEYS.buildVer);
      if (prevVer !== APP_BUILD_VERSION) {
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
        }
        if ('caches' in window) {
          caches.keys().then((names) => names.forEach((n) => caches.delete(n)));
        }
        localStorage.setItem(STORAGE_KEYS.buildVer, APP_BUILD_VERSION);
      }
    } catch {}

    if (isValidGasUrl(gasUrl)) fetchRemoteData(gasUrl);

    const onVisible = () => {
      if (document.visibilityState === 'visible' && isValidGasUrl(gasUrl)) {
        fetchRemoteData(gasUrl);
      }
    };
    window.addEventListener('focus', onVisible);
    document.addEventListener('visibilitychange', onVisible);
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible' && isValidGasUrl(gasUrl)) {
        fetchRemoteData(gasUrl);
      }
    }, 25000);
    return () => {
      window.removeEventListener('focus', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
      window.clearInterval(intervalId);
    };
  }, [gasUrl]);

  const uploadSingleImageToCloud = async (base64Data: string, prefix: string): Promise<string> => {
    if (!isValidGasUrl(gasUrl) || !base64Data.startsWith('data:image')) return base64Data;
    const res = await postToGas({ action: 'uploadImage', image: base64Data, name: `${prefix}_${Date.now()}` });
    return res && res.success && res.url ? String(res.url) : base64Data;
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'Semua' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      return matchCat && (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    });
  }, [products, selectedCategory, searchQuery]);

  const featuredProducts = useMemo(() => products.filter((p) => p.featured).slice(0, 6), [products]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.product.id === product.id);
      if (found) return prev.map((item) => (item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`${product.name} ditambahkan ke keranjang!`);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) => prev.map((item) => (item.product.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item)).filter((item) => item.quantity > 0));
  };

  const totalCartItems = cart.reduce((acc, i) => acc + i.quantity, 0);
  const totalCartPrice = cart.reduce((acc, i) => acc + i.product.price * i.quantity, 0);

  const handleCheckoutWhatsapp = () => {
    if (cart.length === 0) return;
    const waPhone = normalizeWhatsappNumber(settings.adminWhatsapp);
    const lines = cart.map((item, idx) => `${idx + 1}. ${item.product.name} (${item.quantity}x) - ${formatRupiah(item.product.price * item.quantity)}`);
    const text = [
      `Halo Admin *HAGO JP*, saya ingin memesan produk jastip berikut:`,
      ``,
      ...lines,
      ``,
      `*Total Estimasi:* ${formatRupiah(totalCartPrice)}`,
      buyerName ? `*Nama Pemesan:* ${buyerName}` : '',
      buyerAddress ? `*Alamat Pengiriman:* ${buyerAddress}` : '',
      ``,
      `Mohon info ketersediaan & nomor rekening untuk pembayaran. Terima kasih!`
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleReqFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingReqImage(true);
    try {
      const compressed = await compressImageFile(file, 900, 0.78);
      const uploadedUrl = await uploadSingleImageToCloud(compressed, 'req_ref');
      setReqImage(uploadedUrl);
      showToast('Foto referensi siap dilampirkan!');
    } catch {
      showToast('Gagal memproses foto referensi.', 'error');
    } finally {
      setIsUploadingReqImage(false);
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqName.trim() || !reqItem.trim()) {
      showToast('Nama dan nama barang wajib diisi.', 'error');
      return;
    }
    const newReq: CustomRequest = {
      id: `REQ-${Date.now()}`,
      customerName: reqName.trim(),
      whatsapp: reqWa.trim(),
      itemName: reqItem.trim(),
      referenceLink: reqLink.trim(),
      notes: reqNotes.trim(),
      image: reqImage,
      createdAt: new Date().toLocaleString('id-ID')
    };
    setRequests((prev) => [newReq, ...prev]);

    let finalPhotoUrl = reqImage;
    if (isValidGasUrl(gasUrl)) {
      const res = await postToGas({ action: 'addRequest', data: newReq });
      if (res && res.success && res.imageUrl) finalPhotoUrl = res.imageUrl;
    }

    const waPhone = normalizeWhatsappNumber(settings.adminWhatsapp);
    const msg = [
      `Halo Admin *HAGO JP*, saya ingin *Request Barang Custom Jepang*:`,
      ``,
      `• *Nama:* ${newReq.customerName}`,
      newReq.whatsapp ? `• *No. WA:* ${newReq.whatsapp}` : '',
      `• *Barang Dicari:* ${newReq.itemName}`,
      newReq.referenceLink ? `• *Link Referensi:* ${newReq.referenceLink}` : '',
      finalPhotoUrl && finalPhotoUrl.startsWith('http') ? `• *Foto Referensi:* ${finalPhotoUrl}` : '',
      newReq.notes ? `• *Catatan:* ${newReq.notes}` : '',
      ``,
      `Mohon info estimasi harga dalam Rupiah ya Admin!`
    ].filter(Boolean).join('\n');

    window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, '_blank');
    setReqName(''); setReqWa(''); setReqItem(''); setReqLink(''); setReqNotes(''); setReqImage('');
    showToast('Request tercatat & diarahkan ke WhatsApp Admin!');
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser.trim() === adminAccount.username && loginPass === adminAccount.password) {
      setIsAdminAuthenticated(true);
      setIsAdminLoginOpen(false);
      setLoginUser('');
      setLoginPass('');
      showToast('Berhasil masuk ke Dashboard Admin HAGO JP!');
    } else {
      showToast('Username atau password salah!', 'error');
    }
  };

  const resetProductForm = () => {
    setEditingProductId(null); setProdName(''); setProdCategory(categories[0] || 'Snack & Matcha');
    setProdPrice(''); setProdStatus('Pre-Order'); setProdImages([]); setProdImageUrlInput(''); setProdDesc(''); setProdFeatured(true);
  };

  const startEditProduct = (p: Product) => {
    setEditingProductId(p.id); setProdName(p.name); setProdCategory(p.category); setProdPrice(String(p.price));
    setProdStatus(p.status); setProdImages(p.images?.length ? p.images : [p.image]); setProdDesc(p.description); setProdFeatured(Boolean(p.featured)); setAdminTab('products');
  };

  const handleProductPhotosUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setIsUploadingProdImg(true);
    try {
      const uploadedUrls: string[] = [];
      for (const f of files) {
        const compressed = await compressImageFile(f, 950, 0.78);
        const cloudUrl = await uploadSingleImageToCloud(compressed, 'prod');
        uploadedUrls.push(cloudUrl);
      }
      setProdImages((prev) => [...prev, ...uploadedUrls]);
      showToast(`${uploadedUrls.length} foto berhasil ditambahkan!`);
    } catch {
      showToast('Gagal mengunggah foto produk.', 'error');
    } finally {
      setIsUploadingProdImg(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodPrice) {
      showToast('Nama produk dan harga wajib diisi.', 'error');
      return;
    }
    const finalImages = prodImages.length > 0 ? prodImages : ['https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=80'];
    const productObj: Product = {
      id: editingProductId || `jp-${Date.now()}`,
      name: prodName.trim(),
      category: prodCategory,
      price: Number(prodPrice) || 0,
      status: prodStatus,
      image: finalImages[0],
      images: finalImages,
      description: prodDesc.trim(),
      featured: prodFeatured
    };
    setProducts((prev) => editingProductId ? prev.map((p) => (p.id === editingProductId ? productObj : p)) : [productObj, ...prev]);
    resetProductForm();

    if (isValidGasUrl(gasUrl)) {
      setGasStatus('syncing');
      const res = await postToGas({ action: editingProductId ? 'updateProduct' : 'addProduct', data: productObj });
      if (res && res.success) {
        if (res.product) setProducts((prev) => prev.map((p) => (p.id === productObj.id ? { ...p, ...res.product } : p)));
        setGasStatus('connected');
        showToast('Produk tersimpan & tersinkronisasi ke Google Sheets!');
      } else {
        setGasStatus('error');
        showToast('Tersimpan lokal, namun gagal sinkron ke Google Sheets.', 'error');
      }
    } else {
      showToast(editingProductId ? 'Produk berhasil diperbarui!' : 'Produk baru ditambahkan!');
    }
  };

  const handleSaveAllSettings = async () => {
    const normalizedSettings: SiteSettings = { ...settings, adminWhatsapp: normalizeWhatsappNumber(settings.adminWhatsapp) };
    setSettings(normalizedSettings);
    if (isValidGasUrl(gasUrl)) {
      setGasStatus('syncing');
      const res = await postToGas({ action: 'saveSettings', settings: normalizedSettings, categories, products });
      if (res && res.success) {
        setGasStatus('connected');
        showToast('Semua pengaturan & produk tersimpan ke Google Sheets!');
      } else {
        setGasStatus('error');
        showToast('Gagal menyimpan ke Google Sheets. Periksa URL /exec Anda.', 'error');
      }
    } else {
      showToast('Pengaturan tersimpan di browser lokal!');
    }
  };

  const handleTestGasConnection = async () => {
    if (!isValidGasUrl(gasUrl)) {
      setGasStatus('error');
      setGasInfoMsg('URL harus berformat https://script.google.com/macros/s/.../exec');
      return;
    }
    setGasStatus('syncing');
    try {
      const sep = gasUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${gasUrl.trim()}${sep}action=ping&t=${Date.now()}`);
      const data = await res.json();
      if (data && data.success) {
        setGasStatus('connected');
        setGasInfoMsg(`Terhubung ke Spreadsheet: ${data.spreadsheetName || 'HAGO_JP_Database'}`);
        showToast('Koneksi Google Spreadsheet berhasil!');
        await fetchRemoteData(gasUrl);
      } else {
        setGasStatus('error');
        setGasInfoMsg(data?.error || 'Respons tidak valid dari GAS.');
      }
    } catch {
      setGasStatus('error');
      setGasInfoMsg('Tidak dapat menjangkau endpoint GAS. Cek izin deploy Anyone.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-zinc-900 font-sans">
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-sm font-medium ${toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-zinc-900 text-white'}`}>
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      <div className="bg-red-600 text-white text-xs sm:text-sm font-semibold py-2 px-4 text-center tracking-wide">{settings.topBanner}</div>

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <button onClick={() => setActivePage('home')} className="flex items-center gap-3 text-left group">
            <div className="flex items-center gap-1.5">
              <div className="leading-none font-black text-lg tracking-tighter text-zinc-900"><div>HA</div><div>GO</div></div>
              <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 64 64" className="w-6 h-6 fill-white"><path d="M14 22h36l-4 5H18l-4-5zm4 9h28l-3 4H21l-3-4zm5 8h18v13H23V39z" /></svg>
              </div>
              <span className="text-[10px] font-bold text-zinc-500 self-end mb-0.5">JP</span>
            </div>
            <div className="hidden sm:block h-7 w-px bg-zinc-200 mx-1" />
            <div className="hidden sm:block">
              <div className="font-extrabold text-sm tracking-tight text-zinc-900">HAGO JP</div>
              <div className="text-[10px] tracking-widest uppercase text-zinc-500 font-semibold">YOUR PERSONAL SHOPPING PARTNER</div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {([['home', 'Home'], ['katalog', 'Katalog'], ['request', 'Request Barang'], ['cara-order', 'Cara Order'], ['tentang', 'Tentang Kami']] as [PageTab, string][]).map(([key, label]) => (
              <button key={key} onClick={() => setActivePage(key)} className={`transition-colors ${activePage === key ? 'text-red-600 font-bold' : 'text-zinc-700 hover:text-red-600'}`}>{label}</button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button onClick={() => setIsCartOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 bg-white hover:border-red-300 shadow-sm text-sm font-semibold text-zinc-800 transition-all">
              <ShoppingBag className="w-4 h-4 text-zinc-700" />
              <span>Keranjang</span>
              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-red-600 text-white text-xs font-bold">{totalCartItems}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activePage === 'home' && (
          <div>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:py-16">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-100 text-xs font-bold tracking-wider uppercase text-zinc-800">
                    <Sparkles className="w-3.5 h-3.5 text-red-600" /> HAGO JP • YOUR PERSONAL SHOPPING PARTNER
                  </div>
                  <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-zinc-900 leading-[1.08]">{settings.heroTitle}</h1>
                  <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">{settings.heroSubtitle}</p>
                  <div className="grid sm:grid-cols-3 gap-3.5 pt-1">
                    <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-sm"><div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 mb-1.5"><Plane className="w-3.5 h-3.5 text-red-600" /> Jadwal Terbang</div><div className="text-sm font-bold text-zinc-900 leading-snug">{settings.flightSchedule}</div></div>
                    <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-sm"><div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 mb-1.5"><RefreshCw className="w-3.5 h-3.5 text-red-600" /> Kurs Jastip</div><div className="text-sm font-bold text-zinc-900 leading-snug">{settings.exchangeRate}</div></div>
                    <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-sm"><div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 mb-1.5"><ShieldCheck className="w-3.5 h-3.5 text-red-600" /> Jaminan Produk</div><div className="text-sm font-bold text-zinc-900 leading-snug">{settings.productGuarantee}</div></div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button onClick={() => setActivePage('katalog')} className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md shadow-red-600/20 transition-all">Jelajahi Katalog</button>
                    <button onClick={() => setActivePage('request')} className="px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-900 font-bold text-sm transition-all">Request Barang Custom</button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="p-4 sm:p-5 rounded-3xl bg-white border border-zinc-200/90 shadow-xl shadow-zinc-200/50">
                    <div className="rounded-2xl overflow-hidden bg-gradient-to-b from-rose-50/70 to-stone-100 aspect-[4/3] flex items-center justify-center relative">
                      {settings.heroImage ? <img src={settings.heroImage} alt="HAGO JP Visual" className="w-full h-full object-cover" /> : (
                        <svg viewBox="0 0 400 280" className="w-full h-full">
                          <rect width="400" height="280" fill="#FDF2F4" />
                          <ellipse cx="95" cy="56" rx="34" ry="8" fill="#EFECE6" />
                          <ellipse cx="118" cy="50" rx="22" ry="7" fill="#EFECE6" />
                          <circle cx="305" cy="82" r="36" fill="#DC2626" />
                          <circle cx="245" cy="68" r="4" fill="#FDA4AF" />
                          <circle cx="135" cy="108" r="4" fill="#FDA4AF" />
                          <circle cx="356" cy="96" r="4" fill="#FDA4AF" />
                          <polygon points="65,235 195,95 325,235" fill="#18181B" />
                          <polygon points="195,95 162,131 177,128 188,136 198,127 211,135 227,130" fill="#FFFFFF" />
                          <path d="M258 148 Q305 156 352 148 L355 155 Q305 164 255 155 Z" fill="#DC2626" />
                          <rect x="268" y="166" width="74" height="6" fill="#DC2626" />
                          <rect x="278" y="154" width="8" height="81" fill="#DC2626" />
                          <rect x="324" y="154" width="8" height="81" fill="#DC2626" />
                          <rect x="0" y="235" width="400" height="45" fill="#F3F1ED" />
                        </svg>
                      )}
                    </div>
                    <div className="pt-3.5 px-1 flex items-center justify-between text-xs font-semibold">
                      <span className="text-zinc-700">{settings.heroCaptionLeft}</span>
                      <span className="text-red-600">{settings.heroCaptionRight}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-widest text-red-600 mb-1">PILIHAN FAVORIT</div>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Produk Populer dari Jepang</h2>
                </div>
                <button onClick={() => setActivePage('katalog')} className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700">Lihat Semua Katalog <ArrowRight className="w-4 h-4" /></button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <div key={product.id} className="group bg-white rounded-2xl border border-zinc-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                    <div onClick={() => { setSelectedProduct(product); setActiveGalleryIdx(0); }} className="relative aspect-[4/3] bg-zinc-100 overflow-hidden cursor-pointer">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${product.status === 'Ready Stock' ? 'bg-emerald-600 text-white' : product.status === 'Limited' ? 'bg-amber-500 text-white' : 'bg-zinc-900 text-white'}`}>{product.status}</span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-bold text-red-600 uppercase tracking-wide mb-1">{product.category}</div>
                        <h3 onClick={() => { setSelectedProduct(product); setActiveGalleryIdx(0); }} className="font-bold text-zinc-900 text-sm line-clamp-2 cursor-pointer hover:text-red-600">{product.name}</h3>
                      </div>
                      <div className="pt-2 border-t border-zinc-100 flex items-center justify-between gap-2">
                        <span className="font-black text-base text-zinc-900">{formatRupiah(product.price)}</span>
                        <button onClick={() => addToCart(product)} className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors">+ Keranjang</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activePage === 'katalog' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div><h1 className="text-3xl font-black text-zinc-900">Katalog Jastip Jepang</h1><p className="text-sm text-zinc-600 mt-1">Pilih produk pilihan langsung dari Tokyo & Osaka. Harga sudah estimasi IDR.</p></div>
              <div className="relative w-full md:w-80"><Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" /><input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari matcha, skincare, sepatu..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-sm" /></div>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
              {['Semua', ...categories].map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${selectedCategory === cat ? 'bg-red-600 text-white shadow-sm' : 'bg-white border border-zinc-200 text-zinc-700'}`}>{cat}</button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white rounded-2xl border border-zinc-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                  <div onClick={() => { setSelectedProduct(product); setActiveGalleryIdx(0); }} className="relative aspect-[4/3] bg-zinc-100 overflow-hidden cursor-pointer">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${product.status === 'Ready Stock' ? 'bg-emerald-600 text-white' : product.status === 'Limited' ? 'bg-amber-500 text-white' : 'bg-zinc-900 text-white'}`}>{product.status}</span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold text-red-600 uppercase tracking-wide mb-1">{product.category}</div>
                      <h3 className="font-bold text-zinc-900 text-sm line-clamp-2">{product.name}</h3>
                    </div>
                    <div className="pt-2 border-t border-zinc-100 flex items-center justify-between gap-2">
                      <span className="font-black text-base text-zinc-900">{formatRupiah(product.price)}</span>
                      <button onClick={() => addToCart(product)} className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold">+ Keranjang</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === 'request' && (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white rounded-3xl border border-zinc-200 p-6 sm:p-10 shadow-sm">
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 mb-6">Request Barang Custom dari Jepang</h1>
              <form onSubmit={handleSubmitRequest} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" required value={reqName} onChange={(e) => setReqName(e.target.value)} placeholder="Nama Anda *" className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm" />
                  <input type="text" value={reqWa} onChange={(e) => setReqWa(e.target.value)} placeholder="Nomor WhatsApp" className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm" />
                </div>
                <input type="text" required value={reqItem} onChange={(e) => setReqItem(e.target.value)} placeholder="Nama Barang yang Dicari *" className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm" />
                <input type="url" value={reqLink} onChange={(e) => setReqLink(e.target.value)} placeholder="Link Referensi (Opsional)" className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm" />
                <div>
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 cursor-pointer text-xs font-bold">
                    <Upload className="w-4 h-4 text-red-600" /> {isUploadingReqImage ? 'Mengunggah foto...' : 'Upload Foto Referensi'}
                    <input type="file" accept="image/*" onChange={handleReqFileUpload} className="hidden" />
                  </label>
                </div>
                <textarea rows={3} value={reqNotes} onChange={(e) => setReqNotes(e.target.value)} placeholder="Catatan ukuran/warna..." className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm" />
                <button type="submit" disabled={isUploadingReqImage} className="w-full py-3.5 rounded-xl bg-red-600 text-white font-bold text-sm">Kirim Request & Chat WhatsApp Admin</button>
              </form>
            </div>
          </section>
        )}

        {activePage === 'cara-order' && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white rounded-3xl border border-zinc-200 p-6 sm:p-10 shadow-sm space-y-4">
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900">Cara Order Jastip Jepang</h1>
              <p className="text-sm text-zinc-600">{settings.howToOrderIntro}</p>
              {settings.howToOrderSteps.map((step, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200/70">
                  <div className="w-8 h-8 rounded-full bg-red-600 text-white font-black text-sm flex items-center justify-center shrink-0">{i + 1}</div>
                  <p className="text-sm text-zinc-800 font-medium pt-1">{step}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === 'tentang' && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white rounded-3xl border border-zinc-200 p-6 sm:p-10 shadow-sm space-y-4">
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900">{settings.aboutTitle}</h1>
              <p className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">{settings.aboutBody}</p>
            </div>
          </section>
        )}
      </main>

      <a href={`https://wa.me/${normalizeWhatsappNumber(settings.adminWhatsapp)}?text=${encodeURIComponent('Halo Admin HAGO JP, saya ingin tanya seputar jastip Jepang.')}`} target="_blank" rel="noreferrer" className="fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-lg">
        <MessageCircle className="w-4 h-4" /> Chat WA Admin
      </a>

      <footer className="bg-white border-t border-zinc-200 py-8 px-4 sm:px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} <strong className="text-zinc-800">HAGO JP</strong> — Your Personal Shopping Partner. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <span>Tokyo • Shibuya • Akihabara • Osaka</span>
            <button onClick={() => (isAdminAuthenticated ? setIsAdminAuthenticated(true) : setIsAdminLoginOpen(true))} className="p-2 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-zinc-100"><Lock className="w-4 h-4" /></button>
          </div>
        </div>
      </footer>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="relative aspect-[16/10] bg-zinc-100">
              <img src={(selectedProduct.images && selectedProduct.images[activeGalleryIdx]) || selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-zinc-900 flex items-center justify-center shadow"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <h2 className="text-xl font-black text-zinc-900">{selectedProduct.name}</h2>
              <p className="text-sm text-zinc-600">{selectedProduct.description}</p>
              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                <div className="text-2xl font-black text-zinc-900">{formatRupiah(selectedProduct.price)}</div>
                <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="px-6 py-3 rounded-xl bg-red-600 text-white text-sm font-bold">+ Masukkan Keranjang</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
            <div className="p-5 border-b border-zinc-200 flex items-center justify-between font-black text-lg">
              <span>Keranjang Jastip ({totalCartItems})</span>
              <button onClick={() => setIsCartOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3 p-3 rounded-2xl border border-zinc-200">
                  <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="font-bold text-sm">{product.name}</div>
                    <div className="text-xs font-semibold text-red-600">{formatRupiah(product.price)}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateCartQty(product.id, -1)} className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center"><Minus className="w-3.5 h-3.5" /></button>
                      <span className="text-xs font-bold">{quantity}</span>
                      <button onClick={() => updateCartQty(product.id, 1)} className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>
              ))}
              {cart.length > 0 && (
                <div className="space-y-3 pt-3 border-t">
                  <input type="text" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder="Nama Pemesan" className="w-full px-3 py-2 rounded-xl border text-sm" />
                  <textarea rows={2} value={buyerAddress} onChange={(e) => setBuyerAddress(e.target.value)} placeholder="Alamat Pengiriman" className="w-full px-3 py-2 rounded-xl border text-sm" />
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-5 border-t bg-zinc-50 space-y-3">
                <div className="flex justify-between font-black"><span>Total</span><span>{formatRupiah(totalCartPrice)}</span></div>
                <button onClick={handleCheckoutWhatsapp} className="w-full py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm">Checkout via WhatsApp Admin</button>
              </div>
            )}
          </div>
        </div>
      )}

      {isAdminLoginOpen && !isAdminAuthenticated && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4 font-black text-lg"><span>Admin HAGO JP</span><button onClick={() => setIsAdminLoginOpen(false)}><X className="w-5 h-5" /></button></div>
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <input type="text" required value={loginUser} onChange={(e) => setLoginUser(e.target.value)} placeholder="Username" className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
              <input type="password" required value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="Password" className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
              <button type="submit" className="w-full py-3 rounded-xl bg-red-600 text-white font-bold text-sm">Masuk Dashboard</button>
            </form>
          </div>
        </div>
      )}

      {isAdminAuthenticated && (
        <div className="fixed inset-0 z-50 bg-zinc-950/75 overflow-y-auto p-3 sm:p-6">
          <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-zinc-200">
            <div className="bg-zinc-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="font-black text-base">Dashboard Admin HAGO JP</div>
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-zinc-800">{gasStatus === 'connected' ? '✓ Terhubung Sheets' : 'Mode Lokal / Sinkronisasi'}</span>
                <button onClick={() => setIsAdminAuthenticated(false)} className="px-3.5 py-2 rounded-xl bg-zinc-800 text-xs font-bold">Tutup Panel</button>
              </div>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto px-6 py-3 bg-zinc-100 border-b text-xs font-bold">
              {([['products', 'Produk & Foto'], ['categories', 'Kategori'], ['content', 'Konten, Banner & Hero'], ['requests', 'Request Masuk'], ['account', 'Akun Admin'], ['gas', 'Koneksi GAS']] as [AdminTab, string][]).map(([key, label]) => (
                <button key={key} onClick={() => setAdminTab(key)} className={`px-4 py-2 rounded-xl ${adminTab === key ? 'bg-red-600 text-white' : 'bg-white text-zinc-700'}`}>{label}</button>
              ))}
            </div>
            <div className="p-6">
              {adminTab === 'products' && (
                <div className="grid lg:grid-cols-12 gap-8">
                  <form onSubmit={handleSaveProduct} className="lg:col-span-5 space-y-4 bg-zinc-50 p-5 rounded-2xl border">
                    <h3 className="font-black text-base">{editingProductId ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
                    <input type="text" required value={prodName} onChange={(e) => setProdName(e.target.value)} placeholder="Nama Produk *" className="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
                    <div className="grid grid-cols-2 gap-3">
                      <select value={prodCategory} onChange={(e) => setProdCategory(e.target.value)} className="px-3 py-2 rounded-xl border bg-white text-sm">{categories.map((c) => <option key={c} value={c}>{c}</option>)}</select>
                      <input type="number" required value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} placeholder="Harga IDR *" className="px-3 py-2 rounded-xl border bg-white text-sm" />
                    </div>
                    <select value={prodStatus} onChange={(e) => setProdStatus(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border bg-white text-sm">
                      <option value="Pre-Order">Pre-Order</option><option value="Ready Stock">Ready Stock</option><option value="Limited">Limited</option>
                    </select>
                    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed bg-white cursor-pointer text-xs font-bold">
                      <Upload className="w-3.5 h-3.5 text-red-600" /> {isUploadingProdImg ? 'Mengunggah...' : 'Upload Foto Produk'}
                      <input type="file" accept="image/*" multiple onChange={handleProductPhotosUpload} className="hidden" />
                    </label>
                    <div className="flex gap-1.5">
                      <input type="url" value={prodImageUrlInput} onChange={(e) => setProdImageUrlInput(e.target.value)} placeholder="URL foto..." className="flex-1 px-3 py-1.5 rounded-xl border bg-white text-xs" />
                      <button type="button" onClick={() => { if (prodImageUrlInput.trim()) { setProdImages((p) => [...p, prodImageUrlInput.trim()]); setProdImageUrlInput(''); } }} className="px-3 py-1.5 rounded-xl bg-zinc-800 text-white text-xs font-bold">+ URL</button>
                    </div>
                    <textarea rows={3} value={prodDesc} onChange={(e) => setProdDesc(e.target.value)} placeholder="Deskripsi produk" className="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
                    <button type="submit" className="w-full py-3 rounded-xl bg-red-600 text-white font-bold text-sm">Simpan Produk</button>
                  </form>
                  <div className="lg:col-span-7 space-y-2.5">
                    {products.map((p) => (
                      <div key={p.id} className="flex items-center gap-3.5 p-3 rounded-2xl border bg-white">
                        <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1"><div className="font-bold text-sm">{p.name}</div><div className="text-xs text-zinc-500">{p.category} • {formatRupiah(p.price)}</div></div>
                        <button onClick={() => startEditProduct(p)} className="p-2 rounded-xl bg-zinc-100"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={async () => { setProducts((x) => x.filter((i) => i.id !== p.id)); await postToGas({ action: 'deleteProduct', id: p.id }); }} className="p-2 rounded-xl bg-red-50 text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {adminTab === 'categories' && (
                <div className="max-w-xl space-y-4">
                  <div className="flex gap-2">
                    <input type="text" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Kategori baru..." className="flex-1 px-3.5 py-2.5 rounded-xl border text-sm" />
                    <button onClick={() => { if (newCategoryName.trim()) { setCategories((p) => [...p, newCategoryName.trim()]); setNewCategoryName(''); } }} className="px-4 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold">+ Tambah</button>
                  </div>
                  {categories.map((cat) => (
                    <div key={cat} className="flex justify-between px-4 py-2.5 rounded-xl border bg-zinc-50 text-sm font-semibold"><span>{cat}</span><button onClick={() => setCategories((p) => p.filter((c) => c !== cat))} className="text-red-600"><Trash2 className="w-4 h-4" /></button></div>
                  ))}
                  <button onClick={handleSaveAllSettings} className="px-6 py-3 rounded-xl bg-zinc-900 text-white text-sm font-bold">Simpan ke Sheets</button>
                </div>
              )}
              {adminTab === 'content' && (
                <div className="space-y-4">
                  <input type="text" value={settings.topBanner} onChange={(e) => setSettings({ ...settings, topBanner: e.target.value })} placeholder="Banner Atas" className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
                  <input type="text" value={settings.heroTitle} onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })} placeholder="Judul Hero" className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
                  <textarea rows={3} value={settings.heroSubtitle} onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })} placeholder="Subjudul Hero" className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
                  <input type="url" value={settings.heroImage} onChange={(e) => setSettings({ ...settings, heroImage: e.target.value })} placeholder="URL Gambar Hero Kanan" className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" value={settings.heroCaptionLeft} onChange={(e) => setSettings({ ...settings, heroCaptionLeft: e.target.value })} placeholder="Caption Kiri" className="px-3 py-2 rounded-xl border text-xs" />
                    <input type="text" value={settings.heroCaptionRight} onChange={(e) => setSettings({ ...settings, heroCaptionRight: e.target.value })} placeholder="Caption Kanan" className="px-3 py-2 rounded-xl border text-xs" />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" value={settings.flightSchedule} onChange={(e) => setSettings({ ...settings, flightSchedule: e.target.value })} placeholder="Jadwal Terbang" className="px-3 py-2 rounded-xl border text-xs" />
                    <input type="text" value={settings.exchangeRate} onChange={(e) => setSettings({ ...settings, exchangeRate: e.target.value })} placeholder="Kurs" className="px-3 py-2 rounded-xl border text-xs" />
                    <input type="text" value={settings.productGuarantee} onChange={(e) => setSettings({ ...settings, productGuarantee: e.target.value })} placeholder="Jaminan" className="px-3 py-2 rounded-xl border text-xs" />
                  </div>
                  <input type="text" value={settings.adminWhatsapp} onChange={(e) => setSettings({ ...settings, adminWhatsapp: e.target.value })} placeholder="No WA Admin" className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
                  <button onClick={handleSaveAllSettings} className="px-6 py-3.5 rounded-xl bg-red-600 text-white font-bold text-sm">Simpan Semua Perubahan ke Google Sheets</button>
                </div>
              )}
              {adminTab === 'requests' && (
                <div className="grid md:grid-cols-2 gap-4">
                  {requests.map((r) => (
                    <div key={r.id} className="p-4 rounded-2xl border bg-zinc-50 space-y-1">
                      <div className="font-bold text-sm">{r.customerName} — {r.itemName}</div>
                      <div className="text-xs text-zinc-600">{r.notes}</div>
                    </div>
                  ))}
                </div>
              )}
              {adminTab === 'account' && (
                <form onSubmit={async (e) => { e.preventDefault(); const acc = { username: newAdminUser.trim(), password: newAdminPass.trim() }; setAdminAccount(acc); await postToGas({ action: 'updateAdminAccount', account: acc }); showToast('Akun diperbarui!'); }} className="max-w-md space-y-4">
                  <input type="text" required value={newAdminUser} onChange={(e) => setNewAdminUser(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
                  <input type="text" required value={newAdminPass} onChange={(e) => setNewAdminPass(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border text-sm" />
                  <button type="submit" className="px-6 py-3 rounded-xl bg-red-600 text-white font-bold text-sm">Simpan Akun</button>
                </form>
              )}
              {adminTab === 'gas' && (
                <div className="space-y-4 max-w-3xl">
                  <input type="url" value={gasUrl} onChange={(e) => setGasUrl(e.target.value)} placeholder="https://script.google.com/macros/s/.../exec" className="w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono" />
                  {gasInfoMsg && <p className="text-xs font-semibold">{gasInfoMsg}</p>}
                  <div className="flex gap-3">
                    <button type="button" onClick={handleTestGasConnection} className="px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold">Simpan & Tes Koneksi</button>
                    <button type="button" onClick={handleSaveAllSettings} className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold">Sinkronkan Semua Data</button>
                  </div>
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