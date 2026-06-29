import React, { useState } from 'react';
import { Calendar, Quote, Star, ChevronLeft, ChevronRight, ArrowRight, X, Heart, Eye, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NEWS_DATA, TESTIMONIAL_DATA, FACILITY_DATA } from '../data';
import { NewsArticle, Testimonial, Facility } from '../types';

interface BeritaTestimoniFasilitasProps {
  onTabChange: (tab: string) => void;
}

export default function BeritaTestimoniFasilitas({ onTabChange }: BeritaTestimoniFasilitasProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  // Testimonial State
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIAL_DATA);
  const [testiIndex, setTestiIndex] = useState(0);
  const [isAddingTesti, setIsAddingTesti] = useState(false);
  const [newTestiName, setNewTestiName] = useState('');
  const [newTestiRole, setNewTestiRole] = useState('Orang Tua Siswa');
  const [newTestiContent, setNewTestiContent] = useState('');
  const [newTestiRating, setNewTestiRating] = useState(5);
  const [testiSuccess, setTestiSuccess] = useState(false);

  const handleNextTesti = () => {
    setTestiIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTesti = () => {
    setTestiIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleSubmitTesti = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestiName || !newTestiContent) return;

    const newTesti: Testimonial = {
      id: String(testimonials.length + 1),
      name: newTestiName,
      role: newTestiRole,
      content: newTestiContent,
      rating: newTestiRating,
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + testimonials.length}?auto=format&fit=crop&q=80&w=150`,
    };

    setTestimonials((prev) => [newTesti, ...prev]);
    setTestiIndex(0);
    setTestiSuccess(true);
    setNewTestiName('');
    setNewTestiContent('');
    setTimeout(() => {
      setTestiSuccess(false);
      setIsAddingTesti(false);
    }, 2000);
  };

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Column 1: Artikel & Berita */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Artikel & Berita</h2>
                  <div className="h-1 w-10 bg-amber-500 mt-1.5 rounded" />
                </div>
                <button
                  onClick={() => onTabChange('berita')}
                  className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-0.5"
                  id="btn-articles-all"
                >
                  <span>Lihat Semua</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* News Articles Items */}
              <div className="space-y-5">
                {NEWS_DATA.map((article) => (
                  <div
                    key={article.id}
                    onClick={() => setSelectedArticle(article)}
                    className="flex space-x-4 cursor-pointer group hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="w-24 h-20 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0 relative shadow-sm">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-wider">
                          {article.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">{article.date}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Apa Kata Mereka? */}
          <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-gray-100 flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isAddingTesti ? (
                <motion.div
                  key="testi-view"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Apa Kata Mereka?</h2>
                        <div className="h-1 w-10 bg-amber-500 mt-1.5 rounded" />
                      </div>
                      <button
                        onClick={() => setIsAddingTesti(true)}
                        className="text-[11px] font-extrabold text-amber-600 hover:text-amber-700 flex items-center space-x-1 border border-amber-500/20 px-2.5 py-1 rounded-md bg-amber-50"
                        id="btn-write-testi"
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        <span>Tulis Review</span>
                      </button>
                    </div>

                    {/* Testimonial Card */}
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 relative mt-4">
                      <Quote className="absolute top-4 right-4 w-10 h-10 text-slate-100 stroke-[3]" />
                      
                      <div className="flex space-x-0.5 mb-3.5">
                        {Array.from({ length: testimonials[testiIndex].rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed font-medium italic min-h-[96px]">
                        "{testimonials[testiIndex].content}"
                      </p>

                      <div className="flex items-center space-x-3 mt-4 pt-4 border-t border-gray-50">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-50 flex-shrink-0">
                          <img
                            src={testimonials[testiIndex].avatarUrl}
                            alt={testimonials[testiIndex].name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-slate-800">{testimonials[testiIndex].name}</span>
                          <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">{testimonials[testiIndex].role}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Nav actions */}
                  <div className="flex items-center justify-between mt-6 border-t border-slate-200/50 pt-4">
                    <span className="text-[10px] text-slate-400 font-bold">Wali Santri & Alumni Terpercaya</span>
                    <div className="flex space-x-1.5">
                      <button
                        onClick={handlePrevTesti}
                        className="p-1.5 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 transition-colors"
                        id="btn-testi-prev"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleNextTesti}
                        className="p-1.5 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 transition-colors"
                        id="btn-testi-next"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="testi-form"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onSubmit={handleSubmitTesti}
                  className="flex flex-col justify-between h-full"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-extrabold text-slate-900">Bagikan Pengalaman Anda</h3>
                      <button
                        type="button"
                        onClick={() => setIsAddingTesti(false)}
                        className="text-slate-400 hover:text-slate-600"
                        id="btn-cancel-testi"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {testiSuccess ? (
                      <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl p-6 text-center">
                        <Star className="w-10 h-10 text-emerald-500 fill-current mx-auto mb-2 animate-bounce" />
                        <h4 className="text-sm font-bold">Syukron Katsiran!</h4>
                        <p className="text-xs mt-1">Ulasan Anda berhasil disimpan.</p>
                      </div>
                    ) : (
                      <div className="space-y-3 text-xs font-semibold">
                        <div>
                          <label className="block text-slate-600 mb-1">Nama Lengkap</label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Bpk. Hermawan"
                            value={newTestiName}
                            onChange={(e) => setNewTestiName(e.target.value)}
                            className="w-full bg-white rounded-lg border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-600 mb-1">Hubungan dengan Sekolah</label>
                          <select
                            value={newTestiRole}
                            onChange={(e) => setNewTestiRole(e.target.value)}
                            className="w-full bg-white rounded-lg border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                          >
                            <option value="Orang Tua Siswa">Orang Tua Siswa</option>
                            <option value="Alumni">Alumni</option>
                            <option value="Siswa Aktif">Siswa Aktif</option>
                            <option value="Masyarakat Umum">Masyarakat Umum</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-600 mb-1">Penilaian Bintang</label>
                          <div className="flex space-x-1.5 mt-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setNewTestiRating(star)}
                                className="focus:outline-none"
                              >
                                <Star className={`w-6 h-6 ${star <= newTestiRating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-slate-600 mb-1">Ulasan/Saran</label>
                          <textarea
                            required
                            rows={3}
                            placeholder="Tuliskan pengalaman positif Anda..."
                            value={newTestiContent}
                            onChange={(e) => setNewTestiContent(e.target.value)}
                            className="w-full bg-white rounded-lg border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {!testiSuccess && (
                    <div className="mt-4 pt-4 border-t border-gray-200/50 flex space-x-2">
                      <button
                        type="button"
                        onClick={() => setIsAddingTesti(false)}
                        className="flex-1 bg-white hover:bg-gray-100 border border-gray-200 text-slate-600 font-bold py-2 rounded-lg text-xs"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2 rounded-lg text-xs"
                        id="btn-submit-review"
                      >
                        Kirim Ulasan
                      </button>
                    </div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Column 3: Fasilitas Islami */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Fasilitas Islami</h2>
                  <div className="h-1 w-10 bg-amber-500 mt-1.5 rounded" />
                </div>
                <button
                  onClick={() => onTabChange('galeri')}
                  className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-0.5"
                  id="btn-facilities-all"
                >
                  <span>Lihat Semua</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 2x3 Grid */}
              <div className="grid grid-cols-2 gap-3">
                {FACILITY_DATA.map((facility) => (
                  <div
                    key={facility.id}
                    onClick={() => setSelectedFacility(facility)}
                    className="relative rounded-xl overflow-hidden h-24 bg-slate-100 group cursor-pointer shadow-sm"
                  >
                    <img
                      src={facility.imageUrl}
                      alt={facility.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-950/45 group-hover:bg-slate-950/60 transition-colors" />
                    <div className="absolute inset-0 p-3 flex flex-col justify-end text-white text-left">
                      <span className="text-[11px] font-bold tracking-wide block leading-tight">
                        {facility.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Article Detail Viewer Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative border border-gray-150"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 text-white hover:text-white bg-black/40 hover:bg-black/60 p-1.5 rounded-full z-10 transition-colors"
                id="btn-close-article-modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-56 bg-slate-950">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="bg-emerald-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded uppercase border border-emerald-400">
                    {selectedArticle.category}
                  </span>
                  <h3 className="text-lg font-extrabold mt-2 leading-snug">{selectedArticle.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-2 text-xs text-slate-400 font-bold uppercase border-b border-gray-150 pb-3">
                  <Calendar className="w-4 h-4 text-amber-500" />
                  <span>Diterbitkan: {selectedArticle.date}</span>
                </div>

                <div className="text-xs text-slate-600 leading-relaxed font-semibold max-h-[160px] overflow-y-auto pr-2">
                  <p>{selectedArticle.content}</p>
                  <p className="mt-3">
                    Kurikulum di Perguruan Islam Jannatul Ma'wa didesain untuk merespon dinamika zaman dengan tetap kokoh menggenggam nilai-nilai sunnah salafiyah. Pembinaan akhlak santri diawasi secara berkesinambungan oleh asatidzah pondok pesantren. Sinergi ini melahirkan santri yang kokoh secara spiritualitas, cerdas secara intelektual, dan siap bersaing secara akademis di jenjang pendidikan selanjutnya.
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-150 flex justify-end space-x-2">
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2 px-5 rounded-lg text-xs transition-colors"
                  >
                    Tutup Bacaan
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Facility Image Lightbox Viewer Modal */}
      <AnimatePresence>
        {selectedFacility && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0B1E36] w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative border border-slate-700"
            >
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 text-white hover:text-white bg-slate-850/80 p-1.5 rounded-full z-10"
                id="btn-close-facility-modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-72 bg-slate-950">
                <img
                  src={selectedFacility.imageUrl}
                  alt={selectedFacility.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 text-white text-left">
                <h3 className="text-lg font-extrabold text-[#EAB308]">{selectedFacility.name}</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed font-medium">
                  {selectedFacility.description}
                </p>
                <p className="text-[10px] text-slate-400 mt-4 italic">
                  * Fasilitas ini sepenuhnya dapat diakses oleh santri TK, SD, SMP, & SMA Islam Terpadu Jannatul Ma'wa dalam jam sekolah dan pembinaan terjadwal.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
