'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Volume2, Mic, CheckSquare, Sparkles, MessageCircle, BookOpen, 
  ArrowRight, ShieldCheck, FileSpreadsheet, Headphones, Award, Compass, Heart
} from 'lucide-react';

const colors = {
  limeGreen: '#A8D301',
  pureGreen: '#28E101',
  darkGreen: '#167A00',
};

interface AccordionItem {
  id: string;
  name: string;
  category: string;
  focusTag: string;
  description: string;
  ctaText: string;
  icon: React.ComponentType<any>;
  mockupType: 'bridge' | 'listening' | 'test' | 'grammar' | 'safezone' | 'tutor';
}

const suiteItems: AccordionItem[] = [
  {
    id: 'bridge',
    name: 'THE BRIDGE',
    category: 'INMERSIÓN & PRONUNCIACIÓN',
    focusTag: 'Enfoque: Fluidez auditiva y verbal en tiempo real',
    description: 'Laboratorio de pronunciación con IA. Reconocimiento de voz, fonética palabra por palabra y retroalimentación en tiempo real.',
    ctaText: 'VAMOS AHORA',
    icon: Mic,
    mockupType: 'bridge'
  },
  {
    id: 'listening',
    name: 'LISTENING LAB',
    category: 'ENTRENAMIENTO AUDITIVO',
    focusTag: 'Enfoque: Fluidez auditiva y verbal en tiempo real',
    description: 'Laboratorio de escucha con dictado, análisis palabra por palabra y 60 frases en niveles A1 a C2 con audio TTS.',
    ctaText: 'VAMOS AHORA',
    icon: Headphones,
    mockupType: 'listening'
  },
  {
    id: 'test_maker',
    name: 'TEST MAKER',
    category: 'EVALUACIÓN ADAPTATIVA',
    focusTag: 'Enfoque: Precisión gramatical y estructura escrita',
    description: 'Exámenes interactivos con temporizador, diagnóstico CEFR automático y 60 preguntas distribuidas en 6 niveles de dominio.',
    ctaText: 'VAMOS AHORA',
    icon: Award,
    mockupType: 'test'
  },
  {
    id: 'grammar_fixer',
    name: 'GRAMMAR FIXER',
    category: 'CORRECTOR GRAMATICAL',
    focusTag: 'Enfoque: Precisión gramatical y estructura escrita',
    description: 'Analizador gramatical con puntuación, nivel CEFR y sugerencias de estilo. Incluye modo experto y retos de traducción.',
    ctaText: 'VAMOS AHORA',
    icon: FileSpreadsheet,
    mockupType: 'grammar'
  },
  {
    id: 'safezone_chat',
    name: 'SAFEZONE CHAT',
    category: 'ENTORNO SEGURO',
    focusTag: 'Enfoque: Conversación inmersiva y tutoría adaptativa',
    description: 'Práctica conversacional libre de juicios con IA emocional. Velocidad adaptable, traducciones al instante y acompañante personalizado.',
    ctaText: 'INGRESAR AL CHAT',
    icon: MessageCircle,
    mockupType: 'safezone'
  },
  {
    id: 'ai_tutor',
    name: 'AI TUTOR',
    category: 'APOYO PEDAGÓGICO 24/7',
    focusTag: 'Enfoque: Conversación inmersiva y tutoría adaptativa',
    description: 'Tutor inteligente con biblioteca gramatical MCER integrada. Consulta reglas, estructuras y ejemplos en tiempo real.',
    ctaText: 'VAMOS AHORA',
    icon: BookOpen,
    mockupType: 'tutor'
  }
];

