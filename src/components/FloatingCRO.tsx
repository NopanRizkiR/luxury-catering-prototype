import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp, X, Send } from 'lucide-react';

interface FloatingCROProps {
  onOpenConsultation: () => void;
}

export const FloatingCRO: React.FC<FloatingCROProps> = ({ onOpenConsultation }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendWA = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(quickMsg || 'Halo Savoria Catering, saya ingin konsultasi menu.');
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
    setWaModalOpen(false);
  };

  return (
    <>
      {/* FLOATING WHATSAPP BUTTON (DESKTOP & TABLET) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* BACK TO TOP BUTTON */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#0A2216] text-[#D4AF37] border border-[#D4AF37]/50 shadow-xl hover:bg-emerald-900 transition-all"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* FLOATING WHATSAPP TRIGGER */}
        <button
          onClick={() => setWaModalOpen(!waModalOpen)}
          className="relative group p-4 rounded-full bg-emerald-600 text-white shadow-2xl hover:bg-emerald-500 hover:scale-110 transition-all flex items-center justify-center"
          aria-label="Floating WhatsApp Help"
        >
          <MessageCircle className="w-7 h-7" />
          {/* Notification Ping Dot */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-emerald-900 animate-ping" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-emerald-900" />
        </button>

      </div>

      {/* WHATSAPP POPUP CHAT SIMULATOR MODAL */}
      {waModalOpen && (
        <div className="fixed bottom-24 right-6 z-50 max-w-sm w-[90vw] bg-white rounded-3xl shadow-2xl border border-amber-300 overflow-hidden animate-fadeIn">
          
          {/* Header */}
          <div className="bg-[#0A2216] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-emerald-950 font-bold flex items-center justify-center font-serif text-lg">
                  S
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0A2216]" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-white">Savoria Fast Response</h4>
                <p className="text-[10px] text-amber-300">Online • Balas &lt; 3 Menit</p>
              </div>
            </div>

            <button
              onClick={() => setWaModalOpen(false)}
              className="text-white/70 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#F4EFE6] space-y-3 text-xs">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-slate-700 space-y-1">
              <p className="font-bold text-emerald-900">Halo Klien Savoria! 👋</p>
              <p>Ada yang bisa tim konsultan catering kami bantu hari ini? Tulis pertanyaan atau pilih menu di bawah ini.</p>
              <span className="text-[9px] text-slate-400 block text-right">Sekarang</span>
            </div>
          </div>

          {/* Quick Buttons */}
          <div className="p-3 bg-white border-t border-slate-200 space-y-2">
            <button
              onClick={() => {
                setQuickMsg('Halo, saya minta pricelist katalog catering terbaru.');
              }}
              className="w-full text-left p-2 rounded-xl bg-slate-50 hover:bg-amber-50 text-[11px] text-slate-700 font-medium border border-slate-200 transition-colors"
            >
              📄 Minta Katalog & Pricelist PDF
            </button>

            <button
              onClick={() => {
                setQuickMsg('Halo, saya mau konsultasi catering pernikahan untuk 500 pax.');
              }}
              className="w-full text-left p-2 rounded-xl bg-slate-50 hover:bg-amber-50 text-[11px] text-slate-700 font-medium border border-slate-200 transition-colors"
            >
              💍 Konsultasi Catering Wedding
            </button>

            <form onSubmit={handleSendWA} className="flex gap-2 pt-1">
              <input
                type="text"
                value={quickMsg}
                onChange={(e) => setQuickMsg(e.target.value)}
                placeholder="Tulis pesan..."
                className="flex-1 px-3 py-2 rounded-full border border-slate-300 text-xs focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="p-2 rounded-full bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* STICKY BOTTOM BAR FOR MOBILE SCREENS */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A2216]/95 backdrop-blur-md border-t border-amber-500/30 p-3 flex items-center gap-3 shadow-2xl">
        <a
          href="https://wa.me/6281234567890?text=Halo%20Savoria,%20saya%20mau%20tanya%20paket%20catering."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-4 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 border border-emerald-500/30 text-decoration-none"
        >
          <MessageCircle className="w-4 h-4 text-emerald-300" />
          <span>Chat WhatsApp</span>
        </a>

        <button
          onClick={onOpenConsultation}
          className="btn-gold flex-1 justify-center py-3 text-xs font-bold"
        >
          Pesan Sekarang
        </button>
      </div>
    </>
  );
};
