import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, ShoppingBag, CheckCircle2, Sparkles,
  ArrowUpDown, Plus, Edit3, Trash2, LogOut, Lock,
  Settings, ClipboardList, Package,
  ChevronRight, ShieldCheck, Plane, Clock, MessageCircle,
  X, Menu, ShoppingCart, Minus, Tag, Palette, Save
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'Ready Stock' | 'Pre-Order' | 'Limited';
  image: string;
  description: string;
  popular?: boolean;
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
  category: string;
  productLink: string;
  quantity: number;
  notes: string;
  status: 'Menunggu Konfirmasi' | 'Dikonfirmasi' | 'Dibelikan';
  createdAt: string;
}

interface SiteSettings {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  flightScheduleLabel: string;
  nextShipmentDate: string;
  kursJastipLabel: string;
  kursYen: number;
  productGuaranteeLabel: string;
  productGuaranteeText: string;
  catalogTitle: string;
  catalogSubtitle: string;
  requestTitle: string;
  requestSubtitle: string;
  howtoTitle: string;
  howtoSubtitle: string;
  howtoSteps: { step: string; title: string; desc: string }[];
  aboutTitle: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  accentColor: string;
  whatsappNumber: string;
  promoBanner: string;
  gasWebAppUrl: string;
}

interface AdminCredentials {
  username: string;
  password: string;
}

const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyT12PmJ1ONDDfA8TcfDtEWoPUs6GK1DQMl-7MB9jKYPACnzV5IiEd3hxEVVr2_diuWDg/exec';
const INITIAL_CATEGORIES = ["Semua","Skincare","Kosmetik","Snack Jepang","Anime","Figure","Fashion","Elektronik","Aksesoris"];
const INITIAL_PRODUCTS: Product[] = [{"id":"PRD-001","name":"Shiseido Fino Premium Touch Hair Mask 230g","category":"Skincare","price":185000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80","description":"Masker rambut legendaris dari Jepang dengan kandungan royal jelly EX untuk rambut super lembut dan berkilau.","popular":true},{"id":"PRD-002","name":"Tokyo Banana Original Custard (Isi 8)","category":"Snack Jepang","price":245000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80","description":"Oleh-oleh wajib dari Tokyo! Bolu lembut berbentuk pisang dengan isian krim custard pisang yang lumer di mulut.","popular":true},{"id":"PRD-003","name":"Canmake Mermaid Skin Gel UV SPF50+ PA++++","category":"Kosmetik","price":165000,"status":"Ready Stock","image":"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80","description":"Sunscreen gel ringan yang berfungsi sekaligus sebagai makeup base, memberikan efek dewy tanpa rasa lengket.","popular":true},{"id":"PRD-004","name":"Bandai Ichiban Kuji Demon Slayer Tanjiro Figure","category":"Figure","price":680000,"status":"Limited","image":"https://images.unsplash.com/photo-1608889476561-6242cfdbf622?auto=format&fit=crop&w=800&q=80","description":"Original Japan release dari Akihabara. Detail tinggi dengan efek Hinokami Kagura transparan.","popular":true},{"id":"PRD-005","name":"Onitsuka Tiger Mexico 66 Birch / Green","category":"Fashion","price":1950000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80","description":"Sepatu ikonik asli beli langsung di store Omotesando Tokyo. Lengkap dengan box dan paperbag original.","popular":false},{"id":"PRD-006","name":"Sony WH-1000XM5 Wireless Noise Cancelling (Japan Ver.)","category":"Elektronik","price":4650000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80","description":"Headphone noise cancelling terbaik dari Sony Jepang. Garansi resmi Jepang dan harga jauh lebih hemat.","popular":false},{"id":"PRD-007","name":"Ghibli Studio Totoro Plush Keychain Original","category":"Anime","price":210000,"status":"Ready Stock","image":"https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80","description":"Merchandise resmi Donguri Republic Jepang. Bahan halus premium dengan detail daun di atas kepala.","popular":false},{"id":"PRD-008","name":"Omamori Lucky Charm Kuil Senso-ji Asakusa","category":"Aksesoris","price":135000,"status":"Limited","image":"https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80","description":"Jimat keberuntungan, kesehatan, dan kesuksesan asli dari Kuil Senso-ji Asakusa, Tokyo.","popular":false}];
const INITIAL_SETTINGS: SiteSettings = {"brandName":"HAGO JP","tagline":"YOUR PERSONAL SHOPPING PARTNER","heroTitle":"Titip Belanja Asli Jepang Lebih Cepat & Praktis.","heroSubtitle":"HAGO JP hadir sebagai partner belanja pribadimu di Jepang. Mulai dari skincare viral Tokyo, snack eksklusif, fashion, hingga koleksi anime—semua dibelanjakan langsung & dikirim aman ke Indonesia.","flightScheduleLabel":"Jadwal Terbang","nextShipmentDate":"15 Desember 2026","kursJastipLabel":"Kurs Jastip","kursYen":112,"productGuaranteeLabel":"Jaminan Produk","productGuaranteeText":"100% Original Japan","catalogTitle":"Semua Produk Jastip","catalogSubtitle":"Katalog Kurasi Jepang","requestTitle":"Request Barang Jepang via WhatsApp","requestSubtitle":"Tulis barang yang kamu cari dari Jepang, klik kirim, dan pesan terstruktur akan langsung terbuka di WhatsApp Admin.","howtoTitle":"4 Langkah Mudah Jastip Jepang","howtoSubtitle":"Panduan Pemesanan","howtoSteps":[{"step":"01","title":"Pilih Produk atau Kirim Request","desc":"Pilih langsung produk dari halaman Katalog atau isi formulir Request Barang jika kamu memiliki wishlist khusus dari toko Jepang."},{"step":"02","title":"Konfirmasi Harga & Slot Bagasi","desc":"Admin akan mengonfirmasi ketersediaan barang, total harga dalam Rupiah (sudah termasuk fee jastip & pajak), serta estimasi jadwal pulang."},{"step":"03","title":"Pembayaran DP / Full Payment","desc":"Lakukan pembayaran DP minimal 50% (atau lunas) agar tim kami di Tokyo langsung membelanjakan barang pesananmu di toko."},{"step":"04","title":"Handcarry ke Indonesia & Pengiriman","desc":"Barang dibawa handcarry dari Jepang ke Indonesia, lalu dikirim ke alamatmu menggunakan ekspedisi terpercaya (JNE, J&T, Paxel, Instant)."}],"aboutTitle":"Your Personal Shopping Partner di Jepang","aboutParagraph1":"HAGO JP hadir sebagai partner belanja pribadimu untuk mendapatkan produk-produk asli Jepang dengan mudah, aman, dan transparan. Tim kami rutin berbelanja langsung di distrik populer seperti Shibuya, Shinjuku, Ginza, Akihabara, hingga Osaka.","aboutParagraph2":"Baik produk dari katalog pilihan maupun request khusus dengan foto/link dari kamu, semuanya kami belanjakan langsung dari toko resmi di Jepang dan dibawa handcarry hingga tiba di Indonesia.","accentColor":"#D91A1A","whatsappNumber":"6281234567890","promoBanner":"🇯🇵 OPEN TRIP TOKYO – OSAKA! Close PO: 12 Des | Estimasi Tiba Indo: 18 Des • Gratis Ongkir Jabodetabek min. Rp 500rb","gasWebAppUrl":"https://script.google.com/macros/s/AKfycbyT12PmJ1ONDDfA8TcfDtEWoPUs6GK1DQMl-7MB9jKYPACnzV5IiEd3hxEVVr2_diuWDg/exec"};
const INITIAL_ADMIN_CREDS: AdminCredentials = {"username":"admin","password":"japan2026"};

