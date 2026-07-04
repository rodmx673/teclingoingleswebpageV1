'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Calculator, ShieldCheck, Landmark, Users, 
  Key, ArrowLeft, BarChart2, CheckCircle, Percent, PlusCircle, HelpCircle,
  TrendingUp, GraduationCap, Star, ClipboardCheck, Network, Send, Settings,
  BookOpen, AlertTriangle, Play, Pause, Database, ShieldAlert, Cpu, Activity,
  ListOrdered, Award, MessageSquare, Terminal, ChevronRight, RefreshCw, Sparkles, 
  LogOut, Check, Search, Lock, Shield, UserCheck, Calendar, BookOpenCheck, Sliders, 
  Globe, Layers, Bell, Eye, EyeOff, CheckCircle2, ChevronDown, CheckCircle as CheckedIcon, FileText, Info,
  X, Zap, Fingerprint, Volume2, Megaphone, Crown, Paperclip, Mic, SendHorizontal, MoreVertical
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

type ToolId = 
  | 'academic_bi' 
  | 'academic_audit' 
  | 'command_center' 
  | 'communication' 
  | 'settings' 
  | 'grados_grupos' 
  | 'plantilla_docente' 
  | 'toefl_pro' 
  | 'operations_control' 
  | 'user_master' 
  | 'gestion_folios' 
  | 'control_accesos' 
  | 'real_time' 
  | 'innovation_logs' 
  | 'control_escolar';

