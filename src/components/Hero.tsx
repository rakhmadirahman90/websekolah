import React, { useState } from 'react';
import { Play, ArrowRight, ChevronLeft, ChevronRight, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onOpenPPDB: () => void;
  onLearnMore: () => void;
}

const SLIDES = [
  {
    tag: 'Sekolah Islam Terpadu',
    title: 'Membentuk Generasi Berilmu, Beriman, Berakhlak Mulia',
    description: 'Perguruan Islam Jannatul Ma\'wa berkomitmen mencetak generasi muslim yang cerdas, berkarakter, dan siap menjadi pemimpin masa depan berbekal Al-Qur\'an.',
    imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1920',
  },
  {
    tag: 'Program Unggulan',
    title: 'Tahfidzul Qur\'an Dengan Sanad & Tajwid Murni',
    description: 'Kurikulum tahfidz mutakhir terintegrasi penuh yang membina santri menghafal kalamullah dengan tartil, mutqin, dan berjiwa da\'i.',
    imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=1920',
  },
  {
    tag: 'Sains & Teknologi',
    title: 'Kurikulum Integratif Berwawasan Sains Internasional',
    description: 'Memadukan pembelajaran sains, teknologi, dan matematika (STEM) berbasis adab islami untuk menstimulasi pemikiran kritis nan beradab.',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920',
  }
];

export default function Hero({ onOpenPPDB, onLearnMore }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <div className="relative bg-slate-900 text-white min-h-[550px] lg:min-h-[640px] flex items-center overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${SLIDES[currentSlide].imageUrl})` }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        {/* Subtle overlay gradients for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent opacity-100" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Slogan & Text Controls */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 font-semibold px-4 py-1.5 rounded-full text-xs tracking-wider uppercase border border-amber-500/30 w-fit"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{SLIDES[currentSlide].tag}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              key={`title-${currentSlide}`}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            >
              <span className="block text-white">Membentuk Generasi</span>
              <span className="block text-[#EAB308] mt-1 drop-shadow-sm">
                Berilmu, Beriman,
              </span>
              <span className="block text-[#EAB308] -mt-1">
                Berakhlak Mulia
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              key={`desc-${currentSlide}`}
              className="text-base sm:text-lg text-slate-200 font-medium max-w-xl leading-relaxed"
            >
              {SLIDES[currentSlide].description}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={onLearnMore}
                className="bg-[#EAB308] text-[#0B1E36] font-bold px-6 py-3.5 rounded-lg shadow-lg hover:bg-amber-400 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center space-x-2 text-sm"
                id="btn-hero-more"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsVideoOpen(true)}
                className="bg-white/15 backdrop-blur-md text-white font-semibold px-6 py-3.5 rounded-lg border border-white/20 hover:bg-white/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center space-x-2 text-sm"
                id="btn-hero-video"
              >
                <div className="bg-white/20 p-1.5 rounded-full">
                  <Play className="w-3.5 h-3.5 fill-white text-white" />
                </div>
                <span>Profil Sekolah</span>
              </button>
            </motion.div>
          </div>

          {/* Graphical/Interactive Right Feature */}
          <div className="lg:col-span-5 hidden lg:flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-md bg-white/10 backdrop-blur-md border border-white/15 p-6 rounded-2xl shadow-2xl text-slate-100"
            >
              <h3 className="text-lg font-bold text-[#EAB308] flex items-center space-x-2 mb-4 border-b border-white/10 pb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Penerimaan Santri Baru</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Pendaftaran untuk gelombang 1 TK, SD, SMP, & SMA Islam Terpadu Jannatul Ma'wa sudah dibuka! Daftar secara online sekarang dan amankan kuota putra-putri terbaik Anda.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-2.5 text-xs">
                  <span className="bg-emerald-500/25 text-emerald-300 px-2 py-0.5 rounded font-extrabold">Bebas</span>
                  <span className="text-slate-200">Uang pangkal bagi peraih peringkat 1 paralel sekolah asal.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs">
                  <span className="bg-emerald-500/25 text-emerald-300 px-2 py-0.5 rounded font-extrabold">Beasiswa</span>
                  <span className="text-slate-200">Full pendidikan bagi santri dengan hafalan minimal 3 Juz.</span>
                </div>
              </div>

              <button
                onClick={onOpenPPDB}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl transition-all shadow-lg text-sm"
                id="btn-hero-register-side"
              >
                Daftar Sekarang
              </button>
            </motion.div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <div className="absolute right-4 bottom-8 flex space-x-2 z-20">
          <button
            onClick={prevSlide}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-full backdrop-blur-sm transition-colors focus:outline-none"
            id="btn-hero-prev"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-full backdrop-blur-sm transition-colors focus:outline-none"
            id="btn-hero-next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Dots */}
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-8 flex space-x-2.5 z-20">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-[#EAB308]' : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
              id={`btn-hero-dot-${idx}`}
            />
          ))}
        </div>
      </div>

      {/* Video Modal Player */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0B1E36] w-full max-w-4xl rounded-2xl overflow-hidden border border-slate-700 shadow-2xl relative"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-800">
                <div className="flex items-center space-x-2 text-[#EAB308]">
                  <Play className="w-5 h-5 fill-current" />
                  <span className="font-extrabold text-white text-base">Video Profil Perguruan Islam Jannatul Ma'wa</span>
                </div>
                <button
                  onClick={() => setIsVideoOpen(false)}
                  className="text-slate-400 hover:text-white bg-slate-800/80 p-1.5 rounded-full"
                  id="btn-close-video"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mock Video Canvas */}
              <div className="relative aspect-video bg-slate-950 flex flex-col justify-center items-center text-center p-6">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 filter blur-sm" style={{ backgroundImage: `url(${SLIDES[0].imageUrl})` }} />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 bg-amber-500 text-[#0B1E36] rounded-full flex items-center justify-center shadow-2xl mb-4 animate-bounce">
                    <Play className="w-8 h-8 fill-current translate-x-0.5" />
                  </div>
                  <h4 className="text-xl font-bold text-white max-w-lg mb-2">Memulai Langkah Membentuk Peradaban Madani</h4>
                  <p className="text-xs text-slate-300 max-w-md">
                    [Video Mock Player] Menampilkan suasana lingkungan asrama harian, halaqah takhasus tahfidz Qur'an, olimpiade riset sains nasional, dan fasilitas ramah anak.
                  </p>
                  <div className="mt-6 flex space-x-3 text-xs">
                    <span className="bg-amber-500/20 text-[#EAB308] px-3 py-1 rounded font-semibold">Durasi: 04:25</span>
                    <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded font-semibold">Resolusi: 1080p HD</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
