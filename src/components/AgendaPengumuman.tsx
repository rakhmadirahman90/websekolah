import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, ChevronRight, ChevronLeft, ArrowRight, X, Calendar, Share2, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AGENDA_DATA, ANNOUNCEMENT_DATA } from '../data';
import { Agenda, Announcement } from '../types';

interface AgendaPengumumanProps {
  onTabChange: (tab: string) => void;
}

export default function AgendaPengumuman({ onTabChange }: AgendaPengumumanProps) {
  const [selectedAgenda, setSelectedAgenda] = useState<Agenda | null>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [agendaPage, setAgendaPage] = useState(0);

  const handleNextAgenda = () => {
    if ((agendaPage + 1) * 2 < AGENDA_DATA.length) {
      setAgendaPage(prev => prev + 1);
    }
  };

  const handlePrevAgenda = () => {
    if (agendaPage > 0) {
      setAgendaPage(prev => prev - 1);
    }
  };

  const displayedAgendas = AGENDA_DATA.slice(agendaPage * 2, (agendaPage + 1) * 2);

  // Styling helpers for announcement categories
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'PPDB':
        return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Akademik':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Kegiatan':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Column 1: Agenda Kegiatan */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Agenda Kegiatan</h2>
                  <div className="h-1 w-12 bg-amber-500 mt-2 rounded" />
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handlePrevAgenda}
                    disabled={agendaPage === 0}
                    className={`p-1.5 rounded-full border transition-colors ${
                      agendaPage === 0
                        ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                        : 'border-gray-300 text-gray-700 hover:bg-white'
                    }`}
                    id="btn-agenda-prev"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextAgenda}
                    disabled={(agendaPage + 1) * 2 >= AGENDA_DATA.length}
                    className={`p-1.5 rounded-full border transition-colors ${
                      (agendaPage + 1) * 2 >= AGENDA_DATA.length
                        ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                        : 'border-gray-300 text-gray-700 hover:bg-white'
                    }`}
                    id="btn-agenda-next"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onTabChange('berita')}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-1 pl-1"
                    id="btn-agenda-all"
                  >
                    <span>Lihat Semua</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Agendas List */}
              <div className="space-y-4">
                {displayedAgendas.map((agenda) => (
                  <motion.div
                    key={agenda.id}
                    layoutId={`agenda-card-${agenda.id}`}
                    onClick={() => setSelectedAgenda(agenda)}
                    className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-5 flex items-start space-x-5 cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {/* Date Block */}
                    <div className="bg-[#0B1E36] text-white rounded-lg p-3 text-center w-16 flex-shrink-0 flex flex-col justify-center shadow">
                      <span className="text-2xl font-extrabold tracking-tight leading-none">{agenda.day}</span>
                      <span className="text-[10px] font-bold tracking-wider uppercase text-amber-400 mt-1">{agenda.month}</span>
                    </div>

                    {/* Meta info & title */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 text-[11px] text-amber-600 font-bold tracking-wide uppercase mb-1">
                        <span>{agenda.category}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug hover:text-amber-600 transition-colors line-clamp-1">
                        {agenda.title}
                      </h3>
                      <div className="mt-2.5 space-y-1.5 text-xs text-slate-500 font-medium">
                        <div className="flex items-center space-x-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{agenda.time}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{agenda.location}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Pengumuman Terbaru */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Pengumuman Terbaru</h2>
                <div className="h-1 w-12 bg-amber-500 mt-2 rounded" />
              </div>
              <button
                onClick={() => onTabChange('berita')}
                className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-1"
                id="btn-announcement-all"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Announcements List */}
            <div className="space-y-4">
              {ANNOUNCEMENT_DATA.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedAnnouncement(item)}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-4.5 flex items-center justify-between cursor-pointer transition-all duration-200 hover:-translate-y-0.5 group"
                >
                  <div className="flex items-start space-x-4 min-w-0 flex-1">
                    <div className="bg-amber-50 p-2.5 rounded-lg text-amber-600 flex-shrink-0 mt-0.5">
                      <Bell className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-2.5 mb-1.5 flex-wrap gap-y-1">
                        <span className="text-[11px] font-medium text-slate-400">{item.date}</span>
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border uppercase tracking-wider ${getCategoryStyles(item.category)}`}>
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5 font-medium">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500 transition-colors ml-4 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Agenda Detail Modal */}
      <AnimatePresence>
        {selectedAgenda && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative border border-gray-150"
            >
              <div className="bg-[#0B1E36] text-white p-6 relative">
                <button
                  onClick={() => setSelectedAgenda(null)}
                  className="absolute top-4 right-4 text-slate-300 hover:text-white bg-white/10 p-1.5 rounded-full"
                  id="btn-close-agenda-modal"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="text-[10px] font-extrabold text-amber-400 tracking-wider uppercase bg-amber-400/20 px-2.5 py-1 rounded-md">
                  {selectedAgenda.category}
                </span>
                <h3 className="text-xl font-extrabold mt-3 leading-snug">{selectedAgenda.title}</h3>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-5 text-sm text-slate-600 font-medium">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span>{selectedAgenda.day} {selectedAgenda.month} 2024</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span>{selectedAgenda.time}</span>
                  </div>
                  <div className="col-span-2 flex items-center space-x-2 mt-1">
                    <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span className="text-xs">{selectedAgenda.location}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Deskripsi Kegiatan</h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {selectedAgenda.description}
                  </p>
                </div>

                <div className="pt-4 flex space-x-3 border-t border-gray-50">
                  <button className="flex-1 bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5">
                    <CalendarIcon className="w-3.5 h-3.5" />
                    <span>Tambahkan ke Kalender</span>
                  </button>
                  <button className="bg-gray-100 hover:bg-gray-200 text-slate-700 p-2.5 rounded-lg transition-colors flex items-center justify-center">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Announcement Detail Modal */}
      <AnimatePresence>
        {selectedAnnouncement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative border border-gray-150"
            >
              <div className="bg-[#0B1E36] text-white p-6 relative">
                <button
                  onClick={() => setSelectedAnnouncement(null)}
                  className="absolute top-4 right-4 text-slate-300 hover:text-white bg-white/10 p-1.5 rounded-full"
                  id="btn-close-ann-modal"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-md border uppercase tracking-wider bg-white/10 ${getCategoryStyles(selectedAnnouncement.category)}`}>
                    {selectedAnnouncement.category}
                  </span>
                  <span className="text-xs text-slate-300">{selectedAnnouncement.date}</span>
                </div>
                <h3 className="text-xl font-extrabold mt-3 leading-snug">{selectedAnnouncement.title}</h3>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Isi Pengumuman</h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {selectedAnnouncement.content}
                  </p>
                </div>

                {selectedAnnouncement.category === 'PPDB' && (
                  <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 mt-2">
                    <h5 className="text-xs font-bold text-rose-800 mb-1">Siap Mendaftar Sekarang?</h5>
                    <p className="text-[11px] text-rose-700 leading-normal mb-3 font-medium">
                      Proses pendaftaran online sangat mudah dan cepat. Siapkan kelengkapan berkas seperti Akta Kelahiran, Kartu Keluarga, dan Pas Foto terbaru.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedAnnouncement(null);
                        onTabChange('sejarah'); // or open PPDB
                      }}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-4 rounded-lg text-xs transition-colors"
                    >
                      Daftar PPDB Online
                    </button>
                  </div>
                )}

                <div className="pt-4 flex space-x-3 border-t border-gray-50">
                  <button
                    onClick={() => setSelectedAnnouncement(null)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-lg text-xs transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
