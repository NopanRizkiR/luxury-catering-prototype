import React from 'react';
import { MessageCircle, Calendar, ArrowRight, ShieldCheck, PhoneCall } from 'lucide-react';

interface CTABannerProps {
  onOpenConsultation: () => void;
}

export const CTABanner: React.FC<CTABannerProps> = ({ onOpenConsultation }) => {
  return (
    <section className="py-20 bg-[#113321] relative overflow-hidden text-white border-y border-slate-700/30">
      
      {/* BACKGROUND ACCENTS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2A6F4E]/25 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <span className="badge-gold mb-4 inline-block">Jangan Biarkan Acara Anda Terlewat Cita Rasa Mewah</span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif leading-tight max-w-4xl mx-auto">
          Siap Menyajikan Hidangan Terbaik <br />
          <span className="text-gold-gradient font-serif">Untuk Acara Spesial Anda?</span>
        </h2>

        <p className="mt-6 text-emerald-100/80 text-base sm:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Konsultasikan kebutuhan menu, jumlah porsi, dan jadwal acara Anda hari ini. Tim konsultan kami siap merancang penawaran terbaik dalam 15 menit.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="btn-gold text-base py-4 px-9 font-bold shadow-2xl flex items-center gap-3 group"
          >
            <span>Pesan Sekarang</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="https://wa.me/6281234567890?text=Halo%20Savoria%20Catering,%20saya%20ingin%20minta%20penawaran%20harga%20dan%20konsultasi%20menu."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-emerald text-base py-4 px-8 font-semibold text-decoration-none flex items-center gap-3"
          >
            <MessageCircle className="w-5 h-5 text-emerald-300" />
            <span>Hubungi WhatsApp</span>
          </a>
        </div>

        {/* TRUST PILLS */}
        <div className="mt-10 pt-8 border-t border-white/20 flex flex-wrap items-center justify-center gap-6 text-xs text-emerald-200/80">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Halal Certified MUI
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-emerald-400" /> Lock Date H-12 Jam Ready
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <PhoneCall className="w-4 h-4 text-emerald-400" /> Response Time &lt; 5 Menit
          </span>
        </div>

      </div>
    </section>
  );
};
