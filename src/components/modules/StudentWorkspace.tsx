'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Play, Volume2, Award, ChevronRight, ChevronLeft, Sparkles, 
  BookOpenCheck, Compass, HelpCircle, ArrowLeft, Headphones,
  Star, ShieldCheck, Map, Layers, LayoutDashboard, MessageSquare, 
  Settings, Users, ClipboardList, CheckSquare, Calendar, FileCode, 
  GraduationCap, Flame, ArrowUpRight, X, Bot, ShieldAlert, Cpu, 
  Activity, ArrowRight, Lock, CheckCircle2, VolumeX, Mic, Brain, Zap, Info,
  Crown, Search, MoreVertical, Paperclip, Send, Trophy, Leaf,
  Camera, Share2, Download, RefreshCw, Laptop, Fingerprint, Shield, User, Sliders, Waves, Box, Globe
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useGoogleTTS } from '../../hooks/useGoogleTTS';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import { LittleTecCoreBlock } from '../ui/little-tec-container';
import { SafeZonePortalBridge } from '../ui/safezone-portal';
import { SafeZoneCockpit } from '../ui/safezone-cockpit';
const aiTutorRobot = "/src/assets/images/ai_tutor_robot_1783137265900.jpg";

interface EcosystemTool {
  id: string;
  name: string;
  category: string;
  icon: string;
  desc: string;
  status: 'ACTIVE' | 'PENDING' | 'UPCOMING';
  stats: string;
}

const studentEcosystemTools: EcosystemTool[] = [
  {
    id: 'dashboard',
    name: 'Mi Dashboard',
    category: 'Soporte & Global',
    icon: 'LayoutDashboard',
    desc: 'Tu panel central de control escolar con accesos rápidos de un toque, resumen de actividades del día y recordatorios inteligentes.',
    status: 'ACTIVE',
    stats: 'Último ingreso: Hoy 09:14 AM'
  },
  {
    id: 'messages',
    name: 'Mis Mensajes',
    category: 'Soporte & Global',
    icon: 'MessageSquare',
    desc: 'Sincronizador bilingüe para comunicarte en tiempo real con docentes, coordinadores académicos y compañeros de equipo.',
    status: 'ACTIVE',
    stats: '2 mensajes nuevos sin leer'
  },
  {
    id: 'config',
    name: 'Configuración',
    category: 'Soporte & Global',
    icon: 'Settings',
    desc: 'Calibración técnica de la voz de Little Tec, ajuste de velocidad de dictado bilingüe y preferencias de sonido en alta fidelidad.',
    status: 'ACTIVE',
    stats: 'Audio: Normal / Vocab: Tech'
  },
  {
    id: 'group',
    name: 'Mi Grupo',
    category: 'Académico',
    icon: 'Users',
    desc: 'Panel de colaboración grupal. Visualiza el avance conjunto de tu sección escolar y accede a la tabla de clasificación por XP.',
    status: 'ACTIVE',
    stats: 'Grupo: 4-B / 28 Alumnos'
  },
  {
    id: 'tasks',
    name: 'Tareas / Exámenes',
    category: 'Académico',
    icon: 'CheckSquare',
    desc: 'Módulo de entregas obligatorias de Workbook, proyectos técnicos de Speaking Lab y exámenes bimestrales calendarizados.',
    status: 'ACTIVE',
    stats: '1 entrega pendiente para mañana'
  },
  {
    id: 'grades',
    name: 'Calificaciones',
    category: 'Académico',
    icon: 'ClipboardList',
    desc: 'Historial detallado de tus notas por módulo de aprendizaje, calificaciones registradas en el Libro Virtual y observaciones de IA.',
    status: 'ACTIVE',
    stats: 'Promedio actual: 9.2 (B2)'
  },
  {
    id: 'calendar',
    name: 'Mi Calendario',
    category: 'Académico',
    icon: 'Calendar',
    desc: 'Cronograma escolar. Registra fechas límite de Workbook, auditorías sincrónicas de entonación y eventos de integración bilingüe.',
    status: 'ACTIVE',
    stats: 'Examen de speaking: Julio 15'
  },
  {
    id: 'skills_pdp',
    name: 'Habilidades (PDP)',
    category: 'IA',
    icon: 'GraduationCap',
    desc: 'Plan de Desarrollo Personalizado por IA enfocado en fortalecer tu entonación, rango léxico en software y gramática técnica.',
    status: 'ACTIVE',
    stats: 'Foco: Pronunciación de Webhooks'
  },
  {
    id: 'ai_support',
    name: 'Soporte AI (NUEVO)',
    category: 'IA',
    icon: 'Sparkles',
    desc: 'Asesor bilingüe disponible 24/7 impulsado por Little Tec para aclarar dudas de código, gramática y modismos de desarrollo.',
    status: 'ACTIVE',
    stats: 'Latencia: 120ms / Core v2.6'
  },
  {
    id: 'extracurricular',
    name: 'Extracurricular',
    category: 'Monitoreo & Innovación',
    icon: 'Compass',
    desc: 'Talleres prácticos complementarios de programación, hackathons bilingües y círculos conversacionales interactivos de fin de semana.',
    status: 'UPCOMING',
    stats: 'Apertura: Siguiente Ciclo'
  },
  {
    id: 'achievements',
    name: 'Logros',
    category: 'Monitoreo & Innovación',
    icon: 'Award',
    desc: 'Monitoreo de racha diaria activa, biblioteca de insignias digitales bilingües y cálculo de contribución ecológica en CO2.',
    status: 'ACTIVE',
    stats: '12 insignias / 14 días streak'
  }
];

