import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronRight, Award, Compass, Heart, Users, BookOpen, Star, HelpCircle, X, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { TEACHER_DATA, NEWS_DATA, FACILITY_DATA, ACHIEVEMENT_DATA, EXTRACURRICULAR_DATA } from '../data';
import { NewsArticle, Teacher, Facility } from '../types';

interface SubpagesProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onOpenPPDB: () => void;
}

export default function Subpages({ currentTab, onTabChange, onOpenPPDB }: SubpagesProps) {
  // Facility selected state
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Gallery Filter State
  const [galleryFilter, setGalleryFilter] = useState('Semua');

  // News Search / Filter State
  const [newsCategory, setNewsCategory] = useState('Semua');
  const [newsQuery, setNewsQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setContactSuccess(true);
    setContactName('');
    setContactEmail('');
    setContactSubject('');
    setContactMessage('');
    setTimeout(() => {
      setContactSuccess(false);
    }, 3000);
  };

  // Profile - Sejarah Singkat
  const renderSejarah = () => (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="relative h-64 rounded-2xl overflow-hidden bg-slate-100 shadow mb-8">
        <img
          src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1200"
          alt="Sejarah Sekolah"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <span className="bg-amber-500 text-[#0B1E36] text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider">SEJAK TAHUN 2008</span>
          <h2 className="text-2xl font-extrabold mt-2">Sejarah Singkat Perguruan</h2>
        </div>
      </div>

      <div className="text-xs text-slate-600 leading-relaxed font-medium space-y-4">
        <p>
          Perguruan Islam Jannatul Ma'wa didirikan pada tahun 2008 di bawah naungan Yayasan Bina Generasi Rabbani. Bermula dari sebuah majelis ta'lim dan halaqah tahfidz Qur'an kecil yang digagas oleh para asatidzah alumni Universitas Al-Azhar Kairo dan Universitas Islam Madinah, lembaga ini terus berkembang karena tingginya kepercayaan masyarakat.
        </p>
        <p>
          Pada tahun 2010, resmi dibuka jenjang Taman Kanak-Kanak Islam Terpadu (TKIT) dan Sekolah Dasar Islam Terpadu (SDIT). Melalui kurikulum yang mengintegrasikan ilmu syar'i dan sains modern secara holistik, Perguruan Islam Jannatul Ma'wa mendapat akreditasi A dalam waktu singkat.
        </p>
        <p>
          Seiring dengan meningkatnya kebutuhan jenjang kelanjutan, Yayasan mendirikan SMP Islam Terpadu pada tahun 2014, disusul dengan SMA Islam Terpadu pada tahun 2018 dengan fasilitas asrama (boarding school) representatif. Kini, Jannatul Ma'wa mendidik lebih dari 850 santri aktif dari berbagai penjuru daerah di Indonesia.
        </p>
      </div>
    </motion.div>
  );

  // Profile - Visi & Misi
  const renderVisiMisi = () => (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="bg-gradient-to-br from-[#0B1E36] to-slate-800 text-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-700">
        <span className="text-[10px] text-amber-400 font-extrabold tracking-wider uppercase block mb-2">VISI UTAMA</span>
        <h3 className="text-2xl font-extrabold tracking-tight leading-tight">
          "Menjadi lembaga pendidikan Islam unggulan yang mencetak generasi bertauhid kokoh, berakhlaq mulia, cerdas dalam sains, serta berkhidmat untuk umat."
        </h3>
      </div>

      <div className="grid md:grid-cols-2 gap-8 text-xs font-semibold">
        <div className="bg-slate-50 rounded-2xl p-6 border border-gray-100 space-y-4">
          <h4 className="text-sm font-extrabold text-[#0B1E36] border-b border-gray-200 pb-2">Misi Perguruan</h4>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Menanamkan aqidah shahihah berlandaskan Al-Qur'an dan Sunnah sesuai pemahaman salafus shalih.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Membimbing ibadah yang sesuai sunnah serta menumbuhkan akhlak karimah dalam keseharian.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Menyelenggarakan proses pembelajaran sains, matematika, dan bahasa asing terpadu dengan adab islami.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Melatih kemandirian, kedisiplinan, dan jiwa kepemimpinan melalui program kesiswaan dan asrama.</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 border border-gray-100 space-y-4">
          <h4 className="text-sm font-extrabold text-[#0B1E36] border-b border-gray-200 pb-2">Tujuan Pendidikan</h4>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Santri menghafal Al-Qur'an dengan standar tajwid murni minimal 3 Juz untuk tingkat SD, dan 10 Juz untuk tingkat SMA.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Lulusan memiliki penguasaan Bahasa Arab dasar dan Bahasa Inggris komunikatif harian.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Lulusan meraih nilai akademik tinggi dan mampu menembus Perguruan Tinggi Negeri (PTN) maupun universitas terkemuka di Timur Tengah.</span>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );

  // Profile - Struktur Organisasi
  const renderStruktur = () => (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 text-center">
      <div>
        <h3 className="text-xl font-extrabold text-slate-900">Struktur Organisasi Yayasan</h3>
        <p className="text-xs text-slate-400 mt-1 font-semibold">Periode Khidmat 2024 - 2028</p>
      </div>

      {/* Interactive Organizational Hierarchy */}
      <div className="max-w-xl mx-auto space-y-6 text-xs font-bold pt-4">
        {/* Level 1: Dewan Pembina */}
        <div className="bg-[#0B1E36] text-[#EAB308] p-4 rounded-xl shadow border border-slate-800 max-w-sm mx-auto">
          <span className="text-[10px] uppercase block tracking-wider opacity-80">Ketua Dewan Pembina</span>
          <span className="text-sm font-extrabold text-white mt-1 block">KH. Ahmad Syahroni, Lc., MA</span>
        </div>

        <div className="w-0.5 h-6 bg-slate-300 mx-auto" />

        {/* Level 2: Ketua Yayasan */}
        <div className="bg-amber-500 text-[#0B1E36] p-4 rounded-xl shadow max-w-sm mx-auto">
          <span className="text-[10px] uppercase block tracking-wider opacity-80 font-extrabold">Ketua Yayasan Bina Rabbani</span>
          <span className="text-sm font-extrabold mt-1 block">Ust. Dr. Muhammad Idris, M.Pd.</span>
        </div>

        <div className="w-0.5 h-6 bg-slate-300 mx-auto" />

        {/* Level 3: Kepala Sekolah */}
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <div className="bg-slate-50 border border-gray-200 rounded-xl p-3.5 shadow-sm">
            <span className="text-[10px] text-slate-400 block font-bold">Direktur Pendidikan Terpadu</span>
            <span className="text-slate-800 block mt-1 text-xs">Ustzh. Aisyah Nur, S.Pd.I</span>
          </div>
          <div className="bg-slate-50 border border-gray-200 rounded-xl p-3.5 shadow-sm">
            <span className="text-[10px] text-slate-400 block font-bold">Kepala Penjaminan Mutu</span>
            <span className="text-slate-800 block mt-1 text-xs">Dr. Ridwan Al-Ghifari</span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  // Profile - Guru & Staf
  const renderGuru = () => (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {TEACHER_DATA.map((teacher) => (
          <div key={teacher.id} className="bg-slate-50 border border-gray-100 rounded-2xl p-5 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-white shadow-sm border border-gray-100 mb-4">
              <img
                src={teacher.imageUrl}
                alt={teacher.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="bg-amber-100 text-amber-800 text-[8px] font-extrabold px-2 py-0.5 rounded border border-amber-200 uppercase mb-2">
              {teacher.role}
            </span>
            <h4 className="text-xs font-bold text-slate-900">{teacher.name}</h4>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold">{teacher.education}</p>
            <div className="flex space-x-1 mt-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-3 h-3 ${i < Math.floor(teacher.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  // Akademik Pages (TK, SD, SMP, SMA)
  const renderAkademik = (level: string) => {
    const titles: Record<string, string> = {
      tk: 'TK Islam Terpadu (TKIT) Jannatul Ma\'wa',
      sd: 'SD Islam Terpadu (SDIT) Jannatul Ma\'wa',
      smp: 'SMP Islam Terpadu (SMPIT) Jannatul Ma\'wa',
      sma: 'SMA Islam Terpadu (SMAIT) Jannatul Ma\'wa'
    };

    const descriptions: Record<string, string> = {
      tk: 'Masa emas anak-anak diasuh dengan adab harian, pengenalan huruf hijaiyah, hafalan surah-surah pendek, dan motorik kreatif yang gembira.',
      sd: 'Pendidikan dasar yang kokoh mengintegrasikan kurikulum nasional kemendikbud dengan aqidah shahihah, tahfidz juz 30-29, dan sains dasar.',
      smp: 'Masa pra-remaja dibina secara intensif dalam kepemimpinan, kepramukaan islami, tahfidz mutqin minimal 5 Juz, dan sains olimpiade.',
      sma: 'Program persiapan masa depan, dengan asrama (boarding), penguasaan bahasa arab-inggris, sains komputasi, dan persiapan kampus unggulan.'
    };

    return (
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 text-slate-700">
        <div className="bg-[#0B1E36] text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
          <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-wider block mb-1">JENJANG AKADEMIK</span>
          <h3 className="text-lg font-extrabold">{titles[level]}</h3>
          <p className="text-xs text-slate-300 mt-2 font-medium leading-relaxed max-w-xl">
            {descriptions[level]}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 text-xs font-semibold">
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-3">
            <h4 className="text-sm font-extrabold text-[#0B1E36]">Program Unggulan</h4>
            <ul className="space-y-2 text-slate-600 pl-1">
              <li>• Halaqah Qur'an Harian</li>
              <li>• Arabic & English Intensive</li>
              <li>• Pembiasaan Adab & Doa</li>
              <li>• Mentoring Karakter</li>
            </ul>
          </div>
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-3">
            <h4 className="text-sm font-extrabold text-[#0B1E36]">Fasilitas Khusus</h4>
            <ul className="space-y-2 text-slate-600 pl-1">
              <li>• Lab Multimedia & Bahasa</li>
              <li>• Studio Kreatif</li>
              <li>• Klinik Kesehatan (UKS)</li>
              <li>• Lapangan Ramah Anak</li>
            </ul>
          </div>
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-extrabold text-[#0B1E36] mb-2">Ingin mendaftarkan Ananda?</h4>
              <p className="text-xs text-slate-500 font-medium">
                Pendaftaran siswa baru Gelombang 1 tahun ajaran 2024/2025 jenjang ini masih dibuka. Amankan kursi untuk calon pemimpin masa depan.
              </p>
            </div>
            <button
              onClick={onOpenPPDB}
              className="bg-[#EAB308] text-[#0B1E36] font-extrabold py-2 px-4 rounded-lg text-xs mt-4 hover:bg-amber-400 transition-colors w-full"
            >
              Mulai Pendaftaran Online
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  // Kesiswaan - OSIS / Organisasi
  const renderOsis = () => (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="bg-[#0B1E36] text-white rounded-2xl p-6 shadow-md">
        <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-wider block mb-1">ORGANISASI SISWA</span>
        <h3 className="text-lg font-extrabold">OSIS & Majelis Perwakilan Kelas</h3>
        <p className="text-xs text-slate-300 mt-2 font-medium leading-relaxed max-w-xl">
          Melatih kepemimpinan, kerja sama tim, manajerial organisasi, dan khidmat sosial berlandaskan adab islami yang luhur.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 text-xs font-semibold">
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-3">
          <h4 className="text-sm font-extrabold text-[#0B1E36]">Kegiatan Tahunan OSIS</h4>
          <ul className="space-y-2 text-slate-600">
            <li>• LDKS (Latihan Dasar Kepemimpinan Siswa)</li>
            <li>• Class Meeting Islami & Olahraga</li>
            <li>• Bakti Sosial & Penyaluran Zakat</li>
            <li>• Buletin Kreatif Siswa "Kalam Santri"</li>
          </ul>
        </div>
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-3">
          <h4 className="text-sm font-extrabold text-[#0B1E36]">Dewan Kepengurusan</h4>
          <ul className="space-y-2 text-slate-600">
            <li>• Ketua OSIS: Zulhan Al-Ghifari</li>
            <li>• Wakil Ketua: Raisa Nurhaliza</li>
            <li>• Pembina OSIS: Ust. Shalahuddin</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );

  // Berita Page (Search, Filter, List, Lightbox)
  const renderBeritaPage = () => {
    // Filter news based on state
    const filteredNews = NEWS_DATA.filter(article => {
      const matchCat = newsCategory === 'Semua' || article.category === newsCategory;
      const matchQuery = article.title.toLowerCase().includes(newsQuery.toLowerCase()) || article.content.toLowerCase().includes(newsQuery.toLowerCase());
      return matchCat && matchQuery;
    });

    return (
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        {/* Search Bar & Category filter */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between text-xs font-semibold">
          {/* Categories Tabs */}
          <div className="flex flex-wrap gap-2">
            {['Semua', 'Keislaman', 'Pendidikan'].map((cat) => (
              <button
                key={cat}
                onClick={() => setNewsCategory(cat)}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  newsCategory === cat
                    ? 'bg-[#0B1E36] text-white border-[#0B1E36]'
                    : 'bg-white text-slate-600 border-gray-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Query input */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Cari berita..."
              value={newsQuery}
              onChange={(e) => setNewsQuery(e.target.value)}
              className="w-full bg-white rounded-lg border border-gray-200 py-2 pl-3 pr-8 text-slate-800 placeholder-slate-400 outline-none focus:border-amber-500 font-medium"
            />
          </div>
        </div>

        {/* News Grid list */}
        {filteredNews.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredNews.map((article) => (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 cursor-pointer group flex flex-col h-[380px] transition-all duration-200 hover:-translate-y-1"
              >
                <div className="relative h-48 bg-slate-50 overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#0B1E36] text-[#EAB308] text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase border border-slate-800">
                    {article.category}
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold mb-1">{article.date}</span>
                    <h4 className="text-sm font-extrabold text-slate-900 line-clamp-2 leading-snug group-hover:text-amber-600 transition-colors">
                      {article.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 font-medium">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-amber-600 hover:text-amber-700 self-end mt-4">Baca Selengkapnya →</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-400 font-bold text-xs">
            <HelpCircle className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <span>Maaf, tidak ada artikel yang sesuai pencarian Anda.</span>
          </div>
        )}

        {/* Detailed Modal view */}
        {selectedArticle && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <div className="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative border border-gray-100 my-8">
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 text-white hover:text-white bg-black/40 hover:bg-black/60 p-1.5 rounded-full z-10 transition-colors"
                id="btn-close-subpage-news-modal"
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
            </div>
          </div>
        )}
      </motion.div>
    );
  };

  // Galeri Page (Filter & Lightbox)
  const renderGaleriPage = () => {
    // Categories
    const categories = ['Semua', 'Fasilitas', 'Kegiatan', 'Prestasi'];
    const filteredImages = FACILITY_DATA.filter(item => {
      if (galleryFilter === 'Semua') return true;
      if (galleryFilter === 'Fasilitas') return true; // match facilities
      return false;
    });

    return (
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        {/* Gallery Filter buttons */}
        <div className="flex flex-wrap gap-2 bg-slate-50 p-4 rounded-2xl border border-gray-100 text-xs font-semibold">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setGalleryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                galleryFilter === cat
                  ? 'bg-[#0B1E36] text-white border-[#0B1E36]'
                  : 'bg-white text-slate-600 border-gray-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {FACILITY_DATA.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedFacility(item)}
              className="relative rounded-xl overflow-hidden h-40 bg-slate-100 group cursor-pointer shadow-sm border border-gray-100"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/65 transition-colors" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white text-left">
                <span className="text-[10px] text-amber-300 font-extrabold uppercase tracking-wider block">Fasilitas</span>
                <span className="text-xs font-bold block leading-snug mt-1">{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  // Kontak Page (Details, Contact Form, Mock Map)
  const renderKontakPage = () => (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-12 gap-8 text-slate-700">
      
      {/* Contact Details & Mock Map */}
      <div className="md:col-span-5 space-y-6">
        <div className="bg-slate-50 rounded-2xl p-6 border border-gray-100 space-y-4 text-xs font-semibold">
          <h4 className="text-sm font-extrabold text-[#0B1E36]">Kantor Sekretariat</h4>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-start space-x-2.5">
              <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>Jl. Pendidikan No. 12, Cibening, Setu, Bekasi, Jawa Barat 17320</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span>(021) 1234 5678 | WhatsApp: 0812-3456-7890</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span>info@jannatulmawa.sch.id</span>
            </li>
          </ul>
        </div>

        {/* High fidelity interactive Mock Map */}
        <div className="bg-slate-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm relative h-64 flex flex-col justify-center items-center text-center p-4">
          <div className="absolute inset-0 bg-cover bg-center opacity-40 filter blur-[1px]" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800')` }} />
          <div className="relative z-10 space-y-3 flex flex-col items-center">
            <div className="bg-amber-500 text-[#0B1E36] p-3 rounded-full shadow-md animate-bounce">
              <MapPin className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="block text-xs font-bold text-slate-800">Cibening, Setu, Bekasi</span>
              <span className="block text-[10px] text-slate-400 font-bold mt-0.5">MOCK GOOGLE MAP INTEGRATION</span>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0B1E36] text-white font-bold py-2 px-4 rounded-lg text-[10px] hover:bg-slate-800 transition-colors"
            >
              Buka Google Maps
            </a>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="md:col-span-7 bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
        <h4 className="text-base font-extrabold text-slate-900 mb-2">Kirim Pesan Langsung</h4>
        <p className="text-xs text-slate-500 font-semibold mb-6">Pertanyaan seputar akademik, PPDB, atau masukan sila isi form di bawah ini.</p>

        {contactSuccess ? (
          <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl p-8 text-center animate-pulse">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 fill-current mx-auto mb-2" />
            <h4 className="text-sm font-extrabold">Alhamdulillah, Pesan Terkirim!</h4>
            <p className="text-xs mt-1">Kami akan membalas via email atau WhatsApp secepatnya.</p>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-semibold">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-600 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Nama Anda"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-1">Alamat Email</label>
                <input
                  type="email"
                  required
                  placeholder="email@anda.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-600 mb-1">Subjek</label>
              <input
                type="text"
                placeholder="Contoh: Info PPDB Sma"
                value={contactSubject}
                onChange={(e) => setContactSubject(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-slate-600 mb-1">Isi Pesan</label>
              <textarea
                required
                rows={4}
                placeholder="Tulis pesan lengkap Anda..."
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
              />
            </div>

            <button
              type="submit"
              className="bg-[#0B1E36] hover:bg-slate-800 text-white font-extrabold py-3 px-6 rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5 w-full sm:w-auto"
              id="btn-submit-contact"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Pesan</span>
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );

  // Router dispatcher
  const renderContent = () => {
    switch (currentTab) {
      case 'sejarah':
        return renderSejarah();
      case 'visi-misi':
        return renderVisiMisi();
      case 'struktur':
        return renderStruktur();
      case 'guru':
        return renderGuru();
      case 'tk':
      case 'sd':
      case 'smp':
      case 'sma':
        return renderAkademik(currentTab);
      case 'osis':
        return renderOsis();
      case 'berita':
        return renderBeritaPage();
      case 'galeri':
        return renderGaleriPage();
      case 'kontak':
        return renderKontakPage();
      default:
        return null;
    }
  };

  const getBreadcrumbTitle = () => {
    switch (currentTab) {
      case 'sejarah':
        return 'Sejarah Singkat';
      case 'visi-misi':
        return 'Visi & Misi';
      case 'struktur':
        return 'Struktur Organisasi';
      case 'guru':
        return 'Asatidzah & Guru';
      case 'tk':
        return 'TK Islam Terpadu';
      case 'sd':
        return 'SD Islam Terpadu';
      case 'smp':
        return 'SMP Islam Terpadu';
      case 'sma':
        return 'SMA Islam Terpadu';
      case 'osis':
        return 'Organisasi Siswa';
      case 'berita':
        return 'Artikel & Berita';
      case 'galeri':
        return 'Galeri Sekolah';
      case 'kontak':
        return 'Hubungi Kami';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white min-h-[500px] py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-5 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0B1E36] tracking-tight">{getBreadcrumbTitle()}</h1>
            <div className="h-1 w-12 bg-[#EAB308] mt-2 rounded" />
          </div>
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 mt-3 sm:mt-0">
            <button onClick={() => onTabChange('beranda')} className="hover:text-amber-500">Beranda</button>
            <span>/</span>
            <span className="text-[#0B1E36]">{getBreadcrumbTitle()}</span>
          </div>
        </div>

        {renderContent()}
      </div>
    </div>
  );
}
