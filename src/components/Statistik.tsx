import { Star, Award, Building2, Calendar, ThumbsUp } from 'lucide-react';

export const Statistik: React.FC = () => {
  return (
    <section className="py-20 bg-white text-slate-800 border-y border-slate-200/60 shadow-sm relative overflow-hidden">
      
      {/* Background Decorative Blur */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center divide-x-0 md:divide-x divide-slate-100">
          
          {/* STAT 1 */}
          <div className="p-4 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#E8F0EA] border border-emerald-250 flex items-center justify-center mb-3 shadow-sm">
              <Award className="w-6 h-6 text-[#2A6F4E]" />
            </div>
            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-gold-gradient">
              5.000+
            </span>
            <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Event & Orders Terlayani
            </span>
          </div>

          {/* STAT 2 */}
          <div className="p-4 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#E8F0EA] border border-emerald-250 flex items-center justify-center mb-3 shadow-sm">
              <ThumbsUp className="w-6 h-6 text-[#2A6F4E]" />
            </div>
            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-gold-gradient">
              98%
            </span>
            <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Customer Repeat Order
            </span>
          </div>

          {/* STAT 3 */}
          <div className="p-4 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#E8F0EA] border border-emerald-250 flex items-center justify-center mb-3 shadow-sm">
              <Building2 className="w-6 h-6 text-[#2A6F4E]" />
            </div>
            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-gold-gradient">
              100+
            </span>
            <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Corporate Client BUMN
            </span>
          </div>

          {/* STAT 4 */}
          <div className="p-4 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#E8F0EA] border border-emerald-250 flex items-center justify-center mb-3 shadow-sm">
              <Calendar className="w-6 h-6 text-[#2A6F4E]" />
            </div>
            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-gold-gradient">
              10+
            </span>
            <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Tahun Jam Terbang
            </span>
          </div>

          {/* STAT 5 */}
          <div className="p-4 flex flex-col items-center col-span-2 md:col-span-1">
            <div className="w-12 h-12 rounded-full bg-[#E8F0EA] border border-emerald-250 flex items-center justify-center mb-3 shadow-sm">
              <Star className="w-6 h-6 text-[#2A6F4E] fill-[#2A6F4E]" />
            </div>
            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-gold-gradient">
              4.9★
            </span>
            <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Google Reviews Rating
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
