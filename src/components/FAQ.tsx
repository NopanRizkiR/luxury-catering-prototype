import React, { useState } from 'react';
import { FAQS } from '../data/cateringData';
import { ChevronDown, Search, HelpCircle, MessageCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter(
    faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 bg-[#FAF7F2] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-emerald mb-3 inline-block">Pertanyaan Umum (FAQ)</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0A2216]">
            Hal yang Sering Ditanyakan <br />
            <span className="text-gold-gradient font-serif">Oleh Calon Klien Kami</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Temukan jawaban lengkap mengenai legalitas, cara pemesanan, minimal order, hingga garansi pengiriman.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="relative mb-10 max-w-2xl mx-auto">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pertanyaan... (contoh: Halal, Minimal Order, Dadakan, DP)"
            className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-slate-300 shadow-md text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-amber-200 transition-all"
          />
        </div>

        {/* ACCORDION LIST */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-[#D4AF37] shadow-xl'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-[#0A2216] text-base sm:text-lg focus:outline-none"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-mono font-bold shrink-0">
                        ?
                      </span>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-amber-50/30 animate-fadeIn">
                      <p>{faq.answer}</p>
                      
                      <div className="mt-4 pt-3 border-t border-amber-200/50 flex items-center justify-between text-xs">
                        <span className="badge-gold text-[10px]">{faq.category}</span>
                        <a
                          href="https://wa.me/6281234567890?text=Halo%20Savoria,%20saya%20ingin%20tanya%20lebih%20lanjut%20soal%20FAQ."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 font-bold hover:underline flex items-center gap-1 text-decoration-none"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> Tanya Tim via WA
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600 font-bold">Pertanyaan tidak ditemukan.</p>
              <p className="text-xs text-slate-400 mt-1">Coba kata kunci lain atau langsung tanyakan ke CS kami.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
