import { useState } from 'react';
import { PACKAGES } from '../data/cateringData';
import { CheckCircle2, Sparkles, Calculator, Gift, ArrowRight } from 'lucide-react';

interface PaketCateringProps {
  onOpenConsultationWithPackage: (packageName: string) => void;
}

export const PaketCatering: React.FC<PaketCateringProps> = ({ onOpenConsultationWithPackage }) => {
  // Calculator state
  const [selectedPkgId, setSelectedPkgId] = useState<string>('pkg-gold');
  const [guestCount, setGuestCount] = useState<number>(100);

  const currentPkg = PACKAGES.find(p => p.id === selectedPkgId) || PACKAGES[1];
  const totalPrice = currentPkg.pricePerPax * guestCount;
  const estimatedDiscount = guestCount >= 200 ? totalPrice * 0.08 : guestCount >= 100 ? totalPrice * 0.05 : 0;
  const finalPrice = totalPrice - estimatedDiscount;

  return (
    <section id="paket" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-emerald mb-3 inline-block">Paket Penawaran Spesial</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#113321]">
            Pilihan Paket Catering <br />
            <span className="text-gold-gradient font-serif">Sesuai Kebutuhan Event Anda</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Harga transparan tanpa biaya tersembunyi. Dapatkan bonus ekstra untuk pemesanan rombongan.
          </p>
        </div>

        {/* PRICING CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative bg-white border shadow-xl ${
                pkg.popular
                  ? 'border-2 border-[#2A6F4E] scale-105 z-10'
                  : 'border-slate-200 hover:shadow-2xl hover:-translate-y-1'
              }`}
            >
              {/* Popular Ribbon */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#2A6F4E] to-[#113321] text-white font-extrabold text-xs px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md flex items-center gap-1.5 whitespace-nowrap">
                  <Sparkles className="w-4 h-4 fill-white text-white" /> Paling Banyak Dipilih
                </div>
              )}

              <div>
                {/* Package Header */}
                <div className="mb-6">
                  <h3 className="font-serif font-bold text-2xl text-[#113321]">
                    {pkg.name}
                  </h3>
                  <p className="text-xs mt-2 leading-relaxed text-slate-500">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Price Display Box */}
                <div className="p-5 rounded-2xl mb-6 bg-[#F8FAF8] border border-slate-200">
                  <span className={`text-[11px] font-bold uppercase tracking-wider block mb-1 ${
                    pkg.popular ? 'text-[#2A6F4E]' : 'text-slate-500'
                  }`}>
                    Investasi per pax
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className={`text-3xl font-extrabold font-mono ${
                      pkg.popular ? 'text-[#2A6F4E]' : 'text-[#113321]'
                    }`}>
                      Rp {pkg.pricePerPax.toLocaleString('id-ID')}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">/ porsi</span>
                  </div>
                  <span className="text-[11px] block mt-1.5 font-medium text-[#2A6F4E]">
                    Min. Order: <strong>{pkg.minOrder} Pax</strong>
                  </span>
                </div>

                {/* Facilities List */}
                <div className="space-y-3 mb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#113321]">
                    Fasilitas Termasuk:
                  </p>
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs leading-snug">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2A6F4E]" />
                      <span className="text-slate-700">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Menu Includes */}
                <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#113321]">
                    Olahan Menu Spesial:
                  </p>
                  {pkg.menuIncludes.map((menu, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 bg-[#2A6F4E]" />
                      <span className="text-slate-650">{menu}</span>
                    </div>
                  ))}
                </div>

                {/* Bonus Ribbon */}
                {pkg.bonus && pkg.bonus.length > 0 && (
                  <div className="p-3.5 rounded-xl mb-6 flex items-start gap-2.5 text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-205">
                    <Gift className="w-4 h-4 text-[#2A6F4E] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] uppercase font-extrabold text-emerald-800">Bonus Spesial:</span>
                      <span className="text-[11px] leading-tight">{pkg.bonus.join(' + ')}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenConsultationWithPackage(pkg.name)}
                className={`w-full py-4 px-6 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all mt-4 ${
                  pkg.popular
                    ? 'btn-gold shadow-xl'
                    : 'btn-emerald shadow-md'
                }`}
              >
                <span>Pilih Paket {pkg.name.split(' ')[1]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          ))}
        </div>

        {/* INTERACTIVE CATERING COST ESTIMATOR WIDGET */}
        <div className="rounded-3xl bg-[#F8FAF8] text-slate-800 p-8 sm:p-12 border border-slate-200 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            
            {/* LEFT INPUT CONTROLS */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="badge-gold text-xs mb-2 inline-flex items-center gap-1.5">
                  <Calculator className="w-4 h-4" /> Kalkulator Estimasi Instant
                </span>
                <h3 className="font-serif text-3xl font-bold text-[#113321] mt-1">
                  Hitung Budget Catering Anda <span className="text-gold-gradient font-serif">Dalam Hitungan Detik</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-2">
                  Geser jumlah porsi & pilih jenis paket untuk melihat kalkulasi biaya lengkap serta potensi bonus diskon event rombongan.
                </p>
              </div>

              {/* Package Radio Selector Grid */}
              <div className="space-y-2">
                <label className="text-xs text-[#2A6F4E] font-bold uppercase tracking-wider block">1. Pilih Jenis Paket:</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {PACKAGES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPkgId(p.id)}
                      className={`p-3 rounded-xl text-xs font-bold text-left border transition-all ${
                        selectedPkgId === p.id
                          ? 'bg-[#2A6F4E] text-white border-[#2A6F4E] shadow-md scale-[1.02]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block truncate font-serif text-sm">{p.name.split(' ')[1] || p.name}</span>
                      <span className="text-[11px] opacity-80 font-mono font-normal">Rp {(p.pricePerPax / 1000).toFixed(0)}k / pax</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Count Range Slider */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#2A6F4E] font-bold uppercase tracking-wider">2. Jumlah Porsi / Tamu:</span>
                  <span className="text-xl font-extrabold font-mono text-[#2A6F4E] bg-white px-3 py-1 rounded-lg border border-slate-200">
                    {guestCount} Pax
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="1000"
                  step="10"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-[#2A6F4E] h-2 bg-slate-250 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>30 Pax</span>
                  <span>500 Pax</span>
                  <span>1.000 Pax</span>
                </div>
              </div>
            </div>

            {/* RIGHT SUMMARY DISPLAY BOX */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-slate-500 font-mono block mb-1">Rincian Estimasi Investasi</span>
                <h4 className="font-serif font-bold text-2xl text-[#113321] mb-4 border-b border-slate-100 pb-3">
                  {currentPkg.name}
                </h4>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between items-center text-slate-650">
                    <span>Harga Satuan ({guestCount} Porsi):</span>
                    <span className="font-mono font-bold text-slate-800">Rp {(currentPkg.pricePerPax * guestCount).toLocaleString('id-ID')}</span>
                  </div>

                  {estimatedDiscount > 0 && (
                    <div className="flex justify-between items-center text-emerald-800 font-bold bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl">
                      <span>Diskon Event Rombongan ({guestCount >= 200 ? '8%' : '5%'}):</span>
                      <span className="font-mono text-base">- Rp {estimatedDiscount.toLocaleString('id-ID')}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-slate-650 pt-1">
                    <span>Tim Staff Waiter & Peralatan:</span>
                    <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">100% GRATIS</span>
                  </div>

                  <div className="flex justify-between items-center text-slate-650">
                    <span>Ongkos Kirim Jabodetabek:</span>
                    <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">100% GRATIS</span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-baseline justify-between gap-4">
                  <span className="text-sm sm:text-base text-slate-800 font-bold">Total Perkiraan Biaya:</span>
                  <div className="text-right">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-gold-gradient block">
                      Rp {finalPrice.toLocaleString('id-ID')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Sudah termasuk PPN, Service Staff & Logistik</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultationWithPackage(`${currentPkg.name} (${guestCount} Pax)`)}
                className="btn-gold w-full justify-center py-4 text-base font-bold shadow-2xl mt-4"
              >
                Kunci Penawaran Ini Via WhatsApp
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
