'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from "@/src/components/ui/card";
import { Spotlight } from "@/src/components/ui/spotlight";
import { SplineScene } from "@/src/components/ui/spline-scene";
import { VoiceWaveEvaluator } from "./ai/VoiceWaveEvaluator";
import { useApp } from "@/src/context/AppContext";
import { PhrasePractice } from "../types";
import { 
  Sparkles, MessageSquare, Bot, Languages, Check, ArrowRight, X, 
  Flame, Target, Brain, Award, Star, BookOpen, Volume2, Mic 
} from "lucide-react";

const tecLingoColors = {
  limeGreen: '#A8D301',
  limeGreenLight: '#CCFF00',
  darkGreen: '#167A00',
  pureGreen: '#28E101'
};

export function TecLingoHero() {
  const { 
    stats, 
    achievements, 
    currentPhrase, 
    practiceList, 
    setPhrase,
    isListening,
    evaluationResult
  } = useApp();

  const [showDemoModal, setShowDemoModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'practice' | 'achievements'>('practice');

  return (
    <section className="bg-transparent min-h-screen flex items-center justify-center p-3 md:p-10 overflow-hidden font-sans">
      <Card className="w-full max-w-7xl h-auto lg:h-[800px] bg-[#050505]/85 backdrop-blur-xl border border-zinc-900/80 relative overflow-hidden flex flex-col justify-between rounded-[40px] shadow-2xl">
        
        {/* LIGHT SPOTLIGHT (Cursor-tracking lantern spotlight) */}
        <Spotlight size={420} />
        
        {/* Ambient Gradient overlay from the design pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(168,211,1,0.11)_0%,rgba(40,225,1,0.03)_40%,transparent_70%)] pointer-events-none" />
        
        {/* Subtle grid background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none opacity-20" />

        {/* Brand Header Navbar with chat bubble in 'o' style */}
        <nav className="relative z-30 px-6 md:px-12 pt-8 flex justify-between items-center w-full">
          <div className="flex items-center gap-2 select-none group">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden border transition-all duration-300 group-hover:scale-105"
              style={{ background: `linear-gradient(135deg, ${tecLingoColors.darkGreen} 0%, #000000 100%)`, borderColor: tecLingoColors.limeGreen }}
            >
              <Languages className="w-5 h-5 text-white" />
            </div>
            
            {/* Styled "TecLingoInglés.com" logo featuring chatbot bubble inside the 'o' */}
            <div className="flex items-center">
              <span className="text-2xl font-black tracking-tight text-white flex items-center">
                TecLing
                {/* Chat bubble 'o' with glowing dot */}
                <span className="relative inline-flex items-center justify-center mx-[1.5px] w-6 h-6 bg-gradient-to-br from-[#A8D301] to-[#28E101] rounded-full text-[10px] text-black font-black shadow-[0_0_12px_rgba(40,225,1,0.4)]">
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-black rounded-full flex items-center justify-center">
                    <span className="w-1 h-1 bg-[#28E101] rounded-full animate-pulse" />
                  </span>
                  <MessageSquare className="w-3.5 h-3.5 text-black fill-current" />
                </span>
                Inglés<span style={{ color: tecLingoColors.limeGreen }}>.com</span>
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {/* Quick stats on Navbar */}
            <div className="flex items-center gap-4 bg-zinc-900/60 border border-zinc-800 px-4 py-1.5 rounded-full text-xs">
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-500 fill-current" />
                <span className="font-bold text-zinc-300">{stats.currentStreak} d racha</span>
              </div>
              <div className="w-px h-3 bg-zinc-800" />
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-bold text-zinc-300">{stats.xpPoints} XP</span>
              </div>
            </div>
            
            <button 
              onClick={() => setShowDemoModal(true)}
              className="text-xs bg-zinc-900 hover:bg-zinc-850 text-white font-bold px-4 py-2 rounded-xl border border-zinc-800 transition-all cursor-pointer"
            >
              Tutor Personal IA
            </button>
          </div>
        </nav>

        {/* Content Section: Practice Hub & 3D Assistant Grid */}
        <div className="relative z-20 flex-1 grid lg:grid-cols-12 gap-8 px-6 md:px-12 py-6 items-center w-full">
          
          {/* LEFT BENTO BLOCK: INTERACTIVE PRACTICE, METHODOLOGY & BRAND ENGAGEMENT (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-6 h-full justify-center">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#167A00]/25 border border-[#A8D301]/40 rounded-full self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-[#28E101] animate-pulse"></span>
                <span className="text-[10px] uppercase tracking-widest font-black text-[#A8D301]">
                  New: AI Learning Engine 2.0
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[0.95] text-white">
                Aprende Inglés <br />
                <span className="text-zinc-600">sin barreras.</span>
              </h1>
              
              <p className="text-sm md:text-base text-zinc-400 max-w-xl leading-relaxed">
                TecLingoInglés.com fusiona el aprendizaje divertido con Inteligencia Artificial conversacional de punta. Practica pronunciación técnica con nuestro tutor <span className="text-white font-semibold">Little Tec</span>.
              </p>
            </div>

            {/* Selector Tab Layout */}
            <div className="bg-zinc-950/80 border border-zinc-900 rounded-2xl p-1.5 flex gap-2 self-start select-none">
              <button
                onClick={() => setActiveTab('practice')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'practice' 
                    ? 'bg-zinc-900 text-[#A8D301] border border-zinc-800' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Práctica Conversacional
              </button>
              <button
                onClick={() => setActiveTab('achievements')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'achievements' 
                    ? 'bg-zinc-900 text-[#A8D301] border border-zinc-800' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-[#A8D301]" />
                <span>Muro de Logros ({achievements.filter(a => a.unlockedAt).length})</span>
              </button>
            </div>

            {/* Dynamic Content Frame */}
            <div className="flex-1 min-h-[300px] flex flex-col justify-start">
              {activeTab === 'practice' ? (
                <div className="space-y-4">
                  {/* Active Practice Frame */}
                  <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900 flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#A8D301]" />
                      Frase Objetivo Actual
                    </span>
                    <h3 className="text-lg md:text-xl font-extrabold text-white">
                      "{currentPhrase.phrase}"
                    </h3>
                    <p className="text-xs text-zinc-400 italic">
                      Significado: {currentPhrase.translation}
                    </p>
                  </div>

                  {/* Dynamic Voice Evaluator Widget (The requested custom wave component) */}
                  <VoiceWaveEvaluator />

                  {/* Switch Practice Phrases Grid */}
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold block">
                      Selecciona una Frase Tecnológica:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {practiceList.map((p, idx) => (
                        <button
                          key={idx}
                          onClick={() => setPhrase(p)}
                          className={`p-3 rounded-xl border text-left transition-all duration-200 hover:scale-[1.01] flex items-start gap-2.5 cursor-pointer ${
                            p.phrase === currentPhrase.phrase
                              ? 'bg-[#167A00]/10 border-[#A8D301]/50 text-white'
                              : 'bg-zinc-900/30 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-zinc-200'
                          }`}
                        >
                          <span className="text-[10px] font-mono text-zinc-600 mt-0.5">0{idx+1}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold truncate">{p.phrase}</p>
                            <span className="text-[9px] uppercase tracking-widest text-[#A8D301] font-bold">
                              {p.difficulty}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Dynamic Achievement Wall (Muro de Logros) */
                <div className="space-y-4">
                  {/* Top Stats Banner */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-3.5 text-center">
                      <div className="text-2xl font-black text-[#A8D301]">{stats.accuracy}%</div>
                      <span className="text-[9px] uppercase text-zinc-500 font-black tracking-widest">Precisión</span>
                    </div>
                    <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-3.5 text-center">
                      <div className="text-2xl font-black text-white">{stats.completedSessions}</div>
                      <span className="text-[9px] uppercase text-zinc-500 font-black tracking-widest">Lecciones</span>
                    </div>
                    <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-3.5 text-center">
                      <div className="text-2xl font-black text-[#28E101]">{stats.totalWordsPracticed}</div>
                      <span className="text-[9px] uppercase text-zinc-500 font-black tracking-widest">Palabras</span>
                    </div>
                  </div>

                  {/* Achievement Cards List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                    {achievements.map((ach) => {
                      const isUnlocked = !!ach.unlockedAt;
                      
                      return (
                        <div 
                          key={ach.id}
                          className={`p-4 rounded-2xl border flex items-start gap-3.5 transition-all relative overflow-hidden ${
                            isUnlocked 
                              ? 'bg-gradient-to-br from-[#167A00]/10 to-black border-[#A8D301]/30 shadow-lg shadow-[#167A00]/5' 
                              : 'bg-zinc-900/10 border-zinc-900 opacity-50'
                          }`}
                        >
                          {/* Left Icon Display */}
                          <div 
                            className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${
                              isUnlocked 
                                ? 'bg-black text-[#A8D301] border-[#A8D301]/40 shadow-inner shadow-[#A8D301]/20' 
                                : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                            }`}
                          >
                            {ach.iconName === 'Sparkles' && <Sparkles className="w-5 h-5" />}
                            {ach.iconName === 'Target' && <Target className="w-5 h-5" />}
                            {ach.iconName === 'Brain' && <Brain className="w-5 h-5" />}
                            {ach.iconName === 'Flame' && <Flame className="w-5 h-5" />}
                          </div>

                          {/* Content */}
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <h4 className={`text-sm font-bold ${isUnlocked ? 'text-white' : 'text-zinc-500'}`}>
                                {ach.title}
                              </h4>
                              {isUnlocked && (
                                <span className="text-[9px] bg-[#28E101]/25 text-[#28E101] font-black uppercase px-2 py-0.5 rounded">
                                  Logrado
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-400 leading-normal">
                              {ach.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: 3D ASSISTANT "LITTLE TEC" (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative h-[380px] lg:h-full w-full">
            
            {/* Spinning Rings & Abstract AI Assistant Visualizer elements behind Little Tec */}
            <div className="absolute w-[360px] h-[360px] lg:w-[440px] lg:h-[440px] flex items-center justify-center pointer-events-none select-none z-10">
              <div className="absolute inset-0 border-[1.5px] border-dashed border-[#A8D301]/20 rounded-full animate-[spin_120s_linear_infinite]" />
              <div className="absolute inset-6 border-[1px] border-zinc-900/60 rounded-full" />
              <div className="absolute inset-16 border-[1.5px] border-dotted border-[#A8D301]/10 rounded-full animate-[spin_80s_linear_infinite_reverse]" />
            </div>

            {/* Renderizado del Escenario Spline 3D Interactivo */}
            <div className="w-full h-full min-h-[260px] relative z-20 mix-blend-screen pt-4 pb-12">
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" // Robot spline URL
                className="w-full h-full"
              />
            </div>

            {/* Top-Right Glass Panel Indicator */}
            <div className="absolute top-4 right-0 z-30 p-4 rounded-2xl backdrop-blur-md border border-[#A8D301]/20 bg-[#167A00]/10 pointer-events-none select-none shadow-lg">
              <div className="text-[9px] uppercase tracking-wider text-[#A8D301] font-black">AI Status</div>
              <div className="text-lg font-bold text-white">Optimized</div>
              <div className="w-12 h-1 bg-[#A8D301] mt-1"></div>
            </div>

            {/* Bottom-Left Speech Level Meter */}
            <div className="absolute bottom-16 left-0 z-30 p-4 rounded-2xl w-40 backdrop-blur-md border border-[#A8D301]/20 bg-[#167A00]/10 pointer-events-none select-none shadow-lg">
              <div className="text-[9px] uppercase tracking-wider text-[#A8D301] font-black">Nivel de Habla</div>
              <div className="flex items-end gap-1 h-8 mt-2">
                <div className="w-full bg-[#A8D301] h-[30%] rounded-sm"></div>
                <div className="w-full bg-[#A8D301] h-[50%] rounded-sm"></div>
                <div className="w-full bg-[#A8D301] h-[80%] rounded-sm animate-pulse"></div>
                <div className="w-full bg-zinc-700 h-[15%] rounded-sm"></div>
              </div>
            </div>

            {/* Bottom ID Card - Clickable to open conversational bot */}
            <div 
              className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-[320px] p-5 rounded-[24px] text-center z-30 backdrop-blur-md cursor-pointer transition-all duration-300 hover:scale-[1.03] border border-[#A8D301]/25 bg-[#167A00]/12 shadow-2xl hover:border-lime-400"
              onClick={() => setShowDemoModal(true)}
            >
              <h3 className="text-2xl font-black tracking-[0.15em] text-[#28E101] flex items-center justify-center space-x-2">
                <Bot className="w-6 h-6 animate-pulse" />
                <span>LITTLE TEC</span>
              </h3>
              <p className="text-[10px] font-semibold text-zinc-400 mt-1 uppercase tracking-widest">
                Tu Asistente de IA Personal
              </p>
            </div>

          </div>
        </div>

        {/* Bottom Status Bar from Design Theme */}
        <div className="h-16 px-6 md:px-12 border-t border-zinc-900/80 flex items-center justify-between relative z-30 bg-black/40 backdrop-blur-sm">
          <div className="flex gap-8 items-center">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase text-zinc-600 font-bold tracking-widest">Latencia</span>
              <span className="text-xs font-mono text-zinc-400">14ms</span>
            </div>
            <div className="w-px h-6 bg-zinc-850" />
            <div className="flex flex-col">
              <span className="text-[9px] uppercase text-zinc-600 font-bold tracking-widest">Motor IA</span>
              <span className="text-xs font-mono text-zinc-400">TEC-V4-ULTRA</span>
            </div>
          </div>
          <div className="text-[9px] text-zinc-700 font-bold uppercase tracking-[0.3em] hidden sm:block">
            Powered by Little Tec Intelligence Engine
          </div>
        </div>

      </Card>

      {/* MODAL / COMPONENTE DE CHAT INTERACTIVO CON LITTLE TEC */}
      <AnimatePresence>
        {showDemoModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-[#0b0b0b] border border-zinc-800 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative"
            >
              
              {/* Header del Chat */}
              <div 
                className="p-5 border-b border-zinc-800 flex items-center justify-between"
                style={{ background: `linear-gradient(to right, ${tecLingoColors.darkGreen}10, transparent)` }}
              >
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{ borderColor: tecLingoColors.limeGreen, backgroundColor: '#000000' }}
                  >
                    <Bot className="w-5 h-5 animate-pulse" style={{ color: tecLingoColors.limeGreen }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                      <span>Little Tec IA</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping" />
                    </h3>
                    <p className="text-xs text-zinc-400">Tutor de Inglés Técnico Activo</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setShowDemoModal(false)}
                  className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contenedor del Chat */}
              <div className="h-[350px] overflow-y-auto p-5 space-y-4 flex flex-col scrollbar-thin scrollbar-thumb-zinc-800 text-white">
                <div className="max-w-[85%] p-3.5 rounded-2xl text-sm bg-zinc-900 border border-zinc-800 text-zinc-200 self-start rounded-tl-none">
                  ¡Hi there! Soy Little Tec, tu tutor personal de inglés con IA. ¿Qué te gustaría practicar hoy?
                </div>
                <div className="max-w-[85%] p-3.5 rounded-2xl text-sm bg-zinc-900 border border-zinc-800 text-zinc-200 self-start rounded-tl-none">
                  Puedes decirme algo en español y te ayudaré a traducirlo, o podemos practicar frases técnicas de programación. Let's learn together!
                </div>
              </div>

              {/* Chat Helper Footer */}
              <div className="p-4 bg-zinc-950/80 border-t border-zinc-900 text-center">
                <p className="text-xs text-zinc-400 mb-3">
                  ¿Quieres mejorar tu pronunciación ahora mismo?
                </p>
                <button
                  onClick={() => {
                    setShowDemoModal(false);
                    setActiveTab('practice');
                  }}
                  className="px-6 py-2.5 rounded-xl text-black font-extrabold text-xs transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer inline-flex items-center gap-2"
                  style={{ backgroundColor: tecLingoColors.limeGreen }}
                >
                  <Mic className="w-3.5 h-3.5 text-black" />
                  <span>Ir al Evaluador de Pronunciación de Voz</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
