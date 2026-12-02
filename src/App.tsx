import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, ShoppingBag, CheckCircle2, Sparkles,
  ArrowUpDown, Plus, Edit3, Trash2, LogOut, Lock,
  Settings, ClipboardList, Package,
  ChevronRight, Star, ShieldCheck, Plane, Clock, MessageCircle,
  X, Copy, Menu, Download, ShoppingCart, Minus, Tag, Palette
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

interface SiteSettings {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  accentColor: string;
  whatsappNumber: string;
  kursYen: number;
  nextShipmentDate: string;
  promoBanner: string;
  gasWebAppUrl: string;
}

const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyT12PmJ1ONDDfA8TcfDtEWoPUs6GK1DQMl-7MB9jKYPACnzV5IiEd3hxEVVr2_diuWDg/exec';
const INITIAL_CATEGORIES = ["Semua","Skincare","Kosmetik","Snack Jepang","Anime","Figure","Fashion","Elektronik","Aksesoris"];
const INITIAL_PRODUCTS: Product[] = [{"id":"PRD-001","name":"Shiseido Fino Premium Touch Hair Mask 230g","category":"Skincare","price":185000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80","description":"Masker rambut legendaris dari Jepang dengan kandungan royal jelly EX untuk rambut super lembut dan berkilau.","popular":true},{"id":"PRD-002","name":"Tokyo Banana Original Custard (Isi 8)","category":"Snack Jepang","price":245000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80","description":"Oleh-oleh wajib dari Tokyo! Bolu lembut berbentuk pisang dengan isian krim custard pisang yang lumer di mulut.","popular":true},{"id":"PRD-003","name":"Canmake Mermaid Skin Gel UV SPF50+ PA++++","category":"Kosmetik","price":165000,"status":"Ready Stock","image":"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80","description":"Sunscreen gel ringan yang berfungsi sekaligus sebagai makeup base, memberikan efek dewy tanpa rasa lengket.","popular":true},{"id":"PRD-004","name":"Bandai Ichiban Kuji Demon Slayer Tanjiro Figure","category":"Figure","price":680000,"status":"Limited","image":"https://images.unsplash.com/photo-1608889476561-6242cfdbf622?auto=format&fit=crop&w=800&q=80","description":"Original Japan release dari Akihabara. Detail tinggi dengan efek Hinokami Kagura transparan.","popular":true},{"id":"PRD-005","name":"Onitsuka Tiger Mexico 66 Birch / Green","category":"Fashion","price":1950000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80","description":"Sepatu ikonik asli beli langsung di store Omotesando Tokyo. Lengkap dengan box dan paperbag original.","popular":false},{"id":"PRD-006","name":"Sony WH-1000XM5 Wireless Noise Cancelling (Japan Ver.)","category":"Elektronik","price":4650000,"status":"Pre-Order","image":"https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80","description":"Headphone noise cancelling terbaik dari Sony Jepang. Garansi resmi Jepang dan harga jauh lebih hemat.","popular":false},{"id":"PRD-007","name":"Ghibli Studio Totoro Plush Keychain Original","category":"Anime","price":210000,"status":"Ready Stock","image":"https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80","description":"Merchandise resmi Donguri Republic Jepang. Bahan halus premium dengan detail daun di atas kepala.","popular":false},{"id":"PRD-008","name":"Omamori Lucky Charm Kuil Senso-ji Asakusa","category":"Aksesoris","price":135000,"status":"Limited","image":"https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80","description":"Jimat keberuntungan, kesehatan, dan kesuksesan asli dari Kuil Senso-ji Asakusa, Tokyo.","popular":false}];
const INITIAL_SETTINGS: SiteSettings = {"brandName":"HAGO JP","tagline":"YOUR PERSONAL SHOPPING PARTNER","heroTitle":"Titip Belanja Asli Jepang Lebih Cepat & Praktis.","heroSubtitle":"HAGO JP hadir sebagai partner belanja pribadimu di Jepang. Mulai dari skincare viral Tokyo, snack eksklusif, fashion, hingga koleksi anime—semua dibelanjakan langsung & dikirim aman ke Indonesia.","flightScheduleLabel":"Jadwal Terbang","nextShipmentDate":"15 Desember 2026","kursJastipLabel":"Kurs Jastip","kursYen":112,"productGuaranteeLabel":"Jaminan Produk","productGuaranteeText":"100% Original Japan","catalogTitle":"Semua Produk Jastip","catalogSubtitle":"Katalog Kurasi Jepang","requestTitle":"Request Barang Jepang via WhatsApp","requestSubtitle":"Tulis barang yang kamu cari dari Jepang, klik kirim, dan pesan terstruktur akan langsung terbuka di WhatsApp Admin.","howtoTitle":"4 Langkah Mudah Jastip Jepang","howtoSubtitle":"Panduan Pemesanan","howtoSteps":[{"step":"01","title":"Pilih Produk atau Kirim Request","desc":"Pilih langsung produk dari halaman Katalog atau isi formulir Request Barang jika kamu memiliki wishlist khusus dari toko Jepang."},{"step":"02","title":"Konfirmasi Harga & Slot Bagasi","desc":"Admin akan mengonfirmasi ketersediaan barang, total harga dalam Rupiah (sudah termasuk fee jastip & pajak), serta estimasi jadwal pulang."},{"step":"03","title":"Pembayaran DP / Full Payment","desc":"Lakukan pembayaran DP minimal 50% (atau lunas) agar tim kami di Tokyo langsung membelanjakan barang pesananmu di toko."},{"step":"04","title":"Handcarry ke Indonesia & Pengiriman","desc":"Barang dibawa handcarry dari Jepang ke Indonesia, lalu dikirim ke alamatmu menggunakan ekspedisi terpercaya (JNE, J&T, Paxel, Instant)."}],"aboutTitle":"Your Personal Shopping Partner di Jepang","aboutParagraph1":"HAGO JP hadir sebagai partner belanja pribadimu untuk mendapatkan produk-produk asli Jepang dengan mudah, aman, dan transparan. Tim kami rutin berbelanja langsung di distrik populer seperti Shibuya, Shinjuku, Ginza, Akihabara, hingga Osaka.","aboutParagraph2":"Baik produk dari katalog pilihan maupun request khusus dengan foto/link dari kamu, semuanya kami belanjakan langsung dari toko resmi di Jepang dan dibawa handcarry hingga tiba di Indonesia.","accentColor":"#D91A1A","whatsappNumber":"6281234567890","promoBanner":"🇯🇵 OPEN TRIP TOKYO – OSAKA! Close PO: 12 Des | Estimasi Tiba Indo: 18 Des • Gratis Ongkir Jabodetabek min. Rp 500rb","gasWebAppUrl":"https://script.google.com/macros/s/AKfycbyT12PmJ1ONDDfA8TcfDtEWoPUs6GK1DQMl-7MB9jKYPACnzV5IiEd3hxEVVr2_diuWDg/exec"};

const HagoJpLogo = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const scaleClass = size === 'sm' ? 'h-10 w-auto' : size === 'lg' ? 'h-24 w-auto' : 'h-12 w-auto';
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg viewBox="0 0 220 175" className={scaleClass} fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <span className="font-black text-base tracking-tight text-[#1E1E1E] block leading-none">HAGO JP</span>
          <span className="text-[10px] uppercase tracking-[0.16em] text-stone-500 font-bold mt-1 block">Your Personal Shopping Partner</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'request' | 'howto' | 'about' | 'admin'>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<string[]>(INITIAL_CATEGORIES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutCustomerName, setCheckoutCustomerName] = useState('');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SETTINGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [reqForm, setReqForm] = useState({ customerName: '', itemName: '', category: 'Skincare', productLink: '', quantity: 1, notes: '' });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminSubTab, setAdminSubTab] = useState<'products' | 'categories' | 'settings'>('products');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>({ name: '', category: 'Skincare', price: 0, status: 'Pre-Order', image: '', description: '', popular: false });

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

  const formatRupiah = (angka: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  const openWhatsApp = (message: string) => {
    const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
    window.open('https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === product.id);
      if (found) return prev.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i));
      return [...prev, { product, quantity: qty }];
    });
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) => prev.map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i)).filter((i) => i.quantity > 0));
  };

  const totalCartItems = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const totalCartPrice = useMemo(() => cart.reduce((s, i) => s + i.product.price * i.quantity, 0), [cart]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => (selectedCategory === 'Semua' || p.category === selectedCategory) && (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)));
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqForm.itemName.trim()) return;
    const reqId = 'REQ-' + Math.floor(1000 + Math.random() * 9000);
    syncToGoogleSheets({ action: 'addRequest', data: { id: reqId, ...reqForm } });
    const msg = 'Konnichiwa *' + settings.brandName + '*! Saya ingin REQUEST JASTIP:\nNama Barang: ' + reqForm.itemName + '\nKategori: ' + reqForm.category + '\nJumlah: ' + reqForm.quantity + ' pcs' + (reqForm.productLink ? '\nLink: ' + reqForm.productLink : '') + (reqForm.notes ? '\nCatatan: ' + reqForm.notes : '');
    openWhatsApp(msg);
  };

  const handleCheckoutCartWA = () => {
    if (cart.length === 0) return;
    const lines = cart.map((i, idx) => (idx + 1) + '. ' + i.product.name + ' (' + i.quantity + 'x = ' + formatRupiah(i.product.price * i.quantity) + ')').join('\n');
    const msg = 'Konnichiwa *' + settings.brandName + '*! Pesanan Jastip:\n' + lines + '\nTotal: ' + formatRupiah(totalCartPrice) + (checkoutCustomerName ? '\nPemesan: ' + checkoutCustomerName : '') + (checkoutNotes ? '\nCatatan: ' + checkoutNotes : '');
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
  };

  return (
    <div className="min-h-screen bg-white text-[#1E1E1E] font-sans">
      <div className="bg-[#1E1E1E] text-white text-xs sm:text-sm py-2.5 px-4 text-center font-medium border-b-2 border-[#D91A1A]">{settings.promoBanner}</div>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-3">
          <button onClick={() => setActiveTab('home')}><HagoJpLogo size="md" /></button>
          <nav className="hidden md:flex items-center gap-2">
            {(['home', 'catalog', 'request', 'howto', 'about', 'admin'] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={'px-3.5 py-2 rounded-full text-sm font-bold capitalize ' + (activeTab === tab ? 'bg-[#1E1E1E] text-white' : 'text-stone-600 hover:bg-stone-100')}>{tab}</button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setCartOpen(true)} className="relative p-2.5 rounded-full border border-stone-200">
              <ShoppingCart className="w-5 h-5" />
              {totalCartItems > 0 && <span style={{ backgroundColor: settings.accentColor }} className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full text-white text-[11px] font-black flex items-center justify-center">{totalCartItems}</span>}
            </button>
            <button onClick={() => setActiveTab('request')} style={{ backgroundColor: settings.accentColor }} className="text-white text-sm font-bold px-4 py-2.5 rounded-full">Request WA</button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <div className="space-y-12">
            <section className="rounded-3xl border-2 border-[#1E1E1E]/10 p-8 sm:p-12 space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#1E1E1E] text-white text-xs font-bold uppercase">{settings.tagline}</span>
              <h1 className="text-3xl sm:text-5xl font-black">{settings.heroTitle}</h1>
              <p className="text-stone-600 max-w-2xl">{settings.heroSubtitle}</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setActiveTab('catalog')} className="px-6 py-3 rounded-full bg-[#1E1E1E] text-white font-bold text-sm">Jelajahi Katalog</button>
                <button onClick={() => setActiveTab('request')} className="px-6 py-3 rounded-full bg-[#D91A1A] text-white font-bold text-sm">Request Barang via WA</button>
              </div>
            </section>
          </div>
        )}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between gap-4">
              <h1 className="text-3xl font-black">Katalog Produk Jastip</h1>
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari produk..." className="px-4 py-2 rounded-full border text-sm" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={'px-4 py-2 rounded-full text-sm font-bold ' + (selectedCategory === cat ? 'bg-[#D91A1A] text-white' : 'border')}>{cat}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="rounded-3xl border overflow-hidden flex flex-col">
                  <img src={product.image} alt={product.name} className="aspect-square object-cover" />
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-bold text-[#D91A1A]">{product.category}</span>
                      <h3 className="font-bold text-base mt-1">{product.name}</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="font-black text-lg">{formatRupiah(product.price)}</div>
                      <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => addToCart(product)} className="py-2 rounded-xl border-2 border-[#1E1E1E] text-xs font-bold">+Keranjang</button>
                        <button onClick={() => openWhatsApp('Konnichiwa *' + settings.brandName + '*! Saya mau pesan: *' + product.name + '*')} style={{ backgroundColor: settings.accentColor }} className="py-2 rounded-xl text-white text-xs font-bold">Pesan WA</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'request' && (
          <form onSubmit={handleRequestSubmit} className="max-w-xl mx-auto p-8 rounded-3xl border space-y-4">
            <h1 className="text-2xl font-black">Request Barang Jepang via WhatsApp</h1>
            <input type="text" value={reqForm.customerName} onChange={(e) => setReqForm({ ...reqForm, customerName: e.target.value })} placeholder="Nama Kamu" className="w-full px-4 py-3 rounded-xl border text-sm" />
            <input type="text" required value={reqForm.itemName} onChange={(e) => setReqForm({ ...reqForm, itemName: e.target.value })} placeholder="Nama Barang Jepang *" className="w-full px-4 py-3 rounded-xl border text-sm" />
            <input type="url" value={reqForm.productLink} onChange={(e) => setReqForm({ ...reqForm, productLink: e.target.value })} placeholder="Link Produk (Opsional)" className="w-full px-4 py-3 rounded-xl border text-sm" />
            <textarea rows={2} value={reqForm.notes} onChange={(e) => setReqForm({ ...reqForm, notes: e.target.value })} placeholder="Catatan..." className="w-full px-4 py-3 rounded-xl border text-sm" />
            <button type="submit" className="w-full py-3.5 rounded-2xl bg-[#25D366] text-white font-black text-sm">Langsung Kirim Request ke WhatsApp</button>
          </form>
        )}
        {activeTab === 'howto' && <div className="max-w-3xl mx-auto p-8 rounded-3xl border"><h1 className="text-2xl font-black mb-4">Cara Order</h1><p>1. Pilih produk di katalog atau kirim request via WhatsApp. 2. Konfirmasi harga & slot bagasi. 3. Pembayaran DP/Lunas. 4. Handcarry & pengiriman ke Indonesia.</p></div>}
        {activeTab === 'about' && <div className="max-w-3xl mx-auto p-8 rounded-3xl border space-y-4"><HagoJpLogo size="lg" /><h1 className="text-2xl font-black">{settings.brandName}</h1><p>{settings.heroSubtitle}</p></div>}
        {activeTab === 'admin' && (
          !isAdminLoggedIn ? (
            <form onSubmit={(e) => { e.preventDefault(); if (adminUser === 'admin' && adminPass === 'japan2026') setIsAdminLoggedIn(true); }} className="max-w-md mx-auto p-8 rounded-3xl border space-y-4">
              <h2 className="text-xl font-bold">Login Admin</h2>
              <input type="text" value={adminUser} onChange={(e) => setAdminUser(e.target.value)} placeholder="admin" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <input type="password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} placeholder="japan2026" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <button type="submit" className="w-full py-3 rounded-xl bg-[#1E1E1E] text-white font-bold text-sm">Masuk</button>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="flex gap-2">
                <button onClick={() => setAdminSubTab('products')} className="px-4 py-2 rounded-full bg-[#D91A1A] text-white text-sm font-bold">Katalog</button>
                <button onClick={() => setAdminSubTab('settings')} className="px-4 py-2 rounded-full border text-sm font-bold">Pengaturan WA & Tampilan</button>
              </div>
              {adminSubTab === 'products' && (
                <div className="space-y-4">
                  <button onClick={() => { setEditingProduct(null); setProductForm({ name: '', category: 'Skincare', price: 0, status: 'Pre-Order', image: '', description: '', popular: false }); setShowProductForm(true); }} className="px-4 py-2 rounded-xl bg-[#1E1E1E] text-white text-sm font-bold">+ Tambah Produk</button>
                  {showProductForm && (
                    <form onSubmit={handleSaveProduct} className="p-6 rounded-3xl border space-y-3">
                      <input type="text" required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} placeholder="Nama Produk" className="w-full px-3 py-2 rounded-xl border text-sm" />
                      <input type="number" required value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: parseInt(e.target.value) || 0 })} placeholder="Harga Rp" className="w-full px-3 py-2 rounded-xl border text-sm" />
                      <input type="text" value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} placeholder="URL Foto" className="w-full px-3 py-2 rounded-xl border text-sm" />
                      <button type="submit" className="px-5 py-2 rounded-xl bg-[#D91A1A] text-white text-sm font-bold">Simpan</button>
                    </form>
                  )}
                  {products.map((p) => (
                    <div key={p.id} className="flex items-center justify-between p-4 rounded-2xl border">
                      <div><div className="font-bold text-sm">{p.name}</div><div className="text-xs text-[#D91A1A]">{formatRupiah(p.price)}</div></div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingProduct(p); setProductForm(p); setShowProductForm(true); }} className="px-3 py-1 border rounded text-xs">Edit</button>
                        <button onClick={() => { setProducts((prev) => prev.filter((item) => item.id !== p.id)); syncToGoogleSheets({ action: 'deleteProduct', id: p.id }); }} className="px-3 py-1 border rounded text-xs text-red-600">Hapus</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {adminSubTab === 'settings' && (
                <div className="p-6 rounded-3xl border max-w-xl space-y-3">
                  <input type="text" value={settings.whatsappNumber} onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })} placeholder="Nomor WhatsApp" className="w-full px-4 py-2 rounded-xl border text-sm" />
                  <input type="text" value={settings.heroTitle} onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })} placeholder="Judul Hero" className="w-full px-4 py-2 rounded-xl border text-sm" />
                  <input type="text" value={settings.promoBanner} onChange={(e) => setSettings({ ...settings, promoBanner: e.target.value })} placeholder="Banner Promosi" className="w-full px-4 py-2 rounded-xl border text-sm" />
                </div>
              )}
            </div>
          )
        )}
      </main>
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-5 flex flex-col justify-between">
            <div className="flex justify-between items-center border-b pb-3"><h2 className="font-black">Keranjang ({totalCartItems})</h2><button onClick={() => setCartOpen(false)}><X className="w-5 h-5" /></button></div>
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between items-center p-3 rounded-xl border">
                  <div><div className="font-bold text-sm">{product.name}</div><div className="text-xs text-[#D91A1A]">{formatRupiah(product.price * quantity)}</div></div>
                  <div className="flex items-center gap-2"><button onClick={() => updateCartQty(product.id, -1)}>-</button><span>{quantity}</span><button onClick={() => updateCartQty(product.id, 1)}>+</button></div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="border-t pt-3 space-y-2">
                <input type="text" value={checkoutCustomerName} onChange={(e) => setCheckoutCustomerName(e.target.value)} placeholder="Nama Pemesan" className="w-full px-3 py-2 border rounded-xl text-xs" />
                <input type="text" value={checkoutNotes} onChange={(e) => setCheckoutNotes(e.target.value)} placeholder="Catatan..." className="w-full px-3 py-2 border rounded-xl text-xs" />
                <div className="font-black text-right">Total: {formatRupiah(totalCartPrice)}</div>
                <button onClick={handleCheckoutCartWA} className="w-full py-3 rounded-2xl bg-[#25D366] text-white font-black text-sm">Checkout via WhatsApp</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}