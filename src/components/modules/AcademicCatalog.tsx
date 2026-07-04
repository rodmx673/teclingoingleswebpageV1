import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { StudentAuditData } from '../../types';
import { 
  Library, BookOpen, ShieldAlert, FileCode, CheckCircle, 
  ArrowLeft, RefreshCw, Upload, FileJson, Layers, Settings,
  Users, ChevronRight, ClipboardCheck, ArrowUpRight, Play, Pause, Volume2, ShieldCheck, HelpCircle,
  GraduationCap, Star, BookOpenCheck, Compass, Send, Sparkles, ArrowRight
} from 'lucide-react';

interface CurriculumModule {
  topic: string;
  duration: string;
}

interface CurriculumLevel {
  level: string;
  units: number;
  weeks: string[];
  vocabulary: string[];
  modules: CurriculumModule[];
}

const defaultCurriculum: CurriculumLevel[] = [
  {
    level: 'A1 - Beginner (Inicial Tech)',
    units: 4,
    weeks: ['Semana 01 - Personal Profiles', 'Semana 02 - Coding Vocabulary', 'Semana 03 - Server Architectures', 'Semana 04 - API REST Verbs'],
    vocabulary: ['Greetings', 'Subject Pronouns', 'Verb Be', 'Tech Titles', 'Nationality', 'Age Syntax'],
    modules: [
      { topic: 'The Mandatory Subject Pronoun (Sujeto Obligatorio)', duration: '4 Horas Teóricas' },
      { topic: 'Tech Roles & Workplace Introduction', duration: '6 Horas de Laboratorio' },
      { topic: 'Speaking: 1-Minute Recruiter Pitch V1', duration: '8 Horas Prácticas' }
    ]
  },
  {
    level: 'A2 - Elementary (Estructuras de Flujo)',
    units: 4,
    weeks: ['Semana 05 - Agile Scrum Basics', 'Semana 06 - UI Components Vocabulary', 'Semana 07 - Frontend Frameworks', 'Semana 08 - Git Branching Flow'],
    vocabulary: ['Scrum Terms', 'Gerunds -ing', 'Action Verbs', 'UI Selectors', 'State Management'],
    modules: [
      { topic: 'Present Continuous in Sprints', duration: '5 Horas Teóricas' },
      { topic: 'Interactive UI Vocabulary Simulation', duration: '5 Horas de Laboratorio' },
      { topic: 'Git Flow & Team Peer Review Speaking', duration: '8 Horas de Conversación' }
    ]
  },
  {
    level: 'B1 - Intermediate (Base de Datos & Cloud)',
    units: 6,
    weeks: ['Semana 09 - Relational Databases', 'Semana 10 - Non-Relational NoSQL', 'Semana 11 - Docker Containers', 'Semana 12 - CI/CD Pipelines'],
    vocabulary: ['Queries', 'Tables', 'Docker Commands', 'Pipelines', 'Build Logs', 'Kubernetes Clusters'],
    modules: [
      { topic: 'Passive Voice in Deployments', duration: '6 Horas Teóricas' },
      { topic: 'Docker Orchestration and Logs', duration: '6 Horas de Laboratorio' },
      { topic: 'Speaking: Error Diagnostics Pitch', duration: '8 Horas Prácticas' }
    ]
  }
];

// Unified source of truth for weekly academic content (PDF material)
const weeklyAcademicMaterial: Record<string, {
  weekTitle: string;
  grammarTitle: string;
  grammarTableHeaders: string[];
  grammarTableRows: { col1: string; col2: string; col3: string }[];
  rules: string[];
  tipTitle: string;
  tipText: string;
  kpiTitle: string;
  kpiLabel: string;
}> = {
  "Semana 01 - Personal Profiles": {
    weekTitle: "SEMANA 01 • ACADEMIC MATERIAL: SALUDOS, PRESENTACIONES PERSONALES Y CORTESÍA BÁSICA",
    grammarTitle: "THE MANDATORY SUBJECT PRONOUNS (SUJETO OBLIGATORIO)",
    grammarTableHeaders: ["Subject Pronoun", "Verb Be (Simple)", "Example Syntax"],
    grammarTableRows: [
      { col1: "I", col2: "am", col3: "I am a support engineer." },
      { col1: "You", col2: "are", col3: "You are ready for TOEFL." },
      { col1: "He / She / It", col2: "is", col3: "It is bound to port 3000." },
      { col1: "We / They", col2: "are", col3: "They are from Monterrey." }
    ],
    rules: [
      "En inglés, a diferencia del español, NUNCA se omite el pronombre sujeto. 'Es un ingeniero' se traduce obligatoriamente como 'He/She is an engineer'.",
      "El pronombre 'It' es de presencia obligatoria en sistemas informáticos, servidores, estados operativos de error o sentencias meteorológicas.",
      "Fórmulas de Cortesía: Complementa las interacciones con 'Nice to meet you', 'Good morning' y formas formales de presentarse ante evaluadores."
    ],
    tipTitle: "TOEFL Prep Tip:",
    tipText: "En la sección de Structure & Written Expression, los reactivos suelen inducir al error omitiendo el sujeto 'It' antes de verbos meteorológicos o de estado. Recuerda siempre verificar su presencia explícita en la oración evaluada.",
    kpiTitle: "Indicador KPI del Alumno",
    kpiLabel: "Tarjeta de Contacto Personal Escrita y Audio de Presentación de 1 Min"
  },
  "Semana 02 - Coding Vocabulary": {
    weekTitle: "SEMANA 02 • ACADEMIC MATERIAL: VOCABULARIO CLAVE DE PROGRAMACIÓN Y SCRUM",
    grammarTitle: "THE PRESENT CONTINUOUS IN ACTIVE SPRINTS (TIEMPOS DE EJECUCIÓN)",
    grammarTableHeaders: ["Subject", "Auxiliary Verb", "Action Gerund (-ing)"],
    grammarTableRows: [
      { col1: "The dev team", col2: "is", col3: "unblocking the sprint backlog now." },
      { col1: "I", col2: "am", col3: "integrating the webhook payload." },
      { col1: "We", col2: "are", col3: "monitoring backend response latency." },
      { col1: "They", col2: "are", col3: "deploying serverless containers." }
    ],
    rules: [
      "Los gerundios en programación terminan estrictamente en '-ing' (e.g., debug -> debugging, deploy -> deploying).",
      "No pronuncies la 'g' final en los gerundios con fuerza excesiva; el sonido final de '-ing' debe ser nasal.",
      "Scrum Terminology: Términos como backlog, sprint, standup, burndown no se traducen literalmente, se integran como préstamos técnicos."
    ],
    tipTitle: "Agile Speaking Tip:",
    tipText: "Al presentar avances en tu Daily Standup, utiliza el Presente Continuo para reportar lo que estás trabajando justo ahora ('I am fixing the webhook endpoint') para dar mayor dinamismo a tu reporte.",
    kpiTitle: "Indicador KPI del Alumno",
    kpiLabel: "Simulación Oral de Daily Standup en Audio de 1 Minuto"
  },
  "Semana 03 - Server Architectures": {
    weekTitle: "SEMANA 03 • ACADEMIC MATERIAL: INFRAESTRUCTURA DE SERVIDORES Y APIS",
    grammarTitle: "PASSIVE VOICE IN DEPLOYMENT WORKFLOWS (VOZ PASIVA)",
    grammarTableHeaders: ["Subject (Asset)", "Verb Be", "Past Participle (-ed)"],
    grammarTableRows: [
      { col1: "The webhook", col2: "is", col3: "triggered by an external repository." },
      { col1: "API keys", col2: "are", col3: "secured on the backend server." },
      { col1: "The applet", col2: "is", col3: "compiled on port 3000." },
      { col1: "Environment vars", col2: "are", col3: "configured in the env file." }
    ],
    rules: [
      "La voz pasiva se forma con el verbo Be seguido del participio pasivo. Es ideal para describir flujos automatizados de compilación y despliegue.",
      "Pronunciación del sufijo '-ed': En verbos como 'triggered' o 'configured', la 'e' es muda. Terminan en sonido consonántico directo /d/.",
      "Para verbos terminados en 't' o 'd' (como 'deployed' vs 'integrated'), el sufijo '-ed' sí se pronuncia completo como una sílaba extra /ɪd/."
    ],
    tipTitle: "Technical Reading Tip:",
    tipText: "En los manuales de Cloud Computing, la voz pasiva es el estándar lingüístico dominante. Practica identificando los verbos Be y los participios correspondientes para entender diagramas complejos de flujo de datos.",
    kpiTitle: "Indicador KPI del Alumno",
    kpiLabel: "Documentación Técnica del API y Grabación del Pitch de Infraestructura"
  }
};

