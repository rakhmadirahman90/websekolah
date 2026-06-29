import React from 'react';
import { ArrowRight, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PPDBBannerProps {
  onOpenPPDB: () => void;
  onOpenInfo: () => void;
}

export default function PPDBBanner({ onOpenPPDB, onOpenInfo }: PPDBBannerProps) {
  return (
    <section className="relative py-20 bg-[#0B1E36] overflow-hidden text-white">
      {/* Decorative SVG backgrounds */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path d="M0 80 Q 25 50 50 80 T 100 80" stroke="white" strokeWidth="0.5" />
          <path d="M0 60 Q 35 20 70 60 T 100 60" stroke="white" strokeWidth="0.5" />
          <path d="M0 40 Q 45 70 80 40 T 100 40" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider border border-amber-500/30">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Pendaftaran Gelombang 1 Dibuka</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
            Bergabunglah Bersama Kami!
          </h2>
          
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
            Wujudkan masa depan cerah putra-putri Anda yang cerdas, taat, dan berakhlak mulia bersama Perguruan Islam Jannatul Ma'wa.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={onOpenPPDB}
              className="bg-[#EAB308] text-[#0B1E36] font-extrabold px-7 py-4 rounded-xl shadow-xl hover:bg-amber-400 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm flex items-center space-x-2"
              id="btn-ppdb-banner-register"
            >
              <span>Daftar Sekarang</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              onClick={onOpenInfo}
              className="bg-transparent hover:bg-white/10 text-white font-semibold px-6 py-4 rounded-xl border border-white/20 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm flex items-center space-x-2"
              id="btn-ppdb-banner-info"
            >
              <FileText className="w-4 h-4" />
              <span>Informasi PPDB</span>
            </button>
          </div>

          <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 max-w-lg mx-auto text-xs text-slate-300 font-medium">
            <div className="flex items-center justify-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Sistem Online Praktis</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Ujian Seleksi Terukur</span>
            </div>
            <div className="flex items-center justify-center space-x-2 col-span-2 sm:col-span-1">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Bantuan Admin 24/7</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
