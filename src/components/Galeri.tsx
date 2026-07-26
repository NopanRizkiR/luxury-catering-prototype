import { useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/cateringData';
import { Eye, X } from 'lucide-react';

export const Galeri: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = ['Semua', 'Wedding', 'Buffet', 'Chef', 'Kitchen', 'Food', 'Corporate', 'Delivery', 'Event'];

  const filteredItems = activeCategory === 'Semua'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="galeri" className="py-24 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-emerald mb-3 inline-block">Dokumentasi Portofolio Real</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0A2216]">
            Galeri Acara & <br />
            <span className="text-gold-gradient font-serif">Behind The Scene Dapur</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Intip keindahan dekorasi sajian, ketelitian plating master chef, serta kebersihan dapur produksi kami.
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-[#0A2216] text-[#D4AF37] shadow-md border border-[#D4AF37]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* MASONRY GRID */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="break-inside-avoid rounded-2xl overflow-hidden bg-white border border-amber-900/10 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2216]/90 via-[#0A2216]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end text-white">
                <span className="badge-gold text-[10px] w-max mb-1">{item.category}</span>
                <h4 className="font-serif font-bold text-base text-white">{item.title}</h4>
                <span className="text-[11px] text-amber-200/80 flex items-center gap-1 mt-1">
                  <Eye className="w-3.5 h-3.5" /> Klik untuk Zoom Foto High-Res
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-amber-400 p-2 text-sm font-bold flex items-center gap-1"
            >
              <X className="w-6 h-6" /> Tutup
            </button>

            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl border border-amber-500/30 shadow-2xl"
            />

            <div className="mt-4 text-center text-white">
              <span className="badge-gold text-xs mb-1 inline-block">{selectedPhoto.category}</span>
              <h3 className="font-serif font-bold text-xl text-amber-200">{selectedPhoto.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
