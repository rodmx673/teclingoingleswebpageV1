'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDownCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';

export function ActionHint() {
  const { setCurrentView, currentView } = useApp();
  const [isVisible, setIsVisible] = useState(true);

  // Elegant scroll-detection to hide the floating banner when user scrolls deep on the landing view
  useEffect(() => {
    if (currentView !== 'landing') return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Hide if the user scrolls past 300px
      if (scrollY > 300) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  if (currentView !== 'landing') return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              y: [0, -8, 0],
              scale: 1
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ 
              y: {
                repeat: Infinity, 
                duration: 2.2, 
                ease: "easeInOut"
              },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 }
            }}
            className="pointer-events-auto cursor-pointer focus:outline-none"
            onClick={() => {
              // Scroll smoothly to the action buttons section
              const el = document.getElementById('action-buttons-section');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
          >
            <div className="relative px-6 py-3.5 bg-[#080a0f]/90 border border-[#A8D301]/50 rounded-full backdrop-blur-xl shadow-[0_0_25px_rgba(168,211,1,0.25)] hover:shadow-[0_0_35px_rgba(168,211,1,0.4)] transition-all hover:scale-105 active:scale-95 flex items-center gap-3">
              {/* Pulsing beacon glow */}
              <div className="absolute inset-0 rounded-full bg-[#A8D301]/10 animate-ping pointer-events-none" />
              
              <span className="text-[#A8D301] font-black text-xs uppercase tracking-widest font-mono flex items-center gap-1.5 select-none">
                <span className="w-1.5 h-1.5 bg-[#A8D301] rounded-full animate-pulse" />
                ↓ Ver opciones de herramientas y versiones ↓
              </span>
              <ArrowDownCircle className="w-4 h-4 text-[#A8D301]" />
            </div>
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ActionHint;