type MainTab = 'plan_estudio' | 'cargas' | 'libro_maestro' | 'estructura' | 'distribucion' | 'examenes';

export function AcademicCatalog() {
  const { setCurrentView, catalogRole, setCatalogRole, students, setStudents } = useApp();
  
  // Tab control
  const [activeMainTab, setActiveMainTab] = useState<MainTab>('plan_estudio');

  // Auto-redirect to appropriate tab depending on role
  useEffect(() => {
    if (catalogRole === 'student' || catalogRole === 'teacher') {
      setActiveMainTab('libro_maestro');
    } else {
      setActiveMainTab('plan_estudio');
    }
  }, [catalogRole]);

  // Curriculum State
  const [curriculum, setCurriculum] = useState<CurriculumLevel[]>(defaultCurriculum);
  const [jsonText, setJsonText] = useState<string>(JSON.stringify(defaultCurriculum, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [jsonSuccess, setJsonSuccess] = useState<boolean>(false);

  // Selected Student control (For Admin / Teacher review)
  const [selectedStudentId, setSelectedStudentId] = useState<string>('1');
  
  // The selected student object (tied to global context state)
  const selectedStudent = students.find(s => s.id === selectedStudentId) || students[0];

  // Selected Period/Week (Central Source of truth)
  const [selectedPeriod, setSelectedPeriod] = useState<string>('Semana 01 - Personal Profiles');
  const [studentTab, setStudentTab] = useState<'classwork' | 'homework'>('homework');
  
  // Audio playback variables
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(35);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [savingMsg, setSavingMsg] = useState<string>('');

  // Temp states for scoring and feedback inputs (For Teacher & Director grading)
  const [tempScore, setTempScore] = useState<number>(95);
  const [tempFeedback, setTempFeedback] = useState<string>('');

  // Temp student inputs (For Student writing workbook)
  const [studentHwInput, setStudentHwInput] = useState<string>('');
  const [studentCwErrorCheck, setStudentCwErrorCheck] = useState<string>('');
  const [studentCwGreetings, setStudentCwGreetings] = useState<string>('');
  const [studentCwDialogue, setStudentCwDialogue] = useState<string>('');
  const [studentCwWriting, setStudentCwWriting] = useState<string>('');

  // Sync grading values when student, studentTab, or week changes
  useEffect(() => {
    if (selectedStudent) {
      const score = studentTab === 'classwork' ? selectedStudent.classworkScore : selectedStudent.homeworkScore;
      setTempScore(score);
      setTempFeedback(selectedStudent.feedback || '');

      // Load student inputs into editing states
      setStudentHwInput(selectedStudent.hwPortfolioText || '');
      setStudentCwErrorCheck(selectedStudent.cwErrorCheck || '');
      setStudentCwGreetings(selectedStudent.cwGreetings || '');
      setStudentCwDialogue(selectedStudent.cwDialogue || '');
      setStudentCwWriting(selectedStudent.cwWriting || '');
    }
  }, [selectedStudentId, studentTab, selectedStudent]);

  // Handle simulation of audio play progress
  useEffect(() => {
    let interval: any;
    if (isPlayingAudio) {
      interval = setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            return 0;
          }
          return prev + 5;
        });
      }, 350);
    }
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  // Load JSON Curriculum Compiler
  const handleLoadJson = () => {
    try {
      setJsonError(null);
      setJsonSuccess(false);
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed)) {
        throw new Error('El JSON debe ser un arreglo de niveles curriculares.');
      }
      setCurriculum(parsed);
      setJsonSuccess(true);
      setTimeout(() => setJsonSuccess(false), 3000);
    } catch (e: any) {
      setJsonError(e.message || 'JSON inválido.');
    }
  };

  // Reset entire state
  const handleReset = () => {
    setCurriculum(defaultCurriculum);
    setJsonText(JSON.stringify(defaultCurriculum, null, 2));
    localStorage.removeItem('teclingo_master_book_students');
    setStudents([
      {
        id: '1',
        studentId: 'ST-01',
        name: 'José Robert Garza',
        initials: 'JR',
        progress: '12/18',
        status: 'Activo',
        classworkScore: 95,
        homeworkScore: 95,
        hash: 'CIPV_Tx_8v17_01_A1_GFCURF',
        feedback: 'Excelente redacción formal. Cumple con el sujeto obligatorio It.',
        cwErrorCheck: 'It is a beautiful day today in greenfield.',
        cwContactForm: 'My name is José Garza.',
        cwAudioMatch: 92,
        cwAudioPhrase: "Good morning recruiter. My name is Jose Garza, I am 22 years old and my nationality is Mexican.",
        cwGreetings: 'Good morning, Hello, Good afternoon',
        cwDialogue: 'I am from Mexico and I speak Spanish and English.',
        cwWriting: 'Hello everyone, my name is Jose, I am 22 and I want to improve my formal writing skills in english. Nice to meet you all!',
        hwPortfolioText: 'Good morning recruiter. My name is Jose Garza, I am 22 years old and my nationality is Mexican. I live in Greenfield system.'
      },
      {
        id: '2',
        studentId: 'ST-02',
        name: 'Carlos Mendoza',
        initials: 'CM',
        progress: '15/18',
        status: 'Activo',
        classworkScore: 88,
        homeworkScore: 90,
        hash: 'CIPV_Tx_9w24_02_A2_BCKDLF',
        feedback: 'Muy bien expresado. Falta pulir ligeramente el tiempo verbal en la segunda sección.',
        cwErrorCheck: 'It is a sunny morning here.',
        cwContactForm: 'My name is Carlos Mendoza.',
        cwAudioMatch: 86,
        cwAudioPhrase: "I want to introduce myself. I am a frontend developer.",
        cwGreetings: 'Hi, Hello, Good evening',
        cwDialogue: 'I live in Monterrey and work in IT support.',
        cwWriting: 'I am learning English to boost my tech career. Practicing vocabulary everyday.',
        hwPortfolioText: 'I completed the requested personal profiles portfolio. Ready to build responsive apps in node environment.'
      },
      {
        id: '3',
        studentId: 'ST-03',
        name: 'Ana Maria Silva',
        initials: 'AS',
        progress: '18/18',
        status: 'Activo',
        classworkScore: 98,
        homeworkScore: 98,
        hash: 'CIPV_Tx_7z11_03_B2_ZXVYWE',
        feedback: 'Nivel de inglés técnico sobresaliente. Su estructura gramatical es impecable.',
        cwErrorCheck: 'It is essential to declare environment variables.',
        cwContactForm: 'My name is Ana Maria Silva.',
        cwAudioMatch: 98,
        cwAudioPhrase: "Excellent pronunciation from Guadalajara.",
        cwGreetings: 'Greetings, Good morning, Welcome',
        cwDialogue: 'We are developing scalable React systems.',
        cwWriting: 'Dear team, this is my final report. I reviewed all criteria.',
        hwPortfolioText: 'Fully deployed containerized web interface with real-time analytics synced.'
      }
    ]);
    alert('Información académica restaurada.');
  };

  // Submit Grading (For Teacher or Director)
  const handleSaveAudit = () => {
    setSavingMsg('FIRMANDO CRYPTO-HASH... 📝');
    setSaveSuccess(true);
    
    setTimeout(() => {
      // Create copy of students and update grades or comments
      const updated = students.map(s => {
        if (s.id === selectedStudentId) {
          return {
            ...s,
            classworkScore: studentTab === 'classwork' ? tempScore : s.classworkScore,
            homeworkScore: studentTab === 'homework' ? tempScore : s.homeworkScore,
            feedback: tempFeedback
          };
        }
        return s;
      });
      
      setStudents(updated);
      
      setSavingMsg('REGISTRO OFICIAL DE EVALUACIÓN EXITOSO ✅');
      setTimeout(() => {
        setSaveSuccess(false);
      }, 1200);
    }, 1000);
  };

  // Submit Student Workbook inputs to Teacher Evaluation
  const handleStudentSubmit = () => {
    setSavingMsg('ENVIANDO ENTREGABLES... 🛰️');
    setSaveSuccess(true);

    setTimeout(() => {
      // Update active student responses in global context
      const updated = students.map(s => {
        if (s.id === selectedStudentId) {
          return {
            ...s,
            hwPortfolioText: studentHwInput,
            cwErrorCheck: studentCwErrorCheck,
            cwGreetings: studentCwGreetings,
            cwDialogue: studentCwDialogue,
            cwWriting: studentCwWriting,
            // Reset grades back to zero or lower if edited, to trigger "Pendiente de Calificar"
            classworkScore: studentTab === 'classwork' ? 0 : s.classworkScore,
            homeworkScore: studentTab === 'homework' ? 0 : s.homeworkScore,
            feedback: 'Pendiente de evaluación por el docente.'
          };
        }
        return s;
      });

      setStudents(updated);
      setSavingMsg('¡WORKBOOK SINCRONIZADO CON ÉXITO! ✅');
      setTimeout(() => {
        setSaveSuccess(false);
      }, 1200);
    }, 1000);
  };

  // Calculate dynamic average group score
  const promedioGrupal = Math.round(
    students.reduce((acc, s) => acc + (studentTab === 'classwork' ? s.classworkScore : s.homeworkScore), 0) / students.length
  );

  // Filter tabs by role
  const mainTabs = (() => {
    if (catalogRole === 'student') {
      return [{ id: 'libro_maestro', label: 'Mi Libro Virtual (Workbook)' }];
    }
    if (catalogRole === 'teacher') {
      return [
        { id: 'libro_maestro', label: 'Evaluar Libro Virtual' },
        { id: 'plan_estudio', label: 'Plan de Estudio' }
      ];
    }
    return [
      { id: 'plan_estudio', label: 'Plan de Estudio' },
      { id: 'cargas', label: 'Cargas & Archivos' },
      { id: 'libro_maestro', label: 'Libro Virtual Maestro' },
      { id: 'estructura', label: 'Estructura Reticular' },
      { id: 'distribucion', label: 'Distribución Académica' },
      { id: 'examenes', label: 'Creador de Exámenes' }
    ];
  })() as { id: MainTab; label: string }[];

  // Current material values based on active period selection
  const currentMaterial = weeklyAcademicMaterial[selectedPeriod] || weeklyAcademicMaterial["Semana 01 - Personal Profiles"];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 relative">
      
      {/* --- HEADER WITH BACK AND CTA ACTION BUTTON --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-6 mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => {
              if (catalogRole === 'student') {
                setCurrentView('students');
              } else if (catalogRole === 'teacher') {
                setCurrentView('teachers');
              } else {
                setCurrentView('directors');
              }
            }}
            className="p-2 bg-zinc-950 hover:bg-zinc-900 rounded-full border border-zinc-850 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
              📚 {catalogRole === 'student' ? 'Portal del Estudiante • Libro Virtual' : catalogRole === 'teacher' ? 'Workspace del Docente • Libro de Calificaciones' : 'Curriculum Registry'}
              <span className="text-xs bg-brand-lime/20 text-brand-lime border border-brand-lime/30 font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                {catalogRole === 'student' ? 'Vista Alumno' : catalogRole === 'teacher' ? 'Vista Docente' : 'Suite Directiva'}
              </span>
            </h1>
            <p className="text-zinc-400 text-xs mt-1">
              {catalogRole === 'student' 
                ? 'Completa tus tareas, visualiza las correcciones de tu facilitador y repasa las reglas de gramática y fonética.' 
                : catalogRole === 'teacher' 
                  ? 'Evalúa entregables de alumnos de tu grupo, asigna calificaciones y retroalimenta de acuerdo al plan de estudios.' 
                  : 'Carga planes de estudio vía JSON, valida horas reticulares semestrales y gestiona la auditoría de avances bilingües.'}
            </p>
          </div>
        </div>
        
        {/* Dynamic CTA Right Actions block */}
        <div className="flex items-center gap-2 flex-wrap">
          {catalogRole === 'director' && (
            <button
              onClick={() => {
                if (activeMainTab === 'libro_maestro') {
                  setActiveMainTab('plan_estudio');
                } else {
                  setActiveMainTab('libro_maestro');
                }
              }}
              className="px-4 py-2 bg-black hover:bg-zinc-950 text-xs font-black border border-brand-lime/40 hover:border-brand-lime text-brand-lime hover:text-white rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_0_15px_rgba(168,211,1,0.08)]"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>{activeMainTab === 'libro_maestro' ? 'Ir a Malla Reticular' : 'Ir a Libro Virtual Maestro'}</span>
            </button>
          )}

          <button
            onClick={handleReset}
            className="px-4 py-2 bg-zinc-950 hover:bg-zinc-900 text-xs font-bold border border-zinc-900 rounded-xl flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restaurar Predeterminado</span>
          </button>
        </div>
      </div>

      {/* Interactive Simulation Switch for Sandbox playability */}
      <div className="bg-[#1a1a1a]/40 border border-zinc-900 rounded-2xl p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-lime" />
          <span className="font-mono text-zinc-400">Sandbox - Cambiar Rol para probar sincronía:</span>
        </div>
        <div className="flex gap-1">
          {(['student', 'teacher', 'director'] as const).map(role => (
            <button
              key={role}
              onClick={() => setCatalogRole(role)}
              className={`px-3 py-1.5 rounded-xl font-mono text-[10px] font-bold uppercase transition-all cursor-pointer border ${
                catalogRole === role 
                  ? 'bg-brand-lime border-brand-lime text-black' 
                  : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:text-white'
              }`}
            >
              {role === 'student' ? 'Alumno' : role === 'teacher' ? 'Docente' : 'Director'}
            </button>
          ))}
        </div>
      </div>

      {/* --- SUB-NAVIGATION TABS --- */}
      {mainTabs.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-900 pb-4 mb-6">
          {mainTabs.map((tab) => {
            const isActive = activeMainTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveMainTab(tab.id)}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer border ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-lime to-brand-green text-black border-none shadow-[0_0_15px_rgba(168,211,1,0.2)]' 
                    : 'bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 border-zinc-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* --- CONTENT TABS SWITCH PANEL --- */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: PLAN DE ESTUDIO (Malla Curricular Directiva) */}
        {activeMainTab === 'plan_estudio' && (
          <motion.div
            key="plan_estudio_view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            
            {/* Left Content List */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-brand-lime" />
                <div>
                  <h2 className="text-lg font-black uppercase tracking-wider text-white">Consola de Malla Curricular Sincronizada</h2>
                  <p className="text-zinc-500 text-[10px] font-mono">ESTRUCTURAS BILINGÜES EXCLUSIVAS PARA SISTEMAS CON VALIDEZ RECURSIVA</p>
                </div>
              </div>

              {curriculum.map((level, lIdx) => (
                <div key={lIdx} className="bg-zinc-950/40 border border-zinc-900 rounded-[2rem] p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="text-[10px] font-mono text-brand-lime uppercase font-black bg-brand-lime/10 border border-brand-lime/20 px-3 py-1 rounded-full">
                      Nivel Técnico {level.level.split(' - ')[0]}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      U-Unidades: <strong className="text-white">{level.units} Secciones</strong>
                    </span>
                  </div>

                  <h3 className="text-base font-black text-white uppercase tracking-wider">{level.level}</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Semanas */}
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-mono text-zinc-400 uppercase font-black tracking-wider flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-brand-lime" /> Semanas de Aprendizaje:
                      </h4>
                      <ul className="space-y-1.5 bg-black/40 border border-zinc-900 rounded-2xl p-3 text-[11px] text-zinc-300 font-mono">
                        {level.weeks.map((week, wIdx) => (
                          <li key={wIdx} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-brand-lime" />
                            <span>{week}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Vocabularios */}
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-mono text-zinc-400 uppercase font-black tracking-wider flex items-center gap-1.5">
                        <BookOpenCheck className="w-3.5 h-3.5 text-brand-lime" /> Vocabulario Técnico Clave:
                      </h4>
                      <div className="flex flex-wrap gap-1.5 bg-black/40 border border-zinc-900 rounded-2xl p-3">
                        {level.vocabulary.map((vocab, vIdx) => (
                          <span key={vIdx} className="text-[9px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-850 px-2 py-0.5 rounded">
                            {vocab}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Modules */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-[10px] font-mono text-zinc-400 uppercase font-black tracking-wider">Módulos de Desempeño y Horas:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {level.modules.map((mod, mIdx) => (
                        <div key={mIdx} className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 flex flex-col justify-between">
                          <p className="text-[11px] font-bold text-white uppercase tracking-tight leading-tight mb-2">{mod.topic}</p>
                          <span className="text-[9px] font-mono text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded-full w-fit">{mod.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ))}

            </div>

            {/* Right Quick Actions / Specs Info Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-zinc-950/40 border border-zinc-900 rounded-[2rem] p-6 space-y-4">
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-3">
                  <Settings className="w-4 h-4 text-brand-lime" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-white">Especificaciones Tecnológicas</h3>
                </div>

                <div className="space-y-3.5 text-xs text-zinc-400 leading-relaxed font-sans">
                  <p>
                    La malla curricular mostrada representa el plan maestro alineado al <strong className="text-white">MCER</strong>, calibrado para programadores.
                  </p>
                  <p>
                    Cualquier modificación realizada en el compilador JSON se reflejará dinámicamente en el lector de PDFs y los portales de evaluación en tiempo real.
                  </p>
                </div>

                <div className="bg-brand-lime/5 border border-brand-lime/20 rounded-2xl p-4 space-y-2">
                  <span className="text-[8px] font-mono text-brand-lime uppercase font-black block">Estadísticas Consolidadas</span>
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-black/40 border border-zinc-900 rounded-xl p-2.5">
                      <span className="text-xl font-black font-mono text-white">12</span>
                      <span className="text-[8px] font-mono text-zinc-500 uppercase block mt-0.5">Semanas Totales</span>
                    </div>
                    <div className="bg-black/40 border border-zinc-900 rounded-xl p-2.5">
                      <span className="text-xl font-black font-mono text-white">18</span>
                      <span className="text-[8px] font-mono text-zinc-500 uppercase block mt-0.5">Módulos AI</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* TAB 2: CARGAS & ARCHIVOS JSON (Compilador) */}
        {activeMainTab === 'cargas' && (
          <motion.div
            key="cargas_view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-[2rem] p-6 space-y-4">
              <div className="flex items-center gap-3 border-b border-zinc-900 pb-4">
                <FileJson className="w-6 h-6 text-brand-lime" />
                <div>
                  <h2 className="text-base font-black uppercase tracking-wider text-white">Compilador de Plan de Estudios en Caliente</h2>
                  <p className="text-[10px] font-mono text-zinc-500">IMPORTACIÓN Y EDICIÓN COMPLETA DEL ARREGLO CURRICULAR</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">Contenido JSON de Plan de Estudio:</label>
                <div className="relative">
                  <textarea
                    value={jsonText}
                    onChange={(e) => setJsonText(e.target.value)}
                    rows={12}
                    className="w-full bg-black/60 border border-zinc-900 rounded-2xl p-4 font-mono text-[10px] text-zinc-300 focus:outline-none focus:border-brand-lime resize-none"
                  />
                  
                  {jsonError && (
                    <div className="absolute inset-x-2 bottom-2 bg-red-950/90 border border-red-850 p-2.5 rounded-xl text-[9px] text-red-400 flex items-start gap-1.5 shadow-lg">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-red-500" />
                      <span>{jsonError}</span>
                    </div>
                  )}

                  {jsonSuccess && (
                    <div className="absolute inset-x-2 bottom-2 bg-emerald-950/90 border border-emerald-850 p-2.5 rounded-xl text-[9px] text-emerald-400 flex items-center gap-1.5 shadow-lg">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                      <span>¡Plan de estudios cargado y validado exitosamente!</span>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={handleLoadJson}
                className="w-full mt-4 bg-gradient-to-r from-brand-lime to-brand-green hover:shadow-[0_0_15px_rgba(168,211,1,0.25)] text-black text-xs font-black uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <FileCode className="w-4 h-4 text-black" />
                <span>Compilar Plan de Estudios</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 3: LIBRO VIRTUAL MAESTRO (Unified Interactive Multi-Role PDF Reader) */}
        {activeMainTab === 'libro_maestro' && (
          <motion.div
            key="libro_maestro_view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            
            {/* KPI METRICS AND FILTER HEADER BAR (Consistencia de marca) */}
            <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* Dynamic Metrics per role */}
              <div className="flex flex-wrap gap-4">
                <div className="space-y-0.5">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block">Auditorio de Progreso:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-white font-mono uppercase">CIPV RECURSIVO ACTIVO</span>
                    <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
                  </div>
                </div>

                <div className="border-l border-zinc-900 pl-4 space-y-0.5">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block">
                    {catalogRole === 'student' ? 'Mi Promedio de Workbook' : 'Promedio Grupal Evaluado'}
                  </span>
                  <span className="text-sm font-black text-brand-lime font-mono">
                    {catalogRole === 'student' ? `${selectedStudent.homeworkScore} / 100` : `${promedioGrupal} / 100`}
                  </span>
                </div>
              </div>

              {/* Selector Controls */}
              <div className="flex items-center gap-3 flex-wrap">
                
                {/* Active Student Selector for Sandbox and Grading workflows */}
                {catalogRole !== 'student' && (
                  <div className="flex items-center gap-1.5 bg-black/60 border border-zinc-900 rounded-xl px-3 py-1.5">
                    <span className="text-[10px] font-mono text-zinc-500">Evaluar Alumno:</span>
                    <select
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                    >
                      {students.map(s => (
                        <option key={s.id} value={s.id} className="bg-zinc-950 text-white">
                          {s.name} ({s.studentId})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Simulated Student active badge when in student role */}
                {catalogRole === 'student' && (
                  <div className="flex items-center gap-1.5 bg-black/60 border border-zinc-900 rounded-xl px-3 py-1.5">
                    <span className="text-[10px] font-mono text-zinc-500">Practicar Como:</span>
                    <select
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="bg-transparent text-xs font-bold text-brand-lime focus:outline-none cursor-pointer"
                    >
                      {students.map(s => (
                        <option key={s.id} value={s.id} className="bg-zinc-950 text-white">
                          {s.name} ({s.studentId})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Week selector */}
                <div className="flex items-center gap-1.5 bg-black/60 border border-zinc-900 rounded-xl px-3 py-1.5">
                  <span className="text-[10px] font-mono text-zinc-500">Ir a la Semana:</span>
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Semana 01 - Personal Profiles" className="bg-zinc-950 text-white">Semana 01 - Personal Profiles</option>
                    <option value="Semana 02 - Coding Vocabulary" className="bg-zinc-950 text-white">Semana 02 - Coding Vocabulary</option>
                    <option value="Semana 03 - Server Architectures" className="bg-zinc-950 text-white">Semana 03 - Server Architectures</option>
                  </select>
                </div>

              </div>

            </div>

            {/* UNIFIED DUAL-COLUMN WORKBOOK SPACE */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (Vista Instructor / Material Académico - Exact same code and design across all roles) */}
              <div className="xl:col-span-7 bg-white text-zinc-900 border border-zinc-200 shadow-2xl rounded-2xl p-6 relative overflow-hidden font-sans min-h-[640px]">
                {/* Red binder guide line to simulate professional workbook paper */}
                <div className="absolute top-0 bottom-0 left-10 w-[1px] bg-red-100 pointer-events-none" />
                
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-4 text-[10px] font-mono text-zinc-400 font-bold">
                  <span>TECLINGO ACADEMIC LIBRARY PROJECT</span>
                  <span className="uppercase">{catalogRole === 'student' ? 'Vista Alumno' : catalogRole === 'teacher' ? 'Vista Docente' : 'Suite Directiva'} • {selectedPeriod.split(' - ')[0]}</span>
                </div>

                <div className="pl-6 space-y-6">
                  {/* Title Banner */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded tracking-wide uppercase font-mono border border-emerald-200">
                      {currentMaterial.weekTitle.split(' • ')[0]}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-zinc-950 uppercase tracking-tight leading-tight mt-1.5">
                      {currentMaterial.weekTitle}
                    </h3>
                  </div>

                  {/* Criteria header */}
                  <div className="border border-zinc-200 rounded-xl p-4 bg-zinc-50/50 space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-mono font-black text-emerald-700 uppercase tracking-wider">
                      <BookOpen className="w-3.5 h-3.5" /> Grammar & Vocabulary Criteria
                    </div>
                    
                    <h4 className="text-xs font-black text-zinc-800 uppercase tracking-wide border-b border-zinc-200 pb-1.5">
                      {currentMaterial.grammarTitle}
                    </h4>

                    {/* Dynamic Table */}
                    <div className="overflow-x-auto text-[11px]">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-zinc-200 text-[9px] font-mono font-bold uppercase text-zinc-400">
                            <th className="pb-1.5">{currentMaterial.grammarTableHeaders[0]}</th>
                            <th className="pb-1.5 px-2">{currentMaterial.grammarTableHeaders[1]}</th>
                            <th className="pb-1.5 text-right">{currentMaterial.grammarTableHeaders[2]}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 font-mono text-zinc-600">
                          {currentMaterial.grammarTableRows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              <td className="py-2 font-bold text-zinc-900">{row.col1}</td>
                              <td className="py-2 px-2 text-emerald-600 font-bold">{row.col2}</td>
                              <td className="py-2 text-right text-zinc-900 font-semibold">{row.col3}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Bullet rules */}
                  <div className="space-y-3 text-xs text-zinc-600 leading-relaxed font-sans">
                    {currentMaterial.rules.map((rule, ruIdx) => (
                      <div key={ruIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                        <p dangerouslySetInnerHTML={{ __html: rule }} />
                      </div>
                    ))}
                  </div>

                  {/* TOEFL Tip Yellow Card */}
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 text-[11px] leading-relaxed text-amber-900/90 relative">
                    <div className="absolute top-2 right-2 text-amber-600 font-mono font-bold text-[8px] uppercase border border-amber-200/50 px-1 py-0.5 rounded">
                      Clave TOEFL
                    </div>
                    <strong className="text-amber-950 font-black block mb-1 uppercase tracking-wider">{currentMaterial.tipTitle}</strong>
                    {currentMaterial.tipText}
                  </div>

                  {/* Indicator KPI Bordered Box */}
                  <div className="border-2 border-brand-lime bg-brand-lime/5 rounded-xl p-3.5 flex items-center justify-between text-zinc-900">
                    <div className="space-y-0.5">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest font-black block">{currentMaterial.kpiTitle}</span>
                      <p className="text-xs font-black uppercase text-zinc-950 tracking-wider">
                        {currentMaterial.kpiLabel}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-brand-lime text-black px-2 py-1 rounded">KPI</span>
                  </div>

                </div>
              </div>

              {/* Right Column (Tailored panel per user role for 100% synchronized workflow) */}
              <div className="xl:col-span-5 bg-zinc-950/40 border border-zinc-900 rounded-3xl p-5 shadow-inner flex flex-col justify-between min-h-[640px] space-y-6">
                
                {/* TAB SWITCH FOR STUDENT WORKBOOK CATEGORY REVIEW */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                    <h3 className="text-[10px] font-mono text-zinc-400 uppercase font-black">
                      {catalogRole === 'student' ? 'Mis Entregas y Respuestas' : 'Respuestas del Alumno'}
                    </h3>
                    
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setStudentTab('classwork')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-all border ${
                          studentTab === 'classwork' 
                            ? 'bg-zinc-900 border-zinc-850 text-brand-lime' 
                            : 'bg-transparent border-transparent text-zinc-500 hover:text-white'
                        }`}
                      >
                        Classwork
                      </button>
                      <button
                        onClick={() => setStudentTab('homework')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-all border ${
                          studentTab === 'homework' 
                            ? 'bg-zinc-900 border-zinc-850 text-brand-lime' 
                            : 'bg-transparent border-transparent text-zinc-500 hover:text-white'
                        }`}
                      >
                        Homework
                      </button>
                    </div>
                  </div>

                  {/* --- RENDER CASE FOR STUDENT ROLE --- */}
                  {catalogRole === 'student' ? (
                    <div className="space-y-4">
                      
                      {/* My Grade & Teacher Feedback Display Box */}
                      <div className="bg-[#111111] border border-zinc-900 rounded-2xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">Estatus de Evaluación:</span>
                          <span className={`text-[8px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                            (studentTab === 'classwork' ? selectedStudent.classworkScore : selectedStudent.homeworkScore) > 0 
                              ? 'bg-brand-lime/10 text-brand-lime border border-brand-lime/20' 
                              : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                          }`}>
                            {(studentTab === 'classwork' ? selectedStudent.classworkScore : selectedStudent.homeworkScore) > 0 
                              ? '✓ Evaluado y Aprobado' 
                              : '• Esperando Entrega o Calificación'}
                          </span>
                        </div>
                        
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black font-mono text-white">
                            {studentTab === 'classwork' 
                              ? (selectedStudent.classworkScore > 0 ? selectedStudent.classworkScore : '---') 
                              : (selectedStudent.homeworkScore > 0 ? selectedStudent.homeworkScore : '---')}
                          </span>
                          <span className="text-xs font-mono text-zinc-500">/ 100 Puntos</span>
                        </div>

                        {selectedStudent.feedback && (
                          <div className="border-t border-zinc-900/60 pt-2 text-[11px] text-zinc-400 italic font-mono leading-relaxed bg-black/20 p-2 rounded border border-zinc-900">
                            <strong>Retroalimentación del Docente:</strong> "{selectedStudent.feedback}"
                          </div>
                        )}
                      </div>

                      {/* Interactive Student inputs depending on selected sub-tab */}
                      {studentTab === 'classwork' ? (
                        <div className="space-y-3 text-xs">
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">1. Error Check (¿Cumple sujeto obligatorio?):</label>
                            <input
                              type="text"
                              value={studentCwErrorCheck}
                              onChange={(e) => setStudentCwErrorCheck(e.target.value)}
                              className="w-full bg-black/60 border border-zinc-900 rounded-xl p-2.5 text-zinc-300 focus:outline-none focus:border-brand-lime font-mono"
                              placeholder="Escribe la versión correcta de la oración de prueba..."
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">2. Fórmulas de Cortesía:</label>
                            <input
                              type="text"
                              value={studentCwGreetings}
                              onChange={(e) => setStudentCwGreetings(e.target.value)}
                              className="w-full bg-black/60 border border-zinc-900 rounded-xl p-2.5 text-zinc-300 focus:outline-none focus:border-brand-lime font-mono"
                              placeholder="Ej: Good morning recruiter. Nice to meet you."
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">3. Estructura de Diálogo:</label>
                            <input
                              type="text"
                              value={studentCwDialogue}
                              onChange={(e) => setStudentCwDialogue(e.target.value)}
                              className="w-full bg-black/60 border border-zinc-900 rounded-xl p-2.5 text-zinc-300 focus:outline-none focus:border-brand-lime font-mono"
                              placeholder="Ej: I am an English learner and developer..."
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">4. Redacción Mi Perfil Personal:</label>
                            <textarea
                              rows={2}
                              value={studentCwWriting}
                              onChange={(e) => setStudentCwWriting(e.target.value)}
                              className="w-full bg-black/60 border border-zinc-900 rounded-xl p-2.5 text-zinc-300 focus:outline-none focus:border-brand-lime font-sans resize-none"
                              placeholder="Escribe tu párrafo de presentación bilingüe..."
                            />
                          </div>
                        </div>
                      ) : (
                        // Student Homework writing box
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">Ensayo de Portafolio / KPI Semanal:</label>
                            <textarea
                              rows={8}
                              value={studentHwInput}
                              onChange={(e) => setStudentHwInput(e.target.value)}
                              className="w-full bg-black/60 border border-zinc-900 rounded-2xl p-4 text-[11px] text-zinc-300 focus:outline-none focus:border-brand-lime resize-none font-mono leading-relaxed"
                              placeholder="Redacta aquí tu entregable de portafolio para la semana activa. Esto será calificado bajo la rúbrica oficial por tu docente."
                            />
                          </div>
                        </div>
                      )}

                      {/* SUBMIT STUDENT WORKBOOK ACTION BUTTON */}
                      <button
                        onClick={handleStudentSubmit}
                        className="w-full bg-brand-lime hover:bg-brand-green hover:shadow-[0_0_15px_rgba(40,225,1,0.25)] text-black text-xs font-black uppercase tracking-widest py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 border-none mt-2"
                      >
                        <Send className="w-4 h-4 text-black" />
                        <span>Sincronizar Workbook con Docente</span>
                      </button>

                    </div>
                  ) : (
                    
                    // --- RENDER CASE FOR DIRECTOR / TEACHER ROLES ---
                    <div className="space-y-4">
                      
                      {/* Active student info card */}
                      <div className="flex items-center justify-between p-3.5 bg-zinc-900/60 border border-zinc-900 rounded-2xl">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-brand-lime/15 border border-brand-lime/20 flex items-center justify-center text-brand-lime text-xs font-bold font-mono">
                            {selectedStudent.initials}
                          </div>
                          <div>
                            <h4 className="text-xs font-black uppercase text-white tracking-wide">{selectedStudent.name}</h4>
                            <p className="text-[8.5px] font-mono text-zinc-500 uppercase">MATRÍCULA: {selectedStudent.studentId} • CURSO: {selectedPeriod.split(' - ')[0]}</p>
                          </div>
                        </div>

                        <span className="text-[8.5px] font-mono bg-zinc-900 text-zinc-400 px-2.5 py-1 rounded-md border border-zinc-850">
                          PROGRESO: {selectedStudent.progress}
                        </span>
                      </div>

                      {/* Submissions text viewer */}
                      {studentTab === 'classwork' ? (
                        <div className="space-y-3 text-[11px] max-h-[290px] overflow-y-auto pr-1 space-y-2.5">
                          
                          {/* 1. Error check */}
                          <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
                            <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">1. Error Check (Sujeto Obligatorio):</span>
                            <p className="text-zinc-200 font-mono italic">"{selectedStudent.cwErrorCheck || 'Sin responder'}"</p>
                          </div>

                          {/* 2. Audio matches */}
                          <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">2. Audio Fonético Sincronizado:</span>
                              <span className="text-[8px] font-mono text-brand-lime bg-brand-lime/15 px-1.5 py-0.5 rounded border border-brand-lime/20">
                                Match: {selectedStudent.cwAudioMatch}%
                              </span>
                            </div>

                            {/* Simulated waveform progress bar */}
                            <div className="bg-black/60 border border-zinc-850 p-2.5 rounded-xl flex items-center gap-3">
                              <button
                                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                                className="w-7 h-7 rounded-full bg-brand-lime hover:bg-brand-green text-black flex items-center justify-center transition-colors cursor-pointer shrink-0 border-none"
                              >
                                {isPlayingAudio ? (
                                  <Pause className="w-3.5 h-3.5 text-black fill-black" />
                                ) : (
                                  <Play className="w-3.5 h-3.5 text-black fill-black translate-x-[1px]" />
                                )}
                              </button>
                              
                              <div className="flex-1 space-y-1">
                                <div className="flex items-end gap-[2px] h-6 px-1">
                                  {[...Array(24)].map((_, i) => {
                                    const isActive = (i / 24) * 100 <= audioProgress;
                                    const height = isPlayingAudio 
                                      ? Math.floor(Math.random() * (22 - 6 + 1)) + 6
                                      : [10, 16, 12, 14, 8, 18, 20, 10, 6, 14, 16, 12, 18, 14, 10, 12, 16, 14, 8, 12, 10, 6, 12, 8][i];
                                    return (
                                      <span 
                                        key={i} 
                                        className={`flex-1 rounded-sm transition-all duration-300 ${isActive ? 'bg-brand-lime' : 'bg-zinc-800'}`} 
                                        style={{ height: `${height}px` }}
                                      />
                                    );
                                  })}
                                </div>
                                <div className="flex items-center justify-between text-[7px] font-mono text-zinc-500">
                                  <span>{isPlayingAudio ? `0:${Math.floor(audioProgress * 0.15)}` : '0:00'}</span>
                                  <span>0:15</span>
                                </div>
                              </div>
                            </div>

                            <p className="text-[10px] text-zinc-400 font-mono italic leading-relaxed bg-black/30 p-2 rounded-lg border border-zinc-900">
                              "{selectedStudent.cwAudioPhrase || 'Sin grabación'}"
                            </p>
                          </div>

                          {/* 3. Greetings */}
                          <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
                            <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">3. Glosario de Saludos y Cortesía:</span>
                            <p className="text-zinc-200 font-mono">"{selectedStudent.cwGreetings || 'Sin responder'}"</p>
                          </div>

                          {/* 4. Dialogue review */}
                          <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
                            <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">4. Correlación de Diálogo de Repaso:</span>
                            <p className="text-zinc-200 font-mono">"{selectedStudent.cwDialogue || 'Sin responder'}"</p>
                          </div>

                          {/* 5. Personal profile writing */}
                          <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
                            <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">5. Redacción Perfil Escrito:</span>
                            <p className="text-zinc-300 leading-relaxed italic">"{selectedStudent.cwWriting || 'Sin responder'}"</p>
                          </div>

                        </div>
                      ) : (
                        // HOMEWORK SUBMISSION PORTFOLIO VIEW
                        <div className="space-y-3">
                          <div className="p-4 rounded-2xl border border-brand-lime/20 bg-brand-lime/[0.02] space-y-3">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase font-black tracking-wider">
                                Evidencia de Portafolio / KPI Entregado
                              </span>
                            </div>

                            <div className="bg-black/60 border border-zinc-900 rounded-xl p-4 font-mono text-xs italic text-zinc-300 leading-relaxed min-h-[160px]">
                              "{selectedStudent.hwPortfolioText || 'El estudiante no ha redactado ni enviado su tarea para esta semana todavía.'}"
                            </div>
                          </div>
                        </div>
                      )}

                      {/* EVALUATION & ANNOTATIONS CARD */}
                      <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-4">
                        <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
                          <Volume2 className="w-4 h-4 text-brand-lime" />
                          <h4 className="text-[11px] font-black uppercase tracking-wider text-white">Rúbrica de Retroalimentación</h4>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          {/* Numeric Score Evaluator */}
                          <div className="md:col-span-5 space-y-1.5">
                            <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">Calificación (0 - 100):</label>
                            <div className="relative flex items-center justify-center bg-black/60 border border-zinc-850 rounded-xl p-3 min-h-[60px]">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={tempScore}
                                onChange={(e) => setTempScore(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                                className="bg-transparent border-none text-2xl font-black font-mono text-brand-lime text-center focus:outline-none w-20 cursor-text"
                              />
                            </div>
                          </div>

                          {/* Evaluator Comments input */}
                          <div className="md:col-span-7 space-y-1.5">
                            <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">
                              {catalogRole === 'teacher' ? 'Comentarios del Docente:' : 'Anotaciones del Director / Evaluador:'}
                            </label>
                            <textarea
                              rows={2.5}
                              value={tempFeedback}
                              onChange={(e) => setTempFeedback(e.target.value)}
                              className="w-full bg-black/60 border border-zinc-850 rounded-xl p-3 text-[11px] text-zinc-300 focus:outline-none focus:border-brand-lime resize-none font-sans"
                              placeholder="Escribe comentarios de apoyo o corrección para el estudiante..."
                            />
                          </div>
                        </div>

                        {/* Hash details */}
                        <div className="flex justify-between items-center text-[7.5px] font-mono text-zinc-500">
                          <span>Control Oficial CIPV:</span>
                          <span className="text-zinc-400 font-bold uppercase select-all">{selectedStudent.hash}</span>
                        </div>

                        {/* SUBMIT EVALUATION BUTTON */}
                        <button
                          onClick={handleSaveAudit}
                          className="w-full bg-brand-lime hover:bg-brand-green hover:shadow-[0_0_20px_rgba(40,225,1,0.2)] text-black text-xs font-black uppercase tracking-widest py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 border-none font-mono"
                        >
                          <ClipboardCheck className="w-4 h-4 text-black" />
                          <span>Guardar Auditoría Oficial</span>
                        </button>
                      </div>

                    </div>
                  )}

                </div>

                {/* Bottom telemetry */}
                <div className="pt-4 border-t border-zinc-900 text-[8px] font-mono text-zinc-500 flex justify-between">
                  <span>SYSTEM: DYNAMIC_LMS_ACTIVE</span>
                  <span>CIPV NODE REF: SEC_CIP_ACTIVE_V2</span>
                </div>

              </div>

            </div>

          </motion.div>
        )}

        {/* COMING SOON PLACEHOLDERS FOR OTHER AUXILIARY TABS (Director Dashboard exclusive tabs) */}
        {['estructura', 'distribucion', 'examenes'].includes(activeMainTab) && (
          <motion.div
            key="coming_soon_view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full min-h-[450px] bg-zinc-950/40 border border-zinc-900 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center space-y-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-brand-lime shadow-inner animate-pulse">
              <Library className="w-6 h-6" />
            </div>
            
            <div className="max-w-md space-y-2">
              <span className="text-[9px] font-mono text-brand-lime bg-brand-lime/10 px-2.5 py-1 rounded-full uppercase tracking-widest font-black">
                Módulo en Calibración AI
              </span>
              <h3 className="text-xl font-black text-white uppercase tracking-wider">
                {activeMainTab === 'estructura' && 'Estructura Reticular Avanzada'}
                {activeMainTab === 'distribucion' && 'Distribución Académica TecLingo'}
                {activeMainTab === 'examenes' && 'Creador de Exámenes Sincronizado'}
              </h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Este segmento se encuentra en proceso de sincronización con el núcleo central de Little Tec. Pronto podrá cargar rúbricas automáticas y generar cuestionarios TOEFL iBT® personalizados en tiempo real.
              </p>
            </div>

            {/* Telemetry data */}
            <div className="pt-4 border-t border-zinc-900 w-full max-w-sm flex justify-between items-center text-[8px] font-mono text-zinc-500">
              <span>STATUS: SLEEP_MODE</span>
              <span>PORT: 3000</span>
              <span>VERSION: V2.4.0</span>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* --- HIGH-TECH PROGRESSIVE SAVE OVERLAY TOAST --- */}
      <AnimatePresence>
        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 max-w-xs text-center space-y-4 shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full border border-brand-lime/30 bg-brand-lime/10 flex items-center justify-center text-brand-lime mx-auto">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              
              <div className="space-y-1">
                <h4 className="text-xs font-mono font-black text-brand-lime uppercase tracking-widest leading-snug">
                  {savingMsg}
                </h4>
                <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                  Sincronizando Libro Virtual Maestro...
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
