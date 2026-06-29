import React, { useState } from 'react';
import { BookOpen, Music, Compass, Trophy, Target, PenTool, Cpu, Mic, ArrowRight, X, Calendar, User, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EXTRACURRICULAR_DATA } from '../data';
import { Extracurricular } from '../types';

interface EkstrakurikulerProps {
  onTabChange: (tab: string) => void;
}

export default function Ekstrakurikuler({ onTabChange }: EkstrakurikulerProps) {
  const [selectedEkskul, setSelectedEkskul] = useState<Extracurricular | null>(null);
  const [registeredEkskuls, setRegisteredEkskuls] = useState<string[]>([]);
  const [regSuccess, setRegSuccess] = useState(false);

  // Icon string to lucide component map
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return BookOpen;
      case 'Music':
        return Music;
      case 'Compass':
        return Compass;
      case 'Trophy':
        return Trophy;
      case 'Target':
        return Target;
      case 'PenTool':
        return PenTool;
      case 'Cpu':
        return Cpu;
      case 'Mic':
        return Mic;
      default:
        return BookOpen;
    }
  };

  const handleRegister = (id: string) => {
    if (registeredEkskuls.includes(id)) return;
    setRegisteredEkskuls((prev) => [...prev, id]);
    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
    }, 1500);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center justify-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Kegiatan Ekstrakurikuler</h2>
          <p className="text-xs text-slate-500 mt-1.5 font-semibold max-w-xl">
            Wadah penyaluran minat, bakat, kreativitas, dan pengembangan jasmani serta kepemimpinan yang berakhlak mulia.
          </p>
          <div className="h-1 w-12 bg-amber-500 mt-3 rounded" />
        </div>

        {/* Extracurriculars Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5">
          {EXTRACURRICULAR_DATA.map((ekskul, idx) => {
            const IconComponent = getIcon(ekskul.icon);
            const isRegistered = registeredEkskuls.includes(ekskul.id);

            return (
              <motion.div
                key={ekskul.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() => setSelectedEkskul(ekskul)}
                className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col items-center text-center cursor-pointer hover:bg-amber-50/50 hover:border-amber-300 group transition-all duration-200 hover:-translate-y-1"
              >
                {/* Round Icon Wrapper */}
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-[#0B1E36] shadow-sm border border-slate-100 group-hover:bg-[#0B1E36] group-hover:text-white transition-all duration-300">
                  <IconComponent className="w-6 h-6 stroke-[1.8]" />
                </div>
                <h3 className="text-xs font-bold text-slate-800 mt-3 group-hover:text-amber-700 transition-colors leading-tight">
                  {ekskul.name}
                </h3>
                {isRegistered && (
                  <span className="mt-1.5 bg-emerald-100 text-emerald-800 text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase">
                    Terdaftar
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Extracurricular Detail Modal */}
      <AnimatePresence>
        {selectedEkskul && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl relative border border-gray-150"
            >
              <button
                onClick={() => setSelectedEkskul(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-gray-100 p-1.5 rounded-full z-10 transition-colors"
                id="btn-close-ekskul-modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 space-y-5 text-slate-700">
                <div className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                    {React.createElement(getIcon(selectedEkskul.icon), { className: 'w-6 h-6 stroke-[2]' })}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">{selectedEkskul.name}</h3>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ekskul Unggulan</span>
                  </div>
                </div>

                {regSuccess ? (
                  <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl p-6 text-center animate-pulse">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 fill-current mx-auto mb-2" />
                    <h4 className="text-sm font-bold">Pendaftaran Berhasil!</h4>
                    <p className="text-xs mt-1">Akun santri didaftarkan ke ekskul {selectedEkskul.name}.</p>
                  </div>
                ) : (
                  <>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Deskripsi Kegiatan</h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                        {selectedEkskul.description}
                      </p>
                    </div>

                    <div className="space-y-2 text-xs font-semibold">
                      <div className="flex items-center space-x-2 text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <Calendar className="w-4 h-4 text-amber-500" />
                        <span>Jadwal: {selectedEkskul.schedule}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <User className="w-4 h-4 text-amber-500" />
                        <span>Pembina: {selectedEkskul.coach}</span>
                      </div>
                    </div>
                  </>
                )}

                <div className="pt-4 border-t border-gray-50 flex space-x-2">
                  <button
                    onClick={() => setSelectedEkskul(null)}
                    className="flex-1 bg-white hover:bg-gray-100 border border-gray-200 text-slate-600 font-bold py-2.5 rounded-lg text-xs transition-colors"
                  >
                    Tutup
                  </button>
                  {!registeredEkskuls.includes(selectedEkskul.id) && !regSuccess && (
                    <button
                      onClick={() => handleRegister(selectedEkskul.id)}
                      className="flex-1 bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg text-xs transition-colors"
                      id="btn-register-ekskul-modal"
                    >
                      Daftar Ekskul Ini
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
