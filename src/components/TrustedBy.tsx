import React from 'react';
import { TRUSTED_CLIENTS } from '../data/cateringData';
import { Building } from 'lucide-react';

export const TrustedBy: React.FC = () => {
  // Duplicate array for smooth continuous loop
  const doubledClients = [...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS];

  return (
    <section id="trusted-by" className="py-10 bg-[#F8FAF8] border-y border-slate-200/50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-slate-500 font-bold flex items-center justify-center gap-2">
          <Building className="w-4 h-4 text-[#2A6F4E]" />
          Dipercaya oleh 100+ Perusahaan Multi-Nasional & BUMN Indonesia
        </p>
      </div>

      {/* CONTINUOUS MARQUEE WRAPPER */}
      <div className="relative w-full overflow-hidden">
        {/* Gradient Fades on edges */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#F8FAF8] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#F8FAF8] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-12 items-center animate-marquee">
          {doubledClients.map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white border border-slate-200/60 shadow-sm hover:border-[#2A6F4E]/30 hover:bg-slate-50/50 transition-all shrink-0 group cursor-default"
            >
              <div className="w-8 h-8 rounded-lg bg-[#E8F0EA] border border-emerald-200 flex items-center justify-center font-bold text-[#2A6F4E] text-xs">
                {client.name.substring(0, 2)}
              </div>
              <span className="text-sm font-semibold text-slate-700 group-hover:text-[#113321] transition-colors whitespace-nowrap">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
