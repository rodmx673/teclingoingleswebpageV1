'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, Mic, Headphones, ArrowLeft, Sparkles, Cpu, Globe, Zap, Network, ShieldCheck, GraduationCap, ClipboardCheck, PenTool,
  Layers, Grid, ChevronLeft, ChevronRight, Award
} from 'lucide-react';
import { PronunciationLab } from '../PronunciationLab';
import { AIListeningLab } from '../AIListeningLab';
import { SafeZonePortalBridge } from '../ui/safezone-portal';
import { SafeZoneCockpit } from '../ui/safezone-cockpit';
import { TutorWarpBridge } from '../ui/tutor-warp-bridge';
import { AITutorCockpit } from '../ui/tutor-cockpit';
import { TestMakerModule } from '../ui/test-maker-bridge';
import { GrammarFixerModule } from '../ui/grammar-fixer-bridge';
import { useApp } from '../../context/AppContext';

export function AIPracticeTools() {
  const { setCurrentView } = useApp();
  const [activeLab, setActiveLab] = useState<'gallery' | 'pronunciation' | 'listening' | 'safezone' | 'tutor' | 'testmaker' | 'grammar'>('gallery');
  const [currentCEFRLevel, setCurrentCEFRLevel] = useState<'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'LIBRE'>('B2');
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [deckIndex, setDeckIndex] = useState(0);
  const [enteredSafeZone, setEnteredSafeZone] = useState(false);
  const [enteredTutor, setEnteredTutor] = useState(false);
  const [enteredTestMaker, setEnteredTestMaker] = useState(false);
  const [isTestMakerTransitioning, setIsTestMakerTransitioning] = useState(false);
  const [enteredGrammar, setEnteredGrammar] = useState(false);
  const [isGrammarTransitioning, setIsGrammarTransitioning] = useState(false);

  const getLabTheme = () => {
    switch (activeLab) {
      case 'pronunciation':
        return {
          accent: '#A8D301',
          borderActive: 'border-[#A8D301]',
          bgActive: 'bg-[#A8D301] text-black',
          bgHover: 'hover:bg-[#A8D301]/20 hover:text-[#A8D301]',
          glow: 'shadow-[0_0_15px_rgba(168,211,1,0.25)]',
          textColor: 'text-[#A8D301]',
          desc: 'Laboratorio de Pronunciación • Calibración de fonemas en tiempo real.'
        };
      case 'listening':
        return {
          accent: '#f59e0b',
          borderActive: 'border-amber-500',
          bgActive: 'bg-amber-500 text-black',
          bgHover: 'hover:bg-amber-500/20 hover:text-amber-400',
          glow: 'shadow-[0_0_15px_rgba(245,158,11,0.25)]',
          textColor: 'text-amber-400',
          desc: 'Inmersión Auditiva • Dictados técnicos bilingües con velocidad de habla adaptativa.'
        };
      case 'safezone':
        return {
          accent: '#10b981',
          borderActive: 'border-[#10b981]',
          bgActive: 'bg-[#10b981] text-black',
          bgHover: 'hover:bg-[#10b981]/20 hover:text-[#10b981]',
          glow: 'shadow-[0_0_15px_rgba(16,185,129,0.25)]',
          textColor: 'text-[#10b981]',
          desc: 'SafeZone Chat • Búnker libre de presiones y juicios para práctica de fluidez.'
        };
      case 'tutor':
        return {
          accent: '#0ea5e9',
          borderActive: 'border-sky-500',
          bgActive: 'bg-sky-500 text-black',
          bgHover: 'hover:bg-sky-500/20 hover:text-sky-400',
          glow: 'shadow-[0_0_15px_rgba(14,165,233,0.25)]',
          textColor: 'text-sky-400',
          desc: 'Tutor de Gramática • Análisis sintáctico y de estructura conversacional.'
        };
      case 'testmaker':
        return {
          accent: '#6366f1',
          borderActive: 'border-indigo-500',
          bgActive: 'bg-indigo-500 text-black',
          bgHover: 'hover:bg-indigo-500/20 hover:text-indigo-400',
          glow: 'shadow-[0_0_15px_rgba(99,102,241,0.25)]',
          textColor: 'text-indigo-400',
          desc: 'TOEFL Micro-Simulacros • Evaluaciones adaptativas calibradas al formato ITP.'
        };
      case 'grammar':
        return {
          accent: '#d946ef',
          borderActive: 'border-fuchsia-500',
          bgActive: 'bg-fuchsia-500 text-black',
          bgHover: 'hover:bg-fuchsia-500/20 hover:text-fuchsia-400',
          glow: 'shadow-[0_0_15px_rgba(217,70,239,0.25)]',
          textColor: 'text-fuchsia-400',
          desc: 'TOEFL Structure Lab • Diagnóstico y entrenamiento de precisión de redacción académica.'
        };
      default:
        return {
          accent: '#A8D301',
          borderActive: 'border-[#A8D301]',
          bgActive: 'bg-[#A8D301] text-black',
          bgHover: 'hover:bg-[#A8D301]/20 hover:text-[#A8D301]',
          glow: 'shadow-[0_0_15px_rgba(168,211,1,0.25)]',
          textColor: 'text-white',
          desc: 'Laboratorio de Práctica AI'
        };
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Header with back button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('landing')}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
              🤖 Neural Engine Lab <span className="text-xs bg-brand-lime/20 text-brand-lime border border-brand-lime/30 font-mono px-2.5 py-0.5 rounded-full">AI Practice Tools</span>
            </h1>
            <p className="text-zinc-400 text-xs mt-1">Laboratorios neuronales interactivos con conexiones sutiles a motores de reconocimiento y síntesis bilingüe.</p>
          </div>
        </div>

        {/* Lab Picker tabs */}
        <div className="flex bg-zinc-950 p-3 rounded-2xl border border-zinc-900 flex-wrap gap-4 items-center justify-start min-h-[64px]">
          <button
            onClick={() => setActiveTabSafe('gallery')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer duration-150 ease-out border-2 ${
              activeLab === 'gallery' 
                ? 'bg-[#A8D301] text-black border-[#A8D301] transform -translate-y-[4px] shadow-[0_4px_0_0_#4d7c0f,0_15px_20px_rgba(168,211,1,0.3)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#4d7c0f,0_20px_30px_rgba(168,211,1,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#4d7c0f,0_4px_10px_rgba(168,211,1,0.15)]' 
                : 'text-zinc-400 bg-zinc-950/80 border-neutral-900 transform -translate-y-[2px] shadow-[0_2px_0_0_#171717,0_8px_12px_rgba(0,0,0,0.5)] hover:-translate-y-[4px] hover:text-[#A8D301] hover:border-[#A8D301]/50 hover:shadow-[0_4px_0_0_#171717,0_12px_20px_rgba(168,211,1,0.15)] active:translate-y-0'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Vitrina de Labs</span>
          </button>
          <button
            onClick={() => setActiveTabSafe('pronunciation')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer duration-150 ease-out border-2 ${
              activeLab === 'pronunciation' 
                ? 'bg-[#84cc16] text-black border-[#84cc16] transform -translate-y-[4px] shadow-[0_4px_0_0_#4d7c0f,0_15px_20px_rgba(132,204,22,0.3)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#4d7c0f,0_20px_30px_rgba(132,204,22,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#4d7c0f,0_4px_10px_rgba(132,204,22,0.15)]' 
                : 'text-zinc-400 bg-zinc-950/80 border-neutral-900 transform -translate-y-[2px] shadow-[0_2px_0_0_#171717,0_8px_12px_rgba(0,0,0,0.5)] hover:-translate-y-[4px] hover:text-[#84cc16] hover:border-[#84cc16]/50 hover:shadow-[0_4px_0_0_#171717,0_12px_20px_rgba(132,204,22,0.15)] active:translate-y-0'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>AI Pronunciation</span>
          </button>
          <button
            onClick={() => setActiveTabSafe('listening')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer duration-150 ease-out border-2 ${
              activeLab === 'listening' 
                ? 'bg-amber-500 text-black border-amber-500 transform -translate-y-[4px] shadow-[0_4px_0_0_#b45309,0_15px_20px_rgba(245,158,11,0.3)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#b45309,0_20px_30px_rgba(245,158,11,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#b45309,0_4px_10px_rgba(245,158,11,0.15)]' 
                : 'text-zinc-400 bg-zinc-950/80 border-neutral-900 transform -translate-y-[2px] shadow-[0_2px_0_0_#171717,0_8px_12px_rgba(0,0,0,0.5)] hover:-translate-y-[4px] hover:text-amber-400 hover:border-amber-500/50 hover:shadow-[0_4px_0_0_#171717,0_12px_20px_rgba(245,158,11,0.15)] active:translate-y-0'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>AI Listening</span>
          </button>
          <button
            onClick={() => setActiveTabSafe('safezone')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer duration-150 ease-out border-2 ${
              activeLab === 'safezone' 
                ? 'bg-[#10b981] text-black border-[#10b981] transform -translate-y-[4px] shadow-[0_4px_0_0_#047857,0_15px_20px_rgba(16,185,129,0.3)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#047857,0_20px_30px_rgba(16,185,129,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#047857,0_4px_10px_rgba(16,185,129,0.15)]' 
                : 'text-zinc-400 bg-zinc-950/80 border-neutral-900 transform -translate-y-[2px] shadow-[0_2px_0_0_#171717,0_8px_12px_rgba(0,0,0,0.5)] hover:-translate-y-[4px] hover:text-[#10b981] hover:border-[#10b981]/50 hover:shadow-[0_4px_0_0_#171717,0_12px_20px_rgba(16,185,129,0.15)] active:translate-y-0'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 animate-pulse" />
            <span>SafeZone Chat</span>
          </button>
          <button
            onClick={() => setActiveTabSafe('tutor')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer duration-150 ease-out border-2 ${
              activeLab === 'tutor' 
                ? 'bg-sky-500 text-black border-sky-500 transform -translate-y-[4px] shadow-[0_4px_0_0_#0369a1,0_15px_20px_rgba(14,165,233,0.3)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#0369a1,0_20px_30px_rgba(14,165,233,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#0369a1,0_4px_10px_rgba(14,165,233,0.15)]' 
                : 'text-zinc-400 bg-zinc-950/80 border-neutral-900 transform -translate-y-[2px] shadow-[0_2px_0_0_#171717,0_8px_12px_rgba(0,0,0,0.5)] hover:-translate-y-[4px] hover:text-sky-400 hover:border-sky-500/50 hover:shadow-[0_4px_0_0_#171717,0_12px_20px_rgba(14,165,233,0.15)] active:translate-y-0'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>AI Tutor 24/7</span>
          </button>
          <button
            onClick={() => setActiveTabSafe('testmaker')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer duration-150 ease-out border-2 ${
              activeLab === 'testmaker' 
                ? 'bg-indigo-600 border-indigo-500 text-white transform -translate-y-[4px] shadow-[0_4px_0_0_#4338ca,0_15px_20px_rgba(99,102,241,0.3)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#4338ca,0_20px_30px_rgba(99,102,241,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#4338ca,0_4px_10px_rgba(99,102,241,0.15)]' 
                : 'text-zinc-400 bg-zinc-950/80 border-neutral-900 transform -translate-y-[2px] shadow-[0_2px_0_0_#171717,0_8px_12px_rgba(0,0,0,0.5)] hover:-translate-y-[4px] hover:text-indigo-400 hover:border-indigo-500/50 hover:shadow-[0_4px_0_0_#171717,0_12px_20px_rgba(99,102,241,0.15)] active:translate-y-0'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>TOEFL Simulator</span>
          </button>
          <button
            onClick={() => setActiveTabSafe('grammar')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer duration-150 ease-out border-2 ${
              activeLab === 'grammar' 
                ? 'bg-fuchsia-600 border-fuchsia-500 text-white transform -translate-y-[4px] shadow-[0_4px_0_0_#a21caf,0_10px_20px_rgba(217,70,239,0.3)] hover:-translate-y-[5px] hover:shadow-[0_5px_0_0_#a21caf,0_12px_24px_rgba(217,70,239,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#a21caf,0_4px_10px_rgba(217,70,239,0.15)]' 
                : 'text-fuchsia-400 bg-fuchsia-950/20 hover:border-fuchsia-400 border-fuchsia-500/30 transform -translate-y-[2px] shadow-[0_2px_0_0_#1c1917,0_8px_12px_rgba(0,0,0,0.5)] hover:-translate-y-[4px] hover:text-fuchsia-300 hover:border-fuchsia-400/50 hover:shadow-[0_4px_0_0_#1c1917,0_12px_20px_rgba(217,70,239,0.15)] active:translate-y-0'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>TOEFL Structure Lab</span>
          </button>
        </div>
      </div>

      {/* Lab Wrapper content */}
      <div className="space-y-8">
        {/* Dynamic AI Connection Status Line */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
          <div className="flex items-center gap-2 text-xs">
            <Cpu className="w-4 h-4 text-[#A8D301] animate-pulse" />
            <span className="font-mono text-zinc-300">Little Tec Speech API Client:</span>
            <span className="font-mono text-[#28E101] font-bold">Activo (Fuzzy-Match Fallback Listo)</span>
          </div>
          
          <div className="flex items-center gap-4 text-[10px] text-zinc-500 font-mono">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Groq LLM: Online</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>ElevenLabs API: Ready</span>
            </div>
          </div>
        </div>

        {/* Panel de Nivelación MCER */}
        <AnimatePresence mode="wait">
          {activeLab !== 'gallery' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-6 bg-zinc-950/60 border border-zinc-900 rounded-3xl relative overflow-hidden backdrop-blur-xl"
            >
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-br opacity-[0.03] rounded-full blur-[40px] pointer-events-none" style={{ backgroundColor: getLabTheme().accent }} />
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                <div className="space-y-1.5 text-center md:text-left">
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-zinc-500 font-bold">
                    PANEL DE CONFIGURACIÓN DE APRENDIZAJE
                  </span>
                  <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center justify-center md:justify-start gap-2">
                    🎯 RANGO MCER CALIBRADO: <span className="font-mono text-xl px-2.5 py-0.5 rounded-lg bg-zinc-900 border border-zinc-800" style={{ color: getLabTheme().accent }}>{currentCEFRLevel}</span>
                  </h2>
                  <p className="text-xs text-zinc-400 font-mono">
                    {getLabTheme().desc}
                  </p>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <span className="text-[9px] font-mono tracking-wider text-zinc-500 font-bold uppercase">
                    CAMBIAR NIVEL DE LA SESIÓN EN TIEMPO REAL
                  </span>
                  <div className="flex bg-zinc-900/90 p-1 border border-zinc-800 rounded-2xl gap-1">
                    {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'LIBRE'] as const).map((lvl) => {
                      const isActive = currentCEFRLevel === lvl;
                      return (
                        <button
                          key={lvl}
                          onClick={() => setCurrentCEFRLevel(lvl)}
                          className={`px-3 py-2 rounded-xl text-xs font-black transition-all cursor-pointer border ${
                            isActive
                              ? `${getLabTheme().bgActive} ${getLabTheme().borderActive} ${getLabTheme().glow} scale-105`
                              : `text-zinc-500 bg-transparent border-transparent ${getLabTheme().bgHover}`
                          }`}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {activeLab === 'gallery' ? (
            <motion.div
              key="gallery-wrapper"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Header inside gallery with View Switcher */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-950/40 p-4 rounded-2xl border border-zinc-900">
                <div>
                  <h2 className="text-sm font-black tracking-wider uppercase text-zinc-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#A8D301] animate-pulse" />
                    <span>Selección de Laboratorios Neuronales</span>
                  </h2>
                  <p className="text-[11px] text-zinc-500 font-medium mt-0.5">Elige tu campo de entrenamiento impulsado por inteligencia artificial bilingüe.</p>
                </div>

                {/* Switcher tabs */}
                <div className="flex items-center bg-zinc-900/80 p-1 rounded-xl border border-zinc-800 self-stretch sm:self-auto">
                  <button
                    onClick={() => setViewMode('deck')}
                    className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'deck'
                        ? 'bg-[#A8D301] text-black shadow-md font-bold'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Baraja de Poder</span>
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#A8D301] text-black shadow-md font-bold'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                    <span>Cuadrícula</span>
                  </button>
                </div>
              </div>

              {/* View Rendering */}
              {viewMode === 'deck' ? (
                <div className="flex flex-col items-center justify-center py-6">
                  {/* Instructions Hint */}
                  <div className="text-center mb-6 text-[10px] text-slate-300 font-mono flex items-center gap-1.5 bg-zinc-950/30 px-3 py-1.5 rounded-full border border-zinc-900/50">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#22D3EE] animate-ping" />
                    <span>Tip: Arrastra la carta para hojearla o haz clic en la del frente para entrar</span>
                  </div>

                  {/* Horizontal container with arrows on the sides of the pile */}
                  <div className="w-full max-w-4xl flex items-center justify-between gap-2 sm:gap-6 relative min-h-[460px] px-2 sm:px-4">
                    {/* Left Arrow Button */}
                    <button
                      onClick={() => setDeckIndex((prev) => (prev - 1 + 3) % 3)}
                      className="p-3 bg-zinc-950/90 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded-full text-zinc-400 hover:text-[#22D3EE] active:scale-90 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.5)] z-30 group"
                    >
                      <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                    </button>

                    {/* 3D Card Stack Container */}
                    <div 
                      className="relative flex-1 max-w-md h-[430px] flex items-center justify-center overflow-visible select-none"
                      style={{ perspective: 1200, transformStyle: "preserve-3d" }}
                    >
                      {[
                        {
                          id: 'safezone' as const,
                          name: 'THE BRIDGE',
                          icon: ShieldCheck,
                          color: 'text-[#10b981]',
                          borderColor: 'border-[#10b981]/60',
                          glowColor: 'rgba(16,185,129,0.25)',
                          badge: 'INMERSIÓN IA & PRONUNCIACIÓN',
                          desc: 'Practica tu inglés real en escenarios inmersivos interactivos y juegos de rol con IA sin estrés ni juicios.',
                          benefit: 'Vence el miedo, mejora tu acento y consolida tu confianza conversacional.',
                          btnBg: 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30 hover:bg-[#10b981]/20',
                          mcer: 'B1 - C2',
                          toefl: 'TOEFL Speaking • Interactive',
                          toeflDesc: 'Práctica conversacional inmersiva alineada con estándares de Speaking y Fluidez.'
                        },
                        {
                          id: 'testmaker' as const,
                          name: 'TEST MAKER',
                          icon: ClipboardCheck,
                          color: 'text-indigo-400',
                          borderColor: 'border-indigo-500/60',
                          glowColor: 'rgba(99,102,241,0.25)',
                          badge: 'EVALUACIÓN ADAPTATIVA',
                          desc: 'Genera exámenes, quizzes y simulacros dinámicos basados en tus temas favoritos para medir tu comprensión en tiempo real.',
                          benefit: 'Pon a prueba tu agilidad mental y prepárate con simulaciones para certificaciones.',
                          btnBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 hover:bg-indigo-500/20',
                          mcer: 'A1 - C1',
                          toefl: 'TOEFL Mock • Diagnostic Exam',
                          toeflDesc: 'Simulaciones diagnósticas ajustadas a la estructura y rúbrica TOEFL oficial.'
                        },
                        {
                          id: 'tutor' as const,
                          name: 'AI TUTOR',
                          icon: GraduationCap,
                          color: 'text-sky-500',
                          borderColor: 'border-sky-500/60',
                          glowColor: 'rgba(14,165,233,0.25)',
                          badge: 'APOYO PEDAGÓGICO 24/7',
                          desc: 'Tu copiloto de aprendizaje personal. Resuelve dudas gramaticales al instante, explica conceptos complejos y sugiere modismos.',
                          benefit: 'Explicaciones lógicas, soporte académico continuo y tutoría a tu propio ritmo.',
                          btnBg: 'bg-sky-500/10 text-sky-500 border-sky-500/30 hover:bg-sky-500/20',
                          mcer: 'A1 - C2',
                          toefl: 'TOEFL Prep • Academic Grammar',
                          toeflDesc: 'Explicaciones gramaticales de alto nivel compatibles con el marco académico de TOEFL.'
                        }
                      ].map((tool, index) => {
                        const IconComp = tool.icon;
                        
                        // Ring difference modulo 3
                        const relPos = (index - deckIndex + 3) % 3;
                        const isActive = relPos === 0;

                        // Visual stacking rules based on 3-tier relative positions
                        const scale = isActive ? 1.0 : (relPos === 1 ? 0.95 : 0.90);
                        const translateY = isActive ? 0 : (relPos === 1 ? -24 : -48);
                        const zIndex = isActive ? 20 : (relPos === 1 ? 10 : 5);
                        const opacity = isActive ? 1.0 : (relPos === 1 ? 0.65 : 0.35);
                        const blurPx = isActive ? 0 : (relPos === 1 ? 1.8 : 3.5);

                        return (
                          <motion.div
                            key={tool.id}
                            drag={isActive ? "x" : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.6}
                            onDragEnd={(event, info) => {
                              if (isActive && Math.abs(info.offset.x) > 90) {
                                if (info.offset.x > 0) {
                                  // Swipe right: previous card
                                  setDeckIndex((prev) => (prev - 1 + 3) % 3);
                                } else {
                                  // Swipe left: next card
                                  setDeckIndex((prev) => (prev + 1) % 3);
                                }
                              }
                            }}
                            animate={{
                              scale: scale,
                              opacity: opacity,
                              y: translateY,
                              zIndex: zIndex,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 24
                            }}
                            whileHover={isActive ? { y: -8, scale: 1.02 } : {}}
                            onClick={() => {
                              if (!isActive) {
                                setDeckIndex(index);
                              } else {
                                // If active, simple click triggers routing direct access to the tool!
                                setActiveTabSafe(tool.id);
                              }
                            }}
                            className={`absolute w-full max-w-[340px] sm:max-w-[370px] h-[390px] border-2 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                              isActive
                                ? `${tool.borderColor} bg-[#0b0f19] cursor-pointer shadow-[0_15px_40px_-10px_${tool.glowColor},0_25px_60px_rgba(0,0,0,0.95)]`
                                : 'border-zinc-900 bg-[#05060b] hover:border-zinc-800/80 cursor-pointer'
                            }`}
                            style={{
                              filter: `blur(${blurPx}px)`,
                              transformStyle: 'preserve-3d',
                            }}
                          >
                            {/* Card Content */}
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <div className={`p-3 bg-zinc-900/80 rounded-2xl border border-zinc-800 ${tool.color}`}>
                                  <IconComp className="w-5 h-5" />
                                </div>
                                <span className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-400 px-2 py-0.5 bg-zinc-950 rounded-lg border border-zinc-900">
                                  {tool.badge}
                                </span>
                              </div>

                              <div className="space-y-1.5">
                                <h3 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                                  {tool.name}
                                  {isActive && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
                                  )}
                                </h3>
                                <p className="text-xs text-zinc-300 leading-relaxed">{tool.desc}</p>
                                <p className="text-[10px] text-zinc-400 font-semibold italic leading-relaxed pt-0.5">
                                  {tool.toeflDesc}
                                </p>
                              </div>

                              {/* Sello de Autoridad Académica */}
                              <div className="flex items-center justify-between gap-2 pt-1">
                                <span className="px-2 py-0.5 bg-zinc-950 text-zinc-300 text-[8px] font-mono font-black uppercase tracking-wider border border-zinc-900 rounded-md flex items-center gap-1">
                                  <span className="w-1 h-1 rounded-full bg-[#A8D301] animate-pulse" />
                                  Nivel: MCER {tool.mcer}
                                </span>
                                <div className="flex items-center gap-1 text-[8px] font-mono font-black text-zinc-400 bg-zinc-950/60 border border-zinc-900/40 px-2 py-0.5 rounded-md">
                                  <Award className="w-2.5 h-2.5 text-[#A8D301]" />
                                  <span>{tool.toefl}</span>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3 pt-3 border-t border-zinc-900/60">
                              <div className="bg-zinc-950/40 border border-zinc-900/50 rounded-xl p-2.5">
                                <span className="text-[9px] font-mono font-bold uppercase text-zinc-400 block mb-0.5">Impacto Directo:</span>
                                <p className="text-[10px] text-zinc-300 font-medium leading-normal">{tool.benefit}</p>
                              </div>

                              {isActive ? (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveTabSafe(tool.id);
                                  }}
                                  className={`w-full py-2 px-4 rounded-xl text-xs font-black uppercase tracking-wider border transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 group active:translate-y-[2px] active:border-b-[2px] ${tool.btnBg} border-b-[4px] border-b-current/20`}
                                >
                                  <span>ENTRAR AL LAB</span>
                                  <span className="text-[10px] transition-transform group-hover:translate-x-1">➔</span>
                                </button>
                              ) : (
                                <div className="text-center py-1.5">
                                  <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">
                                    Clic para traer al frente
                                  </span>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Right Arrow Button */}
                    <button
                      onClick={() => setDeckIndex((prev) => (prev + 1) % 3)}
                      className="p-3 bg-zinc-950/90 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded-full text-zinc-400 hover:text-[#22D3EE] active:scale-90 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.5)] z-30 group"
                    >
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                  {/* Dots indicator at the bottom with glowing cian active dot */}
                  <div className="flex gap-2.5 mt-4">
                    {[0, 1, 2].map((idx) => (
                      <button
                        key={idx}
                        onClick={() => setDeckIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === deckIndex
                            ? 'w-6 bg-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                            : 'w-2 bg-zinc-800 hover:bg-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                /* Classic Grid View */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      id: 'pronunciation' as const,
                      name: 'AI Pronunciation Lab',
                      icon: Mic,
                      color: 'text-[#A8D301]',
                      bgGlow: 'hover:shadow-[0_0_30px_rgba(168,211,1,0.15)] hover:border-[#A8D301]/40',
                      badge: 'FONÉTICA EN TIEMPO REAL',
                      desc: 'Analiza tu dicción en tiempo real. Compara tu pronunciación y recibe feedback detallado para pulir tu acento al instante.',
                      benefit: 'Mejora tu fluidez y entonación de manera natural.',
                      btnBg: 'bg-[#A8D301]/10 text-[#A8D301] border-[#A8D301]/30 hover:bg-[#A8D301]/20',
                      mcer: 'A2 - C2',
                      toefl: 'TOEFL Speaking • IELTS',
                      toeflDesc: 'Alineado a los criterios de evaluación oral de la sección Speaking de TOEFL iBT.'
                    },
                    {
                      id: 'listening' as const,
                      name: 'AI Listening Lab',
                      icon: Headphones,
                      color: 'text-amber-500',
                      bgGlow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] hover:border-amber-500/40',
                      badge: 'ENTRENAMIENTO AUDITIVO',
                      desc: 'Perfecciona tu comprensión auditiva con dictados dinámicos, ejercicios adaptativos y transcripciones inteligentes creadas por IA.',
                      benefit: 'Entrena tu oído para entender cualquier acento nativo.',
                      btnBg: 'bg-amber-500/10 text-amber-500 border-amber-500/30 hover:bg-amber-500/20',
                      mcer: 'A1 - C2',
                      toefl: 'TOEFL Listening • IELTS',
                      toeflDesc: 'Diseñado con base en las métricas de retención auditiva para TOEFL Listening.'
                    },
                    {
                      id: 'safezone' as const,
                      name: 'SafeZone Chat',
                      icon: ShieldCheck,
                      color: 'text-[#10b981]',
                      bgGlow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-[#10b981]/40',
                      badge: 'CONVERSACIÓN CONTROLADA',
                      desc: 'Conversa con tranquilidad en entornos simulados e interactivos de juego de roles. Ideal para entrevistas de trabajo, viajes y más.',
                      benefit: 'Supera el miedo a hablar y consolida tu confianza.',
                      btnBg: 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30 hover:bg-[#10b981]/20',
                      mcer: 'B1 - C2',
                      toefl: 'TOEFL Speaking • Interactive',
                      toeflDesc: 'Práctica conversacional inmersiva alineada con estándares de Speaking y Fluidez.'
                    },
                    {
                      id: 'tutor' as const,
                      name: 'AI Tutor 24/7',
                      icon: GraduationCap,
                      color: 'text-sky-500',
                      bgGlow: 'hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] hover:border-sky-500/40',
                      badge: 'MENTORÍA PERSONALIZADA',
                      desc: 'Un tutor privado de inglés disponible en todo momento para resolver tus dudas gramaticales, sugerir modismos y guiarte.',
                      benefit: 'Explicaciones lógicas y personalizadas a tu nivel.',
                      btnBg: 'bg-sky-500/10 text-sky-500 border-sky-500/30 hover:bg-sky-500/20',
                      mcer: 'A1 - C2',
                      toefl: 'TOEFL Prep • Academic Grammar',
                      toeflDesc: 'Explicaciones gramaticales de alto nivel compatibles con el marco académico de TOEFL.'
                    },
                    {
                      id: 'testmaker' as const,
                      name: 'TOEFL Simulator Core',
                      icon: ClipboardCheck,
                      color: 'text-indigo-400',
                      bgGlow: 'hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] hover:border-indigo-500/40',
                      badge: 'SIMULACRO DE CERTIFICACIÓN',
                      desc: 'Ejecuta micro-simulacros adaptativos de TOEFL y califica tu precisión con el motor determinista de Athena.',
                      benefit: 'Prepárate con total seguridad para certificaciones oficiales con el motor de auditoría de Athena.',
                      btnBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 hover:bg-indigo-500/20',
                      mcer: 'A1 - C1',
                      toefl: 'TOEFL Mock • Diagnostic Exam',
                      toeflDesc: 'Simulaciones diagnósticas ajustadas a la estructura y rúbrica TOEFL oficial.'
                    },
                    {
                      id: 'grammar' as const,
                      name: 'TOEFL Structure Lab',
                      icon: PenTool,
                      color: 'text-fuchsia-400',
                      bgGlow: 'hover:shadow-[0_0_30px_rgba(217,70,239,0.15)] hover:border-fuchsia-500/40',
                      badge: 'STRUCTURE & WRITTEN EXPRESSION',
                      desc: 'Analiza tu texto en tiempo real. Identifica, subraya y etiqueta errores según las categorías del TOEFL con explicaciones pedagógicas formales.',
                      benefit: 'Entrenamiento de precisión con Score de 0 a 30 puntos.',
                      btnBg: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30 hover:bg-fuchsia-500/20',
                      mcer: 'A2 - C2',
                      toefl: 'TOEFL Structure • Written Expression',
                      toeflDesc: 'Especialización formal y simulación de la sección de estructura gramatical de exámenes oficiales.'
                    }
                  ].map((tool) => {
                    const IconComp = tool.icon;
                    return (
                      <div 
                        key={tool.id} 
                        className={`bg-[#05060b]/90 border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 backdrop-blur-xl ${tool.bgGlow}`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className={`p-3 bg-zinc-900/80 rounded-2xl border border-zinc-800 ${tool.color}`}>
                              <IconComp className="w-6 h-6" />
                            </div>
                            <span className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-500 px-2.5 py-1 bg-zinc-950 rounded-lg border border-zinc-900">
                              {tool.badge}
                            </span>
                          </div>
                          
                          <div>
                            <h3 className="text-lg font-black tracking-tight text-white mb-1">{tool.name}</h3>
                            <p className="text-xs text-zinc-400 leading-relaxed mb-1.5">{tool.desc}</p>
                            <p className="text-[10px] text-zinc-500 font-semibold italic leading-relaxed mb-3">
                              {tool.toeflDesc}
                            </p>

                            {/* Sello de Autoridad Académica */}
                            <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-900/40">
                              <span className="px-2 py-0.5 bg-zinc-950 text-zinc-300 text-[8px] font-mono font-black uppercase tracking-wider border border-zinc-900 rounded-md flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-[#A8D301] animate-pulse" />
                                Nivel: MCER {tool.mcer}
                              </span>
                              <div className="flex items-center gap-1 text-[8px] font-mono font-black text-zinc-400 bg-zinc-950/60 border border-zinc-900/40 px-2 py-0.5 rounded-md">
                                <Award className="w-2.5 h-2.5 text-[#A8D301]" />
                                <span>{tool.toefl}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-zinc-900 space-y-4">
                          <div className="bg-zinc-950/40 border border-zinc-900/60 rounded-xl p-3">
                            <span className="text-[10px] font-mono font-bold uppercase text-zinc-500 block mb-1">Impacto Directo:</span>
                            <p className="text-[11px] text-zinc-300 font-medium leading-normal">{tool.benefit}</p>
                          </div>

                          <button
                            onClick={() => setActiveTabSafe(tool.id)}
                            className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group ${tool.btnBg}`}
                          >
                            <span>Comenzar Práctica</span>
                            <span className="text-[10px] transition-transform group-hover:translate-x-1">➔</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : activeLab === 'pronunciation' ? (
            <motion.div
              key="pronunciation"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 75, damping: 14 }}
            >
              <PronunciationLab selectedLevel={currentCEFRLevel === 'LIBRE' ? 'B2' : currentCEFRLevel} onLevelSelect={setCurrentCEFRLevel} />
            </motion.div>
          ) : activeLab === 'listening' ? (
            <motion.div
              key="listening"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 75, damping: 14 }}
            >
              <AIListeningLab selectedLevel={currentCEFRLevel === 'LIBRE' ? 'B2' : currentCEFRLevel} onLevelSelect={setCurrentCEFRLevel} />
            </motion.div>
          ) : activeLab === 'safezone' ? (
            <motion.div
              key="safezone"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 75, damping: 14 }}
            >
              {!enteredSafeZone ? (
                <SafeZonePortalBridge onEnterSafeZone={() => setEnteredSafeZone(true)} />
              ) : (
                <SafeZoneCockpit selectedLevel={currentCEFRLevel} onLevelSelect={setCurrentCEFRLevel} />
              )}
            </motion.div>
          ) : activeLab === 'tutor' ? (
            <motion.div
              key="tutor"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 75, damping: 14 }}
            >
              {!enteredTutor ? (
                <TutorWarpBridge onWarpComplete={() => setEnteredTutor(true)} />
              ) : (
                <AITutorCockpit selectedLevel={currentCEFRLevel === 'LIBRE' ? 'B2' : currentCEFRLevel} onLevelSelect={setCurrentCEFRLevel} />
              )}
            </motion.div>
          ) : activeLab === 'testmaker' ? (
            <motion.div
              key="testmaker"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 75, damping: 14 }}
            >
              <TestMakerModule 
                active={enteredTestMaker} 
                isTransitioning={isTestMakerTransitioning}
                selectedLevel={currentCEFRLevel === 'LIBRE' ? 'B2' : currentCEFRLevel}
                onTriggerTransition={() => {
                  if (!isTestMakerTransitioning && !enteredTestMaker) {
                    setIsTestMakerTransitioning(true);
                  } else {
                    setIsTestMakerTransitioning(false);
                    setEnteredTestMaker(true);
                  }
                }}
                onLevelAdvance={() => {
                  const levels: Array<'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'LIBRE'> = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'LIBRE'];
                  const idx = levels.indexOf(currentCEFRLevel);
                  if (idx !== -1 && idx < levels.length - 1) {
                    setCurrentCEFRLevel(levels[idx + 1]);
                  }
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="grammar"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 75, damping: 14 }}
            >
              <GrammarFixerModule 
                active={enteredGrammar}
                isTransitioning={isGrammarTransitioning}
                selectedLevel={currentCEFRLevel === 'LIBRE' ? 'B2' : currentCEFRLevel}
                onTriggerTransition={() => {
                  if (!isGrammarTransitioning && !enteredGrammar) {
                    setIsGrammarTransitioning(true);
                  } else {
                    setIsGrammarTransitioning(false);
                    setEnteredGrammar(true);
                  }
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  function setActiveTabSafe(tab: 'gallery' | 'pronunciation' | 'listening' | 'safezone' | 'tutor' | 'testmaker' | 'grammar') {
    setActiveLab(tab);
  }
}
