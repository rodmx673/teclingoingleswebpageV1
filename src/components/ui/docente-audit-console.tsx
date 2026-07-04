'use client'

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShieldAlert, FileCheck, BrainCircuit, Sparkles, User, BarChart3, MessageSquarePlus } from "lucide-react"

export function DocenteAuditConsole() {
  const [isAuditing, setIsAuditing] = useState(false)
  const [auditResultReady, setAuditResultReady] = useState(false)

  const handleStartAudit = () => {
    setIsAuditing(true)
    // Simulate AI parsing telemetry
    setTimeout(() => {
      setIsAuditing(false)
      setAuditResultReady(true)
    }, 2200)
  }

  return (
    <div className="w-full bg-[#050505] border border-neutral-900 rounded-[2rem] p-6 font-sans text-white relative overflow-hidden select-none shadow-2xl">
      
      {/* 📋 MODULE HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-900 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-bold">Módulo Docente Externo</span>
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight text-white">
            Asistente de Calificación & <span className="text-emerald-400">Auditoría AI</span>
          </h3>
          <p className="text-xs font-mono text-neutral-500 mt-0.5">
            Evaluación automatizada y diagnóstico de competencias basados en los envíos prácticos del estudiante.
          </p>
        </div>

        {/* 🛠️ TRIGGER: VOLUMETRIC 3D BUTTON */}
        <button
          onClick={handleStartAudit}
          disabled={isAuditing}
          className={`relative px-6 py-3 rounded-xl border-2 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 transform cursor-pointer ${
            isAuditing
              ? "bg-neutral-900 text-neutral-600 border-neutral-800 translate-y-0 shadow-none"
              : "bg-neutral-950 text-emerald-400 border-emerald-500/40 -translate-y-[4px] shadow-[0_4px_0_0_#047857,0_15px_20px_rgba(16,185,129,0.15)] hover:-translate-y-[5px] hover:border-emerald-400 hover:shadow-[0_5px_0_0_#047857,0_20px_25px_rgba(16,185,129,0.25)] active:translate-y-0 active:shadow-none"
          }`}
        >
          <span className="flex items-center gap-2">
            <BrainCircuit className={`w-4 h-4 ${isAuditing ? "animate-spin" : ""}`} />
            {isAuditing ? "Auditando Actividad..." : "Auditar AI"}
          </span>
        </button>
      </div>

      {/* 🎛️ WORKSPACE CONTAINER */}
      <div className="relative min-h-[320px] bg-neutral-950/40 border border-neutral-900 rounded-xl p-5 overflow-hidden flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* STATE 1: IDLE WAITING FOR ACTION */}
          {!isAuditing && !auditResultReady && (
            <motion.div 
              key="idle-audit"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="text-center max-w-sm mx-auto flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-500 mb-4">
                <FileCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-mono">Actividad Pendiente de Revisión</h4>
              <p className="text-[11px] font-mono text-neutral-500 mt-2">
                Presiona el botón superior <span className="text-emerald-400 font-bold">"Auditar AI"</span> para que el asistente analice la fonética, coherencia sintáctica y asigne el rango MCER.
              </p>
            </motion.div>
          )}

          {/* STATE 2: LOADING PARSING MATRIX */}
          {isAuditing && (
            <motion.div 
              key="loading-audit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center font-mono text-xs text-emerald-400 tracking-widest uppercase animate-pulse flex flex-col items-center gap-3"
            >
              <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              <span>Ejecutando algoritmos de validación lingüística...</span>
            </motion.div>
          )}

          {/* STATE 3: AUDIT METRICS DISPLAY (INBOUND SPRING MOTION REVEAL) */}
          {auditResultReady && !isAuditing && (
            <motion.div 
              key="results-audit"
              initial={{ opacity: 0, y: 50, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 50, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 80, damping: 14 }}
              className="w-full flex flex-col gap-5"
            >
              {/* Context Block */}
              <div className="p-4 bg-black border border-neutral-900 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-neutral-900 rounded-lg text-neutral-400">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-neutral-500 block uppercase">Envío del Alumno (Audio / Texto):</span>
                  <p className="text-xs font-mono text-neutral-300 mt-1 italic">
                    "Yesterday I went to the supermark for buying some fresh apples but it was closed early."
                  </p>
                </div>
              </div>

              {/* Grid de Métricas Cuantitativas */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="p-3 bg-neutral-950 border border-neutral-900 rounded-xl">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block">Fluidez / Dictado</span>
                  <div className="text-base font-black font-mono text-white mt-1">82%</div>
                </div>
                <div className="p-3 bg-neutral-950 border border-neutral-900 rounded-xl">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block">Gramática</span>
                  <div className="text-base font-black font-mono text-amber-500 mt-1">68%</div>
                </div>
                <div className="p-3 bg-neutral-950 border border-neutral-900 rounded-xl">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block">Vocabulario</span>
                  <div className="text-base font-black font-mono text-emerald-400 mt-1">75%</div>
                </div>
                <div className="p-3 bg-neutral-950 border border-emerald-950/50 rounded-xl bg-gradient-to-br from-emerald-950/10 to-transparent">
                  <span className="text-[9px] font-mono text-emerald-400 uppercase block font-bold">Nivel CEFR Calibrado</span>
                  <div className="text-base font-black font-mono text-emerald-400 mt-1 font-sans">B1 Intermediate</div>
                </div>
              </div>

              {/* Retroalimentación Avanzada */}
              <div className="p-4 bg-neutral-950 border border-neutral-900 rounded-xl">
                <div className="flex items-center gap-1.5 mb-2 text-xs font-mono font-bold text-emerald-400 uppercase">
                  <MessageSquarePlus className="w-3.5 h-3.5" /> Feedback Sugerido por el Asistente AI:
                </div>
                <p className="text-xs font-mono text-neutral-400 leading-relaxed">
                  • Error de preposición detectado en <span className="text-amber-500">"for buying"</span>. Se sugiere reemplazar por el infinitivo de propósito <span className="text-emerald-400">"to buy"</span>.<br />
                  • Error ortográfico o fonético leve en la palabra <span className="text-amber-500">"supermark"</span> (Missing layout completion: <span className="text-emerald-400">supermarket</span>).
                </p>
              </div>

              {/* Reset Control Footer */}
              <div className="flex justify-end">
                <button 
                  onClick={() => setAuditResultReady(false)}
                  className="text-[10px] font-mono text-neutral-600 hover:text-neutral-400 uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Limpiar Auditoría 🔄
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  )
}
