'use client'

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sliders, Save, AlertTriangle, Edit3, CheckCircle2, RotateCcw } from "lucide-react"

interface RubricCriterion {
  id: string
  category: string
  weight: number
  description: string
}

export function DocenteRubricConfigurator() {
  const [isSaved, setIsSaved] = useState(false)
  const [rubric, setRubric] = useState<RubricCriterion[]>([
    { id: "1", category: "Fluidez y Pronunciación", weight: 30, description: "Evaluación de la tasa de articulación, pausas naturales y emparejamiento fonético bilingüe nativo." },
    { id: "2", category: "Precisión Gramatical", weight: 30, description: "Corrección sintáctica, orden de palabras y uso adecuado de tiempos verbales bajo el marco CEFR." },
    { id: "3", category: "Rango Léxico (Vocabulario)", weight: 20, description: "Variedad, propiedad del vocabulario implementado y prevención de redundancias conversacionales." },
    { id: "4", category: "Coherencia y Estilo", weight: 20, description: "Habilidad para estructurar ideas complejas de forma lógica y fluida en retos de traducción." },
  ])

  const handleWeightChange = (id: string, newWeight: number) => {
    setIsSaved(false)
    setRubric(prev => prev.map(item => item.id === id ? { ...item, weight: newWeight } : item))
  }

  const handleSaveChanges = () => {
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  return (
    <div className="w-full bg-[#050505] border border-neutral-900 rounded-[2rem] p-6 md:p-8 font-sans text-white relative overflow-hidden select-none shadow-2xl">
      
      {/* 📋 HEADER DE LA RÚBRICA */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-neutral-900 pb-6 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">Pedagogical Core System</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
            Configuración de <span className="text-amber-400">Rúbrica Curricular</span>
          </h2>
          <p className="text-xs font-mono text-neutral-400 mt-0.5">
            Base analítica del proyecto. Define los parámetros con los cuales el asistente de IA califica automáticamente.
          </p>
        </div>

        {/* 💾 VOLUMETRIC 3D ACTION BUTTONS */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSaveChanges}
            className="relative px-5 py-2.5 rounded-xl border-2 border-amber-500/40 text-amber-400 bg-amber-950/20 font-mono text-[11px] font-bold uppercase transition-all duration-150 transform -translate-y-[4px] shadow-[0_4px_0_0_#b45309,0_15px_20px_rgba(245,158,11,0.12)] hover:-translate-y-[5px] hover:border-amber-400 hover:shadow-[0_5px_0_0_#b45309,0_20px_25px_rgba(245,158,11,0.2)] active:translate-y-0 active:shadow-none flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> Guardar Cambios 3D
          </button>
        </div>
      </div>

      {/* ⚠️ HIGHLY RECOMMENDED SYSTEM NOTICE */}
      <div className="p-4 bg-amber-950/10 border border-amber-500/20 rounded-xl mb-6 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
        <p className="text-[11px] font-mono text-neutral-400 leading-relaxed">
          <strong className="text-amber-400 uppercase">Aviso de Flexibilidad Institucional:</strong> Esta matriz es completamente editable para ajustarse a los planes de estudio de cada sede. El uso de esta rúbrica es <span className="text-white underline">altamente recomendado</span> para habilitar el motor de auditoría automatizada de la IA, pero no es de carácter obligatorio.
        </p>
      </div>

      {/* 🎬 DYNAMIC MATRIX CONTAINER (INBOUND SPRING MOTION EFFECT) */}
      <motion.div
        initial={{ opacity: 0, x: -50, filter: "blur(4px)" }}
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        transition={{ type: "spring", stiffness: 75, damping: 14 }}
        className="w-full bg-neutral-950/30 border border-neutral-900 rounded-2xl overflow-hidden p-4 md:p-6"
      >
        <div className="flex flex-col gap-4">
          {rubric.map((criterion) => (
            <div 
              key={criterion.id} 
              className="p-4 bg-neutral-950 border border-neutral-900/60 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-neutral-800 transition-colors"
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-black uppercase text-white tracking-wide">{criterion.category}</h4>
                  <span className="text-[9px] font-mono bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800 text-neutral-400">Ponderación Actual: {criterion.weight}%</span>
                </div>
                <p className="text-[11px] font-mono text-neutral-500 mt-1.5 leading-relaxed">{criterion.description}</p>
              </div>

              {/* Slider de Control Paramétrico en Tiempo Real */}
              <div className="w-full md:w-44 flex flex-col gap-1.5">
                <div className="flex justify-between text-[10px] font-mono text-neutral-400">
                  <span>Ajustar Peso:</span>
                  <span className="font-bold text-amber-400">{criterion.weight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="50" 
                  step="5"
                  value={criterion.weight} 
                  onChange={(e) => handleWeightChange(criterion.id, parseInt(e.target.value))}
                  className="w-full accent-amber-500 bg-neutral-900 rounded-lg appearance-none h-1.5 cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Success Notification Alert */}
      <AnimatePresence>
        {isSaved && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-6 right-6 px-4 py-2 bg-emerald-950 border border-emerald-500 text-emerald-400 font-mono text-[11px] rounded-lg flex items-center gap-2 shadow-xl"
          >
            <CheckCircle2 className="w-4 h-4" /> Rúbrica Sincronizada con Motores de IA
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