export function StudentWorkspace() {
  const { stats, setCurrentView, setCatalogRole } = useApp();
  const [activeTab, setActiveTab] = useState<'virtual_book' | 'safezone_ai' | 'progress_map' | 'tutor_3d' | null>(null);
  const [hasEnteredSafeZone, setHasEnteredSafeZone] = useState<boolean>(false);
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [selectedEcosystemTool, setSelectedEcosystemTool] = useState<EcosystemTool | null>(null);
  const [isHookModalOpen, setIsHookModalOpen] = useState<boolean>(false);
  const [hookModalStep, setHookModalStep] = useState<'explaining' | 'step1' | 'step2' | 'step3' | 'completed'>('explaining');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedLearningStyle, setSelectedLearningStyle] = useState<'visual' | 'auditory' | 'kinesthetic' | null>(null);
  const [agreedToHonesty, setAgreedToHonesty] = useState<boolean>(false);
  const [showDallasModal, setShowDallasModal] = useState<boolean>(false);

  // Roadmap details state
  const [selectedRoadmapWeek, setSelectedRoadmapWeek] = useState<number>(3);

  // Ecosystem horizontal scroll state & refs
  const ecosystemScrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const dragMoved = useRef(false);

  const isPausedRef = useRef(false);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const triggerInteractionPause = () => {
    isPausedRef.current = true;
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, 3000);
  };

  const updateArrows = () => {
    if (ecosystemScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = ecosystemScrollRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    const el = ecosystemScrollRef.current;
    if (!el) return;

    // Set initial scroll to the middle copy (Set 2 of 3)
    const setInitialScroll = () => {
      const singleWidth = el.scrollWidth / 3;
      if (singleWidth > 0) {
        el.scrollLeft = singleWidth;
      }
    };
    setInitialScroll();
    const initTimer = setTimeout(setInitialScroll, 150);

    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (time: number) => {
      if (ecosystemScrollRef.current && !isPausedRef.current && !isDragging.current) {
        const container = ecosystemScrollRef.current;
        const singleWidth = container.scrollWidth / 3;
        const elapsed = time - lastTime;
        const speed = 40 / 1000; // 40px per second
        const distance = speed * elapsed;

        if (singleWidth > 0) {
          let nextScrollLeft = container.scrollLeft + distance;
          // Wrap around if we scroll past the middle copy
          if (nextScrollLeft >= singleWidth * 2) {
            nextScrollLeft -= singleWidth;
          }
          container.scrollLeft = nextScrollLeft;
        }
      }
      lastTime = time;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    const handleScrollEvent = () => {
      const container = ecosystemScrollRef.current;
      if (container) {
        const singleWidth = container.scrollWidth / 3;
        if (singleWidth > 0) {
          // If the user scrolls manually, allow wrapping if they reach Set 1 or Set 3 margins
          if (container.scrollLeft >= singleWidth * 2.2) {
            container.scrollLeft -= singleWidth;
          } else if (container.scrollLeft <= singleWidth * 0.2) {
            container.scrollLeft += singleWidth;
          }
        }
      }
      updateArrows();
    };

    el.addEventListener('scroll', handleScrollEvent);
    window.addEventListener('resize', handleScrollEvent);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(initTimer);
      if (el) {
        el.removeEventListener('scroll', handleScrollEvent);
      }
      window.removeEventListener('resize', handleScrollEvent);
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    triggerInteractionPause();
    if (!ecosystemScrollRef.current) return;
    isDragging.current = true;
    dragMoved.current = false;
    startX.current = e.pageX - ecosystemScrollRef.current.offsetLeft;
    scrollLeftStart.current = ecosystemScrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    triggerInteractionPause();
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    triggerInteractionPause();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !ecosystemScrollRef.current) return;
    triggerInteractionPause();
    e.preventDefault();
    const x = e.pageX - ecosystemScrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) {
      dragMoved.current = true;
    }
    ecosystemScrollRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    triggerInteractionPause();
    if (!ecosystemScrollRef.current) return;
    isDragging.current = true;
    dragMoved.current = false;
    startX.current = e.touches[0].pageX - ecosystemScrollRef.current.offsetLeft;
    scrollLeftStart.current = ecosystemScrollRef.current.scrollLeft;
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    triggerInteractionPause();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current || !ecosystemScrollRef.current) return;
    triggerInteractionPause();
    const x = e.touches[0].pageX - ecosystemScrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) {
      dragMoved.current = true;
    }
    ecosystemScrollRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const scrollLeft = () => {
    triggerInteractionPause();
    if (ecosystemScrollRef.current) {
      ecosystemScrollRef.current.scrollBy({ left: -240, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    triggerInteractionPause();
    if (ecosystemScrollRef.current) {
      ecosystemScrollRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  // Configuration simulation states inside config modal
  const [voiceSpeed, setVoiceSpeed] = useState<number>(1);
  const [micGain, setMicGain] = useState<number>(85);
  const [noiseReduction, setNoiseReduction] = useState<boolean>(true);
  
  // Configuration Card Stack (Baraja) states
  const [activeConfigCardIndex, setActiveConfigCardIndex] = useState<number>(0);
  const [personalPhone, setPersonalPhone] = useState<string>("+52 833 987 6543");
  const [fullName, setFullName] = useState<string>("Alex Rivera");
  const [academicBio, setAcademicBio] = useState<string>("Estudiante de nivel A1 enfocado en el dominio del idioma inglés a través de laboratorios de IA inmersiva.");
  const [biometricEnabled, setBiometricEnabled] = useState<boolean>(false);
  const [configToast, setConfigToast] = useState<string | null>(null);

  // Support AI Chat simulation state
  const [aiSupportQuery, setAiSupportQuery] = useState("");
  const [aiSupportResponse, setAiSupportResponse] = useState<string | null>(null);
  const [isAiSupportTyping, setIsAiSupportTyping] = useState(false);

  // Tasks filter state
  const [tasksFilter, setTasksFilter] = useState<'all' | 'pending'>('all');
  const [tasksToast, setTasksToast] = useState<string | null>(null);
  const [achievementsToast, setAchievementsToast] = useState<string | null>(null);

  // Support Network (Red de Apoyo) chat states
  const [selectedChatChannel, setSelectedChatChannel] = useState<'difusion' | 'docente' | 'morning'>('difusion');
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [chatInputText, setChatInputText] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      channel: 'difusion',
      sender: 'DIRECCIÓN (DIRECTOR)',
      role: 'director',
      roleLabel: 'DIRECTOR',
      time: '10:00 AM',
      text: 'Bienvenidos al ciclo 2026-A.',
      isOfficial: true,
    },
    {
      id: 2,
      channel: 'docente',
      sender: 'MTRA. ANA LÓPEZ',
      role: 'docente',
      roleLabel: 'ELITE COACH',
      time: '09:12 AM',
      text: 'Hello Student! I am your assigned Elite Coach for this course. Let me know if you have any questions!',
      isOfficial: false,
    },
    {
      id: 3,
      channel: 'morning',
      sender: 'SOPORTE ACADÉMICO',
      role: 'soporte',
      roleLabel: 'PIONEERS TEAM',
      time: 'Yesterday',
      text: 'Welcome Pioneers! This is your group channel for morning session queries. Start chatting here.',
      isOfficial: false,
    }
  ]);

  const workbookWeeks = Array.from({ length: 12 }, (_, i) => i + 1);

  const lessons = [
    {
      title: "Essential Scrum & Agile Vocab",
      target: "We need to unblock this sprint backlog immediately.",
      translation: "Necesitamos desbloquear esta lista de pendientes del sprint inmediatamente.",
      tips: "Enfócate en pronunciar la 's' líquida en 'sprint' sin anteponer una 'e' y marca bien la consonante 'k' en 'backlog'."
    },
    {
      title: "API Integration Dialogue",
      target: "Is the webhook endpoint returning a payload of type JSON?",
      translation: "¿El endpoint del webhook está devolviendo un payload de tipo JSON?",
      tips: "Asegura la entonación de pregunta ascendente al final y pronuncia 'JSON' como 'jey-son'."
    },
    {
      title: "Cloud Infrastructure Setup",
      target: "Make sure the serverless function is deployed in the correct region.",
      translation: "Asegúrate de que la función serverless esté desplegada en la región correcta.",
      tips: "La palabra 'deployed' termina en un sonido sutil de 'd', no agregues una sílaba extra al final."
    }
  ];

  const { speak: ttsSpeak, stop: ttsStop, isSpeaking: ttsIsSpeaking } = useGoogleTTS();

  const handlePlayAudio = (text: string) => {
    ttsSpeak({
      text,
      speakingRate: voiceSpeed * 0.9,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
    });
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'LayoutDashboard': return <LayoutDashboard className="w-4 h-4" />;
      case 'MessageSquare': return <MessageSquare className="w-4 h-4" />;
      case 'Settings': return <Settings className="w-4 h-4" />;
      case 'Users': return <Users className="w-4 h-4" />;
      case 'CheckSquare': return <CheckSquare className="w-4 h-4" />;
      case 'ClipboardList': return <ClipboardList className="w-4 h-4" />;
      case 'Calendar': return <Calendar className="w-4 h-4" />;
      case 'FileCode': return <FileCode className="w-4 h-4" />;
      case 'GraduationCap': return <GraduationCap className="w-4 h-4" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-brand-lime" />;
      case 'Compass': return <Compass className="w-4 h-4 text-zinc-500" />;
      case 'Award': return <Award className="w-4 h-4" />;
      default: return <HelpCircle className="w-4 h-4" />;
    }
  };

  const handleAiSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiSupportQuery.trim()) return;
    setIsAiSupportTyping(true);
    setAiSupportResponse(null);

    setTimeout(() => {
      setIsAiSupportTyping(false);
      const q = aiSupportQuery.toLowerCase();
      if (q.includes("webhook") || q.includes("api")) {
        setAiSupportResponse("💡 Un **Webhook** es un disparador HTTP pasivo (push) que se ejecuta al ocurrir un evento, mientras que un **API endpoint** estándar requiere consultas activas (pull). Pronunciación técnica sugerida: */ˈwɛb.hʊk/*.");
      } else if (q.includes("scrum") || q.includes("agile")) {
        setAiSupportResponse("💡 En metodologías ágiles, el **Product Backlog** representa todo el trabajo planificado. Recuerda pronunciar la 's' líquida en *Sprint* y *Scrum* de forma limpia sin decir 'esprint'.");
      } else {
        setAiSupportResponse("💡 Recibido. Recuerda que la consistencia fonética en terminaciones como '-ed' (en verbos de software como *deployed*, *configured*) evita añadir sílabas adicionales. ¡Práctica esto en tu Speaking Lab diario!");
      }
    }, 1200);
  };

  // Details data for the Progress Roadmap
  const roadmapWeekDetails: Record<number, { title: string; levels: string; desc: string; skill: string; challenges: string }> = {
    1: { title: "Onboarding & Git Syntax", levels: "Semana 1 • A1-A2 Starter", desc: "Domina el vocabulario básico de repositorios de código bilingües. Comando principal: git commit / git push.", skill: "Enfoque: Sonidos consonantes finales b/d/g", challenges: "3 frases registradas con precisión general de 95%" },
    2: { title: "API Endpoint Structures", levels: "Semana 2 • A1-A2 Active", desc: "Entonación fonética de preguntas de diseño técnico sobre endpoints HTTP, payloads bilingües y webhooks.", skill: "Enfoque: Entonación de preguntas ascendentes en inglés técnico", challenges: "4 lecciones completadas con éxito" },
    3: { title: "Agile Rituals & Scrum", levels: "Semana 3 • A1-A2 In Progress", desc: "Estudia y practica conversaciones realistas en el Daily Standup de desarrollo de software bilingüe.", skill: "Enfoque: S líquida limpia en Sprint, Scrum y Story Points", challenges: "Lección activa • Progreso actual: 66%" },
    4: { title: "Database Configurations", levels: "Semana 4 • A1-A2 Locked", desc: "Terminología técnica de esquemas relacionales, consultas NoSQL bilingües y migraciones de datos seguras.", skill: "Enfoque: Pronunciación exacta de la palabra Query (/ˈkwɪə.ri/)", challenges: "Desbloquea al completar la Semana 3" },
    5: { title: "Cloud Deployment Basics", levels: "Semana 5 • B1 Unlocked Next", desc: "Vocabulario de infraestructura elástica, servidores serverless en AWS y aprovisionamiento automático.", skill: "Enfoque: Enlace de palabras de software (Deploy in / Build on)", challenges: "Requiere aprobación de evaluación bimestral" },
    6: { title: "Docker & Containerization", levels: "Semana 6 • B1 Locked", desc: "Vocabulario avanzado sobre despliegues en contenedores, imágenes inmutables y orquestadores Kubernetes.", skill: "Enfoque: Diptongos y terminaciones -er / -or bilingües", challenges: "Bloqueado" },
    7: { title: "CI/CD Automations", levels: "Semana 7 • B1 Locked", desc: "Sintaxis para describir automatizaciones de despliegue, pipelines bilingües e integración continua.", skill: "Enfoque: Ritmo de descripción técnica y velocidad", challenges: "Bloqueado" },
    8: { title: "Unit Testing & QA", levels: "Semana 8 • B1 Locked", desc: "Habilidades conversacionales en juntas de reporte de bugs, cobertura de pruebas unitarias y calidad.", skill: "Enfoque: Pronunciación de Testing y Assertion", challenges: "Bloqueado" },
    9: { title: "Backend Architecture", levels: "Semana 9 • B2 Locked", desc: "Análisis y debate en inglés sobre patrones de diseño de software monolíticos vs microservicios.", skill: "Enfoque: Reducción de acento y fluidez en debates", challenges: "Bloqueado" },
    10: { title: "Frontend Frameworks", levels: "Semana 10 • B2 Locked", desc: "Vocabulario de interfaces dinámicas, renderizado en servidor (SSR), hidratación y estados del cliente.", skill: "Enfoque: Énfasis en adjetivos compuestos técnicos", challenges: "Bloqueado" },
    11: { title: "Cybersecurity Protocol", levels: "Semana 11 • B2 Locked", desc: "Diálogos simulados de auditorías de vulnerabilidad bilingües, firewalls, tokens JWT y encriptación.", skill: "Enfoque: Consonantes fricativas y entonación formal", challenges: "Bloqueado" },
    12: { title: "System Final Audit", levels: "Semana 12 • B2 Locked", desc: "Evaluación final de fluidez, vocabulario técnico integral y proyecto práctico bilingüe de Little Tec.", skill: "Enfoque: Resumen y síntesis ejecutiva fluida", challenges: "Bloqueado" }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Dynamic Header with back button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('landing')}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
              🎓 Student Workspace <span className="text-xs bg-[#A8D301]/25 text-[#A8D301] border border-[#A8D301]/30 font-mono px-2 py-0.5 rounded-full">Level: B2</span>
            </h1>
            <p className="text-zinc-400 text-xs mt-1">Laboratorios interactivos de práctica diaria y visualizadores de Workbook.</p>
          </div>
        </div>
        
        {/* Student Stats preview */}
        <div className="flex items-center gap-4 bg-zinc-900/40 border border-zinc-800/80 px-4 py-2.5 rounded-2xl">
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold tracking-wider text-zinc-500">Progreso Global</div>
            <div className="text-sm font-black text-[#A8D301]">{stats.accuracy}% Precisión Promedio</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center text-brand-lime">
            <Award className="w-5 h-5 text-[#A8D301]" />
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* HEADER SUPERIOR (ELITE) - 4 HIGH HIERARCHY BUTTONS            */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-[#030303]/70 backdrop-blur-md border border-zinc-900 rounded-2xl p-3 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#A8D301]" />
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black">Herramientas Élite:</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 w-full sm:w-auto">
          {/* Libro Virtual A1 */}
          <button
            onClick={() => {
              setCatalogRole('student');
              setCurrentView('catalog');
            }}
            className="px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 text-brand-lime bg-[#167A00]/20 border border-brand-lime/30 hover:bg-brand-lime hover:text-black"
          >
            <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0" />
            <span>Libro Virtual A1</span>
          </button>

          {/* SafeZone AI */}
          <button
            onClick={() => setActiveTab(activeTab === 'safezone_ai' ? null : 'safezone_ai')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'safezone_ai' 
                ? 'bg-gradient-to-r from-[#A8D301] to-[#28E101] text-black shadow-[0_0_15px_rgba(168,211,1,0.3)]' 
                : 'text-brand-lime bg-[#167A00]/20 border border-brand-lime/30 hover:bg-brand-lime hover:text-black'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0" />
            <span>SafeZone AI</span>
          </button>

          {/* Mapa de Progreso */}
          <button
            onClick={() => setActiveTab(activeTab === 'progress_map' ? null : 'progress_map')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'progress_map' 
                ? 'bg-gradient-to-r from-[#A8D301] to-[#28E101] text-black shadow-[0_0_15px_rgba(168,211,1,0.3)]' 
                : 'text-brand-lime bg-[#167A00]/20 border border-brand-lime/30 hover:bg-brand-lime hover:text-black'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0" />
            <span>Mapa de Progreso</span>
          </button>

          {/* Tutor 3D/Speaking Lab */}
          <button
            onClick={() => setActiveTab(activeTab === 'tutor_3d' ? null : 'tutor_3d')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'tutor_3d' 
                ? 'bg-gradient-to-r from-[#A8D301] to-[#28E101] text-black shadow-[0_0_15px_rgba(168,211,1,0.3)]' 
                : 'text-brand-lime bg-[#167A00]/20 border border-brand-lime/30 hover:bg-brand-lime hover:text-black'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0" />
            <span>Tutor 3D/Speaking Lab</span>
          </button>

          {/* Hook de Venta: DESCUBRE LA CLAVE */}
          <div className="relative mt-2 sm:mt-0">
            {/* Tooltip / Label */}
            <span className="absolute -top-5.5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-brand-lime uppercase tracking-widest bg-black border border-brand-lime/40 rounded px-1.5 py-0.5 whitespace-nowrap animate-bounce shadow-lg">
              Ver Herramienta
            </span>
            <button
              onClick={() => setIsHookModalOpen(true)}
              className="px-4 py-2 bg-black/80 hover:bg-black border-2 border-brand-lime text-white hover:text-brand-lime font-black text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_0_15px_rgba(168,211,1,0.4)] hover:shadow-[0_0_25px_rgba(168,211,1,0.6)] hover:scale-105 active:scale-95 duration-200 group shrink-0 relative overflow-hidden"
            >
              {/* Animated shine line */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-lime/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <Brain className="w-3.5 h-3.5 text-brand-lime shrink-0 animate-pulse" />
              <span className="bg-gradient-to-r from-yellow-300 via-brand-lime to-emerald-400 bg-clip-text text-transparent group-hover:text-brand-lime">DESCUBRE LA CLAVE (Hook)</span>
            </button>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* TAB CONTENT SWITCHER                                          */}
      {/* ------------------------------------------------------------- */}
      <div className={activeTab ? "mb-12" : "mb-4"}>
        {activeTab === null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-8 text-center space-y-6 max-w-2xl mx-auto my-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="w-16 h-16 rounded-2xl bg-[#167A00]/10 border border-[#A8D301]/20 flex items-center justify-center mx-auto text-[#A8D301] shadow-[0_0_15px_rgba(168,211,1,0.1)]">
              <Bot className="w-8 h-8 animate-bounce" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-black">Portal de Conexión Activo</span>
              <h3 className="text-2xl font-black text-white tracking-tight">¡Bienvenido a tu Workspace Elite!</h3>
              <p className="text-zinc-400 text-xs max-w-md mx-auto leading-relaxed font-medium">
                Selecciona una herramienta interactiva en el panel superior para conectarte a los sistemas de tutoría bilingüe, consultar tus lecciones académicas o evaluar tu progreso en tiempo real.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto pt-2">
              <button 
                onClick={() => setActiveTab('tutor_3d')}
                className="p-3 bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-center group transition-all hover:border-[#A8D301]/40 cursor-pointer"
              >
                <Bot className="w-5 h-5 mx-auto mb-1.5 text-[#A8D301] group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-black text-zinc-300 block uppercase tracking-wide">Iniciar Tutor 3D</span>
              </button>
              <button 
                onClick={() => {
                  setCatalogRole('student');
                  setCurrentView('catalog');
                }}
                className="p-3 bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-center group transition-all hover:border-[#A8D301]/40 cursor-pointer"
              >
                <BookOpenCheck className="w-5 h-5 mx-auto mb-1.5 text-[#A8D301] group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-black text-zinc-300 block uppercase tracking-wide">Digital Workbook</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* TUTOR 3D / SPEAKING LAB TAB */}
        {activeTab === 'tutor_3d' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Top Back/Return Bar */}
            <div className="flex items-center justify-between px-2">
              <button
                onClick={() => setActiveTab(null)}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer font-bold uppercase"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al Portal de Conexión</span>
              </button>
              <span className="text-[10px] font-mono text-[#A8D301] font-bold">TUTOR INTERACTIVO EN VIVO</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-[#A8D301] animate-pulse" />
                  <h2 className="text-sm font-mono uppercase tracking-widest text-zinc-300 font-black">
                    Socio de IA y Tutoría 3D en Vivo
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#A8D301] bg-[#167A00]/20 border border-[#A8D301]/30 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3 text-yellow-400 animate-spin" />
                  <span>TECLINGO CORE v2.6 ACTIVE</span>
                </div>
              </div>
              <LittleTecCoreBlock />
            </div>
          </motion.div>
        )}

        {false && activeTab === 'virtual_book' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Top Back/Return Bar */}
            <div className="flex items-center justify-between px-2">
              <button
                onClick={() => setActiveTab(null)}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer font-bold uppercase"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al Portal de Conexión</span>
              </button>
              <span className="text-[10px] font-mono text-[#A8D301] font-bold">DIGITAL WORKBOOK ACADÉMICO</span>
            </div>

            {/* SECONDARY SECTION: Digital Workbook */}
            <div className="border border-zinc-900 bg-zinc-950/20 rounded-3xl p-6 space-y-6">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  <BookOpenCheck className="w-5 h-5 text-[#A8D301]" />
                  <span>Digital Workbook Académico</span>
                </h3>
                <p className="text-zinc-400 text-xs mt-1">Completa tus lecciones semanales en coordinación con la IA para desbloquear tus evaluaciones bilingües.</p>
              </div>

              <div className="grid lg:grid-cols-12 gap-8">
                {/* Left Column: Workbook Navigator */}
                <div className="lg:col-span-4 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-5 shadow-2xl flex flex-col h-fit">
                  <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-zinc-900">
                    <BookOpenCheck className="w-5 h-5 text-[#A8D301]" />
                    <h2 className="text-sm font-black uppercase tracking-wider text-white">Digital Workbook</h2>
                  </div>
                  
                  <p className="text-xs text-zinc-400 mb-4">Selecciona una semana de planificación pedagógica para cargar las lecciones interactivas asociadas:</p>

                  <div className="grid grid-cols-4 gap-2">
                    {workbookWeeks.map((week) => (
                      <button
                        key={week}
                        onClick={() => {
                          setSelectedWeek(week);
                          setCurrentLessonIndex(0);
                        }}
                        className={`py-3 rounded-xl border text-xs font-mono font-bold transition-all flex flex-col items-center justify-center gap-0.5 ${
                          selectedWeek === week
                            ? 'bg-gradient-to-br from-[#A8D301] to-[#28E101] text-black border-transparent shadow-[0_0_12px_rgba(168,211,1,0.25)]'
                            : 'bg-zinc-900/60 hover:bg-zinc-850 text-zinc-300 border-zinc-800/60'
                        }`}
                      >
                        <span>W{week}</span>
                        <span className={`text-[8px] font-sans ${selectedWeek === week ? 'text-black/80' : 'text-zinc-500'}`}>
                          {week <= 4 ? 'A1-A2' : week <= 8 ? 'B1' : 'B2'}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 p-3.5 bg-[#A8D301]/5 border border-[#A8D301]/10 rounded-2xl">
                    <div className="flex items-center gap-2 text-xs font-black text-[#A8D301] mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Siguiente Objetivo Académico</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-relaxed">
                      Completa las {lessons.length} lecciones interactivas de la Semana {selectedWeek} para habilitar tu evaluación bimestral de fluidez.
                    </p>
                  </div>
                </div>

                {/* Right Column: Active Lesson Player */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lime/5 rounded-full blur-2xl pointer-events-none" />
                    
                    {/* Player Header */}
                    <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-zinc-900">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#A8D301]">
                          <Headphones className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-500">Lección {currentLessonIndex + 1} de {lessons.length}</span>
                          <h3 className="text-base font-black text-white">{lessons[currentLessonIndex].title}</h3>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold bg-zinc-900 text-zinc-400 px-2.5 py-1 rounded-full border border-zinc-800">
                        Semana {selectedWeek}
                      </span>
                    </div>

                    {/* Target Interactive Card */}
                    <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-6 relative overflow-hidden group">
                      <div className="space-y-4">
                        <div>
                          <div className="text-[9px] font-mono text-[#A8D301] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301] animate-pulse" />
                            English Phrase (Pronunciation Target)
                          </div>
                          <p className="text-xl md:text-2xl font-black text-white tracking-tight leading-snug">
                            "{lessons[currentLessonIndex].target}"
                          </p>
                        </div>

                        <div>
                          <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider mb-1">
                            Traducción al Español
                          </div>
                          <p className="text-sm text-zinc-300 font-medium">
                            {lessons[currentLessonIndex].translation}
                          </p>
                        </div>
                      </div>

                      {/* Text-to-speech Trigger */}
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          onClick={() => handlePlayAudio(lessons[currentLessonIndex].target)}
                          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                            isPlaying 
                              ? 'bg-[#A8D301]/25 text-[#A8D301] border border-[#A8D301]/40 shadow-[0_0_15px_rgba(168,211,1,0.1)]' 
                              : 'bg-white text-black hover:bg-zinc-200 shadow-lg'
                          }`}
                        >
                          <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
                          <span>{isPlaying ? "Escuchando..." : "Reproducir Audio"}</span>
                        </button>
                        
                        <button
                          onClick={() => setCurrentView('ai-tools')}
                          className="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-zinc-900 hover:bg-zinc-800 text-[#A8D301] border border-[#A8D301]/20 hover:border-[#A8D301]/40 flex items-center gap-2 cursor-pointer transition-all"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>Evaluar Pronunciación en AI Lab</span>
                        </button>
                      </div>
                    </div>

                    {/* Micro-Learning Tip */}
                    <div className="mt-6 p-4 bg-zinc-900/20 border border-zinc-800/50 rounded-2xl">
                      <div className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded bg-[#167A00]/20 flex items-center justify-center text-[#A8D301] shrink-0 mt-0.5">
                          <Compass className="w-3 h-3" />
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold text-zinc-200">Little Tec Academic Tip:</h4>
                          <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                            {lessons[currentLessonIndex].tips}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Navigation inside lesson array */}
                    <div className="flex items-center justify-between gap-4 mt-8 pt-4 border-t border-zinc-900">
                      <button
                        disabled={currentLessonIndex === 0}
                        onClick={() => setCurrentLessonIndex(prev => prev - 1)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-300 transition-all cursor-pointer"
                      >
                        Anterior
                      </button>
                      
                      <div className="text-xs text-zinc-500 font-mono">
                        {currentLessonIndex + 1} / {lessons.length}
                      </div>

                      <button
                        disabled={currentLessonIndex === lessons.length - 1}
                        onClick={() => setCurrentLessonIndex(prev => prev + 1)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-300 transition-all cursor-pointer"
                      >
                        Siguiente
                      </button>
                    </div>
                  </div>
                  
                  {/* Quick Access to other Student tools */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-5 bg-zinc-950/40 border border-zinc-900 rounded-3xl flex items-center justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">AI Listening Lab</h4>
                        <p className="text-[10px] text-zinc-400">Practica dictados en 3 niveles secuenciales con retroalimentación en tiempo real.</p>
                      </div>
                      <button 
                        onClick={() => setCurrentView('ai-tools')}
                        className="p-3 bg-zinc-900 hover:bg-zinc-850 rounded-2xl text-[#A8D301] border border-zinc-800 hover:border-brand-lime/40 transition-all cursor-pointer shrink-0"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="p-5 bg-zinc-950/40 border border-zinc-900 rounded-3xl flex items-center justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">Muro de Logros</h4>
                        <p className="text-[10px] text-zinc-400">Revisa tus insignias de pronunciación y tu contribución ecológica en CO2.</p>
                      </div>
                      <button 
                        onClick={() => setCurrentView('achievements')}
                        className="p-3 bg-zinc-900 hover:bg-zinc-850 rounded-2xl text-[#A8D301] border border-zinc-800 hover:border-brand-lime/40 transition-all cursor-pointer shrink-0"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SAFEZONE AI TAB */}
        {activeTab === 'safezone_ai' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {hasEnteredSafeZone ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between px-2">
                  <button
                    onClick={() => setHasEnteredSafeZone(false)}
                    className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer font-bold uppercase"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver al Portal de Conexión</span>
                  </button>
                  <span className="text-[10px] font-mono text-emerald-500">CABINA DE DIÁLOGO PRIVADA #SZ-09</span>
                </div>
                <SafeZoneCockpit />
              </div>
            ) : (
              <div className="space-y-4">
                {/* Top Back/Return Bar */}
                <div className="flex items-center justify-between px-2">
                  <button
                    onClick={() => setActiveTab(null)}
                    className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer font-bold uppercase"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver al Portal de Conexión</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#A8D301] font-bold">SAFEZONE AI PORTAL</span>
                </div>
                <SafeZonePortalBridge onEnterSafeZone={() => setHasEnteredSafeZone(true)} />
              </div>
            )}
          </motion.div>
        )}

        {/* MAPA DE PROGRESO TAB */}
        {activeTab === 'progress_map' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Top Back/Return Bar */}
            <div className="flex items-center justify-between px-2">
              <button
                onClick={() => setActiveTab(null)}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer font-bold uppercase"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al Portal de Conexión</span>
              </button>
              <span className="text-[10px] font-mono text-[#A8D301] font-bold">MAPA DE PROGRESO DE FLUIDEZ</span>
            </div>

            {/* Progress Metrics Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-lime/10 border border-brand-lime/25 flex items-center justify-center text-brand-lime">
                  <Sparkles className="w-5 h-5 text-brand-lime" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-zinc-500 block">Nivel MCER Estimado</span>
                  <span className="text-sm font-black text-white">B2 • Upper Intermediate</span>
                </div>
              </div>

              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-zinc-500 block">Fluidez Auditiva Promedio</span>
                  <span className="text-sm font-black text-white">84% de Rendimiento</span>
                </div>
              </div>

              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-500">
                  <Flame className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-zinc-500 block">Multiplicador de Racha</span>
                  <span className="text-sm font-black text-white">🔥 1.5x XP Boost Activo</span>
                </div>
              </div>
            </div>

            {/* Visual Node Timeline Map */}
            <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-x-0 top-1/2 h-[3px] bg-zinc-900 -translate-y-1/2 z-0 hidden md:block" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-8">
                  <div>
                    <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest block">RUTA DE APRENDIZAJE CRÍTICA</span>
                    <h3 className="text-base font-black text-white">Semestre de Especialización en Inglés Técnico</h3>
                  </div>
                  <span className="text-[10px] font-mono bg-[#A8D301]/10 text-[#A8D301] border border-[#A8D301]/30 rounded-full px-2.5 py-1">
                    Semana 3 Activa
                  </span>
                </div>

                {/* Horizontal Scrolling Roadmap on mobile, Grid on desktop */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-6 relative">
                  {workbookWeeks.map((week) => {
                    const isCompleted = week < 3;
                    const isActive = week === 3;
                    const isLocked = week > 3;

                    return (
                      <button
                        key={week}
                        onClick={() => setSelectedRoadmapWeek(week)}
                        className={`flex flex-col items-center gap-3 relative group transition-transform hover:scale-105 cursor-pointer focus:outline-none`}
                      >
                        {/* Node Bubble */}
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all relative z-10 ${
                          isCompleted 
                            ? 'bg-emerald-950 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                            : isActive 
                            ? 'bg-black border-[#A8D301] text-[#A8D301] shadow-[0_0_20px_rgba(168,211,1,0.4)] animate-pulse'
                            : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-600'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : isLocked ? (
                            <Lock className="w-4 h-4" />
                          ) : (
                            <span className="text-xs font-mono font-black">{week}</span>
                          )}

                          {/* Level Sub-tag */}
                          <div className="absolute -top-3 scale-75 text-[8px] font-mono px-1 py-0.2 bg-zinc-900 text-zinc-500 border border-zinc-800 rounded">
                            {week <= 4 ? 'A1' : week <= 8 ? 'B1' : 'B2'}
                          </div>
                        </div>

                        <div className="text-center">
                          <span className={`text-[10px] font-mono block ${isActive ? 'text-[#A8D301] font-black' : isCompleted ? 'text-zinc-400 font-bold' : 'text-zinc-600'}`}>
                            Semana {week}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Selected Week Curriculum Detail Section */}
            {roadmapWeekDetails[selectedRoadmapWeek] && (
              <motion.div
                key={selectedRoadmapWeek}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-black border border-zinc-900 rounded-3xl p-6 shadow-2xl grid md:grid-cols-3 gap-6"
              >
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono bg-zinc-900 text-zinc-500 border border-zinc-800 rounded px-2 py-0.5">
                      {roadmapWeekDetails[selectedRoadmapWeek].levels}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301]" />
                    <h4 className="text-lg font-black text-white">{roadmapWeekDetails[selectedRoadmapWeek].title}</h4>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {roadmapWeekDetails[selectedRoadmapWeek].desc}
                  </p>
                  
                  <div className="p-3.5 bg-zinc-950 rounded-2xl border border-zinc-900/60 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#167A00]/25 flex items-center justify-center text-brand-lime shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono uppercase text-zinc-500 block">Sintaxis Clave de Aprendizaje</span>
                      <span className="text-[11px] font-mono text-zinc-300 font-bold">
                        {roadmapWeekDetails[selectedRoadmapWeek].skill}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono uppercase text-zinc-500 block">Estado de Aprobación</span>
                    <div className="flex items-center gap-2">
                      {selectedRoadmapWeek < 3 ? (
                        <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold bg-emerald-500/10 border border-emerald-500/20 rounded px-2 py-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Módulo Completado</span>
                        </div>
                      ) : selectedRoadmapWeek === 3 ? (
                        <div className="flex items-center gap-1 text-[#A8D301] text-xs font-bold bg-[#A8D301]/10 border border-[#A8D301]/20 rounded px-2 py-0.5">
                          <Activity className="w-3.5 h-3.5 animate-pulse" />
                          <span>Cursando Actualmente</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-zinc-600 text-xs font-bold bg-zinc-950 border border-zinc-900 rounded px-2 py-0.5">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Bloqueado</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-zinc-900/80">
                    <span className="text-[9px] font-mono uppercase text-zinc-500 block">Evidencia Lograda:</span>
                    <p className="text-[11.5px] font-bold text-zinc-300 mt-1">
                      {roadmapWeekDetails[selectedRoadmapWeek].challenges}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* BANDA DE ECOSISTEMA COMPLEMENTARIO (SCROLL MANUAL / FLUIDO)  */}
      {/* ------------------------------------------------------------- */}
      <div className="mt-12 space-y-3">
        {/* Style tag to hide scrollbars cleanly */}
        <style dangerouslySetInnerHTML={{__html: `
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}} />

        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#A8D301]" />
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-300">Ecosistema Complementario</span>
          </div>
          <span className="text-[8px] font-mono text-zinc-600 uppercase">Módulos de Apoyo • 12 Herramientas</span>
        </div>

        <div className="w-full bg-black border-y border-zinc-900/60 py-4 relative group/scroll overflow-hidden">
          {/* Left fading overlay */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black via-black/70 to-transparent z-10 pointer-events-none" />
          
          {/* Right fading overlay */}
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black via-black/70 to-transparent z-10 pointer-events-none" />

          {/* Left Arrow Button */}
          {showLeftArrow && (
            <button
              onClick={scrollLeft}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/75 border border-zinc-800 backdrop-blur-md flex items-center justify-center text-[#A8D301] hover:text-white transition-all shadow-[0_0_15px_rgba(168,211,1,0.25)] hover:shadow-[0_0_25px_rgba(168,211,1,0.45)] active:scale-95 cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* Right Arrow Button */}
          {showRightArrow && (
            <button
              onClick={scrollRight}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/75 border border-zinc-800 backdrop-blur-md flex items-center justify-center text-[#A8D301] hover:text-white transition-all shadow-[0_0_15px_rgba(168,211,1,0.25)] hover:shadow-[0_0_25px_rgba(168,211,1,0.45)] active:scale-95 cursor-pointer"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          {/* Scrollable container */}
          <div 
            ref={ecosystemScrollRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchMove={handleTouchMove}
            onMouseEnter={() => {
              isPausedRef.current = true;
              if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
            }}
            className="overflow-x-auto flex gap-4 px-12 no-scrollbar scroll-smooth cursor-grab active:cursor-grabbing select-none"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {/* Render tools 3 times for a perfect infinite looping slider */}
            {[...studentEcosystemTools, ...studentEcosystemTools, ...studentEcosystemTools].map((tool, idx) => (
              <button
                key={`${tool.id}-${idx}`}
                onClick={() => {
                  if (dragMoved.current) return;
                  setSelectedEcosystemTool(tool);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-950 border border-zinc-900 hover:border-[#A8D301] hover:shadow-[0_0_10px_rgba(168,211,1,0.15)] rounded-xl text-zinc-400 hover:text-brand-lime text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 group"
              >
                {getIconComponent(tool.icon)}
                <span>{tool.name}</span>
                <span className="text-[8px] font-mono text-[#A8D301]/70 group-hover:text-brand-lime uppercase">
                  {tool.category.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* GLASSMORPHISM INTERACTIVE STATUS MODAL                         */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedEcosystemTool && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
            {selectedEcosystemTool.id === 'skills_pdp' ? (
              <motion.div
                key="skills-pdp-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#02040a]/95 border-2 border-zinc-800 rounded-3xl p-5 md:p-7 w-full max-w-5xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left"
              >
                {/* Top ambient accent glow */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8D301] to-transparent" />

                {/* Top bar with close button */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono font-bold text-[#A8D301] uppercase tracking-widest">
                    ⚡ LABORATORIO DE IA • PERSONAL DEVELOPMENT PLAN
                  </span>
                  <button
                    onClick={() => setSelectedEcosystemTool(null)}
                    className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-all cursor-pointer group"
                  >
                    <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                  </button>
                </div>

                {/* 1. Banner de Identidad Superior (Header Card) */}
                <div className="bg-[#050b14] border border-[#1e293b]/60 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row items-center gap-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#A8D301]/5 rounded-full blur-3xl pointer-events-none" />
                  
                  {/* Left: profile picture inside a neon ring */}
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#A8D301] shadow-[0_0_15px_rgba(168,211,1,0.5)] bg-zinc-950 flex items-center justify-center p-0.5">
                      <img 
                        src={aiTutorRobot} 
                        alt="Student Avatar" 
                        className="w-full h-full rounded-full object-cover grayscale brightness-95" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Badge rayo in bottom right corner */}
                    <div className="absolute -bottom-1 -right-1 bg-[#A8D301] text-black w-5 h-5 rounded-full flex items-center justify-center shadow-md border border-black">
                      <Zap className="w-3 h-3 fill-black text-black" />
                    </div>
                  </div>

                  {/* Center/Right Info */}
                  <div className="text-center sm:text-left flex-1">
                    <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-none font-sans uppercase">
                      ALUMNO_01: {fullName.toUpperCase()}
                    </h2>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-2 font-mono text-[9.5px]">
                      <span className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 font-bold uppercase tracking-wider">
                        ID: ROD-2026-STU01
                      </span>
                      <span className="px-3 py-1 bg-[#A8D301]/10 border border-[#A8D301]/20 rounded-full text-[#A8D301] font-black uppercase tracking-wider">
                        NIVEL ACTUAL: A1 (BEGINNER)
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left Column: MONITOR DE 5 SKILLS (lg:col-span-5) */}
                  <div className="lg:col-span-5 p-5 bg-[#03060c] border border-[#1e293b]/60 rounded-2xl flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      {/* Title block */}
                      <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
                        <Activity className="w-4 h-4 text-[#A8D301]" />
                        <h3 className="text-xs font-mono font-black text-white tracking-widest uppercase">
                          📈 MONITOR DE 5 SKILLS
                        </h3>
                      </div>

                      {/* 5 Progress bars */}
                      <div className="space-y-4">
                        {/* WRITING: 66% cian */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[9px] font-bold text-zinc-400">
                            <span>WRITING</span>
                            <span className="text-[#22D3EE] font-black">66%</span>
                          </div>
                          <div className="w-full bg-zinc-900/60 h-2 rounded-full overflow-hidden p-[1px] border border-zinc-850">
                            <div className="bg-[#22D3EE] h-full rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" style={{ width: '66%' }} />
                          </div>
                        </div>

                        {/* LISTENING: 80% morado */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[9px] font-bold text-zinc-400">
                            <span>LISTENING</span>
                            <span className="text-[#A855F7] font-black">80%</span>
                          </div>
                          <div className="w-full bg-zinc-900/60 h-2 rounded-full overflow-hidden p-[1px] border border-zinc-850">
                            <div className="bg-[#A855F7] h-full rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" style={{ width: '80%' }} />
                          </div>
                        </div>

                        {/* READING: 70% naranja */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[9px] font-bold text-zinc-400">
                            <span>READING</span>
                            <span className="text-[#F97316] font-black">70%</span>
                          </div>
                          <div className="w-full bg-zinc-900/60 h-2 rounded-full overflow-hidden p-[1px] border border-zinc-850">
                            <div className="bg-[#F97316] h-full rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" style={{ width: '70%' }} />
                          </div>
                        </div>

                        {/* GRAMMAR: 55% rojo */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[9px] font-bold text-zinc-400">
                            <span>GRAMMAR</span>
                            <span className="text-[#EF4444] font-black">55%</span>
                          </div>
                          <div className="w-full bg-zinc-900/60 h-2 rounded-full overflow-hidden p-[1px] border border-zinc-850">
                            <div className="bg-[#EF4444] h-full rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" style={{ width: '55%' }} />
                          </div>
                        </div>

                        {/* SPEAKING: 90% verde neón */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[9px] font-bold text-zinc-400">
                            <span>SPEAKING</span>
                            <span className="text-[#A8D301] font-black">90%</span>
                          </div>
                          <div className="w-full bg-zinc-900/60 h-2 rounded-full overflow-hidden p-[1px] border border-zinc-850">
                            <div className="bg-[#A8D301] h-full rounded-full shadow-[0_0_10px_rgba(168,211,1,0.5)]" style={{ width: '90%' }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Diagnostic Box at bottom of left col */}
                    <div className="p-4 bg-zinc-950/80 border border-zinc-900 rounded-xl">
                      <p className="text-[10px] font-mono text-zinc-400 text-center leading-relaxed">
                        TU DOMINIO PROMEDIO ES DE <span className="text-[#A8D301] font-black">72%</span>. ENFÓCATE EN <span className="text-[#EF4444] font-black">GRAMÁTICA</span> PARA SUBIR AL NIVEL A2.
                      </p>
                    </div>
                  </div>

                  {/* Right Column: ECOSISTEMA AI ALUMNO (lg:col-span-7) */}
                  <div className="lg:col-span-7 p-5 bg-[#03060c] border border-[#1e293b]/60 rounded-2xl flex flex-col justify-between space-y-4">
                    
                    {/* Title with completed badge */}
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#A8D301]" />
                        <h3 className="text-xs font-mono font-black text-white tracking-widest uppercase">
                          🧩 ECOSISTEMA AI ALUMNO
                        </h3>
                      </div>
                      <span className="px-2.5 py-0.5 bg-emerald-950/60 border border-emerald-900 rounded-full font-mono text-[7px] font-bold text-emerald-400 uppercase tracking-widest">
                        🟢 UPDATE 2026.4 - COMPLETADO
                      </span>
                    </div>

                    {/* Catálogo de Aplicaciones Grid */}
                    <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1">
                      
                      {/* 1. PROTOCOLO DE AVATAR DE LA IA (Ancho Completo) */}
                      <div className="p-4 bg-gradient-to-r from-zinc-950 to-[#041221] border border-zinc-850 rounded-xl flex items-center justify-between gap-4 group/avatar relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-[#A8D301]/5 rounded-full blur-3xl pointer-events-none" />
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center justify-center text-[#A8D301] shrink-0">
                            <Bot className="w-5 h-5" />
                          </div>
                          <div className="text-left">
                            <span className="px-1.5 py-0.5 bg-cyan-950/50 border border-cyan-900 text-cyan-300 font-mono text-[6px] font-black rounded tracking-widest uppercase block w-fit mb-1">SYSTEM IDENTITY TRIGGER</span>
                            <h4 className="text-xs font-black font-mono text-white uppercase tracking-wide">
                              PROTOCOLO DE AVATAR DE LA IA
                            </h4>
                            <p className="text-[9px] text-zinc-500 font-sans mt-0.5 leading-snug">
                              Modelos adaptativos: Onboarding, Clase Teórica, Conversación Guiada y Asistencia Directa sincronizados al PDF.
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedEcosystemTool(null);
                            setActiveTab('tutor_3d');
                          }}
                          className="px-3.5 py-2 bg-[#A8D301] hover:bg-brand-lime text-black font-black font-mono text-[9px] rounded-xl uppercase tracking-wider transition-all hover:scale-105 shrink-0 shadow-[0_0_15px_rgba(168,211,1,0.25)] cursor-pointer"
                        >
                          PROBAR AVATAR
                        </button>
                      </div>

                      {/* Fila Central: 2 Columns */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* CARD 1: THE BRIDGE */}
                        <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col justify-between items-center text-center gap-3 relative group/card">
                          <div className="w-8 h-8 rounded-full bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-cyan-400">
                            <Waves className="w-4 h-4 animate-pulse" />
                          </div>
                          <div className="space-y-0.5">
                            <h5 className="text-xs font-black font-mono text-white uppercase tracking-wide">THE BRIDGE</h5>
                            <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                              INMERSIÓN IA & PRONUNCIACIÓN
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedEcosystemTool(null);
                              setActiveTab('safezone_ai');
                            }}
                            className="w-full py-1.5 bg-transparent hover:bg-[#A8D301] hover:text-black border border-[#A8D301] text-[#A8D301] font-black font-mono text-[9px] rounded-lg uppercase tracking-wider transition-all cursor-pointer"
                          >
                            VAMOS AHORA
                          </button>
                        </div>

                        {/* CARD 2: DALLAS VIP ACCESS (Locked but clickable to view modal) */}
                        <div 
                          onClick={() => setShowDallasModal(true)}
                          className="p-4 bg-zinc-950/40 border border-zinc-900/40 hover:border-yellow-500/30 rounded-xl flex flex-col justify-between items-center text-center gap-3 relative overflow-hidden group/locked cursor-pointer transition-all hover:scale-[1.03]"
                        >
                          <div className="absolute top-2 right-2 text-yellow-500/80 bg-yellow-950/30 p-1 border border-yellow-900/30 rounded-lg">
                            <Lock className="w-3.5 h-3.5" />
                          </div>
                          <div className="w-8 h-8 rounded-full bg-zinc-900/60 border border-zinc-900 flex items-center justify-center text-zinc-600 group-hover/locked:text-yellow-500 transition-colors">
                            <Cpu className="w-4 h-4" />
                          </div>
                          <div className="space-y-0.5">
                            <h5 className="text-xs font-black font-mono text-zinc-500 group-hover/locked:text-zinc-300 uppercase tracking-wide transition-colors">DALLAS VIP ACCESS</h5>
                            <p className="text-[8px] font-mono text-zinc-600 group-hover/locked:text-yellow-500/80 uppercase tracking-widest transition-colors">
                              SOLO PARA ÉLITE 50%
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowDallasModal(true);
                            }}
                            className="w-full py-1.5 bg-zinc-900/40 hover:bg-zinc-850/60 border border-zinc-900/60 text-zinc-600 group-hover/locked:text-white font-black font-mono text-[9px] rounded-lg uppercase tracking-wider transition-all cursor-pointer"
                          >
                            VER REQUISITOS
                          </button>
                        </div>
                      </div>

                      {/* Fila Inferior: 2 Columns */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* CARD 3: TEST MAKER with top purple glow */}
                        <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col justify-between items-center text-center gap-3 relative overflow-hidden group/test border-t-2 border-t-[#A855F7]">
                          <div className="w-8 h-8 rounded-full bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-[#A855F7]">
                            <ClipboardList className="w-4 h-4" />
                          </div>
                          <div className="space-y-0.5">
                            <h5 className="text-xs font-black font-mono text-white uppercase tracking-wide">TEST MAKER</h5>
                            <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                              EVALUACIÓN ADAPTATIVA IA
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedEcosystemTool(null);
                              setActiveTab('virtual_book');
                            }}
                            className="w-full py-1.5 bg-transparent hover:bg-[#A855F7] hover:text-white border border-[#A855F7] text-[#A855F7] font-black font-mono text-[9px] rounded-lg uppercase tracking-wider transition-all cursor-pointer"
                          >
                            VAMOS AHORA
                          </button>
                        </div>

                        {/* CARD 4: AI TUTOR */}
                        <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col justify-between items-center text-center gap-3 relative group/tutor">
                          <div className="w-8 h-8 rounded-full bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-emerald-400">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <div className="space-y-0.5">
                            <h5 className="text-xs font-black font-mono text-white uppercase tracking-wide">AI TUTOR</h5>
                            <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                              APOYO PEDAGÓGICO 24/7
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedEcosystemTool(null);
                              setActiveTab('tutor_3d');
                            }}
                            className="w-full py-1.5 bg-transparent hover:bg-emerald-500 hover:text-black border border-emerald-500/80 text-emerald-400 font-black font-mono text-[9px] rounded-lg uppercase tracking-wider transition-all cursor-pointer"
                          >
                            VAMOS AHORA
                          </button>
                        </div>
                      </div>

                      {/* Fila de Micro-Módulos: 3 Columns at the base */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                        {/* Micro-Card 1: LISTENING LAB */}
                        <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col justify-between items-center text-center gap-2">
                          <Headphones className="w-4 h-4 text-orange-400" />
                          <span className="text-[8px] font-mono font-black text-white uppercase tracking-wide">LISTENING LAB</span>
                          <button
                            onClick={() => {
                              setSelectedEcosystemTool(null);
                              setActiveTab('safezone_ai');
                            }}
                            className="w-full py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-orange-400 hover:text-white font-mono text-[7.5px] font-bold rounded uppercase tracking-wider cursor-pointer"
                          >
                            VAMOS AHORA
                          </button>
                        </div>

                        {/* Micro-Card 2: GRAMMAR FIXER */}
                        <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col justify-between items-center text-center gap-2">
                          <Activity className="w-4 h-4 text-[#22D3EE]" />
                          <span className="text-[8px] font-mono font-black text-white uppercase tracking-wide">GRAMMAR FIXER</span>
                          <button
                            onClick={() => {
                              setSelectedEcosystemTool(null);
                              setActiveTab('virtual_book');
                            }}
                            className="w-full py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-cyan-400 hover:text-white font-mono text-[7.5px] font-bold rounded uppercase tracking-wider cursor-pointer"
                          >
                            VAMOS AHORA
                          </button>
                        </div>

                        {/* Micro-Card 3: EXTRACURRICULAR (click opens config stacked card modal immediately) */}
                        <div className="p-3 bg-zinc-950/55 border border-zinc-900/50 rounded-xl flex flex-col justify-between items-center text-center gap-2 relative">
                          <Compass className="w-4 h-4 text-amber-500/80" />
                          <span className="text-[8px] font-mono font-black text-zinc-500 uppercase tracking-wide">EXTRACURRICULAR</span>
                          <button
                            onClick={() => {
                              // Trigger the config stacked card modal immediately as per user instructions
                              setSelectedEcosystemTool(studentEcosystemTools.find(t => t.id === 'config') || studentEcosystemTools[2]);
                            }}
                            className="w-full py-1 bg-[#A8D301]/10 hover:bg-[#A8D301]/20 border border-[#A8D301]/25 text-[#A8D301] font-mono text-[7.5px] font-bold rounded uppercase tracking-wider cursor-pointer"
                          >
                            PRÓXIMAMENTE
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

              </motion.div>
            ) : selectedEcosystemTool.id === 'group' ? (
              <motion.div
                key="group-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#030303]/95 border-2 border-zinc-800 rounded-3xl p-6 md:p-8 w-full max-w-4xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left"
              >
                {/* Top ambient accent glow */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8D301] to-transparent" />
                
                {/* Header */}
                <div className="flex items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#A8D301]">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-brand-lime uppercase tracking-widest font-black block">COMUNIDAD INMERSIVA</span>
                      <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-none mt-0.5">
                        MI GRUPO: B1-DALLAS
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Integrantes total badge */}
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-950 border border-zinc-850 rounded-full font-mono text-[10px] text-zinc-300">
                      <Users className="w-3.5 h-3.5 text-[#A8D301]" />
                      <span>24 INTEGRANTES TOTALES</span>
                    </div>

                    <button
                      onClick={() => setSelectedEcosystemTool(null)}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer group"
                    >
                      <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Content columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left Column: Team Directory */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">DIRECTORIO DE COMPAÑEROS ACTIVOS</span>
                      <span className="text-[9px] font-mono text-brand-lime uppercase tracking-wider block">ONLINE AHORA</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {[
                        { name: 'JUAN PÉREZ', level: 'A1', streak: '12 DÍAS', online: true, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80' },
                        { name: 'MARIA GARCIA', level: 'A1', streak: '8 DÍAS', online: false, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
                        { name: 'LUIS MARTINEZ', level: 'A1', streak: '21 DÍAS', online: true, avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80' },
                        { name: 'ANA SÁNCHEZ', level: 'A1', streak: '5 DÍAS', online: true, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
                        { name: 'PEDRO RODRIGUEZ', level: 'A1', streak: '15 DÍAS', online: false, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
                        { name: 'SOFIA LÓPEZ', level: 'A1', streak: '3 DÍAS', online: true, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80' },
                      ].map((member, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-900 rounded-2xl hover:border-brand-lime/30 hover:shadow-[0_0_15px_rgba(168,211,1,0.05)] transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            {/* Avatar with connection state dot */}
                            <div className="relative">
                              <img 
                                src={member.avatar} 
                                alt={member.name} 
                                className="w-11 h-11 rounded-full object-cover border border-zinc-800"
                                referrerPolicy="no-referrer"
                              />
                              <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-black ${member.online ? 'bg-brand-lime animate-pulse' : 'bg-zinc-600'}`} />
                            </div>

                            <div className="space-y-0.5">
                              <h4 className="text-xs font-black text-white tracking-wide">{member.name}</h4>
                              <div className="flex items-center gap-2">
                                <span className="px-1.5 py-0.5 bg-[#A8D301]/10 text-[#A8D301] text-[8px] font-mono font-black rounded border border-[#A8D301]/25">
                                  {member.level}
                                </span>
                                <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-0.5">
                                  🔥 <span className="text-amber-400 font-bold">{member.streak}</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Interactive chat bubble button */}
                          <button 
                            className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-850 text-zinc-400 hover:text-[#A8D301] transition-colors cursor-pointer"
                            onClick={() => {
                              alert(`Iniciando canal de comunicación directo con ${member.name}...`);
                            }}
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Collective Status & Gamification */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                    
                    {/* Performance panel */}
                    <div className="p-5 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">Métricas de Cohesión</span>
                        <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-brand-lime" />
                          ESTATUS COLECTIVO
                        </h4>
                      </div>

                      {/* Performance rating box */}
                      <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-xl text-center space-y-1">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">RITMO DEL GRUPO</span>
                        <div className="text-3xl font-black text-brand-lime leading-none">84%</div>
                        <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider">EFICACIA PROMEDIO</span>
                      </div>

                      {/* Monthly challenges */}
                      <div className="space-y-2.5">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">METAS DEL MES:</span>
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center p-2.5 bg-zinc-900/40 border border-zinc-900 rounded-lg">
                            <span className="text-xs font-mono text-zinc-300 font-bold">WRITING CHALLENGE</span>
                            <span className="px-2 py-0.5 bg-brand-lime/10 border border-brand-lime/30 rounded text-brand-lime font-mono text-[8px] font-black uppercase">DONE</span>
                          </div>
                          <div className="flex justify-between items-center p-2.5 bg-zinc-900/40 border border-zinc-900 rounded-lg">
                            <span className="text-xs font-mono text-zinc-300 font-bold">LISTENING MARATHON</span>
                            <span className="px-2 py-0.5 bg-zinc-850 border border-zinc-800 rounded text-zinc-400 font-mono text-[8px] font-black uppercase">IN PROGRESS</span>
                          </div>
                        </div>
                      </div>

                      {/* Button CTA */}
                      <button 
                        onClick={() => {
                          alert("Cargando ranking del Dallas B1 Group...");
                        }}
                        className="w-full py-2.5 bg-transparent hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white font-mono text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <span>VER LEADERBOARD</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#A8D301]" />
                      </button>
                    </div>

                    {/* Next Group Activity Highlight Box */}
                    <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-2.5 text-left">
                      <div className="flex items-center gap-2 text-brand-lime">
                        <Zap className="w-4 h-4 text-brand-lime animate-pulse" />
                        <span className="text-xs font-black uppercase tracking-wider">PRÓXIMA ACTIVIDAD</span>
                      </div>
                      <p className="text-[11px] text-zinc-300 leading-relaxed font-medium">
                        Mañana tendremos la sesión de "The Bridge" grupal. Prepárate con tu QR institucional.
                      </p>
                      <div className="font-mono text-[10px] text-cyan-400 uppercase font-black tracking-wider bg-cyan-950/20 border border-cyan-900/30 px-3 py-1.5 rounded-lg inline-block">
                        08:00 AM - LAB 4-A
                      </div>
                    </div>

                  </div>

                </div>

              </motion.div>
            ) : selectedEcosystemTool.id === 'tasks' ? (
              <motion.div
                key="tasks-exams-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#030303]/95 border-2 border-zinc-800 rounded-3xl p-6 md:p-8 w-full max-w-4xl shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left"
              >
                {/* Top ambient accent glow */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-black text-brand-lime tracking-wider uppercase block">
                      CONTROL DE RESPONSABILIDAD
                    </span>
                    <h2 className="text-2xl font-black text-white tracking-tight mt-0.5 uppercase">
                      TAREAS Y EVALUACIONES
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Active tasks badge */}
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-950 border border-zinc-850 rounded-full font-mono text-[10px] text-amber-400 font-bold">
                      <span>⚠️ 3 TAREAS PENDIENTES ESTA SEMANA</span>
                    </div>

                    <button
                      onClick={() => setSelectedEcosystemTool(null)}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer group"
                    >
                      <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Toast Notification */}
                <AnimatePresence>
                  {tasksToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="absolute top-4 inset-x-0 mx-auto w-fit z-50 bg-[#A8D301] text-black font-mono font-bold text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-black animate-bounce" />
                      <span>{tasksToast}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Main section: Active Evaluation card */}
                <div className="bg-zinc-950/65 border border-zinc-900 rounded-2xl p-5 md:p-6 mb-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                  {/* Subtle ambient blur light on card */}
                  <div className="absolute -right-20 -top-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex flex-col md:flex-row items-center gap-5 text-center md:text-left">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-950/40 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                      <Zap className="w-6 h-6 animate-pulse text-cyan-400" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/40 text-cyan-400 border border-cyan-800/40 text-[9px] font-mono font-black uppercase tracking-wider inline-block w-fit mb-2">
                        EVALUACIÓN ACTIVA
                      </span>
                      <h3 className="text-lg md:text-xl font-black text-white tracking-tight leading-snug">
                        EXAMEN PARCIAL: LISTENING & GRAMMAR A1
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed max-w-xl mt-1.5">
                        Este examen evalúa tus capacidades de comprensión auditiva y estructuras gramaticales básicas vistas en el bloque 1. Asegúrate de estar en un lugar tranquilo.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setTasksToast("¡Iniciando Examen Parcial... Prepárate!");
                      setTimeout(() => setTasksToast(null), 3000);
                    }}
                    className="w-full md:w-auto px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_30px_rgba(6,182,212,0.3)] shrink-0"
                  >
                    <Play className="w-4 h-4 fill-black" />
                    <span>INICIAR EVALUACIÓN</span>
                  </button>
                </div>

                {/* Lower section: Activities List */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-900 pb-3">
                    <h3 className="text-sm font-black text-white flex items-center gap-2 tracking-wider uppercase font-sans">
                      <ClipboardList className="w-4 h-4 text-brand-lime" />
                      LISTADO DE ACTIVIDADES
                    </h3>

                    {/* Filter buttons */}
                    <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-full border border-zinc-900 self-end sm:self-auto">
                      <button
                        onClick={() => setTasksFilter('all')}
                        className={`px-3 py-1 text-[9px] font-mono font-black rounded-full uppercase tracking-wider transition-all cursor-pointer ${
                          tasksFilter === 'all'
                            ? 'bg-zinc-900 text-[#A8D301] border border-zinc-800'
                            : 'bg-transparent text-zinc-500 border border-transparent hover:text-zinc-300'
                        }`}
                      >
                        TODAS
                      </button>
                      <button
                        onClick={() => setTasksFilter('pending')}
                        className={`px-3 py-1 text-[9px] font-mono font-black rounded-full uppercase tracking-wider transition-all cursor-pointer ${
                          tasksFilter === 'pending'
                            ? 'bg-zinc-900 text-[#A8D301] border border-zinc-800'
                            : 'bg-transparent text-zinc-500 border border-transparent hover:text-zinc-300'
                        }`}
                      >
                        PENDIENTES
                      </button>
                    </div>
                  </div>

                  {/* Grid of activities */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Activity 1 */}
                    {(tasksFilter === 'all' || tasksFilter === 'pending') && (
                      <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between min-h-[160px] relative overflow-hidden group hover:border-zinc-800 transition-all">
                        <div className="flex items-start justify-between">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-850 flex items-center justify-center text-[#A8D301]">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <span className="bg-zinc-900 text-zinc-400 border border-zinc-800 text-[8px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                            TAREA
                          </span>
                        </div>
                        <div className="my-3">
                          <h4 className="text-xs font-black text-white tracking-tight uppercase group-hover:text-[#A8D301] transition-colors">
                            AIRPORT VOCABULARY REVIEW
                          </h4>
                          <span className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono mt-1">
                            📅 TODAY, 11:59 PM
                          </span>
                        </div>
                        <div className="border-t border-zinc-900/80 pt-3 flex items-center justify-between">
                          <span className="text-[9px] font-mono font-black text-amber-500 uppercase tracking-wider">
                            ⏱️ 12H 45M
                          </span>
                          <button
                            onClick={() => {
                              setTasksToast("¡Tarea 'AIRPORT VOCABULARY REVIEW' entregada! +150 XP");
                              setTimeout(() => setTasksToast(null), 3000);
                            }}
                            className="px-3 py-1.5 bg-[#A8D301]/10 hover:bg-[#A8D301]/20 text-[#A8D301] font-mono text-[9px] font-black uppercase tracking-wider rounded-lg border border-[#A8D301]/30 transition-all cursor-pointer"
                          >
                            ENTREGAR
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Activity 2 */}
                    {(tasksFilter === 'all' || tasksFilter === 'pending') && (
                      <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between min-h-[160px] relative overflow-hidden group hover:border-zinc-800 transition-all">
                        <div className="flex items-start justify-between">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-850 flex items-center justify-center text-[#A8D301]">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <span className="bg-zinc-900 text-zinc-400 border border-zinc-800 text-[8px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                            TAREA
                          </span>
                        </div>
                        <div className="my-3">
                          <h4 className="text-xs font-black text-white tracking-tight uppercase group-hover:text-[#A8D301] transition-colors">
                            AR SCENARIO: COFFEE SHOP
                          </h4>
                          <span className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono mt-1">
                            📅 TOMORROW, 08:00 AM
                          </span>
                        </div>
                        <div className="border-t border-zinc-900/80 pt-3 flex items-center justify-between">
                          <span className="text-[9px] font-mono font-black text-amber-500 uppercase tracking-wider">
                            ⏱️ 1D 8H
                          </span>
                          <button
                            onClick={() => {
                              setTasksToast("¡Tarea 'AR SCENARIO: COFFEE SHOP' entregada! +200 XP");
                              setTimeout(() => setTasksToast(null), 3000);
                            }}
                            className="px-3 py-1.5 bg-[#A8D301]/10 hover:bg-[#A8D301]/20 text-[#A8D301] font-mono text-[9px] font-black uppercase tracking-wider rounded-lg border border-[#A8D301]/30 transition-all cursor-pointer"
                          >
                            ENTREGAR
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Activity 3 */}
                    {tasksFilter === 'all' && (
                      <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between min-h-[160px] relative overflow-hidden group hover:border-zinc-800 transition-all">
                        <div className="flex items-start justify-between">
                          <div className="w-8 h-8 rounded-lg bg-emerald-950/40 border border-emerald-800 flex items-center justify-center text-emerald-400">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <span className="bg-zinc-900 text-zinc-400 border border-zinc-800 text-[8px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                            TAREA
                          </span>
                        </div>
                        <div className="my-3">
                          <h4 className="text-xs font-black text-white tracking-tight uppercase group-hover:text-emerald-400 transition-colors">
                            LISTENING UNIT 4 PRACTICE
                          </h4>
                          <span className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono mt-1">
                            📅 MAY 15, 2026
                          </span>
                        </div>
                        <div className="border-t border-zinc-900/80 pt-3 flex items-center justify-between">
                          <span className="text-[9px] font-mono font-black text-emerald-400 uppercase tracking-wider">
                            COMPLETADO
                          </span>
                          <button
                            onClick={() => {
                              setTasksToast("Abriendo detalles de la entrega...");
                              setTimeout(() => setTasksToast(null), 3000);
                            }}
                            className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 font-mono text-[9px] font-black uppercase tracking-wider rounded-lg border border-zinc-850 transition-all cursor-pointer"
                          >
                            VER ENTREGA
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Activity 4 */}
                    {(tasksFilter === 'all' || tasksFilter === 'pending') && (
                      <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between min-h-[160px] relative overflow-hidden group hover:border-zinc-800 transition-all">
                        <div className="flex items-start justify-between">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-850 flex items-center justify-center text-amber-500">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <span className="bg-amber-950/40 text-amber-500 border border-amber-800/40 text-[8px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                            PROYECTO
                          </span>
                        </div>
                        <div className="my-3">
                          <h4 className="text-xs font-black text-white tracking-tight uppercase group-hover:text-amber-500 transition-colors">
                            VIDEO: SELF INTRODUCTION
                          </h4>
                          <span className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono mt-1">
                            📅 MAY 20, 2026
                          </span>
                        </div>
                        <div className="border-t border-zinc-900/80 pt-3 flex items-center justify-between">
                          <span className="text-[9px] font-mono font-black text-amber-500 uppercase tracking-wider">
                            ⏱️ 7D 0H
                          </span>
                          <button
                            onClick={() => {
                              setTasksToast("¡Proyecto 'VIDEO: SELF INTRODUCTION' entregado! +500 XP");
                              setTimeout(() => setTasksToast(null), 3000);
                            }}
                            className="px-3 py-1.5 bg-[#A8D301]/10 hover:bg-[#A8D301]/20 text-[#A8D301] font-mono text-[9px] font-black uppercase tracking-wider rounded-lg border border-[#A8D301]/30 transition-all cursor-pointer"
                          >
                            ENTREGAR
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </motion.div>
            ) : selectedEcosystemTool.id === 'grades' ? (
              <motion.div
                key="grades-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#020202]/95 border-2 border-zinc-800 rounded-3xl p-6 md:p-8 w-full max-w-5xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left"
              >
                {/* Top ambient green accent line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8D301] to-transparent" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-black text-[#A8D301] tracking-wider uppercase block">
                      BOLETA DE CRISTAL
                    </span>
                    <h2 className="text-2xl font-black text-white tracking-tight mt-0.5 uppercase">
                      MI HISTÓRICO ACADÉMICO
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Certification status badge */}
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 border border-zinc-850 rounded-full font-mono text-[10px] text-cyan-400 font-bold uppercase">
                      <Zap className="w-3 h-3 text-cyan-400 fill-cyan-400/20" />
                      <span>STATUS DE CERTIFICACIÓN: EN CURSO A2</span>
                    </div>

                    <button
                      onClick={() => setSelectedEcosystemTool(null)}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer group"
                    >
                      <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Grid row: Left (General GPA) & Right (Performance matrix) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {/* Left Column: GPA Card */}
                  <div className="bg-zinc-950/60 border border-zinc-900 rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    {/* Ring background / radial ambient light */}
                    <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-[#A8D301]/5 rounded-full blur-2xl pointer-events-none" />

                    {/* Circular GPA representation */}
                    <div className="relative w-36 h-36 flex items-center justify-center mb-6">
                      {/* SVG circular track & progressive ring */}
                      <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {/* Background track circle */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          className="stroke-zinc-900"
                          strokeWidth="8"
                          fill="transparent"
                        />
                        {/* Progressive overlay track - 86% completed */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          className="stroke-[#A8D301]"
                          strokeWidth="8"
                          fill="transparent"
                          strokeDasharray="251.2"
                          strokeDashoffset={251.2 * (1 - 0.86)}
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Inner text values */}
                      <div className="flex flex-col items-center justify-center z-10">
                        <span className="text-4xl font-black text-white leading-none">8.6</span>
                        <span className="text-[8px] font-mono font-black text-zinc-500 tracking-wider uppercase mt-1">
                          GENERAL GPA
                        </span>
                      </div>
                    </div>

                    <h3 className="text-sm font-black text-white tracking-wider uppercase mb-1">
                      RANGO ESTUDIANTIL: ELITE
                    </h3>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-sans max-w-[200px]">
                      Estás un <span className="text-[#A8D301] font-bold">12% arriba</span> del promedio global de tu nivel.
                    </p>
                  </div>

                  {/* Right Column: Performance Matrix */}
                  <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-5 md:p-6 lg:col-span-2 flex flex-col justify-between">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                        <ClipboardList className="w-4 h-4 text-[#A8D301]" />
                        MATRIZ DE DESEMPEÑO POR SKILL
                      </span>
                    </div>

                    {/* Table headers */}
                    <div className="flex items-center justify-between font-mono text-[9px] font-black text-zinc-500 uppercase tracking-wider px-3 mb-2.5">
                      <span>HABILIDAD FUNDAMENTAL</span>
                      <div className="flex items-center gap-16 md:gap-24">
                        <span className="w-12 text-center">PUNTAJE</span>
                        <span className="w-24 text-right">PROGRESO</span>
                      </div>
                    </div>

                    {/* Skill items */}
                    <div className="space-y-2.5">
                      {/* Writing */}
                      <div className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-colors p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-400 text-xs shrink-0">🔹</span>
                          <span className="text-[11px] font-black text-white font-mono tracking-wide uppercase">
                            WRITING
                          </span>
                        </div>
                        <div className="flex items-center gap-8 md:gap-12 font-mono text-[11px]">
                          <span className="text-cyan-400 font-bold w-12 text-center">8.5 / 10</span>
                          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden shrink-0">
                            <div className="h-full bg-cyan-400 rounded-full" style={{ width: '85%' }} />
                          </div>
                        </div>
                      </div>

                      {/* Listening */}
                      <div className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-colors p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-purple-400 text-xs shrink-0">🟪</span>
                          <span className="text-[11px] font-black text-white font-mono tracking-wide uppercase">
                            LISTENING
                          </span>
                        </div>
                        <div className="flex items-center gap-8 md:gap-12 font-mono text-[11px]">
                          <span className="text-purple-400 font-bold w-12 text-center">9.2 / 10</span>
                          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden shrink-0">
                            <div className="h-full bg-purple-500 rounded-full" style={{ width: '92%' }} />
                          </div>
                        </div>
                      </div>

                      {/* Reading */}
                      <div className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-colors p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-orange-400 text-xs shrink-0">🔸</span>
                          <span className="text-[11px] font-black text-white font-mono tracking-wide uppercase">
                            READING
                          </span>
                        </div>
                        <div className="flex items-center gap-8 md:gap-12 font-mono text-[11px]">
                          <span className="text-orange-400 font-bold w-12 text-center">7.8 / 10</span>
                          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden shrink-0">
                            <div className="h-full bg-orange-500 rounded-full" style={{ width: '78%' }} />
                          </div>
                        </div>
                      </div>

                      {/* Grammar */}
                      <div className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-colors p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-red-400 text-xs shrink-0">🔺</span>
                          <span className="text-[11px] font-black text-white font-mono tracking-wide uppercase">
                            GRAMMAR
                          </span>
                        </div>
                        <div className="flex items-center gap-8 md:gap-12 font-mono text-[11px]">
                          <span className="text-red-400 font-bold w-12 text-center">8 / 10</span>
                          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden shrink-0">
                            <div className="h-full bg-red-500 rounded-full" style={{ width: '80%' }} />
                          </div>
                        </div>
                      </div>

                      {/* Speaking */}
                      <div className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-colors p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-[#A8D301] text-xs shrink-0">🟩</span>
                          <span className="text-[11px] font-black text-white font-mono tracking-wide uppercase">
                            SPEAKING
                          </span>
                        </div>
                        <div className="flex items-center gap-8 md:gap-12 font-mono text-[11px]">
                          <span className="text-[#A8D301] font-bold w-12 text-center">9.5 / 10</span>
                          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden shrink-0">
                            <div className="h-full bg-[#A8D301] rounded-full" style={{ width: '95%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Timeline Graph Block */}
                <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 md:p-6 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-black text-white flex items-center gap-2 tracking-wider uppercase font-sans">
                      <Activity className="w-4 h-4 text-[#A8D301]" />
                      EVOLUCIÓN DE CERTIFICACIÓN (VÍA TECLINGO PRO 1.1)
                    </h3>
                  </div>

                  {/* Line Chart Area */}
                  <div className="h-[220px] w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={[
                          { name: 'A1-Init', value: 72 },
                          { name: 'A1-Mid', value: 84 },
                          { name: 'A1-Fin', value: 78 },
                          { name: 'A2-Init', value: 88 },
                          { name: 'A2-Now', value: 92 },
                        ]}
                        margin={{ top: 10, right: 15, left: -20, bottom: 5 }}
                      >
                        <CartesianGrid stroke="#18181b" strokeDasharray="3 3" vertical={false} />
                        <XAxis 
                          dataKey="name" 
                          stroke="#52525b" 
                          fontSize={9} 
                          fontFamily="monospace"
                          tickLine={false} 
                          axisLine={false} 
                          dy={10}
                        />
                        <YAxis 
                          stroke="#52525b" 
                          fontSize={9} 
                          fontFamily="monospace"
                          tickLine={false} 
                          axisLine={false} 
                          domain={[0, 100]}
                          ticks={[0, 25, 50, 75, 100]}
                        />
                        <Tooltip
                          contentStyle={{ 
                            backgroundColor: '#09090b', 
                            border: '1px solid #27272a',
                            borderRadius: '8px',
                            fontFamily: 'monospace',
                            fontSize: '11px',
                            color: '#fff'
                          }}
                          labelClassName="text-[#A8D301] font-bold"
                        />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#A8D301"
                          strokeWidth={3}
                          dot={{ r: 5, stroke: '#A8D301', strokeWidth: 1, fill: '#000' }}
                          activeDot={{ r: 7, stroke: '#A8D301', strokeWidth: 2, fill: '#A8D301' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Status Pills at the bottom of the graph */}
                  <div className="flex flex-col sm:flex-row gap-4 mt-6 border-t border-zinc-900 pt-5">
                    {/* Target B2 Card */}
                    <div className="flex-1 bg-zinc-950 border border-zinc-900 p-3 rounded-xl flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-emerald-950/30 border border-emerald-800 flex items-center justify-center text-[#A8D301]">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-[11px] font-black text-white uppercase tracking-wider">
                          TARGET B2 - EN CURSO
                        </h4>
                        <span className="text-[10px] font-mono text-[#A8D301] font-bold block mt-0.5">
                          82% LOGRADO
                        </span>
                      </div>
                    </div>

                    {/* A1 Certified Card */}
                    <div className="flex-1 bg-zinc-950 border border-zinc-900 p-3 rounded-xl flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-cyan-950/30 border border-cyan-800 flex items-center justify-center text-cyan-400">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-[11px] font-black text-white uppercase tracking-wider">
                          A1 CERTIFIED - CERRADO
                        </h4>
                        <span className="text-[10px] font-mono text-cyan-400 font-bold block mt-0.5">
                          CON 8.4 GPA
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              </motion.div>
            ) : selectedEcosystemTool.id === 'calendar' ? (
              <motion.div
                key="calendar-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#020202]/95 border-2 border-zinc-800 rounded-3xl p-6 md:p-8 w-full max-w-5xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left"
              >
                {/* Top ambient glow */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8D301] to-transparent" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-black text-[#A8D301] tracking-wider uppercase block">
                      AGENDA GLOBAL
                    </span>
                    <h2 className="text-2xl font-black text-white tracking-tight mt-0.5 uppercase">
                      CALENDARIO INSTITUCIONAL
                    </h2>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Date picker */}
                    <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-850 px-4 py-1.5 rounded-full font-mono text-xs text-white">
                      <button className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-0.5">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-bold tracking-widest text-[#A8D301]">MAYO 2026</span>
                      <button className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-0.5">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => setSelectedEcosystemTool(null)}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer group"
                    >
                      <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Main section: Two columns */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Left Column (3/4): Calendar Grid */}
                  <div className="lg:col-span-3 bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 md:p-6">
                    {/* Day Headers */}
                    <div className="grid grid-cols-7 gap-2 text-center font-mono text-[10px] font-black text-zinc-500 uppercase tracking-widest pb-3 border-b border-zinc-900">
                      <div>DOM</div>
                      <div>LUN</div>
                      <div>MAR</div>
                      <div>MIÉ</div>
                      <div>JUE</div>
                      <div>VIE</div>
                      <div>SÁB</div>
                    </div>

                    {/* Day Cells Grid */}
                    <div className="grid grid-cols-7 gap-2 mt-3">
                      {/* Empty cells for starting offset (May 2026 starts on Friday) */}
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />

                      {/* Day 1 */}
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/50 border border-zinc-900/60 hover:border-zinc-850 rounded-xl p-2 flex flex-col justify-between transition-colors">
                        <span className="font-mono text-[10px] font-bold text-zinc-600">1</span>
                      </div>
                      {/* Day 2 */}
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/50 border border-zinc-900/60 hover:border-zinc-850 rounded-xl p-2 flex flex-col justify-between transition-colors">
                        <span className="font-mono text-[10px] font-bold text-zinc-600">2</span>
                      </div>

                      {/* Week 2 */}
                      {Array.from({ length: 7 }, (_, i) => i + 3).map((day) => (
                        <div key={day} className="min-h-[70px] md:min-h-[85px] bg-zinc-950/50 border border-zinc-900/60 hover:border-zinc-850 rounded-xl p-2 flex flex-col justify-between transition-colors">
                          <span className="font-mono text-[10px] font-bold text-zinc-600">{day}</span>
                        </div>
                      ))}

                      {/* Week 3 (Days 10-16) */}
                      {Array.from({ length: 7 }, (_, i) => i + 10).map((day) => {
                        const hasEvent = day === 15;
                        return (
                          <div key={day} className="min-h-[70px] md:min-h-[85px] bg-zinc-950/50 border border-zinc-900/60 hover:border-zinc-850 rounded-xl p-2 flex flex-col justify-between transition-colors relative group">
                            <span className="font-mono text-[10px] font-bold text-zinc-600">{day}</span>
                            {hasEvent && (
                              <div className="w-full mt-auto">
                                <div className="h-1.5 w-full bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                                <span className="text-[8px] font-mono text-cyan-400 block mt-1 font-black leading-none truncate max-w-full">EXAMEN</span>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {/* Week 4 (Days 17-23) */}
                      {Array.from({ length: 7 }, (_, i) => i + 17).map((day) => {
                        const isDay20 = day === 20;
                        const isDay22 = day === 22;
                        return (
                          <div key={day} className="min-h-[70px] md:min-h-[85px] bg-zinc-950/50 border border-zinc-900/60 hover:border-zinc-850 rounded-xl p-2 flex flex-col justify-between transition-colors relative group">
                            <span className="font-mono text-[10px] font-bold text-zinc-600">{day}</span>
                            {isDay20 && (
                              <div className="w-full mt-auto">
                                <div className="h-1.5 w-full bg-orange-500 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
                                <span className="text-[8px] font-mono text-orange-500 block mt-1 font-black leading-none truncate max-w-full">ASUETO</span>
                              </div>
                            )}
                            {isDay22 && (
                              <div className="w-full mt-auto">
                                <div className="h-1.5 w-full bg-[#A8D301] rounded-full shadow-[0_0_8px_rgba(168,211,1,0.5)]" />
                                <span className="text-[8px] font-mono text-[#A8D301] block mt-1 font-black leading-none truncate max-w-full">TECLINGO</span>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {/* Week 5 (Days 24-30) */}
                      {Array.from({ length: 7 }, (_, i) => i + 24).map((day) => {
                        const isDay25 = day === 25;
                        return (
                          <div key={day} className="min-h-[70px] md:min-h-[85px] bg-zinc-950/50 border border-zinc-900/60 hover:border-zinc-850 rounded-xl p-2 flex flex-col justify-between transition-colors relative group">
                            <span className="font-mono text-[10px] font-bold text-zinc-600">{day}</span>
                            {isDay25 && (
                              <div className="w-full mt-auto">
                                <div className="h-1.5 w-full bg-[#A8D301] rounded-full shadow-[0_0_8px_rgba(168,211,1,0.5)]" />
                                <span className="text-[8px] font-mono text-[#A8D301] block mt-1 font-black leading-none truncate max-w-full">TECLINGO</span>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {/* Week 6 (Day 31 + empty) */}
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/50 border border-zinc-900/60 hover:border-zinc-850 rounded-xl p-2 flex flex-col justify-between transition-colors">
                        <span className="font-mono text-[10px] font-bold text-zinc-600">31</span>
                      </div>
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                      <div className="min-h-[70px] md:min-h-[85px] bg-zinc-950/10 rounded-xl" />
                    </div>
                  </div>

                  {/* Right Column (1/4): Sidebar info panels */}
                  <div className="space-y-5 flex flex-col justify-between">
                    {/* Card 1: Leyenda Operativa */}
                    <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5">
                      <div className="flex items-center gap-2 border-b border-zinc-900 pb-2.5 mb-4">
                        <Info className="w-4 h-4 text-[#A8D301]" />
                        <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                          LEYENDA OPERATIVA
                        </h3>
                      </div>

                      <div className="space-y-3 font-mono">
                        <div className="flex items-center gap-2.5 p-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 block shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.4)]" />
                          <span className="text-[10px] font-black text-zinc-400 tracking-wide uppercase">
                            ESCOLAR (EXÁMENES)
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 p-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 block shrink-0 shadow-[0_0_8px_rgba(249,115,22,0.4)]" />
                          <span className="text-[10px] font-black text-zinc-400 tracking-wide uppercase">
                            DÍAS DE ASUETO
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 p-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#A8D301] block shrink-0 shadow-[0_0_8px_rgba(168,211,1,0.4)]" />
                          <span className="text-[10px] font-black text-zinc-400 tracking-wide uppercase">
                            EVENTOS TECLINGO PRO
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: Contador de Próximo Hito */}
                    <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 text-center relative overflow-hidden flex-1 flex flex-col items-center justify-center min-h-[160px]">
                      {/* Star glow effect */}
                      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#A8D301]/5 to-transparent pointer-events-none" />

                      <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#A8D301] mb-3.5 shadow-[0_0_15px_rgba(168,211,1,0.2)]">
                        <Star className="w-6 h-6 text-[#A8D301] fill-[#A8D301]/10" />
                      </div>

                      <span className="text-[10px] font-mono font-black text-white tracking-widest uppercase block mb-1">
                        PRÓXIMO HITO
                      </span>
                      <span className="text-[8px] font-mono font-black text-zinc-500 tracking-wider uppercase block mb-3.5">
                        LANZAMIENTO VERSION 2.0
                      </span>

                      <span className="px-4 py-1.5 bg-[#A8D301]/10 border border-[#A8D301]/30 rounded-full text-xs font-black text-[#A8D301] font-mono tracking-wider animate-pulse">
                        FALTAN 12 DÍAS
                      </span>
                    </div>
                  </div>
                </div>

              </motion.div>
            ) : selectedEcosystemTool.id === 'messages' ? (
              <motion.div
                key="messages-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#020202]/95 border-2 border-zinc-800 rounded-3xl p-6 md:p-8 w-full max-w-5xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left"
              >
                {/* Top ambient glow */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8D301] to-transparent" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-black text-[#A8D301] tracking-wider uppercase block">
                      ⚡ SINCRONIZACIÓN REAL-TIME
                    </span>
                    <h2 className="text-2xl font-black text-white tracking-tight mt-0.5 uppercase">
                      RED DE APOYO
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedEcosystemTool(null)}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer group"
                    >
                      <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Two Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Left Column: Sidebar of chats */}
                  <div className="lg:col-span-1 flex flex-col gap-4">
                    {/* Search bar */}
                    <div className="relative">
                      <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Buscar chats o grupos..."
                        value={chatSearchQuery}
                        onChange={(e) => setChatSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700 transition-colors"
                      />
                    </div>

                    {/* Chat channels list */}
                    <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                      {[
                        {
                          id: 'difusion' as const,
                          name: 'DIFUSIÓN INSTITUCIONAL',
                          label: 'GLOBAL CHANNEL',
                          badgeStyle: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
                          time: '10:00 AM',
                          icon: <Crown className="w-4 h-4 text-amber-400 fill-amber-400/10" />,
                          subtext: 'Inicia la conversación...'
                        },
                        {
                          id: 'docente' as const,
                          name: 'MTRA. ANA LÓPEZ',
                          label: 'DIRECT CHANNEL',
                          badgeStyle: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
                          time: '09:12 AM',
                          icon: <Crown className="w-4 h-4 text-cyan-400 fill-cyan-400/10" />,
                          subtext: 'Hello Student! I am your assigned Elite Coach...'
                        },
                        {
                          id: 'morning' as const,
                          name: 'PIONEERS A1 - MORNING',
                          label: 'GROUP CHANNEL',
                          badgeStyle: 'text-[#A8D301] bg-[#A8D301]/10 border-[#A8D301]/20',
                          time: 'Ayer',
                          icon: <Users className="w-4 h-4 text-[#A8D301]" />,
                          subtext: 'Inicia la conversación...'
                        }
                      ]
                        .filter(ch => ch.name.toLowerCase().includes(chatSearchQuery.toLowerCase()) || ch.label.toLowerCase().includes(chatSearchQuery.toLowerCase()))
                        .map((ch) => {
                          const isSelected = selectedChatChannel === ch.id;
                          const channelMsgs = chatMessages.filter(m => m.channel === ch.id);
                          const lastMsg = channelMsgs[channelMsgs.length - 1]?.text || ch.subtext;

                          return (
                            <button
                              key={ch.id}
                              onClick={() => setSelectedChatChannel(ch.id)}
                              className={`w-full text-left p-3.5 rounded-2xl border transition-all flex flex-col gap-2 cursor-pointer relative overflow-hidden group ${
                                isSelected
                                  ? 'bg-[#A8D301]/5 border-[#A8D301]/30 shadow-[0_0_15px_rgba(168,211,1,0.05)]'
                                  : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800'
                              }`}
                            >
                              {isSelected && (
                                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#A8D301]" />
                              )}

                              <div className="flex items-start justify-between gap-1">
                                <div className="flex items-center gap-2">
                                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center relative shrink-0">
                                    {ch.icon}
                                    <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#A8D301] border-2 border-[#020202] shadow-[0_0_8px_#A8D301]" />
                                  </div>

                                  <div className="flex flex-col">
                                    <span className="text-[10px] font-black font-mono tracking-tight text-white leading-tight uppercase group-hover:text-[#A8D301] transition-colors truncate max-w-[120px]">
                                      {ch.name}
                                    </span>
                                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold border w-fit mt-1 ${ch.badgeStyle}`}>
                                      {ch.label}
                                    </span>
                                  </div>
                                </div>

                                <span className="text-[9px] font-mono text-zinc-500 shrink-0 font-medium">
                                  {ch.time}
                                </span>
                              </div>

                              <p className="text-[10px] text-zinc-400 font-sans line-clamp-1 pl-1 leading-snug">
                                {lastMsg}
                              </p>
                            </button>
                          );
                        })}
                    </div>
                  </div>

                  {/* Right Column: Chat Window */}
                  <div className="lg:col-span-3 bg-zinc-950/40 border border-zinc-900 rounded-3xl overflow-hidden flex flex-col h-[450px]">
                    {/* Chat Header */}
                    {(() => {
                      const currentChInfo = [
                        { id: 'difusion', name: 'DIFUSIÓN INSTITUCIONAL', badge: 'CANAL GLOBAL', icon: <Crown className="w-5 h-5 text-amber-400 fill-amber-400/10" /> },
                        { id: 'docente', name: 'MTRA. ANA LÓPEZ (DOCENTE ELITE)', badge: 'CANAL DIRECTO', icon: <Crown className="w-5 h-5 text-cyan-400 fill-cyan-400/10" /> },
                        { id: 'morning', name: 'PIONEERS A1 - MORNING (GRUPO)', badge: 'CANAL GRUPAL', icon: <Users className="w-5 h-5 text-[#A8D301]" /> }
                      ].find(c => c.id === selectedChatChannel) || { name: 'Chat', badge: 'CANAL', icon: <Crown className="w-5 h-5" /> };

                      return (
                        <div className="bg-zinc-950 border-b border-zinc-900 px-5 py-3.5 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                              {currentChInfo.icon}
                            </div>
                            <div>
                              <h3 className="text-xs font-black font-mono text-white tracking-tight leading-tight uppercase">
                                {currentChInfo.name}
                              </h3>
                              <div className="flex items-center gap-1.5 mt-1 font-mono text-[9px]">
                                <span className="text-zinc-500 font-bold uppercase">{currentChInfo.badge}</span>
                                <span className="text-zinc-600 font-bold">•</span>
                                <span className="text-[#A8D301] font-bold uppercase flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301] inline-block animate-pulse" />
                                  ACTIVO AHORA
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="p-1.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-xl font-mono text-[9px] text-zinc-400 cursor-pointer flex items-center justify-center">
                            <MoreVertical className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      );
                    })()}

                    {/* Chat Message Feed */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {chatMessages.filter(m => m.channel === selectedChatChannel).length === 0 ? (
                        <div className="h-full flex items-center justify-center flex-col text-center p-4">
                          <div className="w-10 h-10 rounded-full bg-zinc-900/60 border border-zinc-850 flex items-center justify-center text-zinc-500 mb-2">
                            <MessageSquare className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Inicia la conversación</span>
                          <span className="text-[9px] font-mono text-zinc-600 block mt-1">Escribe tu primer mensaje a continuación</span>
                        </div>
                      ) : (
                        chatMessages
                          .filter(m => m.channel === selectedChatChannel)
                          .map((msg) => {
                            const isMe = msg.role === 'student';
                            const isOfficialMessage = msg.isOfficial;
                            const isSystemMessage = msg.role === 'system';

                            if (isSystemMessage) {
                              return (
                                <div key={msg.id} className="mx-auto text-center my-2 max-w-[90%]">
                                  <span className="px-3 py-1 bg-zinc-900/80 border border-zinc-850 rounded-full text-[9px] font-mono text-[#A8D301] tracking-wide inline-block">
                                    {msg.text}
                                  </span>
                                </div>
                              );
                            }

                            if (isOfficialMessage) {
                              return (
                                <div key={msg.id} className="max-w-[85%] mr-auto text-left space-y-1">
                                  <div className="flex items-center gap-1.5 text-[9px] font-mono font-black text-zinc-500">
                                    <span>{msg.sender}</span>
                                    <span className="px-1 py-0.2 bg-orange-500/10 text-orange-500 border border-orange-500/20 rounded font-bold">
                                      [DIRECTOR]
                                    </span>
                                    <span>{msg.time}</span>
                                  </div>

                                  <div className="bg-[#050505] border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.06)] p-3.5 rounded-2xl rounded-tl-sm text-left">
                                    <div className="flex items-center gap-1.5 border-b border-zinc-900 pb-1.5 mb-2">
                                      <span className="text-amber-400">👑</span>
                                      <span className="text-[10px] font-mono font-black text-amber-400 tracking-wider uppercase">
                                        MENSAJE INSTITUCIONAL
                                      </span>
                                    </div>
                                    <p className="text-xs text-amber-100 font-sans leading-relaxed">
                                      {msg.text}
                                    </p>
                                  </div>
                                </div>
                              );
                            }

                            return (
                              <div
                                key={msg.id}
                                className={`max-w-[75%] flex flex-col gap-1 ${isMe ? 'ml-auto text-right' : 'mr-auto text-left'}`}
                              >
                                <div className="flex items-center gap-1.5 text-[9px] font-mono font-black text-zinc-500 justify-start">
                                  {!isMe && (
                                    <>
                                      <span>{msg.sender}</span>
                                      <span className="px-1 py-0.2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded font-bold uppercase text-[8px]">
                                        {msg.roleLabel}
                                      </span>
                                    </>
                                  )}
                                  {isMe && (
                                    <span className="px-1 py-0.2 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded font-bold uppercase text-[8px]">
                                      TÚ
                                    </span>
                                  )}
                                  <span className="ml-1">{msg.time}</span>
                                </div>

                                <div
                                  className={`p-3 rounded-2xl text-xs font-sans leading-relaxed text-left ${
                                    isMe
                                      ? 'bg-[#A8D301]/10 text-[#A8D301] border border-[#A8D301]/30 rounded-tr-sm'
                                      : 'bg-zinc-900/60 text-zinc-200 border border-zinc-850 rounded-tl-sm'
                                  }`}
                                >
                                  {msg.text}
                                </div>
                              </div>
                            );
                          })
                      )}
                    </div>

                    {/* Chat Input Area */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!chatInputText.trim()) return;
                        const newMsg = {
                          id: Date.now(),
                          channel: selectedChatChannel,
                          sender: 'ESTUDIANTE (TÚ)',
                          role: 'student',
                          roleLabel: 'ESTUDIANTE',
                          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                          text: chatInputText,
                          isOfficial: false,
                        };
                        setChatMessages(prev => [...prev, newMsg]);
                        setChatInputText('');
                      }}
                      className="bg-[#050505] border-t border-zinc-900 p-3 flex items-center gap-2.5"
                    >
                      {/* Attachments & Mic */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50 rounded-lg transition-colors cursor-pointer"
                          onClick={() => {
                            const sysMsg = {
                              id: Date.now(),
                              channel: selectedChatChannel,
                              sender: 'SISTEMA ACADÉMICO',
                              role: 'system',
                              roleLabel: 'SISTEMA',
                              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                              text: '📎 Carga de archivos autorizada. Selecciona un archivo de tu portafolio.',
                              isOfficial: false,
                            };
                            setChatMessages(prev => [...prev, sysMsg]);
                          }}
                        >
                          <Paperclip className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50 rounded-lg transition-colors cursor-pointer"
                          onClick={() => {
                            const sysMsg = {
                              id: Date.now(),
                              channel: selectedChatChannel,
                              sender: 'SISTEMA ACADÉMICO',
                              role: 'system',
                              roleLabel: 'SISTEMA',
                              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                              text: '🎙️ Micrófono activado. Grabando respuesta oral para evaluación...',
                              isOfficial: false,
                            };
                            setChatMessages(prev => [...prev, sysMsg]);
                          }}
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Main input text field */}
                      <input
                        type="text"
                        placeholder="Escribe un mensaje oficial..."
                        value={chatInputText}
                        onChange={(e) => setChatInputText(e.target.value)}
                        className="flex-1 bg-zinc-950/80 border border-zinc-900 rounded-xl px-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-800 transition-colors"
                      />

                      {/* Imposing Send Button */}
                      <button
                        type="submit"
                        className="w-9 h-9 bg-[#A8D301] hover:bg-[#bce602] text-black rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 duration-200 cursor-pointer shrink-0 shadow-[0_0_15px_rgba(168,211,1,0.25)]"
                      >
                        <Send className="w-4 h-4 fill-black text-black" />
                      </button>
                    </form>
                  </div>
                </div>

              </motion.div>
            ) : selectedEcosystemTool.id === 'achievements' ? (
              <motion.div
                key="achievements-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#020202]/95 border-2 border-zinc-800 rounded-3xl p-6 md:p-8 w-full max-w-5xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left"
              >
                {/* Top ambient glow */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8D301] to-transparent" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-black text-[#A8D301] tracking-wider uppercase block">
                      RECONOCIMIENTO INSTITUCIONAL
                    </span>
                    <h2 className="text-2xl font-black text-white tracking-tight mt-0.5 uppercase">
                      MURO DE LOGROS
                    </h2>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      Cada hito es una medalla digital 3D grabada en tu perfil.
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Impact Badge */}
                    <div className="flex items-center gap-2.5 px-4 py-2 bg-[#A8D301]/10 border border-[#A8D301]/20 rounded-full font-mono text-xs">
                      <Trophy className="w-4 h-4 text-amber-400 fill-amber-400/10" />
                      <span className="font-bold tracking-widest text-[#A8D301]">
                        TOTAL IMPACTO / 4 ALCANZADOS
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedEcosystemTool(null);
                        setAchievementsToast(null);
                      }}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer group"
                    >
                      <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Toast message if active */}
                <AnimatePresence>
                  {achievementsToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-5 p-3.5 bg-emerald-950/40 border border-emerald-800 text-emerald-400 text-xs font-mono font-bold rounded-xl flex items-center justify-between"
                    >
                      <span>{achievementsToast}</span>
                      <button 
                        onClick={() => setAchievementsToast(null)}
                        className="text-emerald-500 hover:text-white transition-colors p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Main section: Two columns (Layout Asimétrico) */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Left Column (3/4): Achievements 2x2 Grid */}
                  <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Logro 1 (Verde) */}
                    <div className="bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between transition-all group relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
                      
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-950/30 border border-emerald-800/40 flex items-center justify-center text-emerald-400 shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:scale-105 transition-transform duration-300">
                          <Zap className="w-6 h-6 text-emerald-400 fill-emerald-400/5" />
                        </div>
                        <div className="text-right">
                          <span className="px-2 py-0.5 bg-emerald-950/50 border border-emerald-900 text-emerald-400 font-mono text-[9px] font-bold rounded uppercase">
                            Nivel 10
                          </span>
                          <span className="block text-[8px] font-mono text-zinc-500 mt-1 uppercase font-black tracking-wider">
                            JUAN PÉREZ | HOY
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 mb-5 text-left">
                        <h3 className="text-xs font-black font-mono text-white uppercase tracking-wider group-hover:text-emerald-400 transition-colors">
                          THE BRIDGE: ELITE PRONUNCIATION
                        </h3>
                        <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                          Alcanzada precisión vocal del 98% en escenarios de viaje.
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900/60 pt-3 mt-auto">
                        {/* Avatars */}
                        <div className="flex items-center -space-x-1.5">
                          <div className="w-5 h-5 rounded-full bg-indigo-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">M</div>
                          <div className="w-5 h-5 rounded-full bg-emerald-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">P</div>
                          <div className="w-5 h-5 rounded-full bg-amber-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">K</div>
                          <span className="text-[8px] font-mono text-zinc-500 font-bold ml-1.5">+18</span>
                        </div>

                        <button 
                          onClick={() => setAchievementsToast("Detalles de 'THE BRIDGE: ELITE PRONUNCIATION': Demuestra tu precisión oral resolviendo casos de conversación en tiempo real con Little Tec.")}
                          className="font-mono text-[9px] text-[#A8D301] font-black tracking-widest uppercase hover:underline cursor-pointer flex items-center gap-1 group/btn"
                        >
                          VER DETALLES 
                          <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>

                    {/* Logro 2 (Dorado) */}
                    <div className="bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between transition-all group relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-500/10 transition-colors" />
                      
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-amber-950/30 border border-amber-800/40 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.15)] group-hover:scale-105 transition-transform duration-300">
                          <Flame className="w-6 h-6 text-amber-500 fill-amber-500/5" />
                        </div>
                        <div className="text-right">
                          <span className="px-2 py-0.5 bg-amber-950/50 border border-amber-900 text-amber-400 font-mono text-[9px] font-bold rounded uppercase">
                            Legendario
                          </span>
                          <span className="block text-[8px] font-mono text-zinc-500 mt-1 uppercase font-black tracking-wider">
                            SOFÍA MÉNDEZ | AYER
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 mb-5 text-left">
                        <h3 className="text-xs font-black font-mono text-white uppercase tracking-wider group-hover:text-amber-400 transition-colors">
                          STREAK: BURNING FLAME
                        </h3>
                        <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                          21 días consecutivos de interacción con el ecosistema IA.
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900/60 pt-3 mt-auto">
                        {/* Avatars */}
                        <div className="flex items-center -space-x-1.5">
                          <div className="w-5 h-5 rounded-full bg-sky-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">S</div>
                          <div className="w-5 h-5 rounded-full bg-purple-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">A</div>
                          <div className="w-5 h-5 rounded-full bg-rose-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">J</div>
                          <span className="text-[8px] font-mono text-zinc-500 font-bold ml-1.5">+34</span>
                        </div>

                        <button 
                          onClick={() => setAchievementsToast("Detalles de 'STREAK: BURNING FLAME': Racha diaria activa. Ingresa todos los días a practicar vocabulario técnico.")}
                          className="font-mono text-[9px] text-[#A8D301] font-black tracking-widest uppercase hover:underline cursor-pointer flex items-center gap-1 group/btn"
                        >
                          VER DETALLES 
                          <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>

                    {/* Logro 3 (Cian) */}
                    <div className="bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between transition-all group relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/10 transition-colors" />
                      
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-cyan-950/30 border border-cyan-800/40 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:scale-105 transition-transform duration-300">
                          <Leaf className="w-6 h-6 text-cyan-400 fill-cyan-400/5" />
                        </div>
                        <div className="text-right">
                          <span className="px-2 py-0.5 bg-cyan-950/50 border border-cyan-900 text-cyan-400 font-mono text-[9px] font-bold rounded uppercase">
                            -92% Papel
                          </span>
                          <span className="block text-[8px] font-mono text-zinc-500 mt-1 uppercase font-black tracking-wider">
                            MATEO SANDOVAL | HACE 2 DÍAS
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 mb-5 text-left">
                        <h3 className="text-xs font-black font-mono text-white uppercase tracking-wider group-hover:text-cyan-400 transition-colors">
                          ZERO PAPER MASTER
                        </h3>
                        <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                          Reducción de 2.5 toneladas de huella de carbono este ciclo.
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900/60 pt-3 mt-auto">
                        {/* Avatars */}
                        <div className="flex items-center -space-x-1.5">
                          <div className="w-5 h-5 rounded-full bg-cyan-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">D</div>
                          <div className="w-5 h-5 rounded-full bg-teal-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">G</div>
                          <div className="w-5 h-5 rounded-full bg-[#A8D301] border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-black uppercase">L</div>
                          <span className="text-[8px] font-mono text-zinc-500 font-bold ml-1.5">+52</span>
                        </div>

                        <button 
                          onClick={() => setAchievementsToast("Detalles de 'ZERO PAPER MASTER': Otorgado por digitalizar el 100% de entregas en Speaking Lab y Workbook virtual.")}
                          className="font-mono text-[9px] text-[#A8D301] font-black tracking-widest uppercase hover:underline cursor-pointer flex items-center gap-1 group/btn"
                        >
                          VER DETALLES 
                          <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>

                    {/* Logro 4 (Púrpura) */}
                    <div className="bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between transition-all group relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/10 transition-colors" />
                      
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-950/30 border border-purple-800/40 flex items-center justify-center text-purple-400 shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.15)] group-hover:scale-105 transition-transform duration-300">
                          <Award className="w-6 h-6 text-purple-400 fill-purple-400/5" />
                        </div>
                        <div className="text-right">
                          <span className="px-2 py-0.5 bg-purple-950/50 border border-purple-900 text-purple-400 font-mono text-[9px] font-bold rounded uppercase">
                            Silver Med
                          </span>
                          <span className="block text-[8px] font-mono text-zinc-500 mt-1 uppercase font-black tracking-wider">
                            VALENTINA ROJAS | HACE 3 DÍAS
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 mb-5 text-left">
                        <h3 className="text-xs font-black font-mono text-white uppercase tracking-wider group-hover:text-purple-400 transition-colors">
                          GRAMMAR FIXER EXPERT
                        </h3>
                        <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                          100 correcciones de texto aplicadas con éxito.
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900/60 pt-3 mt-auto">
                        {/* Avatars */}
                        <div className="flex items-center -space-x-1.5">
                          <div className="w-5 h-5 rounded-full bg-pink-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">V</div>
                          <div className="w-5 h-5 rounded-full bg-violet-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">R</div>
                          <div className="w-5 h-5 rounded-full bg-emerald-600 border border-[#020202] flex items-center justify-center text-[8px] font-mono font-black text-white uppercase">O</div>
                          <span className="text-[8px] font-mono text-zinc-500 font-bold ml-1.5">+8</span>
                        </div>

                        <button 
                          onClick={() => setAchievementsToast("Detalles de 'GRAMMAR FIXER EXPERT': Reclama esta insignia aplicando las sugerencias gramaticales avanzadas brindadas por Little Tec en tus redacciones.")}
                          className="font-mono text-[9px] text-[#A8D301] font-black tracking-widest uppercase hover:underline cursor-pointer flex items-center gap-1 group/btn"
                        >
                          VER DETALLES 
                          <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (1/4): Feed global and Leader Semanal */}
                  <div className="space-y-5 flex flex-col justify-between">
                    {/* Bloque Superior: Últimos Logros (Feed Global) */}
                    <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5">
                      <div className="flex items-center gap-2 border-b border-zinc-900 pb-2.5 mb-4">
                        <Sparkles className="w-4 h-4 text-[#A8D301]" />
                        <h3 className="text-xs font-black text-white uppercase tracking-wider font-mono">
                          ✨ ÚLTIMOS LOGROS
                        </h3>
                      </div>

                      <div className="space-y-3 font-mono text-[10px] text-zinc-400 text-left">
                        <div className="border-l border-zinc-900 pl-3 py-1">
                          <span className="text-white font-bold">Martha S.</span> - Nivel B2 con <span className="text-[#A8D301]">98% de precisión</span>.
                          <span className="block text-[8px] text-zinc-600 mt-0.5">HACE 5 MINUTOS</span>
                        </div>
                        <div className="border-l border-zinc-900 pl-3 py-1">
                          <span className="text-white font-bold">Pedro J.</span> - Completó <span className="text-cyan-400">50 horas</span> de Speaking Lab.
                          <span className="block text-[8px] text-zinc-600 mt-0.5">HACE 20 MINUTOS</span>
                        </div>
                        <div className="border-l border-zinc-900 pl-3 py-1">
                          <span className="text-white font-bold">Inst. TecLingo</span> - <span className="text-amber-500">Nueva reducción</span> de costos y huella CO2.
                          <span className="block text-[8px] text-zinc-600 mt-0.5">HACE 1 HORA</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => setAchievementsToast("Historial cargado. Sigue compitiendo para mantener el primer lugar de la tabla de clasificación.")}
                        className="bg-zinc-950 border border-zinc-850 hover:bg-zinc-900 font-mono text-[9px] text-zinc-400 py-2 mt-4 rounded-xl text-center w-full block uppercase font-bold tracking-wider transition-colors cursor-pointer"
                      >
                        CARGAR MÁS HISTÓRICO
                      </button>
                    </div>

                    {/* Bloque Inferior: Tarjeta de Líder Semanal */}
                    <div className="bg-zinc-950/50 border border-zinc-900 rounded-2xl p-5 text-center relative overflow-hidden flex-1 flex flex-col items-center justify-center min-h-[180px] group">
                      {/* Star glow effect */}
                      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#A8D301]/5 to-transparent pointer-events-none" />

                      <div className="w-14 h-14 rounded-full bg-[#A8D301]/10 text-[#A8D301] border-2 border-[#A8D301]/20 flex items-center justify-center text-[#A8D301] mb-3.5 shadow-[0_0_20px_rgba(168,211,1,0.2)] group-hover:scale-105 transition-transform duration-300">
                        <Trophy className="w-7 h-7 text-[#A8D301] fill-[#A8D301]/15" />
                      </div>

                      <span className="text-xs font-mono font-black text-white tracking-widest uppercase block mb-0.5">
                        LÍDER SEMANAL
                      </span>
                      <span className="text-[8px] font-mono font-black text-zinc-500 tracking-wider uppercase block mb-3.5">
                        INMERSION HUB DALLAS
                      </span>

                      {/* Horizontal progress bar */}
                      <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden mb-3.5">
                        <div className="bg-[#A8D301] h-full rounded-full w-[85%] shadow-[0_0_8px_#A8D301]" />
                      </div>

                      <span className="text-[10px] font-mono font-black text-[#A8D301] tracking-wider uppercase">
                        850 PUNTOS DE REDUCCIÓN CO2
                      </span>
                    </div>
                  </div>
                </div>

              </motion.div>
            ) : selectedEcosystemTool.id === 'config' ? (
              <motion.div
                key="config-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#020202]/95 border-2 border-zinc-800 rounded-3xl p-6 md:p-8 w-full max-w-5xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl my-8 text-left flex flex-col"
              >
                {/* Custom glowing border */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#06b6d4] to-transparent" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-black text-cyan-400 tracking-wider uppercase block">
                      ACADEMIC PROFILE
                    </span>
                    <h2 className="text-2xl font-black text-white tracking-tight mt-0.5 uppercase font-mono">
                      CONFIGURACIÓN
                    </h2>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      Consola tridimensional de credenciales, identidad digital y control de accesos.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
                    {/* Academic Status Banner (Estatus Académico) */}
                    <div className="px-4 py-2 bg-cyan-950/40 border border-cyan-850 rounded-2xl flex items-center gap-2.5 max-w-md">
                      <Shield className="w-4 h-4 text-cyan-400" />
                      <div className="text-left">
                        <span className="text-[8px] font-mono uppercase text-zinc-500 block">ESTATUS ACADÉMICO</span>
                        <span className="text-[10px] font-bold text-white font-mono leading-none">
                          ALUMNO INMERSIVO <span className="text-cyan-400 font-normal">| L1 VALIDADO EN DALLAS</span>
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedEcosystemTool(null);
                        setConfigToast(null);
                      }}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer group shrink-0"
                    >
                      <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Config Toast Success Notification */}
                <AnimatePresence>
                  {configToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-5 p-3 bg-cyan-950/40 border border-cyan-800 text-cyan-400 text-xs font-mono font-bold rounded-xl flex items-center justify-between shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                    >
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" />
                        <span>{configToast}</span>
                      </div>
                      <button 
                        onClick={() => setConfigToast(null)}
                        className="text-cyan-500 hover:text-white transition-colors p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Wide Carousel Stack Container */}
                <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center py-4 select-none">
                  
                  {/* Outer deck container with relative sizing for stacking heights */}
                  <div className="relative w-full min-h-[510px] md:min-h-[530px] flex items-center justify-center">
                    
                    {/* Floating Navigation Arrows */}
                    <button
                      onClick={() => setActiveConfigCardIndex((prev) => (prev - 1 + 3) % 3)}
                      className="absolute left-[-20px] md:left-[-40px] z-40 p-3 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-full transition-all cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)] group animate-pulse"
                    >
                      <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                    </button>

                    <button
                      onClick={() => setActiveConfigCardIndex((prev) => (prev + 1) % 3)}
                      className="absolute right-[-20px] md:right-[-40px] z-40 p-3 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-full transition-all cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)] group animate-pulse"
                    >
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    {/* Stacking the 3 Settings screens */}
                    {[0, 1, 2].map((cardId) => {
                      const diff = (cardId - activeConfigCardIndex + 3) % 3;
                      const isActive = diff === 0;
                      const isMiddle = diff === 1;
                      const isBack = diff === 2;

                      let zIndex = 10;
                      let scale = 0.9;
                      let yOffset = -36;
                      let opacity = 0.35;
                      let filterBlur = "blur(4px)";

                      if (isActive) {
                        zIndex = 30;
                        scale = 1;
                        yOffset = 0;
                        opacity = 1;
                        filterBlur = "blur(0px)";
                      } else if (isMiddle) {
                        zIndex = 20;
                        scale = 0.95;
                        yOffset = -18;
                        opacity = 0.7;
                        filterBlur = "blur(1.5px)";
                      }

                      return (
                        <motion.div
                          key={cardId}
                          style={{ zIndex }}
                          animate={{
                            scale,
                            y: yOffset,
                            opacity,
                            filter: filterBlur,
                          }}
                          transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                          className={`absolute inset-x-0 mx-auto w-full max-w-2xl bg-[#070707]/95 border border-zinc-850 rounded-3xl p-6 md:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-shadow ${
                            isActive ? "pointer-events-auto shadow-cyan-950/15" : "pointer-events-none"
                          }`}
                          // Drag to swipe functionality
                          drag={isActive ? "x" : false}
                          dragConstraints={{ left: 0, right: 0 }}
                          onDragEnd={(event, info) => {
                            if (info.offset.x > 120) {
                              setActiveConfigCardIndex((prev) => (prev - 1 + 3) % 3);
                            } else if (info.offset.x < -120) {
                              setActiveConfigCardIndex((prev) => (prev + 1) % 3);
                            }
                          }}
                        >
                          {/* Inner content switcher based on cardId */}
                          {cardId === 0 && (
                            <div className="flex flex-col justify-between h-full space-y-6">
                              {/* Card Title Label */}
                              <div className="flex items-center gap-2 border-b border-zinc-900 pb-3 text-left">
                                <Shield className="w-4 h-4 text-cyan-400" />
                                <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-widest">
                                  🛡️ CREDENTIAL PREVIEW
                                </span>
                              </div>

                              {/* Physical Digital Card Preview Frame */}
                              <div className="max-w-md mx-auto w-full aspect-[1.58/1] bg-gradient-to-br from-zinc-900 via-black to-zinc-950 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between shadow-[0_12px_40px_rgba(0,0,0,0.65)] relative overflow-hidden group/cred">
                                {/* Design holograms/lines */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

                                {/* Card Header inside */}
                                <div className="flex justify-between items-start">
                                  <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                                    <span className="text-[8px] font-mono uppercase tracking-widest text-cyan-400 font-bold">Verified Student Credential</span>
                                  </div>
                                  <span className="text-[8px] font-mono font-black text-zinc-600">TECLINGO.AI</span>
                                </div>

                                {/* Student Core Info Grid */}
                                <div className="flex items-center gap-4 pt-2">
                                  {/* Avatar Image Frame */}
                                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 shrink-0 shadow-lg">
                                    <img 
                                      src={aiTutorRobot} 
                                      alt="Student Avatar" 
                                      className="w-full h-full object-cover grayscale brightness-95" 
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute bottom-0 inset-x-0 bg-cyan-950/60 text-[6px] font-mono text-center text-cyan-300 py-0.5 uppercase tracking-wider font-bold font-sans">STU-2026</div>
                                  </div>

                                  {/* Text Info */}
                                  <div className="flex-1 text-left space-y-1">
                                    <h4 className="text-sm font-black font-mono text-white tracking-wide uppercase truncate leading-tight">
                                      {fullName}
                                    </h4>
                                    <div className="text-[8px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                                      ALUMNO INMERSIVO
                                    </div>
                                    <div className="flex gap-1 pt-0.5">
                                      <span className="px-1.5 py-0.5 bg-cyan-950/50 border border-cyan-900 text-cyan-300 font-mono text-[6.5px] font-bold rounded uppercase">
                                        PIONEER 01
                                      </span>
                                      <span className="px-1.5 py-0.5 bg-emerald-950/50 border border-emerald-900 text-emerald-300 font-mono text-[6.5px] font-bold rounded uppercase font-mono">
                                        ACTIVE LEARN
                                      </span>
                                    </div>
                                    <div className="text-[7.5px] font-mono text-zinc-500 font-semibold pt-0.5">
                                      ID: STU-2026-001
                                    </div>
                                  </div>

                                  {/* Glowing QR Code Pattern */}
                                  <div className="w-16 h-16 bg-zinc-950 border border-zinc-850 rounded-xl p-1.5 flex items-center justify-center shrink-0 shadow-inner relative group-hover/cred:border-cyan-800 transition-colors duration-300">
                                    {/* QR Corners */}
                                    <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-cyan-400" />
                                    <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-cyan-400" />
                                    <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-cyan-400" />
                                    <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-cyan-400" />
                                    
                                    {/* QR Pattern SVG */}
                                    <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                      <rect x="3" y="3" width="7" height="7" />
                                      <rect x="14" y="3" width="7" height="7" />
                                      <rect x="3" y="14" width="7" height="7" />
                                      <rect x="14" y="14" width="3" height="3" />
                                      <rect x="18" y="18" width="3" height="3" />
                                      <line x1="14" y1="18" x2="14" y2="18.01" />
                                      <line x1="18" y1="14" x2="18" y2="14.01" />
                                    </svg>
                                  </div>
                                </div>

                                {/* Card Footer inside */}
                                <div className="border-t border-zinc-900/60 pt-2 flex justify-between items-center text-[7.5px] font-mono text-zinc-500">
                                  <span className="flex items-center gap-1">
                                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                                    INSTITUTIONAL VERIFICATION
                                  </span>
                                  <span className="text-emerald-400 font-bold">VERIFIED STUDENT</span>
                                </div>
                              </div>

                              {/* Download/Share Actions */}
                              <div className="flex justify-center gap-4">
                                <button
                                  onClick={() => setConfigToast("Simulación: Descargando credencial oficial en formato PDF...")}
                                  className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl text-[10.5px] font-bold font-mono transition-colors cursor-pointer flex items-center gap-2 uppercase tracking-wider"
                                >
                                  <Download className="w-4 h-4" />
                                  DESCARGAR PDF
                                </button>

                                <button
                                  onClick={() => {
                                    if (navigator.clipboard) {
                                      navigator.clipboard.writeText("https://teclingo.ai/credentials/stu-2026-001");
                                    }
                                    setConfigToast("¡Enlace de credencial copiado al portapapeles con éxito!");
                                  }}
                                  className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-[10.5px] font-bold font-mono transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer flex items-center gap-2 uppercase tracking-wider"
                                >
                                  <Share2 className="w-4 h-4" />
                                  COMPARTIR CON ALUMNOS
                                </button>
                              </div>

                              {/* Bottom Footnote Description */}
                              <p className="text-[9px] font-mono text-zinc-500 text-center leading-normal">
                                ESTA TARJETA SIRVE COMO TU IDENTIFICACIÓN OFICIAL ANTE ALUMNOS DE NUEVO INGRESO Y PARES ACADÉMICOS.
                              </p>
                            </div>
                          )}

                          {cardId === 1 && (
                            <div className="flex flex-col h-full space-y-4">
                              {/* Card Title Label */}
                              <div className="flex items-center gap-2 border-b border-zinc-900 pb-3 text-left">
                                <User className="w-4 h-4 text-cyan-400" />
                                <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-widest">
                                  👤 IDENTIDAD & DATOS
                                </span>
                              </div>

                              {/* Scrollable form block */}
                              <div className="flex-1 overflow-y-auto max-h-[340px] pr-2 space-y-4 font-sans text-xs custom-scrollbar">
                                
                                {/* Avatar Upload Row */}
                                <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-2xl flex items-center gap-4">
                                  {/* Avatar Preview circle */}
                                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-zinc-800 bg-zinc-950 shrink-0 group/av cursor-pointer">
                                    <img 
                                      src={aiTutorRobot} 
                                      alt="Student Avatar" 
                                      className="w-full h-full object-cover grayscale"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover/av:opacity-100 transition-opacity">
                                      <Camera className="w-4 h-4 text-cyan-400" />
                                    </div>
                                  </div>
                                  
                                  <div className="flex-1 text-left">
                                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">AVATAR PROFESIONAL</span>
                                    <span className="text-[10px] text-zinc-400 leading-tight">
                                      SE SINCRONIZA CON LA DIGITAL CARD Y CHATS (MÁX. 5MB)
                                    </span>
                                  </div>

                                  <button
                                    onClick={() => setConfigToast("Simulación: Selector de archivos locales abierto para subir nueva foto.")}
                                    className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-[10px] font-mono font-bold text-zinc-300 rounded-lg uppercase tracking-wider transition-all cursor-pointer"
                                  >
                                    SUBIR NUEVA FOTO
                                  </button>
                                </div>

                                {/* Form Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-1.5 text-left">
                                    <label className="text-[8.5px] font-mono text-zinc-500 uppercase font-bold tracking-wider flex items-center gap-1">
                                      Nombre Completo
                                    </label>
                                    <input 
                                      type="text" 
                                      value={fullName}
                                      onChange={(e) => setFullName(e.target.value)}
                                      className="w-full bg-black border border-zinc-850 focus:border-cyan-800 focus:outline-none rounded-xl px-3.5 py-2 text-[11px] text-white font-mono font-bold"
                                    />
                                  </div>

                                  <div className="space-y-1.5 text-left">
                                    <label className="text-[8.5px] font-mono text-zinc-500 uppercase font-bold tracking-wider flex items-center gap-1">
                                      Email Institucional <Lock className="w-2.5 h-2.5 text-zinc-600" />
                                    </label>
                                    <input 
                                      type="text" 
                                      readOnly 
                                      value="kevin.marshall@teclingo.ai"
                                      className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3.5 py-2 text-[11px] text-zinc-500 font-mono font-medium cursor-not-allowed select-all"
                                    />
                                  </div>

                                  <div className="space-y-1.5 text-left">
                                    <label className="text-[8.5px] font-mono text-zinc-500 uppercase font-bold tracking-wider flex items-center gap-1">
                                      CURP <Lock className="w-2.5 h-2.5 text-zinc-600" />
                                    </label>
                                    <input 
                                      type="text" 
                                      readOnly 
                                      value="XXXX-XXXX-XXXX-RL09"
                                      className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-3.5 py-2 text-[11px] text-zinc-500 font-mono font-medium cursor-not-allowed select-all"
                                    />
                                  </div>

                                  <div className="space-y-1.5 text-left">
                                    <label className="text-[8.5px] font-mono text-zinc-500 uppercase font-bold tracking-wider">
                                      Teléfono Personal
                                    </label>
                                    <input 
                                      type="text" 
                                      value={personalPhone}
                                      onChange={(e) => setPersonalPhone(e.target.value)}
                                      className="w-full bg-black border border-zinc-850 focus:border-cyan-800 focus:outline-none rounded-xl px-3.5 py-2 text-[11px] text-white font-mono font-bold"
                                    />
                                  </div>
                                </div>

                                {/* Abstract Académico / Bio */}
                                <div className="space-y-1.5 text-left">
                                  <label className="text-[8.5px] font-mono text-zinc-500 uppercase font-bold tracking-wider">
                                    ABSTRACT ACADÉMICO / BIO
                                  </label>
                                  <textarea 
                                    rows={2}
                                    value={academicBio}
                                    onChange={(e) => setAcademicBio(e.target.value)}
                                    className="w-full bg-black border border-zinc-850 focus:border-cyan-800 focus:outline-none rounded-xl px-3.5 py-2 text-[11px] text-zinc-300 font-sans leading-relaxed resize-none"
                                  />
                                </div>

                                {/* Docente Asignado Block */}
                                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-3">
                                  <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                                    <div className="text-left">
                                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block font-sans">DOCENTE ASIGNADO</span>
                                      <span className="text-[10px] font-black text-zinc-300 uppercase font-mono tracking-wide">LÍDER DE RED DE APOYO</span>
                                    </div>
                                    <span className="px-2 py-0.5 bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 font-mono text-[8px] font-black rounded uppercase">
                                      DOCENTE ELITE
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-3">
                                    {/* Teacher portrait mock */}
                                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-red-600 via-rose-500 to-amber-500 flex items-center justify-center text-white font-black font-mono text-xs shadow-lg border border-zinc-800 shrink-0">
                                      AL
                                    </div>
                                    
                                    <div className="text-left flex-1">
                                      <h5 className="text-xs font-black text-white font-mono uppercase tracking-wide">MTRA. ANA LÓPEZ</h5>
                                      <p className="text-[9.5px] text-zinc-500 font-mono leading-tight mt-0.5">
                                        ID: TEA-2026-042 | MTRA. EN LINGÜÍSTICA APLICADA
                                      </p>
                                      
                                      {/* Star Rating bar */}
                                      <div className="flex items-center gap-1 mt-1 text-[9.5px] font-mono text-emerald-400 font-bold">
                                        <div className="flex text-emerald-400">
                                          <Star className="w-3 h-3 fill-emerald-400/20 text-emerald-400" />
                                          <Star className="w-3 h-3 fill-emerald-400/20 text-emerald-400" />
                                          <Star className="w-3 h-3 fill-emerald-400/20 text-emerald-400" />
                                          <Star className="w-3 h-3 fill-emerald-400/20 text-emerald-400" />
                                          <Star className="w-3 h-3 fill-emerald-400/20 text-emerald-400" />
                                        </div>
                                        <span>CALIFICACIÓN IA: 9.8</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-2 gap-2 pt-1">
                                    <button
                                      onClick={() => setConfigToast("Canal directo abierto. Puedes escribirle a la Mtra. Ana López en tu módulo de Mis Mensajes.")}
                                      className="py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[9.5px] font-mono font-bold text-zinc-400 hover:text-white rounded-lg uppercase tracking-wider cursor-pointer"
                                    >
                                      CONTACTAR DOCENTE
                                    </button>

                                    <button
                                      onClick={() => setConfigToast("Enlace de agendamiento abierto. Selecciona el horario libre en el Calendario Integrado.")}
                                      className="py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-[9.5px] font-mono font-bold rounded-lg uppercase tracking-wider cursor-pointer font-sans"
                                    >
                                      AGENDAR ASESORÍA
                                    </button>
                                  </div>
                                </div>

                              </div>
                            </div>
                          )}

                          {cardId === 2 && (
                            <div className="flex flex-col h-full space-y-4">
                              {/* Card Title Label */}
                              <div className="flex items-center gap-2 border-b border-zinc-900 pb-3 text-left">
                                <Lock className="w-4 h-4 text-cyan-400" />
                                <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-widest">
                                  🔒 SEGURIDAD & ACCESO
                                </span>
                              </div>

                              {/* Form rows */}
                              <div className="flex-1 space-y-4 font-mono text-xs">
                                
                                {/* Password Field Row */}
                                <div className="p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-2xl flex items-center justify-between gap-4">
                                  <div className="text-left flex-1">
                                    <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block">CONTRASEÑA ACADÉMICA</span>
                                    <span className="text-[11px] text-zinc-400 font-bold tracking-widest block mt-0.5">••••••••</span>
                                  </div>

                                  <button
                                    onClick={() => setConfigToast("Simulación: Correo de restablecimiento de contraseña enviado a kevin.marshall@teclingo.ai")}
                                    className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                  >
                                    CAMBIAR PASSWORD
                                  </button>
                                </div>

                                {/* Unified Access Token Row */}
                                <div className="p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-2xl text-left space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block">TOKEN DE ACCESO UNIFICADO</span>
                                    <button 
                                      onClick={() => setConfigToast("Token regenerado con éxito.")}
                                      className="p-1 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white transition-colors"
                                    >
                                      <RefreshCw className="w-3 h-3" />
                                    </button>
                                  </div>

                                  <div className="flex gap-2">
                                    <input 
                                      type="text" 
                                      readOnly 
                                      value="ALU-DALLAS-2026-X812-PROTO"
                                      className="flex-1 bg-black border border-zinc-850 rounded-xl px-3 py-1.5 text-[11px] text-cyan-400 font-bold select-all focus:outline-none"
                                    />
                                    <button
                                      onClick={() => {
                                        if (navigator.clipboard) {
                                          navigator.clipboard.writeText("ALU-DALLAS-2026-X812-PROTO");
                                        }
                                        setConfigToast("¡Token de acceso copiado al portapapeles!");
                                      }}
                                      className="px-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 rounded-xl text-zinc-300 hover:text-white transition-colors cursor-pointer text-[10.5px] font-bold uppercase tracking-wider"
                                    >
                                      COPIAR
                                    </button>
                                  </div>
                                  <span className="text-[8.5px] text-zinc-500 block leading-normal pt-0.5">
                                    UTILIZA ESTE TOKEN PARA VINCULAR DISPOSITIVOS DE INMERSIÓN AR EXTERNOS.
                                  </span>
                                </div>

                                {/* Biometric Config Card */}
                                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center justify-between gap-4">
                                  <div className="flex items-center gap-3 text-left">
                                    <div className="w-10 h-10 rounded-xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
                                      <Fingerprint className="w-5 h-5" />
                                    </div>
                                    <div>
                                      <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest block">ACCESO BIOMÉTRICO / 2FA</span>
                                      <p className="text-[10px] text-zinc-400 leading-snug mt-0.5 max-w-sm font-sans">
                                        {biometricEnabled ? "BIOMETRÍA COMPLEMENTARIA ACTIVADA CORRECTAMENTE." : "PROTEGE TU IDENTIDAD INMERSIVA CON FACEID O TOUCHID EN TU DISPOSITIVO."}
                                      </p>
                                    </div>
                                  </div>

                                  <button
                                    onClick={() => {
                                      setBiometricEnabled(!biometricEnabled);
                                      setConfigToast(biometricEnabled ? "Biometría desactivada." : "¡Biometría de seguridad activada con éxito!");
                                    }}
                                    className={`px-4 py-2 rounded-xl text-[10px] font-black font-mono uppercase tracking-wider transition-all cursor-pointer ${
                                      biometricEnabled 
                                        ? "bg-zinc-900 text-zinc-500 border border-zinc-800 hover:text-white hover:bg-zinc-800" 
                                        : "bg-orange-600 hover:bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:scale-105 duration-200"
                                    }`}
                                  >
                                    {biometricEnabled ? "DESACTIVAR" : "CONFIGURAR"}
                                  </button>
                                </div>

                                {/* Active Connections / Vínculos */}
                                <div className="space-y-2 text-left font-sans">
                                  <span className="text-[8px] font-mono text-zinc-500 uppercase font-bold tracking-wider block">
                                    VÍNCULOS & SESIONES ACTIVAS
                                  </span>
                                  
                                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center justify-between font-sans">
                                    <div className="flex items-center gap-3">
                                      <Laptop className="w-4 h-4 text-zinc-400" />
                                      <div>
                                        <span className="text-[10.5px] font-bold text-white block">WEB BROWSER - TECLINGO DASHBOARD</span>
                                        <span className="text-[8px] text-zinc-500 block">ACTUAL - DALLAS, TX</span>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-950/40 border border-emerald-900 rounded-full font-mono text-[8px] font-bold text-emerald-400">
                                      <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                                      EN LÍNEA
                                    </div>
                                  </div>
                                </div>

                              </div>
                            </div>
                          )}

                        </motion.div>
                      );
                    })}

                  </div>

                  {/* Dot Indicators */}
                  <div className="flex items-center gap-2.5 mt-5">
                    {[
                      { id: 0, title: "Credencial Digital" },
                      { id: 1, title: "Identidad & Datos" },
                      { id: 2, title: "Seguridad & Acceso" }
                    ].map((card) => (
                      <button
                        key={card.id}
                        onClick={() => setActiveConfigCardIndex(card.id)}
                        className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                          activeConfigCardIndex === card.id
                            ? "bg-cyan-400 shadow-[0_0_12px_#22d3ee] scale-125"
                            : "bg-zinc-800 hover:bg-zinc-700"
                        }`}
                        title={card.title}
                      />
                    ))}
                  </div>

                </div>

              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#030303] border-2 border-zinc-800 rounded-3xl p-6 w-full max-w-xl shadow-2xl relative overflow-hidden"
              >
                {/* Top ambient accent glow */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#A8D301]/40 to-transparent" />

              <div className="flex items-start justify-between gap-4 border-b border-zinc-900 pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#A8D301]">
                    {getIconComponent(selectedEcosystemTool.icon)}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{selectedEcosystemTool.category}</span>
                    <h3 className="text-lg font-black text-white">{selectedEcosystemTool.name}</h3>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedEcosystemTool(null);
                    setAiSupportResponse(null);
                    setAiSupportQuery("");
                  }}
                  className="p-1.5 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-500 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-5 font-sans">
                {/* Description */}
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">Resumen del Módulo</span>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {selectedEcosystemTool.desc}
                  </p>
                </div>

                {/* Simulated Interactive Widgets for high-fidelity state representation */}
                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl">
                  {/* CONFIGURATION CUSTOM INTERFACE */}
                  {selectedEcosystemTool.id === 'config' && (
                    <div className="space-y-4 font-mono text-xs">
                      <div className="text-[10px] text-zinc-500 uppercase font-black border-b border-zinc-900 pb-1.5">Consola de Audio y Micrófono</div>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-zinc-300">
                            <span>Velocidad de Voz Little Tec</span>
                            <span>{voiceSpeed}x</span>
                          </div>
                          <input 
                            type="range" min="0.5" max="1.5" step="0.1" 
                            value={voiceSpeed} onChange={(e) => setVoiceSpeed(parseFloat(e.target.value))}
                            className="w-full accent-[#A8D301] bg-zinc-900 h-1 rounded"
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-zinc-300">
                            <span>Ganancia del Micrófono</span>
                            <span>{micGain}%</span>
                          </div>
                          <input 
                            type="range" min="50" max="100" 
                            value={micGain} onChange={(e) => setMicGain(parseInt(e.target.value))}
                            className="w-full accent-[#A8D301] bg-zinc-900 h-1 rounded"
                          />
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] text-zinc-300">Supresión de Ruido de Fondo</span>
                          <button 
                            type="button"
                            onClick={() => setNoiseReduction(!noiseReduction)}
                            className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${noiseReduction ? 'bg-[#A8D301]' : 'bg-zinc-800'}`}
                          >
                            <div className={`w-4 h-4 rounded-full bg-black transition-transform ${noiseReduction ? 'translate-x-5' : 'translate-x-0'}`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CHAT MESSAGES CUSTOM INTERFACE */}
                  {selectedEcosystemTool.id === 'messages' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="text-[10px] text-zinc-500 uppercase font-black border-b border-zinc-900 pb-1.5">Mensajes Recientes</div>
                      <div className="space-y-2 max-h-[140px] overflow-y-auto">
                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                          <div className="flex justify-between font-bold text-brand-lime text-[10px] mb-0.5">
                            <span>Profra. Sofía (English Lead)</span>
                            <span>Ayer</span>
                          </div>
                          <p className="text-[11px] text-zinc-300 leading-snug">¡Felicidades por tu racha, ya cargué tus observaciones al Libro Virtual!</p>
                        </div>
                        <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-850">
                          <div className="flex justify-between font-bold text-zinc-400 text-[10px] mb-0.5">
                            <span>Soporte Académico</span>
                            <span>Hace 2 días</span>
                          </div>
                          <p className="text-[11px] text-zinc-300 leading-snug">Tu folio de certificación del Bimestre 1 ya está timbrado en Blockchain.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* GROUP LEADERBOARD */}
                  {selectedEcosystemTool.id === 'group' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="text-[10px] text-zinc-500 uppercase font-black border-b border-zinc-900 pb-1.5">Leaderboard Semanal (Grupo 4-B)</div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center p-1.5 bg-zinc-900/40 rounded border border-zinc-900">
                          <span className="text-zinc-400">#1. Carlos Mendoza</span>
                          <span className="font-bold text-white">4,820 XP</span>
                        </div>
                        <div className="flex justify-between items-center p-1.5 bg-zinc-900/40 rounded border border-zinc-900">
                          <span className="text-zinc-400">#2. Fernanda Ruíz</span>
                          <span className="font-bold text-white">4,610 XP</span>
                        </div>
                        <div className="flex justify-between items-center p-1.5 bg-[#A8D301]/10 rounded border border-[#A8D301]/30 font-bold">
                          <span className="text-brand-lime">#3. Tú (Estudiante)</span>
                          <span className="text-[#A8D301]">4,350 XP</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* GRADES DETAILED LIST */}
                  {selectedEcosystemTool.id === 'grades' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="text-[10px] text-zinc-500 uppercase font-black border-b border-zinc-900 pb-1.5">Boleta de Calificaciones Digital</div>
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-zinc-900 text-zinc-500 text-[9px] uppercase">
                            <th className="pb-1">Semana</th>
                            <th className="pb-1">Workbook</th>
                            <th className="pb-1">Speaking</th>
                            <th className="pb-1">Estatus</th>
                          </tr>
                        </thead>
                        <tbody className="text-[11px] text-zinc-300">
                          <tr className="border-b border-zinc-900/50">
                            <td className="py-1">Semana 1</td>
                            <td className="py-1 text-emerald-400">9.5</td>
                            <td className="py-1 text-emerald-400">9.8</td>
                            <td className="py-1 text-zinc-500">Aprobado</td>
                          </tr>
                          <tr className="border-b border-zinc-900/50">
                            <td className="py-1">Semana 2</td>
                            <td className="py-1 text-emerald-400">9.0</td>
                            <td className="py-1 text-emerald-400">9.2</td>
                            <td className="py-1 text-zinc-500">Aprobado</td>
                          </tr>
                          <tr>
                            <td className="py-1">Semana 3</td>
                            <td className="py-1 text-amber-400">Pendiente</td>
                            <td className="py-1 text-amber-400">En Curso</td>
                            <td className="py-1 text-brand-lime font-bold">Activo</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* AI SUPPORT INPUT / SIMULATION */}
                  {selectedEcosystemTool.id === 'ai_support' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="text-[10px] text-zinc-500 uppercase font-black border-b border-zinc-900 pb-1.5">Consulta de Gramática Técnica</div>
                      
                      <form onSubmit={handleAiSupportSubmit} className="flex gap-1.5">
                        <input 
                          type="text" 
                          value={aiSupportQuery}
                          onChange={(e) => setAiSupportQuery(e.target.value)}
                          placeholder="Pregúntame sobre un término técnico..."
                          className="flex-1 bg-black border border-zinc-850 rounded-lg px-2.5 py-1.5 text-[11px] text-[#A8D301] focus:outline-none"
                        />
                        <button type="submit" className="px-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-white font-bold cursor-pointer transition-colors text-[10px]">
                          ENVIAR
                        </button>
                      </form>

                      {isAiSupportTyping && (
                        <p className="text-[10px] text-zinc-500 animate-pulse">Consultando base cognitiva de Little Tec...</p>
                      )}

                      {aiSupportResponse && (
                        <div className="p-2.5 bg-zinc-900 rounded-lg border border-zinc-850 text-zinc-300 text-[10.5px] leading-relaxed">
                          {aiSupportResponse}
                        </div>
                      )}
                    </div>
                  )}

                  {/* DEFAULT RELEVANT DATA PREVIEW */}
                  {selectedEcosystemTool.id !== 'config' && selectedEcosystemTool.id !== 'messages' && selectedEcosystemTool.id !== 'group' && selectedEcosystemTool.id !== 'grades' && selectedEcosystemTool.id !== 'ai_support' && (
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-zinc-500 uppercase">MÉTRICA DEL SISTEMA:</span>
                      <span className="text-[#A8D301] font-black">{selectedEcosystemTool.stats}</span>
                    </div>
                  )}
                </div>

                {/* Status Indicator Bar */}
                <div className="flex items-center justify-between font-mono text-[9px] text-zinc-600 border-t border-zinc-900 pt-3">
                  <span>DISPONIBILIDAD: ONLINE</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${selectedEcosystemTool.status === 'ACTIVE' ? 'bg-[#A8D301]' : selectedEcosystemTool.status === 'PENDING' ? 'bg-amber-400' : 'bg-blue-400'}`} />
                    <span className="uppercase">{selectedEcosystemTool.status}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* EXPLANATORY HOOK MODAL WITH GLASSMORPHISM                      */}
      {/* ------------------------------------------------------------- */}
      {/* ------------------------------------------------------------- */}
      {/* EXPLANATORY & INTERACTIVE MULTI-STEP ADN ACADÉMICO MODAL      */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {isHookModalOpen && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.3 }}
              className="bg-[#050505]/95 border border-zinc-800/80 rounded-3xl w-full max-w-4xl shadow-[0_0_50px_rgba(168,211,1,0.15)] relative overflow-hidden backdrop-blur-xl min-h-[500px] flex flex-col justify-between p-6 md:p-8"
            >
              {/* Subtle top neon border line */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#A8D301] to-transparent" />
              
              {/* Corner ambient glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-lime/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Close button */}
              <button
                onClick={() => {
                  setIsHookModalOpen(false);
                  setHookModalStep('explaining');
                }}
                className="absolute top-5 right-5 p-2 bg-zinc-900/80 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer group active:scale-95 z-30"
              >
                <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {/* RENDER STEP: EXPLAINING */}
              {hookModalStep === 'explaining' && (
                <div className="space-y-6">
                  {/* Centered Title */}
                  <div className="text-center space-y-1 pt-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-brand-lime font-black animate-pulse">SYSTEM_RENDER: DNA_CALIBRATION_ENGINE</span>
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-white tracking-tight leading-none">
                      Descubre tu ADN Académico
                    </h2>
                  </div>

                  {/* 2-Column Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* Left Column: Image */}
                    <div className="relative group overflow-hidden rounded-2xl border border-zinc-850/80 bg-zinc-950 flex items-center justify-center p-1 shadow-inner aspect-square md:aspect-auto md:h-[320px]">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10 pointer-events-none" />
                      <img 
                        src={aiTutorRobot} 
                        alt="Tutor Inteligente de TecLingo" 
                        className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-3 left-3 z-20 font-mono text-[9px] text-zinc-400 bg-black/75 px-2 py-1 rounded border border-zinc-800">
                        SYSTEM_RENDER: ACTIVE_TUTOR
                      </div>
                    </div>

                    {/* Right Column: Copy & Benefits */}
                    <div className="flex flex-col justify-between h-full space-y-5 text-left">
                      <div className="space-y-4">
                        <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                          ¡Personaliza tu Workspace al 100%! El secreto de los alumnos Élite no es estudiar más, sino estudiar con lo que les apasiona. Al calibrar tu ADN Inicial, nuestra IA hackeará tu motivación adaptando cada tarea, lectura y examen a tus gustos personales y a la forma exacta en que procesa tu cerebro.
                        </p>

                        <div className="space-y-2.5">
                          <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-black border-b border-zinc-900 pb-1.5">
                            Beneficios Clave
                          </h4>
                          
                          <ul className="space-y-2">
                            <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                              <span className="text-[#A8D301] text-sm shrink-0 leading-none mt-0.5">🧬</span>
                              <span>
                                <strong className="text-white font-bold">Contenido Adaptado a tus Gustos:</strong> Tu interfaz y ejercicios se diseñarán usando tus pasiones reales: Tecnología, Gaming, Música, Viajes, Arte o Naturaleza. ¡Aprende con lo que amas!
                              </span>
                            </li>
                            <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                              <span className="text-[#A8D301] text-sm shrink-0 leading-none mt-0.5">🧠</span>
                              <span>
                                <strong className="text-white font-bold">Sincronización Cognitiva:</strong> Identificamos si tu canal de aprendizaje es Visual, Auditivo o Kinestésico para entregarte el formato de estudio donde tu cerebro aprende más rápido.
                              </span>
                            </li>
                            <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                              <span className="text-[#A8D301] text-sm shrink-0 leading-none mt-0.5">📊</span>
                              <span>
                                <strong className="text-white font-bold">Diagnóstico de las 5 Skills:</strong> Calibramos tu nivel institucional real en tiempo real (Grammar, Reading, Listening, Speaking y Writing) para evitar frustraciones y asegurar un progreso real.
                              </span>
                            </li>
                            <li className="flex items-start gap-2.5 text-xs text-zinc-200">
                              <span className="text-[#A8D301] text-sm shrink-0 leading-none mt-0.5">🤝</span>
                              <span>
                                <strong className="text-white font-bold">Protocolo de Honestidad:</strong> Una prueba limpia que mapea tu nivel actual de precisión global para desafiarte exactamente en el punto donde necesitas crecer.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* CTA Section */}
                      <div className="space-y-3 pt-2">
                        <button
                          onClick={() => {
                            setHookModalStep('step1');
                          }}
                          className="w-full py-3 bg-[#A8D301] hover:bg-[#bce604] hover:shadow-[0_0_20px_rgba(168,211,1,0.5)] active:scale-[0.98] text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          <Sparkles className="w-4 h-4 text-black fill-current animate-pulse" />
                          <span>¡HACKEAR MI ADN AHORA!</span>
                        </button>
                        
                        <p className="text-center text-[9px] font-mono text-zinc-500 uppercase tracking-wide">
                          ✕ O cierra esta ventana y mantén tu ADN Académico incompleto.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* RENDER STEP: STEP 1 (GUSTOS E INTERESES) */}
              {hookModalStep === 'step1' && (
                <div className="space-y-6 flex-1 flex flex-col justify-between text-left">
                  {/* Step Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
                    <div>
                      <span className="text-[10px] font-mono font-black text-[#A8D301] tracking-widest block uppercase">
                        ACEPTO EL PROTOCOLO: PROTOCOLO DE HONESTIDAD
                      </span>
                      <h3 className="text-2xl font-black text-white tracking-tight uppercase mt-1">
                        ¿QUÉ TE APASIONA?
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-[#A8D301] bg-[#A8D301]/10 px-3 py-1 rounded-full border border-[#A8D301]/20 font-mono tracking-wider">
                        PASO 1 DE 3
                      </span>
                      <p className="text-[10px] text-zinc-500 font-mono uppercase mt-1.5 tracking-wider">
                        HACKEAREMOS TU MOTIVACIÓN CON TUS GUSTOS
                      </p>
                    </div>
                  </div>

                  {/* Grid of Interests (8 Toggle Buttons) */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 my-auto">
                    {[
                      { id: 'tech', label: 'Tecnología', icon: Cpu, emoji: '🚀', desc: 'Gadgets, IA, desarrollo' },
                      { id: 'travel', label: 'Viajes', icon: Globe, emoji: '✈️', desc: 'Culturas, destinos, idiomas' },
                      { id: 'gaming', label: 'Gaming', icon: Box, emoji: '🎮', desc: 'Videojuegos, eSports' },
                      { id: 'art', label: 'Arte & Diseño', icon: Sliders, emoji: '🎨', desc: 'Pintura, moda, estética' },
                      { id: 'music', label: 'Música', icon: Waves, emoji: '🎵', desc: 'Producción, bandas, ritmos' },
                      { id: 'photo', label: 'Fotografía', icon: Camera, emoji: '📷', desc: 'Lentes, composición, video' },
                      { id: 'food', label: 'Gastronomía', icon: Globe, emoji: '🍳', desc: 'Recetas, restaurantes' },
                      { id: 'nature', label: 'Naturaleza', icon: Leaf, emoji: '🌿', desc: 'Aventura, ecología, plantas' },
                    ].map((item) => {
                      const IconComponent = item.icon;
                      const isSelected = selectedInterests.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            setSelectedInterests(prev => 
                              prev.includes(item.id) 
                                ? prev.filter(x => x !== item.id) 
                                : [...prev, item.id]
                            );
                          }}
                          className={`group/item cursor-pointer p-4 rounded-2xl border-2 transition-all flex flex-col justify-between h-28 relative overflow-hidden select-none ${
                            isSelected 
                              ? 'bg-[#0d1410] border-[#A8D301] shadow-[0_0_15px_rgba(168,211,1,0.25)]' 
                              : 'bg-zinc-950/60 border-zinc-900 hover:border-zinc-800'
                          }`}
                        >
                          {/* Selected check indicator */}
                          {isSelected && (
                            <div className="absolute top-2 right-2 bg-[#A8D301] text-black rounded-full p-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </div>
                          )}

                          <div className="flex items-center gap-2">
                            <span className="text-xl">{item.emoji}</span>
                            <div className={`p-1.5 rounded-lg bg-zinc-900 border border-zinc-850 text-zinc-400 group-hover/item:text-white transition-colors`}>
                              <IconComponent className="w-3.5 h-3.5 text-zinc-400" />
                            </div>
                          </div>

                          <div className="space-y-0.5">
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider">{item.label}</h4>
                            <p className="text-[9px] text-zinc-500 truncate font-sans">{item.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Footer Navigation bar */}
                  <div className="flex justify-between items-center border-t border-zinc-900 pt-5 mt-auto">
                    <button
                      onClick={() => setHookModalStep('explaining')}
                      className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-800 text-zinc-400 hover:text-white font-mono font-black text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                    >
                      REGRESAR
                    </button>

                    <button
                      disabled={selectedInterests.length === 0}
                      onClick={() => setHookModalStep('step2')}
                      className={`px-6 py-3 font-mono font-black text-xs uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 shadow-lg cursor-pointer ${
                        selectedInterests.length > 0
                          ? 'bg-[#A8D301] text-black hover:bg-[#bce604] hover:shadow-[0_0_15px_rgba(168,211,1,0.4)] active:scale-[0.98]'
                          : 'bg-zinc-900 border border-zinc-850 text-zinc-600 cursor-not-allowed'
                      }`}
                    >
                      <span>SIGUIENTE PASO: TU CANAL DE APRENDIZAJE &gt;</span>
                    </button>
                  </div>
                </div>
              )}

              {/* RENDER STEP: STEP 2 (CANAL COGNITIVO) */}
              {hookModalStep === 'step2' && (
                <div className="space-y-6 flex-1 flex flex-col justify-between text-left">
                  {/* Step Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
                    <div>
                      <span className="text-[10px] font-mono font-black text-cyan-400 tracking-widest block uppercase">
                        ⚡ CONEXIÓN COGNITIVA
                      </span>
                      <h3 className="text-2xl font-black text-white tracking-tight uppercase mt-1">
                        TU CANAL DE APRENDIZAJE
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-cyan-400 bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-500/20 font-mono tracking-wider">
                        PASO 2 DE 3
                      </span>
                      <p className="text-[10px] text-zinc-500 font-mono uppercase mt-1.5 tracking-wider">
                        SINTONIZA CÓMO TU CEREBRO PROCESA INFORMACIÓN
                      </p>
                    </div>
                  </div>

                  {/* Cognitive channels options (3 wide column layout) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 py-4 my-auto">
                    {[
                      {
                        id: 'visual' as const,
                        title: '👁️ Canal Visual',
                        badge: 'GRÁFICO E INTERACTIVO',
                        desc: 'Procesas información mejor a través de diagramas, mapas conceptuales, lecturas guiadas y simuladores visuales de alta fidelidad.',
                        benefits: 'Retención espacial acelerada, lectura veloz.'
                      },
                      {
                        id: 'auditory' as const,
                        title: '🎧 Canal Auditivo',
                        badge: 'ACENTO Y ESCUCHA ACTIVA',
                        desc: 'Asimilas el inglés con explicaciones orales continuas de la IA, podcasts, dictados adaptativos, y retroalimentación fonética interactiva.',
                        benefits: 'Perfecta pronunciación, asimilación de tonos.'
                      },
                      {
                        id: 'kinesthetic' as const,
                        title: '🏃 Canal Kinestésico',
                        badge: 'APRENDIZAJE BASADO EN ACCIÓN',
                        desc: 'Aprendes haciendo. Prosperas en juegos de rol interactivos, simuladores 360°, y toma de decisiones en tiempo real bajo presión.',
                        benefits: 'Pérdida rápida del miedo, fluidez táctica.'
                      }
                    ].map((style) => {
                      const isSelected = selectedLearningStyle === style.id;
                      return (
                        <div
                          key={style.id}
                          onClick={() => setSelectedLearningStyle(style.id)}
                          className={`group/style cursor-pointer p-5 rounded-2xl border-2 transition-all flex flex-col justify-between min-h-[190px] relative select-none ${
                            isSelected 
                              ? 'bg-[#09151c] border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)]' 
                              : 'bg-zinc-950/60 border-zinc-900 hover:border-zinc-800'
                          }`}
                        >
                          {isSelected && (
                            <div className="absolute top-3 right-3 bg-cyan-400 text-black rounded-full p-0.5">
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                          )}

                          <div className="space-y-2">
                            <span className="font-mono text-[8px] font-black uppercase tracking-widest text-zinc-500 px-2 py-0.5 bg-zinc-900 rounded-md border border-zinc-850">
                              {style.badge}
                            </span>
                            <h4 className="text-sm font-black text-white uppercase tracking-wider">{style.title}</h4>
                            <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">{style.desc}</p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-zinc-900">
                            <span className="text-[9px] font-mono font-bold text-[#A8D301] uppercase tracking-wider block">
                              VENTAJA COGNITIVA: {style.benefits}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Footer Navigation bar */}
                  <div className="flex justify-between items-center border-t border-zinc-900 pt-5 mt-auto">
                    <button
                      onClick={() => setHookModalStep('step1')}
                      className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-800 text-zinc-400 hover:text-white font-mono font-black text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                    >
                      REGRESAR
                    </button>

                    <button
                      disabled={selectedLearningStyle === null}
                      onClick={() => setHookModalStep('step3')}
                      className={`px-6 py-3 font-mono font-black text-xs uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 shadow-lg cursor-pointer ${
                        selectedLearningStyle !== null
                          ? 'bg-cyan-400 text-black hover:bg-cyan-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] active:scale-[0.98]'
                          : 'bg-zinc-900 border border-zinc-850 text-zinc-600 cursor-not-allowed'
                      }`}
                    >
                      <span>SIGUIENTE PASO: PROTOCOLO DE HONESTIDAD &gt;</span>
                    </button>
                  </div>
                </div>
              )}

              {/* RENDER STEP: STEP 3 (PROTOCOL DE HONESTIDAD & CALIBRACIÓN ACADÉMICA) */}
              {hookModalStep === 'step3' && (
                <div className="space-y-6 flex-1 flex flex-col justify-between text-left">
                  {/* Step Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
                    <div>
                      <span className="text-[10px] font-mono font-black text-[#A8D301] tracking-widest block uppercase">
                        🔒 VALIDACIÓN ACADÉMICA
                      </span>
                      <h3 className="text-2xl font-black text-white tracking-tight uppercase mt-1">
                        SINCRO DE SKILLS & PROTOCOLO
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-[#A8D301] bg-[#A8D301]/10 px-3 py-1 rounded-full border border-[#A8D301]/20 font-mono tracking-wider">
                        PASO 3 DE 3
                      </span>
                      <p className="text-[10px] text-zinc-500 font-mono uppercase mt-1.5 tracking-wider">
                        TU COMPROMISO CON LA EXCELENCIA INDIVIDUAL
                      </p>
                    </div>
                  </div>

                  {/* Grid layout containing protocol terms & dynamic diagnostics simulation */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4 my-auto">
                    {/* Left side: Honest declaration box */}
                    <div className="space-y-4 flex flex-col justify-between">
                      <div className="p-5 bg-zinc-950/80 border border-zinc-850 rounded-2xl relative overflow-hidden flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-[#A8D301]" />
                            <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider">
                              PROTOCOLO DE HONESTIDAD ACADÉMICA
                            </h4>
                          </div>
                          
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                            Para asegurar que los algoritmos de calibración y el tutor personal de TecLingo funcionen con un 100% de precisión, te comprometes a realizar todas las dinámicas e interacciones iniciales utilizando únicamente tu conocimiento propio, sin ayuda de traductores ni herramientas externas.
                          </p>

                          <p className="text-[10px] text-zinc-500 italic leading-relaxed">
                            "Un mapa de diagnóstico limpio permite a la inteligencia artificial desafiarte exactamente en el punto de fricción cognitiva donde tu cerebro expandirá su bilingüismo."
                          </p>
                        </div>

                        {/* Interactive Acceptance Toggle */}
                        <div 
                          onClick={() => setAgreedToHonesty(!agreedToHonesty)}
                          className={`mt-4 p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 select-none ${
                            agreedToHonesty 
                              ? 'bg-[#0e1611] border-[#A8D301] text-white' 
                              : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                            agreedToHonesty ? 'bg-[#A8D301] border-[#A8D301] text-black' : 'border-zinc-700 bg-black/40'
                          }`}>
                            {agreedToHonesty && <span className="text-xs font-black">✓</span>}
                          </div>
                          <span className="text-xs font-mono font-black uppercase tracking-wider">
                            ACEPTO EL PROTOCOLO DE HONESTIDAD
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right side: Dynamic Diagnostic Skills Calibration Visualizer */}
                    <div className="p-5 bg-zinc-950/80 border border-zinc-850 rounded-2xl space-y-4 text-left flex flex-col justify-between">
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                          CALIBRANDO CANAL Y REQUISITOS
                        </h4>
                        <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                          Sincronizando de forma óptima con tus gustos y el canal cognitivo <span className="text-cyan-400 font-bold uppercase">{selectedLearningStyle}</span>.
                        </p>
                      </div>

                      {/* Mocked Diagnostic Skill Bars with nice labels and percentage animations */}
                      <div className="space-y-3 pt-2">
                        {[
                          { label: 'GRAMMAR STABILITY', percent: '85%', color: 'bg-cyan-400' },
                          { label: 'VOCABULARY DEPTH', percent: '70%', color: 'bg-[#A8D301]' },
                          { label: 'LISTENING SPEED', percent: '90%', color: 'bg-cyan-400' },
                          { label: 'FLUENCY VELOCITY', percent: '65%', color: 'bg-[#A8D301]' },
                          { label: 'WRITING STRUCTURE', percent: '75%', color: 'bg-cyan-400' },
                        ].map((skill, sIdx) => (
                          <div key={sIdx} className="space-y-1">
                            <div className="flex justify-between text-[8px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                              <span>{skill.label}</span>
                              <span className="text-white font-mono">{skill.percent}</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden p-[1px] border border-zinc-850">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: skill.percent }}
                                transition={{ duration: 1.5, delay: sIdx * 0.15 }}
                                className={`${skill.color} h-full rounded-full`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="text-center pt-2 font-mono text-[9px] text-[#A8D301] uppercase tracking-widest animate-pulse">
                        ● LISTO PARA INYECTAR ADN ACADÉMICO
                      </div>
                    </div>
                  </div>

                  {/* Footer Navigation bar */}
                  <div className="flex justify-between items-center border-t border-zinc-900 pt-5 mt-auto">
                    <button
                      onClick={() => setHookModalStep('step2')}
                      className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-800 text-zinc-400 hover:text-white font-mono font-black text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                    >
                      REGRESAR
                    </button>

                    <button
                      disabled={!agreedToHonesty}
                      onClick={() => setHookModalStep('completed')}
                      className={`px-6 py-3 font-mono font-black text-xs uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 shadow-lg cursor-pointer ${
                        agreedToHonesty
                          ? 'bg-[#A8D301] text-black hover:bg-[#bce604] hover:shadow-[0_0_20px_rgba(168,211,1,0.5)] active:scale-[0.98]'
                          : 'bg-zinc-900 border border-zinc-850 text-zinc-600 cursor-not-allowed'
                      }`}
                    >
                      <span>HACKEAR MI ADN ACADÉMICO AHORA</span>
                      <Zap className="w-4 h-4 text-black fill-current animate-pulse" />
                    </button>
                  </div>
                </div>
              )}

              {/* RENDER STEP: COMPLETED (GLORIOUS SUCCESS SCREEN) */}
              {hookModalStep === 'completed' && (
                <div className="space-y-6 flex-1 flex flex-col justify-between text-center p-4">
                  <div className="space-y-4 my-auto">
                    {/* Glowing Success Logo */}
                    <div className="mx-auto w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                      <Trophy className="w-8 h-8 text-[#A8D301] animate-bounce" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-black text-[#A8D301] uppercase tracking-widest block">
                        ADN ACADÉMICO INYECTADO CORRECTAMENTE
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase">
                        SINCRO COMPLETA CON TU CEREBRO
                      </h3>
                      <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
                        ¡Felicitaciones! Has alineado con éxito tus gustos, canal de procesamiento y compromiso bilingüe. Tu Workspace ha mutado para personalizar tu aprendizaje de forma exponencial.
                      </p>
                    </div>

                    {/* Summary Badges Panel */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto pt-4 text-left">
                      <div className="p-3.5 bg-zinc-950/60 border border-zinc-850 rounded-xl">
                        <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">MIS PASIONES</span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedInterests.map((interestId) => (
                            <span key={interestId} className="px-2 py-0.5 bg-[#A8D301]/10 border border-[#A8D301]/20 text-[#A8D301] font-mono text-[9px] font-bold uppercase rounded">
                              {interestId === 'tech' && '🚀 TEC'}
                              {interestId === 'travel' && '✈️ VIAJES'}
                              {interestId === 'gaming' && '🎮 GAME'}
                              {interestId === 'art' && '🎨 ARTE'}
                              {interestId === 'music' && '🎵 MÚSICA'}
                              {interestId === 'photo' && '📷 PHOTO'}
                              {interestId === 'food' && '🍳 COCINA'}
                              {interestId === 'nature' && '🌿 NATURALEZA'}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-3.5 bg-zinc-950/60 border border-zinc-850 rounded-xl">
                        <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">CANAL SELECCIONADO</span>
                        <span className="px-2.5 py-0.5 bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 font-mono text-[9px] font-black uppercase rounded block w-fit">
                          {selectedLearningStyle === 'visual' && '👁️ VISUAL'}
                          {selectedLearningStyle === 'auditory' && '🎧 AUDITIVO'}
                          {selectedLearningStyle === 'kinesthetic' && '🏃 KINESTÉSICO'}
                        </span>
                      </div>
                    </div>

                    {/* XP Boost alert box */}
                    <div className="p-3 bg-[#0a110f] border border-[#A8D301]/20 rounded-xl max-w-md mx-auto mt-2">
                      <p className="text-[10px] font-mono font-black text-[#A8D301] uppercase tracking-wider">
                        ⚡ ¡SINCRO ÉLITE ACTIVA! RECOMPENSA DE XP X2 HABILITADA PARA LAS PRÓXIMAS 48 HORAS.
                      </p>
                    </div>
                  </div>

                  {/* Final Close Action */}
                  <div className="pt-4 border-t border-zinc-900 max-w-md mx-auto w-full">
                    <button
                      onClick={() => {
                        setIsHookModalOpen(false);
                        setHookModalStep('explaining');
                      }}
                      className="w-full py-3 bg-[#A8D301] hover:bg-[#bce604] hover:shadow-[0_0_20px_rgba(168,211,1,0.5)] active:scale-[0.98] text-black font-black font-mono text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>CERRAR E IR AL WORKSPACE</span>
                      <span>&gt;</span>
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* DALLAS VIP PORTAL MODAL (ACCESO RESTRINGIDO)                   */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {showDallasModal && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.3 }}
              className="bg-[#03070c]/98 border border-zinc-800/80 rounded-3xl w-full max-w-4xl shadow-[0_0_50px_rgba(34,211,238,0.15)] relative overflow-hidden backdrop-blur-xl grid grid-cols-1 md:grid-cols-12 min-h-[500px]"
            >
              {/* Left Column: Identidad Élite (md:col-span-5) */}
              <div className="md:col-span-5 bg-gradient-to-b from-[#021826] to-[#010910] p-8 flex flex-col justify-between relative overflow-hidden min-h-[300px] md:min-h-full border-r border-zinc-900/60 text-left">
                {/* Subtle top neon border line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
                
                {/* Concentric vector circles / orbit patterns at the bottom-right of the left column */}
                <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full border border-cyan-500/10 pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full border border-cyan-500/5 pointer-events-none" />
                <div className="absolute -bottom-32 -right-32 w-88 h-88 rounded-full border border-cyan-500/5 pointer-events-none" />

                {/* Top Section */}
                <div className="space-y-6 relative z-10">
                  {/* Cube icon rounding container with cyan glow */}
                  <div className="w-14 h-14 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.25)]">
                    <Box className="w-7 h-7 text-[#22D3EE] animate-pulse" />
                  </div>

                  {/* Title DALLAS VIP PORTAL in bold display cursive/italic typography */}
                  <div className="space-y-1">
                    <h2 className="text-3xl md:text-4xl font-black italic text-white tracking-tight leading-none uppercase font-sans">
                      DALLAS
                    </h2>
                    <h2 className="text-3xl md:text-4xl font-black italic text-white tracking-tight leading-none uppercase font-sans">
                      VIP PORTAL
                    </h2>
                  </div>
                </div>

                {/* Bottom Section: Avatar row + community label */}
                <div className="space-y-4 relative z-10 pt-12 md:pt-0">
                  {/* Overlapped avatars */}
                  <div className="flex items-center">
                    {/* Avatar 1 */}
                    <div className="w-9 h-9 rounded-full bg-zinc-900 border-2 border-zinc-950 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-lg select-none">
                      <span className="text-[10px]">👩‍💻</span>
                    </div>
                    {/* Avatar 2 */}
                    <div className="w-9 h-9 rounded-full bg-zinc-900 border-2 border-zinc-950 flex items-center justify-center text-xs font-bold text-white shrink-0 -ml-3 shadow-lg select-none">
                      <span className="text-[10px]">👨‍💻</span>
                    </div>
                    {/* Avatar 3 */}
                    <div className="w-9 h-9 rounded-full bg-zinc-900 border-2 border-zinc-950 flex items-center justify-center text-xs font-bold text-white shrink-0 -ml-3 shadow-lg select-none">
                      <span className="text-[10px]">👩‍🚀</span>
                    </div>
                    {/* Counter Circle */}
                    <div className="w-9 h-9 rounded-full bg-cyan-950 border-2 border-zinc-950 flex items-center justify-center font-mono text-[10px] font-black text-[#22D3EE] shrink-0 -ml-3 shadow-lg select-none">
                      +82
                    </div>
                  </div>

                  {/* Exclusivo Elite TecLingo text */}
                  <div className="text-[10px] font-mono font-black text-[#22D3EE] tracking-widest uppercase">
                    EXCLUSIVO ELITE TECLINGO
                  </div>
                </div>
              </div>

              {/* Right Column: Requisitos y Progreso (md:col-span-7) */}
              <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between text-left relative min-h-[400px]">
                {/* Close Button */}
                <button
                  onClick={() => setShowDallasModal(false)}
                  className="absolute top-4 right-4 p-2 bg-zinc-950/80 hover:bg-zinc-900 rounded-full border border-zinc-850 text-zinc-400 hover:text-white transition-all cursor-pointer group active:scale-95 z-30"
                >
                  <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                </button>

                {/* Section Content Stack */}
                <div className="space-y-6 flex-1 pr-2">
                  
                  {/* Header Title & Sub */}
                  <div className="space-y-2 pt-2 md:pt-0">
                    <h3 className="text-xl md:text-2xl font-black text-white tracking-tight font-sans uppercase">
                      PORTAL DE INMERSIÓN TOTAL
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans max-w-lg">
                      ¿Estás listo para teletransportarte? Cruza el portal y practica tu inglés en una oficina real de Dallas o en un aeropuerto internacional mediante Realidad Virtual 360°.
                    </p>
                  </div>

                  {/* Tarjeta de Requisito de Élite with Gold border */}
                  <div className="bg-[#0b0f19]/80 border border-yellow-500/30 rounded-2xl p-5 relative overflow-hidden shadow-inner">
                    <div className="absolute top-4 right-4 text-yellow-500/80">
                      <Lock className="w-5 h-5" />
                    </div>
                    
                    <div className="space-y-4">
                      {/* Subtitle */}
                      <span className="text-[10px] font-mono font-black text-yellow-500 uppercase tracking-widest block">
                        ⚡ REQUISITO DE ÉLITE
                      </span>
                      
                      {/* Highlighted Goal Text */}
                      <h4 className="text-lg md:text-xl font-black italic text-white tracking-tight uppercase leading-none">
                        90% DE PROGRESO ACADÉMICO
                      </h4>

                      {/* State/Progress bars */}
                      <div className="space-y-1.5 pt-2">
                        <div className="flex justify-between font-mono text-[9px] text-zinc-500 font-black uppercase tracking-wider">
                          <span>ESTADO ACTUAL</span>
                          <span className="text-[#22D3EE]">75%</span>
                        </div>
                        <div className="w-full bg-zinc-900/60 h-2 rounded-full overflow-hidden p-[1px] border border-zinc-850">
                          <div 
                            className="bg-[#22D3EE] h-full rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-all duration-500" 
                            style={{ width: '75%' }} 
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Escenarios Globales micro-block */}
                  <div className="flex items-center gap-3.5 p-3.5 bg-zinc-950/40 border border-zinc-900 rounded-xl">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center justify-center text-[#A8D301] shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-[10px] font-mono font-black text-white uppercase tracking-wider">
                        ESCENARIOS GLOBALES
                      </h5>
                      <p className="text-[10px] text-zinc-500 font-sans mt-0.5">
                        Dallas Office, London Airport, NYC Coffee Shop.
                      </p>
                    </div>
                  </div>

                  {/* Motivation Block with subtle background and neón border/text */}
                  <div className="p-4 bg-[#0a110f] border border-[#A8D301]/20 rounded-xl">
                    <p className="text-[10px] font-mono font-black text-[#A8D301] text-center leading-relaxed uppercase tracking-wider">
                      "SIGUE SUBIENDO EL VOLTAJE DE TU APRENDIZAJE. AL LLEGAR AL 90%, EL PORTAL SE ABRIRÁ Y TU VISOR VR COBRARÁ VIDA."
                    </p>
                  </div>

                </div>

                {/* Base Action Button */}
                <div className="pt-4 mt-auto">
                  <button
                    onClick={() => setShowDallasModal(false)}
                    className="w-full py-3 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 hover:text-white font-mono font-black text-xs uppercase tracking-widest rounded-xl transition-all border border-zinc-800/80 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>VOLVER AL DASHBOARD</span>
                    <span>&gt;</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
