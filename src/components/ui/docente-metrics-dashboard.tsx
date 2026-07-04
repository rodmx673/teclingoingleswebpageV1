'use client'

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { BarChart3, Users, GraduationCap, ClipboardCheck, Activity, Search, ChevronRight } from "lucide-react"

type SubView = "overview" | "submissions"

export function DocenteMetricsDashboard() {
  const [currentSubView, setCurrentSubView] = useState<SubView>("overview")

  // Mock data representing the tracking layout from actual dashboard telemetry
  const studentMetrics = [
    { id: "ST-092", name: "Carlos Mendoza", level: "B1", fluency: "78%", grammar: "82%", status: "Pendiente" },
    { id: "ST-104", name: "Ana Maria Silva", level: "A2", fluency: "91%", grammar: "88%", status: "Auditado" },
    { id: "ST-077", name: "Kevin Robles", level: "B2", fluency: "64%", grammar: "70%", status: "En Proceso" },
  ]

  return (
    <div className="w-full bg-[#050505] border border-neutral-900 rounded-[2rem] p-6 font-sans text-white relative overflow-hidden select-none shadow-2xl">
      
      {/* 📊 CORE MODULE BRANDING HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-neutral-900 pb-6 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-bold">Docent Telemetry Node</span>
          </div>
          <h2 className="text-2xl font-black uppercase tracking-tight text-white">
            Panel de Supervisión <span className="text-indigo-400">& Reportes</span>
          </h2>
          <p className="text-xs font-mono text-neutral-400 mt-0.5">
            Seguimiento de curvas de aprendizaje, matrices sintácticas e historial analítico del alumnado.
          </p>
        </div>

        {/* 🛠️ NAVIGATION SUB-BAR: TACTILE 3D BUTTONS */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentSubView("overview")}
            className={`relative px-4 py-2.5 rounded-xl border-2 font-mono text-[11px] font-bold uppercase transition-all duration-150 transform cursor-pointer ${
              currentSubView === "overview"
                ? "bg-neutral-900 text-indigo-400 border-indigo-500 -translate-y-0 shadow-[0_0px_0_0_#4338ca,0_4px_15px_rgba(99,102,241,0.15)]"
                : "bg-neutral-950 text-neutral-500 border-neutral-900 -translate-y-[4px] shadow-[0_4px_0_0_#171717,0_10px_15px_rgba(0,0,0,0.4)] hover:-translate-y-[5px] hover:text-white"
            }`}
          >
            Métricas Globales
          </button>

          <button
            onClick={() => setCurrentSubView("submissions")}
            className={`relative px-4 py-2.5 rounded-xl border-2 font-mono text-[11px] font-bold uppercase transition-all duration-150 transform cursor-pointer ${
              currentSubView === "submissions"
                ? "bg-neutral-900 text-indigo-400 border-indigo-500 -translate-y-0 shadow-[0_0px_0_0_#4338ca,0_4px_15px_rgba(99,102,241,0.15)]"
                : "bg-neutral-950 text-neutral-500 border-neutral-900 -translate-y-[4px] shadow-[0_4px_0_0_#171717,0_10px_15px_rgba(0,0,0,0.4)] hover:-translate-y-[5px] hover:text-white"
            }`}
          >
            Lista de Envíos
          </button>
        </div>
      </div>

      {/* --- INBOUND CONTENT RENDER SPACE --- */}
      <div className="relative min-h-[300px]">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: METRICS OVERVIEW */}
          {currentSubView === "overview" && (
            <motion.div
              key="overview-subview"
              initial={{ opacity: 0, x: 60, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -60, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 80, damping: 14 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {/* Card 1 */}
              <div className="p-5 bg-neutral-950 border border-neutral-900 rounded-2xl flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase">Alumnos Activos</span>
                  <Users className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="mt-6">
                  <div className="text-3xl font-black font-mono">42</div>
                  <p className="text-[10px] font-mono text-emerald-400 mt-1">+4 esta semana</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-5 bg-neutral-950 border border-neutral-900 rounded-2xl flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase">Promedio Fluidez</span>
                  <Activity className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="mt-6">
                  <div className="text-3xl font-black font-mono">76.4%</div>
                  <p className="text-[10px] font-mono text-neutral-500 mt-1">Calibración General Rango B1</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-5 bg-neutral-950 border border-neutral-900 rounded-2xl flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase">Tareas Auditadas</span>
                  <ClipboardCheck className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="mt-6">
                  <div className="text-3xl font-black font-mono">189</div>
                  <p className="text-[10px] font-mono text-indigo-400 mt-1">98.2% efectividad de mapeo</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 2: SUBMISSIONS MATRIX TRACKING TABLE */}
          {currentSubView === "submissions" && (
            <motion.div
              key="submissions-subview"
              initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 80, damping: 14 }}
              className="w-full bg-neutral-950/40 border border-neutral-900 rounded-2xl overflow-hidden"
            >
              <div className="p-4 bg-neutral-950 border-b border-neutral-900 flex items-center justify-between">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">Control de Actividades Alumnos</div>
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-neutral-600 absolute left-3" />
                  <input type="text" placeholder="Buscar..." className="bg-black border border-neutral-900 rounded-lg pl-8 pr-3 py-1 text-[11px] font-mono focus:outline-none focus:border-indigo-500/50 text-neutral-300 w-44" />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-900/60 bg-black/40 text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                      <th className="p-4 font-bold">ID Ref</th>
                      <th className="p-4 font-bold">Estudiante</th>
                      <th className="p-4 font-bold">CEFR Est.</th>
                      <th className="p-4 font-bold">Fluidez</th>
                      <th className="p-4 font-bold">Estatus</th>
                      <th className="p-4 text-right font-bold">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-mono divide-y divide-neutral-900/40">
                    {studentMetrics.map((row) => (
                      <tr key={row.id} className="hover:bg-neutral-950/80 transition-colors">
                        <td className="p-4 text-neutral-500">{row.id}</td>
                        <td className="p-4 font-bold text-neutral-200">{row.name}</td>
                        <td className="p-4"><span className="px-2 py-0.5 bg-indigo-950/40 border border-indigo-500/20 rounded text-indigo-400 text-[10px] font-bold">{row.level}</span></td>
                        <td className="p-4 text-neutral-300">{row.fluency}</td>
                        <td className="p-4">
                          <span className={`text-[10px] uppercase font-bold ${
                            row.status === "Auditado" ? "text-emerald-400" : row.status === "Pendiente" ? "text-amber-500 animate-pulse" : "text-sky-400"
                          }`}>
                            • {row.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button className="text-neutral-500 hover:text-indigo-400 transition-colors inline-flex items-center gap-1 text-[11px] cursor-pointer">
                            Revisar <ChevronRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  )
}
