import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import AgendaPengumuman from './components/AgendaPengumuman';
import Prestasi from './components/Prestasi';
import GuruTeladan from './components/GuruTeladan';
import BeritaTestimoniFasilitas from './components/BeritaTestimoniFasilitas';
import Ekstrakurikuler from './components/Ekstrakurikuler';
import PPDBBanner from './components/PPDBBanner';
import Footer from './components/Footer';
import PPDBModal from './components/PPDBModal';
import SearchModal from './components/SearchModal';
import Subpages from './components/Subpages';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentTab, setCurrentTab] = useState('beranda');
  const [isPPDBOpen, setIsPPDBOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Smooth layout handler
  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans selection:bg-amber-500 selection:text-slate-900 overflow-x-hidden antialiased">
      {/* Global Navigation Header */}
      <Header
        currentTab={currentTab}
        onTabChange={handleTabChange}
        onOpenPPDB={() => setIsPPDBOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Primary Page Layout router */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentTab === 'beranda' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Hero
                onOpenPPDB={() => setIsPPDBOpen(true)}
                onLearnMore={() => handleTabChange('sejarah')}
              />
              <Stats />
              <AgendaPengumuman onTabChange={handleTabChange} />
              <Prestasi onTabChange={handleTabChange} />
              <GuruTeladan onTabChange={handleTabChange} />
              <BeritaTestimoniFasilitas onTabChange={handleTabChange} />
              <Ekstrakurikuler onTabChange={handleTabChange} />
              <PPDBBanner
                onOpenPPDB={() => setIsPPDBOpen(true)}
                onOpenInfo={() => handleTabChange('berita')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="subpages"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Subpages
                currentTab={currentTab}
                onTabChange={handleTabChange}
                onOpenPPDB={() => setIsPPDBOpen(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Interactive Footer */}
      <Footer
        onTabChange={handleTabChange}
        onOpenPPDB={() => setIsPPDBOpen(true)}
      />

      {/* Multi-step PPDB Registration Portal Modal */}
      <PPDBModal
        isOpen={isPPDBOpen}
        onClose={() => setIsPPDBOpen(false)}
      />

      {/* Live Search Engine Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleTabChange}
      />
    </div>
  );
}
