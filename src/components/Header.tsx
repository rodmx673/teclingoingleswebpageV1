'use client';

import React from 'react';
import { Languages, MessageSquare, Flame, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Header() {
  const { stats } = useApp();

  return (
    <header className="relative z-40 w-full px-6 md:px-12 py-5 bg-black/20 border-b border-zinc-900/30 backdrop-blur-sm flex justify-between items-center">
      {/* Brand Logo */}
      <div className="flex items-center gap-2 select-none group">
        <div 
          className="w-8 h-8 rounded-lg flex items-center justify-center relative overflow-hidden border border-[#A8D301] transition-all duration-300 group-hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #167A00 0%, #000000 100%)' }}
        >
          <Languages className="w-4.5 h-4.5 text-white" />
        </div>
        
        {/* Styled "TecLingoInglés.com" logo featuring chatbot bubble inside the 'o' */}
        <div className="flex items-center">
          <span className="text-xl font-black tracking-tight text-white flex items-center">
            TecLing
            {/* Chat bubble 'o' with glowing dot */}
            <span className="relative inline-flex items-center justify-center mx-[1.5px] w-5 h-5 bg-gradient-to-br from-[#A8D301] to-[#28E101] rounded-full text-[10px] text-black font-black shadow-[0_0_12px_rgba(40,225,1,0.4)]">
              <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-black rounded-full flex items-center justify-center">
                <span className="w-0.5 h-0.5 bg-[#28E101] rounded-full animate-pulse" />
              </span>
              <MessageSquare className="w-3 h-3 text-black fill-current" />
            </span>
            Inglés<span className="text-[#A8D301]">.com</span>
          </span>
        </div>
      </div>

      {/* Stats Indicators on Right side */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3.5 bg-zinc-900/40 border border-zinc-800 px-3 py-1 rounded-full text-[11px]">
          <div className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-orange-500 fill-current" />
            <span className="font-bold text-zinc-300">{stats.currentStreak} d racha</span>
          </div>
          <div className="w-px h-2.5 bg-zinc-800" />
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-current animate-pulse" />
            <span className="font-bold text-zinc-300">{stats.xpPoints} XP</span>
          </div>
        </div>

        {/* Global branding context indicator */}
        <span className="text-[9px] uppercase tracking-wider font-mono text-zinc-500 hidden sm:inline-block border border-zinc-800 px-2 py-0.5 rounded-md">
          Portal PRO v1.1
        </span>
      </div>
    </header>
  );
}
