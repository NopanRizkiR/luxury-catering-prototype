import { useState } from 'react';
import { CERTIFICATIONS, type CertificationItem } from '../data/cateringData';
import { ShieldCheck, Award, Eye, X, CheckCircle2 } from 'lucide-react';

export const Sertifikasi: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section id="sertifikasi" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Keamanan Pangan & Legalitas 100% Terjamin
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#113321]">
            Sertifikasi Resmi & <br />
            <span className="text-gold-gradient font-serif">Standar Kebersihan Higienis</span>
          </h2>

          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Kami mengutamakan keselamatan dan kesehatan konsumsi Anda dengan mengantongi lisensi resmi dari badan pemerintah nasional & internasional.
          </p>
        </div>

        {/* CERTIFICATION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                  cert.badgeText === 'Official' ? 'bg-emerald-50 text-emerald-850 border border-emerald-200' :
                  cert.badgeText === 'Verified' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                  'bg-blue-50 text-blue-800 border border-blue-200'
                }`}>
                  ✓ {cert.badgeText}
                </span>
                <span className="text-xs text-slate-400 font-mono">Ver: {cert.validUntil}</span>
              </div>

              {/* Certificate Image Thumbnail */}
              <div className="relative h-40 rounded-xl overflow-hidden mb-4 bg-slate-100">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 font-semibold text-xs">
                  <Eye className="w-4 h-4" /> Klik Untuk Inspeksi Zoom
                </div>
              </div>

              {/* Info */}
              <div>
                <h3 className="font-serif font-bold text-[#113321] text-base group-hover:text-[#2A6F4E] transition-colors mb-1 line-clamp-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium mb-3 line-clamp-1">
                  {cert.issuer}
                </p>
                <div className="p-2.5 rounded-lg bg-[#F8FAF8] border border-slate-200/60 text-[11px] font-mono text-slate-700">
                  No: {cert.certNumber}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#2A6F4E]">
                <span>Lihat Dokumen Asli</span>
                <Eye className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* TRUST BANNER */}
        <div className="mt-12 p-6 rounded-2xl bg-[#E8F0EA] text-[#113321] border border-emerald-200/80 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-850 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-[#113321] text-lg">Siap Audit Dapur H-1 Acara</h4>
              <p className="text-xs text-slate-600">Perusahaan & panitia event dipersilakan melakukan inspeksi fisik langsung ke Central Kitchen kami.</p>
            </div>
          </div>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Savoria,%20saya%20ingin%20jadwal%20inspeksi%20dapur%20dan%20minta%20salinan%20sertifikat."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-xs py-3 px-6 whitespace-nowrap text-decoration-none"
          >
            Minta Salinan Dokumen PDF
          </a>
        </div>

      </div>

      {/* MODAL ZOOM INSPECTION */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-slate-200">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="badge-emerald">{selectedCert.badgeText} Document</span>
              <span className="text-xs text-slate-500 font-mono">Berlaku s/d {selectedCert.validUntil}</span>
            </div>

            <h3 className="font-serif font-bold text-2xl text-[#113321] mb-2">
              {selectedCert.title}
            </h3>
            <p className="text-xs text-slate-500 font-medium mb-4">
              Penerbit Lisensi: <strong className="text-slate-800">{selectedCert.issuer}</strong>
            </p>

            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-6 bg-slate-900 border border-slate-200">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <div className="text-white">
                  <span className="text-xs text-emerald-300 font-mono block">Nomor Lisensi Resmi</span>
                  <span className="text-base font-bold font-mono">{selectedCert.certNumber}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
              {selectedCert.description}
            </p>

            <div className="flex items-center justify-between border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Terverifikasi Lengkap di Pangkalan Data Resmi</span>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="btn-emerald text-xs py-2.5 px-5"
              >
                Tutup Pratinjau
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
