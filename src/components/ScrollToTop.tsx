import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { playCyberBeep } from '../utils/sound';

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    playCyberBeep(1200, 0.1, 'sine');
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[100] w-12 h-12 flex items-center justify-center bg-background border border-neon-blue/30 text-neon-blue rounded-none glass-panel hover:bg-neon-blue/10 hover:border-neon-blue transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <ArrowUp size={20} className="relative z-10" />
          
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-neon-blue" />
          <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-neon-blue" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
