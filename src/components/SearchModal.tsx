import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, FileText, Calendar, User, Award, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AGENDA_DATA, ANNOUNCEMENT_DATA, ACHIEVEMENT_DATA, TEACHER_DATA, NEWS_DATA, FACILITY_DATA } from '../data';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tabId: string) => void;
}

interface SearchResult {
  id: string;
  title: string;
  category: string;
  type: 'Agenda' | 'Pengumuman' | 'Prestasi' | 'Guru' | 'Berita' | 'Fasilitas';
  tabId: string;
}

export default function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const matches: SearchResult[] = [];

    // Search Agendas
    AGENDA_DATA.forEach(item => {
      if (item.title.toLowerCase().includes(lowerQuery) || item.description.toLowerCase().includes(lowerQuery)) {
        matches.push({ id: item.id, title: item.title, category: item.category, type: 'Agenda', tabId: 'berita' });
      }
    });

    // Search Announcements
    ANNOUNCEMENT_DATA.forEach(item => {
      if (item.title.toLowerCase().includes(lowerQuery) || item.content.toLowerCase().includes(lowerQuery)) {
        matches.push({ id: item.id, title: item.title, category: item.category, type: 'Pengumuman', tabId: 'berita' });
      }
    });

    // Search Achievements
    ACHIEVEMENT_DATA.forEach(item => {
      if (item.title.toLowerCase().includes(lowerQuery) || item.description.toLowerCase().includes(lowerQuery)) {
        matches.push({ id: item.id, title: item.title, category: item.category, type: 'Prestasi', tabId: 'prestasi' });
      }
    });

    // Search Teachers
    TEACHER_DATA.forEach(item => {
      if (item.name.toLowerCase().includes(lowerQuery) || item.bio.toLowerCase().includes(lowerQuery)) {
        matches.push({ id: item.id, title: item.name, category: item.role, type: 'Guru', tabId: 'guru' });
      }
    });

    // Search News
    NEWS_DATA.forEach(item => {
      if (item.title.toLowerCase().includes(lowerQuery) || item.content.toLowerCase().includes(lowerQuery)) {
        matches.push({ id: item.id, title: item.title, category: item.category, type: 'Berita', tabId: 'berita' });
      }
    });

    // Search Facilities
    FACILITY_DATA.forEach(item => {
      if (item.name.toLowerCase().includes(lowerQuery) || item.description.toLowerCase().includes(lowerQuery)) {
        matches.push({ id: item.id, title: item.name, category: 'Fasilitas', type: 'Fasilitas', tabId: 'galeri' });
      }
    });

    setResults(matches);
  }, [query]);

  const handleResultClick = (tabId: string) => {
    onNavigate(tabId);
    onClose();
    setQuery('');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'Agenda':
        return Calendar;
      case 'Guru':
        return User;
      case 'Prestasi':
        return Award;
      default:
        return FileText;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-start justify-center p-4 bg-black/60 backdrop-blur-sm pt-20">
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative border border-gray-150"
          >
            {/* Search Input Bar */}
            <div className="flex items-center border-b border-gray-200 px-4 py-3.5 bg-slate-50">
              <Search className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Cari berita, guru, kesiswaan, atau pengumuman..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none font-medium"
              />
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 ml-3 bg-gray-200/50 p-1 rounded-full"
                id="btn-close-search-modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results Grid */}
            <div className="max-h-96 overflow-y-auto p-4 space-y-2">
              {query ? (
                results.length > 0 ? (
                  results.map((result) => {
                    const Icon = getIcon(result.type);
                    return (
                      <div
                        key={`${result.type}-${result.id}`}
                        onClick={() => handleResultClick(result.tabId)}
                        className="bg-slate-50 hover:bg-amber-50 rounded-xl p-3.5 flex items-center justify-between cursor-pointer border border-transparent hover:border-amber-200 transition-all duration-150"
                      >
                        <div className="flex items-center space-x-3.5 min-w-0">
                          <div className="bg-white p-2 rounded-lg text-[#0B1E36] shadow-sm flex-shrink-0">
                            <Icon className="w-4.5 h-4.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center space-x-2">
                              <span className="text-[10px] font-extrabold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/50 uppercase tracking-wider">{result.type}</span>
                              <span className="text-[10px] text-slate-400 font-bold uppercase">{result.category}</span>
                            </div>
                            <h4 className="text-xs font-bold text-slate-800 mt-1 line-clamp-1">
                              {result.title}
                            </h4>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-10 text-slate-400">
                    <HelpCircle className="w-10 h-10 mx-auto mb-2 text-slate-300" />
                    <p className="text-xs font-bold">Pencarian tidak ditemukan</p>
                    <p className="text-[10px] mt-1">Coba gunakan kata kunci lain (misal: "tahfidz", "ppdb", "ust").</p>
                  </div>
                )
              ) : (
                <div className="text-slate-400 text-xs py-8 text-center font-bold">
                  <span>Ketikkan kata kunci untuk memulai pencarian...</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
