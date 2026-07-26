import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedBy } from './components/TrustedBy';
import { Keunggulan } from './components/Keunggulan';
import { AboutUs } from './components/AboutUs';
import { Sertifikasi } from './components/Sertifikasi';
import { MenuUnggulan } from './components/MenuUnggulan';
import { PaketCatering } from './components/PaketCatering';
import { ProsesPemesanan } from './components/ProsesPemesanan';
import { Galeri } from './components/Galeri';
import { VideoTestimoni } from './components/VideoTestimoni';
import { TestimoniPelanggan } from './components/TestimoniPelanggan';
import { Statistik } from './components/Statistik';
import { FAQ } from './components/FAQ';
import { CTABanner } from './components/CTABanner';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingCRO } from './components/FloatingCRO';

export function App() {
  const [selectedMenuForContact, setSelectedMenuForContact] = useState<string>('');

  const scrollToContact = () => {
    const contactElement = document.getElementById('kontak');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMenuSelect = (menuName: string) => {
    setSelectedMenuForContact(menuName);
    scrollToContact();
  };

  const handlePackageSelect = (packageName: string) => {
    setSelectedMenuForContact(`Paket: ${packageName}`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900 font-sans selection:bg-[#D4AF37] selection:text-emerald-950">
      {/* 1. STICKY NAVBAR */}
      <Navbar onOpenConsultation={scrollToContact} />

      {/* 2. HERO SECTION */}
      <Hero onOpenConsultation={scrollToContact} />

      {/* 3. TRUSTED BY CLIENTS */}
      <TrustedBy />

      {/* 4. KEUNGGULAN (10 ADVANTAGES) */}
      <Keunggulan />

      {/* 5. ABOUT COMPANY */}
      <AboutUs />

      {/* 6. SERTIFIKASI (INTERACTIVE MODAL) */}
      <Sertifikasi />

      {/* 7. MENU UNGGULAN (CATALOGUE) */}
      <MenuUnggulan onSelectMenuForOrder={handleMenuSelect} />

      {/* 8. PAKET CATERING & CALCULATOR */}
      <PaketCatering onOpenConsultationWithPackage={handlePackageSelect} />

      {/* 9. PROSES PEMESANAN (TIMELINE) */}
      <ProsesPemesanan />

      {/* 10. GALERI (MASONRY LIGHTBOX) */}
      <Galeri />

      {/* 11. VIDEO TESTIMONI */}
      <VideoTestimoni />

      {/* 12. TESTIMONI PELANGGAN */}
      <TestimoniPelanggan />

      {/* 13. STATISTIK (COUNTERS) */}
      <Statistik />

      {/* 14. FAQ (SEARCHABLE ACCORDION) */}
      <FAQ />

      {/* 15. CTA BANNER */}
      <CTABanner onOpenConsultation={scrollToContact} />

      {/* 16. CONTACT & QUOTE FORM */}
      <Contact prefilledMenu={selectedMenuForContact} />

      {/* 17. FOOTER */}
      <Footer />

      {/* FLOATING CRO TRIGGERS & MOBILE STICKY BAR */}
      <FloatingCRO onOpenConsultation={scrollToContact} />
    </div>
  );
}

export default App;
