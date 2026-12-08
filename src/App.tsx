import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag, Search, Plus, Minus, Trash2, X, CheckCircle2, Sparkles,
  Plane, RefreshCw, ShieldCheck, Send, Lock, LogOut, Edit3, Upload,
  Image as ImageIcon, MessageCircle, Download, Code2, Settings, Package,
  ClipboardList, UserCheck, ArrowRight, ChevronLeft, ChevronRight, Link2
} from 'lucide-react';
import {
  EMBEDDED_GAS_URL,
  EMBEDDED_SETTINGS,
  EMBEDDED_CATEGORIES,
  EMBEDDED_PRODUCTS
} from './hagoEmbeddedConfig';

export interface Product {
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

export interface SiteSettings {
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

const normalizeWa = (raw: string) => {
  const d = String(raw || '').replace(/\D/g, '');
  if (!d) return '6281234567890';
  if (d.startsWith('0')) return '62' + d.slice(1);
  if (d.startsWith('8')) return '62' + d;
  return d;
};

const formatRp = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0);

export function App() {
  const [page, setPage] = useState<'home' | 'katalog' | 'request' | 'cara-order' | 'tentang'>('home');
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const s = localStorage.getItem('hago_jp_products_v3');
      return s ? JSON.parse(s) : (EMBEDDED_PRODUCTS as Product[]);
    } catch { return EMBEDDED_PRODUCTS as Product[]; }
  });
  const [categories, setCategories] = useState<string[]>(() => {
    try {
      const s = localStorage.getItem('hago_jp_categories_v3');
      return s ? JSON.parse(s) : EMBEDDED_CATEGORIES;
    } catch { return EMBEDDED_CATEGORIES; }
  });
  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const s = localStorage.getItem('hago_jp_settings_v3');
      return s ? { ...EMBEDDED_SETTINGS, ...JSON.parse(s) } : (EMBEDDED_SETTINGS as SiteSettings);
    } catch { return EMBEDDED_SETTINGS as SiteSettings; }
  });
  const [gasUrl, setGasUrl] = useState<string>(() => localStorage.getItem('hago_jp_gas_url_v3') || EMBEDDED_GAS_URL || '');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('Semua');
  const [detail, setDetail] = useState<Product | null>(null);
  const [galIdx, setGalIdx] = useState(0);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerAddr, setBuyerAddr] = useState('');
  const [reqName, setReqName] = useState('');
  const [reqWa, setReqWa] = useState('');
  const [reqItem, setReqItem] = useState('');
  const [reqLink, setReqLink] = useState('');
  const [reqNotes, setReqNotes] = useState('');
  const [reqImg, setReqImg] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [uInput, setUInput] = useState('');
  const [pInput, setPInput] = useState('');
  const [adminTab, setAdminTab] = useState<'products' | 'content' | 'gas'>('products');
  const [editId, setEditId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pCat, setPCat] = useState(categories[0] || 'Snack & Matcha');
  const [pPrice, setPPrice] = useState('');
  const [pStatus, setPStatus] = useState<'Ready Stock' | 'Pre-Order' | 'Limited'>('Pre-Order');
  const [pImgs, setPImgs] = useState<string[]>([]);
  const [pDesc, setPDesc] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(null), 3200); };

  const postGas = async (payload: Record<string, any>, url = gasUrl) => {
    if (!url.trim().startsWith('https://script.google.com/macros/s/')) return null;
    try {
      const body = new URLSearchParams();
      body.append('payload', JSON.stringify(payload));
      const r = await fetch(url.trim(), {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString()
      });
      return await r.json();
    } catch { return null; }
  };

  const syncFromGas = async (url = gasUrl) => {
    if (!url.trim().startsWith('https://script.google.com/macros/s/')) return;
    try {
      const sep = url.includes('?') ? '&' : '?';
      const r = await fetch(`${url.trim()}${sep}action=getAll&t=${Date.now()}`);
      const d = await r.json();
      if (d?.success) {
        if (Array.isArray(d.products) && d.products.length) setProducts(d.products);
        if (Array.isArray(d.categories) && d.categories.length) setCategories(d.categories);
        if (d.settings) setSettings((prev) => ({ ...prev, ...d.settings }));
      }
    } catch {}
  };

  useEffect(() => { syncFromGas(); }, []);
  useEffect(() => { try { localStorage.setItem('hago_jp_products_v3', JSON.stringify(products)); } catch {} }, [products]);
  useEffect(() => { try { localStorage.setItem('hago_jp_settings_v3', JSON.stringify(settings)); } catch {} }, [settings]);
  useEffect(() => { try { localStorage.setItem('hago_jp_gas_url_v3', gasUrl); } catch {} }, [gasUrl]);

  const filtered = useMemo(() => products.filter((p) => {
    const okCat = catFilter === 'Semua' || p.category === catFilter;
    const q = search.toLowerCase();
    return okCat && (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }), [products, catFilter, search]);

  const addCart = (product: Product) => {
    setCart((prev) => {
      const f = prev.find((i) => i.product.id === product.id);
      return f ? prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) : [...prev, { product, quantity: 1 }];
    });
    notify(`${product.name} masuk keranjang!`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-zinc-900">
      {toast && <div className="fixed top-5 right-5 z-50 bg-zinc-900 text-white px-4 py-3 rounded-xl text-sm font-medium shadow-lg">{toast}</div>}
      <div className="bg-red-600 text-white text-xs sm:text-sm font-semibold py-2 px-4 text-center">{settings.topBanner}</div>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <button onClick={() => setPage('home')} className="flex items-center gap-3 text-left">
            <div className="flex items-center gap-1.5">
              <div className="leading-none font-black text-lg"><div>HA</div><div>GO</div></div>
              <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center">
                <svg viewBox="0 0 64 64" className="w-6 h-6 fill-white"><path d="M14 22h36l-4 5H18l-4-5zm4 9h28l-3 4H21l-3-4zm5 8h18v13H23V39z" /></svg>
              </div>
              <span className="text-[10px] font-bold text-zinc-500 self-end">JP</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-extrabold text-sm">HAGO JP</div>
              <div className="text-[10px] tracking-widest uppercase text-zinc-500 font-semibold">YOUR PERSONAL SHOPPING PARTNER</div>
            </div>
          </button>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {([['home', 'Home'], ['katalog', 'Katalog'], ['request', 'Request Barang'], ['cara-order', 'Cara Order'], ['tentang', 'Tentang Kami']] as const).map(([k, l]) => (
              <button key={k} onClick={() => setPage(k)} className={page === k ? 'text-red-600 font-bold' : 'text-zinc-700 hover:text-red-600'}>{l}</button>
            ))}
          </nav>
          <button onClick={() => setCartOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-sm font-semibold">
            <ShoppingBag className="w-4 h-4" />
            <span>Keranjang</span>
            <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold">{cart.reduce((a, b) => a + b.quantity, 0)}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10">
        {page === 'home' && (
          <div className="space-y-14">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-xs font-bold uppercase"><Sparkles className="w-3.5 h-3.5 text-red-600" /> HAGO JP • YOUR PERSONAL SHOPPING PARTNER</div>
                <h1 className="text-4xl sm:text-5xl font-black leading-tight">{settings.heroTitle}</h1>
                <p className="text-base sm:text-lg text-zinc-600">{settings.heroSubtitle}</p>
                <div className="grid sm:grid-cols-3 gap-3.5">
                  <div className="p-4 rounded-2xl bg-white border border-zinc-200"><div className="text-xs text-zinc-500 font-semibold flex items-center gap-1"><Plane className="w-3.5 h-3.5 text-red-600" /> Jadwal Terbang</div><div className="text-sm font-bold mt-1">{settings.flightSchedule}</div></div>
                  <div className="p-4 rounded-2xl bg-white border border-zinc-200"><div className="text-xs text-zinc-500 font-semibold flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5 text-red-600" /> Kurs Jastip</div><div className="text-sm font-bold mt-1">{settings.exchangeRate}</div></div>
                  <div className="p-4 rounded-2xl bg-white border border-zinc-200"><div className="text-xs text-zinc-500 font-semibold flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-red-600" /> Jaminan Produk</div><div className="text-sm font-bold mt-1">{settings.productGuarantee}</div></div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => setPage('katalog')} className="px-6 py-3.5 rounded-xl bg-red-600 text-white font-bold text-sm">Jelajahi Katalog</button>
                  <button onClick={() => setPage('request')} className="px-6 py-3.5 rounded-xl bg-white border border-zinc-200 font-bold text-sm">Request Barang Custom</button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="p-4 rounded-3xl bg-white border border-zinc-200 shadow-lg">
                  <div className="rounded-2xl overflow-hidden bg-rose-50 aspect-[4/3]">
                    {settings.heroImage ? <img src={settings.heroImage} alt="Hero" className="w-full h-full object-cover" /> : (
                      <svg viewBox="0 0 400 280" className="w-full h-full">
                        <rect width="400" height="280" fill="#FDF2F4" />
                        <circle cx="305" cy="82" r="36" fill="#DC2626" />
                        <polygon points="65,235 195,95 325,235" fill="#18181B" />
                        <polygon points="195,95 162,131 198,127 227,130" fill="#FFFFFF" />
                        <rect x="268" y="166" width="74" height="6" fill="#DC2626" />
                        <rect x="278" y="154" width="8" height="81" fill="#DC2626" />
                        <rect x="324" y="154" width="8" height="81" fill="#DC2626" />
                        <rect x="0" y="235" width="400" height="45" fill="#F3F1ED" />
                      </svg>
                    )}
                  </div>
                  <div className="pt-3 flex justify-between text-xs font-semibold"><span>{settings.heroCaptionLeft}</span><span className="text-red-600">{settings.heroCaptionRight}</span></div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-black mb-6">Produk Populer dari Jepang</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(0, 8).map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col">
                    <img src={p.image} alt={p.name} onClick={() => { setDetail(p); setGalIdx(0); }} className="aspect-[4/3] w-full object-cover cursor-pointer" />
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-bold text-red-600 uppercase">{p.category}</div>
                        <div className="font-bold text-sm mt-1">{p.name}</div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
                        <span className="font-black text-sm">{formatRp(p.price)}</span>
                        <button onClick={() => addCart(p)} className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold">+ Keranjang</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {page === 'katalog' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between gap-4">
              <h1 className="text-3xl font-black">Katalog Jastip Jepang</h1>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari produk..." className="px-4 py-2 rounded-xl border border-zinc-200 text-sm" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['Semua', ...categories].map((c) => (
                <button key={c} onClick={() => setCatFilter(c)} className={`px-4 py-2 rounded-xl text-xs font-bold ${catFilter === c ? 'bg-red-600 text-white' : 'bg-white border border-zinc-200'}`}>{c}</button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col">
                  <img src={p.image} alt={p.name} onClick={() => { setDetail(p); setGalIdx(0); }} className="aspect-[4/3] w-full object-cover cursor-pointer" />
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold text-red-600 uppercase">{p.category}</div>
                      <div className="font-bold text-sm mt-1">{p.name}</div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
                      <span className="font-black text-sm">{formatRp(p.price)}</span>
                      <button onClick={() => addCart(p)} className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold">+ Keranjang</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page === 'request' && (
          <form onSubmit={async (e) => {
            e.preventDefault();
            const wa = normalizeWa(settings.adminWhatsapp);
            const msg = `Halo Admin HAGO JP, Request Custom:\nNama: ${reqName}\nBarang: ${reqItem}\nLink: ${reqLink}\nCatatan: ${reqNotes}`;
            window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, '_blank');
          }} className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-zinc-200 space-y-4">
            <h1 className="text-2xl font-black">Request Barang Custom Jepang</h1>
            <input required value={reqName} onChange={(e) => setReqName(e.target.value)} placeholder="Nama Anda" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm" />
            <input required value={reqItem} onChange={(e) => setReqItem(e.target.value)} placeholder="Nama Barang yang Dicari" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm" />
            <input value={reqLink} onChange={(e) => setReqLink(e.target.value)} placeholder="Link Referensi (Opsional)" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm" />
            <textarea value={reqNotes} onChange={(e) => setReqNotes(e.target.value)} placeholder="Catatan ukuran/warna..." className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm" />
            <button type="submit" className="w-full py-3.5 rounded-xl bg-red-600 text-white font-bold text-sm">Kirim ke WhatsApp Admin</button>
          </form>
        )}

        {page === 'cara-order' && (
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl border border-zinc-200 space-y-4">
            <h1 className="text-2xl font-black">Cara Order</h1>
            <p className="text-sm text-zinc-600">{settings.howToOrderIntro}</p>
            {(settings.howToOrderSteps || []).map((s, i) => (
              <div key={i} className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm font-medium">{i + 1}. {s}</div>
            ))}
          </div>
        )}

        {page === 'tentang' && (
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl border border-zinc-200 space-y-4">
            <h1 className="text-2xl font-black">{settings.aboutTitle}</h1>
            <p className="text-sm text-zinc-600 leading-relaxed">{settings.aboutBody}</p>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-zinc-200 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} HAGO JP — Personal Shopping Partner</span>
          <button onClick={() => isAdmin ? setAdminOpen(true) : setAdminOpen(true)} className="p-2 text-zinc-400 hover:text-red-600"><Lock className="w-4 h-4" /></button>
        </div>
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex justify-between items-center font-black text-lg"><span>Keranjang</span><button onClick={() => setCartOpen(false)}><X className="w-5 h-5" /></button></div>
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between items-center p-3 border rounded-xl text-sm">
                  <div><div className="font-bold">{product.name}</div><div className="text-xs text-red-600">{formatRp(product.price)} x {quantity}</div></div>
                  <button onClick={() => setCart((p) => p.filter((x) => x.product.id !== product.id))}><Trash2 className="w-4 h-4 text-red-600" /></button>
                </div>
              ))}
              <input value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder="Nama Pemesan" className="w-full px-3 py-2 border rounded-xl text-sm" />
              <textarea value={buyerAddr} onChange={(e) => setBuyerAddr(e.target.value)} placeholder="Alamat Pengiriman" className="w-full px-3 py-2 border rounded-xl text-sm" />
            </div>
            <button onClick={() => {
              const wa = normalizeWa(settings.adminWhatsapp);
              const list = cart.map((c, i) => `${i + 1}. ${c.product.name} (${c.quantity}x)`).join('\n');
              window.open(`https://wa.me/${wa}?text=${encodeURIComponent(`Halo Admin HAGO JP, Order:\n${list}\nNama: ${buyerName}\nAlamat: ${buyerAddr}`)}`, '_blank');
            }} className="w-full py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm">Checkout WhatsApp</button>
          </div>
        </div>
      )}

      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 overflow-y-auto p-4">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 space-y-6">
            <div className="flex justify-between items-center"><h2 className="font-black text-xl">Admin HAGO JP</h2><button onClick={() => setAdminOpen(false)}><X className="w-5 h-5" /></button></div>
            {!isAdmin ? (
              <form onSubmit={(e) => { e.preventDefault(); if (uInput === 'admin' && pInput === 'japan2026') setIsAdmin(true); else notify('Login salah'); }} className="space-y-3 max-w-sm">
                <input value={uInput} onChange={(e) => setUInput(e.target.value)} placeholder="Username" className="w-full px-3 py-2 border rounded-xl text-sm" />
                <input type="password" value={pInput} onChange={(e) => setPInput(e.target.value)} placeholder="Password" className="w-full px-3 py-2 border rounded-xl text-sm" />
                <button type="submit" className="w-full py-2.5 bg-red-600 text-white rounded-xl font-bold text-sm">Masuk</button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <button onClick={() => setAdminTab('products')} className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-bold">Produk</button>
                  <button onClick={() => setAdminTab('content')} className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-bold">Banner & Konten</button>
                  <button onClick={() => setAdminTab('gas')} className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-bold">Google Sheets</button>
                </div>
                {adminTab === 'products' && (
                  <div className="space-y-4">
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      const obj: Product = { id: editId || `jp-${Date.now()}`, name: pName, category: pCat, price: Number(pPrice) || 0, status: pStatus, image: pImgs[0] || 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=80', images: pImgs.length ? pImgs : ['https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=80'], description: pDesc, featured: true };
                      setProducts((prev) => editId ? prev.map((x) => x.id === editId ? obj : x) : [obj, ...prev]);
                      setEditId(null); setPName(''); setPPrice(''); setPImgs([]); setPDesc('');
                      await postGas({ action: editId ? 'updateProduct' : 'addProduct', data: obj });
                      notify('Produk disimpan & disinkronkan!');
                    }} className="grid sm:grid-cols-2 gap-3 bg-zinc-50 p-4 rounded-2xl">
                      <input required value={pName} onChange={(e) => setPName(e.target.value)} placeholder="Nama Produk" className="px-3 py-2 border rounded-xl text-sm" />
                      <input required type="number" value={pPrice} onChange={(e) => setPPrice(e.target.value)} placeholder="Harga IDR" className="px-3 py-2 border rounded-xl text-sm" />
                      <input value={pImgs[0] || ''} onChange={(e) => setPImgs([e.target.value])} placeholder="URL Gambar Produk" className="px-3 py-2 border rounded-xl text-sm" />
                      <input value={pDesc} onChange={(e) => setPDesc(e.target.value)} placeholder="Deskripsi" className="px-3 py-2 border rounded-xl text-sm" />
                      <button type="submit" className="sm:col-span-2 py-2.5 bg-red-600 text-white rounded-xl font-bold text-sm">Simpan Produk</button>
                    </form>
                    {products.map((p) => (
                      <div key={p.id} className="flex justify-between items-center p-3 border rounded-xl text-sm">
                        <span>{p.name} — {formatRp(p.price)}</span>
                        <div className="flex gap-2">
                          <button onClick={() => { setEditId(p.id); setPName(p.name); setPPrice(String(p.price)); setPImgs(p.images); setPDesc(p.description); }} className="px-2.5 py-1 bg-zinc-100 rounded-lg text-xs font-bold">Edit</button>
                          <button onClick={async () => { setProducts((x) => x.filter((i) => i.id !== p.id)); await postGas({ action: 'deleteProduct', id: p.id }); }} className="px-2.5 py-1 bg-red-50 text-red-600 rounded-lg text-xs font-bold">Hapus</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {adminTab === 'content' && (
                  <div className="space-y-3">
                    <input value={settings.topBanner} onChange={(e) => setSettings({ ...settings, topBanner: e.target.value })} placeholder="Banner Atas" className="w-full px-3 py-2 border rounded-xl text-sm" />
                    <input value={settings.heroTitle} onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })} placeholder="Judul Hero" className="w-full px-3 py-2 border rounded-xl text-sm" />
                    <textarea value={settings.heroSubtitle} onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })} placeholder="Subjudul Hero" className="w-full px-3 py-2 border rounded-xl text-sm" />
                    <input value={settings.heroImage} onChange={(e) => setSettings({ ...settings, heroImage: e.target.value })} placeholder="URL Gambar Hero Kanan" className="w-full px-3 py-2 border rounded-xl text-sm" />
                    <input value={settings.adminWhatsapp} onChange={(e) => setSettings({ ...settings, adminWhatsapp: e.target.value })} placeholder="No WA Admin" className="w-full px-3 py-2 border rounded-xl text-sm" />
                    <button onClick={async () => { await postGas({ action: 'saveSettings', settings, categories, products }); notify('Pengaturan disimpan!'); }} className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-bold text-sm">Simpan ke Google Sheets</button>
                  </div>
                )}
                {adminTab === 'gas' && (
                  <div className="space-y-3">
                    <input value={gasUrl} onChange={(e) => setGasUrl(e.target.value)} placeholder="URL Web App /exec" className="w-full px-3 py-2 border rounded-xl text-sm font-mono" />
                    <button onClick={async () => { await syncFromGas(gasUrl); notify('Sinkronisasi selesai!'); }} className="px-5 py-2.5 bg-zinc-900 text-white rounded-xl font-bold text-sm">Tes & Sinkronkan</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export default App;