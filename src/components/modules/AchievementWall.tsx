'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, ArrowLeft, Award, FileText, CheckCircle2, 
  HelpCircle, BookOpen, AlertTriangle, Play, RefreshCw, 
  Sparkles, Check, Send, Download, Layers, Calendar, Landmark, 
  ChevronRight, BookmarkCheck, FileCheck, ClipboardCheck, Info, MapPin
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TestMakerModule } from '../ui/test-maker-bridge';

const TECNM_ROADMAP_LEVELS = [
  {
    level: 1,
    title: "A1.1 - Fundamentals of Technical English",
    techFocus: "Sintaxis básica, tipos de variables y estructuras de control simples de software.",
    grammarPitfall: "Omitir el pronombre impersonal 'It' al describir flujos lógicos (ej. incorrecto: '*Is running correctly', correcto: 'It is running correctly').",
    cefr: "A1",
    toeflEquivalent: "310 - 349 pts",
    duration: "4 Semanas",
    status: "Completado"
  },
  {
    level: 2,
    title: "A1.2 - Hardware & Software Basics",
    techFocus: "Vocabulario de componentes de hardware, servidores, sistemas operativos e instrucciones imperativas de terminal.",
    grammarPitfall: "Uso correcto de adjetivos antes del sustantivo en jerga técnica (ej. 'magnetic drive' en lugar de '*drive magnetic').",
    cefr: "A1",
    toeflEquivalent: "350 - 399 pts",
    duration: "4 Semanas",
    status: "Completado"
  },
  {
    level: 3,
    title: "A2.1 - Algorithmic Logic & Loops",
    techFocus: "Descripción oral y escrita de flujos condicionales condicionados, bucles (while/for) y diagramas bilingües de bloque.",
    grammarPitfall: "Uso de infinitivos en secuencias de programación (ej. 'to execute' vs 'executing' para flujos asíncronos en ejecución).",
    cefr: "A2",
    toeflEquivalent: "400 - 429 pts",
    duration: "4 Semanas",
    status: "Completado"
  },
  {
    level: 4,
    title: "A2.2 - Database Structures & Queries",
    techFocus: "Interacción con bases de datos relacionales, formulación de consultas básicas SELECT y verbos de acción SQL.",
    grammarPitfall: "Preposiciones de lugar para datos lógicos de software (ej. 'in the table', 'on the server', 'at the endpoint').",
    cefr: "A2",
    toeflEquivalent: "430 - 459 pts",
    duration: "4 Semanas",
    status: "Completado"
  },
  {
    level: 5,
    title: "B1.1 - Web Architecture & Client-Server REST",
    techFocus: "Explicación del modelo cliente-servidor, peticiones HTTP (GET, POST, PUT, DELETE) y códigos de estado.",
    grammarPitfall: "Uso del presente continuo para describir procesos en segundo plano sin sujeto tácito (ej. 'The server is listening on port 3000...').",
    cefr: "B1",
    toeflEquivalent: "460 - 479 pts",
    duration: "4 Semanas",
    status: "En Progreso"
  },
  {
    level: 6,
    title: "B1.2 - Object-Oriented Programming & Classes",
    techFocus: "Comprensión de herencia, polimorfismo, encapsulamiento y modelado de objetos de negocio bilingües.",
    grammarPitfall: "Pronunciación y escritura de sustantivos abstractos complejos de código (ej. 'inheritance', 'polymorphism').",
    cefr: "B1",
    toeflEquivalent: "480 - 499 pts",
    duration: "4 Semanas",
    status: "Sincronizado"
  },
  {
    level: 7,
    title: "B1.3 - API Integration & Webhooks",
    techFocus: "Serialización JSON, intercambio bilingüe de tokens (JWT) y tratamiento estructurado de excepciones de red.",
    grammarPitfall: "La diferencia técnica crucial entre 'must' (requerimiento obligatorio por RFC) y 'should' (recomendación opcional).",
    cefr: "B1",
    toeflEquivalent: "500 - 519 pts",
    duration: "4 Semanas",
    status: "Sincronizado"
  },
  {
    level: 8,
    title: "B1.4 - Cloud Infrastructure & Scale",
    techFocus: "Descripción de microservicios contenerizados (Docker, Kubernetes), balanceadores de carga y tolerancia a fallos.",
    grammarPitfall: "Uso de comparativos técnicos (ej. 'more scalable architecture', 'faster deployment times', 'less overhead').",
    cefr: "B1",
    toeflEquivalent: "520 - 542 pts",
    duration: "4 Semanas",
    status: "Sincronizado"
  },
  {
    level: 9,
    title: "B2.1 - Telemetry, Logs & Production Audits",
    techFocus: "Interpretación bilingüe de logs de producción, depuración en entornos de estrés y medición de uso de hilos.",
    grammarPitfall: "Uso de la voz pasiva para reportar fallos de infraestructura de forma impersonal (ej. 'The connection was terminated by peer').",
    cefr: "B2",
    toeflEquivalent: "543 - 559 pts",
    duration: "4 Semanas",
    status: "Sincronizado"
  },
  {
    level: 10,
    title: "B2.2 - Advanced Software Architectures",
    techFocus: "Desacoplamiento de sistemas dirigidos por eventos, colas de mensajería (Kafka) y almacenamiento en caché distribuido.",
    grammarPitfall: "Conectores lógicos avanzados para justificar decisiones arquitectónicas (ej. 'furthermore', 'nevertheless', 'consequently').",
    cefr: "B2",
    toeflEquivalent: "560 - 589 pts",
    duration: "4 Semanas",
    status: "Sincronizado"
  },
  {
    level: 11,
    title: "B2.3 - AI, Large Language Models & Prompt Engineering",
    techFocus: "Formulación de prompts estructurados, análisis de redes neuronales, e interacción bilingüe hablada con agentes de IA.",
    grammarPitfall: "Modales de posibilidad e hipótesis científica bilingüe (ej. 'The weights might adjust', 'could optimize memory allocation').",
    cefr: "B2",
    toeflEquivalent: "590 - 626 pts",
    duration: "4 Semanas",
    status: "Sincronizado"
  },
  {
    level: 12,
    title: "TOEFL ITP Master Prep & Liberación",
    techFocus: "Simulaciones intensivas de secciones auditivas oficiales, comprensión lectora rápida de papers de sistemas y liberación final.",
    grammarPitfall: "Estrategias lógicas de descarte de distractores homófonos y falsos cognados en la sección auditiva TOEFL.",
    cefr: "B2 / C1",
    toeflEquivalent: "627 - 677 pts (Liberación)",
    duration: "4 Semanas",
    status: "Sincronizado"
  }
];

