"use client";

import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence, useVelocity } from "framer-motion";
import { Flame, Star, BookOpen, Trophy, GraduationCap, Brain, Activity, CircleCheck } from "lucide-react";
import { cn } from "../../lib/utils";

interface HoverPeekLinkProps {
  text: string;
  href: string;
  previewType?: "dashboard" | "tutor" | "practice" | "stats";
  className?: string;
}

export function HoverPeekLink({ text, href, previewType = "dashboard", className }: HoverPeekLinkProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Motion values for tracking cursor position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for lag effect
  const springConfig = { stiffness: 220, damping: 20, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Velocity to calculate dynamic rotation/tilt
  const xVelocity = useVelocity(x);
  const yVelocity = useVelocity(y);

  const rotateX = useSpring(0, springConfig);
  const rotateY = useSpring(0, springConfig);

  useEffect(() => {
    const unsubscribeX = xVelocity.on("change", (latest) => {
      // Scale velocity to a reasonable rotation angle (-10 to 10 deg)
      const targetRotateY = Math.max(-12, Math.min(12, latest * 0.01));
      rotateY.set(targetRotateY);
    });

    const unsubscribeY = yVelocity.on("change", (latest) => {
      // Scale velocity to a reasonable rotation angle (-10 to 10 deg)
      const targetRotateX = Math.max(-12, Math.min(12, -latest * 0.01));
      rotateX.set(targetRotateX);
    });

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [xVelocity, yVelocity, rotateX, rotateY]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    // Position preview relative to container's bounding rectangle
    const rect = containerRef.current.getBoundingClientRect();
    
    // Offset the card so it hangs beautifully above/right of cursor
    const offsetX = e.clientX - rect.left + 15;
    const offsetY = e.clientY - rect.top - 190; // Position above the cursor

    mouseX.set(offsetX);
    mouseY.set(offsetY);
  };

  return (
    <span
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        rotateX.set(0);
        rotateY.set(0);
      }}
      onMouseMove={handleMouseMove}
      className="relative inline-block cursor-pointer"
    >
      {/* Underlying Link Element */}
      <a
        href={href}
        className={cn(
          "relative text-white font-bold tracking-wide hover:text-brand-lime transition-colors duration-200 py-1 inline-flex items-center gap-1.5",
          className
        )}
      >
        {text}
        
        {/* Underline expanding from center */}
        <motion.span
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-lime rounded-full"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          style={{ originX: 0.5 }}
        />
      </a>

      {/* Floating Dynamic Miniature Dashboard Card */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            style={{
              position: "absolute",
              left: x,
              top: y,
              rotateX: rotateX,
              rotateY: rotateY,
              transformStyle: "preserve-3d",
              perspective: 1000,
              zIndex: 50,
              pointerEvents: "none",
            }}
            initial={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.85, filter: "blur(4px)", transition: { duration: 0.12 } }}
            className="w-72 h-44 rounded-2xl bg-black border border-brand-lime/30 p-3 shadow-[0_25px_50px_-12px_rgba(132,204,22,0.18)] flex gap-2 overflow-hidden select-none"
          >
            {/* Ambient Background Glow inside miniature */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/5 via-transparent to-brand-lime/5 pointer-events-none" />
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-lime/10 rounded-full blur-xl pointer-events-none" />

            {/* Left Nav Rail (Miniature) */}
            <div className="w-9 h-full rounded-lg bg-neutral-950 border border-zinc-900 flex flex-col items-center py-2 gap-2 shrink-0">
              <div className="w-5 h-5 rounded bg-brand-lime/20 flex items-center justify-center text-brand-lime">
                <BookOpen className="w-3 h-3" />
              </div>
              <div className="w-5 h-5 rounded hover:bg-zinc-900 flex items-center justify-center text-zinc-600">
                <Brain className="w-3 h-3" />
              </div>
              <div className="w-5 h-5 rounded hover:bg-zinc-900 flex items-center justify-center text-zinc-600">
                <Trophy className="w-3 h-3" />
              </div>
              <div className="w-5 h-5 rounded hover:bg-zinc-900 flex items-center justify-center text-zinc-600">
                <Activity className="w-3 h-3" />
              </div>
            </div>

            {/* Main Miniature Content Area */}
            <div className="flex-1 flex flex-col gap-1.5 h-full">
              {/* Header inside Mini-Dashboard */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-1">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse" />
                  <span className="text-[8px] font-black tracking-widest text-white uppercase font-sans">
                    TECLINGO AI
                  </span>
                </div>
                
                {/* Status indicators */}
                <div className="flex items-center gap-1 text-[7px] font-black text-zinc-400">
                  <div className="flex items-center gap-0.5 px-1 py-0.5 bg-orange-500/10 border border-orange-500/20 rounded text-orange-500">
                    <Flame className="w-2 h-2 fill-current" />
                    <span>2D</span>
                  </div>
                  <div className="flex items-center gap-0.5 px-1 py-0.5 bg-yellow-500/10 border border-yellow-500/20 rounded text-yellow-500">
                    <Star className="w-2 h-2 fill-current" />
                    <span>430XP</span>
                  </div>
                </div>
              </div>

              {/* Title / Welcoming */}
              <div className="flex justify-between items-center px-0.5">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black tracking-tight text-white leading-none">
                    Dashboard Alumno
                  </span>
                  <span className="text-[6px] uppercase tracking-wider text-brand-lime leading-none mt-0.5">
                    Nivel B2 • Técnico Avanzado
                  </span>
                </div>
                <div className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden">
                  <span className="text-[7px] text-white font-bold">JD</span>
                </div>
              </div>

              {/* Grid of Study Modules */}
              <div className="grid grid-cols-2 gap-1.5 flex-1 overflow-hidden mt-0.5">
                {/* Module 1 */}
                <div className="bg-neutral-950 border border-zinc-900 hover:border-brand-lime/20 rounded-lg p-1.5 flex flex-col justify-between transition-colors duration-200">
                  <div className="flex items-center justify-between">
                    <span className="text-[7px] font-bold text-zinc-300 leading-tight">Gramática Técnica</span>
                    <CircleCheck className="w-2 h-2 text-brand-lime" />
                  </div>
                  <div className="mt-1">
                    <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-lime w-[85%] rounded-full" />
                    </div>
                    <div className="flex justify-between text-[5px] text-zinc-500 mt-0.5 leading-none">
                      <span>Progreso</span>
                      <span>85%</span>
                    </div>
                  </div>
                </div>

                {/* Module 2 */}
                <div className="bg-neutral-950 border border-zinc-900 hover:border-brand-lime/20 rounded-lg p-1.5 flex flex-col justify-between transition-colors duration-200">
                  <div className="flex items-center justify-between">
                    <span className="text-[7px] font-bold text-zinc-300 leading-tight">AI Practice Lab</span>
                    <Activity className="w-2 h-2 text-brand-lime animate-pulse" />
                  </div>
                  <div className="mt-1">
                    <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-green w-[40%] rounded-full" />
                    </div>
                    <div className="flex justify-between text-[5px] text-zinc-500 mt-0.5 leading-none">
                      <span>Pronunciación</span>
                      <span>40%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
