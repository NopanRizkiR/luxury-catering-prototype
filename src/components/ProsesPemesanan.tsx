import React from 'react';
import { MessageSquare, Utensils, CheckCircle2, Flame, Truck, Smile } from 'lucide-react';

export const ProsesPemesanan: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Konsultasi',
      description: 'Diskusi agenda, jumlah tamu, & rekomendasi menu sesuai budget via WA / Telp.',
      icon: <MessageSquare className="w-5 h-5 text-[#2A6F4E]" />
    },
    {
      number: '02',
      title: 'Pilih Menu',
      description: 'Pilih variasi hidangan Nusantara / International & jadwalkan Food Tasting.',
      icon: <Utensils className="w-5 h-5 text-[#2A6F4E]" />
    },
    {
      number: '03',
      title: 'Konfirmasi',
      description: 'Penerbitan Surat Penawaran Resmi & pembatalan lock date dengan DP 30%.',
      icon: <CheckCircle2 className="w-5 h-5 text-[#2A6F4E]" />
    },
    {
      number: '04',
      title: 'Produksi',
      description: 'Tim Chef memasak bahan segar pilihan H-12 jam di Dapur Steril ISO.',
      icon: <Flame className="w-5 h-5 text-[#2A6F4E]" />
    },
    {
      number: '05',
      title: 'Pengiriman',
      description: 'Armada van termo mengantar makanan tepat waktu & tim waiter melakukan setup.',
      icon: <Truck className="w-5 h-5 text-[#2A6F4E]" />
    },
    {
      number: '06',
      title: 'Nikmati',
      description: 'Sajikan hidangan lezat hangat, memanjakan tamu, dan nikmati momen bahagia!',
      icon: <Smile className="w-5 h-5 text-[#2A6F4E]" />
    }
  ];

  return (
    <section className="py-24 bg-white text-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-gold mb-3 inline-block">Alur Kerja Praktis & Teratur</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#113321]">
            6 Langkah Pemesanan <br />
            <span className="text-gold-gradient font-serif">Mudah Tanpa Ribet</span>
          </h2>
          <p className="mt-4 text-slate-500 text-base sm:text-lg">
            Sistem terintegrasi profesional yang menjamin kelancaran dari tahap perencanaan hingga hari H.
          </p>
        </div>

        {/* STEP TIMELINE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 relative">
          {steps.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#2A6F4E]/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
            >
              {/* Step number & Icon header */}
              <div>
                <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                  <span className="text-2xl font-serif font-black text-gold-gradient">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-[#E8F0EA] flex items-center justify-center border border-emerald-200 shadow-sm">
                    {step.icon}
                  </div>
                </div>

                <h3 className="font-serif font-bold text-xl text-[#113321] group-hover:text-[#2A6F4E] transition-colors mb-3">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-100 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <span>Step Completed</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
