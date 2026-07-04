'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AILoaderProps {
  isProcessing?: boolean;
  message?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'blue-cyan' | 'tec-lime';
}

export function AILoader({
  isProcessing = true,
  message = "Generating...",
  size = "md",
  variant = "tec-lime",
}: AILoaderProps) {
  if (!isProcessing) return null;

  // Determine size classes
  const sizeMap = {
    sm: {
      outer: 'w-24 h-24',
      inner: 'w-16 h-16',
      glow: 'blur-xl',
      text: 'text-[9px]',
    },
    md: {
      outer: 'w-40 h-40',
      inner: 'w-28 h-28',
      glow: 'blur-2xl',
      text: 'text-xs',
    },
    lg: {
      outer: 'w-56 h-56',
      inner: 'w-40 h-40',
      glow: 'blur-3xl',
      text: 'text-sm',
    },
    xl: {
      outer: 'w-72 h-72',
      inner: 'w-52 h-52',
      glow: 'blur-[40px]',
      text: 'text-base',
    }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  // Gradient setups
  const gradients = {
    'blue-cyan': {
      glow: 'from-cyan-500 via-blue-600 to-purple-600',
      border: 'border-cyan-500/30',
      text: 'text-cyan-400',
    },
    'tec-lime': {
      glow: 'from-[#A8D301] via-[#28E101] to-[#167A00]',
      border: 'border-[#A8D301]/30',
      text: 'text-[#A8D301]',
    }
  };

  const currentVariant = gradients[variant] || gradients['tec-lime'];

  return (
    <div className="relative flex flex-col items-center justify-center select-none pointer-events-none">
      
      {/* Outer Glow Perimeter Ring */}
      <div className={`relative ${currentSize.outer} flex items-center justify-center`}>
        
        {/* Rotating Glow Ring */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.08, 1],
          }}
          transition={{
            rotate: {
              repeat: Infinity,
              duration: 8,
              ease: "linear",
            },
            scale: {
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
            }
          }}
          className={`absolute inset-2 rounded-full bg-gradient-to-tr ${currentVariant.glow} opacity-60 ${currentSize.glow}`}
        />

        {/* Second Counter-rotating Ring for Liquid Complexity */}
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.05, 0.95, 1.05],
          }}
          transition={{
            rotate: {
              repeat: Infinity,
              duration: 12,
              ease: "linear",
            },
            scale: {
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
            }
          }}
          className={`absolute inset-4 rounded-full bg-gradient-to-br ${currentVariant.glow} opacity-40 ${currentSize.glow}`}
        />

        {/* Glassmorphic Central Sphere (Organic Liquid Breathing Effect) */}
        <motion.div
          animate={{
            scale: [1, 1.04, 0.98, 1.02, 1],
            borderRadius: [
              "50%", 
              "48% 52% 51% 49% / 50% 49% 51% 50%", 
              "51% 49% 48% 52% / 49% 51% 50% 51%",
              "50%"
            ]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${currentSize.inner} rounded-full bg-black/85 backdrop-blur-md border ${currentVariant.border} flex flex-col items-center justify-center z-10 shadow-[inset_0_4px_12px_rgba(255,255,255,0.05),0_8px_32px_rgba(0,0,0,0.8)]`}
        >
          {/* Subtle spinning internal loader ring */}
          <div className="absolute inset-2.5 rounded-full border border-white/5 border-t-[#A8D301]/40 animate-spin" style={{ animationDuration: '3s' }} />

          {/* Central message */}
          <div className="text-center px-4 relative z-20 space-y-1">
            <motion.p 
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className={`font-mono uppercase font-black tracking-widest ${currentSize.text} ${currentVariant.text}`}
            >
              {message}
            </motion.p>
            <span className="text-[7px] text-zinc-500 font-bold uppercase tracking-[0.25em] block">
              Processing IA
            </span>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
