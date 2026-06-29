import React, { useState, useEffect } from 'react';
import { X, Check, Clipboard, Printer, Sparkles, ChevronRight, ChevronLeft, Calendar, User, FileText, Smartphone, Search, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PPDBModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PPDBModal({ isOpen, onClose }: PPDBModalProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [regNumber, setRegNumber] = useState('');

  // Form Fields State
  const [jenjang, setJenjang] = useState('SMP Islam Terpadu');
  const [namaLengkap, setNamaLengkap] = useState('');
  const [nik, setNik] = useState('');
  const [tempatLahir, setTempatLahir] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [gender, setGender] = useState('Laki-laki');
  const [namaAyah, setNamaAyah] = useState('');
  const [namaIbu, setNamaIbu] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sekolahAsal, setSekolahAsal] = useState('');

  // Lookup & Mode States
  const [modalMode, setModalMode] = useState<'daftar' | 'cek-status'>('daftar');
  const [searchQuery, setSearchQuery] = useState('');
  const [foundRegistration, setFoundRegistration] = useState<any>(null);
  const [searchError, setSearchError] = useState('');

  // Seed mock registrations into localStorage on mount
  useEffect(() => {
    const existing = localStorage.getItem('jannatul_mawa_ppdb');
    if (!existing) {
      const mockData = [
        {
          regNumber: 'PPDB-2024-SMP-9999',
          jenjang: 'SMP Islam Terpadu',
          namaLengkap: 'Zaky Mubarak',
          nik: '3216000000000001',
          tempatLahir: 'Bekasi',
          tanggalLahir: '2011-05-12',
          gender: 'Laki-laki',
          namaAyah: 'Ahmad Syakir',
          namaIbu: 'Siti Aminah',
          whatsapp: '081234567890',
          sekolahAsal: 'SDIT Jannatul Ma\'wa',
          submitDate: '12 April 2024',
          status: 'Jadwal Tes Wawancara'
        },
        {
          regNumber: 'PPDB-2024-SMA-8888',
          jenjang: 'SMA Islam Terpadu',
          namaLengkap: 'Fatimah Azzahra',
          nik: '3216000000000002',
          tempatLahir: 'Jakarta',
          tanggalLahir: '2008-09-24',
          gender: 'Perempuan',
          namaAyah: 'Dr. Ridwan',
          namaIbu: 'Aisyah',
          whatsapp: '081298765432',
          sekolahAsal: 'SMPIT Jannatul Ma\'wa',
          submitDate: '24 Mei 2024',
          status: 'Diterima'
        }
      ];
      localStorage.setItem('jannatul_mawa_ppdb', JSON.stringify(mockData));
    }
  }, []);

  const nextStep = () => {
    if (step < 4) setStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate a beautiful registration number
    const code = Math.floor(1000 + Math.random() * 9000);
    const jCode = jenjang.includes('TK') ? 'TK' : jenjang.includes('SD') ? 'SD' : jenjang.includes('SMP') ? 'SMP' : 'SMA';
    const generatedRegNumber = `PPDB-2024-${jCode}-${code}`;
    setRegNumber(generatedRegNumber);

    const newReg = {
      regNumber: generatedRegNumber,
      jenjang,
      namaLengkap,
      nik,
      tempatLahir,
      tanggalLahir,
      gender,
      namaAyah,
      namaIbu,
      whatsapp,
      sekolahAsal,
      submitDate: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      status: 'Sedang Diverifikasi'
    };

    try {
      const existing = localStorage.getItem('jannatul_mawa_ppdb');
      const list = existing ? JSON.parse(existing) : [];
      list.push(newReg);
      localStorage.setItem('jannatul_mawa_ppdb', JSON.stringify(list));
    } catch (err) {
      console.error(err);
    }

    setSubmitted(true);
  };

  const handleSearchStatus = () => {
    setSearchError('');
    setFoundRegistration(null);
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      setSearchError('Silakan masukkan nomor registrasi atau NIK.');
      return;
    }
    try {
      const existing = localStorage.getItem('jannatul_mawa_ppdb');
      const list = existing ? JSON.parse(existing) : [];
      const match = list.find(
        (item: any) =>
          item.regNumber.toLowerCase() === q ||
          item.nik === q
      );
      if (match) {
        setFoundRegistration(match);
      } else {
        setSearchError('Data tidak ditemukan. Silakan periksa kembali nomor registrasi atau NIK yang diinput.');
      }
    } catch (err) {
      console.error(err);
      setSearchError('Gagal memuat data dari penyimpanan.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const resetForm = () => {
    setStep(1);
    setSubmitted(false);
    setNamaLengkap('');
    setNik('');
    setTempatLahir('');
    setTanggalLahir('');
    setNamaAyah('');
    setNamaIbu('');
    setWhatsapp('');
    setSekolahAsal('');
    setModalMode('daftar');
    setSearchQuery('');
    setFoundRegistration(null);
    setSearchError('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl relative border border-gray-100 my-8"
          >
            {/* Header */}
            <div className="bg-[#0B1E36] text-white p-5 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="bg-amber-500 text-[#0B1E36] p-1.5 rounded-lg">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">PPDB Online Perguruan Islam Jannatul Ma'wa</h3>
                  <span className="text-[10px] text-slate-300 font-medium">Tahun Pelajaran 2024/2025</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full"
                id="btn-close-ppdb-modal"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Content wrapper */}
            <div className="p-6 md:p-8">
              {!submitted && (
                <div className="flex bg-slate-100 p-1 rounded-xl border border-gray-200 mb-6">
                  <button
                    type="button"
                    onClick={() => setModalMode('daftar')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      modalMode === 'daftar'
                        ? 'bg-white text-[#0B1E36] shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Pendaftaran Baru
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode('cek-status')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      modalMode === 'cek-status'
                        ? 'bg-white text-[#0B1E36] shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Cek Status Pendaftaran
                  </button>
                </div>
              )}

              {!submitted ? (
                modalMode === 'daftar' ? (
                  <>
                    {/* Step indicators */}
                    <div className="flex items-center justify-between mb-8 max-w-md mx-auto">
                      {[1, 2, 3, 4].map((s) => (
                        <div key={s} className="flex items-center flex-1 last:flex-none">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-colors ${
                              step === s
                                ? 'bg-[#0B1E36] text-amber-400 border-[#0B1E36]'
                                : step > s
                                ? 'bg-emerald-500 text-white border-emerald-500'
                                : 'bg-white text-gray-400 border-gray-200'
                            }`}
                          >
                            {step > s ? <Check className="w-4 h-4" /> : s}
                          </div>
                          {s < 4 && (
                            <div
                              className={`h-0.5 flex-1 mx-2 ${
                                step > s ? 'bg-emerald-500' : 'bg-gray-200'
                              }`}
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Forms */}
                    <form onSubmit={handleSubmit} className="space-y-5 text-slate-700">
                    
                    {/* STEP 1: PILIHAN JENJANG & DATA DIRI */}
                    {step === 1 && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                        <h4 className="text-sm font-bold text-slate-800 border-b border-gray-100 pb-2 flex items-center space-x-1.5">
                          <FileText className="w-4 h-4 text-amber-500" />
                          <span>Pilihan Jenjang & Data Calon Santri</span>
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                          <div>
                            <label className="block text-slate-600 mb-1">Pilih Jenjang Sekolah</label>
                            <select
                              value={jenjang}
                              onChange={(e) => setJenjang(e.target.value)}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2.5 rounded-lg outline-none focus:border-amber-500 font-medium"
                            >
                              <option value="TK Islam Terpadu">TK Islam Terpadu (TKIT)</option>
                              <option value="SD Islam Terpadu">SD Islam Terpadu (SDIT)</option>
                              <option value="SMP Islam Terpadu">SMP Islam Terpadu (SMPIT)</option>
                              <option value="SMA Islam Terpadu">SMA Islam Terpadu (SMAIT)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-slate-600 mb-1">Nama Lengkap Sesuai Akta</label>
                            <input
                              type="text"
                              required
                              placeholder="Masukkan nama lengkap"
                              value={namaLengkap}
                              onChange={(e) => setNamaLengkap(e.target.value)}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-600 mb-1">NIK Calon Santri</label>
                            <input
                              type="text"
                              required
                              placeholder="16 Digit NIK"
                              maxLength={16}
                              value={nik}
                              onChange={(e) => setNik(e.target.value.replace(/\D/g, ''))}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-600 mb-1">Jenis Kelamin</label>
                            <div className="flex space-x-4 mt-2 font-medium text-xs">
                              <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                  type="radio"
                                  checked={gender === 'Laki-laki'}
                                  onChange={() => setGender('Laki-laki')}
                                  className="text-amber-500 focus:ring-0"
                                />
                                <span>Laki-laki</span>
                              </label>
                              <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                  type="radio"
                                  checked={gender === 'Perempuan'}
                                  onChange={() => setGender('Perempuan')}
                                  className="text-amber-500 focus:ring-0"
                                />
                                <span>Perempuan</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <label className="block text-slate-600 mb-1">Tempat Lahir</label>
                            <input
                              type="text"
                              required
                              placeholder="Kota tempat lahir"
                              value={tempatLahir}
                              onChange={(e) => setTempatLahir(e.target.value)}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-600 mb-1">Tanggal Lahir</label>
                            <input
                              type="date"
                              required
                              value={tanggalLahir}
                              onChange={(e) => setTanggalLahir(e.target.value)}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: DATA ORANG TUA */}
                    {step === 2 && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                        <h4 className="text-sm font-bold text-slate-800 border-b border-gray-100 pb-2 flex items-center space-x-1.5">
                          <User className="w-4 h-4 text-amber-500" />
                          <span>Data Orang Tua / Wali</span>
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                          <div>
                            <label className="block text-slate-600 mb-1">Nama Lengkap Ayah Kandung</label>
                            <input
                              type="text"
                              required
                              placeholder="Nama lengkap ayah"
                              value={namaAyah}
                              onChange={(e) => setNamaAyah(e.target.value)}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-600 mb-1">Nama Lengkap Ibu Kandung</label>
                            <input
                              type="text"
                              required
                              placeholder="Nama lengkap ibu"
                              value={namaIbu}
                              onChange={(e) => setNamaIbu(e.target.value)}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-600 mb-1">Nomor WhatsApp Aktif</label>
                            <div className="relative">
                              <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                              <input
                                type="tel"
                                required
                                placeholder="Contoh: 0812345678"
                                value={whatsapp}
                                onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ''))}
                                className="w-full bg-slate-50 border border-gray-200 pl-9 pr-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                              />
                            </div>
                            <span className="text-[10px] text-slate-400 mt-1 block">Wajib aktif untuk menerima bukti kelulusan.</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: SEKOLAH ASAL & DOKUMEN */}
                    {step === 3 && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                        <h4 className="text-sm font-bold text-slate-800 border-b border-gray-100 pb-2 flex items-center space-x-1.5">
                          <Calendar className="w-4 h-4 text-amber-500" />
                          <span>Riwayat Sekolah & Berkas Penunjang</span>
                        </h4>

                        <div className="space-y-4 text-xs font-semibold">
                          <div>
                            <label className="block text-slate-600 mb-1">Sekolah Asal (TK / SD / SMP sebelumnya)</label>
                            <input
                              type="text"
                              required
                              placeholder="Masukkan nama sekolah asal"
                              value={sekolahAsal}
                              onChange={(e) => setSekolahAsal(e.target.value)}
                              className="w-full bg-slate-50 border border-gray-200 px-3 py-2 text-slate-800 outline-none focus:border-amber-500 font-medium"
                            />
                          </div>

                          {/* Interactive File upload mock */}
                          <div>
                            <label className="block text-slate-600 mb-1.5">Unggah Berkas Pendukung (Format PDF / JPG)</label>
                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-5 text-center bg-slate-50 hover:bg-amber-50/20 hover:border-amber-400 transition-colors cursor-pointer">
                              <div className="text-slate-400 flex flex-col items-center">
                                <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <span className="font-bold text-slate-700">Drag & Drop File atau Klik untuk Cari</span>
                                <span className="text-[10px] text-slate-400 mt-1">Kartu Keluarga, Akta Kelahiran, Rapor semester akhir (Max 5MB)</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4: RINGKASAN */}
                    {step === 4 && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                        <h4 className="text-sm font-bold text-slate-800 border-b border-gray-100 pb-2">Konfirmasi Akhir Data</h4>

                        <div className="bg-slate-50 rounded-xl p-4 text-xs font-semibold space-y-2 border border-slate-100">
                          <div className="grid grid-cols-2 py-1 border-b border-gray-200/50">
                            <span className="text-slate-400">Jenjang Pilihan:</span>
                            <span className="text-slate-800">{jenjang}</span>
                          </div>
                          <div className="grid grid-cols-2 py-1 border-b border-gray-200/50">
                            <span className="text-slate-400">Nama Calon Santri:</span>
                            <span className="text-slate-800">{namaLengkap}</span>
                          </div>
                          <div className="grid grid-cols-2 py-1 border-b border-gray-200/50">
                            <span className="text-slate-400">Jenis Kelamin:</span>
                            <span className="text-slate-800">{gender}</span>
                          </div>
                          <div className="grid grid-cols-2 py-1 border-b border-gray-200/50">
                            <span className="text-slate-400">No WhatsApp:</span>
                            <span className="text-slate-800">{whatsapp}</span>
                          </div>
                          <div className="grid grid-cols-2 py-1 border-b border-gray-200/50">
                            <span className="text-slate-400">Sekolah Asal:</span>
                            <span className="text-slate-800">{sekolahAsal}</span>
                          </div>
                        </div>

                        <div className="flex items-start space-x-2 text-[10px] text-slate-500 font-medium">
                          <input type="checkbox" required className="text-amber-500 rounded focus:ring-0 mt-0.5" />
                          <span>Saya menyatakan bahwa seluruh data yang diisikan di atas adalah benar dan dapat dipertanggungjawabkan sesuai hukum.</span>
                        </div>
                      </motion.div>
                    )}

                    {/* Navigation buttons */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        disabled={step === 1}
                        className={`px-4 py-2 rounded-lg text-xs font-bold border flex items-center space-x-1 ${
                          step === 1
                            ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                            : 'border-gray-300 text-slate-600 hover:bg-slate-50'
                        }`}
                        id="btn-ppdb-prev"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Kembali</span>
                      </button>

                      {step < 4 ? (
                        <button
                          type="button"
                          onClick={nextStep}
                          disabled={step === 1 && !namaLengkap}
                          className="bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2 px-5 rounded-lg text-xs flex items-center space-x-1"
                          id="btn-ppdb-next"
                        >
                          <span>Lanjut</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-2 px-6 rounded-lg text-xs flex items-center space-x-1.5"
                          id="btn-ppdb-submit"
                        >
                          <Check className="w-4 h-4" />
                          <span>Kirim Pendaftaran</span>
                        </button>
                      )}
                    </div>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center space-x-1.5">
                      <Search className="w-4 h-4 text-amber-500" />
                      <span>Lacak Berkas Calon Santri</span>
                    </h4>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      Masukkan Nomor Registrasi (contoh: <code className="bg-slate-100 px-1 py-0.5 rounded font-mono font-bold text-slate-700">PPDB-2024-SMP-9999</code> atau <code className="bg-slate-100 px-1 py-0.5 rounded font-mono font-bold text-slate-700">PPDB-2024-SMA-8888</code>) atau 16 digit NIK Calon Santri untuk melihat status verifikasi kelulusan berkas dan ujian seleksi.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 items-stretch text-xs font-semibold">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        placeholder="Masukkan NIK atau No. Registrasi"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSearchStatus();
                        }}
                        className="w-full bg-slate-50 border border-gray-200 px-3 py-2.5 rounded-lg text-slate-800 outline-none focus:border-amber-500 font-semibold"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleSearchStatus}
                      className="bg-[#0B1E36] hover:bg-slate-800 text-white font-extrabold py-2.5 px-6 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                      <span>Cari Berkas</span>
                    </button>
                  </div>

                  {searchError && (
                    <p className="text-xs text-rose-500 font-bold bg-rose-50 border border-rose-100 p-3 rounded-lg flex items-center space-x-2">
                      <span>⚠️ {searchError}</span>
                    </p>
                  )}

                  {foundRegistration ? (
                    <div className="bg-slate-50 rounded-2xl p-6 border border-gray-200 space-y-4 shadow-sm" id="ppdb-printable-slip">
                      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                        <div>
                          <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-wider">BUKTI PENDAFTARAN PPDB</span>
                          <h5 className="text-xs font-bold text-slate-800">Diajukan: {foundRegistration.submitDate}</h5>
                        </div>
                        <div className={`font-mono text-[9px] font-extrabold px-2.5 py-1 rounded border uppercase ${
                          foundRegistration.status === 'Diterima'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : foundRegistration.status === 'Jadwal Tes Wawancara'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-blue-50 text-blue-700 border-blue-200'
                        }`}>
                          {foundRegistration.status}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-y-3.5 text-xs font-semibold text-slate-700">
                        <div>
                          <span className="block text-slate-400 text-[9px] uppercase font-bold">Nomor Registrasi</span>
                          <span className="text-[#0B1E36] font-mono font-extrabold text-sm">{foundRegistration.regNumber}</span>
                        </div>
                        <div>
                          <span className="block text-slate-400 text-[9px] uppercase font-bold">Jenjang Pilihan</span>
                          <span className="text-slate-800">{foundRegistration.jenjang}</span>
                        </div>
                        <div>
                          <span className="block text-slate-400 text-[9px] uppercase font-bold">Nama Santri</span>
                          <span className="text-slate-800 uppercase">{foundRegistration.namaLengkap}</span>
                        </div>
                        <div>
                          <span className="block text-slate-400 text-[9px] uppercase font-bold">Asal Sekolah</span>
                          <span className="text-slate-800">{foundRegistration.sekolahAsal}</span>
                        </div>
                      </div>

                      <div className="bg-white border border-gray-150 rounded-xl p-3.5 text-[10px] text-slate-600 leading-relaxed font-semibold shadow-inner">
                        <strong className="block text-slate-800 mb-1">📢 Catatan Panitia Seleksi:</strong>
                        {foundRegistration.status === 'Sedang Diverifikasi' && (
                          <span>Berkas Anda sedang diverifikasi oleh panitia seleksi PPDB Jannatul Ma'wa. Sila periksa berkala halaman ini atau pantau WhatsApp Anda ({foundRegistration.whatsapp}) untuk konfirmasi selanjutnya.</span>
                        )}
                        {foundRegistration.status === 'Jadwal Tes Wawancara' && (
                          <span>Selamat! Berkas administrasi ananda dinyatakan LULUS SELEKSI BERKAS. Silakan hadir di Perguruan Islam Jannatul Ma'wa untuk Ujian Seleksi Wawancara & Tes BTQ (Baca Tulis Al-Qur'an) pada hari Sabtu jam 08:00 WIB.</span>
                        )}
                        {foundRegistration.status === 'Diterima' && (
                          <span>Alhamdulillah! Calon santri telah dinyatakan DITERIMA di Perguruan Islam Jannatul Ma'wa. Silakan segera melakukan daftar ulang administrasi di kantor Sekretariat Yayasan sebelum tanggal penutupan Gelombang 1.</span>
                        )}
                      </div>

                      <div className="flex justify-end pt-2 border-t border-gray-100">
                        <button
                          type="button"
                          onClick={handlePrint}
                          className="bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2.5 px-5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          <span>Cetak Slip Pendaftaran</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    !searchError && (
                      <div className="text-center py-10 bg-slate-50 border border-gray-150 rounded-xl text-slate-400 font-bold text-xs flex flex-col items-center">
                        <HelpCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                        <span>Gunakan data demo untuk mencoba:<br />
                        NIK <code className="bg-slate-100 text-amber-700 px-1 py-0.5 rounded font-mono font-bold">3216000000000001</code> atau <code className="bg-slate-100 text-amber-700 px-1 py-0.5 rounded font-mono font-bold">3216000000000002</code>
                        </span>
                      </div>
                    )
                  )}
                </motion.div>
              )
            ) : (
                /* SUBMISSION SUCCESS & SLIP GENERATION */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-500 border border-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>

                  <div>
                    <h4 className="text-xl font-extrabold text-slate-900">Alhamdulillah, Pendaftaran Berhasil!</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto font-medium">
                      Berkas digital calon santri telah kami terima. Sila simpan bukti slip pendaftaran sementara di bawah ini.
                    </p>
                  </div>

                  {/* High Fidelity Confirmation Slip */}
                  <div className="bg-slate-50 rounded-2xl p-6 border-2 border-dashed border-gray-200 text-left relative max-w-lg mx-auto shadow-inner" id="ppdb-printable-slip">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
                      <div>
                        <span className="text-[10px] tracking-wider text-amber-600 font-extrabold uppercase">BUKTI PENDAFTARAN PPDB</span>
                        <h5 className="text-xs font-bold text-slate-800">Perguruan Islam Jannatul Ma'wa</h5>
                      </div>
                      <div className="bg-emerald-50 text-emerald-700 font-mono text-[9px] font-extrabold px-2.5 py-1 rounded border border-emerald-200 uppercase">
                        SEMENTARA
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-2.5 text-xs font-semibold text-slate-700">
                      <div>
                        <span className="block text-slate-400 text-[10px] uppercase font-bold">Nomor Registrasi</span>
                        <span className="text-[#0B1E36] font-mono font-extrabold text-sm">{regNumber}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[10px] uppercase font-bold">Jenjang Pilihan</span>
                        <span className="text-slate-800">{jenjang}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[10px] uppercase font-bold">Nama Santri</span>
                        <span className="text-slate-800 uppercase">{namaLengkap}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[10px] uppercase font-bold">Asal Sekolah</span>
                        <span className="text-slate-800">{sekolahAsal}</span>
                      </div>
                    </div>

                    <div className="mt-5 bg-amber-50 border border-amber-100 rounded-lg p-3 text-[10px] text-amber-800 leading-relaxed font-semibold">
                      <strong className="block text-amber-900 mb-1">💡 Langkah Selanjutnya:</strong>
                      1. Panitia PPDB akan memverifikasi berkas Anda dalam waktu 2x24 Jam.<br />
                      2. Anda akan dihubungi via WhatsApp ({whatsapp}) untuk jadwal Ujian Seleksi Wawancara & Tes Baca Tulis Al-Qur'an (BTQ).
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handlePrint}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-6 rounded-lg text-xs flex items-center justify-center space-x-1.5 w-full sm:w-auto"
                      id="btn-print-ppdb"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Cetak Slip</span>
                    </button>
                    <button
                      onClick={resetForm}
                      className="bg-[#0B1E36] hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-lg text-xs flex items-center justify-center space-x-1.5 w-full sm:w-auto"
                      id="btn-ppdb-register-again"
                    >
                      <Clipboard className="w-4 h-4" />
                      <span>Daftar Santri Lain</span>
                    </button>
                    <button
                      onClick={onClose}
                      className="bg-slate-800 hover:bg-slate-900 text-slate-300 font-bold py-2.5 px-6 rounded-lg text-xs w-full sm:w-auto"
                      id="btn-close-ppdb-success"
                    >
                      Tutup Portal
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
