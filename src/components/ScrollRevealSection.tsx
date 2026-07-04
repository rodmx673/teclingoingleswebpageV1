'use client';

import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";
import { SplineScene } from "./ui/splite";
import { Spotlight } from "./ui/spotlight";
import { Play, Mic, Sparkles, CheckCircle2, ChevronRight, BarChart3, User, Globe } from "lucide-react";

export function ScrollRevealSection() {
  return (
    <section id="solutions" className="relative bg-black py-12 overflow-hidden z-20">
      {/* Container Scroll Revealing the App Dashboard */}
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lime/10 border border-brand-lime/20 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-lime animate-pulse" />
              <span className="text-[11px] font-mono text-brand-lime uppercase tracking-wider">Visualiza el Aprendizaje</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none text-center">
              Ecosistema Inteligente <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-lime to-brand-green">
                Al alcance de tus Alumnos
              </span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-gray-400 max-w-2xl mx-auto text-center">
              Desplaza hacia abajo para ver la interfaz interactiva donde tus alumnos practican conversación con retroalimentación automática fonema por fonema.
            </p>
          </div>
        }
      >
        {/* Beautiful Mockup Dashboard for Student App inside the Card */}
        <div className="w-full h-full bg-neutral-950 text-white rounded-2xl flex flex-col md:flex-row overflow-hidden border border-neutral-800 relative group">
          
          {/* Spotlight cursor tracking lantern effect */}
          <Spotlight className="z-10 opacity-70" size={320} />

          {/* Dashboard Sidebar */}
          <div className="w-full md:w-64 bg-[#050505] border-r border-neutral-900 p-4 flex flex-col gap-6 shrink-0 text-left relative z-20">
            <div className="flex items-center gap-2 px-2">
              <div className="w-6 h-6 rounded-md bg-brand-lime/20 border border-brand-lime/30 flex items-center justify-center">
                <Globe className="w-3.5 h-3.5 text-brand-lime" />
              </div>
              <span className="text-sm font-bold tracking-tight text-white">TecLingo Hub</span>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-gray-500 font-mono uppercase px-2 tracking-wider">Unidades Activas</div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-brand-lime/10 text-brand-lime text-xs font-semibold border border-brand-lime/20 cursor-pointer">
                <span>01. Present Continuous</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-ping"></span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-neutral-900 text-gray-400 hover:text-white text-xs transition-colors cursor-pointer">
                <span>02. Vocabulary at Airport</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-neutral-900 text-gray-400 hover:text-white text-xs transition-colors cursor-pointer">
                <span>03. Perfecting Pronouns</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-neutral-900 text-gray-400 hover:text-white text-xs transition-colors cursor-pointer">
                <span>04. Simulación TOEFL Tareas</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="mt-auto bg-neutral-900/60 rounded-xl p-3 border border-white/5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-5 h-5 rounded-full bg-[#167A00]/25 flex items-center justify-center">
                  <User className="w-3 h-3 text-brand-green" />
                </div>
                <span className="text-[11px] font-bold text-gray-300">Estudiante Alumno</span>
              </div>
              <div className="text-[9px] font-mono text-gray-500">Racha: 🔥 14 días seguidos</div>
            </div>
          </div>

          {/* Dashboard Main Workspace */}
          <div className="flex-1 bg-black/60 p-4 md:p-6 flex flex-col justify-between text-left relative overflow-hidden z-20">
            {/* Top Workspace Bar */}
            <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
              <div>
                <div className="text-[10px] font-mono text-gray-400 uppercase">Unidad 01 • Speaking Practise</div>
                <h3 className="text-base font-bold text-white mt-0.5">Discutir metas profesionales de TI</h3>
              </div>
              <div className="px-2 py-1 rounded bg-neutral-900 border border-neutral-800 text-[10px] text-gray-400 font-mono">
                MCER Nivel B2
              </div>
            </div>

            {/* Speaking Lesson Exercise Layout split to accommodate interactive 3D scene */}
            <div className="my-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              
              {/* Left Content Column */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-brand-lime font-bold uppercase tracking-wider block">FRASE OBJETIVO:</span>
                  <div className="p-3.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs md:text-sm text-gray-200 italic leading-relaxed">
                    &ldquo;I would like to spearhead the digital transformation in my Language Center by deploying scalable cloud architectures.&rdquo;
                  </div>
                </div>

                {/* Dynamic waveform simulator */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                    <span>GRABACIÓN DEL ALUMNO (AUDIO_STREAM)</span>
                    <span className="text-brand-green flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping inline-block" />
                      ACTIVO
                    </span>
                  </div>
                  
                  {/* Simulated Audio Wave */}
                  <div className="h-11 bg-neutral-900/40 rounded-xl border border-neutral-900 flex items-center justify-center gap-1 px-3">
                    {[...Array(18)].map((_, i) => (
                      <div
                        key={i}
                        style={{ 
                          height: `${Math.sin(i * 0.45) * 16 + 20}px` 
                        }}
                        className="w-1 rounded-full bg-brand-green opacity-80"
                      />
                    ))}
                    <div className="w-7 h-7 rounded-full bg-brand-lime/10 border border-brand-lime/30 flex items-center justify-center ml-auto">
                      <Mic className="w-3.5 h-3.5 text-brand-lime" />
                    </div>
                  </div>
                </div>

                {/* Real-time AI Evaluation scores */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#030303]/90 border border-brand-lime/20 text-center">
                    <div className="text-[9px] font-mono text-gray-500 uppercase">Pronunciación</div>
                    <div className="text-lg md:text-xl font-black text-brand-lime mt-0.5">94%</div>
                    <div className="text-[8px] text-gray-500 font-sans">Fonemas óptimos</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#030303]/90 border border-brand-green/20 text-center">
                    <div className="text-[9px] font-mono text-gray-500 uppercase">Fluidez</div>
                    <div className="text-lg md:text-xl font-black text-brand-green mt-0.5">88%</div>
                    <div className="text-[8px] text-gray-500 font-sans">140 pal/min</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#030303]/90 border border-white/5 text-center">
                    <div className="text-[9px] font-mono text-gray-500 uppercase">Gramática</div>
                    <div className="text-lg md:text-xl font-black text-white mt-0.5">Perfecta</div>
                    <div className="text-[8px] text-gray-500 font-sans">0 errores</div>
                  </div>
                </div>
              </div>

              {/* Right Column: 3D Spline Hologram of Assistant */}
              <div className="lg:col-span-5 rounded-2xl border border-neutral-900 bg-neutral-950/60 p-3 flex flex-col justify-between relative overflow-hidden min-h-[220px] lg:min-h-0">
                <div className="absolute top-2.5 left-3 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded text-[8px] text-brand-lime font-mono z-30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse inline-block" />
                  LITTLE_TEC_3D
                </div>
                
                <div className="flex-1 w-full relative z-20">
                  <SplineScene 
                    scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                    className="w-full h-full"
                  />
                </div>

                <div className="text-[8px] text-zinc-500 text-center uppercase tracking-widest font-mono border-t border-neutral-900 pt-1.5">
                  Interactive Hologram View
                </div>
              </div>

            </div>

            {/* AI Advisor Bubble */}
            <div className="p-3 rounded-xl bg-brand-emerald/15 border border-brand-lime/20 flex items-start gap-2.5 mt-3">
              <Sparkles className="w-4 h-4 text-brand-lime shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="text-[10px] font-bold text-white uppercase tracking-wider block">RECOMENDACIÓN SINTÁCTICA DE LITTLE TEC:</span>
                <p className="text-[11px] text-gray-300 leading-snug mt-0.5">
                  Excelente entonación en &ldquo;spearhead&rdquo;. Tu pronunciación de la sibilante inicial es precisa. Mantén el ritmo en las vocales de &ldquo;architectures&rdquo;.
                </p>
              </div>
            </div>

          </div>

        </div>
      </ContainerScroll>
    </section>
  );
}

