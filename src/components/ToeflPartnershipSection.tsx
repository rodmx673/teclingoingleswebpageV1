'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Landmark, ArrowRight, Award, Compass, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ToeflPartnershipSection() {
  const { setCurrentView } = useApp();

  return (
    <section className="relative w-full bg-[#050505] border-t border-zinc-900 py-16 overflow-hidden z-30">
      {/* Dynamic Grid Overlay & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.001)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.001)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-30" />
      <div className="absolute top-[-50px] left-[30%] w-[350px] h-[350px] bg-brand-lime/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* ================= BARRA DE ESTÁNDARES INTERNACIONALES (TOEFL LOGO / PARTNERSHIPS) ================= */}
        <div className="w-full text-center mb-14 space-y-4">
          <span className="text-[9px] font-mono tracking-[0.3em] text-zinc-500 uppercase block font-black">
            Institución Alineada a Estándares Internacionales
          </span>
          
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 py-6 px-4 bg-black/60 border border-zinc-900 rounded-2xl max-w-4xl mx-auto backdrop-blur-sm">
            
            {/* TOEFL Official Custom Branding Badge */}
            <div className="flex items-center gap-2.5 opacity-85 hover:opacity-100 transition-opacity">
              <div className="px-3 py-1 bg-gradient-to-r from-blue-700 to-indigo-800 rounded text-white font-serif font-extrabold text-[13px] tracking-tight leading-none">
                ETS
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="text-sm font-black text-white tracking-widest font-sans uppercase">TOEFL®</span>
                <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-widest">Authorized prep</span>
              </div>
            </div>

            <div className="h-6 w-px bg-zinc-800 hidden md:block" />

            {/* MCER Standard Brand */}
            <div className="flex items-center gap-2 opacity-85 hover:opacity-100 transition-opacity">
              <div className="w-6 h-6 rounded bg-[#A8D301]/10 flex items-center justify-center border border-[#A8D301]/20">
                <span className="text-[8px] font-black text-brand-lime font-mono">B1</span>
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="text-xs font-black text-white tracking-wider uppercase">MCER</span>
                <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-wider">Alineado B1 / B2</span>
              </div>
            </div>

            <div className="h-6 w-px bg-zinc-800 hidden md:block" />

            {/* TecNM Institutional Alliance */}
            <div className="flex items-center gap-2 opacity-85 hover:opacity-100 transition-opacity">
              <Landmark className="w-5 h-5 text-brand-lime" />
              <div className="flex flex-col text-left leading-none">
                <span className="text-xs font-black text-white tracking-wider uppercase">TecNM</span>
                <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-wider">Acreditación Oficial</span>
              </div>
            </div>

            <div className="h-6 w-px bg-zinc-800 hidden md:block" />

            {/* SEP validation badge */}
            <div className="flex items-center gap-2 opacity-85 hover:opacity-100 transition-opacity">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <div className="flex flex-col text-left leading-none">
                <span className="text-xs font-black text-white tracking-wider uppercase">CENNI</span>
                <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-wider">Liberación SEP</span>
              </div>
            </div>

          </div>
        </div>

        {/* ================= SECCIÓN EXPLICATIVA: TU CAMINO AL TÍTULO INICIA AQUÍ ================= */}
        <div className="grid md:grid-cols-12 gap-8 items-center bg-black/40 border border-zinc-900 rounded-[30px] p-6 md:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-28 h-28 bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />

          {/* Left info column */}
          <div className="md:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#A8D301]/10 border border-[#A8D301]/35 rounded-full">
              <Award className="w-3.5 h-3.5 text-brand-lime" />
              <span className="text-[9px] uppercase tracking-widest font-black text-[#A8D301]">
                Suficiencia de Idioma Obligatoria
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight uppercase">
              Tu camino al título inicia aquí
            </h2>

            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              En TecLingo comprendemos que dominar el inglés va más allá de un pasatiempo: es la clave jurídica indispensable para tu egreso profesional. Sincronizamos tu desarrollo bilingüe de ingeniería con las mallas del Tecnológico Nacional de México.
            </p>

            {/* Two subpoints explaining the calibration & alignment */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301]" />
                  Calibración MCER IA
                </h3>
                <p className="text-[11px] text-zinc-500 leading-normal">
                  Nuestra Inteligencia Artificial calibra tu nivel al estándar del Marco Común Europeo de Referencia (MCER B1/B2), garantizando un aprendizaje preciso y adaptativo en cada lección.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301]" />
                  Alineación TecNM
                </h3>
                <p className="text-[11px] text-zinc-500 leading-normal">
                  Ofrecemos preparación integral para certificación TOEFL, perfectamente validada para cumplir con los requisitos obligatorios de titulación ante el TecNM.
                </p>
              </div>
            </div>
          </div>

          {/* Right visual card with CTA */}
          <div className="md:col-span-5 p-5 bg-zinc-950 border border-zinc-900 rounded-2xl text-left flex flex-col justify-between h-full space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-[#A8D301] bg-[#A8D301]/10 px-2 py-0.5 rounded-full border border-brand-lime/25 font-bold uppercase">
                  SIMULADOR ACTIVO
                </span>
                <span className="text-[8px] font-mono text-zinc-500 uppercase">TecNM Compliant</span>
              </div>
              
              <h4 className="text-xs font-black text-white uppercase tracking-wide">
                Examen de Ensayo TOEFL ITP
              </h4>
              <p className="text-[10px] text-zinc-400 leading-relaxed">
                Prueba tus competencias lingüísticas en Listening, Reading y Grammar con reactivos oficiales calibrados y obtén tu Constancia de Nivel avalada.
              </p>
            </div>

            {/* The CTA button */}
            <button
              onClick={() => setCurrentView('achievements')}
              className="w-full bg-gradient-to-r from-brand-lime to-brand-green hover:brightness-105 text-black text-xs font-black uppercase py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 group shadow-lg"
            >
              <span>Explorar Ruta de Titulación</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
