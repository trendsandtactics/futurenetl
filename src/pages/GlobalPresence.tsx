import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom'; // ✅ Fixed missing import
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import ContactMapContainer from '@/components/MapContainer';
import ContactSidebar from '@/components/Sidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion } from 'framer-motion';
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';


const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

const GlobalPresence = () => {
  const isMobile = useIsMobile();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [content, setContent] = useState(defaultContent.globalPresence);

  useEffect(() => {
    getPageContent('globalPresence').then(setContent);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setShowMap(false);
      setIsSidebarOpen(true);
    } else {
      setShowMap(true);
      setIsSidebarOpen(true);
    }
  }, [isMobile]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50/30 to-white">
      <Seo data={content.seo} defaultTitle="Global Presence | Future Net Logistics" />
      <ScrollToTop />
      <Header />
  
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-1 relative overflow-hidden mx-0 my-[80px]"
      >
        {/* Page title for mobile */}
        {isMobile && (
          <div className="fixed top-20 left-0 right-0 z-30 bg-gradient-to-r from-amber-500 to-amber-400 p-3 text-white text-center shadow-md">
            <h1 className="text-lg font-bold">{content.mobileTitle}</h1>
          </div>
        )}

        {/* Main content with map */}
        {(!isMobile || (isMobile && showMap)) && (
          <motion.main
            initial={isMobile ? { x: '100%' } : { opacity: 0 }}
            animate={isMobile ? { x: 0 } : { opacity: 1 }}
            exit={isMobile ? { x: '100%' } : { opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30
            }}
            className={`transition-all duration-300 ease-in-out ${isMobile ? 'w-full' : 'w-[60%]'}`}
          >
            <ContactMapContainer />
          </motion.main>
        )}

        {/* Sidebar for locations */}
        {(!isMobile || (isMobile && !showMap)) && (
          <motion.div
            initial={isMobile ? { x: '-100%' } : { opacity: 0 }}
            animate={isMobile ? { x: 0 } : { opacity: 1 }}
            exit={isMobile ? { x: '-100%' } : { opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30
            }}
            className={`transition-all duration-300 ease-in-out ${isMobile ? 'w-full pt-12' : 'w-[35%]'}`}
          >
            <ContactSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
          </motion.div>
        )}

        {/* Optional toggle buttons can go here if needed */}
      </motion.div>

      <Footer />
    </div>
  );
};

export default GlobalPresence;
