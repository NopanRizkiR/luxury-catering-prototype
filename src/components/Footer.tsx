import { ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05130C] text-white border-t border-amber-500/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* COL 1: BRAND INFO */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#hero" className="flex items-center gap-3 text-white text-decoration-none">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B89228] flex items-center justify-center font-bold text-emerald-950 font-serif text-xl">
                S
              </div>
              <span className="font-serif text-2xl font-bold tracking-wide text-white">
                SAVORIA <span className="text-[#D4AF37] text-xs font-sans uppercase tracking-widest block font-normal">Catering</span>
              </span>
            </a>

            <p className="text-xs text-amber-100/70 leading-relaxed max-w-sm">
              Layanan catering mewah premium terdepan di Indonesia. Menyajikan masakan rasa bintang 5 berstandar higienis tinggi ISO 22000 & tersertifikasi 100% Halal MUI.
            </p>

            <div className="flex items-center gap-3 text-xs text-amber-300 font-semibold pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Halal MUI ID31210004928170823</span>
            </div>
          </div>

          {/* COL 2: QUICK LINKS */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#D4AF37] mb-4">Navigasi Utama</h4>
            <ul className="space-y-2 text-xs text-amber-100/80">
              <li><a href="#hero" className="hover:text-amber-300 transition-colors text-decoration-none">Home</a></li>
              <li><a href="#tentang" className="hover:text-amber-300 transition-colors text-decoration-none">Tentang Perusahaan</a></li>
              <li><a href="#menu" className="hover:text-amber-300 transition-colors text-decoration-none">Katalog Menu Favorit</a></li>
              <li><a href="#paket" className="hover:text-amber-300 transition-colors text-decoration-none">Paket Catering & Price</a></li>
              <li><a href="#sertifikasi" className="hover:text-amber-300 transition-colors text-decoration-none">Sertifikasi & Legalitas</a></li>
              <li><a href="#galeri" className="hover:text-amber-300 transition-colors text-decoration-none">Galeri Event Real</a></li>
              <li><a href="#testimoni" className="hover:text-amber-300 transition-colors text-decoration-none">Testimoni Pelanggan</a></li>
              <li><a href="#faq" className="hover:text-amber-300 transition-colors text-decoration-none">FAQ Accordion</a></li>
              <li><a href="#kontak" className="hover:text-amber-300 transition-colors text-decoration-none">Kontak & Penawaran</a></li>
            </ul>
          </div>

          {/* COL 3: SERVICES */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#D4AF37] mb-4">Layanan Spesialis</h4>
            <ul className="space-y-2 text-xs text-amber-100/80">
              <li>Catering Nasi Box Premium</li>
              <li>Prasmanan / Buffet Event</li>
              <li>Coffee Break Executive</li>
              <li>Snack Box Gourmet</li>
              <li>Royal Wedding Banquet</li>
              <li>Syukuran Aqiqah Syari</li>
              <li>Healthy & Diet Meal Subscription</li>
              <li>Corporate Lunch Langganan</li>
            </ul>
          </div>

          {/* COL 4: LEGAL & BADGES */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#D4AF37] mb-4">Badan Hukum</h4>
            <div className="space-y-2 text-xs text-amber-100/70">
              <p className="font-bold text-white">PT Savoria Kuliner Nusantara</p>
              <p>NIB: 91201099201928</p>
              <p>ISO 22000:2018 Certified</p>
              <p>BPOM Registered</p>
              <div className="pt-2">
                <span className="badge-gold text-[10px]">Verified Corporate Vendor</span>
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-100/60">
          <p>© 2026 Savoria Catering. Hak Cipta Dilindungi Undang-Undang.</p>
          <p className="flex items-center gap-1 font-medium text-amber-200">
            Made with <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500 inline" /> by <strong className="text-[#D4AF37]">NaikDigital</strong>
          </p>
        </div>

      </div>
    </footer>
  );
};
