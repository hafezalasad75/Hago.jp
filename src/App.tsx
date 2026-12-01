import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, MessageCircle, ChevronRight, Star, ShieldCheck, Plane, Sparkles, Clock, X, Menu } from 'lucide-react';

const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyT12PmJ1ONDDfA8TcfDtEWoPUs6GK1DQMl-7MB9jKYPACnzV5IiEd3hxEVVr2_diuWDg/exec';
const WHATSAPP_NUMBER = '6281234567890';

const PRODUCTS = [
  {
    "id": "PRD-001",
    "name": "Shiseido Fino Premium Touch Hair Mask 230g",
    "category": "Skincare",
    "price": 185000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    "description": "Masker rambut legendaris dari Jepang dengan kandungan royal jelly EX untuk rambut super lembut dan berkilau.",
    "popular": true
  },
  {
    "id": "PRD-002",
    "name": "Tokyo Banana Original Custard (Isi 8)",
    "category": "Snack Jepang",
    "price": 245000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
    "description": "Oleh-oleh wajib dari Tokyo! Bolu lembut berbentuk pisang dengan isian krim custard pisang yang lumer di mulut.",
    "popular": true
  },
  {
    "id": "PRD-003",
    "name": "Canmake Mermaid Skin Gel UV SPF50+ PA++++",
    "category": "Kosmetik",
    "price": 165000,
    "status": "Ready Stock",
    "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    "description": "Sunscreen gel ringan yang berfungsi sekaligus sebagai makeup base, memberikan efek dewy tanpa rasa lengket.",
    "popular": true
  },
  {
    "id": "PRD-004",
    "name": "Bandai Ichiban Kuji Demon Slayer Tanjiro Figure",
    "category": "Figure",
    "price": 680000,
    "status": "Limited",
    "image": "https://images.unsplash.com/photo-1608889476561-6242cfdbf622?auto=format&fit=crop&w=800&q=80",
    "description": "Original Japan release dari Akihabara. Detail tinggi dengan efek Hinokami Kagura transparan.",
    "popular": true
  },
  {
    "id": "PRD-005",
    "name": "Onitsuka Tiger Mexico 66 Birch / Green",
    "category": "Fashion",
    "price": 1950000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    "description": "Sepatu ikonik asli beli langsung di store Omotesando Tokyo. Lengkap dengan box dan paperbag original.",
    "popular": false
  },
  {
    "id": "PRD-006",
    "name": "Sony WH-1000XM5 Wireless Noise Cancelling (Japan Ver.)",
    "category": "Elektronik",
    "price": 4650000,
    "status": "Pre-Order",
    "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
    "description": "Headphone noise cancelling terbaik dari Sony Jepang. Garansi resmi Jepang dan harga jauh lebih hemat.",
    "popular": false
  },
  {
    "id": "PRD-007",
    "name": "Ghibli Studio Totoro Plush Keychain Original",
    "category": "Anime",
    "price": 210000,
    "status": "Ready Stock",
    "image": "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
    "description": "Merchandise resmi Donguri Republic Jepang. Bahan halus premium dengan detail daun di atas kepala.",
    "popular": false
  },
  {
    "id": "PRD-008",
    "name": "Omamori Lucky Charm Kuil Senso-ji Asakusa",
    "category": "Aksesoris",
    "price": 135000,
    "status": "Limited",
    "image": "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80",
    "description": "Jimat keberuntungan, kesehatan, dan kesuksesan asli dari Kuil Senso-ji Asakusa, Tokyo.",
    "popular": false
  }
];

