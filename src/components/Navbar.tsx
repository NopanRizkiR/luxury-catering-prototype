import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Menu', href: '#menu' },
    { name: 'Paket', href: '#paket' },
    { name: 'Sertifikasi', href: '#sertifikasi' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Testimoni', href: '#testimoni' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A2216]/95 text-white backdrop-blur-2xl border-b border-[#D4AF37]/30 py-3 shadow-2xl'
          : 'bg-[#FAF7F2]/90 text-[#182315] backdrop-blur-xl border-b border-amber-900/10 py-4 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* LOGO & BRAND */}
        <a href="#hero" className="flex items-center gap-3 text-decoration-none group shrink-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB00DKKz5iPYqn3zF83klYLYvVBPrjRSunmVlKD6C1pIm1zM80RK5Pg8ddfHw_ZA0Q7rJrT7entbvhRgraXH-OTH3x5YogyEYTNSIrLu0NHZbz9_sWzEyo6_41P6QJcowLt1G93mMhPhwbakM1RjZEt_dpvc3ICd6GmpNOtPqFFJaEZ4MjyFAZPF_cEPqLdHEK24WJBFv5mP4xcefsJQH0nyUEEFTm23yJe3XVOPFPuJFmfck3CKI1hH5gJ4yT7ZAAcU0O1pKeE2t3s"
            alt="NaikDigital Catering Logo"
            className="h-9 sm:h-10 w-auto group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className={`font-serif font-extrabold text-lg sm:text-xl tracking-tight ${isScrolled ? 'text-white' : 'text-[#0A2216]'}`}>
                SAVORIA
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-[#D4AF37] text-[#0A2216]">
                Catering
              </span>
            </div>
            <span className={`text-[10px] font-semibold tracking-wider ${isScrolled ? 'text-amber-200/70' : 'text-slate-500'}`}>
              Prototype by NaikDigital
            </span>
          </div>
        </a>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-3 py-2 text-xs xl:text-sm font-bold transition-all relative group text-decoration-none rounded-lg ${
                isScrolled
                  ? 'text-amber-100/90 hover:text-[#D4AF37] hover:bg-white/5'
                  : 'text-slate-800 hover:text-[#775a19] hover:bg-amber-100/50'
              }`}
            >
              {link.name}
              <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
            </a>
          ))}
        </nav>

        {/* RIGHT CTAS */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href="https://wa.me/6281234567890?text=Halo%20Savoria%20Catering,%20saya%20ingin%20konsultasi%20menu."
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full transition-all text-decoration-none border ${
              isScrolled
                ? 'bg-white/10 text-emerald-300 border-emerald-500/30 hover:bg-white/20'
                : 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>WA Fast Response</span>
          </a>

          <button
            onClick={onOpenConsultation}
            className="btn-gold text-xs py-2.5 px-5 font-extrabold shadow-lg flex items-center gap-1.5"
          >
            <span>Pesan Sekarang</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-xl focus:outline-none transition-colors ${
            isScrolled ? 'text-white hover:bg-white/10' : 'text-[#0A2216] hover:bg-slate-100'
          }`}
          aria-label="Toggle Menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>

      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A2216] text-white border-b border-[#D4AF37]/30 px-4 pt-4 pb-6 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col gap-1 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-sm font-bold text-amber-100 hover:text-[#D4AF37] hover:bg-white/5 rounded-xl text-decoration-none flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="material-symbols-outlined text-xs text-amber-400">chevron_right</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-3 border-t border-white/10">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Savoria,%20saya%20mau%20konsultasi%20menu."
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-xl bg-emerald-900/80 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 border border-emerald-500/30 text-decoration-none"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Chat WhatsApp Direct</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="btn-gold w-full justify-center py-3 text-sm font-bold"
            >
              Pesan Sekarang
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
