import { useState } from 'react';
import { VIDEO_TESTIMONIALS, type VideoTestimonialItem } from '../data/cateringData';
import { Play, X } from 'lucide-react';

export const VideoTestimoni: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VideoTestimonialItem | null>(null);

  return (
    <section className="py-24 bg-white text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-emerald mb-3 inline-block">Ulasan Video Klien</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#113321]">
            Video Liputan Testimoni <br />
            <span className="text-gold-gradient font-serif">Langsung Dari Klien Kami</span>
          </h2>
          <p className="mt-4 text-slate-500 text-base sm:text-lg">
            Simak pengalaman jujur para pejabat corporate, event organizer, & pasangan pengantin yang telah mempercayakan acaranya kepada Savoria.
          </p>
        </div>

        {/* VIDEO CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VIDEO_TESTIMONIALS.map((video) => (
            <div
              key={video.id}
              onClick={() => setActiveVideo(video)}
              className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-md hover:border-[#2A6F4E]/30 hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              {/* Thumbnail with Play Button */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#2A6F4E] text-white flex items-center justify-center shadow-2xl group-hover:scale-115 transition-transform">
                    <Play className="w-6 h-6 fill-white translate-x-0.5" />
                  </div>
                </div>

                <span className="absolute bottom-3 right-3 bg-black/80 text-white font-mono text-[10px] px-2 py-0.5 rounded border border-white/10">
                  {video.duration}
                </span>
              </div>

              {/* Title & Client Info */}
              <div className="p-5">
                <h4 className="font-serif font-bold text-sm text-[#113321] group-hover:text-[#2A6F4E] transition-colors mb-3 line-clamp-2">
                  "{video.title}"
                </h4>
                <div className="pt-3 border-t border-slate-100 flex flex-col text-xs">
                  <span className="font-bold text-[#2A6F4E]">{video.clientName}</span>
                  <span className="text-[11px] text-slate-450">{video.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* VIDEO PLAYER MODAL SIMULATOR */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 relative border border-slate-250 shadow-2xl">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-10 right-0 text-white hover:text-[#2A6F4E] p-2 font-bold flex items-center gap-1"
            >
              <X className="w-6 h-6" /> Tutup
            </button>

            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black mb-4 border border-slate-200">
              <iframe
                src={`${activeVideo.videoUrl}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div>
              <span className="badge-gold text-[10px] mb-1 inline-block">Verified Customer Experience</span>
              <h3 className="font-serif font-bold text-lg text-[#113321] mb-1">
                {activeVideo.title}
              </h3>
              <p className="text-xs text-slate-500">
                Narasumber: <strong className="text-[#2A6F4E]">{activeVideo.clientName}</strong> - {activeVideo.company}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
