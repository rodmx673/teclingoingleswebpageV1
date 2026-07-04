'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Settings, Play, ShieldAlert, X, FileText, ArrowUpRight, 
  Layout, BarChart3, Database, Calendar, GraduationCap, CheckCircle2,
  Lock, BookOpen, ChevronRight, HelpCircle
} from 'lucide-react';
import { AILoader } from './ui/AILoader';

// Brand Colors Definition
const colors = {
  black: '#000000',
  cardBg: '#050505',
  limeGreen: '#A8D301',
  accentGreen: '#28E101',
  darkGreen: '#167A00',
};

interface StepData {
  title: string;
  subtitle: string;
  description: string;
  actionText: string;
  actionType: 'modal' | 'link';
  actionValue: string; // URL or modal identifier
  icon: React.ComponentType<any>;
  mockupType: 'team' | 'system' | 'operation' | 'bi';
}

const stepsData: StepData[] = [
  {
    title: "Semana 1: Capacitación al Equipo",
    subtitle: "Formación del Personal Docente",
    description: "Formación intensiva y alineación con el cuerpo docente y administrativo para asegurar el dominio pleno de las herramientas del ecosistema digital de TecLingo.",
    actionText: "Ver Manual Técnico",
    actionType: 'modal',
    actionValue: 'manual_tecnico',
    icon: Users,
    mockupType: 'team'
  },
  {
    title: "Semana 2: Configuración del Sistema",
    subtitle: "Infraestructura Cloud & Data Lake",
    description: "Despliegue de infraestructura, integración de la base de datos distribuida en Google Sheets como Data Lake y sincronización en tiempo real vía Firebase.",
    actionText: "Probar Entorno Light",
    actionType: 'link',
    actionValue: 'https://teclingoingles-v4.vercel.app/',
    icon: Settings,
    mockupType: 'system'
  },
  {
    title: "Semana 3: Inicio de Operaciones",
    subtitle: "Speaking con IA & Libros Digitales",
    description: "Activación oficial del módulo de Speaking con IA para alumnos, pases de lista automatizados con QR para docentes y habilitación del Libro Digital interactivo.",
    actionText: "Explorar Modo Demo Full",
    actionType: 'link',
    actionValue: 'https://teclingo-ingles-v4-full.vercel.app/',
    icon: Play,
    mockupType: 'operation'
  },
  {
    title: "Semana 4: Seguimiento y Ajuste",
    subtitle: "Dashboard Ejecutivo & Analíticas",
    description: "Monitoreo integral del rendimiento a través del Dashboard Ejecutivo de Business Intelligence y calibración algorítmica de analíticas contra la deserción.",
    actionText: "Ver Reporte Ejecutivo",
    actionType: 'modal',
    actionValue: 'reporte_ejecutivo',
    icon: ShieldAlert,
    mockupType: 'bi'
  }
];