const HagoJpLogo = ({ size = 'md', brandName = 'HAGO JP', tagline = 'YOUR PERSONAL SHOPPING PARTNER' }: { size?: 'sm' | 'md' | 'lg'; brandName?: string; tagline?: string }) => {
  const scaleClass = size === 'sm' ? 'h-10 w-auto' : size === 'lg' ? 'h-24 w-auto' : 'h-12 w-auto';
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg viewBox="0 0 220 175" className={scaleClass} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="HAGO JP Logo">
        <circle cx="145" cy="65" r="46" fill="#D91A1A" />
        <text x="12" y="86" fill="#1E1E1E" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="68" letterSpacing="-3" transform="rotate(-5 45 65)">HA</text>
        <g fill="#1E1E1E" transform="translate(133, 24)">
          <rect x="23" y="0" width="2.2" height="16" />
          <path d="M13 18C18 15 30 15 35 18L37 20H11L13 18Z" />
          <rect x="17" y="20" width="14" height="5" />
          <path d="M10 27C16 24 32 24 38 27L40 29H8L10 27Z" />
          <rect x="15" y="29" width="18" height="6" />
          <path d="M7 37C14 34 34 34 41 37L43 39H5L7 37Z" />
          <rect x="13" y="39" width="22" height="6" />
          <path d="M5 47C13 44 35 44 43 47L45 49H3L5 47Z" />
          <rect x="11" y="49" width="26" height="7" />
          <path d="M2 58C11 55 37 55 46 58L48 61H0L2 58Z" />
          <rect x="9" y="61" width="30" height="8" />
        </g>
        <text x="14" y="144" fill="#1E1E1E" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="68" letterSpacing="-3">GO</text>
        <text x="136" y="144" fill="#1E1E1E" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="36" letterSpacing="-1">JP</text>
      </svg>
      {size !== 'lg' && (
        <div className="hidden sm:block text-left border-l border-stone-200 pl-3">
          <span className="font-black text-base tracking-tight text-[#1E1E1E] block leading-none">{brandName}</span>
          <span className="text-[10px] uppercase tracking-[0.16em] text-stone-500 font-bold mt-1 block">{tagline}</span>
        </div>
      )}
    </div>
  );
};

