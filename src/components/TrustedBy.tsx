import React from 'react';
import { TRUSTED_CLIENTS } from '../data/cateringData';
import { Building } from 'lucide-react';

export const TrustedBy: React.FC = () => {
  // Duplicate array for smooth continuous loop
  const doubledClients = [...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS];

  return (
    <section id="trusted-by" className="py-10 bg-[#07170F] border-y border-amber-500/20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-amber-300/80 font-bold flex items-center justify-center gap-2">
          <Building className="w-4 h-4 text-[#D4AF37]" />
          Dipercaya oleh 100+ Perusahaan Multi-Nasional & BUMN Indonesia
        </p>
      </div>

      {/* CONTINUOUS MARQUEE WRAPPER */}
      <div className="relative w-full overflow-hidden">
        {/* Gradient Fades on edges */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#07170F] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#07170F] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-12 items-center animate-marquee">
          {doubledClients.map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/50 hover:bg-white/10 transition-all shrink-0 group cursor-default"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-amber-500/30 flex items-center justify-center font-bold text-[#D4AF37] text-xs">
                {client.name.substring(0, 2)}
              </div>
              <span className="text-sm font-semibold text-amber-100/90 group-hover:text-amber-300 transition-colors whitespace-nowrap">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