export function AchievementWall() {
  const { stats, setCurrentView } = useApp();

  // Selected Tab for Certification view
  const [activeTab, setActiveTab] = useState<'status' | 'simulators' | 'tecnm_rules'>('status');

  // Interactive state for the 12-level progress roadmap and active exam simulator
  const [showInteractiveRoadmap, setShowInteractiveRoadmap] = useState<boolean>(false);
  const [selectedRoadmapLevel, setSelectedRoadmapLevel] = useState<number>(5); // Default B1.1 (Level 5)
  const [showTestSimulator, setShowTestSimulator] = useState<boolean>(false);
  const [activePresetSection, setActivePresetSection] = useState<'listening' | 'structure' | 'reading' | null>(null);

  // Admin Gate state
  const [showAdminGate, setShowAdminGate] = useState<boolean>(false);
  const [adminPassword, setAdminPassword] = useState<string>('');
  const [adminError, setAdminError] = useState<string>('');

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === '-Mexico86') {
      localStorage.setItem('teclingo_active_director_tool', 'settings');
      setCurrentView('directors');
      setShowAdminGate(false);
      setAdminPassword('');
      setAdminError('');
    } else {
      setAdminError('Contraseña incorrecta.');
      setTimeout(() => setAdminError(''), 3000);
    }
  };

  // Interactive diagnostic state
  const [diagnosticScore, setDiagnosticScore] = useState<number>(515);
  const [mcerLevel, setMcerLevel] = useState<'B1' | 'B2' | 'A2'>('B1');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simResults, setSimResults] = useState<string[]>([]);
  const [simulationStep, setSimulationStep] = useState<number>(0);

  // Certification Downloads
  const [downloadProgress, setDownloadProgress] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);
  const [certificateHash, setCertificateHash] = useState<string>("TX-TOEFL-802X-B2");

  // Mock exams list
  const mockExams = [
    { id: 'exam-itp-1', name: 'Simulador TOEFL ITP - Completo', duration: '115 min', questions: 140, status: 'Disponible' },
    { id: 'exam-listening-1', name: 'Sección 1: Comprensión Auditiva (Listening)', duration: '35 min', questions: 50, status: 'Recomendado' },
    { id: 'exam-grammar-1', name: 'Sección 2: Estructura y Expresión Escrita', duration: '25 min', questions: 40, status: 'Completado' },
    { id: 'exam-reading-1', name: 'Sección 3: Comprensión Lectora (Reading)', duration: '55 min', questions: 50, status: 'Disponible' }
  ];

  // Run a quick TOEFL predictive analysis simulation
  const handleStartSimulacion = () => {
    setIsSimulating(true);
    setSimulationStep(1);
    setSimResults([
      "Iniciando analizador predictivo TOEFL ITP...",
      "Calibrando banco de reactivos según mallas A1, A2 y B1...",
    ]);

    setTimeout(() => {
      setSimResults(prev => [...prev, "Analizando grabaciones de voz del AI Pronunciation Lab (Speaking)..."]);
      setSimulationStep(2);
    }, 1000);

    setTimeout(() => {
      setSimResults(prev => [...prev, "Procesando comprensión de audio y omisiones estructurales (Structure & Written Expression)..."]);
      setSimulationStep(3);
    }, 2000);

    setTimeout(() => {
      // Generate realistic score based on active stats XP
      const baseScore = 420;
      const calculatedScore = Math.min(677, baseScore + Math.floor(stats.xpPoints / 4) + Math.floor(Math.random() * 20));
      const level = calculatedScore >= 543 ? 'B2' : calculatedScore >= 460 ? 'B1' : 'A2';
      
      setDiagnosticScore(calculatedScore);
      setMcerLevel(level);
      const hexHash = Math.random().toString(36).substring(2, 6).toUpperCase();
      setCertificateHash(`TX-TOEFL-PAN-${hexHash}-${level}`);
      
      setSimResults(prev => [
        ...prev,
        "¡Análisis finalizado exitosamente!",
        `Nivel Proyectado: MCER ${level} (Puntuación Estimada: ${calculatedScore} / 677 puntos TOEFL)`
      ]);
      setSimulationStep(4);
    }, 3200);
  };

  // Simulate certificate generation and download
  const handleDownloadConstancia = () => {
    setDownloadProgress(true);
    setDownloadSuccess(false);
    setTimeout(() => {
      setDownloadProgress(false);
      setDownloadSuccess(true);
    }, 1500);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 select-none">
      
      {/* HEADER CON SELLO DE PRESTIGIO ACADÉMICO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-900 pb-6 mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('landing')}
            className="p-2.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group shrink-0"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase">
                RUTA DE CERTIFICACIÓN TOEFL & MCER
              </h1>
              <span className="text-[9px] font-mono bg-brand-lime/10 text-[#A8D301] border border-brand-lime/30 px-2.5 py-0.5 rounded-full uppercase font-bold">
                Alineación SEP
              </span>
            </div>
            <p className="text-zinc-400 text-xs mt-1 leading-relaxed">
              Módulo oficial de cumplimiento académico para la validación de competencias, acreditación bilingüe y titulación institucional ante el TecNM.
            </p>
          </div>
        </div>

        {/* TecNM Alignment Logo / Badge */}
        <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-900 px-4 py-2.5 rounded-2xl shrink-0">
          <div 
            onClick={() => setShowAdminGate(true)}
            className="w-9 h-9 rounded-xl bg-brand-lime/10 flex items-center justify-center text-brand-lime hover:bg-brand-lime/20 cursor-pointer transition-all active:scale-95"
            title="Acceso de Administración"
          >
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[8px] font-mono text-zinc-500 uppercase block tracking-wider">Acreditación Oficial</span>
            <span className="text-xs font-black text-white block uppercase">Vía de Titulación TecNM</span>
          </div>
        </div>
      </div>

      {/* SUB-TABS NAVIGATION */}
      <div className="flex border-b border-zinc-900 gap-1 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab('status')}
          className={`px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'status'
              ? 'border-brand-lime text-white bg-brand-lime/5'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Progreso y Estatus MCER
        </button>
        <button
          onClick={() => setActiveTab('simulators')}
          className={`px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'simulators'
              ? 'border-brand-lime text-white bg-brand-lime/5'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Simuladores de Examen ITP
        </button>
        <button
          onClick={() => setActiveTab('tecnm_rules')}
          className={`px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'tecnm_rules'
              ? 'border-brand-lime text-white bg-brand-lime/5'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Guías y Requisitos TecNM
        </button>
      </div>

      <AnimatePresence mode="wait">
        
        {/* TAB 1: STATUS MCER & CERTIFICATE DOWNLOAD */}
        {activeTab === 'status' && (
          <motion.div
            key="status_tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Interactive Diagnostic Level */}
            <div className="lg:col-span-7 space-y-6">
              
              {showInteractiveRoadmap ? (
                <div className="bg-zinc-950 border border-[#A8D301]/30 rounded-3xl p-6 shadow-2xl space-y-5 font-mono relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <div className="flex items-center gap-2">
                      <Layers className="w-5 h-5 text-brand-lime animate-bounce" />
                      <div>
                        <span className="text-[8px] text-zinc-500 uppercase block tracking-widest">ROUTING_ENGINE v2.6</span>
                        <h3 className="text-xs font-black uppercase text-white tracking-wider">Hoja de Ruta de Titulación Oficial</h3>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowInteractiveRoadmap(false)}
                      className="px-2.5 py-1 text-[9px] font-black border border-zinc-800 hover:border-brand-lime/40 text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      [VOLVER]
                    </button>
                  </div>

                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                    Haz clic en cualquiera de los 12 niveles obligatorios para calibrar los requerimientos bilingües de software e ingeniería que audita nuestro motor de IA.
                  </p>

                  {/* 12-Level Interactive Nodes Grid */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-2">
                    {TECNM_ROADMAP_LEVELS.map((lvl) => {
                      const isSelected = selectedRoadmapLevel === lvl.level;
                      const isCompleted = lvl.status === "Completado";
                      const isInProgress = lvl.status === "En Progreso";
                      
                      return (
                        <button
                          key={lvl.level}
                          onClick={() => setSelectedRoadmapLevel(lvl.level)}
                          className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 transition-all relative cursor-pointer ${
                            isSelected 
                              ? "bg-brand-lime/15 border-[#A8D301] text-[#A8D301] shadow-[0_0_15px_rgba(168,211,1,0.2)]"
                              : isCompleted
                                ? "bg-zinc-900/40 border-emerald-900/40 text-emerald-400 hover:border-emerald-700"
                                : isInProgress
                                  ? "bg-amber-950/20 border-amber-900/30 text-amber-400 animate-pulse hover:border-amber-700"
                                  : "bg-zinc-950 border-zinc-900 text-zinc-500 hover:border-zinc-800"
                          }`}
                        >
                          <span className="text-[8px] font-bold uppercase tracking-widest block text-zinc-500">LVL</span>
                          <span className="text-sm font-black font-mono">{lvl.level}</span>
                          {isCompleted && <CheckCircle2 className="w-2.5 h-2.5 absolute top-1 right-1 text-emerald-400" />}
                          {isInProgress && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-1 right-1" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Level Deep Terminal View */}
                  {selectedRoadmapLevel !== null && (() => {
                    const currentLevelData = TECNM_ROADMAP_LEVELS.find(l => l.level === selectedRoadmapLevel);
                    if (!currentLevelData) return null;
                    return (
                      <div className="bg-black/80 border border-zinc-900 rounded-2xl p-5 space-y-4 text-left font-mono relative">
                        <div className="flex items-center justify-between border-b border-zinc-900 pb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#A8D301] animate-pulse" />
                            <span className="text-[10px] text-[#A8D301] font-black uppercase tracking-wider">
                              NIVEL {currentLevelData.level}: DETALLES DEL NÚCLEO
                            </span>
                          </div>
                          <span className={`text-[8px] font-bold px-2 py-0.5 rounded uppercase border ${
                            currentLevelData.status === "Completado"
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                              : currentLevelData.status === "En Progreso"
                                ? "bg-amber-500/10 border-amber-500/20 text-amber-400 animate-pulse"
                                : "bg-zinc-900 border-zinc-800 text-zinc-500"
                          }`}>
                            {currentLevelData.status}
                          </span>
                        </div>

                        <div className="space-y-3.5 text-xs">
                          <div>
                            <span className="text-zinc-500 text-[10px] block uppercase tracking-wider">Unidad Curricular:</span>
                            <span className="text-white font-bold">{currentLevelData.title}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-3 bg-zinc-900/30 p-3 rounded-xl border border-zinc-900/60">
                            <div>
                              <span className="text-zinc-500 text-[9px] block uppercase tracking-wider">Equivalente MCER:</span>
                              <span className="text-[#A8D301] font-black">{currentLevelData.cefr}</span>
                            </div>
                            <div>
                              <span className="text-zinc-500 text-[9px] block uppercase tracking-wider">Puntaje TOEFL Est:</span>
                              <span className="text-white font-bold">{currentLevelData.toeflEquivalent}</span>
                            </div>
                          </div>

                          <div>
                            <span className="text-zinc-500 text-[10px] block uppercase tracking-wider font-bold">Enfoque de Ingeniería (Tech Focus):</span>
                            <p className="text-zinc-300 text-[11px] leading-relaxed font-sans">{currentLevelData.techFocus}</p>
                          </div>

                          <div className="p-3.5 bg-brand-lime/5 border border-[#A8D301]/25 rounded-xl space-y-1">
                            <div className="flex items-center gap-1.5 text-[#A8D301] text-[10px] font-black uppercase tracking-wider">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              Trampa Gramatical Crítica (Auditoría IA):
                            </div>
                            <p className="text-zinc-300 text-[10.5px] leading-relaxed font-sans">{currentLevelData.grammarPitfall}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              ) : (
                <>
                  {/* BRAND NEW ROADMAP LAUNCHER CARD */}
                  <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lime/5 rounded-full blur-[45px] pointer-events-none" />
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                      <div className="flex items-center gap-2">
                        <Layers className="w-5 h-5 text-brand-lime" />
                        <h2 className="text-xs font-black uppercase tracking-wider text-white">Ruta de Titulación IA [ROADMAP]</h2>
                      </div>
                      <span className="text-[9px] font-mono bg-[#A8D301]/10 text-brand-lime px-2 py-0.5 rounded-full border border-brand-lime/20 font-bold uppercase">
                        Core Engine
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Inicializa el motor bilingüe de TecLingo para mapear los 12 niveles obligatorios de suficiencia de idioma del TecNM alineados al MCER.
                    </p>
                    <button
                      onClick={() => setShowInteractiveRoadmap(true)}
                      className="w-full py-3 bg-[#A8D301] hover:brightness-110 text-black text-xs font-mono font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(168,211,1,0.2)]"
                    >
                      <span>Inicializar Hoja de Ruta Interactiva</span>
                      <Play className="w-3.5 h-3.5 fill-current text-black" />
                    </button>
                  </div>

                  <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-brand-lime" />
                        <h2 className="text-xs font-black uppercase tracking-wider text-white">Nivel Diagnóstico Estimado</h2>
                      </div>
                      <span className="text-[9px] font-mono bg-[#167A00]/10 text-brand-lime px-2 py-0.5 rounded-full border border-brand-lime/20 font-bold uppercase">
                        Vigente
                      </span>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Basado en tu volumen de práctica conversacional, exámenes resueltos y el análisis fonético con Little Tec en el AI Pronunciation Lab:
                    </p>

                    {/* Score Big Display */}
                    <div className="grid grid-cols-2 gap-4 bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900">
                      <div className="text-center border-r border-zinc-800 py-2">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase block tracking-wider">Puntaje TOEFL Est.</span>
                        <span className="text-3xl font-black text-white font-mono">{diagnosticScore}</span>
                        <span className="text-[9px] text-zinc-500 block font-mono mt-0.5">/ 677 pts ITP</span>
                      </div>
                      
                      <div className="text-center py-2 flex flex-col justify-center items-center">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase block tracking-wider">Nivel MCER</span>
                        <span className="text-3xl font-black text-brand-lime font-mono">{mcerLevel}</span>
                        <span className="text-[9px] bg-brand-lime/10 text-brand-lime px-2 py-0.5 rounded-full border border-brand-lime/25 font-bold uppercase font-mono mt-1">
                          {mcerLevel === 'B2' ? 'Intermedio Alto' : mcerLevel === 'B1' ? 'Intermedio' : 'Básico'}
                        </span>
                      </div>
                    </div>

                    {/* Component Progress Bars */}
                    <div className="space-y-3.5 pt-1">
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="text-zinc-400 font-bold uppercase">Listening Comprehension</span>
                          <span className="text-white">82% (MCER B2)</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-brand-lime h-full rounded-full" style={{ width: '82%' }} />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="text-zinc-400 font-bold uppercase">Structure & Written Expression</span>
                          <span className="text-white">74% (MCER B1)</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-brand-lime h-full rounded-full" style={{ width: '74%' }} />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="text-zinc-400 font-bold uppercase">Reading Comprehension</span>
                          <span className="text-white">88% (MCER B2)</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-brand-lime h-full rounded-full" style={{ width: '88%' }} />
                        </div>
                      </div>
                    </div>

                    {/* Predictive Trigger Simulator button */}
                    <div className="pt-3 border-t border-zinc-900 mt-2">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-left">
                          <h4 className="text-[11px] font-bold text-white uppercase">¿Quieres actualizar tu estatus?</h4>
                          <p className="text-[9px] text-zinc-500 uppercase font-mono mt-0.5">La IA volverá a analizar tu historial bilingüe para calibrar tu nivel.</p>
                        </div>
                        <button
                          onClick={handleStartSimulacion}
                          disabled={isSimulating}
                          className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-brand-lime text-[10px] font-black uppercase px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                        >
                          {isSimulating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                          <span>Analizar Perfil IA</span>
                        </button>
                      </div>

                      {isSimulating && (
                        <div className="mt-4 p-3 bg-black border border-zinc-900 rounded-xl font-mono text-[9px] space-y-1 text-zinc-400">
                          {simResults.map((line, idx) => (
                            <div key={idx} className="flex items-center gap-1.5">
                              {idx === simResults.length - 1 && simulationStep < 4 ? (
                                <RefreshCw className="w-2.5 h-2.5 animate-spin text-brand-lime" />
                              ) : (
                                <span className="text-brand-lime">&gt;</span>
                              )}
                              <span>{line}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* SEP MCER Table details */}
                  <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-zinc-900">
                      <Layers className="w-5 h-5 text-brand-lime" />
                      <h2 className="text-xs font-black uppercase tracking-wider text-white">Tabla de Equivalencias Oficiales</h2>
                    </div>
                    
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Comparativa de niveles bajo el estándar del Marco Común Europeo de Referencia (MCER) y los puntajes del examen internacional TOEFL ITP:
                    </p>

                    <div className="border border-zinc-900 rounded-2xl overflow-hidden font-mono text-[10px]">
                      <div className="grid grid-cols-3 bg-zinc-900/50 p-3 text-zinc-500 font-bold border-b border-zinc-900 uppercase tracking-wider">
                        <span>Nivel MCER</span>
                        <span>Puntos TOEFL</span>
                        <span>Equivalencia SEP</span>
                      </div>
                      
                      <div className="grid grid-cols-3 p-3 border-b border-zinc-900/60 text-zinc-300">
                        <span className="font-bold text-[#A8D301]">B2 (Avanzado)</span>
                        <span>543 - 626 pts</span>
                        <span>CENNI Nivel 11-12</span>
                      </div>

                      <div className="grid grid-cols-3 p-3 border-b border-zinc-900/60 text-zinc-300 bg-zinc-950/40">
                        <span className="font-bold text-[#A8D301]">B1 (Intermedio)</span>
                        <span>460 - 542 pts</span>
                        <span>CENNI Nivel 9-10</span>
                      </div>

                      <div className="grid grid-cols-3 p-3 text-zinc-500">
                        <span>A2 (Básico Superior)</span>
                        <span>337 - 459 pts</span>
                        <span>CENNI Nivel 5-8</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Right Column: Holographic Certificate Mockup */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* THE LUXURY CERTIFICATE CARD */}
              <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                
                {/* Visual decorations for premium authority */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lime/5 rounded-full blur-[40px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-brand-green/5 rounded-full blur-[35px] pointer-events-none" />
                
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block">Blockchain Verified ID</span>
                      <code className="text-[9px] font-mono text-[#A8D301]">{certificateHash}</code>
                    </div>
                    {/* Sello de seguridad */}
                    <div className="w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900/80 flex items-center justify-center text-[#A8D301] shadow-inner animate-pulse">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Mockup visual representing the certificate document */}
                  <div className="aspect-[1.414/1] bg-black/60 border border-zinc-850 p-4 rounded-2xl flex flex-col justify-between relative shadow-2xl select-none">
                    {/* Inner gold/green frame */}
                    <div className="absolute inset-2 border border-[#A8D301]/10 rounded-xl pointer-events-none" />
                    
                    {/* Badge top */}
                    <div className="flex justify-between items-center px-1">
                      <span className="text-[6px] font-serif text-amber-500/70 uppercase tracking-widest">TecLingo English Academy</span>
                      <span className="text-[6px] font-mono text-zinc-600">FOLIO: #{certificateHash.substring(9)}</span>
                    </div>

                    {/* Student name */}
                    <div className="text-center space-y-1 py-1">
                      <span className="text-[7px] text-zinc-500 uppercase font-mono tracking-wider block">Constancia Oficial de Nivel</span>
                      <h3 className="text-sm font-black text-white uppercase tracking-tight font-serif">Alonso Martínez</h3>
                      <p className="text-[7.5px] text-zinc-400 max-w-[180px] mx-auto leading-normal">
                        Acreditó de forma sobresaliente el nivel <strong className="text-[#A8D301] font-mono">{mcerLevel}</strong> alineado al estándar de la Universidad de Cambridge.
                      </p>
                    </div>

                    {/* Bottom verification signatures metadata */}
                    <div className="flex justify-between items-end px-1 border-t border-zinc-900/60 pt-2.5">
                      <div className="text-left">
                        <span className="text-[5px] text-zinc-600 block">Sello Digital</span>
                        <span className="text-[5px] text-[#A8D301] font-mono block">SHA256: 9e3f...a801</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[5px] text-zinc-600 block">Emisión Autorizada</span>
                        <span className="text-[5.5px] text-zinc-400 font-bold block uppercase">{new Date().toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Download CTA block */}
                <div className="pt-6 mt-6 border-t border-zinc-900 space-y-3">
                  <p className="text-[10px] text-zinc-500 text-center uppercase font-mono tracking-wide leading-relaxed">
                    Esta constancia digital puede ser presentada ante servicios escolares para revalidar créditos obligatorios.
                  </p>

                  <button
                    onClick={handleDownloadConstancia}
                    disabled={downloadProgress}
                    className="w-full bg-gradient-to-r from-brand-lime to-brand-green hover:brightness-110 text-black text-xs font-black uppercase py-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(168,211,1,0.15)]"
                  >
                    {downloadProgress ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Generando PDF Firmado...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Descargar Constancia Oficial (PDF)</span>
                      </>
                    )}
                  </button>

                  {downloadSuccess && (
                    <div className="p-3.5 bg-brand-lime/10 border border-brand-lime/30 rounded-2xl flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-brand-lime shrink-0" />
                      <p className="text-[10px] text-zinc-300 font-medium">
                        ¡Constancia descargada exitosamente en formato PDF! Se adjuntó la clave de validación del clúster académico.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* TAB 2: EXAMS & MOCK SIMULATORS */}
        {activeTab === 'simulators' && (
          <motion.div
            key="simulators_tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {showTestSimulator ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-zinc-950 border border-zinc-900 px-5 py-3.5 rounded-2xl">
                  <button
                    onClick={() => setShowTestSimulator(false)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-zinc-850 hover:border-[#A8D301] text-zinc-400 hover:text-white rounded-xl text-xs font-mono transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-zinc-500" />
                    <span>[VOLVER A LA LISTA DE SIMULADORES]</span>
                  </button>
                  <span className="text-[9px] font-mono bg-[#A8D301]/10 text-[#A8D301] px-2 py-1 rounded-full border border-[#A8D301]/25 font-bold uppercase animate-pulse">
                    TEST_ENGINE_ACTIVE
                  </span>
                </div>
                
                <TestMakerModule 
                  active={true}
                  presetSectionId={activePresetSection || undefined}
                  onTriggerTransition={() => {}}
                  isTransitioning={false}
                  onClose={() => setShowTestSimulator(false)}
                />
              </div>
            ) : (
              <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-zinc-900">
                  <BookOpen className="w-5 h-5 text-brand-lime" />
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">Pruebas Diagnósticas y Exámenes TOEFL ITP</h3>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Nuestros simuladores replican fielmente la rúbrica internacional oficial de la prueba TOEFL ITP, calibrando tiempos, niveles de complejidad de textos y trampas gramaticales comunes de omisión de sujeto.
                </p>

                {/* Exams list grid */}
                <div className="grid md:grid-cols-2 gap-4 pt-2">
                  {mockExams.map((exam) => (
                    <div key={exam.id} className="p-4 bg-zinc-900/40 border border-zinc-900 rounded-2xl flex flex-col justify-between hover:border-zinc-800 transition-all">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[8px] font-mono text-[#A8D301] bg-[#A8D301]/10 px-2 py-0.5 rounded-full border border-brand-lime/20 font-bold uppercase">
                            {exam.status}
                          </span>
                          <div className="flex items-center gap-3 text-[10px] text-zinc-500 font-mono">
                            <span>⏱ {exam.duration}</span>
                            <span>• {exam.questions} reactivos</span>
                          </div>
                        </div>
                        <h4 className="text-xs font-black text-white uppercase tracking-wide">
                          {exam.name}
                        </h4>
                      </div>

                      <div className="pt-4 border-t border-zinc-900/60 mt-4 flex items-center justify-between">
                        <span className="text-[10px] text-zinc-500 font-mono">Simulador Certificado</span>
                        <button
                          onClick={() => {
                            if (exam.id === 'exam-listening-1') {
                              setActivePresetSection('listening');
                            } else if (exam.id === 'exam-grammar-1') {
                              setActivePresetSection('structure');
                            } else if (exam.id === 'exam-reading-1') {
                              setActivePresetSection('reading');
                            } else {
                              setActivePresetSection(null);
                            }
                            setShowTestSimulator(true);
                          }}
                          className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-bold text-white border border-zinc-800 hover:border-brand-lime rounded-xl transition-all cursor-pointer flex items-center gap-1"
                        >
                          <span>Arrancar</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 3: GUIDES & TECNM RULES */}
        {activeTab === 'tecnm_rules' && (
          <motion.div
            key="tecnm_rules_tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid lg:grid-cols-12 gap-6"
          >
            {/* Box 1: Requisitos de titulación */}
            <div className="lg:col-span-8 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-zinc-900">
                <BookmarkCheck className="w-5 h-5 text-brand-lime" />
                <h3 className="text-xs font-black uppercase tracking-wider text-white">Directrices del Requisito de Inglés TecNM</h3>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Según las mallas de planes de estudios vigentes para ingenierías y licenciaturas del Tecnológico Nacional de México (TecNM):
              </p>

              <div className="space-y-3.5 font-sans text-xs text-zinc-400">
                <div className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-xl space-y-1">
                  <h4 className="font-bold text-white uppercase text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-lime" />
                    <span>Nivel Obligatorio Acreditado</span>
                  </h4>
                  <p className="leading-relaxed pl-5 text-[11px]">
                    El egresado debe acreditar la comprensión de textos y expresión oral de un nivel mínimo de <strong className="text-white">MCER B1 (460+ puntos TOEFL ITP)</strong> o en algunos casos B2, de acuerdo a la dirección académica de cada instituto.
                  </p>
                </div>

                <div className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-xl space-y-1">
                  <h4 className="font-bold text-white uppercase text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-lime" />
                    <span>Validez y Constancias Locales</span>
                  </h4>
                  <p className="leading-relaxed pl-5 text-[11px]">
                    El expediente digital generado en TecLingo es compatible con las rúbricas institucionales del Marco Común Europeo de Referencia, facilitando el dictamen favorable de liberación de inglés por parte del Comité Académico.
                  </p>
                </div>

                <div className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-xl space-y-1">
                  <h4 className="font-bold text-white uppercase text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-lime" />
                    <span>Explicación de Gramática Técnica para el TecNM</span>
                  </h4>
                  <p className="leading-relaxed pl-5 text-[11px]">
                    En el inglés de ingeniería, la omisión del pronombre de sujeto neutral "It" (ejemplo: escribir "Is necessary to install" en lugar de <strong className="text-brand-lime">"It is necessary to install"</strong>) representa el error de sintaxis más común en las evaluaciones. Nuestra IA de TecLingo asiste con rigurosidad matemática en erradicar esta tendencia de omisión.
                  </p>
                </div>
              </div>
            </div>

            {/* Box 2: Pasos para titulación checklist */}
            <div className="lg:col-span-4 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-5 shadow-2xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
                  <ClipboardCheck className="w-4 h-4 text-brand-lime" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-white">Ruta de Trámite SEP</h3>
                </div>

                <div className="space-y-3 font-mono text-[9px] text-zinc-400">
                  <div className="flex gap-2">
                    <span className="text-brand-lime font-bold">1.</span>
                    <p>Completa la totalidad del temario curricular interactivo bilingüe (unidades A1, A2 y B1).</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-brand-lime font-bold">2.</span>
                    <p>Realiza al menos un simulador predictivo TOEFL completo con una calificación estimada superior a 460 puntos.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-brand-lime font-bold">3.</span>
                    <p>Descarga tu Constancia de Nivel Oficial firmada criptográficamente por Blockchain en el panel principal.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-brand-lime font-bold">4.</span>
                    <p>Entrega el folio de tu constancia al Coordinador de Lenguas Extranjeras de tu plantel para validación del dictamen.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-900 mt-4 text-center">
                <span className="text-[8px] font-mono text-zinc-600 block uppercase">Clave Única Académica SEP</span>
                <span className="text-[10px] font-mono font-black text-white tracking-widest block mt-0.5">SEP-MCER-TECLINGO-2026</span>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* ADMIN PASSCODE MODAL */}
      <AnimatePresence>
        {showAdminGate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-sm bg-zinc-950 border border-zinc-900 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-lime/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-900 mb-4">
                <div className="w-8 h-8 rounded-lg bg-brand-lime/10 flex items-center justify-center text-brand-lime">
                  <Landmark className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-white">Comité de Dirección</h3>
                  <p className="text-[8px] font-mono text-zinc-500 uppercase">Clave de Acceso Global</p>
                </div>
              </div>

              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono uppercase text-zinc-400 font-bold block">Contraseña de Seguridad</label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-black border border-zinc-900 focus:border-[#A8D301] rounded-xl px-3 py-2.5 text-xs text-white font-mono placeholder-zinc-700 outline-none transition-all"
                    autoFocus
                  />
                  {adminError && (
                    <p className="text-[9px] font-mono text-red-500 uppercase tracking-wide mt-1">{adminError}</p>
                  )}
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAdminGate(false);
                      setAdminPassword('');
                      setAdminError('');
                    }}
                    className="flex-1 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-[10px] font-black uppercase text-zinc-400 rounded-xl transition-all cursor-pointer border border-zinc-900"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 bg-[#A8D301] hover:brightness-110 text-[10px] font-black uppercase text-black rounded-xl transition-all cursor-pointer shadow-lg shadow-brand-lime/10"
                  >
                    Ingresar
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
