import React, { useState } from 'react';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Clock, Send, ArrowUp, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  onTabChange: (tab: string) => void;
  onOpenPPDB: () => void;
}

export default function Footer({ onTabChange, onOpenPPDB }: FooterProps) {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setEmail('');
    setTimeout(() => {
      setSuccess(false);
    }, 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#081525] text-white pt-16 pb-8 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & Socials */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('beranda')}>
              <div className="bg-[#EAB308] p-1.5 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#0B1E36]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="text-[10px] tracking-widest text-[#EAB308] font-bold block">PERGURUAN ISLAM</span>
                <span className="text-sm font-extrabold tracking-tight text-white block">JANNATUL MA'WA</span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Perguruan Islam Jannatul Ma'wa berkomitmen menyelenggarakan pendidikan Islam Terpadu yang berakar pada aqidah yang salimah, ibadah yang shahihah, serta akhlak karimah.
            </p>

            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-[#EAB308] hover:text-[#0B1E36] transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-[#EAB308] hover:text-[#0B1E36] transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-[#EAB308] hover:text-[#0B1E36] transition-colors" aria-label="Youtube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-[#EAB308] hover:text-[#0B1E36] transition-colors" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Link Cepat (Quick Links) */}
          <div>
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-5 pb-1 border-b border-slate-800">
              Link Cepat
            </h3>
            <ul className="space-y-2 text-xs font-semibold text-slate-400">
              <li>
                <button onClick={() => onTabChange('beranda')} className="hover:text-[#EAB308] transition-colors flex items-center space-x-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>Beranda</span>
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('visi-misi')} className="hover:text-[#EAB308] transition-colors flex items-center space-x-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>Profil & Visi Misi</span>
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('smp')} className="hover:text-[#EAB308] transition-colors flex items-center space-x-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>Akademik Terpadu</span>
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('ekstrakurikuler')} className="hover:text-[#EAB308] transition-colors flex items-center space-x-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>Kesiswaan & Ekskul</span>
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('berita')} className="hover:text-[#EAB308] transition-colors flex items-center space-x-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>Berita & Kajian</span>
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('galeri')} className="hover:text-[#EAB308] transition-colors flex items-center space-x-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>Galeri Fasilitas</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenPPDB} className="hover:text-[#EAB308] transition-colors flex items-center space-x-1.5 text-amber-400 font-bold">
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>Pendaftaran Online</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Kontak Kami & Jam Kerja */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-4 pb-1 border-b border-slate-800">
                Kontak Kami
              </h3>
              <ul className="space-y-2.5 text-xs font-semibold text-slate-400">
                <li className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-[#EAB308] flex-shrink-0 mt-0.5" />
                  <span>Jl. Pendidikan No. 12, Cibening, Setu, Bekasi 17320</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-[#EAB308] flex-shrink-0" />
                  <span>(021) 1234 5678</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-[#EAB308] flex-shrink-0" />
                  <span>info@jannatulmawa.sch.id</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Jam Operasional</span>
              </h4>
              <p className="text-[11px] text-slate-400 font-medium">
                Senin - Jumat : 07.00 - 15.30 WIB<br />
                Sabtu : 07.00 - 12.00 WIB
              </p>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-5 pb-1 border-b border-slate-800">
              Newsletter
            </h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed mb-4">
              Dapatkan informasi terbaru seputar kegiatan sekolah, beasiswa, kajian bulanan, dan tips parenting Islami langsung ke email Anda.
            </p>

            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                required
                placeholder="Masukkan email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 pl-3 pr-12 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="absolute top-1 right-1 bg-[#EAB308] text-[#0B1E36] p-1.5 rounded-md hover:bg-amber-400 transition-colors"
                aria-label="Kirim"
                id="btn-footer-newsletter-submit"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-500/20 text-emerald-300 text-[10px] p-2 rounded border border-emerald-500/30 mt-3 font-semibold flex items-center space-x-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Pendaftaran newsletter berhasil!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-y-4">
          <p className="text-[10px] text-slate-500 font-bold">
            © 2026 Perguruan Islam Jannatul Ma'wa. All Rights Reserved.
          </p>
          <div className="flex space-x-4 text-[10px] text-slate-500 font-bold">
            <a href="#" className="hover:text-amber-500 transition-colors">Kebijakan Privasi</a>
            <span>|</span>
            <a href="#" className="hover:text-amber-500 transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>

      {/* Floating Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute right-6 bottom-6 bg-[#EAB308] text-[#0B1E36] p-2.5 rounded-full hover:bg-amber-400 transition-transform shadow-lg hover:scale-105 active:scale-95 cursor-pointer z-35"
        aria-label="Scroll ke atas"
        id="btn-scroll-to-top"
      >
        <ArrowUp className="w-4 h-4 stroke-[3]" />
      </button>
    </footer>
  );
}