export function SuiteAccordion() {
  const [expandedId, setExpandedId] = useState<string>('bridge');

  return (
    <section className="w-full bg-black py-20 px-4 md:px-12 border-t border-zinc-900 relative overflow-hidden select-none">
      {/* Subtle radial ambient glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#167A00]/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#A8D301]/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left Column: Static Headline Content */}
        <div className="lg:col-span-4 space-y-6 flex flex-col justify-center text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#167A00]/15 border border-[#A8D301]/25 rounded-full self-center lg:self-start">
            <Compass className="w-3.5 h-3.5 text-[#A8D301]" />
            <span className="text-[10px] tracking-widest uppercase font-black text-[#A8D301]">
              Herramientas de Élite
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.05]">
            Domina el idioma con la suite de IA académica más avanzada
          </h2>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-md">
            Experimenta el ecosistema de aprendizaje interactivo definitivo. Potenciado con tres pilares científicos esenciales: fluidez auditiva profunda, máxima precisión gramatical y tutoría adaptativa 24/7.
          </p>

          <div className="pt-2">
            <button 
              onClick={() => {
                const element = document.getElementById('institutional-carousel-section');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl border border-[#A8D301]/40 text-white font-bold text-xs hover:bg-[#167A00]/10 hover:border-[#A8D301]/70 transition-all duration-300 inline-flex items-center gap-2 group cursor-pointer"
            >
              <span>Ver Plan de Implementación</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Right Column: The Interactive Accordion Deck */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          {/* Horizontal deck - stacked vertical panels on mobile, flex row on desktop */}
          <div className="flex flex-col md:flex-row gap-3 h-[520px] md:h-[480px] w-full">
            {suiteItems.map((item) => {
              const isExpanded = expandedId === item.id;
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => setExpandedId(item.id)}
                  onMouseEnter={() => setExpandedId(item.id)}
                  className={`relative cursor-pointer overflow-hidden border transition-all duration-500 rounded-3xl flex flex-col justify-between p-5 md:p-6 ${
                    isExpanded 
                      ? 'md:flex-[3.5] bg-[#050505] border-[#A8D301]/40 shadow-2xl shadow-[#167A00]/5' 
                      : 'md:flex-[0.6] bg-[#020202] border-zinc-900 hover:border-zinc-800'
                  }`}
                  animate={{
                    flex: isExpanded ? 3.5 : 0.6
                  }}
                  transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                >
                  
                  {/* Background Radial Glow on Expanded Item */}
                  {isExpanded && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#28E101]/5 rounded-full blur-2xl pointer-events-none" />
                  )}

                  {/* HEADER AREA */}
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <div 
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                          isExpanded 
                            ? 'bg-black border-[#A8D301]/50 text-[#A8D301]' 
                            : 'bg-zinc-950 border-zinc-900 text-zinc-500'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      
                      {/* Only display item info if expanded */}
                      {isExpanded && (
                        <motion.div 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex flex-col"
                        >
                          <span className="text-[8px] uppercase tracking-widest text-[#A8D301] font-black leading-none mb-0.5">
                            {item.category}
                          </span>
                          <h3 className="text-sm font-black text-white leading-none">
                            {item.name}
                          </h3>
                        </motion.div>
                      )}
                    </div>

                    {isExpanded && (
                      <span className="text-[9px] px-2.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-500 font-bold uppercase select-none">
                        Módulo Activo
                      </span>
                    )}
                  </div>

                  {/* BODY AREA (Only visible when expanded) */}
                  <div className="flex-1 flex flex-col justify-end mt-4">
                    <AnimatePresence mode="wait">
                      {isExpanded ? (
                        <motion.div
                          key="expanded-content"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="grid md:grid-cols-2 gap-5 items-center h-full pt-2"
                        >
                          {/* Inner Copy */}
                          <div className="space-y-4 flex flex-col justify-end h-full">
                            <div className="space-y-2">
                              <span className="text-[10px] text-zinc-400 font-bold block bg-zinc-950 px-3 py-1 rounded-lg border border-zinc-900/60 self-start">
                                {item.focusTag}
                              </span>
                              <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                                {item.description}
                              </p>
                            </div>

                            <button
                              className="px-5 py-3 rounded-xl bg-[#A8D301] text-black font-extrabold text-xs transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#167A00]/10 hover:shadow-[#A8D301]/20 flex items-center justify-center gap-1.5 self-start cursor-pointer"
                            >
                              <span>{item.ctaText}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Beautiful Interactive Mockup Simulating each Suite Module */}
                          <div className="bg-black/80 border border-zinc-900 rounded-2xl p-4 h-full min-h-[160px] flex flex-col justify-between relative overflow-hidden font-mono text-[10px]">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#167A00]/5 via-transparent to-transparent pointer-events-none" />

                            {item.mockupType === 'bridge' && (
                              <div className="space-y-3 h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1.5">
                                  <span>DECIBEL_METER: 42dB</span>
                                  <span className="text-[#28E101]">REC_ON</span>
                                </div>
                                <div className="flex items-center justify-center gap-1.5 py-4">
                                  {[12, 40, 24, 60, 48, 16, 32, 50, 10].map((h, i) => (
                                    <div 
                                      key={i} 
                                      className={`w-1.5 rounded-full h-10 transition-all ${
                                        i % 3 === 0 ? 'bg-[#28E101]' : i % 2 === 0 ? 'bg-[#A8D301]' : 'bg-zinc-800'
                                      }`} 
                                      style={{ height: `${h}px` }}
                                    />
                                  ))}
                                </div>
                                <div className="p-2 bg-zinc-950 border border-zinc-900 rounded-xl text-[9px] text-zinc-300 flex justify-between items-center">
                                  <span>"Let's deploy code"</span>
                                  <span className="text-[#28E101] font-bold">100% OK</span>
                                </div>
                              </div>
                            )}

                            {item.mockupType === 'listening' && (
                              <div className="space-y-3 h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1.5">
                                  <span>LISTENING_DICTATION</span>
                                  <span className="text-[#A8D301]">LEVEL_B2</span>
                                </div>
                                <div className="space-y-2 p-2 bg-zinc-950 border border-zinc-900 rounded-xl text-zinc-300 text-[9px]">
                                  <p className="italic text-zinc-400">Audio dictado:</p>
                                  <p className="font-bold text-white">"We optimized our backend response..."</p>
                                </div>
                                <div className="flex justify-between items-center text-[8px] text-zinc-500">
                                  <span>60 frases disponibles</span>
                                  <span>TTS Audio HD</span>
                                </div>
                              </div>
                            )}

                            {item.mockupType === 'test' && (
                              <div className="space-y-3 h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1.5">
                                  <span>TIMER_ACTIVE</span>
                                  <span className="text-amber-500">00:45</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  {/* Custom circular progress simulated gauge */}
                                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#A8D301] flex items-center justify-center text-[8px] font-bold text-white">
                                    A1-C2
                                  </div>
                                  <div className="flex-1 space-y-1">
                                    <span className="text-[8px] block text-zinc-500 uppercase">Progreso General</span>
                                    <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                                      <div className="h-full bg-[#A8D301] w-[65%]" />
                                    </div>
                                  </div>
                                </div>
                                <div className="text-[8px] text-zinc-500 text-center">60 preguntas de diagnóstico CEFR</div>
                              </div>
                            )}

                            {item.mockupType === 'grammar' && (
                              <div className="space-y-3 h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1.5">
                                  <span>GRAMMAR_DIAGNOSTIC</span>
                                  <span className="text-emerald-400">EXPERT_MODE</span>
                                </div>
                                <div className="p-2 bg-[#167A00]/5 border border-emerald-500/20 rounded-xl space-y-1">
                                  <p className="text-[9px] line-through text-zinc-500">He don't write good code.</p>
                                  <p className="text-[9px] font-bold text-[#28E101]">He doesn't write clean code.</p>
                                </div>
                                <span className="text-[8px] text-zinc-500">Sugerencias de estilo en tiempo real</span>
                              </div>
                            )}

                            {item.mockupType === 'safezone' && (
                              <div className="space-y-3 h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1.5">
                                  <span>SAFE_CHAT_SESSION</span>
                                  <span className="text-[#28E101] flex items-center gap-1">
                                    <Heart className="w-2.5 h-2.5 fill-current text-[#28E101]" />
                                    EMOTIONAL_IA
                                  </span>
                                </div>
                                <div className="space-y-1.5">
                                  <div className="text-right">
                                    <span className="inline-block bg-[#A8D301] text-black px-2 py-1 rounded-lg text-[8px] font-bold">"Is it normal to fail?"</span>
                                  </div>
                                  <div className="text-left">
                                    <span className="inline-block bg-zinc-900 text-white px-2 py-1 rounded-lg text-[8px] max-w-[90%]">"Yes! Failure is the key to debugging."</span>
                                  </div>
                                </div>
                              </div>
                            )}

                            {item.mockupType === 'tutor' && (
                              <div className="space-y-3 h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1.5">
                                  <span>MCER_DICTIONARY</span>
                                  <span className="text-[#A8D301]">24/7_ONLINE</span>
                                </div>
                                <div className="p-2 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1">
                                  <p className="text-[8px] font-bold text-white">Present Perfect vs Simple Past</p>
                                  <p className="text-[8px] text-zinc-400">Rule: Unspecified time in the past vs specific time.</p>
                                </div>
                                <span className="text-[8px] text-zinc-500">Consulta de reglas gramaticales</span>
                              </div>
                            )}

                          </div>
                        </motion.div>
                      ) : (
                        /* Collapsed Typographic representation (rotated text module) */
                        <motion.div
                          key="collapsed-content"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="h-full w-full flex items-center justify-center pt-8"
                        >
                          <span className="text-xs font-black tracking-[0.2em] text-zinc-500 uppercase whitespace-nowrap md:rotate-270 block">
                            {item.name}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
