import { useState } from 'react';
import { Target, Compass } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'story' | 'vision' | 'timeline'>('story');

  return (
    <section id="tentang" className="py-24 bg-[#0A2216] text-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: IMAGE KITCHEN SHOWCASE */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
                alt="Dapur Steril & Profesional Savoria Catering"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2216] via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0A2216]/90 backdrop-blur-md border border-amber-500/30 flex items-center justify-between">
                <div>
                  <span className="text-xs text-amber-300 font-mono block">Central Kitchen Standard</span>
                  <span className="font-serif font-bold text-white text-base">Steril, Cleanroom & Full APD</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
                  ISO 22000 Ready
                </div>
              </div>
            </div>

            {/* FLOATING EXPERT CHEF BADGE */}
            <div className="absolute -top-6 -right-6 hidden sm:flex bg-gradient-to-br from-[#D4AF37] to-[#B89228] text-emerald-950 p-4 rounded-2xl shadow-xl flex-col items-center justify-center font-bold text-center">
              <span className="text-2xl font-serif font-black">15+</span>
              <span className="text-[11px] uppercase tracking-wider">Executive Chefs</span>
            </div>
          </div>

          {/* RIGHT: CONTENT & TABS */}
          <div className="lg:col-span-6 space-y-6">
            
            <span className="badge-gold">Tentang Perusahaan</span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif leading-tight">
              Dedikasi Kuliner Mewah <br />
              <span className="text-gold-gradient">Berstandar Internasional</span>
            </h2>

            {/* TAB SELECTOR */}
            <div className="flex border-b border-white/15 gap-4">
              <button
                onClick={() => setActiveTab('story')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  activeTab === 'story'
                    ? 'border-[#D4AF37] text-[#D4AF37]'
                    : 'border-transparent text-amber-100/60 hover:text-white'
                }`}
              >
                Kisah Kami
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  activeTab === 'vision'
                    ? 'border-[#D4AF37] text-[#D4AF37]'
                    : 'border-transparent text-amber-100/60 hover:text-white'
                }`}
              >
                Visi & Misi
              </button>
              <button
                onClick={() => setActiveTab('timeline')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  activeTab === 'timeline'
                    ? 'border-[#D4AF37] text-[#D4AF37]'
                    : 'border-transparent text-amber-100/60 hover:text-white'
                }`}
              >
                Rekam Jejak
              </button>
            </div>

            {/* TAB CONTENT */}
            {activeTab === 'story' && (
              <div className="space-y-4 text-amber-100/80 text-sm sm:text-base leading-relaxed animate-fadeIn">
                <p>
                  Berdiri sejak lebih dari satu dekade lalu, <strong className="text-amber-300">Savoria Catering</strong> lahir dari komitmen menghadirkan seni tata boga rasa bintang 5 yang terjangkau dan dapat dinikmati dalam berbagai momen berharga.
                </p>
                <p>
                  Dikelola oleh pakar gizi, master chef berpengalaman internasional, serta manajer logistik handal, kami memastikan setiap hidangan tidak hanya memanjakan lidah, namun juga diolah dalam dapur steril berstandar kebersihan tinggi.
                </p>
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="space-y-4 text-amber-100/80 text-sm sm:text-base leading-relaxed animate-fadeIn">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="font-serif font-bold text-amber-300 flex items-center gap-2 mb-1">
                    <Target className="w-4 h-4 text-[#D4AF37]" /> Visi Perusahaan
                  </h4>
                  <p className="text-xs sm:text-sm">
                    Menjadi perusahaan catering premium pilihan utama nomor 1 di Indonesia yang dikenal atas cita rasa autentik, kebersihan steril, dan integritas pelayanan tanpa kompromi.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="font-serif font-bold text-amber-300 flex items-center gap-2 mb-1">
                    <Compass className="w-4 h-4 text-[#D4AF37]" /> Misi Perusahaan
                  </h4>
                  <ul className="text-xs sm:text-sm space-y-1 list-disc list-inside">
                    <li>Menggunakan 100% bahan segar lokal & impor tersertifikasi Halal.</li>
                    <li>Menerapkan kebersihan bersertifikat ISO 22000 & HACCP.</li>
                    <li>Memberikan garansi pengiriman tepat waktu untuk seluruh klien.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="space-y-3 text-xs sm:text-sm animate-fadeIn">
                <div className="flex gap-3 items-start">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37] text-emerald-950 font-bold text-xs">2016</span>
                  <p className="text-amber-100/90"><strong className="text-white">Awal Berdiri:</strong> Memulai layanan dapur nasi box harian khusus kantor Jakarta Pusat.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37] text-emerald-950 font-bold text-xs">2019</span>
                  <p className="text-amber-100/90"><strong className="text-white">Ekspansi Central Kitchen:</strong> Meraih Sertifikat Halal MUI & Sertifikasi BPOM resmi.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37] text-emerald-950 font-bold text-xs">2023</span>
                  <p className="text-amber-100/90"><strong className="text-white">Lisensi ISO 22000:</strong> Resmi menjadi penyedia catering utama untuk 50+ BUMN & Enterprise.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37] text-emerald-950 font-bold text-xs">2026</span>
                  <p className="text-amber-100/90"><strong className="text-white">Catering Enterprise:</strong> Melayani lebih dari 5.000+ acara dengan angka kepuasan 98%.</p>
                </div>
              </div>
            )}

            {/* 4 STATS HIGHLIGHT GRID */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10">
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold font-serif text-[#D4AF37]">10+</span>
                <span className="text-[11px] text-amber-100/70 block mt-0.5">Tahun Pengalaman</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold font-serif text-[#D4AF37]">5.000+</span>
                <span className="text-[11px] text-amber-100/70 block mt-0.5">Pelanggan Puas</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold font-serif text-[#D4AF37]">100+</span>
                <span className="text-[11px] text-amber-100/70 block mt-0.5">Corporate Client</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold font-serif text-[#D4AF37]">98%</span>
                <span className="text-[11px] text-amber-100/70 block mt-0.5">Repeat Order</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