export function InstructionCarousel() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [modalType, setModalType] = useState<string | null>(null);
  const [loadingLink, setLoadingLink] = useState<{ url: string; msg: string } | null>(null);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedProgressRef = useRef<number>(0);

  const duration = 6000; // 6 seconds auto-play

  // Manage Auto-play Progress
  useEffect(() => {
    if (isPaused) {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      pausedProgressRef.current = progress;
      return;
    }

    const startTimestamp = performance.now() - (progress / 100) * duration;
    
    const animate = (timestamp: number) => {
      const elapsed = timestamp - startTimestamp;
      const calculatedProgress = Math.min((elapsed / duration) * 100, 100);
      
      setProgress(calculatedProgress);

      if (calculatedProgress >= 100) {
        setActiveStep(prev => (prev + 1) % stepsData.length);
        setProgress(0);
      } else {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [activeStep, isPaused, progress]);

  // Handle slide selection manually
  const handleStepSelect = (idx: number) => {
    setActiveStep(idx);
    setProgress(0);
  };

  const handleActionClick = (step: StepData) => {
    if (step.actionType === 'link') {
      const message = step.actionText === 'Probar Entorno Light' 
        ? 'Iniciando Entorno Light...' 
        : 'Cargando Modo Demo Full...';
      
      setLoadingLink({ url: step.actionValue, msg: message });
      
      setTimeout(() => {
        window.open(step.actionValue, '_blank', 'noopener,noreferrer');
        setLoadingLink(null);
      }, 2500);
    } else {
      setModalType(step.actionValue);
    }
  };

  return (
    <div 
      id="institutional-carousel-section"
      className="w-full bg-black py-16 px-4 md:px-12 border-t border-zinc-900 relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto space-y-10 relative z-20">
        
        {/* Section Title */}
        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#167A00]/10 border border-[#A8D301]/20 rounded-full">
            <GraduationCap className="w-3.5 h-3.5 text-[#A8D301]" />
            <span className="text-[10px] tracking-widest uppercase font-black text-[#A8D301]">
              Plan de Implementación Institucional
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Despliegue Estratégico de <span className="text-[#A8D301]">TecLingo AI</span>
          </h2>
          <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed">
            Cronograma de 4 semanas diseñado para instituciones de alto nivel. Integración fluida del ecosistema digital, pases QR, y tutoría asistida por inteligencia artificial.
          </p>
        </div>

        {/* 2-Column Split Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Navigation Controller & Dynamic Step Details (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#050505] border border-zinc-900 rounded-[32px] p-6 md:p-8 relative overflow-hidden shadow-2xl">
            
            <div className="space-y-8">
              {/* Step Navigation Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-zinc-900 pb-6">
                {stepsData.map((step, idx) => {
                  const isActive = activeStep === idx;
                  const Icon = step.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleStepSelect(idx)}
                      className={`group p-3 rounded-2xl border text-left transition-all duration-300 relative flex flex-col gap-2 cursor-pointer ${
                        isActive 
                          ? 'bg-[#167A00]/10 border-[#A8D301]/30 text-white' 
                          : 'bg-black/40 border-zinc-900 text-zinc-500 hover:border-zinc-800 hover:text-zinc-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono uppercase font-black ${isActive ? 'text-[#A8D301]' : 'text-zinc-600'}`}>
                          S0{idx + 1}
                        </span>
                        <Icon className={`w-4 h-4 ${isActive ? 'text-[#28E101]' : 'text-zinc-600 group-hover:text-zinc-400'}`} />
                      </div>
                      <span className="text-xs font-bold leading-tight truncate">
                        Semana {idx + 1}
                      </span>
                      
                      {/* Active Indicator Underline */}
                      {isActive && (
                        <motion.div 
                          layoutId="activeUnderline"
                          className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-[#A8D301] to-[#28E101]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Step Detail Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-black uppercase tracking-wider text-[#A8D301] block">
                      {stepsData[activeStep].subtitle}
                    </span>
                    <h3 className="text-2xl font-black text-white leading-tight">
                      {stepsData[activeStep].title}
                    </h3>
                  </div>

                  <p className="text-zinc-300 text-sm leading-relaxed max-w-xl">
                    {stepsData[activeStep].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Action Segment & Time Gauge Indicator */}
            <div className="mt-8 space-y-6 pt-6 border-t border-zinc-900">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <button
                  onClick={() => handleActionClick(stepsData[activeStep])}
                  className="px-6 py-4 rounded-xl text-black font-extrabold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 group relative overflow-hidden"
                  style={{ 
                    backgroundColor: colors.limeGreen,
                    boxShadow: `0 10px 20px ${colors.darkGreen}20`
                  }}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    {stepsData[activeStep].actionText}
                    {stepsData[activeStep].actionType === 'link' ? (
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </span>
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"
                    style={{ background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)` }}
                  />
                </button>

                <div className="text-zinc-500 text-[11px] flex items-center gap-1.5 justify-center sm:justify-end">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28E101]" />
                  <span>Pasa el cursor para pausar la reproducción</span>
                </div>
              </div>

              {/* Progress Timeline Indicator */}
              <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#A8D301] to-[#28E101] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

          </div>

          {/* Right Column: Feature Visual Display Frame (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-zinc-950 border border-zinc-900 rounded-[32px] overflow-hidden p-6 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-[#167A00]/5 to-transparent pointer-events-none" />

            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 select-none">
              <span className="text-[10px] uppercase font-black text-zinc-500 tracking-wider">
                Preview del Entorno
              </span>
              <span className="text-[9px] px-2 py-0.5 bg-zinc-900 text-[#A8D301] border border-zinc-800 rounded font-mono">
                LIVE_SIMULATION
              </span>
            </div>

            {/* Simulated UI Screens depending on chosen active week */}
            <div className="flex-1 flex items-center justify-center py-6 min-h-[240px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  {stepsData[activeStep].mockupType === 'team' && (
                    <div className="bg-[#050505] border border-zinc-800 rounded-2xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <Users className="w-4 h-4 text-[#A8D301]" />
                          </div>
                          <span className="text-xs font-bold text-white">Consola de Docentes</span>
                        </div>
                        <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold">Total: 12 Licencias</span>
                      </div>
                      
                      {/* Interactive simulated roster list */}
                      <div className="space-y-2">
                        {[
                          { name: "Prof. Alejandro Ruiz", rol: "Coordinador de Idiomas", active: true },
                          { name: "Dra. Mariana Flores", rol: "Docente Titular Inglés II", active: true },
                          { name: "Mtro. Javier Ortiz", rol: "Administrador de Ecosistema", active: false }
                        ].map((doc, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-black border border-zinc-900">
                            <div>
                              <p className="text-xs font-bold text-white">{doc.name}</p>
                              <span className="text-[9px] text-zinc-500">{doc.rol}</span>
                            </div>
                            <span className={`text-[8px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                              doc.active ? 'bg-emerald-950/40 text-emerald-400' : 'bg-zinc-900 text-zinc-600'
                            }`}>
                              {doc.active ? 'Capacitado' : 'Pendiente'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {stepsData[activeStep].mockupType === 'system' && (
                    <div className="bg-[#050505] border border-zinc-800 rounded-2xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <Database className="w-4 h-4 text-[#A8D301]" />
                          </div>
                          <span className="text-xs font-bold text-white">Consola de Sincronización</span>
                        </div>
                        <span className="text-[9px] uppercase font-mono text-[#28E101]">ONLINE</span>
                      </div>

                      {/* Mockup parameters of spreadsheet data connection */}
                      <div className="p-3.5 rounded-xl bg-black border border-zinc-900 font-mono text-[10px] text-zinc-400 space-y-2.5">
                        <div className="flex justify-between">
                          <span>Sincronizando:</span>
                          <span className="text-white">Google_Sheets_DataLake</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Endpoint Realtime:</span>
                          <span className="text-[#A8D301]">firebase-production</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Peticiones de Red:</span>
                          <span className="text-zinc-500">231/s - Latency 14ms</span>
                        </div>
                        <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                          <div className="h-full bg-[#28E101] w-[85%] animate-pulse" />
                        </div>
                      </div>
                    </div>
                  )}

                  {stepsData[activeStep].mockupType === 'operation' && (
                    <div className="bg-[#050505] border border-zinc-800 rounded-2xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <Calendar className="w-4 h-4 text-[#A8D301]" />
                          </div>
                          <span className="text-xs font-bold text-white">Módulo Operativo</span>
                        </div>
                        <span className="text-[9px] text-[#A8D301] font-bold">QR_PASS_ON</span>
                      </div>

                      {/* Mockup representation of interactive QR scanners and attendance */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-black border border-zinc-900 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                          <div className="w-12 h-12 border border-[#A8D301]/40 rounded-lg bg-zinc-900 flex items-center justify-center mb-1">
                            {/* Simulated minimalist QR code dots */}
                            <div className="grid grid-cols-3 gap-1 w-6 h-6">
                              <div className="bg-white rounded-xs"></div>
                              <div className="bg-white rounded-xs"></div>
                              <div className="bg-transparent"></div>
                              <div className="bg-transparent"></div>
                              <div className="bg-white rounded-xs"></div>
                              <div className="bg-white rounded-xs"></div>
                              <div className="bg-white rounded-xs"></div>
                              <div className="bg-transparent"></div>
                              <div className="bg-white rounded-xs"></div>
                            </div>
                          </div>
                          <span className="text-[8px] uppercase text-zinc-500 font-bold">Pase QR Estudiantil</span>
                        </div>

                        <div className="bg-black border border-zinc-900 rounded-xl p-3 flex flex-col justify-center space-y-2.5">
                          <div>
                            <span className="text-[8px] block text-zinc-500 uppercase font-bold">Libro Digital</span>
                            <span className="text-xs font-black text-white">Página 42</span>
                          </div>
                          <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                            <div className="h-full bg-[#A8D301] w-[60%]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {stepsData[activeStep].mockupType === 'bi' && (
                    <div className="bg-[#050505] border border-zinc-800 rounded-2xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <BarChart3 className="w-4 h-4 text-[#A8D301]" />
                          </div>
                          <span className="text-xs font-bold text-white">Analíticas Ejecutivas</span>
                        </div>
                        <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold bg-emerald-950/20 px-2 py-0.5 rounded">BI Active</span>
                      </div>

                      {/* Mockup BI statistics graphics representation */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-end h-16 gap-2 pt-2 border-b border-zinc-900">
                          <div className="w-full bg-zinc-900 hover:bg-[#167A00] h-[35%] rounded-t-sm transition-all cursor-pointer"></div>
                          <div className="w-full bg-zinc-900 hover:bg-[#167A00] h-[55%] rounded-t-sm transition-all cursor-pointer"></div>
                          <div className="w-full bg-zinc-900 hover:bg-[#167A00] h-[80%] rounded-t-sm transition-all cursor-pointer"></div>
                          <div className="w-full bg-[#A8D301] h-[95%] rounded-t-sm transition-all cursor-pointer"></div>
                        </div>
                        
                        <div className="flex justify-between text-[8px] text-zinc-500 uppercase font-black">
                          <span>Semana 1</span>
                          <span>Semana 2</span>
                          <span>Semana 3</span>
                          <span>Semana 4</span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Info Row */}
            <div className="border-t border-zinc-900 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-medium">
              <span>TecLingo Inglés © 2026</span>
              <span>Ecosistema Cloud Seguro</span>
            </div>

          </div>

        </div>

      </div>

      {/* POP-UP DIALOG (MODAL) SUB-COMPONENT */}
      <AnimatePresence>
        {modalType && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark background blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalType(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Glassmorphic Modal Box Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-[#080808] border border-zinc-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative z-50 flex flex-col"
            >
              
              {/* Sticky Header */}
              <div 
                className="p-5 border-b border-zinc-900 flex items-center justify-between"
                style={{ background: `linear-gradient(to right, ${colors.darkGreen}15, transparent)` }}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#A8D301]" />
                  <h3 className="text-base font-extrabold text-white">
                    {modalType === 'manual_tecnico' ? 'Manual Técnico de Capacitación' : 'Reporte de Parámetros de Calidad'}
                  </h3>
                </div>

                <button 
                  onClick={() => setModalType(null)}
                  className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Meticulously arranged instructional bullet points */}
              <div className="p-6 space-y-6 overflow-y-auto max-h-[400px] text-white">
                {modalType === 'manual_tecnico' ? (
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Este documento establece los criterios y secuencias técnicas obligatorias para la alineación del personal docente de la institución.
                    </p>

                    <div className="space-y-3">
                      <h4 className="text-xs font-black uppercase text-[#A8D301] tracking-wider">
                        Ejes Fundamentales de Capacitación:
                      </h4>

                      <ul className="space-y-2.5">
                        <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#28E101] shrink-0 mt-0.5" />
                          <span><strong>Módulo del Docente:</strong> Acceso a reportes en tiempo real, gestión de asistencias automáticas con códigos QR y descarga de reportes.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#28E101] shrink-0 mt-0.5" />
                          <span><strong>Tutor de Voz IA:</strong> Habilitación de micrófonos estudiantiles y calibración de latencia de voz en diferentes anchos de banda.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#28E101] shrink-0 mt-0.5" />
                          <span><strong>Métricas de Desempeño:</strong> Interpretación del puntaje porcentual de precisión de pronunciación basado en estándares nativos.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-[10px] text-zinc-500 leading-relaxed flex gap-2">
                      <HelpCircle className="w-4 h-4 text-zinc-400 shrink-0" />
                      <span>Nota: Para el despliegue de las licencias docente, el administrador escolar recibirá las credenciales seguras vía correo electrónico corporativo.</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Reporte de parámetros institucionales estandarizados, calibrados matemáticamente para la prevención de la deserción académica escolar.
                    </p>

                    <div className="space-y-3">
                      <h4 className="text-xs font-black uppercase text-[#A8D301] tracking-wider">
                        Alineación Estándar Internacional:
                      </h4>

                      <ul className="space-y-2.5">
                        <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#28E101] shrink-0 mt-0.5" />
                          <span><strong>Marco MCER:</strong> Las lecciones de pronunciación técnica de TecLingo cubren los niveles A1 hasta B2, garantizando competencias corporativas directas.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#28E101] shrink-0 mt-0.5" />
                          <span><strong>Calibración TOEFL:</strong> Simulaciones periódicas integradas con el motor conversacional de Gemini para certificar habilidades auditivas y orales.</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#28E101] shrink-0 mt-0.5" />
                          <span><strong>Detección de Deserción:</strong> El algoritmo de Business Intelligence rastrea las caídas de precisión superiores al 25% para emitir alertas de apoyo inmediato.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-900 text-[10px] text-zinc-500 flex justify-between items-center font-mono">
                      <span>CÓDIGO DE CALIBRACIÓN:</span>
                      <span className="text-white">TEC-MCER-TOEFL-V4</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-zinc-900 bg-black flex justify-end">
                <button
                  onClick={() => setModalType(null)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-white font-bold text-xs border border-zinc-800 transition-colors cursor-pointer"
                >
                  Entendido
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FULL SCREEN AI LOADER OVERLAY FOR REDIRECTS */}
      <AnimatePresence>
        {loadingLink && (
          <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-black/95 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center justify-center space-y-6"
            >
              <AILoader 
                isProcessing={true}
                message={loadingLink.msg}
                size="xl"
                variant="tec-lime"
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-zinc-400 font-mono text-[10px] uppercase tracking-[0.25em] text-center max-w-sm leading-relaxed"
              >
                Estableciendo enlace seguro con el servidor de producción...
              </motion.p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
