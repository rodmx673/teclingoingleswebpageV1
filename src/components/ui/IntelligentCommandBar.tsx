'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Send, Flame, Sparkles, Cpu, Activity, Play, ChevronDown, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function IntelligentCommandBar() {
  const { stats, setCurrentView } = useApp();
  const [inputValue, setInputValue] = useState("");
  const [isStreakOpen, setIsStreakOpen] = useState(false);
  const [terminalMessage, setTerminalMessage] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close streak popover on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsStreakOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const processCommand = (cmd: string) => {
    const cleanCmd = cmd.toLowerCase().trim();
    setIsTyping(true);
    setTerminalMessage("PROCESANDO COMANDO EN NÚCLEO IA...");

    setTimeout(() => {
      setIsTyping(false);
      if (cleanCmd.includes("speaking") || cleanCmd.includes("activar") || cleanCmd.includes("lab")) {
        setTerminalMessage("✓ ENLACE ESTABLECIDO. Iniciando Módulo 'Speaking Lab'. Redirigiendo...");
        setTimeout(() => {
          setCurrentView('ai-tools');
          setTerminalMessage(null);
        }, 1500);
      } else if (cleanCmd.includes("racha") || cleanCmd.includes("streak") || cleanCmd.includes("estatus")) {
        setTerminalMessage(`✓ TELEMETRÍA DE RACHA: Activa (🔥 ${stats.currentStreak} días). Tu constancia está multiplicando tus puntos de experiencia (XP). ¡Sigue así!`);
      } else if (cleanCmd.includes("xp") || cleanCmd.includes("puntos") || cleanCmd.includes("score")) {
        setTerminalMessage(`✓ TELEMETRÍA DE EXPERIENCIA: Registrados ${stats.xpPoints} XP totales. Clasificación de desempeño actual: Sobresaliente.`);
      } else if (cleanCmd.includes("ayuda") || cleanCmd.includes("help") || cleanCmd.includes("comandos")) {
        setTerminalMessage("✓ COMANDOS DISPONIBLES: /speaking (Activa el lab), /racha (Ver tu racha), /xp (Ver tus puntos), /ayuda (Este mensaje).");
      } else {
        setTerminalMessage(`✓ LITTLE TEC CORE RESPUESTA: "${cmd}" recibido. Sintonizando red neuronal... Tu pronunciación técnica está calibrada al 92% de precisión general. Recomiendo practicar la Semana 1.`);
      }
    }, 900);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    processCommand(inputValue);
    setInputValue("");
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 lg:px-6 relative z-30">
      <div className="bg-[#030303]/90 backdrop-blur-md border border-zinc-900 hover:border-[#A8D301]/20 rounded-2xl md:rounded-full p-4 md:p-2.5 px-6 shadow-[inset_0_2px_10px_rgba(255,255,255,0.01),0_10px_30px_rgba(0,0,0,0.8)] transition-all flex flex-col md:flex-row items-center justify-between gap-4 md:gap-3">
        
        {/* Left Side: System status & AI tutor name */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto text-center sm:text-left">
          {/* System status pill */}
          <div className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 md:py-1 rounded-full border border-zinc-900 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A8D301] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A8D301]"></span>
            </span>
            <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#A8D301]">
              SYSTEM: ONLINE
            </span>
          </div>

          {/* AI Message */}
          <div className="flex items-center gap-1.5 text-zinc-300 font-mono text-xs truncate max-w-[280px] sm:max-w-xs md:max-w-[220px] lg:max-w-none">
            <Cpu className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span className="text-zinc-500 font-bold shrink-0">LITTLE TEC CORE v2.6 -</span>
            <span className="text-zinc-300 font-medium truncate">Listo para Speaking Lab</span>
          </div>
        </div>

        {/* Center: Command Input */}
        <div className="w-full md:flex-1 max-w-md">
          <form onSubmit={handleSubmit} className="relative flex items-center bg-black border border-zinc-900 hover:border-zinc-800 rounded-xl md:rounded-full px-3 py-1 w-full transition-all">
            <Terminal className="w-3.5 h-3.5 text-zinc-600 mr-2 shrink-0" />
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe un comando (ej: /racha, /speaking, /ayuda)..."
              className="w-full bg-transparent border-none text-[11px] font-mono text-[#A8D301] placeholder-zinc-700 focus:outline-none py-1.5 focus:ring-0"
            />
            <button 
              type="submit"
              className="ml-2 px-3 py-1 bg-zinc-900 hover:bg-[#A8D301]/10 text-zinc-400 hover:text-[#A8D301] border border-zinc-800 hover:border-[#A8D301]/30 font-mono text-[9px] font-black rounded-lg md:rounded-full transition-all cursor-pointer flex items-center gap-1 shrink-0"
            >
              <span>ENVIAR</span>
              <Send className="w-2.5 h-2.5" />
            </button>
          </form>
        </div>

        {/* Right Side: Direct Action Buttons */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-center md:justify-end shrink-0 relative" ref={dropdownRef}>
          
          {/* Activar Speaking Lab */}
          <button
            onClick={() => setCurrentView('ai-tools')}
            className="px-4 py-2 md:py-1.5 rounded-xl md:rounded-full bg-transparent hover:bg-[#A8D301]/5 text-[#A8D301] hover:text-[#28E101] border border-[#A8D301]/25 hover:border-[#A8D301]/60 font-mono text-[10px] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-1.5 hover:shadow-[0_0_15px_rgba(168,211,1,0.15)] group"
          >
            <Sparkles className="w-3 h-3 text-[#A8D301] group-hover:rotate-12 transition-transform" />
            <span>Activar Speaking Lab</span>
          </button>

          {/* Estatus de Racha */}
          <button
            onClick={() => setIsStreakOpen(!isStreakOpen)}
            className={`px-4 py-2 md:py-1.5 rounded-xl md:rounded-full font-mono text-[10px] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
              isStreakOpen 
                ? 'bg-[#A8D301]/10 text-[#A8D301] border border-[#A8D301]/60'
                : 'bg-transparent hover:bg-orange-500/5 text-orange-500 hover:text-orange-400 border border-orange-500/20 hover:border-orange-500/50'
            }`}
          >
            <Flame className="w-3 h-3 text-orange-500 animate-pulse fill-current" />
            <span>Estatus de Racha</span>
            <ChevronDown className={`w-3 h-3 text-zinc-500 transition-transform ${isStreakOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Symmetrical Dropdown Popover for Streak Status */}
          <AnimatePresence>
            {isStreakOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-3 w-64 bg-black border border-zinc-900 rounded-2xl p-4 shadow-2xl z-50 space-y-3"
              >
                <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase font-black">Tu Desempeño Escolar</span>
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                </div>

                <div className="flex items-center gap-3 bg-zinc-950 p-2.5 rounded-xl border border-zinc-900/60">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/15 flex items-center justify-center text-orange-500 shrink-0">
                    <Flame className="w-4.5 h-4.5 fill-current" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 block uppercase font-bold">Racha Diaria</span>
                    <span className="text-xs font-mono font-black text-white">🔥 {stats.currentStreak} Días Seguidos</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-zinc-950 p-2.5 rounded-xl border border-zinc-900/60">
                  <div className="w-8 h-8 rounded-lg bg-yellow-500/15 flex items-center justify-center text-yellow-500 shrink-0">
                    <Sparkles className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 block uppercase font-bold">Puntos Totales</span>
                    <span className="text-xs font-mono font-black text-white">✨ {stats.xpPoints} XP Acumulados</span>
                  </div>
                </div>

                <div className="text-[9.5px] text-zinc-500 leading-relaxed font-sans text-center bg-zinc-950/40 p-2 rounded-lg border border-zinc-900/30">
                  ¡Mantén el ritmo diario de 5 minutos de práctica para duplicar tu ganancia de puntos!
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* COMMAND TERMINAL RESPONSE INTERACTIVE PANEL */}
      <AnimatePresence>
        {terminalMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mt-3"
          >
            <div className="bg-[#030303]/90 border border-zinc-900 rounded-xl p-3.5 px-6 font-mono text-xs text-zinc-300 relative flex items-start gap-3">
              <div className="p-1 bg-zinc-950 border border-zinc-900 rounded-lg text-[#A8D301] mt-0.5">
                <Terminal className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-zinc-600 uppercase font-black tracking-widest">NÚCLEO IA RESPUESTA</span>
                  <button 
                    onClick={() => setTerminalMessage(null)}
                    className="text-[9px] text-zinc-500 hover:text-white uppercase font-bold transition-colors cursor-pointer"
                  >
                    Descartar
                  </button>
                </div>
                <p className={`text-[11.5px] leading-relaxed ${isTyping ? 'text-zinc-500 animate-pulse' : 'text-zinc-200'}`}>
                  {terminalMessage}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