export default function App() {
  const [tab, setTab] = useState<'home' | 'catalog' | 'request'>('home');
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('Semua');
  const [itemName, setItemName] = useState('');
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState('');

  const openWA = (text: string) => {
    const phone = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const filtered = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        (cat === 'Semua' || p.category === cat) &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [cat, search]);

  return (
    <div className="min-h-screen bg-white text-[#1E1E1E] font-sans">
      <div className="bg-[#1E1E1E] text-white text-xs py-2.5 px-4 text-center border-b-2 border-[#D91A1A]">
        🇯🇵 OPEN TRIP TOKYO – OSAKA! Close PO: 12 Des | Estimasi Tiba Indo: 18 Des • Gratis Ongkir Jabodetabek min. Rp 500rb
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => setTab('home')} className="flex items-center gap-3 text-left">
            <span className="font-black text-xl tracking-tight">HAGO <span className="text-[#D91A1A]">JP</span></span>
            <span className="hidden sm:inline text-xs text-stone-500 border-l pl-3">YOUR PERSONAL SHOPPING PARTNER</span>
          </button>
          <nav className="flex items-center gap-2">
            <button onClick={() => setTab('home')} className={`px-3.5 py-2 rounded-full text-sm font-bold ${tab === 'home' ? 'bg-[#1E1E1E] text-white' : 'text-stone-600'}`}>Home</button>
            <button onClick={() => setTab('catalog')} className={`px-3.5 py-2 rounded-full text-sm font-bold ${tab === 'catalog' ? 'bg-[#1E1E1E] text-white' : 'text-stone-600'}`}>Katalog</button>
            <button onClick={() => setTab('request')} className="px-4 py-2 rounded-full bg-[#D91A1A] text-white text-sm font-bold">Request WA</button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-10">
        {tab === 'home' && (
          <div className="space-y-12">
            <section className="rounded-3xl border border-stone-200 p-8 sm:p-12 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-[#1E1E1E] text-white text-xs font-bold">YOUR PERSONAL SHOPPING PARTNER</span>
              <h1 className="text-4xl sm:text-5xl font-black">Titip Belanja Asli <span className="text-[#D91A1A]">Jepang</span> Lebih Cepat & Praktis.</h1>
              <p className="text-stone-600 max-w-2xl">Dibelanjakan langsung dari toko resmi di Tokyo & Osaka dan dikirim aman ke Indonesia.</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setTab('catalog')} className="px-6 py-3 rounded-full bg-[#1E1E1E] text-white font-bold text-sm">Jelajahi Katalog</button>
                <button onClick={() => setTab('request')} className="px-6 py-3 rounded-full bg-[#D91A1A] text-white font-bold text-sm">Request Barang via WA</button>
              </div>
            </section>
          </div>
        )}

        {tab === 'catalog' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <h1 className="text-2xl font-black">Katalog Produk Jastip</h1>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari produk..."
                className="px-4 py-2 rounded-full border border-stone-200 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((p) => (
                <div key={p.id} className="rounded-3xl border border-stone-200 overflow-hidden flex flex-col">
                  <img src={p.image} alt={p.name} className="aspect-square object-cover" />
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-bold text-[#D91A1A]">{p.category}</span>
                      <h3 className="font-bold text-sm mt-1">{p.name}</h3>
                    </div>
                    <div>
                      <div className="font-black text-base mb-2">Rp {p.price.toLocaleString('id-ID')}</div>
                      <button
                        onClick={() => openWA(`Konnichiwa HAGO JP! Saya mau pesan: *${p.name}* (Rp ${p.price.toLocaleString('id-ID')})`)}
                        className="w-full py-2.5 rounded-xl bg-[#1E1E1E] hover:bg-[#D91A1A] text-white text-xs font-bold"
                      >
                        Pesan via WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'request' && (
          <div className="max-w-xl mx-auto rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-4">
            <h1 className="text-2xl font-black">Request Barang Jepang via WhatsApp</h1>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Nama Barang Jepang *"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm"
            />
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value) || 1)}
              placeholder="Jumlah"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm"
            />
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Link / Varian / Catatan tambahan..."
              className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm"
            />
            <button
              onClick={() => {
                if (!itemName.trim()) return;
                fetch(GAS_WEB_APP_URL, {
                  method: 'POST',
                  mode: 'no-cors',
                  body: JSON.stringify({ action: 'addRequest', data: { itemName, quantity: qty, notes } })
                }).catch(() => {});
                openWA(`Konnichiwa HAGO JP! Saya mau request jastip:\n• Barang: *${itemName}*\n• Jumlah: ${qty} pcs\n• Catatan: ${notes || '-'}`);
              }}
              className="w-full py-3.5 rounded-2xl bg-[#25D366] text-white font-black text-sm"
            >
              Langsung Kirim Request ke WhatsApp
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
