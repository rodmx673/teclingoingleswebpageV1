'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, Users, Compass, Sparkles, BarChart3, 
  Library, Lock, Trophy, Flame, Star, Bot, ArrowRight, Activity,
  BookOpen, CheckCircle2, Clock, ArrowUpRight, ClipboardList, ShieldCheck,
  ArrowDownCircle
} from 'lucide-react';
import { AILoader } from '../ui/AILoader';
import { useApp } from '../../context/AppContext';
import { HoverPeekLink } from '../ui/HoverPeekLink';

// Categories data for orbital system
interface OrbitalNode {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

const ORBITAL_CATEGORIES: OrbitalNode[] = [
  { 
    id: 'students', 
    title: 'Estudiantes', 
    description: 'Accede a tus cursos interactivos, laboratorios de pronunciación con Little Tec y mide tu progreso diario.',
    icon: GraduationCap 
  },
  { 
    id: 'teachers', 
    title: 'Docentes', 
    description: 'Consola integral para el seguimiento de alumnos, diseño de rúbricas automáticas con IA y calibración de dictados.',
    icon: Users 
  },
  { 
    id: 'directors', 
    title: 'Directores', 
    description: 'Métricas de aprovechamiento SEP, reportes de plantel, control administrativo e histórico de asistencia.',
    icon: Compass 
  },
  { 
    id: 'ai-tools', 
    title: 'AI Practice Tools', 
    description: 'Entrena tu comprensión con simuladores de entrevistas, laboratorios de dictado adaptativo y chats por voz.',
    icon: Sparkles 
  },
  { 
    id: 'bi', 
    title: 'Business Intelligence', 
    description: 'Analíticas avanzadas con modelos de regresión predictivos para prevenir la deserción estudiantil.',
    icon: BarChart3 
  },
  { 
    id: 'catalog', 
    title: 'Academic Catalog', 
    description: 'Planes de estudios alineados al Marco Común Europeo (MCER), vocabularios especializados e infografías.',
    icon: Library 
  },
  { 
    id: 'access', 
    title: 'Access Control', 
    description: 'Autenticación inteligente basada en roles, resguardo de claves encriptadas y sincronización escolar.',
    icon: Lock 
  },
  { 
    id: 'achievements', 
    title: 'Certificación TOEFL', 
    description: 'Plataforma alineada al MCER para preparación B1/B2. Cumple con los requisitos de titulación del TecNM mediante simuladores de examen y monitoreo de competencias.',
    icon: ShieldCheck 
  },
];

export function OrbitalNavigator() {
  const { setCurrentView } = useApp();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [rotation, setRotation] = useState<number>(-90); // Start with index 0 at the top (-90 deg)
  const [radius, setRadius] = useState<number>(220);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [isCenterHovered, setIsCenterHovered] = useState<boolean>(false);

  const [reviewItems, setReviewItems] = useState(() => {
    const saved = localStorage.getItem('teclingo_review_items');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return [
      { id: 'st-1', name: 'Alonso Martínez', phrase: "Deploying the containerized application", score: 92, date: 'Hace 5 min', approved: false },
      { id: 'st-2', name: 'Camila Rosales', phrase: "We need to optimize our backend response", score: 78, date: 'Hace 15 min', approved: false },
      { id: 'st-3', name: 'Diego Domínguez', phrase: "Let's debug this segment of code together", score: 98, date: 'Hace 1 hora', approved: true },
    ];
  });

  // Sync back to local storage
  useEffect(() => {
    localStorage.setItem('teclingo_review_items', JSON.stringify(reviewItems));
  }, [reviewItems]);

  // Listener to read fresh values if they change in dashboard
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('teclingo_review_items');
      if (saved) {
        try {
          setReviewItems(JSON.parse(saved));
        } catch (e) {}
      }
    };
    window.addEventListener('storage', handleStorageChange);
    // Also poll every 1 second to update preview if user approved anything inside the dashboard
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleApproveFromPreview = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card click
    setReviewItems(prev => prev.map(item => item.id === id ? { ...item, approved: true } : item));
  };

  // Responsive radius tracking
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setRadius(120);
      } else if (window.innerWidth < 1024) {
        setRadius(175);
      } else {
        setRadius(230);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Continuous auto-rotation loop
  useEffect(() => {
    const isHovered = hoveredIndex !== null;
    if (!isAutoPlaying || isHovered || isCenterHovered) {
      return;
    }

    let animationFrameId: number;
    const updateRotation = () => {
      // 360 degrees in 50 seconds = 360 / (50 * 60) = 0.12 degrees per frame at 60fps
      setRotation((prev) => prev + 0.12);
      animationFrameId = requestAnimationFrame(updateRotation);
    };

    animationFrameId = requestAnimationFrame(updateRotation);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isAutoPlaying, hoveredIndex, isCenterHovered]);

  // Handle auto-resume timer when manually selected
  useEffect(() => {
    if (!isAutoPlaying) {
      const timer = setTimeout(() => {
        setIsAutoPlaying(true);
      }, 8000); // Resume after 8 seconds of inactivity
      return () => clearTimeout(timer);
    }
  }, [isAutoPlaying, selectedIndex]);

  // Shortest path orbital rotation engine
  const handleSelectNode = (index: number) => {
    const currentNormalized = ((rotation % 360) + 360) % 360;
    const nominalTarget = -(index * 45) - 90;
    const nominalNormalized = ((nominalTarget % 360) + 360) % 360;

    let diff = nominalNormalized - currentNormalized;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    const newRotation = rotation + diff;
    setRotation(newRotation);
    setSelectedIndex(index);
    setIsAutoPlaying(false); // Pause auto rotation on manual select
  };

  const selectedNode = ORBITAL_CATEGORIES[selectedIndex];

  // Symmetrical coordinates computation (X, Y)
  const nodesWithCoordinates = useMemo(() => {
    return ORBITAL_CATEGORIES.map((node, index) => {
      const angleInDegrees = index * 45;
      const angleInRadians = (angleInDegrees * Math.PI) / 180;
      const x = Math.cos(angleInRadians) * radius;
      const y = Math.sin(angleInRadians) * radius;
      return {
        ...node,
        index,
        x,
        y
      };
    });
  }, [radius]);

  return (
    <section id="orbital-navigator" className="relative w-full bg-black py-16 overflow-hidden border-t border-zinc-900 z-35">
      {/* Dynamic Ambient Blur Backgrounds */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20" />
      <div className="absolute bottom-[-100px] left-[10%] w-[500px] h-[300px] bg-brand-green/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[300px] bg-brand-lime/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* ==================== THE REQUESTED STATS BANNER SECTION ==================== */}
        <div className="w-full bg-[#030303] border border-zinc-900 rounded-[30px] p-6 md:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-lime/5 via-transparent to-brand-green/3 pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Main Title Block */}
            <div className="lg:col-span-7 space-y-3.5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-brand-green/10 border border-brand-lime/25 rounded-full">
                <Activity className="w-3.5 h-3.5 text-brand-lime animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest font-black text-brand-lime">
                  New: AI Learning Engine 2.0
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter bg-gradient-to-r from-brand-lime to-brand-green bg-clip-text text-transparent leading-none py-1 select-none">
                APRENDE. PRACTICA. PROGRESA.
              </h2>
              <div className="text-xs md:text-sm font-black tracking-[0.15em] text-brand-lime uppercase select-none">
                INTELIGENCIA ARTIFICIAL AL SERVICIO DE LA EDUCACIÓN
              </div>
              <div className="text-xs text-zinc-400 max-w-lg leading-relaxed">
                Navega a través de nuestros módulos institucionales y laboratorios inteligentes. Nuestra IA calibra tu pronunciación técnica en tiempo real. Pasa el cursor para ver el <HoverPeekLink text="Dashboard del Alumno" href="#students" /> y monitorear tu progreso.
              </div>
            </div>

            {/* Right Quick Stats Badges Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              
              {/* Stat 1: 2 d racha */}
              <div className="bg-neutral-950 border border-zinc-900/60 rounded-2xl p-4 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-orange-500/40 hover:shadow-[0_0_20px_rgba(249,115,22,0.06)] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 mb-2 shadow-[0_0_10px_rgba(249,115,22,0.1)]">
                  <Flame className="w-5 h-5 fill-current animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
                <span className="text-base font-black text-white tracking-tight">2 d racha</span>
                <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Días Seguidos</span>
              </div>

              {/* Stat 2: 430 XP */}
              <div className="bg-neutral-950 border border-zinc-900/60 rounded-2xl p-4 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-yellow-500/40 hover:shadow-[0_0_20px_rgba(234,179,8,0.06)] transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 mb-2 shadow-[0_0_10px_rgba(234,179,8,0.1)]">
                  <Star className="w-5 h-5 fill-current animate-pulse" />
                </div>
                <span className="text-base font-black text-white tracking-tight">430 XP</span>
                <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Total Puntos</span>
              </div>

            </div>
          </div>
        </div>
        {/* ============================================================================ */}

        {/* ORBIT SYSTEM INTERACTIVE WORKSPACE */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="space-y-1.5">
            <span className="text-[9px] font-mono font-bold tracking-[0.3em] text-brand-lime uppercase block">
              ECOSISTEMA INTEGRADOR TEC LINGO
            </span>
            <h3 className="text-xl md:text-3xl font-black text-white uppercase tracking-tight">
              ENRUTADOR ORBITAL DINÁMICO
            </h3>
            <p className="text-xs text-zinc-400 max-w-xl mx-auto">
              Navega de forma fluida haciendo clic en cualquier nodo para rotar la matriz de módulos institucionales.
            </p>
          </div>

          {/* Interactive Wheel & Center Info card Container */}
          <div id="orbital-routing-wheel-container" className="relative w-full min-h-[580px] lg:min-h-[640px] flex items-center justify-center select-none overflow-visible mt-6">
            
            {/* Background dashed concentric orbital paths */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="absolute w-[240px] h-[240px] md:w-[350px] md:h-[350px] lg:w-[460px] lg:h-[460px] rounded-full border border-dashed border-zinc-900" />
              <div className="absolute w-[220px] h-[220px] md:w-[320px] md:h-[320px] lg:w-[420px] lg:h-[420px] rounded-full border border-dashed border-zinc-900/30" />
              <div className="absolute w-[160px] h-[160px] md:w-[240px] md:h-[240px] lg:w-[300px] lg:h-[300px] rounded-full border border-zinc-900/10" />
            </div>

            {/* THE ROTATING WHEEL CONTAINER */}
            <motion.div
              animate={{ rotate: rotation }}
              transition={{ type: 'spring', stiffness: 55, damping: 14, mass: 1 }}
              className="absolute w-[180px] h-[180px] md:w-[280px] md:h-[280px] lg:w-[380px] lg:h-[380px] flex items-center justify-center"
              style={{ transformOrigin: 'center center' }}
            >
              {nodesWithCoordinates.map((node) => {
                const isSelected = selectedIndex === node.index;
                const isHovered = hoveredIndex === node.index;
                const NodeIcon = node.icon;

                return (
                  <motion.div
                    key={node.id}
                    className="absolute cursor-pointer flex flex-col items-center justify-center z-20"
                    style={{
                      left: `calc(50% + ${node.x}px)`,
                      top: `calc(50% + ${node.y}px)`,
                      x: '-50%',
                      y: '-50%',
                    }}
                    onClick={() => handleSelectNode(node.index)}
                    onMouseEnter={() => setHoveredIndex(node.index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {/* The counter-rotated internal wrapper to keep the entire node structure upright */}
                    <motion.div
                      animate={{ 
                        rotate: -rotation,
                        scale: isSelected ? 1.15 : isHovered ? 1.05 : 0.95
                      }}
                      transition={{ type: 'spring', stiffness: 80, damping: 12 }}
                      className="flex flex-col items-center justify-center"
                    >
                      {/* The circular button */}
                      <div
                        className={`w-12 h-12 md:w-14 md:h-14 rounded-full border flex items-center justify-center relative transition-colors ${
                          isSelected
                            ? 'bg-gradient-to-tr from-brand-lime to-brand-green text-black border-brand-lime shadow-[0_0_24px_rgba(168,211,1,0.35)]'
                            : 'bg-neutral-950 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700 hover:bg-zinc-900'
                        }`}
                      >
                        <NodeIcon className="w-5 h-5 md:w-6 md:h-6" />
                      </div>

                      {/* Permanent sub-label for each category, perfectly legibly oriented */}
                      <span className={`text-[10px] md:text-xs font-black uppercase tracking-widest text-center mt-2.5 whitespace-nowrap select-none transition-all duration-300 ${
                        isSelected 
                          ? 'text-[#84cc16] drop-shadow-[0_0_8px_rgba(132,204,22,0.4)]' 
                          : 'text-neutral-400 font-bold hover:text-white'
                      }`}>
                        {node.title.toUpperCase()}
                      </span>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CENTRAL STAGE ORB & PREVIEW CARD */}
            <div className="absolute w-[240px] h-[240px] md:w-[300px] md:h-[300px] lg:w-[350px] lg:h-[350px] flex items-center justify-center z-30 pointer-events-none">
              
              {/* Glowing background orb (breathing effect behind card) */}
              <div className="absolute inset-4 pointer-events-none opacity-40">
                <AILoader isProcessing={true} message="NAV MATRIX" size="md" variant="tec-lime" />
              </div>

              {/* The Glassmorphic Central Preview Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, scale: 0.88, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, y: -5 }}
                  transition={{ duration: 0.3 }}
                  onMouseEnter={() => setIsCenterHovered(true)}
                  onMouseLeave={() => setIsCenterHovered(false)}
                  className="absolute bg-black/85 backdrop-blur-md border border-zinc-800 flex flex-col items-center justify-center p-4 text-center pointer-events-auto shadow-[inset_0_4px_16px_rgba(255,255,255,0.03),0_12px_40px_rgba(0,0,0,0.95)] overflow-hidden transition-all duration-300 w-[180px] h-[180px] md:w-[220px] md:h-[220px] lg:w-[250px] lg:h-[250px] rounded-full"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-brand-lime/10 to-transparent pointer-events-none" />

                  {/* Icon reflection above */}
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-brand-lime mb-2 shadow-inner">
                    {React.createElement(selectedNode.icon, { className: "w-4 h-4" })}
                  </div>

                  {/* Info texts */}
                  <h4 className="text-xs md:text-sm font-black text-white uppercase tracking-wider mb-1 px-1">
                    {selectedNode.title}
                  </h4>
                  <p className="text-[8.5px] md:text-[10px] text-zinc-400 leading-normal max-w-[190px] mb-3 px-1 min-h-[48px] overflow-hidden flex items-center justify-center">
                    {selectedNode.description}
                  </p>

                  {/* Custom direct action button inside the central card */}
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setCurrentView(selectedNode.id);
                    }}
                    className="px-4 py-1.5 md:px-5 md:py-2 rounded-full bg-gradient-to-r from-brand-lime to-brand-green text-black font-black text-[8px] md:text-[9.5px] uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:shadow-[0_0_15px_rgba(168,211,1,0.3)] transition-all"
                  >
                    <span>Ingresar al Módulo</span>
                    <ArrowRight className="w-3 h-3 text-black" />
                  </motion.button>
                </motion.div>
              </AnimatePresence>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
