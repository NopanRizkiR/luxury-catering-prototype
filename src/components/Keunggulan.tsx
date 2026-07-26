import React from 'react';
import { ADVANTAGES } from '../data/cateringData';
import {
  Apple,
  Award,
  ChefHat,
  ShieldCheck,
  MessagesSquare,
  Clock,
  Receipt,
  Sliders,
  Truck,
  Users,
  CheckCircle2
} from 'lucide-react';

export const Keunggulan: React.FC = () => {
  // Map icon names to components
  const iconMap: Record<string, React.ReactNode> = {
    Apple: <Apple className="w-7 h-7 text-[#D4AF37]" />,
    Award: <Award className="w-7 h-7 text-[#D4AF37]" />,
    ChefHat: <ChefHat className="w-7 h-7 text-[#D4AF37]" />,
    ShieldCheck: <ShieldCheck className="w-7 h-7 text-[#D4AF37]" />,
    MessagesSquare: <MessagesSquare className="w-7 h-7 text-[#D4AF37]" />,
    Clock: <Clock className="w-7 h-7 text-[#D4AF37]" />,
    Receipt: <Receipt className="w-7 h-7 text-[#D4AF37]" />,
    Sliders: <Sliders className="w-7 h-7 text-[#D4AF37]" />,
    Truck: <Truck className="w-7 h-7 text-[#D4AF37]" />,
    Users: <Users className="w-7 h-7 text-[#D4AF37]" />
  };

  return (
    <section id="keunggulan" className="py-20 bg-gradient-to-b from-[#FAF7F2] via-white to-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-emerald mb-3 inline-block">Mengapa Memilih Kami</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0A2216]">
            10 Keunggulan Utama <br />
            <span className="text-gold-gradient font-serif">Savoria Catering</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Kami mengkombinasikan cita rasa autentik kelas atas dengan profesionalisme eksekusi tanpa cela untuk setiap acara Anda.
          </p>
        </div>

        {/* 10 ADVANTAGES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {ADVANTAGES.map((adv) => (
            <div
              key={adv.id}
              className="p-6 rounded-2xl bg-white border border-amber-900/10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-start relative group overflow-hidden"
            >
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="w-14 h-14 rounded-2xl bg-[#0A2216] flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform">
                {iconMap[adv.iconName] || <CheckCircle2 className="w-7 h-7 text-[#D4AF37]" />}
              </div>

              <h3 className="font-serif text-lg font-bold text-[#0A2216] mb-2 group-hover:text-[#B89228] transition-colors">
                {adv.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                {adv.description}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 w-full flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Terjamin 100%</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
