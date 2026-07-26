import React from 'react';

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  return (
    <section id="hero" className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 min-h-[90vh] flex flex-col justify-center overflow-hidden bg-[#FAF7F2]">
      {/* BACKGROUND IMAGE SHOWCASE */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-25 scale-105 filter blur-[2px]"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuByiiqDzwpvAgr1xVpm_K6Ul81zh9xyh4Z1bCAOawxqZh6_v01K6Bh9h6kf326rArR8xUWAk7OXypWkHxlHHiOPMIpYfrpQdlTNyMCwD-GJzdiNQoxf8JB67eatq1gLl7QIEA1vJdXpmIzCSqkVs0eOQGfG2lD0bt6fTMbQL0NItapOT6LoiKEU0yRQcsKszXNNsU__S-VVO4eoByJFuLZkutnMM1TS_9DE7rgL4KHrpnMeaQRvkcFsQBTgcnv5HpEsOnvfGjmkZt9e')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-transparent" />
      </div>

      {/* FLOATING DECORATION BLUR */}
      <div className="absolute -right-20 top-1/4 w-72 h-72 bg-[#fed488]/30 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 items-center">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* RATING BADGE */}
          <div className="inline-flex items-center gap-2 bg-[#fed488]/40 px-3.5 py-1.5 rounded-full text-[#785a1a] font-bold text-xs shadow-sm border border-amber-300">
            <span className="material-symbols-outlined text-base text-amber-600" style={{ fontVariationSettings: "'FILL' 1" }}>
              stars
            </span>
            <span>RATING TERBAIK DI JAKARTA</span>
          </div>

          {/* MAIN HEADLINE */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#182315] leading-tight tracking-tight font-serif">
            Catering Premium dengan Cita Rasa Terbaik untuk <span className="text-[#775a19] italic font-serif">Setiap Momen</span>
          </h1>

          {/* SUBHEADLINE */}
          <p className="text-base sm:text-lg text-[#444841] font-normal leading-relaxed max-w-2xl">
            Melayani catering harian, kantor, wedding, aqiqah, prasmanan, nasi box, coffee break, hingga event besar dengan kualitas premium dan standar kebersihan terbaik.
          </p>

          {/* ACTION BUTTONS & AVATARS */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <a
              href="#menu"
              className="btn-gold text-base py-4 px-8 font-extrabold flex items-center justify-center gap-2 shadow-xl"
            >
              <span>Jelajahi Menu</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </a>

            <button
              onClick={onOpenConsultation}
              className="btn-emerald text-base py-3.5 px-7 font-bold flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">calendar_today</span>
              <span>Pesan Sekarang</span>
            </button>
          </div>

          {/* CLIENT SATISFACTION AVATARS & STATS */}
          <div className="pt-6 border-t border-slate-300/60 flex items-center justify-between max-w-md">
            <div className="flex -space-x-3">
              <div className="w-11 h-11 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAU0OQjHaKra4t4RKU7d38PK3JTd01Rg8mYr7KBLQt6YdV96B5GZSelj7JMnz7iPO09Tee9zMfZ0Ypbhd69Xaqj9sB6KxWrG4hi-nnmz_XIKdpynmcx70BSqKWm5ARlicgWnmlGamwFaBVmjGa7eCGJhhItatzLAx1IYKB1H-BLdak-X8DlotqBvpEgh3HaKY4UTPs0aF_bnwpNtlX1ORGKdUdkF9AopYZlNh_SPQwlCOsIvRjS-pKji-8-zW1DaokjDCL-7Ii2Sn_o"
                  alt="Customer Review 1"
                />
              </div>
              <div className="w-11 h-11 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4CsUuyHfUwBezwLG3wPjomRRRk78YOg8jfH4NRf14uryUs3zuw-j_sPKkxWF4FVAETwP0jurvgPL0Fi1gd96ooYNedkZirEj1qi8DzZCptpIzsdEBeo_c6K8Na0-zo4kUGiWixj8do75r9jTBnsoY5wYdHGwN6aCebcsrkGDKlSjdgSD7q_tQCOyNsAyn5i7I1mdRJo-W2hW3fT3bRSRw4t9a4rtbA1ATaVchbfBDD_mqFyOZ7oQzYyyj2B8u6q5z9eVSrXvtNtHQ"
                  alt="Customer Review 2"
                />
              </div>
              <div className="w-11 h-11 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlM10GqqYVvrcmiPoDpo_g758X6IE7ympD8bDPkumAbnaTmBdzHh3POm3Z8jx6s_1TdR2SZ_GACVxTkjqSqE7mp_4nL2K4teNduHnPuxonV7aCyj1DOHr_vM_-_NYqN-Olek0_0edB_Ey5yg7suTGXDaPssMqvAkKEDMp0vcfJtOOLl_rPeVtCc9jm4fpMY_6uc58l9E-YtIhOxhJbnMFONU-COV6yFq-JYrfZ_CxlKx45MMvWCoypt3R76Y8ofc9nD7raO47xuEHJ"
                  alt="Customer Review 3"
                />
              </div>
            </div>

            <div className="text-right">
              <p className="font-extrabold text-base text-[#182315] flex items-center justify-end gap-1">
                <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                4.9/5 Stars
              </p>
              <p className="text-xs text-slate-600 uppercase tracking-widest font-semibold">
                5000+ Pesanan Berhasil
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DISH CARD HIGHLIGHT */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-full max-w-md bg-[#182315] p-4 rounded-3xl border-2 border-[#D4AF37]/50 shadow-2xl text-white">
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-4">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                alt="Signature Dish Rendang Wagyu"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#D4AF37] text-emerald-950 font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                ★ Best Seller
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif font-bold text-xl text-white">
                Rendang Wagyu Royal Signature
              </h3>
              <p className="text-xs text-amber-100/80 leading-relaxed">
                Daging Wagyu Marbling 5 dimasak 12 jam dengan rempah Nusantara otentik khas Savoria.
              </p>
              <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs">
                <span className="font-mono text-amber-300 font-bold text-sm">Mulai Rp 52.000 / pax</span>
                <span className="text-emerald-400 font-semibold">100% Halal MUI</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
