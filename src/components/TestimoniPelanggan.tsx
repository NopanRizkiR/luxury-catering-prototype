import { TESTIMONIALS } from '../data/cateringData';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const TestimoniPelanggan: React.FC = () => {
  return (
    <section id="testimoni" className="py-24 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-emerald mb-3 inline-block">Kepuasan Pelanggan Adalah Prioritas</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0A2216]">
            Kata Mereka yang Telah <br />
            <span className="text-gold-gradient font-serif">Merasakan Kelezatan Savoria</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Dipercaya oleh ribuan klien korporat, BUMN, instansi pemerintah, dan keluarga Indonesia.
          </p>
        </div>

        {/* 8 REVIEWS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-3xl p-6 border border-amber-900/10 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-amber-200 absolute top-4 right-4 pointer-events-none opacity-50" />

              <div>
                {/* Rating & Event Badge */}
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 inline-block mb-3">
                  {test.eventType}
                </span>

                <p className="text-xs text-slate-700 leading-relaxed italic mb-6">
                  "{test.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#D4AF37]"
                />
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#0A2216] flex items-center gap-1">
                    {test.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" />
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
                    {test.role}
                  </p>
                  <p className="text-[10px] text-amber-700 font-semibold line-clamp-1">
                    {test.company}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
