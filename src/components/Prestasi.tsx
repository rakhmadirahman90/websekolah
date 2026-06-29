import React, { useState } from 'react';
import { Award, Calendar, ChevronLeft, ChevronRight, ArrowRight, X, Heart, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ACHIEVEMENT_DATA } from '../data';
import { Achievement } from '../types';

interface PrestasiProps {
  onTabChange: (tab: string) => void;
}

export default function Prestasi({ onTabChange }: PrestasiProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ACHIEVEMENT_DATA.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + ACHIEVEMENT_DATA.length) % ACHIEVEMENT_DATA.length);
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(prev => prev.filter(item => item !== id));
    } else {
      setFavorites(prev => [...prev, id]);
    }
  };

  // Rank Badge style mapping
  const getRankBadgeStyles = (rank: string) => {
    if (rank.includes('Juara 1')) {
      return 'bg-amber-500 text-white';
    } else if (rank.includes('Juara 2')) {
      return 'bg-slate-300 text-slate-800';
    } else if (rank.includes('Juara 3')) {
      return 'bg-amber-700 text-white';
    }
    return 'bg-[#0B1E36] text-white';
  };

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Prestasi Santri</h2>
            <p className="text-xs text-slate-500 mt-1 font-semibold">Kebanggaan Perguruan Islam Jannatul Ma'wa di berbagai kancah perlombaan</p>
            <div className="h-1 w-12 bg-amber-500 mt-3 rounded" />
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full border border-gray-200 text-gray-700 hover:bg-slate-50 transition-colors focus:outline-none shadow-sm"
              id="btn-prestasi-prev"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-full border border-gray-200 text-gray-700 hover:bg-slate-50 transition-colors focus:outline-none shadow-sm"
              id="btn-prestasi-next"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => onTabChange('prestasi')}
              className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-1 pl-1"
              id="btn-prestasi-view-all"
            >
              <span>Lihat Semua Prestasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Carousel Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {ACHIEVEMENT_DATA.map((achievement, idx) => {
              // Highlight selected or circular array offset
              const isFav = favorites.includes(achievement.id);
              const rankStyles = getRankBadgeStyles(achievement.rank);

              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => setSelectedAchievement(achievement)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-100 cursor-pointer group flex flex-col justify-between h-[360px] transition-all duration-200 hover:-translate-y-1"
                >
                  {/* Image Header with float badges */}
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={achievement.imageUrl}
                      alt={achievement.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    
                    {/* Rank Badge */}
                    <div className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-bold shadow flex items-center space-x-1 ${rankStyles}`}>
                      <Award className="w-3 h-3" />
                      <span>{achievement.rank}</span>
                    </div>

                    {/* Love Badge */}
                    <button
                      onClick={(e) => toggleFavorite(achievement.id, e)}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white transition-colors"
                      id={`btn-fav-achievement-${achievement.id}`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
                    </button>

                    {/* Category Label bottom */}
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[10px] font-extrabold text-amber-300 tracking-wider uppercase block">
                        {achievement.category}
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug group-hover:text-amber-600 transition-colors">
                        {achievement.title}
                      </h3>
                      <div className="flex items-center space-x-1.5 mt-2 text-[11px] text-slate-500 font-medium">
                        <span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-extrabold text-[9px] uppercase border border-amber-100">{achievement.scope}</span>
                      </div>
                    </div>

                    <div className="border-t border-gray-50 pt-3 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{achievement.date}</span>
                      </span>
                      <span className="text-amber-600 font-extrabold group-hover:translate-x-1 transition-transform">Detail →</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox / Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative border border-gray-150"
            >
              <button
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 text-white hover:text-white bg-black/40 hover:bg-black/60 p-1.5 rounded-full z-10 transition-colors"
                id="btn-close-achievement-modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-64 bg-slate-950">
                <img
                  src={selectedAchievement.imageUrl}
                  alt={selectedAchievement.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center space-x-2">
                    <span className="bg-amber-500 text-[#0B1E36] text-[10px] font-extrabold px-2.5 py-1 rounded">
                      {selectedAchievement.rank}
                    </span>
                    <span className="bg-white/15 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded">
                      {selectedAchievement.scope}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold mt-3 tracking-tight">{selectedAchievement.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-4 text-xs text-slate-500 font-medium border-b border-gray-100 pb-4">
                  <div>
                    <span className="block text-slate-400 text-[10px] uppercase font-bold">Kategori</span>
                    <span className="text-slate-800 font-semibold">{selectedAchievement.category}</span>
                  </div>
                  <div className="h-6 w-px bg-gray-200" />
                  <div>
                    <span className="block text-slate-400 text-[10px] uppercase font-bold">Tanggal Raih</span>
                    <span className="text-slate-800 font-semibold">{selectedAchievement.date}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Cerita Prestasi</h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {selectedAchievement.description}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Award className="w-8 h-8 text-amber-500" />
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Perguruan Islam Jannatul Ma'wa</span>
                      <span className="block text-[10px] text-slate-400 font-medium">Melangkah pasti, mengukir prestasi</span>
                    </div>
                  </div>
                  <span className="text-emerald-500 bg-emerald-50 text-[10px] font-extrabold px-2 py-0.5 rounded border border-emerald-100">TERVERIFIKASI</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
