import React, { useState } from 'react';
import { Star, Award, GraduationCap, ChevronRight, ArrowRight, X, Clock, Users, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TEACHER_DATA } from '../data';
import { Teacher } from '../types';

interface GuruTeladanProps {
  onTabChange: (tab: string) => void;
}

export default function GuruTeladan({ onTabChange }: GuruTeladanProps) {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  // Render yellow stars based on rating
  const renderStars = (rating: number) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < floor
              ? 'text-amber-400 fill-amber-400'
              : 'text-gray-200'
          }`}
        />
      );
    }
    return <div className="flex space-x-0.5">{stars}</div>;
  };

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Guru Teladan Kami</h2>
            <p className="text-xs text-slate-500 mt-1 font-semibold">Diasuh langsung oleh asatidzah yang kompeten, bersertifikat, dan ikhlas berkhidmat</p>
            <div className="h-1 w-12 bg-amber-500 mt-3 rounded" />
          </div>
          <button
            onClick={() => onTabChange('guru')}
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-1"
            id="btn-guru-view-all"
          >
            <span>Lihat Semua Guru</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Teachers Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {TEACHER_DATA.map((teacher, idx) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 p-6 flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-6 hover:-translate-y-0.5 transition-all duration-200"
            >
              {/* Photo */}
              <div className="w-36 h-44 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 relative shadow-sm border border-gray-100">
                <img
                  src={teacher.imageUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>

              {/* Bio Details */}
              <div className="flex-1 flex flex-col justify-between h-full text-center sm:text-left">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-y-1.5">
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {teacher.name}
                    </h3>
                    <span className="self-center sm:self-auto bg-amber-100 text-amber-800 text-[9px] font-extrabold px-2.5 py-0.5 rounded border border-amber-200 tracking-wider uppercase">
                      {teacher.role}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed font-medium">
                    {teacher.bio}
                  </p>
                </div>

                {/* Performance Stats */}
                <div className="grid grid-cols-3 gap-3 my-4 border-y border-gray-50 py-3.5">
                  <div className="text-center">
                    <span className="block text-amber-600 font-extrabold text-sm">{teacher.experienceYears}+</span>
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">Tahun Mengajar</span>
                  </div>
                  <div className="text-center border-x border-gray-100">
                    <span className="block text-amber-600 font-extrabold text-sm">{teacher.studentsGuided}+</span>
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">Santri Dibimbing</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-amber-600 font-extrabold text-sm flex items-center justify-center space-x-1">
                      <span>{teacher.rating}</span>
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    </span>
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">Rating Santri</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedTeacher(teacher)}
                  className="bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-lg text-xs transition-colors flex items-center justify-center space-x-1 w-full"
                  id={`btn-view-profile-${teacher.id}`}
                >
                  <span>Lihat Profil</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Teacher Profile Detail Modal */}
      <AnimatePresence>
        {selectedTeacher && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative border border-gray-150"
            >
              <button
                onClick={() => setSelectedTeacher(null)}
                className="absolute top-4 right-4 text-slate-300 hover:text-white bg-slate-800/80 p-1.5 rounded-full z-10 transition-colors"
                id="btn-close-teacher-modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 md:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 border-b border-gray-100 pb-6">
                  {/* Avatar */}
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 border border-gray-100 flex-shrink-0">
                    <img
                      src={selectedTeacher.imageUrl}
                      alt={selectedTeacher.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Name and Designation */}
                  <div className="text-center sm:text-left">
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-amber-200 tracking-wider uppercase">
                      {selectedTeacher.role}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-2">{selectedTeacher.name}</h3>
                    <div className="flex items-center justify-center sm:justify-start space-x-2 mt-2">
                      {renderStars(selectedTeacher.rating)}
                      <span className="text-xs text-slate-500 font-bold">({selectedTeacher.rating} / 5.0)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-slate-700">
                  {/* Biodata info */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                      <Clock className="w-4 h-4 text-amber-500" />
                      <span>Biografi Singkat</span>
                    </h4>
                    <p className="text-slate-600 leading-relaxed text-xs font-medium bg-slate-50 p-3.5 rounded-xl border border-gray-100">
                      {selectedTeacher.bio}
                    </p>
                  </div>

                  {/* Education info */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                      <GraduationCap className="w-4 h-4 text-amber-500" />
                      <span>Riwayat Pendidikan</span>
                    </h4>
                    <p className="text-xs text-slate-700 font-semibold pl-1">
                      {selectedTeacher.education}
                    </p>
                  </div>

                  {/* Subjects taught */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                      <BookOpen className="w-4 h-4 text-amber-500" />
                      <span>Mata Pelajaran & Halaqah</span>
                    </h4>
                    <div className="flex flex-wrap gap-2 pl-1">
                      {selectedTeacher.subjects.map((sub, i) => (
                        <span key={i} className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stats in Modal footer */}
                <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span>Mendidik aktif di seluruh kelas</span>
                  </span>
                  <button
                    onClick={() => setSelectedTeacher(null)}
                    className="bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-lg text-xs transition-colors"
                  >
                    Tutup Profil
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
