import { useState } from 'react';
import confetti from 'canvas-confetti';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Share2 } from 'lucide-react';

interface ContactProps {
  prefilledMenu?: string;
}

export const Contact: React.FC<ContactProps> = ({ prefilledMenu }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Corporate Event',
    portionCount: '100',
    eventDate: '',
    message: prefilledMenu ? `Saya berminat memesan menu: ${prefilledMenu}` : ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Launch celebration confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="kontak" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-emerald mb-3 inline-block">Formulir Penawaran Resmi</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#113321]">
            Hubungi Tim Konsultan <br />
            <span className="text-gold-gradient font-serif">Savoria Catering</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Isi formulir di bawah ini untuk menerima Proposal Penawaran Harga PDF beserta perincian menu lengkap.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: FORM */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/60 shadow-xl relative">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-[#113321]">
                  Permintaan Penawaran Terkirim!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Terima kasih <strong className="text-emerald-800">{formData.name}</strong>. Tim Sales Executive kami sedang memproses rincian harga untuk <strong className="text-emerald-800">{formData.eventType}</strong> ({formData.portionCount} pax).
                </p>
                <p className="text-xs text-emerald-800 bg-emerald-50/50 p-3 rounded-xl border border-emerald-200">
                  ⚡ Proposal PDF & contoh sampel menu akan dikirimkan ke WA {formData.phone} dalam waktu 15 menit.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      eventType: 'Corporate Event',
                      portionCount: '100',
                      eventDate: '',
                      message: ''
                    });
                  }}
                  className="btn-outline-gold text-xs py-2.5 px-6 font-bold"
                >
                  Kirim Permintaan Baru
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-serif font-bold text-xl text-[#113321] mb-2 flex items-center gap-2">
                  <Send className="w-5 h-5 text-[#2A6F4E]" /> Permintaan Penawaran Harga Custom
                </h3>

                {prefilledMenu && (
                  <div className="p-3 bg-[#F8FAF8] border border-emerald-200 rounded-xl text-xs text-[#2A6F4E] font-medium">
                    📍 Menu Terpilih: <strong>{prefilledMenu}</strong>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Bpk. Hendra Wijaya"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2A6F4E] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">No. WhatsApp / HP *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0812-3456-7890"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2A6F4E] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="hendra@perusahaan.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2A6F4E] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Acara *</label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2A6F4E] focus:ring-2 focus:ring-emerald-100 bg-white"
                    >
                      <option value="Corporate Event">Catering Kantor / Rapat</option>
                      <option value="Pernikahan / Wedding">Resepsi Pernikahan (Wedding)</option>
                      <option value="Syukuran / Aqiqah">Syukuran / Aqiqah Family</option>
                      <option value="Nasi Box Harian">Nasi Box Harian Karyawan</option>
                      <option value="Gala Dinner & Event Besar">Gala Dinner / Konser / Seminar</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Jumlah Porsi (Pax) *</label>
                    <input
                      type="number"
                      required
                      min="20"
                      value={formData.portionCount}
                      onChange={(e) => setFormData({ ...formData, portionCount: e.target.value })}
                      placeholder="Contoh: 100"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2A6F4E] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal Acara *</label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2A6F4E] focus:ring-2 focus:ring-emerald-100 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Khusus / Preferensi Menu</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Contoh: Minta variasi menu seafood & ayam bakar madu. Lokasi pengiriman di Sudirman Central Business District."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2A6F4E] focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full justify-center py-4 text-base font-bold shadow-xl"
                >
                  Kirim Permintaan Penawaran
                </button>
              </form>
            )}

          </div>

          {/* RIGHT: ADDRESS, MAPS SIMULATION & OPERATIONAL INFO */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#113321] text-white p-8 rounded-3xl border border-slate-700/30 shadow-2xl space-y-6">
              <h3 className="font-serif font-bold text-2xl text-white">Kantor Pusat & Central Kitchen</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <span className="font-bold text-white block">Alamat Dapur Utama:</span>
                    <span className="text-emerald-100/80">Jl. Gourmet Boulevard No. 88, Suite 501, District Culinary, Jakarta Selatan 12190</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <span className="font-bold text-white block">Telepon Hotline & WA:</span>
                    <span className="text-emerald-100/80">+62 812-3456-7890 / (021) 555-8900</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <span className="font-bold text-white block">Email Resmi:</span>
                    <span className="text-emerald-100/80">corporate@savoriacatering.co.id</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <span className="font-bold text-white block">Jam Operasional CS & Dapur:</span>
                    <span className="text-emerald-100/80">Senin - Minggu: 06:00 - 22:00 WIB (Kitchen Produksi 24 Jam)</span>
                  </div>
                </div>
              </div>

              {/* SOCIAL MEDIA LINKS */}
              <div className="pt-4 border-t border-white/20 flex items-center gap-3">
                <span className="text-xs text-emerald-200/60">Sosial Media:</span>
                <a href="#" className="p-2 rounded-full bg-white/10 text-emerald-300 hover:bg-[#2A6F4E] hover:text-white transition-all">
                  <Share2 className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white/10 text-emerald-300 hover:bg-[#2A6F4E] hover:text-white transition-all font-bold text-xs">
                  TikTok
                </a>
              </div>
            </div>

            {/* GOOGLE MAPS SIMULATION EMBED */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg h-64 relative bg-slate-200">
              <iframe
                title="Savoria Catering Central Kitchen Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2736412952467!2d106.805567!3d-6.227546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMzkuMiJTIDEwNsKwNDgnMjAuMCJF!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid"
                className="w-full h-full border-0 filter brightness-95 contrast-105"
                loading="lazy"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
