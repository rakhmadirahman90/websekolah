import React, { useState } from 'react';
import { Menu, X, ChevronDown, Search, ArrowRight, BookOpen, Users, Compass, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onOpenPPDB: () => void;
  onOpenSearch: () => void;
}

export default function Header({ currentTab, onTabChange, onOpenPPDB, onOpenSearch }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const menuItems = [
    { id: 'beranda', label: 'Beranda' },
    {
      id: 'profil',
      label: 'Profil',
      children: [
        { id: 'sejarah', label: 'Sejarah Singkat' },
        { id: 'visi-misi', label: 'Visi & Misi' },
        { id: 'struktur', label: 'Struktur Organisasi' },
        { id: 'guru', label: 'Guru & Staf' },
      ],
    },
    {
      id: 'akademik',
      label: 'Akademik',
      children: [
        { id: 'tk', label: 'TK Islam Terpadu' },
        { id: 'sd', label: 'SD Islam Terpadu' },
        { id: 'smp', label: 'SMP Islam Terpadu' },
        { id: 'sma', label: 'SMA Islam Terpadu' },
      ],
    },
    {
      id: 'kesiswaan',
      label: 'Kesiswaan',
      children: [
        { id: 'ekstrakurikuler', label: 'Ekstrakurikuler' },
        { id: 'prestasi', label: 'Prestasi Santri' },
        { id: 'osis', label: 'OSIS / Organisasi' },
      ],
    },
    { id: 'berita', label: 'Berita' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'kontak', label: 'Kontak' },
  ];

  const handleItemClick = (id: string, hasChildren: boolean) => {
    if (hasChildren) {
      setActiveDropdown(activeDropdown === id ? null : id);
    } else {
      onTabChange(id);
      setIsOpen(false);
      setActiveDropdown(null);
    }
  };

  const handleSubItemClick = (parentId: string, subId: string) => {
    onTabChange(subId);
    setIsOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="bg-[#0B1E36] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('beranda')}>
            <div className="bg-[#EAB308] p-2 rounded-full shadow-inner flex items-center justify-center">
              <svg className="w-8 h-8 text-[#0B1E36]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <span className="text-[10px] tracking-widest text-[#EAB308] font-bold block">PERGURUAN ISLAM</span>
              <span className="text-lg font-extrabold tracking-tight text-white block -mt-1">
                JANNATUL MA'WA
              </span>
              <span className="text-[9px] text-gray-300 block -mt-1 font-medium">Berilmu, Beriman, Berakhlak Mulia</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => {
              const hasChildren = !!item.children;
              const isSelected = currentTab === item.id || (item.children && item.children.some(c => c.id === currentTab));

              return (
                <div key={item.id} className="relative group">
                  <button
                    onClick={() => handleItemClick(item.id, hasChildren)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center space-x-1 ${
                      isSelected ? 'text-[#EAB308] border-b-2 border-[#EAB308]' : 'text-gray-100 hover:text-[#EAB308]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && <ChevronDown className="w-4 h-4" />}
                  </button>

                  {/* Dropdown Menu on Hover/Click for Desktop */}
                  {hasChildren && item.children && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-xl border border-gray-100 text-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform translate-y-2 group-hover:translate-y-0">
                      <div className="py-2">
                        {item.children.map((child) => (
                          <button
                            key={child.id}
                            onClick={() => handleSubItemClick(item.id, child.id)}
                            className={`w-full text-left px-4 py-2 text-sm transition-colors duration-150 flex items-center justify-between ${
                              currentTab === child.id ? 'bg-amber-50 text-amber-600 font-semibold' : 'hover:bg-gray-100 text-gray-700'
                            }`}
                          >
                            <span>{child.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* CTA Buttons (PPDB & Search) */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onOpenSearch}
              className="text-gray-100 hover:text-[#EAB308] p-2 rounded-full transition-colors focus:outline-none"
              aria-label="Cari"
              id="btn-search-header"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={onOpenPPDB}
              className="bg-[#EAB308] text-[#0B1E36] font-bold px-5 py-2.5 rounded-lg shadow hover:bg-amber-400 transition-all duration-200 text-sm hover:scale-[1.02] active:scale-[0.98] flex items-center space-x-1.5"
              id="btn-ppdb-header"
            >
              <span>PPDB Online</span>
              <span className="bg-[#0B1E36] text-[#EAB308] text-[9px] px-1.5 py-0.5 rounded font-extrabold">2024/2025</span>
            </button>
          </div>

          {/* Mobile Menu & Search Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={onOpenSearch}
              className="text-gray-100 hover:text-[#EAB308] p-2 rounded-full"
              aria-label="Cari"
              id="btn-search-mobile"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-100 hover:text-[#EAB308] p-2"
              aria-label="Toggle Menu"
              id="btn-hamburger"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0a1727] border-t border-slate-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {menuItems.map((item) => {
                const hasChildren = !!item.children;
                const isSelected = currentTab === item.id || (item.children && item.children.some(c => c.id === currentTab));
                const isDropdownOpen = activeDropdown === item.id;

                return (
                  <div key={item.id} className="border-b border-slate-800/50 pb-1">
                    <button
                      onClick={() => handleItemClick(item.id, hasChildren)}
                      className={`w-full flex items-center justify-between py-2 text-base font-semibold ${
                        isSelected ? 'text-[#EAB308]' : 'text-gray-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                      )}
                    </button>

                    {hasChildren && isDropdownOpen && item.children && (
                      <div className="pl-4 mt-1 mb-2 space-y-1.5 border-l border-amber-500/30">
                        {item.children.map((child) => (
                          <button
                            key={child.id}
                            onClick={() => handleSubItemClick(item.id, child.id)}
                            className={`w-full text-left py-1.5 text-sm ${
                              currentTab === child.id ? 'text-[#EAB308] font-bold' : 'text-gray-400 hover:text-white'
                            }`}
                          >
                            • {child.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 flex flex-col space-y-2">
                <button
                  onClick={() => {
                    onOpenPPDB();
                    setIsOpen(false);
                  }}
                  className="w-full bg-[#EAB308] text-[#0B1E36] font-bold py-3 px-4 rounded-lg shadow text-center hover:bg-amber-400 transition-colors"
                  id="btn-ppdb-mobile"
                >
                  Daftar PPDB Online 2024/2025
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
