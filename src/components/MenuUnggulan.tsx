import { useState } from 'react';
import { MENU_ITEMS, type MenuItem } from '../data/cateringData';

interface MenuUnggulanProps {
  onSelectMenuForOrder: (menuName: string) => void;
}

export const MenuUnggulan: React.FC<MenuUnggulanProps> = ({ onSelectMenuForOrder }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  const categories = [
    'Semua',
    'Nasi Box',
    'Prasmanan',
    'Coffee Break',
    'Snack Box',
    'Healthy Meal',
    'Diet Catering',
    'Wedding',
    'Aqiqah',
    'Corporate Lunch'
  ];

  const filteredItems = activeCategory === 'Semua'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#182315] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div className="space-y-2">
            <span className="badge-gold text-xs">Sajian Signature Khas Savoria</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white">
              Menu Favorit & <br />
              <span className="text-gold-gradient font-serif">Katalog Hidangan Master Chef</span>
            </h2>
          </div>
          <p className="text-amber-100/70 text-sm max-w-md">
            Dibuat dari bahan segar berkualitas tinggi setiap pagi oleh tim Executive Chef tersertifikasi.
          </p>
        </div>

        {/* CATEGORY TABS SCROLLABLE */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#B89228] text-[#182315] shadow-lg'
                  : 'bg-white/5 border border-white/10 text-amber-100/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* MENU GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl overflow-hidden bg-[#123424] border border-amber-500/20 shadow-xl hover:border-amber-400 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* IMAGE SHOWCASE */}
              <div className="relative h-60 overflow-hidden bg-slate-800">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Badges Overlay */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {item.badge && (
                    <span className="bg-[#D4AF37] text-emerald-950 font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow">
                      ★ {item.badge}
                    </span>
                  )}
                </div>

                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-amber-300 font-bold text-xs border border-amber-400/30 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span>{item.rating}</span>
                </div>
              </div>

              {/* DETAILS */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-amber-300 font-mono uppercase font-semibold block mb-1">
                    {item.category}
                  </span>

                  <h3 className="font-serif font-bold text-xl text-white group-hover:text-amber-300 transition-colors mb-2 line-clamp-1">
                    {item.name}
                  </h3>

                  <p className="text-xs text-amber-100/70 leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* PRICE & BUTTON */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-amber-200/50 block">Mulai dari</span>
                    <span className="text-lg font-bold font-mono text-amber-300">
                      Rp {item.price.toLocaleString('id-ID')}
                      <span className="text-xs font-sans text-amber-200/60 font-normal"> / pax</span>
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedMenuItem(item)}
                    className="btn-gold text-xs py-2 px-4 font-bold flex items-center gap-1"
                  >
                    <span>Detail</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* DETAIL MENU MODAL */}
      {selectedMenuItem && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn text-slate-800">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-amber-400/40">
            <button
              onClick={() => setSelectedMenuItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
              <img
                src={selectedMenuItem.image}
                alt={selectedMenuItem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-emerald-900 text-amber-300 font-bold px-3 py-1 rounded-full text-xs">
                {selectedMenuItem.category}
              </div>
            </div>

            <h3 className="font-serif font-bold text-2xl text-[#182315] mb-2">
              {selectedMenuItem.name}
            </h3>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <span className="material-symbols-outlined text-base text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                {selectedMenuItem.rating} ({selectedMenuItem.reviewsCount} ulasan)
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                100% Fresh Cooked Every Morning
              </span>
            </div>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {selectedMenuItem.description}
            </p>

            <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 mb-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-800 block font-medium">Harga Penawaran Standar</span>
                <span className="text-2xl font-bold font-mono text-[#182315]">
                  Rp {selectedMenuItem.price.toLocaleString('id-ID')} <span className="text-xs font-sans text-slate-500">/ porsi</span>
                </span>
              </div>
              <div className="text-right text-xs text-slate-500">
                <span>Minimal pesan: 20 porsi</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  const name = selectedMenuItem.name;
                  setSelectedMenuItem(null);
                  onSelectMenuForOrder(name);
                }}
                className="btn-gold flex-1 justify-center py-3.5 text-sm font-bold"
              >
                Pesan Menu Ini Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