const JapaneseHeroArt = () => (
  <svg viewBox="0 0 500 380" className="w-full h-auto drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="295" cy="145" r="92" fill="#D91A1A" />
    <circle cx="295" cy="145" r="108" stroke="#1E1E1E" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="5 5" />
    <path d="M85 115H170C178 115 184 109 184 101C184 93 178 87 170 87H150C150 76 141 67 130 67C119 67 110 76 110 87H85C77 87 71 93 71 101C71 109 77 115 85 115Z" fill="#F3F4F6" />
    <path d="M355 188H435C441 188 446 183 446 177C446 171 441 166 435 166H417C417 157 410 150 401 150C392 150 385 157 385 166H355C349 166 344 171 344 177C344 183 349 188 355 188Z" fill="#FFFFFF" stroke="#E5E7EB" />
    <path d="M40 315L190 145C198 136 212 136 220 145L370 315H40Z" fill="#1E1E1E" />
    <path d="M190 145C198 136 212 136 220 145L253 182L237 192L221 180L205 195L189 181L173 190L157 182L190 145Z" fill="#FFFFFF" />
    <g transform="translate(310, 152)" fill="#1E1E1E">
      <rect x="48" y="0" width="4" height="28" />
      <path d="M28 30C38 25 62 25 72 30L76 34H24L28 30Z" />
      <rect x="35" y="34" width="30" height="10" />
      <path d="M22 46C34 41 66 41 78 46L82 50H18L22 46Z" />
      <rect x="30" y="50" width="40" height="12" />
      <path d="M16 64C30 59 70 59 84 64L88 68H12L16 64Z" />
      <rect x="26" y="68" width="48" height="12" />
      <path d="M10 82C26 77 74 77 90 82L94 86H6L10 82Z" />
      <rect x="22" y="86" width="56" height="14" />
      <path d="M4 102C22 97 78 97 96 102L100 107H0L4 102Z" />
      <rect x="18" y="107" width="64" height="56" />
      <rect x="42" y="128" width="16" height="35" fill="#D91A1A" />
    </g>
    <line x1="20" y1="315" x2="480" y2="315" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" />
    <path d="M60 335Q90 320 120 335T180 335T240 335T300 335T360 335T420 335" stroke="#D91A1A" strokeOpacity="0.4" strokeWidth="2.5" fill="none" />
  </svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'request' | 'howto' | 'about' | 'admin'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => { setToastMessage(msg); setTimeout(() => setToastMessage((p) => (p === msg ? null : p)), 3500); };
  const [products, setProducts] = useState<Product[]>(() => { const s = localStorage.getItem('hagojp_products'); return s ? JSON.parse(s) : INITIAL_PRODUCTS; });
  const [categories, setCategories] = useState<string[]>(() => { const s = localStorage.getItem('hagojp_categories'); return s ? JSON.parse(s) : INITIAL_CATEGORIES; });
  const [newCategoryName, setNewCategoryName] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => { const s = localStorage.getItem('hagojp_cart'); return s ? JSON.parse(s) : []; });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutCustomerName, setCheckoutCustomerName] = useState('');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [requests, setRequests] = useState<CustomRequest[]>(() => { const s = localStorage.getItem('hagojp_requests'); return s ? JSON.parse(s) : []; });
  const [settings, setSettings] = useState<SiteSettings>(() => { const s = localStorage.getItem('hagojp_settings'); return s ? { ...INITIAL_SETTINGS, ...JSON.parse(s) } : INITIAL_SETTINGS; });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [reqForm, setReqForm] = useState({ customerName: '', itemName: '', category: 'Skincare', productLink: '', quantity: 1, notes: '' });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminCreds, setAdminCreds] = useState<AdminCredentials>(() => { const s = localStorage.getItem('hagojp_admin_creds'); return s ? JSON.parse(s) : INITIAL_ADMIN_CREDS; });
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [newAdminForm, setNewAdminForm] = useState({ currentPassword: '', newUsername: '', newPassword: '', confirmPassword: '' });
  const [adminSubTab, setAdminSubTab] = useState<'products' | 'categories' | 'requests' | 'settings' | 'account'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>({ name: '', category: 'Skincare', price: 0, status: 'Pre-Order', image: '', description: '', popular: false });

  useEffect(() => { localStorage.setItem('hagojp_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('hagojp_categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('hagojp_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('hagojp_requests', JSON.stringify(requests)); }, [requests]);
  useEffect(() => { localStorage.setItem('hagojp_settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('hagojp_admin_creds', JSON.stringify(adminCreds)); }, [adminCreds]);

  useEffect(() => {
    if (!settings.gasWebAppUrl) return;
    fetch(settings.gasWebAppUrl + '?action=getAll')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products.map((item: any) => ({ ...item, price: Number(item.price) || 0, popular: item.popular === true || item.popular === 'true' })));
        }
      })
      .catch(() => {});
  }, [settings.gasWebAppUrl]);

  const syncToGoogleSheets = async (payload: Record<string, any>) => {
    if (!settings.gasWebAppUrl) return;
    try {
      await fetch(settings.gasWebAppUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    } catch {}
  };

  const handleSaveAllAdminChanges = () => {
    localStorage.setItem('hagojp_products', JSON.stringify(products));
    localStorage.setItem('hagojp_categories', JSON.stringify(categories));
    localStorage.setItem('hagojp_settings', JSON.stringify(settings));
    localStorage.setItem('hagojp_admin_creds', JSON.stringify(adminCreds));
    syncToGoogleSheets({ action: 'saveSettings', data: settings });
    showToast('Semua pengaturan & perubahan berhasil disimpan!');
  };

  const formatRupiah = (angka: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  const openWhatsApp = (message: string) => {
    const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
    window.open('https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  };

  const handleOrderProductWA = (product: Product) => {
    const msg = 'Konnichiwa *' + settings.brandName + '*! Saya ingin memesan produk dari katalog:\n\n• *Produk:* ' + product.name + '\n• *Kategori:* ' + product.category + '\n• *Harga:* ' + formatRupiah(product.price) + '\n• *Status:* ' + product.status + '\n\nMohon info ketersediaan slot & total pembayarannya ya. Arigatou!';
    openWhatsApp(msg);
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === product.id);
      if (found) return prev.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i));
      return [...prev, { product, quantity: qty }];
    });
    showToast('"' + product.name + '" ditambahkan ke keranjang!');
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) => prev.map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i)).filter((i) => i.quantity > 0));
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
    showToast('Item dihapus dari keranjang.');
  };

  const totalCartItems = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const totalCartPrice = useMemo(() => cart.reduce((s, i) => s + i.product.price * i.quantity, 0), [cart]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => (selectedCategory === 'Semua' || p.category === selectedCategory) && (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqForm.itemName.trim()) return;
    const reqId = 'REQ-' + Math.floor(1000 + Math.random() * 9000);
    const newReq: CustomRequest = { id: reqId, customerName: reqForm.customerName.trim() || 'Pelanggan Website', whatsapp: '-', itemName: reqForm.itemName.trim(), category: reqForm.category, productLink: reqForm.productLink.trim(), quantity: reqForm.quantity, notes: reqForm.notes.trim(), status: 'Menunggu Konfirmasi', createdAt: new Date().toLocaleString('id-ID') };
    setRequests((prev) => [newReq, ...prev]);
    syncToGoogleSheets({ action: 'addRequest', data: newReq });
    const msg = 'Konnichiwa *' + settings.brandName + '*! Saya ingin *REQUEST JASTIP BARANG JEPANG*:\n\n' + (reqForm.customerName ? 'Nama: ' + reqForm.customerName + '\n' : '') + 'Nama Barang: ' + reqForm.itemName + '\nKategori: ' + reqForm.category + '\nJumlah: ' + reqForm.quantity + ' pcs' + (reqForm.productLink ? '\nLink Produk: ' + reqForm.productLink : '') + (reqForm.notes ? '\nCatatan: ' + reqForm.notes : '') + '\n\nMohon info estimasi harga & slot bagasinya ya. Arigatou!';
    openWhatsApp(msg);
  };

  const handleCheckoutCartWA = () => {
    if (cart.length === 0) return;
    const lines = cart.map((i, idx) => (idx + 1) + '. *' + i.product.name + '* (' + i.quantity + 'x @ ' + formatRupiah(i.product.price) + ' = *' + formatRupiah(i.product.price * i.quantity) + '*)').join('\n');
    const msg = 'Konnichiwa *' + settings.brandName + '*! Saya ingin checkout pesanan Jastip Jepang:\n\n' + (checkoutCustomerName ? 'Nama Pemesan: ' + checkoutCustomerName + '\n\n' : '') + 'Daftar Pesanan:\n' + lines + '\n\nEstimasi Total: *' + formatRupiah(totalCartPrice) + '*' + (checkoutNotes ? '\nCatatan: ' + checkoutNotes : '') + '\n\nMohon konfirmasi ketersediaan slot & rincian pembayarannya ya.';
    openWhatsApp(msg);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || productForm.price <= 0) return;
    const finalImage = productForm.image || 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80';
    if (editingProduct) {
      const updated = { ...productForm, id: editingProduct.id, image: finalImage };
      setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? updated : p)));
      syncToGoogleSheets({ action: 'deleteProduct', id: editingProduct.id });
      syncToGoogleSheets({ action: 'addProduct', data: updated });
    } else {
      const created = { ...productForm, id: 'PRD-' + Math.floor(100 + Math.random() * 900), image: finalImage };
      setProducts((prev) => [created, ...prev]);
      syncToGoogleSheets({ action: 'addProduct', data: created });
    }
    setShowProductForm(false);
    setEditingProduct(null);
    showToast('Produk berhasil disimpan!');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProductForm((prev) => ({ ...prev, image: reader.result as string }));
      showToast('Foto produk berhasil dimuat!');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-white text-[#1E1E1E] font-sans selection:bg-[#D91A1A] selection:text-white">
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-[#1E1E1E] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-white/10">
          <CheckCircle2 className="w-5 h-5 text-[#D91A1A] shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}
      <div className="bg-[#1E1E1E] text-white text-xs sm:text-sm py-2.5 px-4 text-center font-medium tracking-wide border-b-2 border-[#D91A1A]">{settings.promoBanner}</div>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-3">
          <button onClick={() => setActiveTab('home')} className="flex items-center group text-left focus:outline-none"><HagoJpLogo size="md" brandName={settings.brandName} tagline={settings.tagline} /></button>
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {[{ id: 'home', label: 'Home' }, { id: 'catalog', label: 'Katalog' }, { id: 'request', label: 'Request Barang' }, { id: 'howto', label: 'Cara Order' }, { id: 'about', label: 'Tentang Kami' }].map((item) => (
              <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={'px-3.5 py-2 rounded-full text-sm font-bold transition-all ' + (activeTab === item.id ? 'bg-[#1E1E1E] text-white shadow-sm' : 'text-stone-600 hover:text-[#D91A1A] hover:bg-stone-100')}>{item.label}</button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setCartOpen(true)} className="relative p-2.5 rounded-full border border-stone-200 hover:border-[#D91A1A] bg-white text-[#1E1E1E] transition-all">
              <ShoppingCart className="w-5 h-5" />
              {totalCartItems > 0 && <span style={{ backgroundColor: settings.accentColor }} className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full text-white text-[11px] font-black flex items-center justify-center shadow-sm">{totalCartItems}</span>}
            </button>
            <button onClick={() => setActiveTab('request')} style={{ backgroundColor: settings.accentColor }} className="hidden sm:inline-flex items-center gap-2 hover:opacity-90 text-white text-sm font-bold px-4 py-2.5 rounded-full shadow-sm transition-all"><MessageCircle className="w-4 h-4" />Request via WA</button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2.5 rounded-xl border border-stone-200 text-[#1E1E1E] hover:bg-stone-100">{mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-5 space-y-1.5">
            {[{ id: 'home', label: 'Home' }, { id: 'catalog', label: 'Katalog Produk' }, { id: 'request', label: 'Request Barang (Langsung WA)' }, { id: 'howto', label: 'Cara Order' }, { id: 'about', label: 'Tentang Kami' }].map((item) => (
              <button key={item.id} onClick={() => { setActiveTab(item.id as any); setMobileMenuOpen(false); }} className={'w-full text-left px-4 py-3 rounded-xl text-sm font-bold ' + (activeTab === item.id ? 'bg-[#D91A1A] text-white' : 'text-stone-700 hover:bg-stone-100')}>{item.label}</button>
            ))}
          </div>
        )}
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeTab === 'home' && (
          <div className="space-y-20">
            <section className="relative overflow-hidden rounded-3xl bg-white border-2 border-[#1E1E1E]/10 p-6 sm:p-10 lg:p-14 shadow-sm">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D91A1A]/10 blur-3xl pointer-events-none" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E1E1E] text-white text-xs font-bold tracking-widest uppercase"><span className="w-2 h-2 rounded-full bg-[#D91A1A]" /><span>{settings.tagline}</span></div>
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1E1E1E] leading-[1.1]">{settings.heroTitle}</h1>
                  <p className="text-base sm:text-lg text-stone-600 max-w-2xl leading-relaxed">{settings.heroSubtitle}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200"><span className="text-xs text-stone-500 block">{settings.flightScheduleLabel}</span><span className="font-bold text-sm text-[#1E1E1E]">{settings.nextShipmentDate}</span></div>
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200"><span className="text-xs text-stone-500 block">{settings.kursJastipLabel}</span><span className="font-bold text-sm text-[#D91A1A]">¥1 = Rp {settings.kursYen}</span></div>
                    <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-stone-50 border border-stone-200"><span className="text-xs text-stone-500 block">{settings.productGuaranteeLabel}</span><span className="font-bold text-sm text-[#1E1E1E]">{settings.productGuaranteeText}</span></div>
                  </div>
                  <div className="flex flex-wrap gap-3.5 pt-2">
                    <button onClick={() => setActiveTab('catalog')} className="px-6 py-3.5 rounded-full bg-[#1E1E1E] hover:bg-stone-800 text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all"><ShoppingBag className="w-4 h-4" />Jelajahi Katalog</button>
                    <button onClick={() => setActiveTab('request')} className="px-6 py-3.5 rounded-full bg-[#D91A1A] hover:bg-[#b51414] text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all"><MessageCircle className="w-4 h-4" />Request Barang via WA</button>
                  </div>
                </div>
                <div className="lg:col-span-5"><JapaneseHeroArt /></div>
              </div>
            </section>
            <section className="space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-2"><span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91A1A]">Kenapa Memilih {settings.brandName}</span><h2 className="text-2xl sm:text-3xl font-black text-[#1E1E1E]">Your Personal Shopping Partner</h2></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[{ icon: ShieldCheck, title: '100% Original Store', desc: 'Dibeli langsung di Don Quijote, Matsumoto Kiyoshi, Loft, hingga store resmi di Jepang.' }, { icon: Plane, title: 'Handcarry Express', desc: 'Barang dibawa langsung di bagasi pesawat sehingga tiba lebih cepat & aman dari kerusakan.' }, { icon: Sparkles, title: 'Bisa Request Apa Saja', desc: 'Tidak ada di katalog? Langsung kirim nama atau link produk Jepang ke WhatsApp kami!' }, { icon: Clock, title: 'Live Update Belanja', desc: 'Dokumentasi foto/video saat barang dibelanjakan langsung di toko Jepang via WhatsApp.' }].map((feat, idx) => (
                  <div key={idx} className="p-6 rounded-3xl bg-white border border-stone-200 hover:border-[#D91A1A] transition-all shadow-sm space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#D91A1A]/10 text-[#D91A1A] flex items-center justify-center"><feat.icon className="w-6 h-6" /></div>
                    <h3 className="font-bold text-lg text-[#1E1E1E]">{feat.title}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </section>
            <section className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div><span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91A1A]">Paling Banyak Dititip</span><h2 className="text-2xl sm:text-3xl font-black text-[#1E1E1E] mt-1">Produk Populer Minggu Ini</h2></div>
                <button onClick={() => setActiveTab('catalog')} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D91A1A] hover:underline">Lihat Semua Katalog<ChevronRight className="w-4 h-4" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.filter((p) => p.popular).slice(0, 4).map((product) => (
                  <div key={product.id} className="group bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                    <div onClick={() => setSelectedProduct(product)} className="relative aspect-square overflow-hidden bg-stone-100 cursor-pointer">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-[#1E1E1E] text-white">{product.status}</span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div><span className="text-xs font-bold text-[#D91A1A] uppercase tracking-wider">{product.category}</span><h3 onClick={() => setSelectedProduct(product)} className="font-bold text-base text-[#1E1E1E] mt-1 line-clamp-2 cursor-pointer hover:text-[#D91A1A]">{product.name}</h3></div>
                      <div className="space-y-3 pt-2 border-t border-stone-100">
                        <div className="font-black text-lg text-[#1E1E1E]">{formatRupiah(product.price)}</div>
                        <div className="grid grid-cols-5 gap-2">
                          <button onClick={() => addToCart(product)} className="col-span-2 py-2.5 px-3 rounded-xl border-2 border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-white text-[#1E1E1E] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"><ShoppingCart className="w-4 h-4" />+Keranjang</button>
                          <button onClick={() => handleOrderProductWA(product)} style={{ backgroundColor: settings.accentColor }} className="col-span-3 py-2.5 px-3 rounded-xl hover:opacity-90 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-opacity"><MessageCircle className="w-4 h-4" />Beli WA</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
        {activeTab === 'catalog' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div><span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91A1A]">{settings.catalogSubtitle}</span><h1 className="text-3xl font-black text-[#1E1E1E] mt-1">{settings.catalogTitle}</h1></div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative"><Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" /><input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari skincare, snack, figure..." className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-full bg-white border border-stone-200 text-sm focus:outline-none focus:border-[#D91A1A]" /></div>
                <div className="relative flex items-center"><ArrowUpDown className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" /><select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="w-full sm:w-auto pl-10 pr-8 py-2.5 rounded-full bg-white border border-stone-200 text-sm font-medium focus:outline-none focus:border-[#D91A1A]"><option value="default">Urutkan: Terbaru</option><option value="price-asc">Harga: Termurah</option><option value="price-desc">Harga: Termahal</option></select></div>
              </div>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={'px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ' + (selectedCategory === cat ? 'bg-[#D91A1A] text-white shadow-sm' : 'bg-white border border-stone-200 text-[#1E1E1E] hover:border-[#D91A1A]')}>{cat}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                  <div onClick={() => setSelectedProduct(product)} className="relative aspect-square overflow-hidden bg-stone-100 cursor-pointer">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className={'absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ' + (product.status === 'Ready Stock' ? 'bg-emerald-600 text-white' : product.status === 'Limited' ? 'bg-[#D91A1A] text-white' : 'bg-[#1E1E1E] text-white')}>{product.status}</span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div><span className="text-xs font-bold text-[#D91A1A] uppercase tracking-wider">{product.category}</span><h3 onClick={() => setSelectedProduct(product)} className="font-bold text-base text-[#1E1E1E] mt-1 line-clamp-2 cursor-pointer hover:text-[#D91A1A]">{product.name}</h3><p className="text-xs text-stone-500 mt-1.5 line-clamp-2">{product.description}</p></div>
                    <div className="space-y-3 pt-3 border-t border-stone-100">
                      <div className="flex items-center justify-between"><span className="font-black text-lg text-[#1E1E1E]">{formatRupiah(product.price)}</span><button onClick={() => setSelectedProduct(product)} className="text-xs font-bold text-stone-500 hover:text-[#1E1E1E]">Detail</button></div>
                      <div className="grid grid-cols-5 gap-2">
                        <button onClick={() => addToCart(product)} className="col-span-2 py-2.5 px-3 rounded-xl border-2 border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-white text-[#1E1E1E] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"><ShoppingCart className="w-4 h-4" />+Keranjang</button>
                        <button onClick={() => handleOrderProductWA(product)} style={{ backgroundColor: settings.accentColor }} className="col-span-3 py-2.5 px-3 rounded-xl hover:opacity-90 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-opacity"><MessageCircle className="w-4 h-4" />Pesan WA</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'request' && (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-3"><h1 className="text-3xl font-black text-[#1E1E1E]">{settings.requestTitle}</h1><p className="text-sm text-stone-600">{settings.requestSubtitle}</p></div>
            <form onSubmit={handleRequestSubmit} className="bg-white rounded-3xl border-2 border-[#1E1E1E]/10 p-6 sm:p-9 shadow-sm space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div><label className="block text-sm font-bold mb-1.5">Nama Kamu (Opsional)</label><input type="text" value={reqForm.customerName} onChange={(e) => setReqForm({ ...reqForm, customerName: e.target.value })} placeholder="Contoh: Aulia" className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm" /></div>
                <div><label className="block text-sm font-bold mb-1.5">Kategori Barang</label><select value={reqForm.category} onChange={(e) => setReqForm({ ...reqForm, category: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm bg-white">{categories.filter((c) => c !== 'Semua').map((cat) => (<option key={cat} value={cat}>{cat}</option>))}</select></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2"><label className="block text-sm font-bold mb-1.5">Nama Barang Jepang *</label><input type="text" required value={reqForm.itemName} onChange={(e) => setReqForm({ ...reqForm, itemName: e.target.value })} placeholder="Contoh: Rohto Melano CC Essence" className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm" /></div>
                <div><label className="block text-sm font-bold mb-1.5">Jumlah (Qty)</label><input type="number" min={1} value={reqForm.quantity} onChange={(e) => setReqForm({ ...reqForm, quantity: Math.max(1, parseInt(e.target.value) || 1) })} className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm" /></div>
              </div>
              <div><label className="block text-sm font-bold mb-1.5">Link Produk (Opsional)</label><input type="url" value={reqForm.productLink} onChange={(e) => setReqForm({ ...reqForm, productLink: e.target.value })} placeholder="https://..." className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm" /></div>
              <div><label className="block text-sm font-bold mb-1.5">Catatan Varian / Ukuran / Warna</label><textarea rows={2} value={reqForm.notes} onChange={(e) => setReqForm({ ...reqForm, notes: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm" /></div>
              <button type="submit" className="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-base flex items-center justify-center gap-2.5 shadow-lg"><MessageCircle className="w-5 h-5 fill-current" />Langsung Kirim Request ke WhatsApp</button>
            </form>
          </div>
        )}
        {activeTab === 'howto' && (
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-2"><span className="text-xs font-bold uppercase tracking-[0.2em] text-[#BC002D]">{settings.howtoSubtitle}</span><h1 className="text-3xl font-bold text-[#1A1A1A]">{settings.howtoTitle}</h1></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {settings.howtoSteps.map((item) => (<div key={item.step} className="p-7 rounded-3xl bg-white border border-stone-200/80 shadow-sm space-y-3 relative overflow-hidden"><span className="text-5xl font-black text-[#BC002D]/10 absolute top-4 right-6">{item.step}</span><div className="inline-block px-3 py-1 rounded-full bg-[#FFB7C5]/30 text-[#BC002D] text-xs font-bold">LANGKAH {item.step}</div><h3 className="text-xl font-bold text-[#1A1A1A]">{item.title}</h3><p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p></div>))}
            </div>
          </div>
        )}
        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-stone-200 p-8 sm:p-12 shadow-sm space-y-6">
            <HagoJpLogo size="lg" brandName={settings.brandName} tagline={settings.tagline} />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91A1A] block">Tentang {settings.brandName}</span>
            <h1 className="text-3xl font-black text-[#1E1E1E]">{settings.aboutTitle}</h1>
            <p className="text-stone-600 leading-relaxed">{settings.aboutParagraph1}</p>
            <p className="text-stone-600 leading-relaxed">{settings.aboutParagraph2}</p>
          </div>
        )}
        {activeTab === 'admin' && (
          !isAdminLoggedIn ? (
            <div className="max-w-md mx-auto bg-white rounded-3xl border border-stone-200 p-8 shadow-sm space-y-6">
              <div className="text-center space-y-2"><div className="w-12 h-12 rounded-2xl bg-[#BC002D] text-white flex items-center justify-center mx-auto"><Lock className="w-6 h-6" /></div><h2 className="text-2xl font-bold">Login Admin</h2></div>
              <form onSubmit={(e) => { e.preventDefault(); if (adminUser === adminCreds.username && adminPass === adminCreds.password) { setIsAdminLoggedIn(true); setNewAdminForm({ currentPassword: '', newUsername: adminCreds.username, newPassword: '', confirmPassword: '' }); } else showToast('Username atau Password salah!'); }} className="space-y-4">
                <input type="text" required value={adminUser} onChange={(e) => setAdminUser(e.target.value)} placeholder="Username" className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm" />
                <input type="password" required value={adminPass} onChange={(e) => setAdminPass(e.target.value)} placeholder="Password" className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm" />
                <button type="submit" className="w-full py-3.5 rounded-xl bg-[#1A1A1A] hover:bg-[#BC002D] text-white font-semibold text-sm">Masuk ke Dashboard</button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200">
                <div><h1 className="text-2xl font-bold">Dashboard Admin Jastip</h1><p className="text-xs text-stone-500">Kelola katalog, konten seluruh menu, nomor WhatsApp, dan akun admin.</p></div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={handleSaveAllAdminChanges} style={{ backgroundColor: settings.accentColor }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm hover:opacity-90"><Save className="w-4 h-4" />Simpan Pengaturan</button>
                  <button onClick={() => setIsAdminLoggedIn(false)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-sm font-semibold"><LogOut className="w-4 h-4" />Keluar</button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setAdminSubTab('products')} className={'px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 ' + (adminSubTab === 'products' ? 'bg-[#BC002D] text-white' : 'bg-white border border-stone-200')}><Package className="w-4 h-4" />Kelola Produk ({products.length})</button>
                <button onClick={() => setAdminSubTab('categories')} className={'px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 ' + (adminSubTab === 'categories' ? 'bg-[#BC002D] text-white' : 'bg-white border border-stone-200')}><Tag className="w-4 h-4" />Kategori ({categories.length - 1})</button>
                <button onClick={() => setAdminSubTab('requests')} className={'px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 ' + (adminSubTab === 'requests' ? 'bg-[#BC002D] text-white' : 'bg-white border border-stone-200')}><ClipboardList className="w-4 h-4" />Request ({requests.length})</button>
                <button onClick={() => setAdminSubTab('settings')} className={'px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 ' + (adminSubTab === 'settings' ? 'bg-[#BC002D] text-white' : 'bg-white border border-stone-200')}><Settings className="w-4 h-4" />Edit Konten Menu & WA</button>
                <button onClick={() => setAdminSubTab('account')} className={'px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 ' + (adminSubTab === 'account' ? 'bg-[#BC002D] text-white' : 'bg-white border border-stone-200')}><Lock className="w-4 h-4" />Akun Admin</button>
              </div>
              {adminSubTab === 'products' && (
                <div className="space-y-4">
                  <button onClick={() => { setEditingProduct(null); setProductForm({ name: '', category: 'Skincare', price: 0, status: 'Pre-Order', image: '', description: '', popular: false }); setShowProductForm(true); }} className="px-4 py-2.5 rounded-xl bg-[#1A1A1A] text-white text-sm font-semibold flex items-center gap-2"><Plus className="w-4 h-4" />Tambah Produk Baru</button>
                  {showProductForm && (
                    <form onSubmit={handleSaveProduct} className="bg-white p-6 rounded-3xl border-2 border-[#BC002D]/30 space-y-4">
                      <input type="text" required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} placeholder="Nama Produk" className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" />
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm bg-white">{categories.filter((c) => c !== 'Semua').map((c) => (<option key={c} value={c}>{c}</option>))}</select>
                        <input type="number" required value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: parseInt(e.target.value) || 0 })} placeholder="Harga Rp" className="px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" />
                        <select value={productForm.status} onChange={(e) => setProductForm({ ...productForm, status: e.target.value as any })} className="px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm bg-white"><option value="Pre-Order">Pre-Order</option><option value="Ready Stock">Ready Stock</option><option value="Limited">Limited</option></select>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input type="text" value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} placeholder="URL Foto Produk" className="px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" />
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="text-xs" />
                      </div>
                      <textarea rows={2} value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} placeholder="Deskripsi Produk" className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" />
                      <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={productForm.popular} onChange={(e) => setProductForm({ ...productForm, popular: e.target.checked })} /> Produk Populer</label>
                      <div className="flex gap-2"><button type="submit" className="px-6 py-2 rounded-xl bg-[#BC002D] text-white text-sm font-semibold">Simpan Produk</button><button type="button" onClick={() => setShowProductForm(false)} className="px-4 py-2 rounded-xl border text-sm">Batal</button></div>
                    </form>
                  )}
                  <div className="bg-white rounded-3xl border border-stone-200 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead><tr className="border-b bg-stone-50 text-xs uppercase text-stone-500"><th className="p-4">Produk</th><th className="p-4">Kategori</th><th className="p-4">Harga</th><th className="p-4 text-right">Aksi</th></tr></thead>
                      <tbody className="divide-y">
                        {products.map((prod) => (
                          <tr key={prod.id}>
                            <td className="p-4 font-bold">{prod.name}</td>
                            <td className="p-4">{prod.category}</td>
                            <td className="p-4 font-bold">{formatRupiah(prod.price)}</td>
                            <td className="p-4 text-right space-x-2">
                              <button onClick={() => { setEditingProduct(prod); setProductForm({ name: prod.name, category: prod.category, price: prod.price, status: prod.status, image: prod.image, description: prod.description, popular: Boolean(prod.popular) }); setShowProductForm(true); }} className="p-2 rounded-lg hover:bg-stone-100"><Edit3 className="w-4 h-4" /></button>
                              <button onClick={() => { setProducts((p) => p.filter((x) => x.id !== prod.id)); syncToGoogleSheets({ action: 'deleteProduct', id: prod.id }); }} className="p-2 rounded-lg hover:bg-red-50 text-[#D91A1A]"><Trash2 className="w-4 h-4" /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {adminSubTab === 'categories' && (
                <div className="bg-white p-6 rounded-3xl border max-w-2xl space-y-4">
                  <form onSubmit={(e) => { e.preventDefault(); if (newCategoryName.trim()) { setCategories((p) => [...p, newCategoryName.trim()]); setNewCategoryName(''); showToast('Kategori ditambahkan!'); } }} className="flex gap-2">
                    <input type="text" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Kategori baru..." className="flex-1 px-4 py-2.5 rounded-xl border text-sm" />
                    <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#1E1E1E] text-white text-sm font-bold">Tambah</button>
                  </form>
                  <div className="flex flex-wrap gap-2">{categories.filter((c) => c !== 'Semua').map((cat) => (<span key={cat} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-100 text-sm font-semibold">{cat}<button onClick={() => setCategories((p) => p.filter((x) => x !== cat))}><X className="w-3.5 h-3.5 text-red-600" /></button></span>))}</div>
                </div>
              )}
              {adminSubTab === 'requests' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {requests.map((req) => (<div key={req.id} className="bg-white p-5 rounded-3xl border space-y-2"><div className="font-bold">{req.itemName} ({req.quantity} pcs)</div><div className="text-xs text-stone-500">{req.customerName} • {req.createdAt}</div></div>))}
                </div>
              )}
              {adminSubTab === 'settings' && (
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 max-w-4xl space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><label className="block text-xs font-bold mb-1">Nama Brand</label><input type="text" value={settings.brandName} onChange={(e) => setSettings({ ...settings, brandName: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Tagline</label><input type="text" value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Nomor WhatsApp (628...)</label><input type="text" value={settings.whatsappNumber} onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Warna Aksen Tema</label><input type="color" value={settings.accentColor} onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })} className="w-14 h-10 rounded border" /></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-3 rounded-xl border space-y-2"><label className="text-xs font-bold text-[#D91A1A]">Jadwal Terbang</label><input type="text" value={settings.flightScheduleLabel} onChange={(e) => setSettings({ ...settings, flightScheduleLabel: e.target.value })} className="w-full px-3 py-1.5 rounded border text-xs" /><input type="text" value={settings.nextShipmentDate} onChange={(e) => setSettings({ ...settings, nextShipmentDate: e.target.value })} className="w-full px-3 py-1.5 rounded border text-sm font-bold" /></div>
                    <div className="p-3 rounded-xl border space-y-2"><label className="text-xs font-bold text-[#D91A1A]">Kurs Jastip</label><input type="text" value={settings.kursJastipLabel} onChange={(e) => setSettings({ ...settings, kursJastipLabel: e.target.value })} className="w-full px-3 py-1.5 rounded border text-xs" /><input type="number" value={settings.kursYen} onChange={(e) => setSettings({ ...settings, kursYen: parseInt(e.target.value) || 110 })} className="w-full px-3 py-1.5 rounded border text-sm font-bold" /></div>
                    <div className="p-3 rounded-xl border space-y-2"><label className="text-xs font-bold text-[#D91A1A]">Jaminan Produk</label><input type="text" value={settings.productGuaranteeLabel} onChange={(e) => setSettings({ ...settings, productGuaranteeLabel: e.target.value })} className="w-full px-3 py-1.5 rounded border text-xs" /><input type="text" value={settings.productGuaranteeText} onChange={(e) => setSettings({ ...settings, productGuaranteeText: e.target.value })} className="w-full px-3 py-1.5 rounded border text-sm font-bold" /></div>
                  </div>
                  <div className="space-y-3">
                    <div><label className="block text-xs font-bold mb-1">Banner Promo</label><input type="text" value={settings.promoBanner} onChange={(e) => setSettings({ ...settings, promoBanner: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Judul Hero (Home)</label><input type="text" value={settings.heroTitle} onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Subjudul Hero (Home)</label><textarea rows={2} value={settings.heroSubtitle} onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Judul Katalog</label><input type="text" value={settings.catalogTitle} onChange={(e) => setSettings({ ...settings, catalogTitle: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Judul Request Barang</label><input type="text" value={settings.requestTitle} onChange={(e) => setSettings({ ...settings, requestTitle: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Judul Cara Order</label><input type="text" value={settings.howtoTitle} onChange={(e) => setSettings({ ...settings, howtoTitle: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Judul Tentang Kami</label><input type="text" value={settings.aboutTitle} onChange={(e) => setSettings({ ...settings, aboutTitle: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Paragraf 1 Tentang Kami</label><textarea rows={2} value={settings.aboutParagraph1} onChange={(e) => setSettings({ ...settings, aboutParagraph1: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                    <div><label className="block text-xs font-bold mb-1">Paragraf 2 Tentang Kami</label><textarea rows={2} value={settings.aboutParagraph2} onChange={(e) => setSettings({ ...settings, aboutParagraph2: e.target.value })} className="w-full px-4 py-2 rounded-xl border text-sm" /></div>
                  </div>
                  <button onClick={handleSaveAllAdminChanges} style={{ backgroundColor: settings.accentColor }} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white text-sm font-bold shadow-sm hover:opacity-90"><Save className="w-4 h-4" />Simpan Pengaturan</button>
                </div>
              )}
              {adminSubTab === 'account' && (
                <form onSubmit={(e) => { e.preventDefault(); if (newAdminForm.currentPassword === adminCreds.password && newAdminForm.newUsername.trim()) { const updated = { username: newAdminForm.newUsername.trim(), password: newAdminForm.newPassword.trim() || adminCreds.password }; setAdminCreds(updated); localStorage.setItem('hagojp_admin_creds', JSON.stringify(updated)); showToast('Akun admin disimpan!'); } else showToast('Password saat ini salah!'); }} className="bg-white p-6 rounded-3xl border max-w-md space-y-3">
                  <input type="password" required value={newAdminForm.currentPassword} onChange={(e) => setNewAdminForm({ ...newAdminForm, currentPassword: e.target.value })} placeholder="Password Saat Ini" className="w-full px-4 py-2.5 rounded-xl border text-sm" />
                  <input type="text" required value={newAdminForm.newUsername} onChange={(e) => setNewAdminForm({ ...newAdminForm, newUsername: e.target.value })} placeholder="Username Baru" className="w-full px-4 py-2.5 rounded-xl border text-sm" />
                  <input type="password" value={newAdminForm.newPassword} onChange={(e) => setNewAdminForm({ ...newAdminForm, newPassword: e.target.value })} placeholder="Password Baru" className="w-full px-4 py-2.5 rounded-xl border text-sm" />
                  <button type="submit" style={{ backgroundColor: settings.accentColor }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold"><Save className="w-4 h-4" />Simpan Pengaturan Akun</button>
                </form>
              )}
            </div>
          )
        )}
      </main>
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-64 sm:h-full object-cover" />
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between"><span className="text-xs font-bold text-[#D91A1A]">{selectedProduct.category}</span><button onClick={() => setSelectedProduct(null)}><X className="w-5 h-5" /></button></div>
                <h3 className="text-xl font-black mt-1">{selectedProduct.name}</h3>
                <p className="text-sm text-stone-600 mt-2">{selectedProduct.description}</p>
                <div className="text-2xl font-black mt-3">{formatRupiah(selectedProduct.price)}</div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="py-3 rounded-2xl border-2 border-[#1E1E1E] font-bold text-sm">+ Keranjang</button>
                <button onClick={() => handleOrderProductWA(selectedProduct)} style={{ backgroundColor: settings.accentColor }} className="py-3 rounded-2xl text-white font-bold text-sm">Beli via WA</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b flex justify-between items-center"><h2 className="font-black text-lg">Keranjang Jastip ({totalCartItems})</h2><button onClick={() => setCartOpen(false)}><X className="w-5 h-5" /></button></div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3 p-3.5 rounded-2xl border bg-stone-50/50">
                  <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{product.name}</h4>
                    <div className="text-xs font-bold text-[#D91A1A]">{formatRupiah(product.price)}</div>
                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center gap-2 bg-white border rounded-lg px-2 py-1"><button onClick={() => updateCartQty(product.id, -1)}><Minus className="w-3.5 h-3.5" /></button><span className="text-xs font-bold">{quantity}</span><button onClick={() => updateCartQty(product.id, 1)}><Plus className="w-3.5 h-3.5" /></button></div>
                      <button onClick={() => removeFromCart(product.id)} className="text-xs text-stone-400 hover:text-[#D91A1A]">Hapus</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="p-5 border-t bg-stone-50 space-y-3">
                <input type="text" value={checkoutCustomerName} onChange={(e) => setCheckoutCustomerName(e.target.value)} placeholder="Nama pemesan (opsional)" className="w-full px-3.5 py-2 rounded-xl border bg-white text-xs" />
                <input type="text" value={checkoutNotes} onChange={(e) => setCheckoutNotes(e.target.value)} placeholder="Catatan..." className="w-full px-3.5 py-2 rounded-xl border bg-white text-xs" />
                <div className="flex justify-between font-black text-lg"><span>Total</span><span>{formatRupiah(totalCartPrice)}</span></div>
                <button onClick={handleCheckoutCartWA} className="w-full py-3.5 rounded-2xl bg-[#25D366] text-white font-black text-sm">Checkout Semua via WhatsApp</button>
              </div>
            )}
          </div>
        </div>
      )}
      <button onClick={() => openWhatsApp('Konnichiwa *' + settings.brandName + '*! Saya ingin tanya-tanya mengenai jastip barang Jepang.')} className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-5 py-3.5 rounded-full shadow-2xl"><MessageCircle className="w-6 h-6 fill-current" /><span className="hidden sm:inline text-sm">Chat Admin WA</span></button>
      <footer className="mt-20 border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <HagoJpLogo size="sm" brandName={settings.brandName} tagline={settings.tagline} />
          <div className="flex items-center gap-3 text-xs text-stone-500">
            <span>© 2026 {settings.brandName} — {settings.tagline}.</span>
            <button onClick={() => { setActiveTab('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="p-1.5 rounded-lg text-stone-300 hover:text-stone-600" title="Akses Admin"><Lock className="w-3.5 h-3.5" /></button>
          </div>
        </div>
      </footer>
    </div>
  );
}