export function DirectorDashboard() {
  const { 
    setCurrentView, 
    setCatalogRole, 
    students, 
    setStudents,
    systemPrompt,
    setSystemPrompt,
    targetingMode,
    setTargetingMode,
    targetToefl,
    setTargetToefl,
    geminiApiKey,
    setGeminiApiKey,
    defaultSystemPrompt,
    mcerMatrix,
    setMcerMatrix
  } = useApp();
  
  // Workspace UI State
  const [activeTool, setActiveTool] = useState<ToolId | null>(() => {
    const saved = localStorage.getItem('teclingo_active_director_tool');
    if (saved) {
      localStorage.removeItem('teclingo_active_director_tool');
      return saved as ToolId;
    }
    return null;
  });
  const [activeCategory, setActiveCategory] = useState<'all' | 'global' | 'academic' | 'ops' | 'monitoring'>('all');

  // Settings view local states
  const [isSyncingCore, setIsSyncingCore] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);
  const [isEditingKey, setIsEditingKey] = useState(false);
  const [tempApiKey, setTempApiKey] = useState(geminiApiKey);
  const [showKey, setShowKey] = useState(false);

  // MCER Matrix local states
  const [tempMcer, setTempMcer] = useState(() => mcerMatrix);
  const [isSyncingMcer, setIsSyncingMcer] = useState(false);
  const [syncMcerSuccess, setSyncMcerSuccess] = useState(false);

  // Interactive 3D Tutor Playground States
  const [aiPromptText, setAiPromptText] = useState<string>('¿Cómo estructuro un saludo formal en inglés técnico para un reclutador?');
  const [aiResponseText, setAiResponseText] = useState<string>(
    'Para redactar un saludo formal en inglés de tecnología, utiliza la estructura: "Good morning [Name]" o "Dear Hiring Team," seguido de una declaración de presencia clara utilizando el sujeto obligatorio: "It is a pleasure to connect with you." Evita omisiones comunes en la evaluación TOEFL.'
  );
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [tutorSafety, setTutorSafety] = useState<'Strict' | 'Standard' | 'Permissive'>('Strict');
  const [tutorTemp, setTutorTemp] = useState<number>(0.3);

  // Institution KPIs (for Real-Time Academic BI)
  const [selectedCampus, setSelectedCampus] = useState<string>('all');
  const [biDiagnosticsOutput, setBiDiagnosticsOutput] = useState<string[]>([]);
  const [runningBiDiagnostics, setRunningBiDiagnostics] = useState<boolean>(false);

  // Audit Checklist (Academic Audit)
  const [auditSigns, setAuditSigns] = useState<Record<string, boolean>>({
    syllabus: true,
    teachers: true,
    weeklyMaterials: false,
    toeflPrep: true,
    audioSubmissions: false,
    folioLogs: true
  });
  const [complianceCertified, setComplianceCertified] = useState<boolean>(false);
  const [complianceToken, setComplianceToken] = useState<string>("");

  // Cost calculator states (Convenios)
  const [studentCount, setStudentCount] = useState<number>(350);
  const [workbookType, setWorkbookType] = useState<'digital' | 'hybrid'>('digital');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  // License keys database
  const [licenses, setLicenses] = useState([
    { campus: 'Pánuco (Matutino)', quota: 250, key: 'KEY-PAN-921A-B1', status: 'Activa' },
    { campus: 'Pánuco (Vespertino)', quota: 150, key: 'KEY-PAN-441F-A2', status: 'Activa' },
    { campus: 'Tampico Norte', quota: 500, key: 'KEY-TAM-802X-B2', status: 'Generada' }
  ]);
  const [newCampus, setNewCampus] = useState("");
  const [newQuota, setNewQuota] = useState(100);

  // User Master state
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState<'all' | 'director' | 'teacher' | 'student'>('all');

  // Folios / Invoice states
  const [foliosList, setFoliosList] = useState([
    { id: 'FOL-2026-X83A', date: '01/06/2026', campus: 'Campus Pánuco', amount: 3500, status: 'Pagado' },
    { id: 'FOL-2026-X84B', date: '15/06/2026', campus: 'Tampico Norte', amount: 5500, status: 'Pendiente' },
    { id: 'FOL-2026-Y12C', date: '28/06/2026', campus: 'Campus Altamira', amount: 1800, status: 'Pagado' }
  ]);
  const [newFolioCampus, setNewFolioCampus] = useState("Campus Pánuco");
  const [newFolioAmount, setNewFolioAmount] = useState(2500);

  // Communication draft states
  const [commTitle, setCommTitle] = useState("");
  const [commBody, setCommBody] = useState("");
  const [commTarget, setCommTarget] = useState("all_teachers");
  const [commSentToast, setCommSentToast] = useState(false);

  // Red de Apoyo messaging states
  const [redApoyoActiveChat, setRedApoyoActiveChat] = useState<'difusion' | 'docente_elite' | 'pioneers'>('difusion');
  const [redApoyoSearchQuery, setRedApoyoSearchQuery] = useState('');
  const [redApoyoInputMessage, setRedApoyoInputMessage] = useState('');
  const [redApoyoMessages, setRedApoyoMessages] = useState<Record<string, Array<{ id: string; sender: string; role: string; time: string; text: string; isInstitutional?: boolean }>>>({
    difusion: [
      { id: '1', sender: 'DIRECCIÓN (DIRECTOR)', role: 'DIRECTOR', time: '10:00 AM', text: 'Bienvenidos al ciclo 2026-A.', isInstitutional: true }
    ],
    docente_elite: [
      { id: '1', sender: 'MTRA. ANA LÓPEZ', role: 'DOCENTE', time: '06:12 AM', text: 'Hello Student! I am your assigned Elite Coach for the TOEFL preparation course. Let me know if you have any questions.' }
    ],
    pioneers: [
      { id: '1', sender: 'SISTEMA', role: 'AUTORIZACIÓN', time: '08:00 AM', text: 'Inicia la conversación en el canal del grupo Pioneers A1 - Morning.' }
    ]
  });

  // Command center infrastructure toggles
  const [infraStatus, setInfraStatus] = useState({
    api_gateway: true,
    student_workspace: true,
    safezone_cluster: true,
    audio_evaluator: true
  });

  // Calculate pricing
  const calculations = useMemo(() => {
    const basePrice = workbookType === 'digital' ? 12 : 22;
    const discountFactor = studentCount > 500 ? 0.75 : studentCount > 250 ? 0.85 : studentCount > 100 ? 0.92 : 1.0;
    const monthlyRate = basePrice * studentCount * discountFactor;
    const finalMonthlyRate = billingCycle === 'annual' ? monthlyRate * 0.8 : monthlyRate;
    const annualTotal = finalMonthlyRate * 12;

    return {
      priceBeforeDiscount: basePrice,
      discountPct: Math.round((1 - discountFactor) * 100) + (billingCycle === 'annual' ? 20 : 0),
      monthlyCost: Math.round(finalMonthlyRate),
      annualCost: Math.round(annualTotal),
      unitCost: Number((finalMonthlyRate / studentCount).toFixed(2))
    };
  }, [studentCount, workbookType, billingCycle]);

  // Actions
  const handleGenerateKey = () => {
    if (!newCampus) return;
    const randHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const newKey = {
      campus: newCampus,
      quota: newQuota,
      key: `KEY-GEN-${randHex}-B2`,
      status: 'Generada'
    };
    setLicenses([...licenses, newKey]);
    setNewCampus("");
  };

  const handleTestTutorPrompt = () => {
    if (!aiPromptText) return;
    setAiLoading(true);
    setTimeout(() => {
      setAiLoading(false);
      let response = "";
      if (aiPromptText.toLowerCase().includes('subject') || aiPromptText.toLowerCase().includes('sujeto')) {
        response = "Correcto. En inglés técnico, omitir el sujeto 'It' antes de un verbo es causa de penalización severa en el TOEFL. Ejemplo: 'It is expected that systems build' en lugar de 'Is expected that systems build'.";
      } else {
        response = `[Tutor 3D - Nivel de Seguridad: ${tutorSafety}] Procesamiento completado de la consulta académica. Su consulta sobre "${aiPromptText}" ha sido analizada estructuralmente contra la rúbrica oficial.`;
      }
      setAiResponseText(response);
    }, 1200);
  };

  const runBiDiagnostics = () => {
    setRunningBiDiagnostics(true);
    setBiDiagnosticsOutput([]);
    const diagnostics = [
      "Iniciando auditoría profunda de metadatos académicos...",
      "Sincronizando registros del Libro Virtual con base de datos central...",
      "Validando consistencia de mallas curriculares de niveles A1, A2 y B1...",
      "Verificando respuesta de grabaciones de voz contra motor de evaluación...",
      "Campus Tampico Norte: Promedio grupal verificado en 92.1% de avance.",
      "Campus Pánuco: Alertas de rezago académico resueltas (0 casos pendientes).",
      "BI Sincronizado. Datos listos para la toma de decisiones directivas."
    ];
    
    let index = 0;
    const interval = setInterval(() => {
      if (index < diagnostics.length) {
        setBiDiagnosticsOutput(prev => [...prev, diagnostics[index]]);
        index++;
      } else {
        clearInterval(interval);
        setRunningBiDiagnostics(false);
      }
    }, 400);
  };

  const handleGenerateAuditToken = () => {
    const token = "AUDIT-" + Math.random().toString(36).substring(2, 8).toUpperCase() + "-2026";
    setComplianceToken(token);
    setComplianceCertified(true);
  };

  const handleCreateFolio = () => {
    const randId = "FOL-2026-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    const newFolio = {
      id: randId,
      date: new Date().toLocaleDateString(),
      campus: newFolioCampus,
      amount: newFolioAmount,
      status: 'Pendiente'
    };
    setFoliosList([newFolio, ...foliosList]);
  };

  const handleSendCommunication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commTitle || !commBody) return;
    setCommSentToast(true);
    setTimeout(() => {
      setCommSentToast(false);
      setCommTitle("");
      setCommBody("");
    }, 3000);
  };

  const handleSendRedApoyoMessage = () => {
    if (!redApoyoInputMessage.trim()) return;

    const timeString = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const newMessage = {
      id: Date.now().toString(),
      sender: 'DIRECCIÓN (DIRECTOR)',
      role: 'DIRECTOR',
      time: timeString,
      text: redApoyoInputMessage,
      isInstitutional: redApoyoActiveChat === 'difusion'
    };

    setRedApoyoMessages(prev => ({
      ...prev,
      [redApoyoActiveChat]: [...(prev[redApoyoActiveChat] || []), newMessage]
    }));

    setRedApoyoInputMessage('');

    // Trigger auto-response for elite coach or pioneers group
    if (redApoyoActiveChat === 'docente_elite') {
      setTimeout(() => {
        const reply = {
          id: (Date.now() + 1).toString(),
          sender: 'MTRA. ANA LÓPEZ',
          role: 'DOCENTE',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          text: 'Perfecto, Director. He recibido las directrices del MCER para el grupo A1-102. Sincronización completa.'
        };
        setRedApoyoMessages(p => ({
          ...p,
          docente_elite: [...p.docente_elite, reply]
        }));
      }, 1500);
    } else if (redApoyoActiveChat === 'pioneers') {
      setTimeout(() => {
        const reply = {
          id: (Date.now() + 1).toString(),
          sender: 'COORD. CAMPUS PÁNUCO',
          role: 'COORDINADOR',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          text: 'Entendido. Activando el juego de rol en Pioneers A1. Los maestros están listos.'
        };
        setRedApoyoMessages(p => ({
          ...p,
          pioneers: [...p.pioneers, reply]
        }));
      }, 1500);
    }
  };

  // Switch to central curriculum Biblioteca Directiva
  const handleLaunchBibliotecaDirectiva = () => {
    setCatalogRole('director');
    setCurrentView('catalog');
  };

  // List of all complementary tools for rendering and lists
  const toolsList = [
    { 
      id: 'command_center' as ToolId, 
      name: 'Command Center GLOBAL >', 
      category: 'global', 
      desc: 'Control de microservicios, uptime y estado de red del ecosistema bilingüe.',
      icon: Terminal, 
      color: 'text-sky-400', 
      bg: 'bg-sky-400/10 border-sky-400/20' 
    },
    { 
      id: 'communication' as ToolId, 
      name: 'Red de Apoyo', 
      category: 'global', 
      desc: 'Difusión de circulares oficiales a coordinadores, docentes y estudiantes.',
      icon: Bell, 
      color: 'text-amber-400', 
      bg: 'bg-amber-400/10 border-amber-400/20' 
    },
    { 
      id: 'settings' as ToolId, 
      name: 'Settings', 
      category: 'global', 
      desc: 'Parámetros globales, umbrales TOEFL y configuraciones avanzadas.',
      icon: Settings, 
      color: 'text-zinc-400', 
      bg: 'bg-zinc-400/10 border-zinc-400/20' 
    },
    { 
      id: 'grados_grupos' as ToolId, 
      name: 'Grados y Grupos', 
      category: 'academic', 
      desc: 'Asignación de alumnos, niveles y distribución de carga académica.',
      icon: Layers, 
      color: 'text-emerald-400', 
      bg: 'bg-emerald-400/10 border-emerald-400/20' 
    },
    { 
      id: 'plantilla_docente' as ToolId, 
      name: 'Plantilla Docente', 
      category: 'academic', 
      desc: 'Control de instructores, certificaciones de inglés y horas impartidas.',
      icon: UserCheck, 
      color: 'text-indigo-400', 
      bg: 'bg-indigo-400/10 border-indigo-400/20' 
    },
    { 
      id: 'toefl_pro' as ToolId, 
      name: 'PRO Certified TOEFL', 
      category: 'academic', 
      desc: 'Estadísticas de certificaciones oficiales y simulación de exámenes.',
      icon: Award, 
      color: 'text-yellow-400', 
      bg: 'bg-yellow-400/10 border-yellow-400/20' 
    },
    { 
      id: 'operations_control' as ToolId, 
      name: 'Operations Control', 
      category: 'ops', 
      desc: 'Inventario de workbooks híbridos, envíos y logística de materiales.',
      icon: Landmark, 
      color: 'text-purple-400', 
      bg: 'bg-purple-400/10 border-purple-400/20' 
    },
    { 
      id: 'user_master' as ToolId, 
      name: 'User Master Registry', 
      category: 'ops', 
      desc: 'Búsqueda y gestión de roles para directores, docentes y alumnos.',
      icon: Users, 
      color: 'text-teal-400', 
      bg: 'bg-teal-400/10 border-teal-400/20' 
    },
    { 
      id: 'gestion_folios' as ToolId, 
      name: 'Gestión de Folios', 
      category: 'ops', 
      desc: 'Generación de fichas de convenio institucional y control de facturas.',
      icon: FileText, 
      color: 'text-pink-400', 
      bg: 'bg-pink-400/10 border-pink-400/20' 
    },
    { 
      id: 'control_accesos' as ToolId, 
      name: 'Control de Accesos', 
      category: 'ops', 
      desc: 'Logs de seguridad, asignación de llaves y auditoría criptográfica.',
      icon: Lock, 
      color: 'text-red-400', 
      bg: 'bg-red-400/10 border-red-400/20' 
    },
    { 
      id: 'real_time' as ToolId, 
      name: 'Real-Time Engagement', 
      category: 'monitoring', 
      desc: 'Monitoreo de clicks y entrega de portafolios en tiempo real por campus.',
      icon: Activity, 
      color: 'text-brand-lime', 
      bg: 'bg-brand-lime/10 border-brand-lime/20' 
    },
    { 
      id: 'innovation_logs' as ToolId, 
      name: 'Innovation AI Logs', 
      category: 'monitoring', 
      desc: 'Análisis de consumo de tokens Gemini y retroalimentación IA generativa.',
      icon: Cpu, 
      color: 'text-fuchsia-400', 
      bg: 'bg-fuchsia-400/10 border-fuchsia-400/20' 
    },
    { 
      id: 'control_escolar' as ToolId, 
      name: 'Control Escolar Directo', 
      category: 'monitoring', 
      desc: 'Emisión de boletas académicas oficiales, historiales y actas de examen.',
      icon: ClipboardCheck, 
      color: 'text-cyan-400', 
      bg: 'bg-cyan-400/10 border-cyan-400/20' 
    }
  ];

  const filteredTools = useMemo(() => {
    if (activeCategory === 'all') return toolsList;
    return toolsList.filter(t => t.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 select-none">
      
      {/* ----------------- ELITE HEADER (FIXED NAVIGATION) ----------------- */}
      {activeTool === 'settings' ? (
        <div className="bg-zinc-950/80 border border-zinc-900 rounded-3xl p-6 mb-8 backdrop-blur-md sticky top-4 z-40 shadow-xl flex flex-col items-center justify-center text-center relative">
          <button
            onClick={() => setActiveTool(null)}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-2.5 bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-850 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group shrink-0"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-mono uppercase font-black ml-1.5 tracking-wider">Regresar</span>
          </button>
          
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-lime to-brand-green p-[1px] shadow-[0_0_12px_rgba(168,211,1,0.2)] mb-2">
              <div className="w-full h-full bg-zinc-950 rounded-2xl flex items-center justify-center text-brand-lime">
                <Cpu className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            <h1 className="text-xl font-black text-white tracking-tight uppercase">CONFIGURACIÓN DEL NÚCLEO ESTRATÉGICO</h1>
            <p className="text-zinc-500 text-[9px] font-mono uppercase tracking-widest mt-1">
              PROMPT SYSTEM • REGLAS MCER • INTELIGENCIA DEL SISTEMA
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-zinc-950/80 border border-zinc-900 rounded-3xl p-5 mb-8 backdrop-blur-md sticky top-4 z-40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-lime to-brand-green p-[1px] shadow-[0_0_15px_rgba(168,211,1,0.2)]">
              <div className="w-full h-full bg-zinc-950 rounded-2xl flex items-center justify-center text-brand-lime">
                <Building2 className="w-6 h-6 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-white tracking-tight uppercase">DIRECTOR GENERAL</h1>
                <span className="text-[9px] font-mono bg-brand-lime/10 text-brand-lime border border-brand-lime/35 px-2 py-0.5 rounded-full uppercase font-bold">HQ Suite</span>
              </div>
              <p className="text-zinc-500 text-[10px] font-mono mt-0.5 uppercase tracking-wider">Unificación de Datos, Control Académico y Auditoría Legal</p>
            </div>
          </div>

          {/* 3 Elite Action Buttons */}
          <div className="flex flex-wrap justify-center items-center gap-2.5">
            <button
              onClick={() => setActiveTool(activeTool === 'academic_bi' ? null : 'academic_bi')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeTool === 'academic_bi'
                  ? 'bg-gradient-to-r from-brand-lime to-brand-green text-black shadow-[0_0_15px_rgba(168,211,1,0.35)]'
                  : 'bg-zinc-900/40 text-brand-lime border border-brand-lime/30 hover:bg-brand-lime hover:text-black'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0" />
              <span>Academic BI (Real-time)</span>
            </button>

            <button
              onClick={() => setActiveTool(activeTool === 'academic_audit' ? null : 'academic_audit')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeTool === 'academic_audit'
                  ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-zinc-900/40 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-400 hover:text-black'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Academic Audit</span>
            </button>

            <button
              onClick={handleLaunchBibliotecaDirectiva}
              className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 bg-gradient-to-r from-brand-lime to-emerald-500 text-black shadow-[0_0_15px_rgba(168,211,1,0.25)] hover:brightness-110"
            >
              <BookOpen className="w-3.5 h-3.5 text-zinc-950 shrink-0" />
              <span>Biblioteca Directiva ★</span>
            </button>
          </div>
        </div>
      )}

      {/* ----------------- WORKSPACE BODY ----------------- */}
      <AnimatePresence mode="wait">
        {activeTool === null ? (
          /* ========================================================================= */
          /* 1. STATE INITIAL: EXECUTIVE SUMMARY (BENTO GRID & TUTOR 3D & COMPLEMENTARY) */
          /* ========================================================================= */
          <motion.div
            key="executive_summary"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Top Stat Ribbon & Active Campus Widgets */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
                <Building2 className="w-5 h-5 text-brand-lime" />
                <div>
                  <span className="text-[9px] font-mono uppercase text-zinc-500 block">Campuses Operativos</span>
                  <span className="text-sm font-black text-white">4 Planteles Activos</span>
                </div>
              </div>
              <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
                <Users className="w-5 h-5 text-teal-400" />
                <div>
                  <span className="text-[9px] font-mono uppercase text-zinc-500 block">Alumnos Registrados</span>
                  <span className="text-sm font-black text-white">1,240 Alumnos</span>
                </div>
              </div>
              <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
                <div>
                  <span className="text-[9px] font-mono uppercase text-zinc-500 block">Docentes Certificados</span>
                  <span className="text-sm font-black text-white">42 Instructores TOEFL</span>
                </div>
              </div>
              <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
                <Percent className="w-5 h-5 text-purple-400" />
                <div>
                  <span className="text-[9px] font-mono uppercase text-zinc-500 block">Licencias Habilitadas</span>
                  <span className="text-sm font-black text-white">82.5% de Eficiencia</span>
                </div>
              </div>
            </div>

            {/* Central Bento Grid: Calculator, SafeZone AI 3D Console, Licenses */}
            <div className="grid lg:grid-cols-12 gap-6">
              
              {/* Box 1: Institutional Contract Calculator (Cotizador) */}
              <div className="lg:col-span-4 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 pb-3 border-b border-zinc-900 mb-4">
                    <Calculator className="w-4 h-4 text-brand-lime" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-white">Simulador de Convenios</h3>
                  </div>

                  <div className="space-y-4">
                    {/* Student count range */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-zinc-400 font-bold">Volumen de alumnos:</span>
                        <span className="text-brand-lime font-mono font-black">{studentCount} cuentas</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="1000"
                        step="25"
                        value={studentCount}
                        onChange={(e) => setStudentCount(Number(e.target.value))}
                        className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-brand-lime"
                      />
                    </div>

                    {/* Type selection */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-zinc-400 font-bold block uppercase tracking-wide">Modalidad del Pack</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setWorkbookType('digital')}
                          className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all text-center cursor-pointer ${
                            workbookType === 'digital'
                              ? 'bg-brand-lime/10 border-brand-lime text-white'
                              : 'bg-zinc-900 border-zinc-900 text-zinc-400'
                          }`}
                        >
                          Digital Premium
                        </button>
                        <button
                          onClick={() => setWorkbookType('hybrid')}
                          className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all text-center cursor-pointer ${
                            workbookType === 'hybrid'
                              ? 'bg-brand-lime/10 border-brand-lime text-white'
                              : 'bg-zinc-900 border-zinc-900 text-zinc-400'
                          }`}
                        >
                          Híbrido Físico
                        </button>
                      </div>
                    </div>

                    {/* Billing cycle */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-zinc-400 font-bold block uppercase tracking-wide">Frecuencia de cobro</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setBillingCycle('monthly')}
                          className={`py-1 rounded-lg border text-[10px] font-bold transition-all text-center cursor-pointer ${
                            billingCycle === 'monthly'
                              ? 'bg-brand-lime text-black border-transparent'
                              : 'bg-zinc-900 border-zinc-900 text-zinc-400'
                          }`}
                        >
                          Mensual
                        </button>
                        <button
                          onClick={() => setBillingCycle('annual')}
                          className={`py-1 rounded-lg border text-[10px] font-bold transition-all text-center cursor-pointer ${
                            billingCycle === 'annual'
                              ? 'bg-brand-lime text-black border-transparent'
                              : 'bg-zinc-900 border-zinc-900 text-zinc-400'
                          }`}
                        >
                          Anual (Ahorro 20%)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Computational results */}
                <div className="mt-5 bg-zinc-900/40 border border-zinc-900 p-3 rounded-2xl space-y-2.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-500 font-bold">COSTO ALUMNO:</span>
                    <span className="text-brand-lime font-mono font-bold">${calculations.unitCost} USD / mes</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] border-t border-zinc-900 pt-2">
                    <span className="text-zinc-500 font-bold">DESCUENTO TOTAL:</span>
                    <span className="text-emerald-500 font-bold">-{calculations.discountPct}%</span>
                  </div>
                  <div className="border-t border-zinc-900 pt-2 flex justify-between items-end">
                    <div>
                      <span className="text-[8px] text-zinc-500 font-bold uppercase block">Proyección del Convenio</span>
                      <span className="text-sm font-black text-white">${calculations.annualCost.toLocaleString()} USD / año</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] text-zinc-500 font-bold uppercase block">Mensualidad Neto</span>
                      <span className="text-[11px] font-mono font-black text-brand-lime">${calculations.monthlyCost.toLocaleString()} USD</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Box 2: Interactive Tutor 3D SafeZone AI Agent Settings */}
              <div className="lg:col-span-5 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-900 mb-4">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-brand-lime" />
                      <h3 className="text-xs font-black uppercase tracking-wider text-white">Consola Tutor 3D (SafeZone AI)</h3>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[8px] font-mono border border-brand-lime/25 text-brand-lime bg-brand-lime/5 animate-pulse">Online</span>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                    Configura los parámetros del tutor conversacional tridimensional que asiste a los estudiantes en sus dudas del Libro Virtual.
                  </p>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] text-zinc-500 font-bold uppercase">Nivel de Seguridad AI</label>
                        <select
                          value={tutorSafety}
                          onChange={(e) => setTutorSafety(e.target.value as any)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] px-2.5 py-1 text-white focus:outline-none focus:border-brand-lime cursor-pointer"
                        >
                          <option value="Strict">Estricto (Rúbrica TOEFL)</option>
                          <option value="Standard">Estándar (Conversación)</option>
                          <option value="Permissive">Laxo (Ayuda Abierta)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] text-zinc-500 font-bold uppercase">Temperatura del Modelo</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min="0.1"
                            max="0.8"
                            step="0.1"
                            value={tutorTemp}
                            onChange={(e) => setTutorTemp(Number(e.target.value))}
                            className="w-full h-1 bg-zinc-900 appearance-none cursor-pointer accent-brand-lime"
                          />
                          <span className="text-[10px] font-mono text-white w-6">{tutorTemp}</span>
                        </div>
                      </div>
                    </div>

                    {/* Direct quick prompt simulation sandbox */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] text-zinc-500 font-bold uppercase block">Prueba de respuesta académica:</label>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={aiPromptText}
                          onChange={(e) => setAiPromptText(e.target.value)}
                          className="flex-1 bg-zinc-900/60 border border-zinc-800 rounded-xl px-3 py-1.5 text-[10px] text-white focus:outline-none focus:border-brand-lime placeholder-zinc-600"
                        />
                        <button
                          onClick={handleTestTutorPrompt}
                          disabled={aiLoading}
                          className="bg-brand-lime hover:bg-brand-green text-zinc-950 font-black px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
                        >
                          {aiLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stream response block */}
                <div className="mt-4 bg-zinc-900/30 border border-zinc-900/60 p-3 rounded-2xl relative">
                  <span className="absolute top-2 right-2 text-[7px] font-mono text-zinc-600 uppercase">Salida de Pruebas</span>
                  <p className="text-[10px] font-mono text-zinc-300 leading-relaxed pr-8">
                    {aiLoading ? "Consultando clúster de SafeZone AI..." : aiResponseText}
                  </p>
                </div>
              </div>

              {/* Box 3: Cryptographic License Reallocations */}
              <div className="lg:col-span-3 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 pb-3 border-b border-zinc-900 mb-4">
                    <Key className="w-4 h-4 text-brand-lime" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-white">Llaves de Licencias</h3>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
                    Asignación directa de llaves criptográficas de licenciamiento autorizadas para apertura de accesos por plantel:
                  </p>

                  <div className="space-y-2 w-full max-h-[160px] overflow-y-auto pr-1">
                    {licenses.map((lic, idx) => (
                      <div key={idx} className="p-2.5 bg-zinc-900/30 border border-zinc-900 rounded-xl space-y-1">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-bold text-white truncate max-w-[120px]">{lic.campus}</span>
                          <span className="font-mono text-zinc-500 font-semibold">{lic.quota} cupos</span>
                        </div>
                        <div className="flex justify-between items-center gap-1">
                          <code className="text-[8px] text-brand-lime font-mono bg-[#167A00]/5 px-1.5 py-0.5 rounded border border-[#167A00]/15 truncate">{lic.key}</code>
                          <span className="text-[8px] bg-zinc-900 text-zinc-400 px-1.5 py-0.5 rounded-full border border-zinc-800 shrink-0">{lic.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Form layout */}
                <div className="pt-4 border-t border-zinc-900 mt-4 space-y-2">
                  <input
                    type="text"
                    placeholder="Nuevo Campus (ej. Campus Altamira)"
                    value={newCampus}
                    onChange={(e) => setNewCampus(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-[10px] text-white focus:outline-none focus:border-brand-lime"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Cupos"
                      value={newQuota}
                      onChange={(e) => setNewQuota(Number(e.target.value))}
                      className="w-16 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-[10px] text-white font-mono focus:outline-none focus:border-brand-lime"
                    />
                    <button
                      onClick={handleGenerateKey}
                      className="flex-1 bg-brand-lime hover:bg-brand-green text-black text-[10px] font-black uppercase py-1 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      <PlusCircle className="w-3 h-3" />
                      <span>Generar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-4" />
          </motion.div>
        ) : (
          /* ========================================================================= */
          /* 2. STATE INVOCATION: ACTIVE TOOL (FULL-SCREEN WORKSPACE WITH BACK BUTTON) */
          /* ========================================================================= */
          <motion.div
            key={`active_tool_${activeTool}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Header Back Banner */}
            {activeTool !== 'settings' && (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-5 mb-2">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setActiveTool(null)}
                    className="p-2.5 bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-850 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-[10px] font-mono uppercase font-black ml-1.5 tracking-wider">Regresar</span>
                  </button>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-black text-white uppercase tracking-wider">
                        {activeTool === 'academic_bi' && 'Academic BI (Real-Time Control Center)'}
                        {activeTool === 'academic_audit' && 'Academic Audit & Quality Control'}
                        {activeTool === 'command_center' && 'Cloud Infrastructure - Command Center'}
                        {activeTool === 'communication' && 'Circular Broadcast Coordinator'}
                        {activeTool === 'grados_grupos' && 'Classrooms, Grades & Groups Matrix'}
                        {activeTool === 'plantilla_docente' && 'Active Faculty Directory & Certifications'}
                        {activeTool === 'toefl_pro' && 'PRO TOEFL Certification Monitor'}
                        {activeTool === 'operations_control' && 'Operations, logistics & workbooks logs'}
                        {activeTool === 'user_master' && 'User Master Registry Database'}
                        {activeTool === 'gestion_folios' && 'Folio Generation & Contract Control'}
                        {activeTool === 'control_accesos' && 'Access Control, Token Auditing & Logs'}
                        {activeTool === 'real_time' && 'Learning Engagement Clickstream Analytics'}
                        {activeTool === 'innovation_logs' && 'AI System logs & model telemetry'}
                        {activeTool === 'control_escolar' && 'Direct School Control Ledger'}
                      </h2>
                      <span className="px-2 py-0.5 rounded-full text-[8px] font-mono border border-brand-lime/20 text-brand-lime bg-brand-lime/5">MÓDULO EJECUTIVO</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-0.5 uppercase tracking-wide">
                      {activeTool === 'academic_bi' && 'Monitoreo consolidado de desempeño estudiantil e interacción por planteles'}
                      {activeTool === 'academic_audit' && 'Auditoría formal de portafolios de evidencias de alumnos y docentes'}
                      {activeTool === 'command_center' && 'Terminal de control de contenedores Docker, proxies Nginx e integridad de red'}
                      {activeTool === 'communication' && 'Canal oficial de correspondencia de dirección general a grupos autorizados'}
                      {activeTool === 'grados_grupos' && 'Organigrama físico y virtual de divisiones estudiantiles en el ciclo corriente'}
                      {activeTool === 'plantilla_docente' && 'Lista nominal de instructores, promedios de aprobación y carga académica'}
                      {activeTool === 'toefl_pro' && 'Tasa de preparación, registros oficiales e historial de simuladores'}
                      {activeTool === 'operations_control' && 'Control de entrada y salida de libros físicos para el modelo de aula híbrido'}
                      {activeTool === 'user_master' && 'Filtro por roles, alta/baja de cuentas de alumnos, profesores y administradores'}
                      {activeTool === 'gestion_folios' && 'Creación de números de convenios, logs financieros y estatus de cobros'}
                      {activeTool === 'control_accesos' && 'Registro histórico de IP, sesiones remotas, y asignaciones criptográficas'}
                      {activeTool === 'real_time' && 'Visualización activa de clicks, envíos y velocidad de aprendizaje en tiempo real'}
                      {activeTool === 'innovation_logs' && 'Estadísticas de SafeZone AI, latencia conversacional de LLM, y total de prompts'}
                      {activeTool === 'control_escolar' && 'Gestor directo de historiales escolares, emisión de actas y constancias digitales'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ----------------- SUB-VIEW COMPONENT SELECTORS ----------------- */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 min-h-[420px] shadow-2xl">
              
              {/* --- 1. ACADEMIC BI --- */}
              {activeTool === 'academic_bi' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <BarChart2 className="w-5 h-5 text-brand-lime" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Tablero de Control Académico Institucional</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase font-mono">Filtrar Plantel:</span>
                      <select
                        value={selectedCampus}
                        onChange={(e) => setSelectedCampus(e.target.value)}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1 text-[10px] text-white focus:outline-none focus:border-brand-lime cursor-pointer"
                      >
                        <option value="all">Consolidado Global</option>
                        <option value="panuco_mat">Pánuco (Matutino)</option>
                        <option value="panuco_vesp">Pánuco (Vespertino)</option>
                        <option value="tampico">Tampico Norte</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl">
                      <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-wide">Promedio de Workbook</span>
                      <div className="flex items-end gap-2 mt-1">
                        <span className="text-2xl font-black text-white">91.4%</span>
                        <span className="text-xs text-brand-lime font-bold font-mono flex items-center gap-0.5 mb-1">
                          <TrendingUp className="w-3 h-3" /> +1.2%
                        </span>
                      </div>
                      <p className="text-[9px] text-zinc-500 mt-1 uppercase">Basado en 3,420 ejercicios entregados</p>
                    </div>

                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl">
                      <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-wide">Avance Curricular</span>
                      <div className="flex items-end gap-2 mt-1">
                        <span className="text-2xl font-black text-white">76.2%</span>
                        <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden mb-2.5 max-w-[100px]">
                          <div className="bg-brand-lime h-full rounded-full" style={{ width: '76.2%' }}></div>
                        </div>
                      </div>
                      <p className="text-[9px] text-zinc-500 mt-1 uppercase">Niveles A1 & A2 activos en sistema</p>
                    </div>

                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl">
                      <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-wide">Compromiso en Conversación</span>
                      <div className="flex items-end gap-2 mt-1">
                        <span className="text-2xl font-black text-white">88.5%</span>
                        <span className="text-[9px] bg-[#167A00]/10 text-brand-lime px-2 py-0.5 rounded-full font-mono border border-brand-lime/20 font-bold mb-1">OPTIMAL</span>
                      </div>
                      <p className="text-[9px] text-zinc-500 mt-1 uppercase">Evaluación oral fluida</p>
                    </div>
                  </div>

                  {/* Diagnostic Trigger Panel */}
                  <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-black text-white uppercase tracking-wide">Diagnóstico de Desempeño Escolar Remoto</h4>
                        <p className="text-[10px] text-zinc-500 uppercase font-mono mt-0.5">Dispare un barrido general de coherencia escolar y alertas de rezago</p>
                      </div>
                      <button
                        onClick={runBiDiagnostics}
                        disabled={runningBiDiagnostics}
                        className="bg-brand-lime hover:bg-brand-green text-black px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                      >
                        {runningBiDiagnostics ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                        <span>Ejecutar Diagnóstico</span>
                      </button>
                    </div>

                    {biDiagnosticsOutput.length > 0 && (
                      <div className="bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-900 font-mono text-[9px] space-y-1 text-zinc-400 max-h-[160px] overflow-y-auto">
                        {biDiagnosticsOutput.map((log, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="text-brand-lime">&gt;</span>
                            <span>{log}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* --- 2. ACADEMIC AUDIT --- */}
              {activeTool === 'academic_audit' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-cyan-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Control de Calidad Escolar y Cumplimiento Regulatorio</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[8px] font-mono border border-cyan-400/25 text-cyan-400 bg-cyan-400/5 uppercase font-bold">Standard 101-SEP</span>
                  </div>

                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Marque las casillas para firmar la validación y conformidad de los procesos de auditoría del ciclo. Genere el token de auditoría certificado una vez corroborado todo:
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl">
                        <div className="flex items-center gap-3">
                          <CheckCircle className={`w-4 h-4 ${auditSigns.syllabus ? 'text-brand-lime' : 'text-zinc-600'}`} />
                          <div>
                            <span className="text-xs font-bold text-white block uppercase tracking-wide">Planes y Mallas Curriculares</span>
                            <span className="text-[9px] text-zinc-500">Alineación TOEFL A1, A2, B1 cargados correctamente.</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={auditSigns.syllabus}
                          onChange={(e) => setAuditSigns({ ...auditSigns, syllabus: e.target.checked })}
                          className="w-4 h-4 accent-brand-lime cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl">
                        <div className="flex items-center gap-3">
                          <CheckCircle className={`w-4 h-4 ${auditSigns.teachers ? 'text-brand-lime' : 'text-zinc-600'}`} />
                          <div>
                            <span className="text-xs font-bold text-white block uppercase tracking-wide">Acreditación Docente</span>
                            <span className="text-[9px] text-zinc-500">Plantilla con certificación oficial vigente.</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={auditSigns.teachers}
                          onChange={(e) => setAuditSigns({ ...auditSigns, teachers: e.target.checked })}
                          className="w-4 h-4 accent-brand-lime cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl">
                        <div className="flex items-center gap-3">
                          <CheckCircle className={`w-4 h-4 ${auditSigns.weeklyMaterials ? 'text-brand-lime' : 'text-zinc-600'}`} />
                          <div>
                            <span className="text-xs font-bold text-white block uppercase tracking-wide">Material de Estudio Semanal</span>
                            <span className="text-[9px] text-zinc-500">PDFs de gramática de apoyo cargados.</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={auditSigns.weeklyMaterials}
                          onChange={(e) => setAuditSigns({ ...auditSigns, weeklyMaterials: e.target.checked })}
                          className="w-4 h-4 accent-brand-lime cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl">
                        <div className="flex items-center gap-3">
                          <CheckCircle className={`w-4 h-4 ${auditSigns.toeflPrep ? 'text-brand-lime' : 'text-zinc-600'}`} />
                          <div>
                            <span className="text-xs font-bold text-white block uppercase tracking-wide">Rendimiento TOEFL Mock</span>
                            <span className="text-[9px] text-zinc-500">Exámenes simuladores de alumnos registrados.</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={auditSigns.toeflPrep}
                          onChange={(e) => setAuditSigns({ ...auditSigns, toeflPrep: e.target.checked })}
                          className="w-4 h-4 accent-brand-lime cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl">
                        <div className="flex items-center gap-3">
                          <CheckCircle className={`w-4 h-4 ${auditSigns.audioSubmissions ? 'text-brand-lime' : 'text-zinc-600'}`} />
                          <div>
                            <span className="text-xs font-bold text-white block uppercase tracking-wide">Pruebas Orales (Audio Submissions)</span>
                            <span className="text-[9px] text-zinc-500">Validación de audios por motor SafeZone AI.</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={auditSigns.audioSubmissions}
                          onChange={(e) => setAuditSigns({ ...auditSigns, audioSubmissions: e.target.checked })}
                          className="w-4 h-4 accent-brand-lime cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl">
                        <div className="flex items-center gap-3">
                          <CheckCircle className={`w-4 h-4 ${auditSigns.folioLogs ? 'text-brand-lime' : 'text-zinc-600'}`} />
                          <div>
                            <span className="text-xs font-bold text-white block uppercase tracking-wide">Control de Folios y Cobros</span>
                            <span className="text-[9px] text-zinc-500">Finanzas institucionales y licencias conciliadas.</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={auditSigns.folioLogs}
                          onChange={(e) => setAuditSigns({ ...auditSigns, folioLogs: e.target.checked })}
                          className="w-4 h-4 accent-brand-lime cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Certification token panel */}
                  <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-900 text-center space-y-3 mt-6">
                    <span className="text-[10px] text-zinc-400 font-bold block uppercase tracking-wider">Autorizar Certificación de Conformidad Académica</span>
                    <button
                      onClick={handleGenerateAuditToken}
                      className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:brightness-110 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer mx-auto flex items-center justify-center gap-1.5"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Firmar y Sellar Auditoría</span>
                    </button>

                    {complianceCertified && (
                      <div className="pt-2">
                        <div className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 p-3 rounded-xl max-w-sm mx-auto font-mono text-[10px]">
                          <span className="font-bold block uppercase">✓ SELLO REGISTRADO CON ÉXITO</span>
                          <span className="text-[11px] font-black">{complianceToken}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* --- 3. COMMAND CENTER --- */}
              {activeTool === 'command_center' && (
                <div className="fixed inset-0 bg-[#060a08]/98 backdrop-blur-3xl z-50 overflow-y-auto p-4 md:p-10 text-white font-sans flex flex-col gap-8">
                  {/* Background Ambient Glows */}
                  <div className="absolute top-0 left-1/4 w-[500px] h-[350px] bg-[#A8D301]/5 rounded-full blur-[130px] pointer-events-none" />
                  <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

                  {/* 1. Header Section (Cabecera de Control) */}
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-b border-zinc-800/60 pb-6 relative z-10">
                    <div className="flex flex-col">
                      <span className="text-[#A8D301] text-[10px] font-mono tracking-widest font-extrabold uppercase">
                        TECNOLINGO AI COMMAND CENTER
                      </span>
                      <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase font-sans mt-1 italic">
                        ESTADO OPERATIVO
                      </h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* Próximo Evento */}
                      <div className="flex items-center gap-2 bg-[#0c100e]/80 border border-zinc-800/80 rounded-full px-4 py-2 text-[11px] text-zinc-300 font-mono font-bold">
                        <Calendar className="w-4 h-4 text-zinc-400" />
                        <span>PRÓXIMO EVENTO: EXAMEN GLOBAL A1</span>
                        <span className="bg-[#EAFE3F] text-black text-[9px] font-black px-2 py-0.5 rounded font-mono">
                          MAYO
                        </span>
                      </div>

                      {/* ⚡ Biblioteca */}
                      <button
                        onClick={handleLaunchBibliotecaDirectiva}
                        className="flex items-center gap-1.5 bg-[#0c100e]/80 hover:bg-zinc-800 border border-zinc-800/80 text-white text-[11px] font-black px-4 py-2.5 rounded-full cursor-pointer transition-all active:scale-95"
                      >
                        <Zap className="w-3.5 h-3.5 text-[#EAFE3F]" />
                        <span>BIBLIOTECA</span>
                      </button>

                      {/* Sistemas IA Online */}
                      <div className="flex items-center gap-2.5 bg-[#0c100e]/80 border border-zinc-800/80 rounded-full px-4 py-2 text-[11px] font-mono font-bold text-zinc-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#A8D301] animate-pulse" />
                        <span>SISTEMAS IA ONLINE</span>
                      </div>

                      {/* Exit/Close Button */}
                      <button
                        onClick={() => setActiveTool(null)}
                        className="p-2.5 bg-[#121815] hover:bg-zinc-800 border border-zinc-800 rounded-full text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0 ml-2"
                        title="Cerrar Panel"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* 2. KPI Cards (Fila Superior) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    
                    {/* Tarjeta 1 (Matrícula) */}
                    <div className="bg-[#0b0f0d]/85 border border-zinc-800/70 rounded-[1.85rem] p-6 flex flex-col justify-between h-40 shadow-[0_10px_35px_rgba(0,0,0,0.6)] group hover:border-zinc-700/80 transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                          <Users className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono font-black bg-sky-500/10 text-sky-400 px-2.5 py-1 rounded-full border border-sky-500/20">
                          +12%
                        </span>
                      </div>
                      <div>
                        <span className="text-[9.5px] text-zinc-500 font-extrabold tracking-widest uppercase font-mono">
                          MATRÍCULA TOTAL
                        </span>
                        <h3 className="text-3xl font-black text-white mt-1 font-mono tracking-tight">
                          1,284
                        </h3>
                      </div>
                    </div>

                    {/* Tarjeta 2 (Retención) */}
                    <div className="bg-[#0b0f0d]/85 border border-zinc-800/70 rounded-[1.85rem] p-6 flex flex-col justify-between h-40 shadow-[0_10px_35px_rgba(0,0,0,0.6)] group hover:border-zinc-700/80 transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-2xl bg-[#A8D301]/10 border border-[#A8D301]/20 flex items-center justify-center text-[#A8D301]">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono font-black bg-[#A8D301]/10 text-[#A8D301] px-2.5 py-1 rounded-full border border-[#A8D301]/20">
                          +3%
                        </span>
                      </div>
                      <div>
                        <span className="text-[9.5px] text-zinc-500 font-extrabold tracking-widest uppercase font-mono">
                          RETENCIÓN IA
                        </span>
                        <h3 className="text-3xl font-black text-white mt-1 font-mono tracking-tight">
                          94.2%
                        </h3>
                      </div>
                    </div>

                    {/* Tarjeta 3 (Eficiencia) */}
                    <div className="bg-[#0b0f0d]/85 border border-zinc-800/70 rounded-[1.85rem] p-6 flex flex-col justify-between h-40 shadow-[0_10px_35px_rgba(0,0,0,0.6)] group hover:border-zinc-700/80 transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                          <Zap className="w-5 h-5 text-amber-400" />
                        </div>
                        <span className="text-[10px] font-mono font-black bg-red-500/10 text-red-400 px-2.5 py-1 rounded-full border border-red-500/20">
                          -2%
                        </span>
                      </div>
                      <div>
                        <span className="text-[9.5px] text-zinc-500 font-extrabold tracking-widest uppercase font-mono">
                          EFICIENCIA DOCENTE
                        </span>
                        <h3 className="text-3xl font-black text-white mt-1 font-mono tracking-tight">
                          88%
                        </h3>
                      </div>
                    </div>

                  </div>

                  {/* 3. Bottom Panels Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
                    
                    {/* Panel Izquierdo: Monitoreo de Clases Activas */}
                    <div className="lg:col-span-8 bg-[#0b0f0d]/50 border border-zinc-800/50 rounded-[2.25rem] p-6 md:p-8 flex flex-col gap-5 shadow-[0_15px_45px_rgba(0,0,0,0.8)]">
                      <div className="flex items-center justify-between pb-2 border-b border-zinc-800/40">
                        <span className="text-[11px] text-zinc-400 font-extrabold tracking-widest uppercase font-mono">
                          MAY 13, 2026 • 10 ACTIVE CLASSES
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#A8D301] animate-pulse" />
                      </div>

                      {/* Grid of classes */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                        
                        {/* Clase 1 */}
                        <div className="bg-[#0f1412] border border-zinc-800/60 rounded-2xl p-4 flex flex-col justify-between min-h-[150px] relative shadow-md hover:border-[#A8D301]/40 transition-all duration-300 group">
                          <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                          <div>
                            <h4 className="text-sm font-black text-white tracking-wide font-sans">
                              GRUPO A1-102
                            </h4>
                            <span className="text-[9px] text-zinc-500 font-extrabold uppercase font-mono tracking-widest block mt-0.5">
                              PÁNUCO
                            </span>
                          </div>
                          <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-zinc-900">
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-zinc-800 text-[8px] font-black text-zinc-400 flex items-center justify-center">
                                AL
                              </div>
                              <span className="text-[10px] font-bold text-zinc-300">
                                Mtro. Ana López
                              </span>
                            </div>
                            <span className="text-[9px] text-zinc-500 font-mono font-semibold">
                              08:00 - 10:00
                            </span>
                          </div>
                        </div>

                        {/* Clase 2 */}
                        <div className="bg-[#0f1412] border border-zinc-800/60 rounded-2xl p-4 flex flex-col justify-between min-h-[150px] relative shadow-md hover:border-[#A8D301]/40 transition-all duration-300 group">
                          <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <div>
                            <h4 className="text-sm font-black text-white tracking-wide font-sans">
                              GRUPO B2-201
                            </h4>
                            <span className="text-[9px] text-zinc-500 font-extrabold uppercase font-mono tracking-widest block mt-0.5">
                              VIRTUAL
                            </span>
                          </div>
                          <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-zinc-900">
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-zinc-800 text-[8px] font-black text-zinc-400 flex items-center justify-center">
                                LG
                              </div>
                              <span className="text-[10px] font-bold text-zinc-300">
                                Mtro. Luis García
                              </span>
                            </div>
                            <span className="text-[9px] text-zinc-500 font-mono font-semibold">
                              10:30 - 12:30
                            </span>
                          </div>
                        </div>

                        {/* Clase 3 */}
                        <div className="bg-[#0f1412] border border-zinc-800/60 rounded-2xl p-4 flex flex-col justify-between min-h-[150px] relative shadow-md hover:border-[#A8D301]/40 transition-all duration-300 group">
                          <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <div>
                            <h4 className="text-sm font-black text-white tracking-wide font-sans">
                              GRUPO C1-304
                            </h4>
                            <span className="text-[9px] text-zinc-500 font-extrabold uppercase font-mono tracking-widest block mt-0.5">
                              PÁNUCO
                            </span>
                          </div>
                          <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-zinc-900">
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-zinc-800 text-[8px] font-black text-zinc-400 flex items-center justify-center">
                                AL
                              </div>
                              <span className="text-[10px] font-bold text-zinc-300">
                                Mtro. Ana López
                              </span>
                            </div>
                            <span className="text-[9px] text-zinc-500 font-mono font-semibold">
                              13:00 - 15:00
                            </span>
                          </div>
                        </div>

                        {/* Clase 4 */}
                        <div className="bg-[#0f1412] border border-zinc-800/60 rounded-2xl p-4 flex flex-col justify-between min-h-[150px] relative shadow-md hover:border-[#A8D301]/40 transition-all duration-300 group overflow-hidden">
                          <div>
                            <h4 className="text-sm font-black text-white tracking-wide font-sans">
                              GRUPO A2-105
                            </h4>
                            <span className="text-[9px] text-zinc-500 font-extrabold uppercase font-mono tracking-widest block mt-0.5">
                              PÁNUCO
                            </span>
                          </div>
                          
                          <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-zinc-900">
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-zinc-800 text-[8px] font-black text-zinc-400 flex items-center justify-center">
                                PS
                              </div>
                              <span className="text-[10px] font-bold text-zinc-300">
                                Mtro. Pedro...
                              </span>
                            </div>
                            <span className="text-[9px] text-zinc-500 font-mono font-semibold">
                              15:30 - 17:30
                            </span>

                            {/* Info badge */}
                            <div className="bg-[#EAFE3F]/5 border border-[#EAFE3F]/20 text-[#EAFE3F] text-[7.5px] font-black font-mono tracking-widest py-1 px-2 rounded-full flex items-center gap-1 mt-1 shrink-0">
                              <Info className="w-2.5 h-2.5 shrink-0" />
                              <span>TEACHER AVAILABILITY</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Panel Derecho: Conectividad y Alertas de Riesgo */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                      
                      {/* Sub-módulo THE BRIDGE */}
                      <div className="bg-[#0b0f0d]/50 border border-zinc-800/50 rounded-[2rem] p-5 md:p-6 flex flex-col gap-4 shadow-lg">
                        <div className="flex items-center gap-2 border-b border-zinc-800/30 pb-2">
                          <MessageSquare className="w-4 h-4 text-[#A8D301]" />
                          <span className="text-[10.5px] text-white font-extrabold tracking-wider uppercase font-sans">
                            THE BRIDGE
                          </span>
                        </div>

                        {/* Integration message box */}
                        <div className="bg-[#121715] border border-zinc-800 rounded-xl p-3 flex items-start gap-3">
                          <div className="w-5.5 h-5.5 rounded-full bg-[#A8D301]/10 border border-[#A8D301]/30 text-[#A8D301] text-[8.5px] font-mono font-black flex items-center justify-center shrink-0 mt-0.5">
                            AI
                          </div>
                          <p className="text-[9.5px] text-zinc-300 font-mono font-bold uppercase tracking-wide leading-relaxed">
                            System integration complete. Pánuco Link established.
                          </p>
                        </div>

                        {/* Tactical instructions box */}
                        <div className="bg-[#1C2814]/40 border border-[#445b2c]/40 rounded-xl p-3 flex items-center justify-between gap-3">
                          <span className="text-[10px] text-[#A8D301] font-sans font-bold uppercase tracking-wide leading-tight">
                            Proceed with Group A1-104 roleplay activation.
                          </span>
                          <div className="w-5.5 h-5.5 rounded-full bg-[#A8D301] text-black text-[8.5px] font-black flex items-center justify-center shrink-0">
                            DR
                          </div>
                        </div>
                      </div>

                      {/* Sub-módulo ALERTAS TEMPRANAS */}
                      <div className="bg-[#0b0f0d]/50 border border-zinc-800/50 rounded-[2rem] p-5 md:p-6 flex flex-col gap-4 shadow-lg">
                        <div className="flex items-center gap-2 border-b border-zinc-800/30 pb-2">
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                          <span className="text-[10.5px] text-white font-extrabold tracking-wider uppercase font-sans">
                            ALERTAS TEMPRANAS
                          </span>
                        </div>

                        {/* Alert list */}
                        <div className="flex flex-col gap-2.5">
                          {/* Alert 1 */}
                          <div className="bg-[#121715] border-l-2 border-red-500 rounded-xl p-3 flex items-center justify-between gap-2">
                            <div className="flex flex-col">
                              <span className="text-xs font-black text-white uppercase tracking-wide">
                                Ana Maria
                              </span>
                              <span className="text-[9px] text-zinc-500 font-bold uppercase font-mono tracking-wider mt-0.5">
                                Attendance &lt; 70%
                              </span>
                            </div>
                            <span className="text-[8px] font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded font-black tracking-widest shrink-0">
                              HIGH RISK
                            </span>
                          </div>

                          {/* Alert 2 */}
                          <div className="bg-[#121715] border-l-2 border-amber-500 rounded-xl p-3 flex items-center justify-between gap-2">
                            <div className="flex flex-col">
                              <span className="text-xs font-black text-white uppercase tracking-wide">
                                Juan Pérez
                              </span>
                              <span className="text-[9px] text-zinc-500 font-bold uppercase font-mono tracking-wider mt-0.5">
                                Grammar scores dropping
                              </span>
                            </div>
                            <span className="text-[8px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-black tracking-widest shrink-0">
                              MEDIUM RISK
                            </span>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Footer registry bar */}
                  <div className="flex items-center justify-between text-[9px] text-zinc-600 font-mono font-bold tracking-widest mt-auto pt-6 border-t border-zinc-900/60 relative z-10">
                    <span>TECNOLINGO SECURE COMMAND CENTER v4.1</span>
                    <span>AI MONITORS ACTIVE & REGULATED BY MCER</span>
                  </div>

                </div>
              )}

              {/* --- 4. RED DE APOYO (COMMUNICATION) --- */}
              {activeTool === 'communication' && (
                <div className="fixed inset-0 bg-[#060a08]/98 backdrop-blur-3xl z-50 overflow-y-auto p-4 md:p-10 text-white font-sans flex flex-col gap-6 select-none">
                  {/* Background Ambient Glows */}
                  <div className="absolute top-0 left-1/4 w-[500px] h-[350px] bg-[#A8D301]/5 rounded-full blur-[130px] pointer-events-none" />
                  <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

                  {/* 1. Header Section */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800/60 pb-6 relative z-10">
                    <div className="flex flex-col">
                      <span className="text-[#A8D301] text-[10px] font-mono tracking-widest font-extrabold uppercase">
                        🟢 SINCRONIZACIÓN REAL-TIME
                      </span>
                      <h1 className="text-3xl font-black tracking-tight text-white uppercase font-sans mt-1">
                        RED DE APOYO
                      </h1>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Systems status or extra actions */}
                      <div className="flex items-center gap-2 bg-[#0c100e]/80 border border-zinc-800/80 rounded-full px-4 py-2 text-[11px] font-mono font-bold text-zinc-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#A8D301] animate-pulse" />
                        <span>SISTEMAS ONLINE</span>
                      </div>

                      {/* Exit Button */}
                      <button
                        onClick={() => setActiveTool(null)}
                        className="p-2.5 bg-[#121815] hover:bg-zinc-800 border border-zinc-800 rounded-full text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0"
                        title="Cerrar Red de Apoyo"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* 2. Main Content Layout (Left Sidebar + Chat Window) */}
                  <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 h-[calc(100vh-220px)] min-h-[550px] relative z-10">
                    
                    {/* COLUMNA IZQUIERDA - BARRA DE CHATS (30% de Ancho) */}
                    <div className="lg:col-span-3 bg-[#0b0f0d]/70 border border-zinc-800/70 rounded-[2rem] p-5 flex flex-col gap-4 shadow-2xl h-full overflow-hidden">
                      {/* Cabecera Interna de Columna */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-[#A8D301] text-[9px] font-mono tracking-widest font-bold uppercase">
                            CANALES E INTERACCIONES
                          </span>
                          <span className="text-base font-black text-white uppercase tracking-wide">
                            Chats Activos
                          </span>
                        </div>
                        {/* Botón circular verde neón con bocina */}
                        <button
                          onClick={() => alert('Difusión de voz iniciada en los canales de dirección.')}
                          className="w-9 h-9 rounded-full bg-[#A8D301] hover:bg-[#bceb03] text-black flex items-center justify-center transition-all duration-300 transform active:scale-95 cursor-pointer shadow-[0_0_15px_rgba(168,211,1,0.3)]"
                          title="Iniciar Canal de Voz Directivo"
                        >
                          <Megaphone className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Buscador */}
                      <div className="relative">
                        <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Buscar chats o grupos..."
                          value={redApoyoSearchQuery}
                          onChange={(e) => setRedApoyoSearchQuery(e.target.value)}
                          className="w-full bg-[#050807] border border-zinc-800/80 focus:border-[#A8D301]/50 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none transition-all"
                        />
                      </div>

                      {/* Lista de Canales */}
                      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                        {[
                          {
                            id: 'difusion',
                            name: 'DIFUSIÓN INSTITUCIONAL',
                            badge: 'GLOBAL CHANNEL',
                            badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/15',
                            time: '10:00 AM',
                            icon: Crown,
                            subtext: redApoyoMessages.difusion[redApoyoMessages.difusion.length - 1]?.text || 'Inicia la conversación...',
                            online: true
                          },
                          {
                            id: 'docente_elite',
                            name: 'MTRA. ANA LÓPEZ (DOCENTE ELITE)',
                            badge: 'DIRECT CHANNEL',
                            badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/15',
                            time: '06:12 AM',
                            icon: UserCheck,
                            subtext: redApoyoMessages.docente_elite[redApoyoMessages.docente_elite.length - 1]?.text || 'Inicia la conversación...',
                            online: true
                          },
                          {
                            id: 'pioneers',
                            name: 'PIONEERS A1 - MORNING (GRUPO)',
                            badge: 'GROUP CHANNEL',
                            badgeColor: 'text-emerald-400 bg-[#A8D301]/10 border-[#A8D301]/15',
                            time: '--',
                            icon: Users,
                            subtext: redApoyoMessages.pioneers[redApoyoMessages.pioneers.length - 1]?.text || 'Inicia la conversación...',
                            online: true
                          }
                        ]
                          .filter(c => c.name.toLowerCase().includes(redApoyoSearchQuery.toLowerCase()))
                          .map((channel) => {
                            const IconComp = channel.icon;
                            const isSelected = redApoyoActiveChat === channel.id;
                            return (
                              <button
                                key={channel.id}
                                onClick={() => setRedApoyoActiveChat(channel.id as any)}
                                className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3 cursor-pointer relative overflow-hidden group ${
                                  isSelected
                                    ? 'border-[#A8D301]/50 bg-[#0c110e]/60 shadow-[0_0_15px_rgba(168,211,1,0.08)]'
                                    : 'border-zinc-800/60 bg-zinc-950/40 hover:bg-[#0c110e]/20 hover:border-zinc-800'
                                }`}
                              >
                                {/* Active background effect */}
                                {isSelected && (
                                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#A8D301]" />
                                )}

                                {/* Icon wrapper with green dot */}
                                <div className="relative shrink-0">
                                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                    isSelected ? 'bg-[#A8D301]/10 text-[#A8D301]' : 'bg-zinc-900 text-zinc-400 group-hover:text-white'
                                  } border border-zinc-800 transition-colors`}>
                                    <IconComp className="w-4 h-4" />
                                  </div>
                                  {channel.online && (
                                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#A8D301] border-2 border-[#0b0f0d] animate-pulse" />
                                  )}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-1.5">
                                    <span className="text-[11px] font-black text-white truncate uppercase tracking-wide block">
                                      {channel.name}
                                    </span>
                                    <span className="text-[8px] font-mono text-zinc-500 font-bold shrink-0">
                                      {channel.time}
                                    </span>
                                  </div>

                                  <div className="flex items-center justify-between gap-1.5 mt-1.5">
                                    <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase border font-mono tracking-wider ${channel.badgeColor}`}>
                                      {channel.badge}
                                    </span>
                                  </div>

                                  <p className="text-[10px] text-zinc-400 block truncate mt-1.5 font-sans font-medium">
                                    {channel.subtext}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                      </div>
                    </div>

                    {/* COLUMNA DERECHA - VENTANA DE CHAT ACTIVA (70% de Ancho) */}
                    <div className="lg:col-span-7 bg-[#0b0f0d]/50 border border-zinc-800/50 rounded-[2.25rem] flex flex-col shadow-2xl h-full overflow-hidden">
                      
                      {/* Header de Chat */}
                      <div className="bg-[#0e1310]/80 px-6 py-4 border-b border-zinc-800/40 flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-[#A8D301]/10 border border-[#A8D301]/25 text-[#A8D301] flex items-center justify-center">
                              {redApoyoActiveChat === 'difusion' && <Crown className="w-4 h-4" />}
                              {redApoyoActiveChat === 'docente_elite' && <UserCheck className="w-4 h-4" />}
                              {redApoyoActiveChat === 'pioneers' && <Users className="w-4 h-4" />}
                            </div>
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#A8D301] border-2 border-[#0b0f0d] animate-pulse" />
                          </div>

                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm font-black text-white uppercase tracking-wider font-sans">
                                {redApoyoActiveChat === 'difusion' && 'DIFUSIÓN INSTITUCIONAL'}
                                {redApoyoActiveChat === 'docente_elite' && 'MTRA. ANA LÓPEZ (DOCENTE ELITE)'}
                                {redApoyoActiveChat === 'pioneers' && 'PIONEERS A1 - MORNING (GRUPO)'}
                              </span>
                              {(redApoyoActiveChat === 'difusion' || redApoyoActiveChat === 'docente_elite') && (
                                <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              )}
                            </div>

                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[8px] font-bold text-zinc-500 uppercase font-mono tracking-widest bg-zinc-900 border border-zinc-850 px-1.5 py-0.5 rounded">
                                {redApoyoActiveChat === 'difusion' && 'CANAL GLOBAL'}
                                {redApoyoActiveChat === 'docente_elite' && 'CANAL DIRECTO'}
                                {redApoyoActiveChat === 'pioneers' && 'GRUPO ACADÉMICO'}
                              </span>
                              <span className="text-[9px] text-zinc-400 font-mono font-semibold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301]" />
                                ACTIVO AHORA
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Opciones */}
                        <button
                          onClick={() => alert('Opciones de canal de autoridad.')}
                          className="w-9 h-9 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-white rounded-xl flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Área de Conversación */}
                      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#050807]/30">
                        {redApoyoMessages[redApoyoActiveChat]?.map((msg) => (
                          <div key={msg.id} className="flex flex-col items-start max-w-full">
                            {/* Emisor y hora */}
                            <div className="flex items-center gap-2 mb-1.5 px-1">
                              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-wider font-sans">
                                {msg.sender}
                              </span>
                              <span className="text-[8.5px] font-mono font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-1.5 py-0.5 rounded">
                                {msg.role}
                              </span>
                              <span className="text-[9px] font-mono text-zinc-500">
                                • {msg.time}
                              </span>
                            </div>

                            {/* Burbuja */}
                            {msg.isInstitutional ? (
                              <div className="bg-[#1a1c11]/80 border-2 border-amber-500/30 p-5 rounded-[1.5rem] max-w-xl shadow-[0_10px_25px_rgba(0,0,0,0.4)] relative group overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                                <div className="flex items-center gap-2 border-b border-zinc-800/40 pb-2 mb-3">
                                  <Crown className="w-4 h-4 text-amber-400" />
                                  <span className="text-[10px] text-amber-400 font-extrabold uppercase font-mono tracking-wider">
                                    👑 MENSAJE INSTITUCIONAL
                                  </span>
                                </div>
                                <p className="text-sm font-bold text-zinc-100 uppercase tracking-wide leading-relaxed font-sans">
                                  {msg.text}
                                </p>
                              </div>
                            ) : (
                              <div className="bg-[#0f1412] border border-zinc-800/80 p-4 rounded-2xl max-w-xl text-zinc-200 text-xs font-semibold leading-relaxed font-sans font-sans">
                                {msg.text}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Barra de Entrada de Texto */}
                      <div className="p-4 bg-[#0e1311] border-t border-zinc-800/40 shrink-0">
                        <div className="bg-[#050807] border border-zinc-800 rounded-full px-4 py-2 flex items-center justify-between gap-3 focus-within:border-[#A8D301]/40 transition-colors">
                          <div className="flex items-center gap-2 text-zinc-500">
                            {/* Adjuntar */}
                            <button
                              type="button"
                              onClick={() => alert('Simular adjuntar archivo para circular de autoridad.')}
                              className="p-1.5 hover:text-white hover:bg-zinc-900 rounded-full cursor-pointer transition-colors"
                              title="Adjuntar Archivo"
                            >
                              <Paperclip className="w-4 h-4" />
                            </button>
                            {/* Micrófono */}
                            <button
                              type="button"
                              onClick={() => alert('Simular grabación de directiva de voz.')}
                              className="p-1.5 hover:text-white hover:bg-zinc-900 rounded-full cursor-pointer transition-colors"
                              title="Grabar Mensaje de Voz"
                            >
                              <Mic className="w-4 h-4" />
                            </button>
                          </div>

                          <input
                            type="text"
                            placeholder="Escribe un mensaje de autoridad..."
                            value={redApoyoInputMessage}
                            onChange={(e) => setRedApoyoInputMessage(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleSendRedApoyoMessage();
                              }
                            }}
                            className="bg-transparent text-xs text-white focus:outline-none flex-1 font-medium placeholder-zinc-500 py-1.5"
                          />

                          {/* Botón enviar */}
                          <button
                            type="button"
                            onClick={() => handleSendRedApoyoMessage()}
                            className="w-9 h-9 rounded-full bg-[#A8D301] hover:bg-[#bceb03] text-black flex items-center justify-center transition-all duration-300 transform active:scale-95 cursor-pointer shadow-[0_0_10px_rgba(168,211,1,0.2)] shrink-0"
                            title="Enviar Mensaje"
                          >
                            <SendHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-[9px] text-zinc-600 font-mono font-bold tracking-widest mt-auto pt-4 border-t border-zinc-900/40 relative z-10 shrink-0">
                    <span>TECNOLINGO RED DE APOYO SECURE TUNNEL v3.2</span>
                    <span>AI MONITORS ACTIVE & REGULATED BY MCER</span>
                  </div>

                </div>
              )}

              {/* --- 5. SETTINGS --- */}
              {activeTool === 'settings' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Sección A: "Little Tec Brain" (Instrucciones del Bot/Prompt System) */}
                    <div className="bg-zinc-950/40 p-5 border border-zinc-900 rounded-2xl space-y-5 relative overflow-hidden flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-brand-lime animate-pulse" />
                            <span className="text-xs font-black uppercase tracking-wider text-white">Little Tec Brain</span>
                          </div>
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-mono font-bold bg-brand-lime/10 text-brand-lime border border-brand-lime/20 uppercase">
                            v2.6 Live Editor
                          </span>
                        </div>

                        {/* Prompt Editor */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wide flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-brand-lime" />
                              System Instruction (Prompt del Sistema)
                            </label>
                            <button
                              type="button"
                              onClick={() => {
                                setSystemPrompt(defaultSystemPrompt);
                                setSyncSuccess(true);
                                setTimeout(() => setSyncSuccess(false), 4000);
                              }}
                              className="text-[9px] font-mono uppercase tracking-wider text-brand-lime/70 hover:text-brand-lime border border-brand-lime/10 hover:border-brand-lime/30 bg-brand-lime/5 px-2.5 py-1 rounded-lg transition-all cursor-pointer hover:shadow-[0_0_10px_rgba(168,211,1,0.1)] active:scale-95 font-black"
                            >
                              [RESTAURAR FÁBRICA]
                            </button>
                          </div>
                          <p className="text-[9px] text-zinc-500">
                            Instrucción fundamental que rige el tono, vocabulario y comportamiento de Little Tec:
                          </p>
                          <textarea
                            value={systemPrompt}
                            onChange={(e) => setSystemPrompt(e.target.value)}
                            placeholder="Escribe las directivas del asistente..."
                            className="w-full h-32 bg-zinc-900/60 border border-zinc-800 focus:border-brand-lime/50 focus:ring-1 focus:ring-brand-lime/20 p-3 rounded-xl text-xs font-mono text-zinc-200 leading-relaxed focus:outline-none resize-none transition-all scrollbar-thin"
                          />
                        </div>

                        {/* Targeting Mode Selection */}
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wide">
                            Targeting Mode (Enfoque Conversacional)
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => setTargetingMode('prospect')}
                              className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                                targetingMode === 'prospect'
                                  ? 'bg-brand-lime/10 border-brand-lime text-white shadow-[0_0_15px_rgba(168,211,1,0.15)]'
                                  : 'bg-zinc-900/30 border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              <div className="text-xs font-black uppercase tracking-wider block">Prospectos</div>
                              <span className="text-[8.5px] text-zinc-500 block leading-tight mt-1">Público general y aspirantes externos</span>
                              {targetingMode === 'prospect' && (
                                <div className="absolute right-2 top-2 w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setTargetingMode('tutor')}
                              className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                                targetingMode === 'tutor'
                                  ? 'bg-brand-lime/10 border-brand-lime text-white shadow-[0_0_15px_rgba(168,211,1,0.15)]'
                                  : 'bg-zinc-900/30 border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              <div className="text-xs font-black uppercase tracking-wider block">Tutoría</div>
                              <span className="text-[8.5px] text-zinc-500 block leading-tight mt-1">Alumnos activos dentro del sistema escolar</span>
                              {targetingMode === 'tutor' && (
                                <div className="absolute right-2 top-2 w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Integration parameters (Target TOEFL & API Keys) */}
                        <div className="space-y-4 pt-4 border-t border-zinc-900">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* Target TOEFL score */}
                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wide">Target TOEFL</span>
                              <div className="flex items-center gap-1.5 bg-zinc-900/40 p-2 border border-zinc-900 rounded-xl justify-between">
                                <span className="text-brand-lime font-mono font-black text-sm">{targetToefl} pts</span>
                                <div className="flex gap-1">
                                  <button
                                    type="button"
                                    onClick={() => setTargetToefl(Math.max(1, targetToefl - 5))}
                                    className="w-5 h-5 rounded bg-zinc-800 text-[10px] text-white flex items-center justify-center font-mono cursor-pointer hover:bg-zinc-700"
                                  >
                                    -
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setTargetToefl(Math.min(120, targetToefl + 5))}
                                    className="w-5 h-5 rounded bg-zinc-800 text-[10px] text-white flex items-center justify-center font-mono cursor-pointer hover:bg-zinc-700"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* API Key info */}
                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wide">API Credentials</span>
                              <div className="bg-zinc-900/40 p-2 border border-zinc-900 rounded-xl flex items-center justify-between text-[10px] font-mono h-[38px]">
                                <span className="text-zinc-400 truncate max-w-[80px]">
                                  {geminiApiKey ? '••••' + geminiApiKey.slice(-4) : 'Predeterminada'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const key = prompt('Ingresa tu GEMINI_API_KEY:', geminiApiKey);
                                    if (key !== null) setGeminiApiKey(key);
                                  }}
                                  className="text-[8px] uppercase font-bold bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-1.5 py-0.5 rounded font-mono"
                                >
                                  [API]
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Sync Core Button */}
                      <div className="pt-4 border-t border-zinc-900 mt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setIsSyncingCore(true);
                            setSyncSuccess(false);
                            setTimeout(() => {
                              setIsSyncingCore(false);
                              setSyncSuccess(true);
                              setTimeout(() => setSyncSuccess(false), 4000);
                            }, 1200);
                          }}
                          disabled={isSyncingCore}
                          className="w-full bg-brand-lime hover:bg-brand-green disabled:bg-zinc-800 disabled:text-zinc-600 text-black text-xs font-black uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 transform active:scale-98"
                        >
                          {isSyncingCore ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                              <span>Estableciendo Sinapsis...</span>
                            </>
                          ) : (
                            <>
                              <Activity className="w-3.5 h-3.5 text-black animate-pulse" />
                              <span>[SYNC CORE ENGINE]</span>
                            </>
                          )}
                        </button>

                        <AnimatePresence>
                          {syncSuccess && (
                            <motion.div
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className="mt-2.5 p-2 bg-brand-lime/10 border border-brand-lime/20 rounded-xl flex items-center gap-2 text-brand-lime"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-brand-lime" />
                              <div className="text-[9px] leading-snug">
                                <span className="font-bold uppercase block">Core Sincronizado</span>
                                Las instrucciones de Little Tec Brain se han propagado exitosamente.
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Sección B: "MCER Knowledge Base" (Editor de Reglas Globales) */}
                    <div className="bg-zinc-950/40 p-5 border border-zinc-900 rounded-2xl space-y-4 relative overflow-hidden flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                          <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-brand-lime animate-pulse" />
                            <span className="text-xs font-black uppercase tracking-wider text-white">MCER Knowledge Base</span>
                          </div>
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-mono font-bold bg-brand-lime/10 text-brand-lime border border-brand-lime/20 uppercase">
                            Global Rules
                          </span>
                        </div>
                        <p className="text-[9px] text-zinc-500 leading-relaxed mt-2 mb-3">
                          La matriz de conocimiento del Marco Común Europeo de Referencia (MCER). Estas definiciones actúan como regulaciones estrictas que rigen el vocabulario, las estructuras sintácticas y las respuestas que la IA de cada herramienta puede generar para cada nivel.
                        </p>

                        <div className="grid grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
                          {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
                            <div key={lvl} className="bg-black/60 border border-zinc-900/80 p-3 rounded-xl flex flex-col gap-1">
                              <div className="flex items-center justify-between">
                                <h3 className="text-brand-lime font-mono font-black text-[11px]">NIVEL {lvl}</h3>
                                <span className="text-[7.5px] font-mono text-zinc-600 font-bold uppercase">Rúbrica Oficial</span>
                              </div>
                              <textarea
                                value={tempMcer[lvl]}
                                onChange={(e) => {
                                  setTempMcer({
                                    ...tempMcer,
                                    [lvl]: e.target.value
                                  });
                                }}
                                className="w-full bg-transparent text-[10px] text-zinc-400 mt-1 focus:outline-none min-h-[75px] resize-none focus:text-white leading-relaxed font-sans"
                                placeholder={`Especificaciones académicas para el Nivel ${lvl}...`}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sync MCER Button */}
                      <div className="pt-4 border-t border-zinc-900">
                        <button
                          type="button"
                          onClick={() => {
                            setIsSyncingMcer(true);
                            setSyncMcerSuccess(false);
                            setTimeout(() => {
                              setMcerMatrix(tempMcer);
                              setIsSyncingMcer(false);
                              setSyncMcerSuccess(true);
                              setTimeout(() => setSyncMcerSuccess(false), 4000);
                            }, 1200);
                          }}
                          disabled={isSyncingMcer}
                          className="w-full bg-brand-lime hover:bg-brand-green disabled:bg-zinc-800 disabled:text-zinc-600 text-black text-xs font-black uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 transform active:scale-98"
                        >
                          {isSyncingMcer ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                              <span>Sincronizando Matriz Global...</span>
                            </>
                          ) : (
                            <>
                              <Globe className="w-3.5 h-3.5 text-black" />
                              <span>[SYNC GLOBAL MCER MATRIX]</span>
                            </>
                          )}
                        </button>

                        <AnimatePresence>
                          {syncMcerSuccess && (
                            <motion.div
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className="mt-2.5 p-2 bg-brand-lime/10 border border-brand-lime/20 rounded-xl flex items-center gap-2 text-brand-lime"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-brand-lime" />
                              <div className="text-[9px] leading-snug">
                                <span className="font-bold uppercase block">Matriz Global Guardada</span>
                                El clúster de Inteligencia Artificial ha cargado las leyes sintácticas del MCER para todos los laboratorios y herramientas.
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 6. GRADOS Y GRUPOS --- */}
              {activeTool === 'grados_grupos' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Layers className="w-5 h-5 text-emerald-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Malla Estudiantil por Grupos</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl text-left space-y-1.5">
                      <span className="text-xs font-black text-white block uppercase tracking-wider">Grupo A1-Beginner</span>
                      <p className="text-[10px] text-zinc-500">Curso básico para la introducción a perfiles y vocablo de código.</p>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-[10px] font-mono text-zinc-400">Total: 450 Alumnos</span>
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">Activo</span>
                      </div>
                    </div>

                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl text-left space-y-1.5">
                      <span className="text-xs font-black text-white block uppercase tracking-wider">Grupo A2-Elementary</span>
                      <p className="text-[10px] text-zinc-500">Estructuras de flujo y simulación práctica de Daily Scrum.</p>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-[10px] font-mono text-zinc-400">Total: 420 Alumnos</span>
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">Activo</span>
                      </div>
                    </div>

                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl text-left space-y-1.5">
                      <span className="text-xs font-black text-white block uppercase tracking-wider">Grupo B1-Intermediate</span>
                      <p className="text-[10px] text-zinc-500">Uso avanzado de voz pasiva y logs diagnósticos de infraestructura.</p>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-[10px] font-mono text-zinc-400">Total: 370 Alumnos</span>
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">Activo</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 7. PLANTILLA DOCENTE --- */}
              {activeTool === 'plantilla_docente' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-indigo-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Registro Nominal de Profesores</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { name: "Prof. Alejandro Silva", campus: "Tampico Norte", level: "B2 Advanced", hours: "35 Hrs / sem", score: "94%" },
                      { name: "Prof. Sandra Luz", campus: "Pánuco (Matutino)", level: "C1 Fluent", hours: "40 Hrs / sem", score: "98%" },
                      { name: "Prof. Manuel Rivera", campus: "Pánuco (Vespertino)", level: "B2 Upper", hours: "25 Hrs / sem", score: "91%" }
                    ].map((teacher, idx) => (
                      <div key={idx} className="p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                          <span className="text-xs font-black text-white block uppercase tracking-wide">{teacher.name}</span>
                          <span className="text-[10px] text-zinc-500">Adscrito: {teacher.campus} • Nivel Inglés: {teacher.level}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs">
                          <div>
                            <span className="text-[9px] text-zinc-500 block">CARGA</span>
                            <span className="font-mono font-bold text-white">{teacher.hours}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-zinc-500 block">APROBACIÓN</span>
                            <span className="font-mono font-bold text-brand-lime">{teacher.score}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* --- 8. PRO CERTIFIED TOEFL --- */}
              {activeTool === 'toefl_pro' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Certificación TOEFL Oficial Directivo</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4 bg-zinc-900/20 p-5 rounded-2xl border border-zinc-900">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Estadísticas de Acreditación</h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        Control general de alumnos elegibles que han superado el umbral objetivo del simulador TOEFL y cuentan con pase de validación para el examen oficial:
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="p-3 bg-zinc-950 rounded-xl">
                          <span className="text-[8px] text-zinc-500 block uppercase font-mono">Elegibles</span>
                          <span className="text-xl font-black text-white">312 Alumnos</span>
                        </div>
                        <div className="p-3 bg-zinc-950 rounded-xl">
                          <span className="text-[8px] text-zinc-500 block uppercase font-mono">Certificados</span>
                          <span className="text-xl font-black text-brand-lime">145 Alumnos</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 bg-zinc-900/20 p-5 rounded-2xl border border-zinc-900">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Reservar Pase TOEFL Oficial</h4>
                      <p className="text-[11px] text-zinc-400">Agende de forma manual la fecha de examen oficial para coordinadores o alumnos estrella:</p>
                      <button
                        onClick={() => alert('Pase institucional TOEFL solicitado con éxito ante el clúster central.')}
                        className="w-full bg-brand-lime hover:bg-brand-green text-black text-xs font-black uppercase tracking-wider py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Reservar Plaza de Examen</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 9. OPERATIONS CONTROL --- */}
              {activeTool === 'operations_control' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Landmark className="w-5 h-5 text-purple-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Logística de Libros e Inventarios</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-2xl space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-black text-white uppercase tracking-wider">LOTE #PAN-HYBRID-26</span>
                        <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-400 rounded-full font-bold text-[9px]">En Tránsito</span>
                      </div>
                      <p className="text-[10px] text-zinc-400">150 Workbooks impresos en ruta de entrega para Campus Pánuco.</p>
                      <span className="text-[9px] font-mono text-zinc-500 block">Guía de mensajería: DHL-3129-X92</span>
                    </div>

                    <div className="p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-2xl space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-black text-white uppercase tracking-wider">LOTE #TAM-DIGITAL-12</span>
                        <span className="px-2 py-0.5 bg-brand-lime/10 text-brand-lime rounded-full font-bold text-[9px]">Entregado</span>
                      </div>
                      <p className="text-[10px] text-zinc-400">500 Licencias digitales activadas para estudiantes registrados de Tampico.</p>
                      <span className="text-[9px] font-mono text-zinc-500 block">Sincronización: Completada</span>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 10. USER MASTER REGISTRY --- */}
              {activeTool === 'user_master' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-teal-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Base Nominal de Usuarios del Ecosistema</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="Buscar por nombre..."
                        value={userSearchQuery}
                        onChange={(e) => setUserSearchQuery(e.target.value)}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1 text-[10px] text-white focus:outline-none w-44"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 w-full max-h-[250px] overflow-y-auto pr-1">
                    {students
                      .filter(s => s.name.toLowerCase().includes(userSearchQuery.toLowerCase()))
                      .map((student, idx) => (
                        <div key={idx} className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-xl flex justify-between items-center text-xs">
                          <div>
                            <span className="font-black text-white block uppercase tracking-wide">{student.name}</span>
                            <span className="text-[9px] font-mono text-zinc-500">ID: {student.studentId} • Matrícula de Alumno</span>
                          </div>
                          <span className="text-[8px] bg-[#167A00]/10 text-brand-lime border border-brand-lime/15 px-2 py-0.5 rounded-full font-bold uppercase">Activo</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* --- 11. GESTIÓN DE FOLIOS --- */}
              {activeTool === 'gestion_folios' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-pink-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Registro Financiero e Invoicing de Convenio</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Generar nuevo folio */}
                    <div className="bg-zinc-900/20 p-5 rounded-2xl border border-zinc-900 space-y-4">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Crear Ficha de Folio Oficial</h4>
                      
                      <div className="space-y-2">
                        <label className="text-[9px] text-zinc-500 font-bold block">Plantel Destinatario:</label>
                        <select
                          value={newFolioCampus}
                          onChange={(e) => setNewFolioCampus(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg text-xs px-2.5 py-1.5 text-white"
                        >
                          <option value="Campus Pánuco">Campus Pánuco</option>
                          <option value="Tampico Norte">Tampico Norte</option>
                          <option value="Campus Altamira">Campus Altamira</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] text-zinc-500 font-bold block">Importe Simulado (USD):</label>
                        <input
                          type="number"
                          value={newFolioAmount}
                          onChange={(e) => setNewFolioAmount(Number(e.target.value))}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg text-xs px-2.5 py-1.5 text-white font-mono"
                        />
                      </div>

                      <button
                        onClick={handleCreateFolio}
                        className="w-full bg-brand-lime hover:bg-brand-green text-black text-xs font-black uppercase py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Generar Folio Escolar</span>
                      </button>
                    </div>

                    {/* Historial folios */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Historial de Folios Registrados</h4>
                      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {foliosList.map((fol, idx) => (
                          <div key={idx} className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl flex justify-between items-center text-xs">
                            <div>
                              <span className="font-mono font-black text-[#A8D301] block">{fol.id}</span>
                              <span className="text-[9px] text-zinc-500">{fol.campus} • {fol.date}</span>
                            </div>
                            <div className="text-right">
                              <span className="font-mono font-bold text-white block">${fol.amount} USD</span>
                              <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                                fol.status === 'Pagado' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'
                              }`}>{fol.status}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 12. CONTROL DE ACCESOS --- */}
              {activeTool === 'control_accesos' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-red-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Historial de Accesos y Seguridad Criptográfica</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Historial de logins de personal directivo, administrativo y docente, con sus direcciones IP e identificadores de seguridad:
                  </p>

                  <div className="space-y-2.5">
                    {[
                      { ip: "187.162.2.14", location: "Tampico, MX", date: "01/07/2026 22:45", user: "Director General", device: "Chrome / Windows" },
                      { ip: "201.141.15.9", location: "Pánuco, MX", date: "01/07/2026 19:12", user: "Prof. Sandra Luz", device: "Safari / macOS" },
                      { ip: "189.203.4.88", location: "Monterrey, MX", date: "30/06/2026 14:02", user: "Coordinador Académico", device: "Firefox / Linux" }
                    ].map((log, idx) => (
                      <div key={idx} className="p-3 bg-zinc-900/30 border border-zinc-900 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                        <div>
                          <span className="text-xs font-black text-white block uppercase tracking-wide">{log.user}</span>
                          <span className="text-[10px] text-zinc-500">Ubicación aproximada: {log.location} • Dispositivo: {log.device}</span>
                        </div>
                        <div className="text-left sm:text-right font-mono text-[10px]">
                          <span className="text-brand-lime block">{log.ip}</span>
                          <span className="text-zinc-500">{log.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* --- 13. REAL TIME ENGAGEMENT --- */}
              {activeTool === 'real_time' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-brand-lime" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Learning Engagement Clickstream Analytics</span>
                    </div>
                    <span className="px-2 py-0.5 bg-brand-lime/10 border border-brand-lime/30 text-brand-lime text-[8px] font-mono rounded-full font-bold animate-pulse">LIVE MONITOR</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-zinc-900/20 p-5 rounded-2xl border border-zinc-900 space-y-4">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Actividad Escolar al Instante</h4>
                      <p className="text-[11px] text-zinc-400">
                        Visualice el volumen de clics de los alumnos en ejercicios del Libro Virtual y las entregas registradas por minuto en todo el ecosistema bilingüe:
                      </p>

                      <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl">
                        <span className="text-[10px] text-zinc-400">Interacciones / Min:</span>
                        <span className="text-lg font-mono font-black text-white">248 clics / min</span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl">
                        <span className="text-[10px] text-zinc-400">Entregas el día de hoy:</span>
                        <span className="text-lg font-mono font-black text-brand-lime">842 portafolios</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Feed de Eventos Críticos</h4>
                      <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                        <div className="p-2.5 bg-zinc-900/30 border border-zinc-900 rounded-xl text-[10px] space-y-1">
                          <span className="text-brand-lime font-bold block uppercase tracking-wider">ENTREGA DE PORTAFOLIO</span>
                          <p className="text-zinc-300">José Robert Garza ha enviado con éxito su Workbook de la Semana 01.</p>
                          <span className="text-[8px] text-zinc-500 font-mono block">Hace 2 minutos • IP: 187.162.2.14</span>
                        </div>
                        <div className="p-2.5 bg-zinc-900/30 border border-zinc-900 rounded-xl text-[10px] space-y-1">
                          <span className="text-cyan-400 font-bold block uppercase tracking-wider">ACCESO DOCENTE</span>
                          <p className="text-zinc-300">Prof. Sandra Luz ha iniciado sesión en el Portal del Maestro.</p>
                          <span className="text-[8px] text-zinc-500 font-mono block">Hace 8 minutos • IP: 201.141.15.9</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 14. INNOVATION AI LOGS --- */}
              {activeTool === 'innovation_logs' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-fuchsia-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Métricas de Consumo y Diagnóstico AI</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl">
                      <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-wide">Tokens Consumidos</span>
                      <span className="text-xl font-mono font-black text-white mt-1 block">428.5 K</span>
                      <p className="text-[9px] text-zinc-500 mt-1 uppercase">Clúster Gemini 1.5 Flash</p>
                    </div>

                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl">
                      <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-wide">Consultas Académicas</span>
                      <span className="text-xl font-mono font-black text-white mt-1 block">15,420 prompts</span>
                      <p className="text-[9px] text-zinc-500 mt-1 uppercase">Promedio satisfactorio del 94.8%</p>
                    </div>

                    <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-2xl">
                      <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-wide">Latencia Promedio LLM</span>
                      <span className="text-xl font-mono font-black text-brand-lime mt-1 block">1.18 segundos</span>
                      <p className="text-[9px] text-zinc-500 mt-1 uppercase">Optimizado para aulas remotas</p>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 15. CONTROL ESCOLAR DIRECTO --- */}
              {activeTool === 'control_escolar' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <ClipboardCheck className="w-5 h-5 text-cyan-400" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">Portal de Control Escolar General</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Emita historiales escolares oficiales, boletas trimestrales calificadas o pases directos de validación con firmas digitales autorizadas por dirección:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-zinc-900/20 p-4 border border-zinc-900 rounded-2xl space-y-3 text-left">
                      <span className="text-xs font-black text-white block uppercase tracking-wider">Expedir Boleta de Calificaciones</span>
                      <p className="text-[10px] text-zinc-500">Seleccione el alumno de la base nominal institucional y genere su boleta PDF con un clic.</p>
                      
                      <button
                        onClick={() => alert('Constancia de estudios / boleta oficial generada y enviada al buzón del alumno.')}
                        className="bg-brand-lime hover:bg-brand-green text-zinc-950 font-black px-4 py-1.5 rounded-xl text-[10px] uppercase transition-all cursor-pointer"
                      >
                        Generar Boleta Oficial
                      </button>
                    </div>

                    <div className="bg-zinc-900/20 p-4 border border-zinc-900 rounded-2xl space-y-3 text-left">
                      <span className="text-xs font-black text-white block uppercase tracking-wider">Actas de Examen y Acreditación</span>
                      <p className="text-[10px] text-zinc-500">Cierre de actas oficiales del trimestre para reporte SEP del plan de estudios.</p>
                      
                      <button
                        onClick={() => alert('Actas escolares consolidadas y archivadas en sistema.')}
                        className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 font-black px-4 py-1.5 rounded-xl text-[10px] uppercase transition-all cursor-pointer"
                      >
                        Consolidar Actas Trimestrales
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BANDA DE ECOSISTEMA COMPLEMENTARIO (CAROUSEL / TICKER INFINITO HORIZONTAL) */}
      {activeTool !== 'settings' && (
        <div className="mt-12 space-y-3 border-t border-zinc-900 pt-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#A8D301]" />
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-300">Ecosistema Complementario de Gestión</span>
            </div>
            <span className="text-[8px] font-mono text-zinc-600 uppercase font-black">Módulos de Apoyo • {toolsList.length} Herramientas</span>
          </div>

          <div className="w-full overflow-hidden bg-black border-y border-zinc-900/60 py-3.5 relative">
            {/* Subtle side gradients for depth */}
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee flex gap-6">
              {/* First render of the tools */}
              {toolsList.map((tool) => {
                const IconComponent = tool.icon;
                const isActive = activeTool === tool.id;
                return (
                  <button
                    key={`${tool.id}-1`}
                    onClick={() => setActiveTool(isActive ? null : tool.id)}
                    className={`flex items-center gap-2 px-4 py-2 bg-zinc-950 border rounded-xl text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 group ${
                      isActive 
                        ? 'border-[#A8D301] text-[#A8D301] shadow-[0_0_10px_rgba(168,211,1,0.15)] bg-[#A8D301]/5' 
                        : 'border-zinc-900 text-zinc-400 hover:text-brand-lime hover:border-[#A8D301]/50'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${tool.color} group-hover:scale-110 transition-transform`} />
                    <span>{tool.name}</span>
                    <span className="text-[8px] font-mono text-zinc-600 group-hover:text-brand-lime/70 uppercase">
                      {tool.category}
                    </span>
                  </button>
                );
              })}

              {/* Second render of the tools for seamless looping */}
              {toolsList.map((tool) => {
                const IconComponent = tool.icon;
                const isActive = activeTool === tool.id;
                return (
                  <button
                    key={`${tool.id}-2`}
                    onClick={() => setActiveTool(isActive ? null : tool.id)}
                    className={`flex items-center gap-2 px-4 py-2 bg-zinc-950 border rounded-xl text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 group ${
                      isActive 
                        ? 'border-[#A8D301] text-[#A8D301] shadow-[0_0_10px_rgba(168,211,1,0.15)] bg-[#A8D301]/5' 
                        : 'border-zinc-900 text-zinc-400 hover:text-brand-lime hover:border-[#A8D301]/50'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${tool.color} group-hover:scale-110 transition-transform`} />
                    <span>{tool.name}</span>
                    <span className="text-[8px] font-mono text-zinc-600 group-hover:text-brand-lime/70 uppercase">
                      {tool.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
