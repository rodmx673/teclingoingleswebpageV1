'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, QrCode, ClipboardList, Camera, Upload, CheckCircle2, 
  Trash2, ArrowLeft, RefreshCw, Star, Heart, MessageSquare, ShieldCheck,
  BookOpen, Layers, Award, FileText, Check, Play, Pause, Volume2, ClipboardCheck, ArrowUpRight, HelpCircle,
  Settings, Activity, Calendar, Clock, Trophy, X, Search, Eye, ShieldAlert, CheckCircle,
  Crown, MoreVertical, Paperclip, Mic, Send, Download, Share2, Lock, Fingerprint, User, Zap, Leaf,
  Grid, List, MapPin, Sparkles, Brain, Globe
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DocenteAuditConsole } from '../ui/docente-audit-console';
import { DocenteMetricsDashboard } from '../ui/docente-metrics-dashboard';
import { DocenteRubricConfigurator } from '../ui/docente-rubric-configurator';

interface Evidence {
  id: string;
  timestamp: string;
  fileName: string;
  comment: string;
  imageUrl?: string;
}

interface StudentAuditData {
  id: string;
  studentId: string;
  name: string;
  initials: string;
  progress: string;
  status: string;
  classworkScore: number;
  homeworkScore: number;
  hash: string;
  feedback: string;
  
  // Classwork answers
  cwErrorCheck: string;
  cwContactForm: string;
  cwAudioMatch: number;
  cwAudioPhrase: string;
  cwGreetings: string;
  cwDialogue: string;
  cwWriting: string;

  // Homework answers
  hwPortfolioText: string;
}

const defaultStudents: StudentAuditData[] = [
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
];

interface EcosystemTool {
  id: string;
  name: string;
  category: 'Soporte & Global' | 'Académico' | 'Operaciones' | 'Monitoreo & Innovación';
  icon: string;
  description: string;
  extendedInfo: string;
  metrics: { label: string; value: string }[];
  status: string;
}

const ecosystemTools: EcosystemTool[] = [
  {
    id: 'eco-myclass',
    name: 'Mi Clase',
    category: 'Soporte & Global',
    icon: 'Users',
    description: 'Consola de control individual para el grupo de estudiantes asignado.',
    extendedInfo: 'Permite gestionar altas, bajas, reincorporaciones y perfiles individuales de alumnos, así como verificar el estado de vinculación de su cuenta de órbita IA.',
    metrics: [ { label: 'Dispositivos enlazados', value: '28/28' }, { label: 'Tasa de conexión semanal', value: '98.4%' } ],
    status: 'Listo para desplegar'
  },
  {
    id: 'eco-messages',
    name: 'Mensajes',
    category: 'Soporte & Global',
    icon: 'MessageSquare',
    description: 'Centro de comunicación directa con alumnos, padres de familia y directores.',
    extendedInfo: 'Buzón unificado con filtrado inteligente de consultas frecuentes sobre gramática de inglés, tareas pendientes, y avisos curriculares oficiales.',
    metrics: [ { label: 'Mensajes hoy', value: '3' }, { label: 'Tiempo promedio de respuesta', value: '14 min' } ],
    status: 'Canal Activo'
  },
  {
    id: 'eco-settings',
    name: 'Configuración',
    category: 'Soporte & Global',
    icon: 'Settings',
    description: 'Ajuste de preferencias del portal docente y nivel de IA.',
    extendedInfo: 'Establece el nivel de rigurosidad de la corrección gramatical de la IA (Laxo, Estándar, Estricto TOEFL) para cada grupo de alumnos.',
    metrics: [ { label: 'Sensibilidad AI', value: 'Estricto TOEFL' }, { label: 'Zona Horaria', value: 'CST (-6 GMT)' } ],
    status: 'Zona Segura'
  },
  {
    id: 'eco-mygroups',
    name: 'Mis Grupos',
    category: 'Académico',
    icon: 'Layers',
    description: 'Visualización multi-grupo del docente (Grupos A, B, C).',
    extendedInfo: 'Administre y compare los avances curriculares de diferentes generaciones y especialidades en una única vista comparativa consolidada.',
    metrics: [ { label: 'Grupos asignados', value: '3 grupos' }, { label: 'Total matrículas', value: '84 alumnos' } ],
    status: 'Sincronizado'
  },
  {
    id: 'eco-gradespro',
    name: 'Calificaciones PRO',
    category: 'Académico',
    icon: 'Award',
    description: 'Reportes de evaluación avanzados con exportación a formato oficial.',
    extendedInfo: 'Genera actas oficiales automatizadas listas para firmas electrónicas directivas. Desglosa los promedios de Skills por períodos y parciales de manera automática.',
    metrics: [ { label: 'Último reporte', value: 'Parcial 1 Listo' }, { label: 'Formato de descarga', value: 'PDF/XLSX' } ],
    status: 'Listo para firma'
  },
  {
    id: 'eco-groupactivity',
    name: 'Actividad de Mis Grupos',
    category: 'Operaciones',
    icon: 'Activity',
    description: 'Feed en tiempo real del tiempo dedicado al autoestudio bilingüe.',
    extendedInfo: 'Muestra un log detallado de cuándo y por cuánto tiempo practican los alumnos en la plataforma independiente fuera de la jornada de clases.',
    metrics: [ { label: 'Horas de autoestudio esta semana', value: '114 hrs' }, { label: 'Promedio por alumno', value: '4.2 hrs/sem' } ],
    status: 'Telemetría en Vivo'
  },
  {
    id: 'eco-attendances',
    name: 'Asistencias',
    category: 'Operaciones',
    icon: 'ClipboardCheck',
    description: 'Registro histórico y reporte mensual de asistencias del grupo.',
    extendedInfo: 'Audite de forma rápida las asistencias capturadas mediante el Pase de Lista QR. Justifique inasistencias médicas o técnicas en segundos.',
    metrics: [ { label: 'Asistencia acumulada mensual', value: '94.8%' }, { label: 'Inasistencias sin justificar', value: '2' } ],
    status: 'Auditado'
  },
  {
    id: 'eco-calendar',
    name: 'Calendario',
    category: 'Operaciones',
    icon: 'Calendar',
    description: 'Fechas clave del semestre y entregas de portafolios.',
    extendedInfo: 'Planifique fechas de exámenes presenciales, simulacros TOEFL y entregas finales integradas en la órbita del alumno.',
    metrics: [ { label: 'Próximo hito', value: 'Speaking Test (Julio 8)' }, { label: 'Simulacro agendado', value: 'Julio 15' } ],
    status: 'En Agenda'
  },
  {
    id: 'eco-schedules',
    name: 'Horarios',
    category: 'Operaciones',
    icon: 'Clock',
    description: 'Distribución de bloques horarios presenciales y remotos.',
    extendedInfo: 'Consulte los horarios oficiales de cada grupo y bloque asignados por la administración en el Academic Catalog.',
    metrics: [ { label: 'Horas frente a grupo', value: '18 hrs/sem' }, { label: 'Horas de planeación', value: '6 hrs/sem' } ],
    status: 'Fijado'
  },
  {
    id: 'eco-advslots',
    name: 'Asesorías / Slots SYNC',
    category: 'Operaciones',
    icon: 'RefreshCw',
    description: 'Gestión de sesiones individuales de refuerzo bilingüe.',
    extendedInfo: 'Habilite bloques de tiempo específicos para que alumnos con bajo rendimiento académico puedan agendar una videollamada corta o tutoría de pronunciación presencial.',
    metrics: [ { label: 'Slots activos hoy', value: '4 disponibles' }, { label: 'Reservas confirmadas', value: '1' } ],
    status: 'Slots Sincronizados'
  },
  {
    id: 'eco-folios',
    name: 'Folios',
    category: 'Operaciones',
    icon: 'FileText',
    description: 'Gestión de expedientes de exámenes y actas del grupo.',
    extendedInfo: 'Asigne folios criptográficos únicos y controle la veracidad de cada examen calificado con firma de cadena criptográfica.',
    metrics: [ { label: 'Folios expedidos', value: '28 autorizados' }, { label: 'Cadena de bloque', value: 'SHA-256 Activa' } ],
    status: 'Firmado'
  },
  {
    id: 'eco-recognition',
    name: 'Reconocimiento / Muro',
    category: 'Monitoreo & Innovación',
    icon: 'Trophy',
    description: 'Muro de honor y otorgamiento de medallas de rendimiento bilingüe.',
    extendedInfo: 'Estimule la motivación estudiantil otorgando medallas de "Fluidez Impecable", "Lector Voraz" o "Asistencia Perfecta" que se muestran en el Student Workspace del alumno.',
    metrics: [ { label: 'Insignias entregadas este mes', value: '14' }, { label: 'Racha máxima del grupo', value: '12 días' } ],
    status: 'Gamificación Activa'
  }
];

function getIconComponent(iconName: string) {
  switch (iconName) {
    case 'Users': return <Users className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'MessageSquare': return <MessageSquare className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'Settings': return <Settings className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'Layers': return <Layers className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'Award': return <Award className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'Activity': return <Activity className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'ClipboardCheck': return <ClipboardCheck className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'Calendar': return <Calendar className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'Clock': return <Clock className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'RefreshCw': return <RefreshCw className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'FileText': return <FileText className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    case 'Trophy': return <Trophy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
    default: return <HelpCircle className="w-3.5 h-3.5 text-zinc-500 group-hover:text-brand-lime transition-colors" />;
  }
}

function getLargeIconComponent(iconName: string) {
  switch (iconName) {
    case 'Users': return <Users className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'MessageSquare': return <MessageSquare className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'Settings': return <Settings className="w-6 h-6 text-brand-lime animate-spin" style={{ animationDuration: '4s' }} />;
    case 'Layers': return <Layers className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'Award': return <Award className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'Activity': return <Activity className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'ClipboardCheck': return <ClipboardCheck className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'Calendar': return <Calendar className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'Clock': return <Clock className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'RefreshCw': return <RefreshCw className="w-6 h-6 text-brand-lime animate-spin" style={{ animationDuration: '3s' }} />;
    case 'FileText': return <FileText className="w-6 h-6 text-brand-lime animate-pulse" />;
    case 'Trophy': return <Trophy className="w-6 h-6 text-brand-lime animate-bounce" style={{ animationDuration: '2s' }} />;
    default: return <HelpCircle className="w-6 h-6 text-brand-lime" />;
  }
}

function renderEcosystemMock(toolId: string) {
  switch (toolId) {
    case 'eco-myclass':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Dispositivos Activos & Token de Enlace
          </span>
          <div className="space-y-2">
            {[
              { name: "José Robert Garza", device: "Chromebook - Tec Lingo App", ping: "9 ms", linked: true },
              { name: "Carlos Mendoza", device: "Android Web Portal - Chrome", ping: "14 ms", linked: true },
              { name: "Ana Maria Silva", device: "iPad Pro - iOS Native", ping: "11 ms", linked: true }
            ].map((st, i) => (
              <div key={i} className="flex justify-between items-center p-2 bg-zinc-900/40 rounded-xl border border-zinc-900">
                <div className="flex flex-col">
                  <span className="font-bold text-white">{st.name}</span>
                  <span className="text-[10px] text-zinc-500">{st.device}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono text-zinc-400">{st.ping}</span>
                  <span className="w-2 h-2 rounded-full bg-brand-lime animate-ping" />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-messages':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Mensajes Recientes (Buzón Unificado)
          </span>
          <div className="space-y-2 max-h-[160px] overflow-y-auto">
            {[
              { sender: "José Robert (Alumno)", text: "Maestro, ¿el sujeto 'It' también se usa para hablar de la temperatura?", time: "Hace 5m", unread: true },
              { sender: "Coordinación Académica", text: "Maestro Garza, favor de firmar las actas del primer parcial.", time: "Hace 1h", unread: false },
              { sender: "Camila Rosales (Alumno)", text: "Ya subí el audio corregido a mi órbita independiente.", time: "Ayer", unread: false }
            ].map((msg, i) => (
              <div key={i} className={`p-2 rounded-xl border transition-all ${msg.unread ? 'bg-[#A8D301]/5 border-[#A8D301]/20' : 'bg-zinc-900/30 border-zinc-900'}`}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white text-[11px]">{msg.sender}</span>
                  <span className="text-[9px] text-zinc-500 font-mono">{msg.time}</span>
                </div>
                <p className="text-[10px] text-zinc-400 leading-relaxed">"{msg.text}"</p>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-settings':
      return (
        <div className="space-y-3 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Parámetros del Sistema Docente
          </span>
          <div className="space-y-2">
            {[
              { label: "Rigurosidad IA (TOEFL iBT)", desc: "Exige puntuación estricta y pronunciación precisa", value: "Estricto" },
              { label: "Alertas de Inactividad Estudiantil", desc: "Notificar si el estudiante pasa 48 horas sin practicar", value: "Activado" },
              { label: "Firma Electrónica Autorizada", desc: "Token seguro SHA-256 para actas automatizadas", value: "Habilitada" }
            ].map((opt, i) => (
              <div key={i} className="flex justify-between items-center p-2.5 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <div className="space-y-0.5 max-w-[70%]">
                  <span className="font-bold text-zinc-200 block text-[11px]">{opt.label}</span>
                  <p className="text-[9.5px] text-zinc-500 leading-tight">{opt.desc}</p>
                </div>
                <span className="text-[10px] font-mono text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/20 font-bold uppercase">
                  {opt.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-mygroups':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Mis Grupos Asignados - Semestre Actual
          </span>
          <div className="space-y-2">
            {[
              { group: "B101 - Informática", level: "A1.1 - A2.2", progress: "88%", avg: "9.1", status: "Activo" },
              { group: "B202 - Redes", level: "A2.2 - B1.2", progress: "94%", avg: "9.4", status: "Activo" },
              { group: "B303 - Ciberseguridad", level: "B2.1 - B2.2", progress: "76%", avg: "8.8", status: "En Revisión" }
            ].map((gr, i) => (
              <div key={i} className="grid grid-cols-4 gap-2 items-center p-2 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <div className="flex flex-col">
                  <span className="font-bold text-white truncate text-[11px]">{gr.group}</span>
                  <span className="text-[9px] text-zinc-500">{gr.level}</span>
                </div>
                <div className="text-center">
                  <span className="text-[9.5px] text-zinc-400 font-mono">Avance: {gr.progress}</span>
                </div>
                <div className="text-center">
                  <span className="text-[10px] font-mono text-brand-lime font-black">Prom: {gr.avg}</span>
                </div>
                <div className="text-right">
                  <span className="text-[8px] font-mono bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-850 uppercase">
                    {gr.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-gradespro':
      return (
        <div className="space-y-3 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Consolidado de Skills - Calificaciones PRO
          </span>
          <div className="grid grid-cols-5 gap-2 text-center">
            {[
              { skill: "Read", score: 94 },
              { skill: "Write", score: 88 },
              { skill: "Speak", score: 92 },
              { skill: "Listen", score: 90 },
              { skill: "Gramm", score: 95 }
            ].map((sk, i) => (
              <div key={i} className="p-2 bg-zinc-900/40 rounded-xl border border-zinc-900 flex flex-col items-center">
                <span className="text-[9px] font-mono text-zinc-500 uppercase">{sk.skill}</span>
                <span className="text-sm font-mono font-black text-brand-lime mt-1">{sk.score}%</span>
              </div>
            ))}
          </div>
          <div className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-xl flex items-center justify-between mt-2">
            <div className="space-y-0.5">
              <span className="text-[9.5px] text-zinc-400 block font-bold">Promedio Grupal Ponderado</span>
              <span className="text-xs font-sans text-zinc-500">Equivalente a Nivel B2 MCER</span>
            </div>
            <span className="text-lg font-mono font-black text-white">91.8</span>
          </div>
        </div>
      );
    case 'eco-groupactivity':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Distribución de Práctica Autónoma (KPI Diario)
          </span>
          <div className="space-y-2">
            {[
              { day: "Lunes", count: 18, peak: "20:00 - 21:00" },
              { day: "Martes", count: 24, peak: "19:30 - 20:30" },
              { day: "Miércoles (Hoy)", count: 28, peak: "18:00 - 19:00" }
            ].map((da, i) => (
              <div key={i} className="flex justify-between items-center p-2 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <span className="font-bold text-zinc-300">{da.day}</span>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-zinc-500">Pico: {da.peak}</span>
                  <span className="text-[10px] font-mono font-black text-[#A8D301] bg-[#A8D301]/10 px-2 py-0.5 rounded border border-[#A8D301]/20">
                    {da.count} alumnos
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-attendances':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Auditoría de Asistencias (QR Log)
          </span>
          <div className="grid grid-cols-7 gap-1 text-center font-mono">
            {Array.from({ length: 14 }).map((_, idx) => {
              const day = idx + 1;
              const attended = day !== 5 && day !== 12;
              return (
                <div key={idx} className={`p-1.5 rounded-lg border flex flex-col items-center justify-center ${attended ? 'bg-brand-green/5 border-brand-green/20 text-brand-green' : 'bg-red-950/10 border-red-900/35 text-red-500'}`}>
                  <span className="text-[8px] font-sans text-zinc-500">Día</span>
                  <span className="text-[11px] font-black">{day}</span>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between items-center text-[10.5px] text-zinc-400 mt-2 font-sans pt-2 border-t border-zinc-900">
            <span>Asistencia acumulada: <strong className="text-white font-mono">85.7%</strong></span>
            <span>Justificantes pendientes: <strong className="text-amber-500 font-mono">1</strong></span>
          </div>
        </div>
      );
    case 'eco-calendar':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Hitos Semestrales & Entregables
          </span>
          <div className="space-y-2">
            {[
              { title: "Evaluación Escrita - Unidad 1", date: "Julio 4, 2026", type: "Presencial" },
              { title: "Entrega de Portafolio: Biografía Técnica", date: "Julio 8, 2026", type: "Órbita IA" },
              { title: "Simulacro TOEFL Speaking", date: "Julio 15, 2026", type: "Simulador" }
            ].map((ev, i) => (
              <div key={i} className="flex justify-between items-center p-2 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <div className="flex flex-col">
                  <span className="font-bold text-white text-[11px]">{ev.title}</span>
                  <span className="text-[9.5px] text-zinc-500">{ev.date}</span>
                </div>
                <span className="text-[8.5px] font-mono text-[#A8D301] bg-[#A8D301]/15 px-2 py-0.5 rounded-full border border-[#A8D301]/25 uppercase font-bold">
                  {ev.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-schedules':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Horario Oficial de Clases Presenciales
          </span>
          <div className="space-y-2">
            {[
              { day: "Lunes & Miércoles", time: "07:00 AM - 09:00 AM", group: "B101 - Lab Cómputo" },
              { day: "Martes & Jueves", time: "09:00 AM - 11:00 AM", group: "B202 - Aula 4" },
              { day: "Viernes (Tutorías)", time: "08:00 AM - 10:00 AM", group: "Asesoría Libre" }
            ].map((sch, i) => (
              <div key={i} className="flex justify-between items-center p-2 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <div className="flex flex-col">
                  <span className="font-bold text-zinc-200">{sch.day}</span>
                  <span className="text-[10px] text-zinc-500">{sch.group}</span>
                </div>
                <span className="text-[10px] font-mono text-white bg-zinc-800 px-2 py-1 rounded-lg border border-zinc-850">
                  {sch.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-advslots':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Slots de Refuerzo Sincronizado
          </span>
          <div className="space-y-2">
            {[
              { slot: "Slot 1 (11:00 - 11:15)", status: "Reservado", student: "José Robert G. (B101)" },
              { slot: "Slot 2 (11:15 - 11:30)", status: "Disponible", student: "-" },
              { slot: "Slot 3 (11:30 - 11:45)", status: "Disponible", student: "-" }
            ].map((sl, i) => (
              <div key={i} className="flex justify-between items-center p-2.5 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <div className="flex flex-col">
                  <span className="font-bold text-zinc-200">{sl.slot}</span>
                  <span className="text-[10px] text-zinc-500">{sl.student}</span>
                </div>
                <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border uppercase font-bold ${sl.status === 'Reservado' ? 'bg-amber-500/10 text-amber-500 border-amber-500/25' : 'bg-brand-green/10 text-brand-green border-brand-green/25'}`}>
                  {sl.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-folios':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Certificaciones Emitidas con Firma Criptográfica
          </span>
          <div className="space-y-2">
            {[
              { exam: "Examen Parcial 1 - Speaking", folio: "TCL-F-9482-1B", hash: "sha256:0x7a8d30e1" },
              { exam: "Examen Parcial 1 - Writing", folio: "TCL-F-9485-2C", hash: "sha256:0x4d3b1ea2" }
            ].map((fo, i) => (
              <div key={i} className="p-2.5 bg-zinc-900/30 rounded-xl border border-zinc-900 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-zinc-300 text-[11px]">{fo.exam}</span>
                  <span className="text-[10px] font-mono text-[#A8D301] bg-[#A8D301]/10 px-1.5 py-0.5 rounded border border-[#A8D301]/20 font-bold">
                    {fo.folio}
                  </span>
                </div>
                <p className="text-[8px] font-mono text-zinc-500 truncate">{fo.hash}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case 'eco-recognition':
      return (
        <div className="space-y-2.5 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-900 font-sans text-xs">
          <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block border-b border-zinc-900 pb-1 mb-2">
            Insignias de Gamificación del Grupo
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[
              { title: "TOEFL Champion", desc: "Speaking perfecto", count: 3 },
              { title: "Daily Streak", desc: "7 días consecutivos", count: 12 },
              { title: "Strict Grammar", desc: "Cero omisión 'it'", count: 6 }
            ].map((badge, i) => (
              <div key={i} className="p-2 bg-zinc-900/40 rounded-xl border border-zinc-900 flex flex-col items-center text-center">
                <span className="text-lg">🏆</span>
                <span className="text-[10px] font-black text-white truncate w-full mt-1">{badge.title}</span>
                <span className="text-[8px] text-zinc-500 truncate w-full">{badge.desc}</span>
                <span className="text-[9px] font-mono text-[#A8D301] mt-1 font-bold">x{badge.count} alumnos</span>
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function TeacherDashboard() {
  const { setCurrentView, setCatalogRole } = useApp();
  const [showQR, setShowQR] = useState<boolean>(false);
  const [qrToken, setQrToken] = useState<string>("TCL-7731-B2");
  const [selectedEcosystemTool, setSelectedEcosystemTool] = useState<EcosystemTool | null>(null);
  
  const [activeTab, setActiveTab] = useState<'reviews' | 'attendance' | 'evidence' | 'audit' | 'metrics' | 'rubric' | 'study_plan' | 'virtual_book'>(() => {
    const saved = localStorage.getItem('teclingo_teacher_active_tab');
    return (saved as any) || 'reviews';
  });

  const renderMuroIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'zap': return <Zap className="w-5 h-5" />;
      case 'star': return <Star className="w-5 h-5 fill-current text-yellow-500" />;
      case 'leaf': return <Leaf className="w-5 h-5" />;
      case 'award': return <Award className="w-5 h-5" />;
      case 'trophy': return <Trophy className="w-5 h-5" />;
      default: return <Award className="w-5 h-5" />;
    }
  };

  const getSafeZoneStudentData = (studentId: string) => {
    switch (studentId) {
      case "1":
        return {
          name: "Estudiante de Prueba - ITSP Pánuco",
          ansiedad: 80,
          escrito: 45,
          hablado: 20,
          hobby: "Probar alitas y restaurantes",
          red: "TikTok",
          ocio: "Películas de terror",
          trend: "SEMANA 1: 85% -> SEMANA 4: 28%",
          trendValues: [85, 60, 45, 28],
          speeds: ["0.75x", "1x", "1x", "1.25x"],
          msgs: "42 msgs"
        };
      case "2":
        return {
          name: "Javier Domínguez Rivas",
          ansiedad: 65,
          escrito: 58,
          hablado: 35,
          hobby: "Videojuegos",
          red: "YouTube",
          ocio: "Anime",
          trend: "SEMANA 1: 70% -> SEMANA 4: 40%",
          trendValues: [70, 58, 48, 40],
          speeds: ["0.75x", "0.75x", "1x", "1x"],
          msgs: "36 msgs"
        };
      case "3":
        return {
          name: "María Fernanda Cruz",
          ansiedad: 30,
          escrito: 82,
          hablado: 68,
          hobby: "Deportes",
          red: "Instagram",
          ocio: "Música pop",
          trend: "SEMANA 1: 45% -> SEMANA 4: 15%",
          trendValues: [45, 30, 22, 15],
          speeds: ["1x", "1x", "1.25x", "1.25x"],
          msgs: "58 msgs"
        };
      default:
        return {
          name: "Estudiante de Prueba - ITSP Pánuco",
          ansiedad: 80,
          escrito: 45,
          hablado: 20,
          hobby: "Probar alitas y restaurantes",
          red: "TikTok",
          ocio: "Películas de terror",
          trend: "SEMANA 1: 85% -> SEMANA 4: 28%",
          trendValues: [85, 60, 45, 28],
          speeds: ["0.75x", "1x", "1x", "1.25x"],
          msgs: "42 msgs"
        };
    }
  };

  const [evidences, setEvidences] = useState<Evidence[]>([
    {
      id: '1',
      timestamp: 'Hace 10 min',
      fileName: 'clase_b2_cooperacion.jpg',
      comment: 'Estudiantes del grupo B2 practicando diálogos de Scrum con la órbita.',
      imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=60'
    },
    {
      id: '2',
      timestamp: 'Ayer, 16:30',
      fileName: 'laboratorio_pronunciacion.jpg',
      comment: 'Sesión presencial interactiva en la sala de cómputo usando Little Tec.',
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=60'
    }
  ]);
  const [newComment, setNewComment] = useState("");
  const [dragActive, setDragActive] = useState(false);

  // Group Control modal states
  const [isGroupControlModalOpen, setIsGroupControlModalOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'at_risk'>('all');
  const [selectedExpedienteStudent, setSelectedExpedienteStudent] = useState<any>(null);
  const [groupsViewMode, setGroupsViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedGroup, setSelectedGroup] = useState<any | null>(null);

  // Red de Apoyo (Support Network Chat) states
  const [isRedApoyoModalOpen, setIsRedApoyoModalOpen] = useState<boolean>(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState<boolean>(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState<boolean>(false);
  const [isMaterialModalOpen, setIsMaterialModalOpen] = useState<boolean>(false);
  const [isReconocimientoModalOpen, setIsReconocimientoModalOpen] = useState<boolean>(false);
  const [isSafeZoneModalOpen, setIsSafeZoneModalOpen] = useState<boolean>(false);
  const [isAsistenciasModalOpen, setIsAsistenciasModalOpen] = useState<boolean>(false);
  const [isLibroVirtualModalOpen, setIsLibroVirtualModalOpen] = useState<boolean>(false);
  const [isActividadGruposModalOpen, setIsActividadGruposModalOpen] = useState<boolean>(false);
  const [isHorariosModalOpen, setIsHorariosModalOpen] = useState<boolean>(false);
  const [isAsesoriasModalOpen, setIsAsesoriasModalOpen] = useState<boolean>(false);
  const [isFoliosModalOpen, setIsFoliosModalOpen] = useState<boolean>(false);
  const [selectedFolioId, setSelectedFolioId] = useState<string>("FOL-2026-042");
  const [isSignaturePanelOpen, setIsSignaturePanelOpen] = useState<boolean>(false);
  const [foliosList, setFoliosList] = useState<Array<{
    id: string;
    title: string;
    subtitle: string;
    docente: string;
    emision: string;
    content: string;
    status: 'PENDIENTE' | 'FIRMADO';
    signedAt: string;
  }>>([
    {
      id: "FOL-2026-042",
      title: "CIRCULAR INFORMATIVA 042",
      subtitle: "TECNOLINGO AI - FOL-2026-042",
      docente: "ANA LÓPEZ",
      emision: "12 MAY, 2026",
      content: 'Estimados docentes, se les recuerda que a partir del próximo ciclo el porcentaje de evidencia diaria impactará en el 15% del KPI Operativo...\n\nEste documento tiene validez institucional bajo el marco de operación "Zero Paper" 2026. Al firmar este folio, usted declara estar enterado de las condiciones y lineamientos aquí descritos.',
      status: "PENDIENTE",
      signedAt: "",
    },
    {
      id: "FOL-2026-041",
      title: "CIRCULAR INFORMATIVA 041",
      subtitle: "TECNOLINGO AI - FOL-2026-041",
      docente: "ANA LÓPEZ",
      emision: "05 MAY, 2026",
      content: 'Lineamientos generales para la evaluación bilingüe intermedia del segundo trimestre. Es mandatorio cargar los registros antes de la fecha límite...',
      status: "FIRMADO",
      signedAt: "08 MAY, 2026 11:20 AM",
    },
    {
      id: "FOL-2026-040",
      title: "CIRCULAR INFORMATIVA 040",
      subtitle: "TECNOLINGO AI - FOL-2026-040",
      docente: "SOPORTE ACADÉMICO",
      emision: "28 APR, 2026",
      content: 'Actualización obligatoria de seguridad en las credenciales institucionales de Microsoft Teams y Google Meet Workspace...',
      status: "FIRMADO",
      signedAt: "29 APR, 2026 09:15 AM",
    }
  ]);

  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = '#f59e0b'; // Amber-500 stroke for orange signature line
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Get coordinates
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    if ('touches' in e) {
      if (e.cancelable) e.preventDefault();
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  const [nuevaDia, setNuevaDia] = useState<string>("Lunes");
  const [nuevaHora, setNuevaHora] = useState<string>("04:00 PM");
  const [nuevaCanal, setNuevaCanal] = useState<string>("GOOGLE MEET (Cuentas Workspace)");
  const [slots, setSlots] = useState<Array<{
    id: string;
    day: string;
    time: string;
    channel: string;
    status: 'FREE' | 'RESERVED';
    student?: {
      name: string;
      group: string;
      id: string;
      note: string;
      completed: boolean;
    }
  }>>([
    {
      id: "slot-1",
      day: "Lunes",
      time: "04:00 PM",
      channel: "MICROSOFT TEAMS SYNCED LINK",
      status: "FREE"
    },
    {
      id: "slot-2",
      day: "Lunes",
      time: "05:30 PM",
      channel: "GOOGLE MEET (WORKSPACE AUTO-MEET)",
      status: "RESERVED",
      student: {
        name: "JUAN PÉREZ DELGADO",
        group: "ING. SISTEMAS - 4º A • ALU-2026-001",
        id: "ALU-2026-001",
        note: "Refuerzo de verbos irregulares e irregulares regulares",
        completed: false
      }
    },
    {
      id: "slot-3",
      day: "Miércoles",
      time: "09:00 AM",
      channel: "MICROSOFT TEAMS SYNCED LINK",
      status: "FREE"
    },
    {
      id: "slot-4",
      day: "Miércoles",
      time: "04:00 PM",
      channel: "GOOGLE MEET (WORKSPACE AUTO-MEET)",
      status: "FREE"
    }
  ]);
  const [biGroupFilter, setBiGroupFilter] = useState<string>("all");
  const [biSearchText, setBiSearchText] = useState<string>("");
  const [biHoveredWeek, setBiHoveredWeek] = useState<number | null>(null);
  const [biHoveredTool, setBiHoveredTool] = useState<string | null>(null);

  // States for Digital Book Teacher Auditor (image_92553a.png)
  const [libroStudentId, setLibroStudentId] = useState<string>("STU-001");
  const [libroWeek, setLibroWeek] = useState<string>("S01");
  const [libroScore, setLibroScore] = useState<number>(95);
  const [libroFeedback, setLibroFeedback] = useState<string>("Excelente redacción formal. Cumple con el sujeto obligatorio it.");
  const [libroAudioPlaying, setLibroAudioPlaying] = useState<boolean>(false);
  const [libroAudioProgress, setLibroAudioProgress] = useState<number>(28);

  useEffect(() => {
    const matched = defaultStudents.find(s => s.studentId === (libroStudentId === "STU-001" ? "ST-01" : libroStudentId === "STU-002" ? "ST-02" : "ST-03"));
    if (matched) {
      setLibroScore(matched.classworkScore);
      setLibroFeedback(matched.feedback);
    }
  }, [libroStudentId]);

  // Sistema Élite Unificado states
  const [isEliteModalOpen, setIsEliteModalOpen] = useState<boolean>(false);
  const [eliteActiveTab, setEliteActiveTab] = useState<'planeacion' | 'evaluaciones'>('planeacion');
  const [selectedAuditStudent, setSelectedAuditStudent] = useState<any | null>(null);
  const [selectedEliteGroup, setSelectedEliteGroup] = useState<string>("g1"); // default: ING. SISTEMAS - 4° A
  const [selectedEliteWeek, setSelectedEliteWeek] = useState<string>("S01"); // default: S01 Personal Profiles
  const [eliteStudentScores, setEliteStudentScores] = useState<any>({
    "STU-001": { speaking: 8.5, listening: 9.0, reading: 8.0, writing: 8.8, grammar: 8.2, final: 8.5, modifiedCount: 0 },
    "STU-002": { speaking: 9.3, listening: 9.5, reading: 9.1, writing: 9.4, grammar: 9.0, final: 9.3, modifiedCount: 0 },
    "STU-003": { speaking: 5.8, listening: 6.2, reading: 6.8, writing: 5.5, grammar: 6.0, final: 6.1, modifiedCount: 0 },
    "STU-004": { speaking: 7.2, listening: 8.0, reading: 7.5, writing: 7.0, grammar: 7.6, final: 7.5, modifiedCount: 0 },
    "STU-005": { speaking: 8.0, listening: 8.2, reading: 7.9, writing: 8.0, grammar: 8.1, final: 8.0, modifiedCount: 0 },
    "STU-006": { speaking: 7.8, listening: 7.4, reading: 8.2, writing: 7.5, grammar: 7.8, final: 7.7, modifiedCount: 0 },
    "STU-007": { speaking: 6.9, listening: 7.0, reading: 6.5, writing: 6.8, grammar: 6.4, final: 6.7, modifiedCount: 0 },
    "STU-008": { speaking: 8.8, listening: 8.9, reading: 8.6, writing: 8.7, grammar: 8.4, final: 8.7, modifiedCount: 0 },
  });

  const originalEliteScores: Record<string, any> = {
    "STU-001": { speaking: 8.5, listening: 9.0, reading: 8.0, writing: 8.8, grammar: 8.2 },
    "STU-002": { speaking: 9.3, listening: 9.5, reading: 9.1, writing: 9.4, grammar: 9.0 },
    "STU-003": { speaking: 5.8, listening: 6.2, reading: 6.8, writing: 5.5, grammar: 6.0 },
    "STU-004": { speaking: 7.2, listening: 8.0, reading: 7.5, writing: 7.0, grammar: 7.6 },
    "STU-005": { speaking: 8.0, listening: 8.2, reading: 7.9, writing: 8.0, grammar: 8.1 },
    "STU-006": { speaking: 7.8, listening: 7.4, reading: 8.2, writing: 7.5, grammar: 7.8 },
    "STU-007": { speaking: 6.9, listening: 7.0, reading: 6.5, writing: 6.8, grammar: 6.4 },
    "STU-008": { speaking: 8.8, listening: 8.9, reading: 8.6, writing: 8.7, grammar: 8.4 }
  };

  const auditDetailsMap: Record<string, any> = {
    "STU-001": {
      speaking: { score: "8.5 / 10", text: "Excelente fluidez y vocabulario en el juego de rol de restaurante." },
      listening: { score: "9.0 / 10", text: "Completó todos los ejercicios auditivos interactivos de la semana con alta precisión." },
      reading: { score: "8.0 / 10", text: "Comprensión sólida de textos descriptivos, aunque requiere pulir tiempos verbales pasados." },
      assistances: "100% de asistencias registradas con QR escolar en las sesiones presenciales de la semana.",
      consistency: "Constancia sobresaliente con accesos diarios continuos y práctica extendida voluntaria."
    },
    "STU-002": {
      speaking: { score: "9.3 / 10", text: "Excelente entonación y velocidad de habla. Domina los diálogos estructurados." },
      listening: { score: "9.5 / 10", text: "Puntuación casi perfecta en comprensión de audios con hablantes nativos." },
      reading: { score: "9.1 / 10", text: "Velocidad de lectura sobresaliente y excelente asimilación de conceptos técnicos." },
      assistances: "Asistencia perfecta (100%) sincronizada con el Data Lake en tiempo real.",
      consistency: "Líder de actividad del grupo con sesiones extendidas en la aplicación móvil de Teclingo."
    },
    "STU-003": {
      speaking: { score: "5.8 / 10", text: "Dificultades en pronunciación y pausas largas de titubeo al responder." },
      listening: { score: "6.2 / 10", text: "Falta de retención de detalles clave en audios de mediana complejidad." },
      reading: { score: "6.8 / 10", text: "Comprensión de lectura moderada. Presenta confusiones en falsos cognados." },
      assistances: "75% de asistencia. Faltó a la sesión clave de simulación interactiva.",
      consistency: "Bajo nivel de interacción. Solo ingresa el día previo al cierre de evaluaciones."
    }
  };

  // States for Reconocimientos
  const [reconStudent, setReconStudent] = useState<string>("JUAN PÉREZ • ACTIVO");
  const [reconTitle, setReconTitle] = useState<string>("ESPECIALISTA EN DIALOGO DE AEROPUERTO");
  const [reconDescription, setReconDescription] = useState<string>("Completó con fluidez oral la asignación del rol pragmático de aduanas con un 95% general.");
  const [reconPoints, setReconPoints] = useState<string>("+150 PTS");
  const [reconIcon, setReconIcon] = useState<string>("TROPHY");
  const [reconAura, setReconAura] = useState<string>("verde");
  const [reconDestacar, setReconDestacar] = useState<boolean>(false);
  
  const [muroLogros, setMuroLogros] = useState<any[]>([
    {
      id: "1",
      time: "HOY",
      student: "JUAN PÉREZ",
      isLider: true,
      title: "THE BRIDGE: ELITE PRONUNCIATION",
      description: "Alcanzada precisión vocal del 98% en escenarios de viaje.",
      prize: "Nivel 10",
      prizeColor: "text-brand-lime bg-brand-lime/10 border-brand-lime/20",
      icon: "zap",
      iconColor: "text-brand-lime bg-brand-lime/10 border-[#A8D301]/20",
    },
    {
      id: "2",
      time: "AYER",
      student: "SOFÍA MÉNDEZ",
      isLider: true,
      title: "STREAK: BURNING FLAME",
      description: "21 días consecutivos de interacción con el ecosistema IA.",
      prize: "Legendario",
      prizeColor: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
      icon: "star",
      iconColor: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
    },
    {
      id: "3",
      time: "HACE 2 DÍAS",
      student: "MATEO SANDOVAL",
      isLider: false,
      title: "ZERO PAPER MASTER",
      description: "Reducción de 2.5 toneladas de huella de carbono este ciclo.",
      prize: "-92% Papel",
      prizeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      icon: "leaf",
      iconColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      id: "4",
      time: "HACE 3 DÍAS",
      student: "VALENTINA ROJAS",
      isLider: false,
      title: "GRAMMAR FIXER EXPERT",
      description: "100 correcciones de texto aplicadas con éxito.",
      prize: "Silver Med",
      prizeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      icon: "award",
      iconColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    }
  ]);

  // States for SafeZone AI
  const [safeZoneSearch, setSafeZoneSearch] = useState<string>("");
  const [selectedSafeZoneStudentId, setSelectedSafeZoneStudentId] = useState<string>("1");

  const [repoSize, setRepoSize] = useState<number>(2.4);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [instIdentity, setInstIdentity] = useState({
    hubName: "Tec Lingo AI",
    regionalDir: "Noreste / Campus Pánuco",
    slogan: "Apasionados por la excelencia bilingüe.",
    logoType: "Estándar TecLingo"
  });
  const [featureFlags, setFeatureFlags] = useState({
    direccion: true,
    academico: true,
    folios: true,
    identidad: true,
    reticular: true,
    distribucion: true
  });
  const [experienceYears, setExperienceYears] = useState<number>(12);
  const [academicDegree, setAcademicDegree] = useState<string>("Mtra. en Lingüística Aplicada");
  const [personalPhone, setPersonalPhone] = useState<string>("+52 833 123 4567");
  const [bioText, setBioText] = useState<string>("Especialista en la enseñanza de segundas lenguas con más de 12 años de trayectoria. Enfocada en la integración de modelos neuronales para la aceleración del aprendizaje.");
  const [passwordValue, setPasswordValue] = useState<string>("••••••••");
  const [isBiometricConfigured, setIsBiometricConfigured] = useState<boolean>(false);
  const [rubricWeights, setRubricWeights] = useState<Record<string, number>>({ pron: 30, flui: 30, gram: 20, voc: 20 });
  const [savedToastMsg, setSavedToastMsg] = useState<string | null>(null);
  const [calendarMonthYear, setCalendarMonthYear] = useState<string>("MAYO 2026");
  const [searchChatQuery, setSearchChatQuery] = useState<string>("");
  const [activeChatId, setActiveChatId] = useState<string>("difusion_institucional");
  const [typedMessage, setTypedMessage] = useState<string>("");
  const [chatsData, setChatsData] = useState<Record<string, any>>({
    difusion_institucional: {
      id: "difusion_institucional",
      name: "DIFUSIÓN INSTITUTIONAL",
      type: "GLOBAL CHANNEL",
      avatarType: "crown",
      subtext: "Inicia la conversación...",
      time: "10:00 AM",
      unread: false,
      status: "ACTIVO AHORA",
      tagColor: "bg-amber-500/10 border-amber-500/30 text-amber-500",
      messages: [
        {
          id: "m1",
          sender: "DIRECCIÓN (DIRECTOR)",
          role: "DIRECTOR",
          time: "10:00 AM",
          text: "Bienvenidos al ciclo 2026-A.",
          isInstitutional: true
        }
      ]
    },
    ana_lopez: {
      id: "ana_lopez",
      name: "MTRA. ANA LÓPEZ (DOCENTE ELITE)",
      type: "DIRECT CHANNEL",
      avatarType: "crown_elite",
      subtext: "Hello Student! I am your assigned Elite Coach...",
      time: "09:12 AM",
      unread: false,
      status: "ACTIVO HACE 5M",
      tagColor: "bg-blue-500/10 border-blue-500/30 text-blue-400",
      messages: [
        {
          id: "m1",
          sender: "MTRA. ANA LÓPEZ",
          role: "DOCENTE ELITE",
          time: "09:12 AM",
          text: "Hello Student! I am your assigned Elite Coach. Let's make sure we align all active learning modules today.",
          isInstitutional: false
        },
        {
          id: "m2",
          sender: "YO",
          role: "DOCENTE",
          time: "09:15 AM",
          text: "Perfecto Ana, ya tengo listas las métricas y las evidencias de Pioneers A1.",
          isInstitutional: false
        }
      ]
    },
    pioneers_a1: {
      id: "pioneers_a1",
      name: "PIONEERS A1 - MORNING (GRUPO)",
      type: "GROUP CHANNEL",
      avatarType: "group",
      subtext: "Inicia la conversación...",
      time: "Ayer",
      unread: false,
      status: "GRUPO ACTIVO",
      tagColor: "bg-[#A8D301]/10 border-[#A8D301]/30 text-brand-lime",
      messages: [
        {
          id: "m1",
          sender: "ALONSO MARTÍNEZ",
          role: "ALUMNO",
          time: "Ayer, 08:30 AM",
          text: "Teacher, ¿ya podemos subir la evidencia en formato PDF o tiene que ser imagen?",
          isInstitutional: false
        },
        {
          id: "m2",
          sender: "YO",
          role: "DOCENTE",
          time: "Ayer, 08:35 AM",
          text: "Hola Alonso, de preferencia imagen directa o screenshot del simulador para que la IA la procese correctamente.",
          isInstitutional: false
        }
      ]
    }
  });

  // Student reviews queue state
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

  // Sync activeTab to localStorage
  useEffect(() => {
    localStorage.setItem('teclingo_teacher_active_tab', activeTab);
  }, [activeTab]);

  // Clear configuration saved toast messages automatically
  useEffect(() => {
    if (savedToastMsg) {
      const timer = setTimeout(() => {
        setSavedToastMsg(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [savedToastMsg]);

  // Sync reviewItems to localStorage
  useEffect(() => {
    localStorage.setItem('teclingo_review_items', JSON.stringify(reviewItems));
  }, [reviewItems]);

  // Master Book interactive state
  const [students, setStudents] = useState<StudentAuditData[]>(() => {
    const saved = localStorage.getItem('teclingo_master_book_students');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return defaultStudents;
  });

  const [selectedStudentId, setSelectedStudentId] = useState<string>('1');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('Semana 01 - Personal Profiles');
  const [studentTab, setStudentTab] = useState<'classwork' | 'homework'>('homework');
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(35);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [savingMsg, setSavingMsg] = useState<string>('');

  const selectedStudent = students.find(s => s.id === selectedStudentId) || students[0];

  const [tempScore, setTempScore] = useState<number>(95);
  const [tempFeedback, setTempFeedback] = useState<string>('');

  // Sync temp scores when student, studentTab or students state changes
  useEffect(() => {
    if (selectedStudent) {
      const score = studentTab === 'classwork' ? selectedStudent.classworkScore : selectedStudent.homeworkScore;
      setTempScore(score);
      setTempFeedback(selectedStudent.feedback);
    }
  }, [selectedStudentId, studentTab, students]);

  // Simulated audio player progress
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
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  const handleSaveAudit = () => {
    setSaveSuccess(true);
    setSavingMsg('PROCESANDO TELEMETRÍA AI...');
    
    setTimeout(() => {
      setSavingMsg('FIRMANDO REGISTRO CON HASH OFICIAL...');
      
      setTimeout(() => {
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
        localStorage.setItem('teclingo_master_book_students', JSON.stringify(updated));
        
        setSavingMsg('AUDITORÍA GUARDADA CON ÉXITO ✅');
        setTimeout(() => {
          setSaveSuccess(false);
        }, 1200);
      }, 1000);
    }, 1000);
  };

  const promedioGrupal = Math.round(
    students.reduce((acc, s) => acc + (studentTab === 'classwork' ? s.classworkScore : s.homeworkScore), 0) / students.length
  );

  const handleRefreshQR = () => {
    const randomHex = Math.floor(1000 + Math.random() * 9000);
    setQrToken(`TCL-${randomHex}-B2`);
  };

  const handleApproveReview = (id: string) => {
    setReviewItems(prev => prev.map(item => item.id === id ? { ...item, approved: true } : item));
  };

  // Drag & drop file handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      addNewEvidence(file.name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addNewEvidence(e.target.files[0].name);
    }
  };

  const addNewEvidence = (name: string) => {
    const newEv: Evidence = {
      id: Date.now().toString(),
      timestamp: 'Ahora mismo',
      fileName: name,
      comment: newComment || 'Evidencia fotográfica cargada por el docente durante la sesión activa.',
      imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=60'
    };
    setEvidences([newEv, ...evidences]);
    setNewComment("");
  };

  const handleDeleteEvidence = (id: string) => {
    setEvidences(prev => prev.filter(ev => ev.id !== id));
  };

  const handleSendMessage = () => {
    if (!typedMessage.trim()) return;
    
    const newMessage = {
      id: "msg_" + Date.now(),
      sender: "YO",
      role: "DOCENTE",
      time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: true }),
      text: typedMessage,
      isInstitutional: false
    };

    setChatsData(prev => {
      const currentChat = prev[activeChatId];
      return {
        ...prev,
        [activeChatId]: {
          ...currentChat,
          messages: [...currentChat.messages, newMessage],
          subtext: typedMessage
        }
      };
    });

    setTypedMessage("");
  };

  const handleEmitReconocimiento = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reconTitle.trim() || !reconDescription.trim()) {
      setSavedToastMsg("⚠️ Por favor completa el título y la descripción.");
      return;
    }
    
    let prizeColor = "text-brand-lime bg-brand-lime/10 border-brand-lime/20";
    let iconColor = "text-[#A8D301] bg-[#A8D301]/10 border-[#A8D301]/20";
    if (reconAura === "cyan") {
      prizeColor = "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
      iconColor = "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
    } else if (reconAura === "naranja") {
      prizeColor = "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
      iconColor = "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
    } else if (reconAura === "morado") {
      prizeColor = "text-purple-400 bg-purple-500/10 border-purple-500/20";
      iconColor = "text-purple-400 bg-purple-500/10 border-purple-500/20";
    }

    const studentClean = reconStudent.split(" • ")[0];

    const newLogro = {
      id: Date.now().toString(),
      time: "HOY",
      student: studentClean,
      isLider: reconDestacar,
      title: reconTitle.toUpperCase(),
      description: reconDescription,
      prize: reconPoints,
      prizeColor: prizeColor,
      icon: reconIcon.toLowerCase(),
      iconColor: iconColor
    };

    setMuroLogros(prev => [newLogro, ...prev]);
    setSavedToastMsg(`🏅 ¡Reconocimiento emitido con éxito para ${studentClean}!`);
    
    setReconTitle("");
    setReconDescription("");
    setReconPoints("+150 PTS");
    setReconDestacar(false);
  };

  const currentSZ = getSafeZoneStudentData(selectedSafeZoneStudentId);
  
  const szStudents = [
    { id: "1", name: "Estudiante de Prueba - ITSP Pánuco", ansiedad: 80, color: "text-red-500 bg-red-500/10 border-red-500/20", info: "Temas: Probar alitas y restaurantes • TikTok", msgs: "42 msgs" },
    { id: "2", name: "Javier Domínguez Rivas", ansiedad: 65, color: "text-red-500 bg-red-500/10 border-red-500/20", info: "Temas: Videojuegos • YouTube", msgs: "36 msgs" },
    { id: "3", name: "María Fernanda Cruz", ansiedad: 30, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20", info: "Temas: Deportes • Instagram", msgs: "58 msgs" }
  ];

  const filteredSZStudents = szStudents.filter(s => s.name.toLowerCase().includes(safeZoneSearch.toLowerCase()));

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 pb-32 relative">
      <div className={`transition-all duration-300 ${isGroupControlModalOpen || isRedApoyoModalOpen || isCalendarModalOpen || isConfigModalOpen || isMaterialModalOpen || isReconocimientoModalOpen || isSafeZoneModalOpen || isAsistenciasModalOpen || isLibroVirtualModalOpen || isActividadGruposModalOpen || isHorariosModalOpen || isAsesoriasModalOpen || isFoliosModalOpen ? 'blur-md pointer-events-none select-none' : ''}`}>
        {/* Header with back button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('landing')}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2 flex-wrap">
              👩‍🏫 Teacher Dashboard <span className="text-xs bg-brand-lime/20 text-brand-lime border border-brand-lime/30 font-mono px-2.5 py-0.5 rounded-full">Docente Activo</span>
            </h1>
            <p className="text-zinc-400 text-xs mt-1">Monitorea el progreso bilingüe, pasa lista con QR dinámico y sube evidencias fotográficas.</p>
          </div>
        </div>

        {/* HIGHEST PRIORITY HEADER DISPARADOR ACCESO DE ECOSISTEMA */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLibroVirtualModalOpen(true)}
            className="bg-gradient-to-r from-brand-lime to-brand-green hover:shadow-[0_0_20px_rgba(168,211,1,0.4)] text-zinc-950 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer border border-[#A8D301]"
          >
            <span>📖 LIBRO VIRTUAL (INCLUIDO)</span>
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
          </button>
        </div>
      </div>

      {/* HIGH-IMPACT UNIFIED ECOSYSTEM BANNER */}
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900/60 to-zinc-950 border border-brand-lime/30 p-5 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-5 mb-8 shadow-[0_10px_30px_rgba(0,0,0,0.6)] text-left relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-brand-lime/10 border border-[#A8D301]/20 flex items-center justify-center text-[#A8D301] shrink-0 mt-0.5 shadow-inner">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[9px] font-mono text-[#A8D301] uppercase tracking-widest font-black bg-[#A8D301]/10 px-2.5 py-0.5 rounded border border-[#A8D301]/20">💡 INNOVACIÓN COMPLETA SIN COSTO EXTRA</span>
              <span className="text-[9.5px] font-mono text-cyan-400 bg-cyan-400/10 px-2.5 py-0.5 rounded border border-cyan-400/20 uppercase font-black">SISTEMA AUTOMÁTICO DE ENSEÑANZA UNIFICADO</span>
            </div>
            <p className="text-zinc-300 text-xs leading-relaxed font-sans max-w-3xl">
              El contenido de este <span className="text-[#A8D301] font-bold underline">Libro Virtual Maestro</span> está perfectamente integrado y sincronizado con su <span className="text-white font-bold">Planeación Semanal Élite</span> y las <span className="text-white font-bold">Evaluaciones Automáticas de IA</span>. Estas 3 herramientas en conjunto logran automatizar por completo sus grupos sin ningún costo adicional.
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsLibroVirtualModalOpen(true)}
          className="bg-zinc-900/90 border border-brand-lime/20 hover:border-brand-lime hover:bg-zinc-800 text-brand-lime hover:text-white px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all shrink-0 cursor-pointer shadow-lg shadow-black/80 flex items-center gap-2"
        >
          <span>ABRIR LIBRO MAESTRO</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

        {/* Tab Selection Navigation */}
        <div className="flex bg-zinc-950/80 p-2.5 rounded-3xl border border-zinc-900/80 flex-col lg:flex-row gap-4 items-stretch lg:items-center w-full justify-between backdrop-blur-md">
          
          {/* Bloque Operativo (Izquierda/Centro) */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-[10px] font-mono text-zinc-500 uppercase font-black px-1.5 py-0.5 bg-zinc-900/50 border border-zinc-800/40 rounded-full shrink-0">
              ⚡ Operativo:
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { id: 'reviews', label: 'Monitor de Revisiones' },
                { id: 'attendance', label: 'Pase de Lista QR' },
                { id: 'evidence', label: 'Feed de Evidencias' },
                { id: 'metrics', label: 'Métricas' },
                { id: 'rubric', label: 'Rúbrica Curricular' },
              ].map((op) => {
                const isActive = activeTab === op.id;
                return (
                  <button
                    key={op.id}
                    onClick={() => setActiveTab(op.id as any)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#A8D301] text-zinc-950 font-black shadow-[0_0_15px_rgba(168,211,1,0.35)] border border-[#A8D301]'
                        : 'bg-zinc-900/40 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {op.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vertical Separator for wide screens */}
          <div className="hidden lg:block h-6 w-[1px] bg-zinc-800/80 self-center" />

          {/* Bloque Pedagógico / Élite (Derecha) */}
          <div className="flex items-center gap-3 flex-wrap lg:justify-end">
            <span className="text-[10px] font-mono text-brand-lime uppercase font-black px-1.5 py-0.5 bg-brand-lime/10 border border-brand-lime/20 rounded-full shrink-0">
              💎 Élite:
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Auditoría AI */}
              <button
                onClick={() => setActiveTab('audit')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'audit'
                    ? 'bg-[#A8D301] text-zinc-950 font-black shadow-[0_0_15px_rgba(168,211,1,0.35)] border border-[#A8D301]'
                    : 'bg-[#A8D301]/15 border border-[#A8D301]/50 text-brand-lime font-bold hover:bg-[#A8D301]/25 hover:border-[#A8D301]/70 shadow-[0_0_10px_rgba(168,211,1,0.05)]'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0 animate-pulse" />
                <span>Auditoría AI</span>
              </button>

              {/* Plan de Estudio */}
              <button
                onClick={() => setActiveTab('study_plan')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'study_plan'
                    ? 'bg-[#A8D301] text-zinc-950 font-black shadow-[0_0_15px_rgba(168,211,1,0.35)] border border-[#A8D301]'
                    : 'bg-zinc-900/40 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0" />
                <span>Plan de Estudio</span>
              </button>

              {/* Easily distinguishable and styled button for Libro Virtual Maestro */}
              <button
                onClick={() => {
                  setCatalogRole('teacher');
                  setCurrentView('catalog');
                }}
                className="px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 bg-zinc-900/40 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20"
              >
                <Star className="w-3.5 h-3.5 fill-current text-yellow-400 shrink-0" />
                <span>Libro Virtual Maestro</span>
              </button>
            </div>
          </div>
        </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Main interactive segment depending on active tab */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'reviews' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-[#A8D301]" />
                    <h2 className="text-sm font-black uppercase tracking-wider text-white">Monitor de Revisiones Pedagógicas</h2>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">Sesión: English For Developers II</span>
                </div>

                <p className="text-xs text-zinc-400">Revisa y aprueba manualmente los audios grabados por tus estudiantes en el AI Pronunciation Lab:</p>

                <div className="space-y-3">
                  {reviewItems.map((item) => (
                    <div 
                      key={item.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                        item.approved 
                          ? 'bg-zinc-900/10 border-zinc-900/80 opacity-70' 
                          : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-white">{item.name}</span>
                          <span className="text-[8.5px] font-mono text-zinc-500">• {item.date}</span>
                        </div>
                        <p className="text-xs font-mono text-zinc-300">"{item.phrase}"</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.score >= 90 ? '#28E101' : '#F59E0B' }} />
                          <span className="text-[10px] font-bold text-zinc-400">Little Tec Score: {item.score}%</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.approved ? (
                          <span className="text-[10px] font-bold text-[#28E101] bg-[#28E101]/10 px-3 py-1 rounded-full border border-[#28E101]/20 flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" /> Aprobado
                          </span>
                        ) : (
                          <button
                            onClick={() => handleApproveReview(item.id)}
                            className="px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider bg-[#A8D301] text-black hover:bg-[#28E101] transition-all cursor-pointer"
                          >
                            Dar Visto Bueno
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'attendance' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl text-center space-y-6 flex flex-col items-center justify-center relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-32 h-32 bg-[#A8D301]/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="max-w-md space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center text-brand-lime mx-auto mb-2">
                    <QrCode className="w-6 h-6 text-[#A8D301]" />
                  </div>
                  <h3 className="text-lg font-black text-white">Pase de Lista Inmersivo por QR</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Habilita el proyector de aula para que los alumnos escaneen el código QR desde su celular, registrando su asistencia automática y calculando su racha escolar.
                  </p>
                </div>

                <div className="p-1 bg-zinc-900/40 rounded-2xl border border-zinc-800 max-w-[280px] w-full flex flex-col items-center justify-center relative">
                  {showQR ? (
                    <div className="p-4 bg-white rounded-xl flex flex-col items-center gap-3 w-full">
                      {/* Visual QR Simulator */}
                      <div className="w-40 h-40 bg-zinc-100 rounded-lg p-2 flex items-center justify-center border border-zinc-200 shadow-inner relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#28E101]/10 to-transparent pointer-events-none animate-pulse" />
                        <div className="grid grid-cols-5 gap-2 w-full h-full opacity-90">
                          {Array.from({ length: 25 }).map((_, i) => (
                            <div 
                              key={i} 
                              className={`rounded-sm ${(i % 3 === 0 || i % 7 === 1 || i === 0 || i === 4 || i === 20 || i === 24) ? 'bg-black' : 'bg-transparent'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <span className="text-[10px] font-mono font-bold text-zinc-600 block">Token dinámico (se actualiza):</span>
                        <span className="text-xs font-mono font-black text-black tracking-wider uppercase">{qrToken}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 flex flex-col items-center justify-center gap-2">
                      <QrCode className="w-12 h-12 text-zinc-700 animate-pulse" />
                      <span className="text-xs font-mono text-zinc-500">QR DESACTIVADO</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => setShowQR(!showQR)}
                    className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      showQR 
                        ? 'bg-zinc-800 text-white hover:bg-zinc-750' 
                        : 'bg-gradient-to-r from-brand-lime to-brand-green text-black hover:shadow-[0_0_15px_rgba(168,211,1,0.3)]'
                    }`}
                  >
                    {showQR ? "Apagar Proyector QR" : "Iniciar QR Inmersivo"}
                  </button>

                  {showQR && (
                    <button
                      onClick={handleRefreshQR}
                      className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-xs font-bold text-zinc-300 flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Refrescar Token</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'evidence' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Drag and Drop File Uploader Zone */}
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`bg-zinc-950/60 border-2 border-dashed rounded-3xl p-6 shadow-2xl text-center transition-all ${
                    dragActive 
                      ? 'border-[#28E101] bg-[#167A00]/5' 
                      : 'border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <input 
                    type="file" 
                    id="evidence-file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileSelect}
                  />
                  
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#A8D301] mx-auto mb-3">
                    <Camera className="w-5 h-5" />
                  </div>

                  <h3 className="text-sm font-black text-white mb-1">Carga de Evidencias de Clase</h3>
                  <p className="text-[11px] text-zinc-400 max-w-sm mx-auto mb-4">
                    Arrastra aquí tus fotografías de la clase de hoy o haz clic para subir tus imágenes de los alumnos interactuando con TecLingo.
                  </p>

                  <div className="max-w-md mx-auto space-y-3">
                    <input
                      type="text"
                      placeholder="Escribe un comentario opcional sobre la actividad..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-brand-lime"
                    />
                    
                    <label 
                      htmlFor="evidence-file"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-xs font-black text-white cursor-pointer transition-all uppercase tracking-wider"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#A8D301]" />
                      Seleccionar Archivo
                    </label>
                  </div>
                </div>

                {/* Evidences Listing */}
                <div className="grid md:grid-cols-2 gap-4">
                  {evidences.map((ev) => (
                    <div 
                      key={ev.id}
                      className="bg-zinc-950/60 border border-zinc-900 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between"
                    >
                      {ev.imageUrl && (
                        <div className="relative h-40 w-full overflow-hidden bg-zinc-900">
                          <img 
                            src={ev.imageUrl} 
                            alt={ev.fileName}
                            className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-2 right-2 bg-black/75 px-2 py-1 rounded-md text-[8.5px] font-mono border border-zinc-800 text-zinc-400">
                            {ev.timestamp}
                          </div>
                        </div>
                      )}
                      
                      <div className="p-4 space-y-2">
                        <span className="text-[9px] font-mono text-zinc-500 block truncate">{ev.fileName}</span>
                        <p className="text-xs text-zinc-300 leading-relaxed font-sans">{ev.comment}</p>
                        
                        <div className="flex items-center justify-between gap-4 pt-3 border-t border-zinc-900 mt-2">
                          <span className="text-[9px] font-bold text-[#A8D301] flex items-center gap-1 bg-[#167A00]/10 px-2 py-0.5 rounded-full border border-[#167A00]/25">
                            <CheckCircle2 className="w-3 h-3" /> Reportada a Dirección
                          </span>
                          
                          <button
                            onClick={() => handleDeleteEvidence(ev.id)}
                            className="p-1.5 hover:bg-red-500/10 rounded-lg text-zinc-600 hover:text-red-500 transition-all cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'audit' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ type: "spring", stiffness: 80, damping: 14 }}
              >
                <DocenteAuditConsole />
              </motion.div>
            )}

            {activeTab === 'metrics' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ type: "spring", stiffness: 80, damping: 14 }}
              >
                <DocenteMetricsDashboard />
              </motion.div>
            )}

            {activeTab === 'rubric' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ type: "spring", stiffness: 80, damping: 14 }}
              >
                <DocenteRubricConfigurator />
              </motion.div>
            )}

            {/* TAB: PLAN DE ESTUDIO (MIGRATED AND RE-INTEGRATED FROM HOME SCREEN) */}
            {activeTab === 'study_plan' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-6"
              >
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#A8D301]" />
                    <h2 className="text-sm font-black uppercase tracking-wider text-white">Plan de Estudio Autorizado (Bachillerato Tecnológico)</h2>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">Mapeado MCER & TOEFL iBT®</span>
                </div>

                <p className="text-xs text-zinc-400">
                  Aquí puede consultar el mapa de contenidos y la calendarización semanal para sus clases activas. Los estudiantes practican estas unidades gramaticales y de pronunciación a diario:
                </p>

                {/* TOEFL Alignment Info Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
                    <span className="text-[10px] font-mono text-brand-lime font-bold uppercase tracking-wider">Alineación TOEFL®</span>
                    <p className="text-[11px] text-zinc-300 mt-1">Sincronización directa con rúbricas de Speaking y Listening del examen oficial TOEFL iBT®.</p>
                  </div>
                  <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
                    <span className="text-[10px] font-mono text-brand-green font-bold uppercase tracking-wider">Competencias MCER</span>
                    <p className="text-[11px] text-zinc-300 mt-1">Validado por niveles del Marco Común Europeo A1.1, A2.2, B1.1, B1.2, B2.1 y B2.2.</p>
                  </div>
                  <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
                    <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">Carga Semanal</span>
                    <p className="text-[11px] text-zinc-300 mt-1">4 horas de trabajo en clase presencial + 2 horas de práctica independiente con la órbita IA.</p>
                  </div>
                </div>

                {/* Calendarized Weeks list */}
                <div className="space-y-3.5 pt-2">
                  <h3 className="text-xs font-black uppercase text-zinc-300 tracking-wider">Temarios Semanales & Objetivos Pedagógicos</h3>
                  
                  <div className="grid gap-3">
                    {[
                      { week: "Semana 01", title: "Personal Profiles & App Metadata", grammar: "Subject pronouns (It, He, She) + Verb To Be", vocabulary: "Variables, components, terminal commands, roles", hw: "Portfolio: Personal introduction recording" },
                      { week: "Semana 02", title: "Containerization & Command Line", grammar: "Imperatives & modal verbs of instruction (Must, Should)", vocabulary: "Docker, volume directories, ports, dev servers", hw: "KPI: Technical troubleshooting briefing" },
                      { week: "Semana 03", title: "API Proxies & Secrets Handling", grammar: "Passive voice (is stored, are protected) & conditions", vocabulary: "Endpoints, client-side, keys, environment files", hw: "Portfolio: Security policy presentation" },
                      { week: "Semana 04", title: "Relational Schemas & Databases", grammar: "Present Perfect & sequencing adverbs (First, Then)", vocabulary: "SQL, columns, constraints, migrations, seeds", hw: "KPI: Database structural alignment audio" },
                      { week: "Semana 05", title: "WebSockets & Real-Time Events", grammar: "Adverbs of frequency & present progressive", vocabulary: "Broadcast, payloads, connections, canvas sync", hw: "Portfolio: System update announcement" },
                      { week: "Semana 06", title: "AI Integration & Prompts Orchestration", grammar: "Reported speech & complex relative clauses", vocabulary: "Inferences, response limits, feedback parameters", hw: "KPI: Final oral system report" },
                    ].map((w, idx) => (
                      <div key={idx} className="p-4 bg-zinc-900/20 border border-zinc-900 rounded-2xl hover:border-zinc-800 transition-all space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-black text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/25">{w.week}</span>
                          <span className="text-[9px] font-mono text-zinc-500">Curso Básico-Avanzado</span>
                        </div>
                        <h4 className="text-xs font-bold text-white font-sans">{w.title}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] pt-1 border-t border-zinc-900">
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 block uppercase">Grammar Focus</span>
                            <span className="text-zinc-300">{w.grammar}</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-zinc-500 block uppercase">Bilingual Vocabulary</span>
                            <span className="text-zinc-300">{w.vocabulary}</span>
                          </div>
                        </div>
                        <div className="text-[10px] bg-black/40 p-2 rounded-lg border border-zinc-900 text-zinc-400 mt-2 flex items-center justify-between">
                          <span>🎒 <strong className="text-zinc-200">Tarea Evaluativa:</strong> {w.hw}</span>
                          <span className="text-[8px] font-mono text-brand-lime font-black uppercase">KPI Sincronizado</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: LIBRO VIRTUAL MAESTRO (INDEPENDENT GRADING & CLASSROOM REGISTRY) */}
            {false && activeTab === 'virtual_book' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-6 relative"
              >
                {/* Save Progress Overlay Spinner */}
                {saveSuccess && (
                  <div className="absolute inset-0 bg-black/90 backdrop-blur-md rounded-3xl z-50 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full border-t-2 border-brand-lime animate-spin mb-4" />
                    <p className="text-sm font-mono font-black tracking-widest text-brand-lime animate-pulse">{savingMsg}</p>
                    <p className="text-[10px] text-zinc-500 font-mono mt-2">Firmando bloque con Hash: {selectedStudent.hash}</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-zinc-900 gap-3">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-brand-lime fill-current" />
                    <h2 className="text-sm font-black uppercase tracking-wider text-white">Libro Virtual Maestro (Libro de Calificaciones)</h2>
                  </div>
                  
                  {/* Select Student and Assignment Controls */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="flex items-center gap-1 bg-zinc-900/80 border border-zinc-800 rounded-xl px-2.5 py-1">
                      <span className="text-[10px] font-mono text-zinc-500">Alumno:</span>
                      <select 
                        value={selectedStudentId}
                        onChange={(e) => setSelectedStudentId(e.target.value)}
                        className="bg-transparent text-xs font-bold text-white border-none focus:outline-none focus:ring-0 cursor-pointer pr-1"
                      >
                        {students.map(s => (
                          <option key={s.id} value={s.id} className="bg-zinc-950 text-white font-sans">{s.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-1 bg-zinc-900/80 border border-zinc-800 rounded-xl px-2.5 py-1">
                      <span className="text-[10px] font-mono text-zinc-500">Unidad:</span>
                      <select 
                        value={selectedPeriod}
                        onChange={(e) => setSelectedPeriod(e.target.value)}
                        className="bg-transparent text-xs font-bold text-white border-none focus:outline-none focus:ring-0 cursor-pointer pr-1"
                      >
                        <option value="Semana 01 - Personal Profiles" className="bg-zinc-950 text-white font-sans">Semana 01</option>
                        <option value="Semana 02 - Containers" className="bg-zinc-950 text-white font-sans">Semana 02</option>
                        <option value="Semana 03 - API Handling" className="bg-zinc-950 text-white font-sans">Semana 03</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Sub-tab navigation to split Classwork vs Homework/KPI */}
                <div className="grid grid-cols-2 p-1 bg-zinc-900/60 border border-zinc-850 rounded-2xl">
                  <button
                    onClick={() => setStudentTab('classwork')}
                    className={`py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      studentTab === 'classwork' 
                        ? 'bg-zinc-800 text-brand-lime shadow-md' 
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Trabajo en Clase (Classwork)</span>
                  </button>
                  <button
                    onClick={() => setStudentTab('homework')}
                    className={`py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      studentTab === 'homework' 
                        ? 'bg-zinc-800 text-brand-lime shadow-md' 
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Trabajo Independiente (Homework / KPI)</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column of Tab: Submissions Content */}
                  <div className="md:col-span-8 space-y-5">
                    
                    {/* Render Classwork Sub-tab Submission details */}
                    {studentTab === 'classwork' ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-zinc-900/20 border border-zinc-900 rounded-2xl space-y-3">
                          <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-brand-lime" />
                            <span>Evidencias Registradas en el Aula Presencial</span>
                          </h3>
                          
                          <div className="space-y-2.5 text-xs text-zinc-300">
                            {/* Syntactic Fix Task */}
                            <div className="p-3 bg-black/40 rounded-xl border border-zinc-900 space-y-1">
                              <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">1. Corregir Error de Programación (Syntax Check)</span>
                              <p className="font-mono text-[11px] text-zinc-400">Objetivo: Corregir frase omitiendo sujeto obligatorio.</p>
                              <div className="bg-zinc-900/40 p-2 rounded border border-zinc-850 font-mono text-brand-lime mt-1">
                                "{selectedStudent.cwErrorCheck}"
                              </div>
                            </div>

                            {/* Forms and Input Task */}
                            <div className="p-3 bg-black/40 rounded-xl border border-zinc-900 space-y-1">
                              <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">2. Formulario de Contacto (Data Fields)</span>
                              <p className="font-mono text-[11px] text-zinc-400">Objetivo: Completar nombre formal y credenciales.</p>
                              <div className="bg-zinc-900/40 p-2 rounded border border-zinc-850 font-mono text-zinc-300 mt-1">
                                "{selectedStudent.cwContactForm}"
                              </div>
                            </div>

                            {/* Pronunciation Match and audio loop playback */}
                            <div className="p-3 bg-black/40 rounded-xl border border-zinc-900 space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold">3. Pronunciation Matching (Audio Match)</span>
                                <span className="text-[10px] font-mono font-bold text-brand-lime bg-brand-lime/10 px-1.5 py-0.5 rounded border border-brand-lime/20">
                                  Score: {selectedStudent.cwAudioMatch}% Match
                                </span>
                              </div>
                              <p className="font-mono text-[11px] text-zinc-400">Frase objetivo: "{selectedStudent.cwAudioPhrase}"</p>
                              
                              {/* Audio playback simulator box */}
                              <div className="bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800 flex items-center justify-between gap-3">
                                <button
                                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                                  className="w-8 h-8 rounded-full bg-brand-lime hover:bg-brand-green text-black flex items-center justify-center cursor-pointer flex-shrink-0"
                                >
                                  {isPlayingAudio ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                                </button>
                                
                                <div className="flex-1 space-y-1">
                                  <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="bg-brand-lime h-full rounded-full transition-all" style={{ width: `${audioProgress}%` }} />
                                  </div>
                                  <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                                    <span>{isPlayingAudio ? 'Reproduciendo audio del estudiante...' : 'Audio en cola listo'}</span>
                                    <span>0:03 / 0:08</span>
                                  </div>
                                </div>
                                <Volume2 className="w-4 h-4 text-zinc-500" />
                              </div>
                            </div>

                            {/* Active Dialogues Task */}
                            <div className="p-3 bg-black/40 rounded-xl border border-zinc-900 space-y-1">
                              <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">4. Diálogos e Interacción (Greetings & Dialogue)</span>
                              <div className="bg-zinc-900/40 p-2 rounded border border-zinc-850 font-sans text-zinc-300 mt-1 space-y-1">
                                <div><span className="text-[8.5px] font-mono text-zinc-500">Saludos:</span> "{selectedStudent.cwGreetings}"</div>
                                <div><span className="text-[8.5px] font-mono text-zinc-500">Diálogo:</span> "{selectedStudent.cwDialogue}"</div>
                              </div>
                            </div>

                            {/* Writing Task */}
                            <div className="p-3 bg-black/40 rounded-xl border border-zinc-900 space-y-1">
                              <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">5. Redacción Técnica (Writing Workspace)</span>
                              <div className="bg-zinc-900/40 p-2 rounded border border-zinc-850 font-sans text-zinc-300 mt-1 italic">
                                "{selectedStudent.cwWriting}"
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // Render Homework / KPI Sub-tab Submission details
                      <div className="space-y-4">
                        <div className="p-4 bg-zinc-900/20 border border-zinc-900 rounded-2xl space-y-3">
                          <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-brand-lime" />
                            <span>Entregables de Tareas y Métricas de Desempeño (KPI)</span>
                          </h3>
                          
                          <div className="space-y-3 text-xs text-zinc-300">
                            {/* Homework Portfolio deliverable text */}
                            <div className="p-3.5 bg-black/40 rounded-xl border border-zinc-900 space-y-1.5">
                              <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5 mb-1.5">
                                <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold">Portafolio de Entregables (HW Deliverable)</span>
                                <span className="text-[9px] font-mono text-brand-lime">Subido hace 2 horas</span>
                              </div>
                              <p className="font-mono text-[11px] text-zinc-400">Instrucción: Generar portafolio formal con biografía técnica.</p>
                              <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-850 font-sans text-zinc-200 mt-1 leading-relaxed">
                                "{selectedStudent.hwPortfolioText}"
                              </div>
                            </div>

                            {/* KPI Metrics Evaluation Checklist */}
                            <div className="p-4 bg-black/40 rounded-xl border border-zinc-900 space-y-2.5">
                              <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">Evaluación de Desempeño Escolar (KPI Checklist)</span>
                              
                              <div className="space-y-2">
                                {[
                                  { label: "Cumplimiento del sujeto obligatorio (it, he, she)", checked: true },
                                  { label: "Estructura correcta del Verb to Be (am, is, are)", checked: true },
                                  { label: "Fluidez oral en audios y pronunciación de Little Tec (>= 80% match)", checked: selectedStudent.cwAudioMatch >= 80 },
                                  { label: "Uso correcto del vocabulario técnico de variables y deployment", checked: true },
                                  { label: "Sintaxis bilingüe formal para redacción del portafolio", checked: selectedStudent.homeworkScore >= 90 },
                                ].map((kpi, idx) => (
                                  <div key={idx} className="flex items-start gap-2 text-zinc-300 font-sans text-[11px]">
                                    <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                                      kpi.checked 
                                        ? 'bg-brand-lime/15 border-brand-lime text-brand-lime' 
                                        : 'bg-zinc-900 border-zinc-800 text-zinc-600'
                                    }`}>
                                      <Check className="w-3 h-3" />
                                    </div>
                                    <span className={kpi.checked ? 'text-zinc-200' : 'text-zinc-500'}>{kpi.label}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column of Tab: Audit / Grading & Feedback Controls */}
                  <div className="md:col-span-4 space-y-4">
                    <div className="p-4 bg-zinc-900/30 border border-zinc-900 rounded-2xl space-y-4">
                      <h3 className="text-xs font-black uppercase tracking-wider text-white">Panel de Evaluación</h3>
                      
                      {/* Grading score slider */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[11px] font-mono">
                          <span className="text-zinc-400">Calificación:</span>
                          <span className="text-brand-lime font-black text-xs">{tempScore} / 100</span>
                        </div>
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={tempScore}
                          onChange={(e) => setTempScore(Number(e.target.value))}
                          className="w-full accent-[#A8D301] bg-zinc-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Feedback Textarea */}
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-mono text-zinc-400 block">Retroalimentación / Notas:</span>
                        <textarea
                          rows={4}
                          value={tempFeedback}
                          onChange={(e) => setTempFeedback(e.target.value)}
                          placeholder="Escriba comentarios pedagógicos sobre el progreso del estudiante..."
                          className="w-full bg-black/60 border border-zinc-900 rounded-xl p-3 font-sans text-xs text-zinc-300 focus:outline-none focus:border-brand-lime resize-none"
                        />
                      </div>

                      {/* Metadata cryptographic hash indicator */}
                      <div className="p-2 bg-black/40 border border-zinc-900 rounded-xl font-mono text-[8px] text-zinc-500 space-y-0.5 truncate">
                        <span className="block font-bold text-zinc-400 uppercase">Hash de Registro Curricular:</span>
                        <span className="block truncate">{selectedStudent.hash}</span>
                      </div>

                      <button
                        onClick={handleSaveAudit}
                        className="w-full bg-gradient-to-r from-brand-lime to-brand-green hover:shadow-[0_0_15px_rgba(168,211,1,0.25)] text-black text-xs font-black uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <ClipboardCheck className="w-4 h-4 text-black" />
                        <span>Guardar Auditoría</span>
                      </button>
                    </div>

                    {/* Teacher guide box */}
                    <div className="p-4 bg-zinc-900/10 border border-zinc-900 rounded-2xl flex gap-2.5">
                      <HelpCircle className="w-4 h-4 text-brand-lime shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-zinc-300 block">Sincronización Automática</span>
                        <p className="text-[9.5px] text-zinc-500 leading-relaxed font-sans">
                          Guardar la calificación actualizará el Libro Virtual en tiempo real. Los cambios podrán ser revisados instantáneamente desde la sección Academic Catalog por el personal directivo.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Teacher Stats and Quick Guide */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-5 shadow-2xl space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-white">Estadísticas de mi Grupo</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <span className="text-xs text-zinc-400">Alumnos Inscritos</span>
                <span className="text-sm font-mono font-black text-white">28</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <span className="text-xs text-zinc-400">Asistencia Hoy</span>
                <span className="text-sm font-mono font-black text-[#28E101]">92%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-zinc-900/30 rounded-xl border border-zinc-900">
                <span className="text-xs text-zinc-400">Audios en Cola</span>
                <span className="text-sm font-mono font-black text-amber-500">2 pendientes</span>
              </div>
            </div>
            
            <div className="p-3.5 bg-[#A8D301]/5 border border-[#A8D301]/10 rounded-2xl">
              <span className="text-[10px] font-black uppercase text-[#A8D301] tracking-wider block mb-1">Petición Rápida de Soporte</span>
              <p className="text-[9.5px] text-zinc-400 leading-relaxed">
                ¿Requieres un workbook adicional para un alumno transferido? Solicítalo directamente a Dirección General en un clic.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* BANDA DE ECOSISTEMA COMPLEMENTARIO (CAROUSEL / TICKER INFINITO HORIZONTAL) */}
      <div className="mt-12 space-y-3">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#A8D301]" />
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-300">Ecosistema Complementario</span>
          </div>
          <span className="text-[8px] font-mono text-zinc-600 uppercase">Módulos de Apoyo • 12 Herramientas</span>
        </div>

        <div className="w-full overflow-hidden bg-black border-y border-zinc-900/60 py-3.5 relative">
          {/* Subtle side gradients for depth */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee flex gap-6">
            {/* First render of the 12 tools */}
            {ecosystemTools.map((tool) => (
              <button
                key={`${tool.id}-1`}
                onClick={() => setSelectedEcosystemTool(tool)}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-950 border border-zinc-900 hover:border-[#A8D301] hover:shadow-[0_0_10px_rgba(168,211,1,0.15)] rounded-xl text-zinc-400 hover:text-brand-lime text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 group"
              >
                {getIconComponent(tool.icon)}
                <span>{tool.name}</span>
                <span className="text-[8px] font-mono text-zinc-600 group-hover:text-brand-lime/70 uppercase">
                  {tool.category.split(' ')[0]}
                </span>
              </button>
            ))}

            {/* Second render of the 12 tools for seamless looping */}
            {ecosystemTools.map((tool) => (
              <button
                key={`${tool.id}-2`}
                onClick={() => setSelectedEcosystemTool(tool)}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-950 border border-zinc-900 hover:border-[#A8D301] hover:shadow-[0_0_10px_rgba(168,211,1,0.15)] rounded-xl text-zinc-400 hover:text-brand-lime text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 group"
              >
                {getIconComponent(tool.icon)}
                <span>{tool.name}</span>
                <span className="text-[8px] font-mono text-zinc-600 group-hover:text-brand-lime/70 uppercase">
                  {tool.category.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      </div> {/* Closes the blur-md wrapper */}

      {/* CONTROL DE GRUPOS / GESTIÓN DE GRUPOS MODAL */}
      <AnimatePresence>
        {isGroupControlModalOpen && (
          <div 
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
            onClick={() => {
              setIsGroupControlModalOpen(false);
              setSelectedExpedienteStudent(null);
              setSelectedGroup(null);
            }}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
              className="bg-[#050505]/95 border border-zinc-900 w-full max-w-6xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden my-8 text-white text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background glowing ambient light */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#A8D301]/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

              {/* Cabecera de la Modal */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-5 mb-6 gap-4 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301] animate-ping" />
                    <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black">
                      OPERACIÓN ACADÉMICA
                    </span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                    {selectedGroup ? `GESTIÓN DE GRUPOS / ${selectedGroup.title}` : "GESTIÓN DE GRUPOS"}
                  </h3>
                  <p className="text-zinc-400 text-xs mt-1">
                    {selectedGroup 
                      ? `Mostrando roster y expedientes para la clase ${selectedGroup.title}.`
                      : "Monitorea clases, abre grupos para tomar asistencia y consulta expedientes."}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {/* Interruptor de Vista Doble Estilizado en Verde Neón */}
                  {!selectedGroup && (
                    <div className="bg-zinc-900/60 p-1 rounded-2xl border border-zinc-850 flex items-center gap-1 select-none">
                      <button
                        onClick={() => setGroupsViewMode('grid')}
                        className={`p-2 rounded-xl transition-all cursor-pointer ${
                          groupsViewMode === 'grid'
                            ? 'bg-[#A8D301] text-zinc-950 font-black shadow-md shadow-[#A8D301]/10'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                        title="Vista de Cuadrícula"
                      >
                        <Grid className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setGroupsViewMode('list')}
                        className={`p-2 rounded-xl transition-all cursor-pointer ${
                          groupsViewMode === 'list'
                            ? 'bg-[#A8D301] text-zinc-950 font-black shadow-md shadow-[#A8D301]/10'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                        title="Vista de Lista"
                      >
                        <List className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {selectedGroup && (
                    <button
                      onClick={() => {
                        setSelectedGroup(null);
                        setSelectedExpedienteStudent(null);
                      }}
                      className="text-xs font-mono uppercase tracking-wider bg-[#A8D301]/10 hover:bg-[#A8D301]/20 text-[#A8D301] px-4 py-2.5 rounded-xl border border-[#A8D301]/25 transition-all cursor-pointer"
                    >
                      ← Volver a Clases
                    </button>
                  )}

                  <button 
                    onClick={() => {
                      setIsGroupControlModalOpen(false);
                      setSelectedExpedienteStudent(null);
                      setSelectedGroup(null);
                    }}
                    className="text-zinc-500 hover:text-white transition-all text-xs font-mono uppercase tracking-wider bg-zinc-900/40 hover:bg-zinc-900 px-4 py-2.5 rounded-xl border border-zinc-800 cursor-pointer"
                  >
                    Cerrar ×
                  </button>
                </div>
              </div>

              {/* CONTENIDO PRINCIPAL */}
              <div className="relative z-10">
                {selectedGroup === null ? (
                  /* VISTA DE GRUPOS/ASIGNATURAS */
                  groupsViewMode === 'grid' ? (
                    /* Vista de Cuadrícula */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        {
                          id: "g1",
                          code: "A1-102",
                          status: "PRESENCIAL",
                          title: "BASIC ENGLISH LAB",
                          level: "A1 - BEGINNER",
                          schedule: "08:00 - 09:40",
                          roster: "4 Estudiantes Matat",
                          room: "Aula 4-A"
                        },
                        {
                          id: "g2",
                          code: "B2-205",
                          status: "VIRTUAL",
                          title: "EVERYDAY DIALOGUE PRACTICE",
                          level: "B2 - UPPER-INT",
                          schedule: "10:00 - 11:40",
                          roster: "3 Estudiantes Matat",
                          room: "Zoom Lab 2"
                        },
                        {
                          id: "g3",
                          code: "B1-105",
                          status: "PRESENCIAL",
                          title: "GRAMMAR IN EVERYDAY CONTEXT",
                          level: "B1 - INTERMEDIATE",
                          schedule: "14:00 - 15:40",
                          roster: "2 Estudiantes Matat",
                          room: "Aula Central"
                        },
                        {
                          id: "g4",
                          code: "C1-302",
                          status: "PRESENCIAL",
                          title: "ADVANCED SPEECH & FLUENCY LAB",
                          level: "C1 - ADVANCED",
                          schedule: "09:00 - 10:40",
                          roster: "2 Estudiantes Matat",
                          room: "Auditorio"
                        },
                        {
                          id: "g5",
                          code: "GRP-001",
                          status: "VIRTUAL",
                          title: "PIONEERS A1 - MORNING",
                          level: "1",
                          schedule: "16:00 - 17:40",
                          roster: "2 Estudiantes Matat",
                          room: "Aula Virtual B"
                        }
                      ].map((grp) => (
                        <div 
                          key={grp.id}
                          className="bg-[#0c0d0e]/60 border border-zinc-900 rounded-[2rem] p-6 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 shadow-xl group/card relative overflow-hidden"
                        >
                          {/* Card Header (Code & Status) */}
                          <div className="flex items-center justify-between mb-4">
                            <span className="px-3 py-1 text-[10px] font-mono font-black rounded-full bg-zinc-900 border border-zinc-850 text-[#A8D301]">
                              {grp.code}
                            </span>
                            <span className="text-[9px] font-mono font-black text-zinc-500 uppercase tracking-widest">
                              {grp.status}
                            </span>
                          </div>

                          {/* Card Body */}
                          <div className="space-y-3 mb-6">
                            <h4 className="text-lg font-black text-white tracking-tight uppercase leading-snug">
                              {grp.title}
                            </h4>
                            
                            <div className="inline-block">
                              <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold tracking-wider rounded bg-[#A8D301]/10 border border-[#A8D301]/20 text-[#A8D301] uppercase">
                                {grp.level}
                              </span>
                            </div>

                            <hr className="border-zinc-900/60 my-2" />

                            <div className="space-y-2 pt-1">
                              <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                                <Clock className="w-4 h-4 text-zinc-500" />
                                <span className="font-medium">Horario: <strong className="text-white">{grp.schedule}</strong></span>
                              </div>
                              <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                                <Users className="w-4 h-4 text-zinc-500" />
                                <span className="font-medium">Roster: <strong className="text-white">{grp.roster}</strong></span>
                              </div>
                              <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                                <MapPin className="w-4 h-4 text-zinc-500" />
                                <span className="font-medium">Salón: <strong className="text-white">{grp.room}</strong></span>
                              </div>
                            </div>
                          </div>

                          {/* Action Button */}
                          <button
                            onClick={() => setSelectedGroup(grp)}
                            className="w-full text-center py-3 bg-[#A8D301]/10 hover:bg-[#A8D301]/25 border border-[#A8D301]/20 hover:border-[#A8D301]/40 text-[#A8D301] rounded-2xl font-black text-xs transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider shadow-[0_0_15px_rgba(168,211,1,0.02)]"
                          >
                            <span>📂</span>
                            <span>ABRIR GRUPO</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Vista de Lista */
                    <div className="border border-zinc-900 rounded-3xl overflow-hidden bg-[#0c0d0e]/40 shadow-xl">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-zinc-900 bg-zinc-950/40 text-zinc-500 text-[10px] font-mono font-black uppercase tracking-wider">
                            <th className="p-4 pl-6">Código</th>
                            <th className="p-4">Clase / Asignatura</th>
                            <th className="p-4">Nivel</th>
                            <th className="p-4">Horario</th>
                            <th className="p-4">Salón</th>
                            <th className="p-4 text-right pr-6">Acción</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900/60">
                          {[
                            {
                              id: "g1",
                              code: "A1-102",
                              status: "PRESENCIAL",
                              title: "BASIC ENGLISH LAB",
                              level: "A1 - BEGINNER",
                              schedule: "08:00 - 09:40",
                              roster: "4 Estudiantes Matat",
                              room: "Aula 4-A"
                            },
                            {
                              id: "g2",
                              code: "B2-205",
                              status: "VIRTUAL",
                              title: "EVERYDAY DIALOGUE PRACTICE",
                              level: "B2 - UPPER-INT",
                              schedule: "10:00 - 11:40",
                              roster: "3 Estudiantes Matat",
                              room: "Zoom Lab 2"
                            },
                            {
                              id: "g3",
                              code: "B1-105",
                              status: "PRESENCIAL",
                              title: "GRAMMAR IN EVERYDAY CONTEXT",
                              level: "B1 - INTERMEDIATE",
                              schedule: "14:00 - 15:40",
                              roster: "2 Estudiantes Matat",
                              room: "Aula Central"
                            },
                            {
                              id: "g4",
                              code: "C1-302",
                              status: "PRESENCIAL",
                              title: "ADVANCED SPEECH & FLUENCY LAB",
                              level: "C1 - ADVANCED",
                              schedule: "09:00 - 10:40",
                              roster: "2 Estudiantes Matat",
                              room: "Auditorio"
                            },
                            {
                              id: "g5",
                              code: "GRP-001",
                              status: "VIRTUAL",
                              title: "PIONEERS A1 - MORNING",
                              level: "1",
                              schedule: "16:00 - 17:40",
                              roster: "2 Estudiantes Matat",
                              room: "Aula Virtual B"
                            }
                          ].map((grp) => (
                            <tr key={grp.id} className="hover:bg-zinc-900/20 transition-colors">
                              <td className="p-4 pl-6">
                                <span className="px-2.5 py-1 text-[10px] font-mono font-black rounded-lg bg-zinc-900 border border-zinc-850 text-[#A8D301]">
                                  {grp.code}
                                </span>
                              </td>
                              <td className="p-4 font-black text-white text-sm uppercase tracking-tight">
                                {grp.title}
                              </td>
                              <td className="p-4">
                                <span className="px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider rounded bg-[#A8D301]/10 border border-[#A8D301]/20 text-[#A8D301] uppercase">
                                  {grp.level}
                                </span>
                              </td>
                              <td className="p-4 font-mono text-xs text-zinc-300">
                                {grp.schedule}
                              </td>
                              <td className="p-4 text-xs text-zinc-400 font-medium">
                                {grp.room} <span className="text-[10px] text-zinc-650 ml-1">({grp.status})</span>
                              </td>
                              <td className="p-4 text-right pr-6">
                                <button
                                  onClick={() => setSelectedGroup(grp)}
                                  className="px-4 py-1.5 bg-[#A8D301]/10 hover:bg-[#A8D301]/25 border border-[#A8D301]/20 hover:border-[#A8D301]/40 text-[#A8D301] rounded-xl font-bold text-xs transition-all cursor-pointer uppercase tracking-wider"
                                >
                                  📂 Abrir
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                ) : (
                  /* ROSTER / ALUMNOS REGISTRADOS DENTRO DE UN GRUPO ABIERTO */
                  <div className="space-y-6">
                    {/* Filtros e Información de Grupo */}
                    <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                      {/* Izquierda (Buscador) */}
                      <div className="relative flex-1 max-w-md">
                        <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                          <Search className="w-4 h-4 text-zinc-500" />
                        </span>
                        <input
                          type="text"
                          placeholder="Buscar alumno por nombre o ID..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-zinc-900/60 border border-zinc-800 rounded-2xl pl-10 pr-4 py-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-[#A8D301] transition-colors"
                        />
                        {searchQuery && (
                          <button
                            onClick={() => setSearchQuery("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white text-xs font-bold"
                          >
                            ×
                          </button>
                        )}
                      </div>

                      {/* Derecha (Filtros rápidos) */}
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase font-black mr-1 hidden sm:inline">
                          Filtrar por:
                        </span>
                        <div className="flex items-center bg-zinc-900 p-1 rounded-2xl border border-zinc-850">
                          {[
                            { id: 'all', label: 'TODOS' },
                            { id: 'active', label: 'ACTIVOS' },
                            { id: 'at_risk', label: 'EN RIESGO' }
                          ].map((filt) => {
                            const isActive = filterStatus === filt.id;
                            return (
                              <button
                                key={filt.id}
                                onClick={() => setFilterStatus(filt.id as any)}
                                className={`px-4 py-1.5 rounded-xl text-[10px] font-black transition-all duration-200 cursor-pointer ${
                                  isActive
                                    ? 'bg-[#A8D301] text-zinc-950 font-black shadow-md'
                                    : 'text-zinc-400 hover:text-white'
                                }`}
                              >
                                {filt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Cuadrícula Central (Grilla de Tarjetas de Alumnos de este Grupo) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {[
                        {
                          id: "STU-882",
                          name: "ALONSO MARTÍNEZ",
                          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
                          ringColor: "border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.3)]",
                          attendance: "96%",
                          average: 8.9,
                          status: "active",
                          email: "alonso.m@teclingo.edu",
                          details: {
                            lastActivity: "Hace 14 min",
                            hoursStudy: "12.5 hrs",
                            speakingScore: "9.2/10",
                            writingScore: "8.6/10",
                            toeflSim: "580 pts",
                            streak: "5 días",
                            comments: "Muestra excelente desempeño y fluidez verbal en las simulaciones presenciales. Recomendable iniciar preparación TOEFL intermedia."
                          }
                        },
                        {
                          id: "STU-415",
                          name: "CAMILA ROSALES",
                          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
                          ringColor: "border-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.3)]",
                          attendance: "100%",
                          average: 9.4,
                          status: "active",
                          email: "camila.r@teclingo.edu",
                          details: {
                            lastActivity: "En línea ahora",
                            hoursStudy: "18.2 hrs",
                            speakingScore: "9.8/10",
                            writingScore: "9.2/10",
                            toeflSim: "610 pts",
                            streak: "14 días",
                            comments: "Asistencia perfecta e impecable desempeño técnico gramatical. Destaca de manera natural en la corrección de errores sintácticos."
                          }
                        },
                        {
                          id: "STU-102",
                          name: "DIEGO DOMÍNGUEZ",
                          avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
                          ringColor: "border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.3)]",
                          attendance: "82%",
                          average: 7.2,
                          status: "at_risk",
                          email: "diego.d@teclingo.edu",
                          details: {
                            lastActivity: "Ayer, 18:22",
                            hoursStudy: "4.1 hrs",
                            speakingScore: "7.4/10",
                            writingScore: "7.0/10",
                            toeflSim: "450 pts",
                            streak: "0 días",
                            comments: "Atención requerida. Ha omitido la estructura de sujeto obligatorio en tres ejercicios prácticos. Se sugiere programar tutoría de refuerzo."
                          }
                        }
                      ]
                        .filter((st) => {
                          const matchesSearch = st.name.toLowerCase().includes(searchQuery.toLowerCase()) || st.id.toLowerCase().includes(searchQuery.toLowerCase());
                          const matchesFilter = filterStatus === 'all' || st.status === filterStatus;
                          return matchesSearch && matchesFilter;
                        })
                        .map((st) => {
                          const isAtRisk = st.status === 'at_risk';
                          return (
                            <div 
                              key={st.id}
                              className="bg-zinc-900/40 border border-zinc-850 hover:border-zinc-850 p-5 rounded-3xl space-y-4 flex flex-col justify-between hover:shadow-[0_4px_25px_rgba(0,0,0,0.4)] transition-all duration-300 relative group/card overflow-hidden"
                            >
                              {/* Status border indicator */}
                              <div className={`absolute top-0 inset-x-0 h-[2px] ${isAtRisk ? 'bg-amber-500' : 'bg-[#A8D301]'}`} />

                              {/* Top Profile block */}
                              <div className="flex items-center gap-4">
                                <div className="relative shrink-0">
                                  <img 
                                    src={st.avatar} 
                                    alt={st.name} 
                                    className={`w-14 h-14 rounded-full object-cover border-2 p-0.5 ${st.ringColor}`}
                                    referrerPolicy="no-referrer"
                                  />
                                  <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border border-zinc-900 ${isAtRisk ? 'bg-amber-500' : 'bg-brand-lime'}`} />
                                </div>
                                
                                <div className="space-y-0.5 min-w-0">
                                  <h3 className="text-sm font-black text-white tracking-tight truncate group-hover/card:text-[#A8D301] transition-colors">{st.name}</h3>
                                  <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider block">ID: {st.id}</span>
                                  <span className="text-[9px] font-mono text-zinc-400 block truncate">{st.email}</span>
                                </div>
                              </div>

                              {/* Metrics Area */}
                              <div className="grid grid-cols-2 gap-2 bg-zinc-950/40 p-3 rounded-2xl border border-zinc-900/50">
                                <div className="text-center space-y-0.5">
                                  <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">Asistencia</span>
                                  <span className="text-xs font-mono font-black text-white">{st.attendance}</span>
                                </div>
                                <div className="text-center space-y-0.5 border-l border-zinc-850">
                                  <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">Promedio</span>
                                  <span className={`text-xs font-mono font-black ${isAtRisk ? 'text-amber-500 animate-pulse font-black' : 'text-[#A8D301]'}`}>
                                    {st.average}
                                  </span>
                                </div>
                              </div>

                              {/* Action Button */}
                              <button
                                onClick={() => setSelectedExpedienteStudent(st)}
                                className="w-full text-center py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 bg-[#A8D301]/10 hover:bg-[#A8D301]/25 border border-[#A8D301]/30 text-brand-lime font-bold hover:border-[#A8D301]/50 shadow-[0_0_10px_rgba(168,211,1,0.05)]"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Ver Expediente</span>
                              </button>
                            </div>
                          );
                        })}
                    </div>

                    {/* IN-DEPTH DOSSIER SECTION (Slid-down details when a student is selected) */}
                    <AnimatePresence>
                      {selectedExpedienteStudent && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="overflow-hidden border-t border-zinc-900 pt-5 mt-5"
                        >
                          <div className="bg-zinc-950/30 border border-zinc-850 p-6 rounded-3xl space-y-4 relative">
                            {/* Close Expediente Button */}
                            <button 
                              onClick={() => setSelectedExpedienteStudent(null)}
                              className="absolute top-4 right-4 text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-wider font-bold cursor-pointer"
                            >
                              Cerrar Expediente ×
                            </button>

                            <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between border-b border-zinc-900/60 pb-4">
                              <div className="flex items-center gap-3">
                                <span className="text-xl">📁</span>
                                <div>
                                  <h4 className="text-sm font-black text-white uppercase tracking-tight">
                                    Expediente Académico de {selectedExpedienteStudent.name}
                                  </h4>
                                  <p className="text-[10px] font-mono text-zinc-500">Último Acceso Registrado: {selectedExpedienteStudent.details.lastActivity}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono text-zinc-400 uppercase">Estado de Riesgo:</span>
                                <span className={`text-[9.5px] font-mono font-black px-2.5 py-1 rounded-full border ${
                                  selectedExpedienteStudent.status === 'at_risk' 
                                    ? 'bg-amber-500/10 border-amber-500/25 text-amber-500' 
                                    : 'bg-brand-lime/10 border-brand-lime/25 text-brand-lime'
                                }`}>
                                  {selectedExpedienteStudent.status === 'at_risk' ? '🚨 CRÍTICO (REFORZAR)' : '✅ ESTABLE / ÓPTIMO'}
                                </span>
                              </div>
                            </div>

                            {/* Detailed Stats Cards */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                              {[
                                { label: "Horas de Estudio (Semana)", value: selectedExpedienteStudent.details.hoursStudy },
                                { label: "Rendimiento Oral", value: selectedExpedienteStudent.details.speakingScore },
                                { label: "Rendimiento Escrito", value: selectedExpedienteStudent.details.writingScore },
                                { label: "Simulacro TOEFL", value: selectedExpedienteStudent.details.toeflSim },
                                { label: "Racha Activa", value: selectedExpedienteStudent.details.streak }
                              ].map((stat, i) => (
                                <div key={i} className="bg-black/40 p-3 rounded-2xl border border-zinc-900 text-center">
                                  <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold leading-tight">{stat.label}</span>
                                  <span className="text-xs font-mono font-black text-white block mt-1">{stat.value}</span>
                                </div>
                              ))}
                            </div>

                            {/* Teacher Notes / Comments */}
                            <div className="p-4 bg-black/60 border border-zinc-900 rounded-2xl space-y-2">
                              <span className="text-[9px] font-mono text-zinc-400 uppercase block font-bold">Bitácora Pedagógica del Docente (Observaciones)</span>
                              <p className="text-xs text-zinc-300 leading-relaxed font-sans">{selectedExpedienteStudent.details.comments}</p>
                            </div>

                            {/* Interactive Actions for Expediente */}
                            <div className="flex flex-wrap gap-2.5 pt-1.5">
                              <button
                                onClick={() => {
                                  // Link student into active audit view
                                  setSelectedStudentId(selectedExpedienteStudent.id === 'STU-882' ? '1' : selectedExpedienteStudent.id === 'STU-415' ? '2' : '3');
                                  setActiveTab('audit');
                                  setIsGroupControlModalOpen(false);
                                  setSelectedExpedienteStudent(null);
                                }}
                                className="px-4 py-2 bg-[#A8D301] hover:bg-brand-green text-zinc-950 text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                              >
                                <Star className="w-3.5 h-3.5 text-zinc-950 fill-current" />
                                <span>Asignar Calificación o Feedback</span>
                              </button>
                              
                              <button
                                onClick={() => {
                                  alert(`Notificación de alerta académica enviada con éxito a ${selectedExpedienteStudent.name} y tutores.`);
                                }}
                                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-black uppercase tracking-wider rounded-xl border border-zinc-800 transition-all cursor-pointer flex items-center gap-1.5"
                              >
                                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                                <span>Enviar Alerta a Tutor</span>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Footer notice inside modal */}
                    <div className="flex items-center justify-between border-t border-zinc-900 pt-5 text-[10px] font-mono text-zinc-650 uppercase">
                      <span>Roster Cargado: 3 Estudiantes Matat</span>
                      <span>Enlace Seguro CIPV Activo</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RED DE APOYO MODAL */}
      <AnimatePresence>
        {isRedApoyoModalOpen && (
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => {
              setIsRedApoyoModalOpen(false);
            }}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-zinc-950/95 border border-zinc-900 w-full max-w-5xl rounded-3xl shadow-2xl relative overflow-hidden backdrop-blur-xl text-white flex flex-col md:flex-row h-[620px] my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background ambient neon glow */}
              <div className="absolute top-0 left-0 w-80 h-80 bg-[#A8D301]/5 rounded-full blur-3xl -ml-20 -mt-20 pointer-events-none" />

              {/* COLUMNA IZQUIERDA: Panel de Navegación de Chats (30% de ancho) */}
              <div className="w-full md:w-[320px] border-r border-zinc-900/80 flex flex-col h-full bg-zinc-950/40 relative z-10 shrink-0">
                {/* Cabecera del Panel */}
                <div className="p-5 border-b border-zinc-900/80 space-y-2">
                  <span className="text-[10px] font-mono text-[#A8D301] uppercase tracking-widest font-black block">
                    ● SINCRONIZACIÓN REAL-TIME
                  </span>
                  <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                    RED DE APOYO
                  </h3>
                </div>

                {/* Barra de Búsqueda */}
                <div className="p-4 border-b border-zinc-900/50">
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <Search className="w-4 h-4 text-zinc-500" />
                    </span>
                    <input
                      type="text"
                      placeholder="Buscar chats o grupos..."
                      value={searchChatQuery}
                      onChange={(e) => setSearchChatQuery(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-brand-lime transition-colors"
                    />
                  </div>
                </div>

                {/* Lista de Canales / Tarjetas de Chat */}
                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {Object.values(chatsData)
                    .filter((c: any) => c.name.toLowerCase().includes(searchChatQuery.toLowerCase()))
                    .map((chat: any) => {
                      const isActive = activeChatId === chat.id;
                      return (
                        <button
                          key={chat.id}
                          onClick={() => setActiveChatId(chat.id)}
                          className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3 cursor-pointer relative overflow-hidden group/item ${
                            isActive
                              ? 'bg-zinc-900/80 border-[#A8D301]/40 shadow-[0_0_15px_rgba(168,211,1,0.05)]'
                              : 'bg-zinc-900/10 border-transparent hover:bg-zinc-900/40 hover:border-zinc-850'
                          }`}
                        >
                          {/* Selected marker line */}
                          {isActive && (
                            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#A8D301]" />
                          )}

                          {/* Icon Container with active indicator dot */}
                          <div className="relative shrink-0 mt-0.5">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                              isActive 
                                ? 'bg-zinc-950 border-[#A8D301]/50 text-[#A8D301]' 
                                : 'bg-zinc-900/90 border-zinc-800 text-zinc-400 group-hover/item:text-white'
                            }`}>
                              {chat.avatarType === 'crown' || chat.avatarType === 'crown_elite' ? (
                                <Crown className="w-5 h-5" />
                              ) : (
                                <Users className="w-5 h-5" />
                              )}
                            </div>
                            <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-brand-lime border border-zinc-950 shadow-[0_0_8px_rgba(168,211,1,0.6)]" />
                          </div>

                          {/* Chat Text Details */}
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-1">
                              <h4 className="text-xs font-black text-white truncate tracking-tight uppercase">
                                {chat.name.split(' (')[0]}
                              </h4>
                              <span className="text-[9px] font-mono text-zinc-500 shrink-0 font-bold">{chat.time}</span>
                            </div>
                            
                            {/* Badges for Channel categories */}
                            <span className={`inline-block text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider ${
                              chat.id === 'difusion_institucional' 
                                ? 'bg-amber-500/15 border border-amber-500/30 text-amber-500'
                                : chat.id === 'ana_lopez'
                                  ? 'bg-blue-500/15 border border-blue-500/30 text-blue-400'
                                  : 'bg-brand-lime/15 border border-brand-lime/30 text-brand-lime'
                            }`}>
                              {chat.type}
                            </span>

                            <p className="text-[10.5px] text-zinc-400 truncate leading-relaxed group-hover/item:text-zinc-350">
                              {chat.messages[chat.messages.length - 1]?.text || chat.subtext}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* COLUMNA DERECHA: Ventana de Conversación Activa (70% de ancho) */}
              <div className="flex-1 flex flex-col h-full bg-zinc-950/20 relative z-10 overflow-hidden">
                
                {/* Cabecera del Chat Activo */}
                <div className="p-5 border-b border-zinc-900/80 flex items-center justify-between shrink-0 bg-zinc-950/30">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#A8D301]">
                        {chatsData[activeChatId]?.avatarType === 'crown' || chatsData[activeChatId]?.avatarType === 'crown_elite' ? (
                          <Crown className="w-5 h-5" />
                        ) : (
                          <Users className="w-5 h-5" />
                        )}
                      </div>
                      <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-brand-lime border border-zinc-950 animate-pulse" />
                    </div>

                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-black text-white uppercase tracking-tight truncate">
                          {chatsData[activeChatId]?.name}
                        </h4>
                        <span className="inline-block text-[8px] font-black px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-brand-lime uppercase tracking-widest shrink-0">
                          {chatsData[activeChatId]?.id === 'difusion_institucional' ? 'CANAL GLOBAL' : chatsData[activeChatId]?.id === 'ana_lopez' ? 'COACH ELITE' : 'CANAL GRUPAL'}
                        </span>
                      </div>
                      <span className="text-[9.5px] font-mono text-zinc-400 flex items-center gap-1">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-lime" />
                        {chatsData[activeChatId]?.status}
                      </span>
                    </div>
                  </div>

                  {/* Actions / Menu / Close modal button */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => alert("Opciones de canal adicionales activadas.")}
                      className="p-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center"
                      title="Opciones adicionales"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    <button 
                      onClick={() => setIsRedApoyoModalOpen(false)}
                      className="p-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[#A8D301] hover:text-white transition-all cursor-pointer flex items-center justify-center font-black text-xs px-2.5"
                      title="Cerrar modal"
                    >
                      Cerrar ×
                    </button>
                  </div>
                </div>

                {/* Área de Mensajes */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5 flex flex-col">
                  {chatsData[activeChatId]?.messages.map((msg: any, idx: number) => {
                    const isYo = msg.sender === 'YO';
                    
                    if (msg.isInstitutional) {
                      return (
                        <div key={msg.id || idx} className="space-y-2 max-w-lg self-center w-full my-2">
                          {/* Centered sender label */}
                          <div className="text-center">
                            <span className="text-[9.5px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
                              {msg.sender} • [{msg.role}] • {msg.time}
                            </span>
                          </div>
                          
                          {/* Globo de Mensaje Institucional con contorno dorado sutil */}
                          <div className="bg-zinc-950/85 border border-amber-500/30 p-5 rounded-3xl space-y-2 shadow-[0_0_15px_rgba(245,158,11,0.06)] relative overflow-hidden text-center w-full">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                            <div className="flex items-center justify-center gap-1.5 text-[10.5px] font-black text-amber-400 tracking-wider font-mono">
                              <Crown className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                              <span>👑 MENSAJE INSTITUTIONAL</span>
                            </div>
                            <p className="text-sm font-black text-amber-300 font-sans tracking-wide">
                              "{msg.text}"
                            </p>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div 
                        key={msg.id || idx} 
                        className={`flex flex-col space-y-1 max-w-[80%] ${isYo ? 'self-end items-end' : 'self-start items-start'}`}
                      >
                        <span className="text-[9.5px] font-mono text-zinc-500 uppercase tracking-wide font-bold">
                          {msg.sender} • {msg.time}
                        </span>
                        
                        <div className={`p-4 rounded-2xl text-xs font-sans leading-relaxed border ${
                          isYo 
                            ? 'bg-[#A8D301]/10 border-[#A8D301]/30 text-zinc-150 rounded-tr-none shadow-[0_4px_15px_rgba(168,211,1,0.03)]' 
                            : 'bg-zinc-900 border border-zinc-800 text-zinc-250 rounded-tl-none shadow-md'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Barra de Entrada de Texto (Bottom Input Bar) */}
                <div className="p-4 shrink-0 bg-zinc-950/30 border-t border-zinc-900/80">
                  <div className="bg-zinc-900/50 border border-zinc-800 p-2.5 rounded-2xl flex items-center gap-3">
                    {/* Attach / Mic Icons */}
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => alert("Función para adjuntar archivos oficiales de clase iniciada.")}
                        className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-xl transition-all cursor-pointer"
                        title="Adjuntar archivo"
                      >
                        <Paperclip className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => alert("Audio record habilitado para instrucciones orales bilingües.")}
                        className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-xl transition-all cursor-pointer"
                        title="Grabar nota de voz"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Chat Text Input */}
                    <input
                      type="text"
                      placeholder="Escribe un mensaje oficial..."
                      value={typedMessage}
                      onChange={(e) => setTypedMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleSendMessage();
                        }
                      }}
                      className="flex-1 bg-transparent border-none text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-0"
                    />

                    {/* Circular Send Button */}
                    <button
                      onClick={handleSendMessage}
                      className="w-8 h-8 rounded-full bg-[#A8D301] hover:bg-[#A8D301]/90 flex items-center justify-center text-zinc-950 transition-all cursor-pointer shrink-0 shadow-[0_0_12px_rgba(168,211,1,0.25)] hover:scale-105 active:scale-95"
                      title="Enviar mensaje"
                    >
                      <Send className="w-3.5 h-3.5 fill-current text-zinc-950" />
                    </button>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CALENDARIO INSTITUTIONAL / AGENDA GLOBAL MODAL */}
      <AnimatePresence>
        {isCalendarModalOpen && (
          <div 
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
            onClick={() => setIsCalendarModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
              className="bg-[#050505]/95 border border-zinc-900 w-full max-w-6xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden my-8 text-white text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow accents */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#A8D301]/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

              {/* Modal Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-5 mb-6 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301] animate-ping" />
                    <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black">
                      AGENDA GLOBAL
                    </span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                    CALENDARIO INSTITUCIONAL
                  </h3>
                </div>
                
                <div className="flex items-center gap-4 shrink-0">
                  {/* Selector de Fecha */}
                  <div className="flex items-center gap-4 bg-zinc-900/60 px-5 py-2.5 rounded-full border border-zinc-850 select-none">
                    <button 
                      onClick={() => setCalendarMonthYear(calendarMonthYear === "MAYO 2026" ? "ABRIL 2026" : "MAYO 2026")}
                      className="text-zinc-650 hover:text-white font-mono font-black transition-all cursor-pointer px-1 text-sm h-full"
                      title="Mes Anterior"
                    >
                      &lt;
                    </button>
                    <span className="text-xs font-mono font-black tracking-widest text-white shrink-0 min-w-[100px] text-center uppercase">
                      {calendarMonthYear}
                    </span>
                    <button 
                      onClick={() => setCalendarMonthYear(calendarMonthYear === "MAYO 2026" ? "JUNIO 2026" : "MAYO 2026")}
                      className="text-zinc-650 hover:text-white font-mono font-black transition-all cursor-pointer px-1 text-sm h-full"
                      title="Siguiente Mes"
                    >
                      &gt;
                    </button>
                  </div>

                  <button 
                    onClick={() => setIsCalendarModalOpen(false)}
                    className="text-zinc-500 hover:text-white transition-all text-xs font-mono uppercase tracking-wider bg-zinc-900/40 hover:bg-zinc-900 px-4 py-3 rounded-2xl border border-zinc-800 cursor-pointer"
                  >
                    Cerrar ×
                  </button>
                </div>
              </div>

              {/* Inside Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
                
                {/* Columna Izquierda: Grilla Mensual Dinámica (75% de Ancho) */}
                <div className="lg:col-span-9 space-y-4">
                  
                  {/* Días de la Semana */}
                  <div className="grid grid-cols-7 gap-2 md:gap-3 text-center">
                    {['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'].map((d) => (
                      <div key={d} className="text-[10px] font-mono text-zinc-500 font-black py-1 tracking-wider uppercase">
                        {d}
                      </div>
                    ))}
                  </div>

                  {/* Cuadrícula de Celdas (Día 1 empieza en JUE) */}
                  <div className="grid grid-cols-7 gap-2 md:gap-3">
                    {[
                      // Row 1 (DOM, LUN, MAR, MIÉ are empty)
                      { day: null, eventColor: null },
                      { day: null, eventColor: null },
                      { day: null, eventColor: null },
                      { day: null, eventColor: null },
                      { day: 1, eventColor: null },
                      { day: 2, eventColor: null },
                      { day: 3, eventColor: null },
                      // Row 2
                      { day: 4, eventColor: null },
                      { day: 5, eventColor: null },
                      { day: 6, eventColor: null },
                      { day: 7, eventColor: null },
                      { day: 8, eventColor: null },
                      { day: 9, eventColor: null },
                      { day: 10, eventColor: "cyan" },
                      // Row 3
                      { day: 11, eventColor: null },
                      { day: 12, eventColor: null },
                      { day: 13, eventColor: null },
                      { day: 14, eventColor: null },
                      { day: 15, eventColor: "cyan" },
                      { day: 16, eventColor: null },
                      { day: 17, eventColor: null },
                      // Row 4
                      { day: 18, eventColor: null },
                      { day: 19, eventColor: null },
                      { day: 20, eventColor: "orange" },
                      { day: 21, eventColor: null },
                      { day: 22, eventColor: "lime" },
                      { day: 23, eventColor: null },
                      { day: 24, eventColor: null },
                      // Row 5
                      { day: 25, eventColor: "lime" },
                      { day: 26, eventColor: null },
                      { day: 27, eventColor: null },
                      { day: 28, eventColor: null },
                      { day: 29, eventColor: null },
                      { day: 30, eventColor: null },
                      { day: 31, eventColor: null }
                    ].map((cell, idx) => (
                      <div 
                        key={idx}
                        className="aspect-[1.2/1] min-h-[75px] md:min-h-[85px] p-3 bg-zinc-950/40 border border-zinc-900/60 rounded-2xl flex flex-col justify-between transition-all duration-200 hover:bg-zinc-900/40 hover:border-zinc-800"
                      >
                        {cell.day !== null ? (
                          <>
                            <span className="text-[10px] md:text-xs font-mono font-black text-zinc-500 text-left block">
                              {cell.day}
                            </span>
                            {cell.eventColor && (
                              <div className="mt-auto w-full px-1">
                                <div className={`h-1 rounded-full w-full ${
                                  cell.eventColor === 'cyan' 
                                    ? 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]' 
                                    : cell.eventColor === 'orange' 
                                      ? 'bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.7)]' 
                                      : 'bg-[#A8D301] shadow-[0_0_12px_rgba(168,211,1,0.7)]'
                                }`} />
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="h-full w-full" />
                        )}
                      </div>
                    ))}
                  </div>

                </div>

                {/* Columna Derecha: Paneles de Control Operativo (25% de Ancho) */}
                <div className="lg:col-span-3 space-y-5">
                  
                  {/* Bloque 1 - Leyenda de Categorías */}
                  <div className="bg-zinc-900/40 border border-zinc-850 p-5 rounded-3xl space-y-4 shadow-lg text-left">
                    <h4 className="text-xs font-black text-white tracking-tight flex items-center gap-2 border-b border-zinc-900 pb-3">
                      <HelpCircle className="w-4 h-4 text-[#A8D301]" />
                      <span className="uppercase tracking-wider">LEYENDA OPERATIVA</span>
                    </h4>
                    
                    <div className="space-y-3 pt-1">
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)] shrink-0" />
                        <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">ESCOLAR (EXÁMENES)</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)] shrink-0" />
                        <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">DÍAS DE ASUETO</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full bg-[#A8D301] shadow-[0_0_8px_rgba(168,211,1,0.5)] shrink-0" />
                        <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">EVENTOS TECLINGO PRO</span>
                      </div>
                    </div>
                  </div>

                  {/* Bloque 2 - Próximo Hito */}
                  <div className="bg-[#0b0c0d]/80 border border-zinc-900/80 p-6 rounded-3xl flex flex-col items-center text-center space-y-4 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#A8D301]/5 rounded-full blur-2xl pointer-events-none" />
                    
                    {/* Star Icon at the top */}
                    <div className="w-12 h-12 rounded-2xl bg-[#A8D301]/10 border border-[#A8D301]/25 flex items-center justify-center text-[#A8D301] shadow-[0_0_15px_rgba(168,211,1,0.15)]">
                      <Star className="w-6 h-6 text-[#A8D301] fill-current" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-black block">
                        PRÓXIMO HITO
                      </span>
                      <h5 className="text-xs font-black text-white uppercase tracking-tight">
                        LANZAMIENTO VERSION 2.0
                      </h5>
                    </div>

                    {/* Countdown Banner */}
                    <div className="bg-[#050505] px-5 py-3 rounded-2xl border border-zinc-900 w-full">
                      <span className="text-sm font-black text-[#A8D301] tracking-wider font-mono block uppercase">
                        FALTAN 12 DÍAS
                      </span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Footer de la Modal */}
              <div className="flex items-center justify-between border-t border-zinc-900/80 pt-4 text-[9px] font-mono text-zinc-600 uppercase tracking-wider">
                <span>VISTA DOCENTE COMPLETA</span>
                <span>ÚLTIMA ACTUALIZACIÓN: HACE UN MOMENTO</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3D DECK CONFIGURATION MODAL */}
      <AnimatePresence>
        {isConfigModalOpen && (
          <div 
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-2 md:p-4 overflow-y-auto"
            onClick={() => setIsConfigModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 16 }}
              className="bg-[#030303]/98 border border-zinc-900 w-full max-w-6xl rounded-[2.5rem] p-4 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden my-4 md:my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background ambient glowing lights */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#A8D301]/5 rounded-full blur-[120px] pointer-events-none" />

              {/* Panoramic Split Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[580px]">
                
                {/* 1. Left Sidebar Navigation Column (3 of 12) */}
                <div className="lg:col-span-3 flex flex-col justify-between border-r border-zinc-900 pr-0 lg:pr-6 pb-6 lg:pb-0">
                  <div className="space-y-6">
                    {/* Header */}
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                        <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-black">
                          ACADEMIC PROFILE
                        </span>
                      </div>
                      <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                        CONFIGURACIÓN
                      </h3>
                    </div>

                    {/* Navigation Buttons (6 items) */}
                    <div className="space-y-1.5">
                      {[
                        { label: "IDENTIDAD INSTITUCIONAL", icon: Globe, desc: "Ajustes de marca" },
                        { label: "GESTIÓN DE MÓDULOS", icon: Layers, desc: "Feature flags" },
                        { label: "DIGITAL CARD PREVIEW", icon: QrCode, desc: "Credencial digital" },
                        { label: "IDENTIDAD & DATOS", icon: User, desc: "Ficha profesional" },
                        { label: "TRAYECTORIA & CV", icon: Award, desc: "Grados y certificados" },
                        { label: "SEGURIDAD & ACCESO", icon: ShieldCheck, desc: "Protección y 2FA" }
                      ].map((item, idx) => {
                        const Icon = item.icon;
                        const isActive = activeCardIndex === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() => setActiveCardIndex(idx)}
                            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl border text-left transition-all group cursor-pointer ${
                              isActive 
                                ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)] font-black' 
                                : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                            }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-cyan-400' : 'text-zinc-500'}`} />
                            <div className="flex flex-col">
                              <span className="text-[11px] font-black tracking-wide uppercase leading-tight">{item.label}</span>
                              <span className="text-[9px] font-mono text-zinc-500 font-bold group-hover:text-zinc-400 transition-colors">{item.desc}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sidebar Footer: Estatus Académico glass panel */}
                  <div className="mt-8 pt-4 border-t border-zinc-900">
                    <div className="p-4 bg-zinc-950/70 border border-zinc-900 rounded-2xl space-y-1.5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-brand-lime/5 rounded-full blur-xl pointer-events-none" />
                      <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">
                        <Award className="w-3.5 h-3.5 text-brand-lime" />
                        <span>ESTATUS ACADÉMICO</span>
                      </div>
                      <h4 className="text-lg font-black text-white italic tracking-tight uppercase">
                        DOCENTE ELITE
                      </h4>
                      <p className="text-[9px] font-mono text-zinc-500 leading-normal font-bold">
                        NIVEL DE AUTORIDAD ACADÉMICA VALIDADO POR LA INSTITUCIÓN.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Right Card Deck Canvas Column (9 of 12) */}
                <div className="lg:col-span-9 flex flex-col justify-between">
                  
                  {/* Cards container with fanning abanico effect */}
                  <div className="relative w-full h-[480px] md:h-[460px] flex items-center justify-center overflow-visible mt-2">
                    
                    {/* ========================================================= */}
                    {/* CARD 0: IDENTIDAD INSTITUCIONAL */}
                    {/* ========================================================= */}
                    <motion.div
                      style={{ 
                        pointerEvents: activeCardIndex === 0 ? 'auto' : 'none',
                        zIndex: 40 - ((0 - activeCardIndex + 6) % 6)
                      }}
                      animate={
                        activeCardIndex === 0
                          ? { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }
                          : { 
                              scale: 1 - ((0 - activeCardIndex + 6) % 6) * 0.04,
                              x: ((0 - activeCardIndex + 6) % 6) * 12,
                              y: -((0 - activeCardIndex + 6) % 6) * 15,
                              rotate: ((0 - activeCardIndex + 6) % 6) * 1.5,
                              opacity: Math.max(0.2, 0.7 - ((0 - activeCardIndex + 6) % 6) * 0.15),
                              filter: `blur(${((0 - activeCardIndex + 6) % 6) * 0.8}px)`
                            }
                      }
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      onClick={() => { if (activeCardIndex !== 0) setActiveCardIndex(0); }}
                      className={`absolute inset-x-0 mx-auto w-full max-w-4xl h-full rounded-[2rem] border p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                        activeCardIndex === 0 
                          ? 'bg-zinc-900/95 border-cyan-500/40 shadow-[0_15px_35px_rgba(0,0,0,0.85)] cursor-default' 
                          : 'bg-zinc-900/40 border-zinc-900 shadow-md hover:border-zinc-800 cursor-pointer select-none'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-center justify-between border-b border-zinc-950 pb-3">
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-xs font-mono tracking-wider font-black uppercase text-zinc-300">
                            🏢 IDENTIDAD INSTITUCIONAL
                          </h4>
                        </div>
                        {activeCardIndex === 0 && (
                          <span className="text-[8px] font-mono bg-cyan-950 text-cyan-400 border border-cyan-800/40 px-2 py-0.5 rounded-full font-bold">
                            EDITANDO IDENTIDAD
                          </span>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto overflow-y-auto py-2 pr-1 w-full max-h-[280px] scrollbar-thin">
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Nombre del Hub</label>
                            <input 
                              type="text" 
                              value={instIdentity.hubName}
                              onChange={(e) => setInstIdentity(prev => ({ ...prev, hubName: e.target.value }))}
                              disabled={activeCardIndex !== 0}
                              className="w-full bg-zinc-950 border border-zinc-900 focus:border-cyan-500/40 px-3 py-2 rounded-xl text-xs font-mono text-zinc-300 focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Dirección Regional</label>
                            <input 
                              type="text" 
                              value={instIdentity.regionalDir}
                              onChange={(e) => setInstIdentity(prev => ({ ...prev, regionalDir: e.target.value }))}
                              disabled={activeCardIndex !== 0}
                              className="w-full bg-zinc-950 border border-zinc-900 focus:border-cyan-500/40 px-3 py-2 rounded-xl text-xs font-mono text-zinc-300 focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Slogan Corporativo</label>
                            <input 
                              type="text" 
                              value={instIdentity.slogan}
                              onChange={(e) => setInstIdentity(prev => ({ ...prev, slogan: e.target.value }))}
                              disabled={activeCardIndex !== 0}
                              className="w-full bg-zinc-950 border border-zinc-900 focus:border-cyan-500/40 px-3 py-2 rounded-xl text-xs font-mono text-zinc-300 focus:outline-none"
                            />
                          </div>
                        </div>

                        {/* Interactive Identity Live Preview */}
                        <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl flex flex-col justify-between space-y-3 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/[0.03] rounded-full blur-xl pointer-events-none" />
                          <span className="text-[8px] font-mono text-zinc-600 uppercase font-black tracking-wider block">PREVIEW EN TIEMPO REAL</span>
                          
                          <div className="space-y-1">
                            <h5 className="text-sm font-black text-white font-mono uppercase tracking-wide">{instIdentity.hubName}</h5>
                            <p className="text-[10px] text-[#A8D301] font-mono font-bold uppercase">{instIdentity.regionalDir}</p>
                          </div>
                          
                          <p className="text-[10.5px] italic text-zinc-400 font-serif leading-relaxed">
                            "{instIdentity.slogan}"
                          </p>

                          <div className="flex items-center gap-1.5 text-[8px] font-mono text-zinc-500 pt-2 border-t border-zinc-900">
                            <span>VISTA OPERATIVA DESDE: HUB_CORE_ONLINE</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between border-t border-zinc-950 pt-3">
                        <span className="text-[8.5px] font-mono text-zinc-500">LOS AJUSTES DE MARCA IMPACTAN AL HUB REGIONAL.</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSavedToastMsg("🏢 Configuración de Identidad Institucional guardada y sincronizada."); }}
                          disabled={activeCardIndex !== 0}
                          className="px-4 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 disabled:opacity-50 transition-all text-[9.5px] font-black uppercase tracking-wider shadow-[0_4px_12px_rgba(6,182,212,0.3)] cursor-pointer"
                        >
                          Guardar Identidad
                        </button>
                      </div>
                    </motion.div>

                    {/* ========================================================= */}
                    {/* CARD 1: GESTIÓN DE MÓDULOS (FEATURE FLAGS) */}
                    {/* ========================================================= */}
                    <motion.div
                      style={{ 
                        pointerEvents: activeCardIndex === 1 ? 'auto' : 'none',
                        zIndex: 40 - ((1 - activeCardIndex + 6) % 6)
                      }}
                      animate={
                        activeCardIndex === 1
                          ? { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }
                          : { 
                              scale: 1 - ((1 - activeCardIndex + 6) % 6) * 0.04,
                              x: ((1 - activeCardIndex + 6) % 6) * 12,
                              y: -((1 - activeCardIndex + 6) % 6) * 15,
                              rotate: ((1 - activeCardIndex + 6) % 6) * 1.5,
                              opacity: Math.max(0.2, 0.7 - ((1 - activeCardIndex + 6) % 6) * 0.15),
                              filter: `blur(${((1 - activeCardIndex + 6) % 6) * 0.8}px)`
                            }
                      }
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      onClick={() => { if (activeCardIndex !== 1) setActiveCardIndex(1); }}
                      className={`absolute inset-x-0 mx-auto w-full max-w-4xl h-full rounded-[2rem] border p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                        activeCardIndex === 1 
                          ? 'bg-[#04090c]/98 border-cyan-500/40 shadow-[0_15px_35px_rgba(0,0,0,0.85)] cursor-default' 
                          : 'bg-zinc-900/40 border-zinc-900 shadow-md hover:border-zinc-800 cursor-pointer select-none'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-center justify-between border-b border-zinc-950/80 pb-2.5">
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-xs font-mono tracking-wider font-black uppercase text-zinc-300">
                            ⚙️ CONFIGURACIÓN CRÍTICA DEL SISTEMA: GESTIÓN DE MÓDULOS
                          </h4>
                        </div>
                        {activeCardIndex === 1 && (
                          <span className="text-[8px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full font-bold">
                            SISTEMA PERSISTENTE
                          </span>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="my-auto overflow-y-auto py-1 pr-1 w-full max-h-[290px] scrollbar-thin space-y-3">
                        <div className="p-3 bg-zinc-950/60 border border-zinc-900 rounded-2xl">
                          <p className="text-[10px] font-mono text-zinc-500 leading-relaxed uppercase font-bold">
                            REGULA LA DISPONIBILIDAD DE LAS HERRAMIENTAS OPERATIVAS EN TIEMPO REAL. ESTA CONFIGURACIÓN MODIFICA DE FORMA CENTRALIZADA LA EXPERIENCIA DEL USUARIO FINAL, OCULTANDO O MOSTRANDO LAS RESPECTIVAS SECCIONES DEL MENÚ PRINCIPAL.
                          </p>
                        </div>

                        {/* Feature Flags Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {/* Flag 1 */}
                          <div className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-2xl flex flex-col justify-between space-y-2.5">
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-0.5">
                                <h5 className="text-[11px] font-black text-white uppercase tracking-wide flex items-center gap-1.5">
                                  <Lock className="w-3 h-3 text-cyan-400" /> MÓDULO DIRECCIÓN (MANAGEMENT)
                                </h5>
                                <p className="text-[8px] font-mono text-zinc-500">FEATURE KEY: <span className="text-cyan-400">TECLINGO_MANAGEMENT_ENABLED</span></p>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setFeatureFlags(prev => ({ ...prev, direccion: !prev.direccion })); }}
                                disabled={activeCardIndex !== 1}
                                className={`w-11 h-6 rounded-full p-1 transition-colors cursor-pointer ${featureFlags.direccion ? 'bg-cyan-500' : 'bg-zinc-800'}`}
                              >
                                <div className={`bg-black w-4 h-4 rounded-full transition-transform ${featureFlags.direccion ? 'translate-x-5' : 'translate-x-0'}`} />
                              </button>
                            </div>
                            <p className="text-[9px] text-zinc-500 leading-snug">Consiste en las herramientas administrativas exclusivas del personal líder. Incluye control de operaciones, generador y auditoría de folios oficiales y telemetría.</p>
                            <div className="pt-2 border-t border-zinc-900/60 flex flex-wrap gap-1 items-center">
                              <span className="text-[7.5px] font-mono text-zinc-500 font-bold uppercase">Vistas afectadas:</span>
                              {['OPERATIONS CONTROL', 'AUDITORÍA', 'GESTIÓN FOLIOS'].map((t, i) => (
                                <span key={i} className="text-[7.5px] font-mono bg-zinc-900 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-850">
                                  {t} <strong className="text-cyan-400 text-[6.5px]">● VISIBLE</strong>
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Flag 2 */}
                          <div className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-2xl flex flex-col justify-between space-y-2.5">
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-0.5">
                                <h5 className="text-[11px] font-black text-white uppercase tracking-wide flex items-center gap-1.5">
                                  <BookOpen className="w-3 h-3 text-brand-lime" /> MÓDULO ACADÉMICO (COURSES)
                                </h5>
                                <p className="text-[8px] font-mono text-zinc-500">FEATURE KEY: <span className="text-brand-lime">TECLINGO_COURSES_ENABLED</span></p>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setFeatureFlags(prev => ({ ...prev, academico: !prev.academico })); }}
                                disabled={activeCardIndex !== 1}
                                className={`w-11 h-6 rounded-full p-1 transition-colors cursor-pointer ${featureFlags.academico ? 'bg-[#A8D301]' : 'bg-zinc-800'}`}
                              >
                                <div className={`bg-black w-4 h-4 rounded-full transition-transform ${featureFlags.academico ? 'translate-x-5' : 'translate-x-0'}`} />
                              </button>
                            </div>
                            <p className="text-[9px] text-zinc-500 leading-snug">Consiste en los módulos interactivos enfocados en estudiantes y profesores. Administra la biblioteca de recursos, plantilla docente y parrilla oficial de horarios.</p>
                            <div className="pt-2 border-t border-zinc-900/60 flex flex-wrap gap-1 items-center">
                              <span className="text-[7.5px] font-mono text-zinc-500 font-bold uppercase">Vistas afectadas:</span>
                              {['PLANTILLA', 'HORARIOS', 'BIBLIOTECA'].map((t, i) => (
                                <span key={i} className="text-[7.5px] font-mono bg-zinc-900 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-850">
                                  {t} <strong className="text-[#A8D301] text-[6.5px]">● VISIBLE</strong>
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Flag 3 */}
                          <div className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-2xl flex flex-col justify-between space-y-2.5">
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-0.5">
                                <h5 className="text-[11px] font-black text-white uppercase tracking-wide flex items-center gap-1.5">
                                  <FileText className="w-3 h-3 text-amber-500" /> 1. GESTIÓN DE FOLIOS
                                </h5>
                                <p className="text-[8px] font-mono text-zinc-500">FEATURE KEY: <span className="text-amber-500 font-bold">TECLINGO_FOLIOS_ENABLED</span></p>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setFeatureFlags(prev => ({ ...prev, folios: !prev.folios })); }}
                                disabled={activeCardIndex !== 1}
                                className={`w-11 h-6 rounded-full p-1 transition-colors cursor-pointer ${featureFlags.folios ? 'bg-amber-500' : 'bg-zinc-800'}`}
                              >
                                <div className={`bg-black w-4 h-4 rounded-full transition-transform ${featureFlags.folios ? 'translate-x-5' : 'translate-x-0'}`} />
                              </button>
                            </div>
                            <p className="text-[9px] text-zinc-500 leading-snug">Consiste en las herramientas de expedición, firma digital con tecnología criptográfica simulada y resguardo de folios oficiales de actas.</p>
                          </div>

                          {/* Flag 4 */}
                          <div className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-2xl flex flex-col justify-between space-y-2.5">
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-0.5">
                                <h5 className="text-[11px] font-black text-white uppercase tracking-wide flex items-center gap-1.5">
                                  <Globe className="w-3 h-3 text-orange-500" /> 2. IDENTIDAD INSTITUCIONAL
                                </h5>
                                <p className="text-[8px] font-mono text-zinc-500">FEATURE KEY: <span className="text-orange-500 font-bold">TECLINGO_IDENTITY_ENABLED</span></p>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setFeatureFlags(prev => ({ ...prev, identidad: !prev.identidad })); }}
                                disabled={activeCardIndex !== 1}
                                className={`w-11 h-6 rounded-full p-1 transition-colors cursor-pointer ${featureFlags.identidad ? 'bg-orange-500' : 'bg-zinc-800'}`}
                              >
                                <div className={`bg-black w-4 h-4 rounded-full transition-transform ${featureFlags.identidad ? 'translate-x-5' : 'translate-x-0'}`} />
                              </button>
                            </div>
                            <p className="text-[9px] text-zinc-500 leading-snug">Consiste en el control del nombre del hub en tiempo real, cambio de logotipo, dirección regional y slogan corporativo.</p>
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between border-t border-zinc-950 pt-2.5">
                        <span className="text-[8.5px] font-mono text-zinc-500">SISTEMA OPERANDO EN TIEMPO REAL CON BAJA LATENCIA.</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSavedToastMsg("⚙️ Feature flags del sistema guardados e inyectados."); }}
                          disabled={activeCardIndex !== 1}
                          className="px-4 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 disabled:opacity-50 transition-all text-[9.5px] font-black uppercase tracking-wider shadow-[0_4px_12px_rgba(6,182,212,0.3)] cursor-pointer"
                        >
                          Sincronizar Módulos
                        </button>
                      </div>
                    </motion.div>

                    {/* ========================================================= */}
                    {/* CARD 2: DIGITAL CARD PREVIEW */}
                    {/* ========================================================= */}
                    <motion.div
                      style={{ 
                        pointerEvents: activeCardIndex === 2 ? 'auto' : 'none',
                        zIndex: 40 - ((2 - activeCardIndex + 6) % 6)
                      }}
                      animate={
                        activeCardIndex === 2
                          ? { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }
                          : { 
                              scale: 1 - ((2 - activeCardIndex + 6) % 6) * 0.04,
                              x: ((2 - activeCardIndex + 6) % 6) * 12,
                              y: -((2 - activeCardIndex + 6) % 6) * 15,
                              rotate: ((2 - activeCardIndex + 6) % 6) * 1.5,
                              opacity: Math.max(0.2, 0.7 - ((2 - activeCardIndex + 6) % 6) * 0.15),
                              filter: `blur(${((2 - activeCardIndex + 6) % 6) * 0.8}px)`
                            }
                      }
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      onClick={() => { if (activeCardIndex !== 2) setActiveCardIndex(2); }}
                      className={`absolute inset-x-0 mx-auto w-full max-w-4xl h-full rounded-[2rem] border p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                        activeCardIndex === 2 
                          ? 'bg-zinc-900/95 border-cyan-500/40 shadow-[0_15px_35px_rgba(0,0,0,0.85)] cursor-default' 
                          : 'bg-zinc-900/40 border-zinc-900 shadow-md hover:border-zinc-800 cursor-pointer select-none'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-center justify-between border-b border-zinc-950 pb-3">
                        <div className="flex items-center gap-2">
                          <QrCode className="w-4 h-4 text-cyan-400 animate-pulse" />
                          <h4 className="text-xs font-mono tracking-wider font-black uppercase text-zinc-300">
                            🛡️ CREDENTIAL PREVIEW
                          </h4>
                        </div>
                        {activeCardIndex === 2 && (
                          <span className="text-[8px] font-mono bg-cyan-950 text-cyan-400 border border-cyan-800/40 px-2 py-0.5 rounded-full font-bold">
                            VISTA PRELIMINAR
                          </span>
                        )}
                      </div>

                      {/* Card Body (PVC Card Simulation) */}
                      <div className="my-auto flex flex-col items-center justify-center py-2 w-full">
                        <div className="w-full max-w-lg bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-850 rounded-2xl p-5 shadow-inner relative flex flex-col sm:flex-row items-center gap-6 overflow-hidden">
                          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
                          
                          {/* Photo */}
                          <div className="relative rounded-2xl overflow-hidden border border-zinc-750 w-20 h-20 shrink-0 shadow-lg bg-zinc-900">
                            <img 
                              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" 
                              alt="Carlos Rodríguez" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-black shadow-[0_0_5px_#22d3ee]" />
                          </div>

                          {/* Info */}
                          <div className="text-center sm:text-left space-y-1 flex-1">
                            <h5 className="text-sm font-black text-white uppercase tracking-tight">CARLOS RODRÍGUEZ</h5>
                            <p className="text-[10px] font-mono text-zinc-400">DIRECTOR ACADÉMICO / PLATAFORMA GESTIÓN</p>
                            
                            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-1.5">
                              <span className="text-[8px] font-mono bg-zinc-950 text-[#A8D301] border border-zinc-800 px-2 py-0.5 rounded uppercase">
                                PLATAFORMA SINC
                              </span>
                              <span className="text-[8px] font-mono bg-cyan-950/40 text-cyan-400 border border-cyan-800/20 px-2 py-0.5 rounded uppercase font-black">
                                ID: DIR-2026-001
                              </span>
                            </div>

                            <div className="flex items-center justify-center sm:justify-start gap-1 pt-1 text-[8.5px] font-mono text-zinc-500">
                              <span className="text-cyan-400 font-bold">VERIFIED ACADEMIC DIRECTOR</span>
                            </div>
                          </div>

                          {/* QR Code */}
                          <div className="p-2 bg-white rounded-lg w-16 h-16 shrink-0 flex items-center justify-center shadow-lg">
                            <svg className="w-full h-full text-zinc-950" viewBox="0 0 100 100">
                              <rect x="0" y="0" width="25" height="25" fill="currentColor" />
                              <rect x="5" y="5" width="15" height="15" fill="white" />
                              <rect x="75" y="0" width="25" height="25" fill="currentColor" />
                              <rect x="80" y="5" width="15" height="15" fill="white" />
                              <rect x="0" y="75" width="25" height="25" fill="currentColor" />
                              <rect x="5" y="80" width="15" height="15" fill="white" />
                              <rect x="35" y="35" width="30" height="30" fill="currentColor" />
                              <rect x="40" y="40" width="20" height="20" fill="white" />
                              <rect x="10" y="45" width="15" height="10" fill="currentColor" />
                              <rect x="45" y="10" width="10" height="15" fill="currentColor" />
                              <rect x="75" y="45" width="15" height="15" fill="currentColor" />
                              <rect x="45" y="75" width="15" height="15" fill="currentColor" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between border-t border-zinc-950 pt-3">
                        <p className="text-[8.5px] font-mono text-zinc-500 leading-normal max-w-[50%]">
                          ESTA TARJETA SIRVE COMO TU IDENTIFICACIÓN OFICIAL ANTE ALUMNOS DE NUEVO INGRESO Y PARES ACADÉMICOS.
                        </p>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={(e) => { e.stopPropagation(); setSavedToastMsg("📥 Credencial descargada en formato PDF de alta definición."); }}
                            disabled={activeCardIndex !== 2}
                            className="px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 disabled:opacity-50 transition-all text-[9.5px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" /> Descargar PDF
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); setSavedToastMsg("🔀 Perfil directivo compartido de forma segura con tus alumnos."); }}
                            disabled={activeCardIndex !== 2}
                            className="px-3 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 disabled:opacity-50 transition-all text-[9.5px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-[0_4px_12px_rgba(6,182,212,0.3)] cursor-pointer"
                          >
                            <Share2 className="w-3.5 h-3.5" /> Compartir con Alumnos
                          </button>
                        </div>
                      </div>
                    </motion.div>

                    {/* ========================================================= */}
                    {/* CARD 3: IDENTIDAD & DATOS */}
                    {/* ========================================================= */}
                    <motion.div
                      style={{ 
                        pointerEvents: activeCardIndex === 3 ? 'auto' : 'none',
                        zIndex: 40 - ((3 - activeCardIndex + 6) % 6)
                      }}
                      animate={
                        activeCardIndex === 3
                          ? { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }
                          : { 
                              scale: 1 - ((3 - activeCardIndex + 6) % 6) * 0.04,
                              x: ((3 - activeCardIndex + 6) % 6) * 12,
                              y: -((3 - activeCardIndex + 6) % 6) * 15,
                              rotate: ((3 - activeCardIndex + 6) % 6) * 1.5,
                              opacity: Math.max(0.2, 0.7 - ((3 - activeCardIndex + 6) % 6) * 0.15),
                              filter: `blur(${((3 - activeCardIndex + 6) % 6) * 0.8}px)`
                            }
                      }
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      onClick={() => { if (activeCardIndex !== 3) setActiveCardIndex(3); }}
                      className={`absolute inset-x-0 mx-auto w-full max-w-4xl h-full rounded-[2rem] border p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                        activeCardIndex === 3 
                          ? 'bg-[#030506]/98 border-cyan-500/40 shadow-[0_15px_35px_rgba(0,0,0,0.85)] cursor-default' 
                          : 'bg-zinc-900/40 border-zinc-900 shadow-md hover:border-zinc-800 cursor-pointer select-none'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-center justify-between border-b border-zinc-950 pb-3">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-xs font-mono tracking-wider font-black uppercase text-zinc-300">
                            👤 IDENTIDAD DEL PROFESIONAL
                          </h4>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 my-auto overflow-y-auto py-2 pr-1 w-full max-h-[260px] scrollbar-thin">
                        
                        {/* Left: contractual details */}
                        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Nombre Completo</label>
                            <input 
                              type="text" 
                              value="Carlos Rodríguez" 
                              disabled 
                              className="w-full bg-zinc-950/60 border border-zinc-850 px-3 py-2 rounded-xl text-xs font-mono text-zinc-350 cursor-not-allowed italic font-bold"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold flex items-center gap-1">
                              Email Institucional <Lock className="w-2.5 h-2.5 text-zinc-600" />
                            </label>
                            <input 
                              type="text" 
                              value="carlos.rodriguez@teclingo.ai" 
                              disabled 
                              className="w-full bg-zinc-950/60 border border-zinc-850 px-3 py-2 rounded-xl text-xs font-mono text-zinc-400 cursor-not-allowed italic"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold flex items-center gap-1">
                              CURP Contratación <Lock className="w-2.5 h-2.5 text-zinc-600" />
                            </label>
                            <input 
                              type="text" 
                              value="XXXX-XXXX-XXXX-RR05" 
                              disabled 
                              className="w-full bg-zinc-950/60 border border-zinc-850 px-3 py-2 rounded-xl text-xs font-mono text-zinc-400 cursor-not-allowed text-center font-bold"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Teléfono Personal</label>
                            <input 
                              type="text" 
                              value={personalPhone} 
                              onChange={(e) => setPersonalPhone(e.target.value)}
                              disabled={activeCardIndex !== 3}
                              className="w-full bg-zinc-950 border border-zinc-900 focus:border-cyan-500/40 px-3 py-2 rounded-xl text-xs font-mono text-zinc-300 focus:outline-none"
                            />
                          </div>
                        </div>

                        {/* Right: profile photo uploader & bio */}
                        <div className="md:col-span-5 space-y-3">
                          <div className="flex items-center gap-3 bg-zinc-950/30 p-2.5 rounded-xl border border-zinc-850/60">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-700 bg-zinc-900 shrink-0">
                              <img 
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" 
                                alt="Carlos Preview" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-[8px] font-mono text-zinc-500">MÁX. 5MB (JPG/PNG)</span>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setSavedToastMsg("📸 Sube nueva foto: El explorador de archivos se ha activado en simulado."); }}
                                disabled={activeCardIndex !== 3}
                                className="text-[9px] font-black uppercase tracking-wider text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-2 py-1 rounded hover:bg-cyan-900/40 disabled:opacity-50 cursor-pointer"
                              >
                                Subir nueva foto
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Abstract Profesional / Bio</label>
                            <textarea 
                              value={bioText}
                              onChange={(e) => setBioText(e.target.value)}
                              disabled={activeCardIndex !== 3}
                              placeholder="Abstract académico..."
                              className="w-full h-16 bg-zinc-950/80 border border-zinc-850 px-3 py-1.5 rounded-xl text-[10.5px] font-mono text-zinc-300 placeholder-zinc-700 resize-none focus:outline-none focus:border-cyan-500/50 disabled:opacity-50"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between border-t border-zinc-950 pt-3">
                        <span className="text-[8.5px] font-mono text-zinc-500">DATOS CONTRACTUALES BLOQUEADOS POR SEGURIDAD ACADÉMICA.</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSavedToastMsg("👤 Biografía profesional guardada con éxito."); }}
                          disabled={activeCardIndex !== 3}
                          className="px-4 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 disabled:opacity-50 transition-all text-[9.5px] font-black uppercase tracking-wider shadow-[0_4px_12px_rgba(6,182,212,0.3)] cursor-pointer"
                        >
                          Guardar Biografía
                        </button>
                      </div>
                    </motion.div>

                    {/* ========================================================= */}
                    {/* CARD 4: TRAYECTORIA & CV */}
                    {/* ========================================================= */}
                    <motion.div
                      style={{ 
                        pointerEvents: activeCardIndex === 4 ? 'auto' : 'none',
                        zIndex: 40 - ((4 - activeCardIndex + 6) % 6)
                      }}
                      animate={
                        activeCardIndex === 4
                          ? { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }
                          : { 
                              scale: 1 - ((4 - activeCardIndex + 6) % 6) * 0.04,
                              x: ((4 - activeCardIndex + 6) % 6) * 12,
                              y: -((4 - activeCardIndex + 6) % 6) * 15,
                              rotate: ((4 - activeCardIndex + 6) % 6) * 1.5,
                              opacity: Math.max(0.2, 0.7 - ((4 - activeCardIndex + 6) % 6) * 0.15),
                              filter: `blur(${((4 - activeCardIndex + 6) % 6) * 0.8}px)`
                            }
                      }
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      onClick={() => { if (activeCardIndex !== 4) setActiveCardIndex(4); }}
                      className={`absolute inset-x-0 mx-auto w-full max-w-4xl h-full rounded-[2rem] border p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                        activeCardIndex === 4 
                          ? 'bg-[#030605]/98 border-cyan-500/40 shadow-[0_15px_35px_rgba(0,0,0,0.85)] cursor-default' 
                          : 'bg-zinc-900/40 border-zinc-900 shadow-md hover:border-zinc-800 cursor-pointer select-none'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-center justify-between border-b border-zinc-950 pb-3">
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-xs font-mono tracking-wider font-black uppercase text-zinc-300">
                            🎓 TRAYECTORIA & CERTIFICACIONES
                          </h4>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="space-y-4 my-auto overflow-y-auto py-2 pr-1 w-full max-h-[270px] scrollbar-thin">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="sm:col-span-2 space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Grado Académico Principal</label>
                            <input 
                              type="text" 
                              value={academicDegree}
                              onChange={(e) => setAcademicDegree(e.target.value)}
                              disabled={activeCardIndex !== 4}
                              className="w-full bg-zinc-950 border border-zinc-900 focus:border-cyan-500/40 px-3 py-2 rounded-xl text-xs font-mono text-zinc-300 focus:outline-none disabled:opacity-50"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Años de Experiencia</label>
                            <div className="flex items-center gap-2">
                              <input 
                                type="number" 
                                value={experienceYears}
                                onChange={(e) => setExperienceYears(parseInt(e.target.value) || 0)}
                                disabled={activeCardIndex !== 4}
                                className="w-20 bg-zinc-950 border border-zinc-900 focus:border-cyan-500/40 px-3 py-2 rounded-xl text-xs font-mono text-zinc-300 focus:outline-none text-center disabled:opacity-50 font-bold"
                              />
                              <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Años de Cátedra</span>
                            </div>
                          </div>
                        </div>

                        {/* Certificate Repository */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-wide">REPOSITORIO DE CERTIFICACIONES <span className="text-zinc-600 font-normal block text-[8px] normal-case">RESPALDO LEGAL DE TU FORMACIÓN PROFESIONAL.</span></span>
                            <button 
                              onClick={(e) => { e.stopPropagation(); setSavedToastMsg("➕ Formulario para cargar nuevo documento PDF/Certificado activado."); }}
                              disabled={activeCardIndex !== 4}
                              className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[9.5px] font-bold uppercase text-zinc-400 hover:text-white cursor-pointer hover:border-zinc-700 transition-all flex items-center gap-1 disabled:opacity-50"
                            >
                              + Añadir Documento
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="p-3 bg-zinc-950/75 border border-zinc-900 rounded-xl flex items-center gap-3">
                              <div className="p-2 bg-zinc-900 rounded-lg text-emerald-400 shrink-0 border border-zinc-850">
                                <FileText className="w-5 h-5" />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="text-[11px] font-bold text-white font-mono truncate">TOEFL IBT - 110 PTS</span>
                                <span className="text-[8.5px] font-mono text-zinc-500">VÁLIDO DESDE: 2025-01-10</span>
                              </div>
                            </div>

                            <div className="p-3 bg-zinc-950/75 border border-zinc-900 rounded-xl flex items-center gap-3">
                              <div className="p-2 bg-zinc-900 rounded-lg text-emerald-400 shrink-0 border border-zinc-850">
                                <FileText className="w-5 h-5" />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="text-[11px] font-bold text-white font-mono truncate">CAMBRIDGE C2 PROFICIENCY</span>
                                <span className="text-[8.5px] font-mono text-zinc-500">VÁLIDO DESDE: 2024-05-22</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Excellence Level Indicator */}
                        <div className="p-3 bg-zinc-950/80 border border-zinc-900 rounded-2xl flex items-center justify-between relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-cyan-950/50 rounded-xl border border-cyan-800/30 text-cyan-400 shrink-0">
                              <Award className="w-5 h-5" />
                            </div>
                            <div className="space-y-0.5">
                              <h5 className="text-[11px] font-black uppercase text-white tracking-wide">NIVEL DE EXCELENCIA ACADÉMICA</h5>
                              <p className="text-[9px] font-mono text-zinc-500 font-bold uppercase">TU PERFIL ES VISIBLE PARA LA RED DE APOYO UNIVERSITARIA.</p>
                            </div>
                          </div>
                          <span className="text-sm font-mono font-black text-emerald-400 bg-emerald-950/50 border border-emerald-900/30 px-3 py-1.5 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.1)] shrink-0">
                            100% VALIDADOS
                          </span>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between border-t border-zinc-950 pt-3">
                        <span className="text-[8.5px] font-mono text-zinc-500">LA ACTUALIZACIÓN DE SU CV TIENE EFECTO EN EL CATÁLOGO OFICIAL.</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSavedToastMsg("🎓 Certificaciones y trayectoria docente guardadas correctamente."); }}
                          disabled={activeCardIndex !== 4}
                          className="px-4 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 disabled:opacity-50 transition-all text-[9.5px] font-black uppercase tracking-wider shadow-[0_4px_12px_rgba(6,182,212,0.3)] cursor-pointer"
                        >
                          Guardar Trayectoria
                        </button>
                      </div>
                    </motion.div>

                    {/* ========================================================= */}
                    {/* CARD 5: SEGURIDAD & ACCESO */}
                    {/* ========================================================= */}
                    <motion.div
                      style={{ 
                        pointerEvents: activeCardIndex === 5 ? 'auto' : 'none',
                        zIndex: 40 - ((5 - activeCardIndex + 6) % 6)
                      }}
                      animate={
                        activeCardIndex === 5
                          ? { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }
                          : { 
                              scale: 1 - ((5 - activeCardIndex + 6) % 6) * 0.04,
                              x: ((5 - activeCardIndex + 6) % 6) * 12,
                              y: -((5 - activeCardIndex + 6) % 6) * 15,
                              rotate: ((5 - activeCardIndex + 6) % 6) * 1.5,
                              opacity: Math.max(0.2, 0.7 - ((5 - activeCardIndex + 6) % 6) * 0.15),
                              filter: `blur(${((5 - activeCardIndex + 6) % 6) * 0.8}px)`
                            }
                      }
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      onClick={() => { if (activeCardIndex !== 5) setActiveCardIndex(5); }}
                      className={`absolute inset-x-0 mx-auto w-full max-w-4xl h-full rounded-[2rem] border p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                        activeCardIndex === 5 
                          ? 'bg-zinc-900/95 border-cyan-500/40 shadow-[0_15px_35px_rgba(0,0,0,0.85)] cursor-default' 
                          : 'bg-zinc-900/40 border-zinc-900 shadow-md hover:border-zinc-800 cursor-pointer select-none'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-center justify-between border-b border-zinc-950 pb-3">
                        <div className="flex items-center gap-2">
                          <Lock className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-xs font-mono tracking-wider font-black uppercase text-zinc-300">
                            🔒 PROTECCIÓN DE ACCESO
                          </h4>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="space-y-4 my-auto overflow-y-auto py-2 pr-1 w-full max-h-[260px] scrollbar-thin">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Password */}
                          <div className="p-4 bg-zinc-950/40 border border-zinc-850 rounded-2xl flex flex-col justify-between gap-3">
                            <div className="space-y-1">
                              <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold">Contraseña Actual</label>
                              <input 
                                type="password" 
                                value={passwordValue} 
                                onChange={(e) => setPasswordValue(e.target.value)}
                                disabled={activeCardIndex !== 5}
                                className="w-full bg-zinc-950 border border-zinc-900 px-3 py-1.5 rounded-xl text-xs font-mono text-zinc-300 focus:outline-none focus:border-cyan-500/40 disabled:opacity-50"
                              />
                            </div>
                            <button 
                              onClick={(e) => { e.stopPropagation(); setSavedToastMsg("🔒 Solicitud de cambio de password enviada a tu email institucional."); }}
                              disabled={activeCardIndex !== 5}
                              className="w-full text-center text-[10px] font-black uppercase tracking-wider py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-350 hover:text-white hover:border-zinc-700 disabled:opacity-50 transition-all cursor-pointer font-bold"
                            >
                              Cambiar Password
                            </button>
                          </div>

                          {/* Token */}
                          <div className="p-4 bg-zinc-950/40 border border-zinc-850 rounded-2xl flex flex-col justify-between gap-3">
                            <div className="space-y-1">
                              <label className="text-[8.5px] font-mono text-zinc-500 uppercase block font-bold flex items-center justify-between">
                                <span>Token de Acceso Unificado</span>
                                <span className="text-[#A8D301] text-[7.5px] font-black">● SEGURO</span>
                              </label>
                              <input 
                                type="text" 
                                value="TOK-982-ACX-2026" 
                                disabled 
                                className="w-full bg-zinc-950 border border-zinc-900 px-3 py-1.5 rounded-xl text-xs font-mono text-zinc-400 select-all cursor-text text-center font-bold tracking-wider"
                              />
                            </div>
                            <button 
                              onClick={(e) => { e.stopPropagation(); setSavedToastMsg("⚡ Sincronización API unificada forzada exitosamente."); }}
                              disabled={activeCardIndex !== 5}
                              className="w-full text-center text-[9.5px] font-black uppercase tracking-wider py-2.5 rounded-xl bg-[#A8D301]/10 border border-[#A8D301]/25 text-[#A8D301] hover:bg-[#A8D301]/20 disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center gap-1 font-bold"
                            >
                              <Zap className="w-3.5 h-3.5" /> Sincronización Externa
                            </button>
                          </div>
                        </div>

                        {/* Biometrics Block matching image_933df9.png exactly */}
                        <div className="bg-[#030605] border border-emerald-950/50 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-inner">
                          <div className="flex items-center gap-3.5 text-center sm:text-left">
                            <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-500 shrink-0 shadow-lg">
                              <Fingerprint className="w-6 h-6 animate-pulse" />
                            </div>
                            <div className="space-y-0.5">
                              <h5 className="text-[12px] font-black uppercase text-white tracking-wide">Acceso Biométrico / 2FA</h5>
                              <p className="text-[9px] font-mono text-zinc-500 font-bold uppercase leading-snug">AÑADE UNA CAPA EXTRA DE PROTECCIÓN PARA TU FIRMA INSTITUCIONAL.</p>
                            </div>
                          </div>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              setIsBiometricConfigured(!isBiometricConfigured);
                              setSavedToastMsg(isBiometricConfigured ? "🔓 2FA Biométrico desactivado." : "🔒 Acceso Biométrico / 2FA configurado y activado correctamente."); 
                            }}
                            disabled={activeCardIndex !== 5}
                            className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-md cursor-pointer bg-orange-500 hover:bg-orange-400 text-white font-bold disabled:opacity-50"
                          >
                            CONFIGURAR
                          </button>
                        </div>

                        {/* Session Log */}
                        <div className="bg-zinc-950/35 p-3 rounded-2xl border border-zinc-850/40 flex items-center justify-between text-[9px] font-mono text-zinc-500">
                          <span className="flex items-center gap-1.5 uppercase font-bold">
                            🖥️ VÍNCULOS & SESIONES ACTIVAS
                          </span>
                          <span className="text-[#A8D301] font-black flex items-center gap-1 uppercase font-bold">
                            <span className="w-1.5 h-1.5 bg-brand-lime rounded-full animate-pulse" /> EN LÍNEA
                          </span>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between border-t border-zinc-950 pt-3 text-[8.5px] font-mono text-zinc-500">
                        <span>Última conexión de IP autorizada: 189.145.2.19</span>
                        <span>JWT Token válido por 24 horas</span>
                      </div>
                    </motion.div>

                  </div>

                  {/* Deck Navigation Controls & Pagination Dots */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-4 border-t border-zinc-900">
                    
                    {/* Dots indicator */}
                    <div className="flex items-center gap-2.5">
                      {[0, 1, 2, 3, 4, 5].map((idx) => {
                        const cardTitles = [
                          "Identidad Institucional",
                          "Gestión de Módulos",
                          "Digital Card Preview",
                          "Identidad & Datos",
                          "Trayectoria & CV",
                          "Seguridad & Acceso"
                        ];
                        return (
                          <button
                            key={idx}
                            onClick={() => setActiveCardIndex(idx)}
                            className="group relative py-1 focus:outline-none cursor-pointer"
                            title={cardTitles[idx]}
                          >
                            <div className={`h-2.5 rounded-full transition-all duration-300 ${
                              idx === activeCardIndex 
                                ? 'w-8 bg-cyan-400 shadow-[0_0_10px_#22d3ee]' 
                                : 'w-2 bg-zinc-800 hover:bg-zinc-650'
                            }`} />
                          </button>
                        );
                      })}
                    </div>

                    {/* Left/Right manual sliders */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setActiveCardIndex(prev => (prev - 1 + 6) % 6)}
                        className="p-2.5 bg-zinc-900 border border-zinc-850 rounded-xl hover:border-zinc-700 hover:bg-zinc-850 text-zinc-400 hover:text-white transition-all cursor-pointer font-bold text-xs"
                        title="Anterior Tarjeta"
                      >
                        &lt; Anterior
                      </button>
                      
                      <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-wider">
                        Pestaña {activeCardIndex + 1} de 6
                      </span>

                      <button
                        onClick={() => setActiveCardIndex(prev => (prev + 1) % 6)}
                        className="p-2.5 bg-cyan-950/40 border border-cyan-800/40 rounded-xl hover:bg-cyan-900/40 text-cyan-400 hover:text-cyan-300 transition-all cursor-pointer font-bold text-xs"
                        title="Siguiente Tarjeta"
                      >
                        Siguiente &gt;
                      </button>
                    </div>

                  </div>

                </div>

              </div>

              {/* Toast message display inside config modal */}
              <AnimatePresence>
                {savedToastMsg && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-6 left-6 right-6 sm:left-auto sm:max-w-md px-4 py-3 bg-zinc-950 border border-cyan-500/30 text-zinc-200 font-mono text-[10.5px] rounded-2xl flex items-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.9)] z-50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="leading-relaxed font-bold">{savedToastMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MATERIAL DIDÁCTICO / REPOSITORIO DE RECURSOS MODAL */}
      <AnimatePresence>
        {isMaterialModalOpen && (
          <div 
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setIsMaterialModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
              className="bg-[#050505]/95 border border-zinc-900 w-full max-w-6xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden my-8 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background ambient glowing light */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#A8D301]/5 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse" />
                    <span className="text-[9px] font-mono tracking-widest text-brand-lime uppercase font-black">
                      RECURSOS DE APOYO
                    </span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                    MATERIAL DIDÁCTICO <span className="text-zinc-500 text-sm font-mono normal-case tracking-normal">/ REPOSITORIO</span>
                  </h3>
                </div>
                <button 
                  onClick={() => setIsMaterialModalOpen(false)}
                  className="text-zinc-500 hover:text-white transition-all text-xs font-mono uppercase tracking-wider bg-zinc-900/40 hover:bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800 cursor-pointer"
                >
                  Cerrar ×
                </button>
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-start">
                
                {/* Left Column: Recursos de IA (70%) */}
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block font-bold tracking-wider">
                    RECURSOS DISPONIBLES EN EL SISTEMA
                  </span>

                  <div className="grid grid-cols-1 gap-4">
                    {/* Tarjeta 1 */}
                    <div className="bg-zinc-900/30 border border-zinc-850 hover:border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:bg-zinc-900/50 group">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 text-cyan-400 shrink-0 group-hover:scale-105 transition-transform">
                          <BookOpen className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-mono font-black uppercase text-zinc-300">
                              THE BRIDGE: VOCABULARIO DE APOYO
                            </h4>
                            <span className="text-[8px] font-mono bg-cyan-950/60 text-cyan-400 border border-cyan-800/30 px-1.5 py-0.5 rounded">PDF</span>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                            Lista de términos clave y frases comunes utilizadas en escenarios de inmersión.
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setSavedToastMsg("📥 Descargando 'The Bridge: Vocabulario de Apoyo' en formato PDF...");
                        }}
                        className="px-4 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 transition-all text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0 shadow-[0_4px_12px_rgba(6,182,212,0.25)] cursor-pointer font-bold"
                      >
                        <Download className="w-3.5 h-3.5" /> DESCARGAR RECURSO
                      </button>
                    </div>

                    {/* Tarjeta 2 */}
                    <div className="bg-zinc-900/30 border border-zinc-850 hover:border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:bg-zinc-900/50 group">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400 shrink-0 group-hover:scale-105 transition-transform">
                          <ClipboardCheck className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-mono font-black uppercase text-zinc-300">
                              TEST MAKER: RÚBRICAS BASE
                            </h4>
                            <span className="text-[8px] font-mono bg-purple-950/60 text-purple-400 border border-purple-800/30 px-1.5 py-0.5 rounded">DOCX</span>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                            Guías oficiales de evaluación automática del sistema IA para la asignación de puntajes.
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setSavedToastMsg("📥 Descargando 'Test Maker: Rúbricas Base' en formato DOCX...");
                        }}
                        className="px-4 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 transition-all text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0 shadow-[0_4px_12px_rgba(6,182,212,0.25)] cursor-pointer font-bold"
                      >
                        <Download className="w-3.5 h-3.5" /> DESCARGAR RECURSO
                      </button>
                    </div>

                    {/* Tarjeta 3 */}
                    <div className="bg-zinc-900/30 border border-zinc-850 hover:border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:bg-zinc-900/50 group">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-400 shrink-0 group-hover:scale-105 transition-transform">
                          <Star className="w-6 h-6 fill-current text-amber-500" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-mono font-black uppercase text-zinc-300">
                              AI TUTOR: PROMPTING BOOK MAESTRO
                            </h4>
                            <span className="text-[8px] font-mono bg-amber-950/60 text-amber-400 border border-amber-800/30 px-1.5 py-0.5 rounded">PDF</span>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                            Manual de mejores prácticas de interacción y comandos recomendados para guiar al tutor inteligente.
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setSavedToastMsg("📥 Descargando 'AI Tutor: Prompting Book' en formato PDF...");
                        }}
                        className="px-4 py-2 rounded-xl bg-cyan-500 text-black hover:bg-cyan-400 transition-all text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0 shadow-[0_4px_12px_rgba(6,182,212,0.25)] cursor-pointer font-bold"
                      >
                        <Download className="w-3.5 h-3.5" /> DESCARGAR RECURSO
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Estado del Repositorio (30%) */}
                <div className="lg:col-span-3 bg-zinc-950/40 border border-zinc-850 rounded-[2rem] p-5 flex flex-col gap-6 relative overflow-hidden shadow-inner h-full min-h-[350px]">
                  {/* Background overlay glass glow */}
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#A8D301]/35 to-transparent" />
                  
                  {/* Sync State */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">
                      ESTADO DE ALMACENAMIENTO
                    </span>
                    <div className="flex items-center gap-2 bg-brand-lime/10 border border-brand-lime/20 px-3 py-1.5 rounded-xl w-fit">
                      <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
                      <span className="text-[10px] font-mono text-brand-lime font-black uppercase tracking-wide">
                        🟢 SINCRONIZADO REAL-TIME
                      </span>
                    </div>
                  </div>

                  {/* Metrics and Progress */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-2xl font-black text-white tracking-tight">
                        {repoSize.toFixed(1)} GB <span className="text-zinc-500 text-sm font-normal">/ 10 GB</span>
                      </span>
                      <span className="text-xs font-mono text-zinc-400">
                        {Math.round((repoSize / 10) * 100)}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-zinc-950 h-3 rounded-full overflow-hidden border border-zinc-900">
                      <motion.div 
                        animate={{ width: `${(repoSize / 10) * 100}%` }}
                        transition={{ type: "spring", stiffness: 80, damping: 15 }}
                        className="bg-gradient-to-r from-[#A8D301] to-[#7fa301] h-full rounded-full" 
                      />
                    </div>
                    <p className="text-[9px] font-mono text-zinc-500 uppercase leading-normal">
                      Capacidad remota segura cifrada de extremo a extremo.
                    </p>
                  </div>

                  {/* Direct Upload Button */}
                  <div className="pt-2 border-t border-zinc-900 mt-auto">
                    <label className="w-full flex flex-col items-center justify-center px-4 py-6 bg-zinc-900/60 hover:bg-zinc-900 border border-dashed border-zinc-800 hover:border-brand-lime/50 rounded-2xl cursor-pointer group transition-all">
                      <Upload className="w-7 h-7 text-zinc-500 group-hover:text-brand-lime transition-colors group-hover:scale-110 duration-200" />
                      <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 group-hover:text-white mt-2.5 text-center leading-snug">
                        ➕ SUBIR NUEVA EVIDENCIA O MATERIAL
                      </span>
                      <span className="text-[8px] font-mono text-zinc-600 mt-1 uppercase">Sube PDF, DOCX, JPG o MP3</span>
                      <input 
                        type="file" 
                        className="hidden" 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const name = e.target.files[0].name;
                            setRepoSize(prev => Math.min(10, prev + 0.2));
                            setSavedToastMsg(`📤 Sincronizando '${name}' al repositorio en tiempo real...`);
                          }
                        }} 
                      />
                    </label>
                  </div>

                </div>

              </div>

              {/* Inner Toast for Repository Actions */}
              <AnimatePresence>
                {savedToastMsg && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-6 left-6 right-6 sm:left-auto sm:max-w-md px-4 py-3 bg-zinc-900 border border-brand-lime/30 text-zinc-200 font-mono text-[10.5px] rounded-2xl flex items-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#A8D301] shrink-0" />
                    <span className="leading-relaxed">{savedToastMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RECONOCIMIENTO INSTITUCIONAL / MURO DE LOGROS MODAL */}
      <AnimatePresence>
        {isReconocimientoModalOpen && (
          <div 
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
            onClick={() => setIsReconocimientoModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
              className="bg-[#050505]/95 border border-zinc-900 w-full max-w-6xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden my-8 text-white text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow accents */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#A8D301]/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

              {/* Modal Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-5 mb-6 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-ping" />
                    <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black">
                      ECOSISTEMA DE RECONOCIMIENTO V4.2
                    </span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                    GESTIÓN DE RECONOCIMIENTO INSTITUCIONAL
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-1 max-w-2xl leading-relaxed">
                    Asigna medallas digitales, galardones y premios escolares directamente a los estudiantes. El Muro de Logros es el concentrador de motivación y gamificación ecológica para el alumnado.
                  </p>
                </div>
                
                <div className="flex items-center gap-3 shrink-0">
                  <div className="bg-[#A8D301]/10 border border-[#A8D301]/20 px-4 py-2.5 rounded-2xl flex flex-col items-center justify-center min-w-[120px]">
                    <span className="text-[8px] font-mono text-zinc-500 uppercase font-black">TOTAL ASIGNADOS</span>
                    <span className="text-base font-black text-[#A8D301]">{muroLogros.length} Medallas</span>
                  </div>
                  <div className="bg-cyan-950/40 border border-cyan-800/20 px-4 py-2.5 rounded-2xl flex flex-col items-center justify-center min-w-[120px]">
                    <span className="text-[8px] font-mono text-zinc-500 uppercase font-black">LÍDERES DE MURO</span>
                    <span className="text-base font-black text-cyan-400 font-sans">2 Destacados</span>
                  </div>
                  <button 
                    onClick={() => setIsReconocimientoModalOpen(false)}
                    className="text-zinc-500 hover:text-white transition-all text-xs font-mono uppercase tracking-wider bg-zinc-900/40 hover:bg-zinc-900 px-4 py-3 rounded-2xl border border-zinc-800 cursor-pointer h-full"
                  >
                    Cerrar ×
                  </button>
                </div>
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-start">
                
                {/* Left Column: Formulario (40% de Ancho) */}
                <form 
                  onSubmit={handleEmitReconocimiento}
                  className="lg:col-span-4 bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-6 space-y-4 shadow-inner text-left"
                >
                  <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
                    <Award className="w-5 h-5 text-[#A8D301]" />
                    <h4 className="text-sm font-black uppercase tracking-wider text-zinc-200">
                      ➕ OTORGAR GALARDÓN DIGITAL
                    </h4>
                  </div>

                  {/* Student select */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase font-black block">
                      ESTUDIANTE RECEPTOR
                    </label>
                    <select
                      value={reconStudent}
                      onChange={(e) => setReconStudent(e.target.value)}
                      className="w-full bg-[#050505] border border-zinc-900 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#A8D301] transition-all font-sans font-bold"
                    >
                      <option value="JUAN PÉREZ • ACTIVO">JUAN PÉREZ • ACTIVO</option>
                      <option value="MATEO SANDOVAL • ACTIVO">MATEO SANDOVAL • ACTIVO</option>
                      <option value="VALENTINA ROJAS • ACTIVO">VALENTINA ROJAS • ACTIVO</option>
                      <option value="SOFÍA MÉNDEZ • ACTIVO">SOFÍA MÉNDEZ • ACTIVO</option>
                    </select>
                  </div>

                  {/* Quick Templates */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase font-black block">
                      PLANTILLAS RÁPIDAS DE LA DIRECCIÓN
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReconTitle("ORATORIA PRO BILINGÜE");
                          setReconDescription("Completó un discurso fluido frente al jurado con excelente dicción.");
                          setReconPoints("+200 PTS");
                          setReconIcon("TROPHY");
                          setReconAura("cyan");
                        }}
                        className="text-[9px] font-black uppercase tracking-wider font-mono text-cyan-400 bg-cyan-950/30 border border-cyan-800/30 py-1.5 px-2 rounded-lg hover:bg-cyan-900/40 hover:text-white transition-all text-left truncate cursor-pointer"
                        title="Oratoria Pro Bilingüe (+200 PTS)"
                      >
                        ⚡ ORATORIA PRO BL...
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReconTitle("EMBAJADOR PAPEL CERO");
                          setReconDescription("Fomentó el uso del portafolio digital, reduciendo el consumo físico de cuadernos.");
                          setReconPoints("+100 PTS");
                          setReconIcon("LEAF");
                          setReconAura("verde");
                        }}
                        className="text-[9px] font-black uppercase tracking-wider font-mono text-brand-lime bg-[#A8D301]/10 border border-[#A8D301]/20 py-1.5 px-2 rounded-lg hover:bg-[#A8D301]/20 hover:text-white transition-all text-left truncate cursor-pointer"
                        title="Embajador Papel Cero (+100 PTS)"
                      >
                        ⚡ EMBAJADOR PAPEL...
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReconTitle("HISTORIAN COGNITIVO");
                          setReconDescription("Excelente asimilación de términos históricos en inglés formal.");
                          setReconPoints("+150 PTS");
                          setReconIcon("AWARD");
                          setReconAura("naranja");
                        }}
                        className="text-[9px] font-black uppercase tracking-wider font-mono text-amber-500 bg-amber-950/20 border border-amber-800/20 py-1.5 px-2 rounded-lg hover:bg-amber-900/30 hover:text-white transition-all text-left truncate cursor-pointer"
                        title="Historian Cognitivo (+150 PTS)"
                      >
                        ⚡ HISTORIAN COGNIL...
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReconTitle("TOEFL FIRST MILESTONE");
                          setReconDescription("Alcanzó el primer hito de preparación TOEFL con puntuación destacada.");
                          setReconPoints("+250 PTS");
                          setReconIcon("STAR");
                          setReconAura("morado");
                        }}
                        className="text-[9px] font-black uppercase tracking-wider font-mono text-purple-400 bg-purple-950/20 border border-purple-800/20 py-1.5 px-2 rounded-lg hover:bg-purple-900/30 hover:text-white transition-all text-left truncate cursor-pointer"
                        title="TOEFL First Milestone (+250 PTS)"
                      >
                        ⚡ TOEFL FIRST MIL...
                      </button>
                    </div>
                  </div>

                  {/* Logro Title */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase font-black block">
                      NOMBRE/TÍTULO DEL LOGRO
                    </label>
                    <input
                      type="text"
                      value={reconTitle}
                      onChange={(e) => setReconTitle(e.target.value)}
                      placeholder="Escribe el nombre del logro..."
                      className="w-full bg-[#050505] border border-zinc-900 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#A8D301] transition-all font-sans font-bold uppercase"
                    />
                  </div>

                  {/* Logro Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase font-black block">
                      DESCRIPCIÓN DEL ATRIBUTO MERITORIO
                    </label>
                    <textarea
                      value={reconDescription}
                      onChange={(e) => setReconDescription(e.target.value)}
                      placeholder="Explica detalladamente por qué merece este reconocimiento..."
                      rows={3}
                      className="w-full bg-[#050505] border border-zinc-900 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#A8D301] transition-all font-sans resize-none leading-relaxed"
                    />
                  </div>

                  {/* Points attribution */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase font-black block">
                      MÉTRICA DE ATRIBUCIÓN (VALUE/PTS)
                    </label>
                    <input
                      type="text"
                      value={reconPoints}
                      onChange={(e) => setReconPoints(e.target.value)}
                      placeholder="+150 PTS"
                      className="w-full bg-[#050505] border border-zinc-900 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#A8D301] transition-all font-mono font-bold"
                    />
                  </div>

                  {/* Icon & Aura Selection in same row */}
                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase font-black block">
                        HERÁLDICA / ICONO
                      </label>
                      <select
                        value={reconIcon}
                        onChange={(e) => setReconIcon(e.target.value)}
                        className="w-full bg-[#050505] border border-zinc-900 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#A8D301] transition-all font-mono uppercase font-black"
                      >
                        <option value="TROPHY">TROPHY (COPA)</option>
                        <option value="STAR">STAR (ESTRELLA)</option>
                        <option value="ZAP">ZAP (RAYO)</option>
                        <option value="LEAF">LEAF (HOJA)</option>
                        <option value="AWARD">AWARD (PREMIO)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase font-black block">
                        AURA CROMÁTICA
                      </label>
                      <div className="flex items-center gap-2 h-[42px] pt-1">
                        {/* Green */}
                        <button
                          type="button"
                          onClick={() => setReconAura("verde")}
                          className={`w-7 h-7 rounded-lg bg-brand-lime border flex items-center justify-center text-black shrink-0 transition-all cursor-pointer ${reconAura === "verde" ? 'border-white scale-110 shadow-lg shadow-brand-lime/20' : 'border-zinc-800 opacity-60'}`}
                        >
                          {reconAura === "verde" && <Check className="w-4 h-4 font-black" />}
                        </button>
                        {/* Cyan */}
                        <button
                          type="button"
                          onClick={() => setReconAura("cyan")}
                          className={`w-7 h-7 rounded-lg bg-cyan-500 border flex items-center justify-center text-black shrink-0 transition-all cursor-pointer ${reconAura === "cyan" ? 'border-white scale-110 shadow-lg shadow-cyan-500/20' : 'border-zinc-800 opacity-60'}`}
                        >
                          {reconAura === "cyan" && <Check className="w-4 h-4 font-black" />}
                        </button>
                        {/* Orange */}
                        <button
                          type="button"
                          onClick={() => setReconAura("naranja")}
                          className={`w-7 h-7 rounded-lg bg-amber-500 border flex items-center justify-center text-black shrink-0 transition-all cursor-pointer ${reconAura === "naranja" ? 'border-white scale-110 shadow-lg shadow-amber-500/20' : 'border-zinc-800 opacity-60'}`}
                        >
                          {reconAura === "naranja" && <Check className="w-4 h-4 font-black" />}
                        </button>
                        {/* Purple */}
                        <button
                          type="button"
                          onClick={() => setReconAura("morado")}
                          className={`w-7 h-7 rounded-lg bg-purple-500 border flex items-center justify-center text-black shrink-0 transition-all cursor-pointer ${reconAura === "morado" ? 'border-white scale-110 shadow-lg shadow-purple-500/20' : 'border-zinc-800 opacity-60'}`}
                        >
                          {reconAura === "morado" && <Check className="w-4 h-4 font-black" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Checkbox: Destacar en Cabecera */}
                  <div className="flex items-center justify-between p-3 bg-[#050505] border border-zinc-900 rounded-xl text-left">
                    <div className="space-y-0.5">
                      <label className="text-xs font-black text-zinc-300 block">
                        DESTACAR EN CABECERA
                      </label>
                      <span className="text-[9px] font-mono text-zinc-500 block uppercase leading-none">
                        Muestra el laurel de líder con aura brillante
                      </span>
                    </div>
                    <input 
                      type="checkbox"
                      checked={reconDestacar}
                      onChange={(e) => setReconDestacar(e.target.checked)}
                      className="w-4 h-4 accent-brand-lime cursor-pointer rounded border-zinc-800 bg-[#050505]"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#A8D301] text-black hover:bg-brand-lime font-black uppercase text-xs tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_15px_rgba(168,211,1,0.25)] cursor-pointer"
                  >
                    <Zap className="w-4 h-4 fill-current" /> EMITIR RECONOCIMIENTO
                  </button>

                </form>

                {/* Right Column: Muro de Logros (60% de Ancho) */}
                <div className="lg:col-span-6 bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-6 space-y-4 shadow-inner min-h-[500px] flex flex-col justify-between text-left">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-[#A8D301]" />
                      <h4 className="text-sm font-black uppercase tracking-wider text-zinc-200">
                        🏆 MURO DE LOGROS GENERAL
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMuroLogros([
                          {
                            id: "1",
                            time: "HOY",
                            student: "JUAN PÉREZ",
                            isLider: true,
                            title: "THE BRIDGE: ELITE PRONUNCIATION",
                            description: "Alcanzada precisión vocal del 98% en escenarios de viaje.",
                            prize: "Nivel 10",
                            prizeColor: "text-brand-lime bg-brand-lime/10 border-brand-lime/20",
                            icon: "zap",
                            iconColor: "text-brand-lime bg-brand-lime/10 border-[#A8D301]/20",
                          },
                          {
                            id: "2",
                            time: "AYER",
                            student: "SOFÍA MÉNDEZ",
                            isLider: true,
                            title: "STREAK: BURNING FLAME",
                            description: "21 días consecutivos de interacción con el ecosistema IA.",
                            prize: "Legendario",
                            prizeColor: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
                            icon: "star",
                            iconColor: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
                          },
                          {
                            id: "3",
                            time: "HACE 2 DÍAS",
                            student: "MATEO SANDOVAL",
                            isLider: false,
                            title: "ZERO PAPER MASTER",
                            description: "Reducción de 2.5 toneladas de huella de carbono este ciclo.",
                            prize: "-92% Papel",
                            prizeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
                            icon: "leaf",
                            iconColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
                          },
                          {
                            id: "4",
                            time: "HACE 3 DÍAS",
                            student: "VALENTINA ROJAS",
                            isLider: false,
                            title: "GRAMMAR FIXER EXPERT",
                            description: "100 correcciones de texto aplicadas con éxito.",
                            prize: "Silver Med",
                            prizeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
                            icon: "award",
                            iconColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
                          }
                        ]);
                        setSavedToastMsg("🔄 Muro de logros restablecido a valores por defecto.");
                      }}
                      className="text-[9px] font-mono tracking-widest text-zinc-500 hover:text-white uppercase font-black flex items-center gap-1 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-800 py-1.5 px-3 rounded-lg transition-all cursor-pointer"
                    >
                      ⚙️ REINICIAR VALORES
                    </button>
                  </div>

                  {/* List of achievements */}
                  <div className="space-y-3.5 overflow-y-auto max-h-[420px] pr-1 flex-1 text-left mt-3">
                    {muroLogros.length === 0 ? (
                      <div className="text-center py-12 text-zinc-500 font-mono text-xs">
                        ⚠️ No hay galardones emitidos actualmente. Usa el formulario de la izquierda.
                      </div>
                    ) : (
                      muroLogros.map((item) => (
                        <div 
                          key={item.id}
                          className="bg-zinc-900/30 border border-zinc-850 hover:border-zinc-800 rounded-2xl p-4 flex items-center justify-between gap-4 transition-all hover:bg-zinc-900/50 group text-left"
                        >
                          <div className="flex items-center gap-4 text-left">
                            {/* Icon frame with custom aura */}
                            <div className={`p-3 rounded-2xl border shrink-0 ${item.iconColor} group-hover:scale-105 transition-transform`}>
                              {renderMuroIcon(item.icon)}
                            </div>

                            <div className="space-y-1 text-left">
                              {/* Metadata labels */}
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[8px] font-mono bg-zinc-900 text-zinc-500 px-1.5 py-0.5 rounded border border-zinc-800 uppercase font-black">
                                  {item.time}
                                </span>
                                <span className="text-[10px] font-sans font-black text-[#A8D301] flex items-center gap-1">
                                  ➔ {item.student} {item.isLider && <span className="text-[8px] font-mono bg-[#A8D301]/20 px-1 py-0.2 rounded text-[#A8D301] font-black uppercase">⭐ LÍDER</span>}
                                </span>
                              </div>

                              {/* Title and Detail */}
                              <h5 className="text-xs font-mono font-black text-white uppercase tracking-tight">
                                {item.title}
                              </h5>
                              <p className="text-[11px] text-zinc-400 leading-normal max-w-md">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2.5 shrink-0 text-right">
                            <div className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-black uppercase text-center min-w-[75px] ${item.prizeColor}`}>
                              {item.prize}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setMuroLogros(prev => prev.filter(l => l.id !== item.id));
                                setSavedToastMsg(`🗑️ Galardón de ${item.student} revocado correctamente.`);
                              }}
                              className="text-[9px] font-black font-sans uppercase tracking-wider text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/40 bg-red-950/20 py-1 px-2.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                            >
                              🗑️ REVOCAR
                            </button>
                          </div>

                        </div>
                      ))
                    )}
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SAFEZONE AI / PROTOCOLO DE CONFIDENCIALIDAD MODAL */}
      <AnimatePresence>
        {isSafeZoneModalOpen && (
          <div 
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
            onClick={() => setIsSafeZoneModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
              className="bg-[#050505]/95 border border-zinc-900 w-full max-w-6xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden my-8 text-white text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Backglow accent lights */}
              <div className="absolute top-0 left-0 w-80 h-80 bg-[#A8D301]/5 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-80 h-80 bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />

              {/* Modal Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-5 mb-6 gap-4">
                <div className="flex items-start gap-3.5 text-left">
                  <div className="p-2.5 bg-brand-lime/10 border border-brand-lime/20 rounded-2xl text-brand-lime shrink-0">
                    <ShieldCheck className="w-6 h-6 text-[#A8D301]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse" />
                      <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black">
                        PROTOCOL DE CONFIDENCIALIDAD ESTRELLA
                      </span>
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                      PRIVACIDAD TOTAL SAFEZONE AI ACTIVO
                    </h3>
                    <p className="text-[11px] text-zinc-400 mt-1 max-w-3xl leading-relaxed">
                      Para garantizar un ambiente de práctica 100% libre de juicio y ansiedad, el chat de SafeZone es privado. El docente audita únicamente los índices de ansiedad, el pasaporte de intereses cotidianos y el relevo en el uso de los botones de pánico.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono font-black text-brand-lime bg-brand-lime/10 border border-brand-lime/20 px-3 py-2 rounded-xl">
                    🔒 CHATS ENCRIPTADOS
                  </span>
                  <button 
                    onClick={() => setIsSafeZoneModalOpen(false)}
                    className="text-zinc-500 hover:text-white transition-all text-xs font-mono uppercase tracking-wider bg-zinc-900/40 hover:bg-zinc-900 px-4 py-3 rounded-xl border border-zinc-800 cursor-pointer"
                  >
                    Cerrar ×
                  </button>
                </div>
              </div>

              {/* Two Column Layout (35% Left - 65% Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-stretch">
                
                {/* Left Column: Alumnos y Pasaporte (35% / lg:col-span-3.5) */}
                <div className="lg:col-span-4 flex flex-col gap-5 text-left">
                  
                  {/* Students Block */}
                  <div className="bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-5 space-y-4 shadow-inner text-left">
                    <div className="flex items-center justify-between pb-1.5 border-b border-zinc-900">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-zinc-400" />
                        <span className="text-[11px] font-mono text-zinc-400 uppercase font-black tracking-wide">
                          👤 ESTUDIANTES (3)
                        </span>
                      </div>
                      <span className="text-[9px] font-mono bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-zinc-400 font-bold uppercase">
                        GRUPO 401
                      </span>
                    </div>

                    {/* Search student rounded */}
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        placeholder="Buscar estudiante..."
                        value={safeZoneSearch}
                        onChange={(e) => setSafeZoneSearch(e.target.value)}
                        className="w-full bg-[#050505] border border-zinc-900 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#A8D301] transition-all"
                      />
                      {safeZoneSearch && (
                        <button 
                          onClick={() => setSafeZoneSearch("")}
                          className="text-zinc-500 hover:text-white absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs cursor-pointer"
                        >
                          ×
                        </button>
                      )}
                    </div>

                    {/* Student List */}
                    <div className="space-y-2.5 text-left">
                      {filteredSZStudents.map((st) => (
                        <div
                          key={st.id}
                          onClick={() => setSelectedSafeZoneStudentId(st.id)}
                          className={`border rounded-2xl p-3.5 cursor-pointer transition-all flex flex-col gap-1.5 ${selectedSafeZoneStudentId === st.id ? 'bg-[#A8D301]/5 border-brand-lime/40 shadow-inner' : 'bg-zinc-900/10 border-zinc-900 hover:bg-zinc-900/30'}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-black text-white">{st.name}</span>
                            <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded font-black uppercase ${st.color}`}>
                              ANSIEDAD: {st.ansiedad}%
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                            <span className="truncate max-w-[180px] text-left">{st.info}</span>
                            <span className="text-zinc-500 shrink-0 font-bold">{st.msgs}</span>
                          </div>
                        </div>
                      ))}
                      {filteredSZStudents.length === 0 && (
                        <div className="text-center py-6 text-zinc-500 font-mono text-xs">
                          Ningún estudiante coincide.
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Consolidate Group Passport Block */}
                  <div className="bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-5 space-y-4 shadow-inner flex-1 text-left">
                    <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-900">
                      <Layers className="w-4 h-4 text-[#A8D301]" />
                      <span className="text-[11px] font-mono text-zinc-400 uppercase font-black tracking-wide">
                        🌐 PASAPORTE GRUPAL CONSOLIDADO
                      </span>
                    </div>

                    <div className="space-y-3 text-left">
                      <div>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold mb-1.5">
                          1. ACTIVIDAD FAVORITA DEL GRUPO
                        </span>
                        
                        <div className="space-y-1.5 text-[10.5px] font-sans text-left">
                          {/* Item 1 */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">Comida/Restaurantes</span>
                              <span className="font-mono text-zinc-400">45%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-[#A8D301] h-full rounded-full w-[45%]" />
                            </div>
                          </div>
                          {/* Item 2 */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">Videojuegos</span>
                              <span className="font-mono text-zinc-400">30%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-cyan-500 h-full rounded-full w-[30%]" />
                            </div>
                          </div>
                          {/* Item 3 */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">Deportes</span>
                              <span className="font-mono text-zinc-400">15%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-purple-500 h-full rounded-full w-[15%]" />
                            </div>
                          </div>
                          {/* Item 4 */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">Viajes</span>
                              <span className="font-mono text-zinc-400">10%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-amber-500 h-full rounded-full w-[10%]" />
                            </div>
                          </div>
                        </div>

                      </div>

                      <div className="pt-2 border-t border-zinc-900">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold mb-1.5">
                          2. RED DE MAYOR IMPACTO
                        </span>
                        
                        <div className="space-y-1.5 text-[10.5px] font-sans text-left">
                          {/* TikTok */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">TikTok</span>
                              <span className="font-mono text-zinc-400">48%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-pink-500 h-full rounded-full w-[48%]" />
                            </div>
                          </div>
                          {/* Instagram */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">Instagram</span>
                              <span className="font-mono text-zinc-400">26%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-[#A8D301] h-full rounded-full w-[26%]" />
                            </div>
                          </div>
                          {/* YouTube */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">YouTube</span>
                              <span className="font-mono text-zinc-400">20%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-red-600 h-full rounded-full w-[20%]" />
                            </div>
                          </div>
                          {/* X/Reddit */}
                          <div className="space-y-0.5">
                            <div className="flex justify-between text-zinc-300">
                              <span className="font-bold">X/Reddit</span>
                              <span className="font-mono text-zinc-400">6%</span>
                            </div>
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-blue-400 h-full rounded-full w-[6%]" />
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

                {/* Right Column: Panel de Auditoría de Ansiedad (65% / lg:col-span-6) */}
                <div className="lg:col-span-6 bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-6 space-y-6 shadow-inner flex flex-col justify-between text-left">
                  
                  {/* Internal Header */}
                  <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                    <div className="text-left">
                      <span className="text-[8px] font-mono text-brand-lime bg-brand-lime/10 border border-brand-lime/20 px-2 py-0.5 rounded uppercase font-black block w-fit mb-1">
                        SEGURIDAD CONSOLIDADA
                      </span>
                      <h4 className="text-base font-black text-white uppercase tracking-tight">
                        {currentSZ.name.toUpperCase()}
                      </h4>
                      <p className="text-[10.5px] text-zinc-400 font-sans mt-0.5">
                        Filtro de confianza personalizado activo con el Tutor Conversacional
                      </p>
                    </div>

                    <div className="bg-zinc-900/80 border border-zinc-850 px-4.5 py-3 rounded-2xl text-right shrink-0">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block mb-0.5">ANSIEDAD LINGÜÍSTICA:</span>
                      <span className={`text-xl font-black font-mono tracking-tight ${currentSZ.ansiedad >= 65 ? 'text-red-500' : 'text-[#A8D301]'}`}>
                        {currentSZ.ansiedad}%
                      </span>
                      <span className="text-[8px] font-mono text-zinc-400 uppercase font-black block mt-0.5">
                        {currentSZ.ansiedad >= 65 ? '🔴 RANGO CRÍTICO' : '🟢 RANGO SEGURO'}
                      </span>
                    </div>
                  </div>

                  {/* Row of Indicators (3 cards) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                    {/* Indicator 1 */}
                    <div className="bg-zinc-900/20 border border-zinc-900 p-4 rounded-2xl space-y-2 text-left">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">
                        NIVEL ESCRITO PERCIBIDO
                      </span>
                      <span className="text-2xl font-black text-white tracking-tight">
                        {currentSZ.escrito}%
                      </span>
                      <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-brand-lime h-full rounded-full" style={{ width: `${currentSZ.escrito}%` }} />
                      </div>
                      <p className="text-[9px] font-sans text-zinc-500 leading-normal">
                        Consistencia y autoconcepto ante el teclado según su pasaporte.
                      </p>
                    </div>

                    {/* Indicator 2 */}
                    <div className="bg-zinc-900/20 border border-zinc-900 p-4 rounded-2xl space-y-2 text-left">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">
                        NIVEL HABLADO PERCIBIDO
                      </span>
                      <span className="text-2xl font-black text-white tracking-tight">
                        {currentSZ.hablado}%
                      </span>
                      <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${currentSZ.hablado}%` }} />
                      </div>
                      <p className="text-[9px] font-sans text-zinc-500 leading-normal">
                        Seguridad autopercibida al comunicarse libre de juicios con la IA.
                      </p>
                    </div>

                    {/* Indicator 3 */}
                    <div className="bg-zinc-900/20 border border-zinc-900 p-4 rounded-2xl space-y-1.5 text-[10.5px] leading-relaxed text-left">
                      <span className="text-[8px] font-mono text-cyan-400 uppercase font-black block mb-0.5">
                        TEMAS CONVERSACIONALES
                      </span>
                      <div className="space-y-0.5 text-zinc-300 text-left">
                        <div>
                          <strong className="text-[9px] font-mono text-zinc-500 uppercase mr-1">HOBBY:</strong> 
                          {currentSZ.hobby}
                        </div>
                        <div>
                          <strong className="text-[9px] font-mono text-zinc-500 uppercase mr-1">RED:</strong> 
                          {currentSZ.red}
                        </div>
                        <div>
                          <strong className="text-[9px] font-mono text-zinc-500 uppercase mr-1">OCIO:</strong> 
                          {currentSZ.ocio}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Weekly Evolution Line Chart */}
                  <div className="bg-zinc-900/10 border border-zinc-900 p-5 rounded-[2rem] space-y-2 shadow-inner text-left">
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">
                          EVOLUCIÓN SEMANAL
                        </span>
                        <h5 className="text-xs font-black uppercase tracking-wider text-zinc-200">
                          RELEVO DE BOTONES DE PÁNICO (TRADUCCIÓN AUXILIAR)
                        </h5>
                      </div>
                      <span className="text-[9px] font-mono text-brand-lime bg-brand-lime/10 border border-brand-lime/20 px-2 py-0.5 rounded font-black uppercase shrink-0">
                        {currentSZ.trend}
                      </span>
                    </div>

                    {/* Plot SVG Graph */}
                    <svg className="w-full h-36 overflow-visible mt-2" viewBox="0 0 400 130">
                      <defs>
                        <linearGradient id="chartGlowSZ" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#A8D301" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#A8D301" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      
                      {/* Grid Lines */}
                      <line x1="0" y1="15" x2="400" y2="15" stroke="#121214" strokeDasharray="3 3" />
                      <line x1="0" y1="50" x2="400" y2="50" stroke="#121214" strokeDasharray="3 3" />
                      <line x1="0" y1="85" x2="400" y2="85" stroke="#121214" strokeDasharray="3 3" />
                      <line x1="0" y1="120" x2="400" y2="120" stroke="#121214" strokeDasharray="3 3" />

                      {/* Area path */}
                      <path
                        d={`M 15 120 L 15 ${120 - (currentSZ.trendValues[0] * 1.05)} L 130 ${120 - (currentSZ.trendValues[1] * 1.05)} L 245 ${120 - (currentSZ.trendValues[2] * 1.05)} L 360 ${120 - (currentSZ.trendValues[3] * 1.05)} L 360 120 Z`}
                        fill="url(#chartGlowSZ)"
                      />

                      {/* Line path */}
                      <path
                        d={`M 15 ${120 - (currentSZ.trendValues[0] * 1.05)} L 130 ${120 - (currentSZ.trendValues[1] * 1.05)} L 245 ${120 - (currentSZ.trendValues[2] * 1.05)} L 360 ${120 - (currentSZ.trendValues[3] * 1.05)}`}
                        fill="none"
                        stroke="#A8D301"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      {/* Circle points */}
                      {currentSZ.trendValues.map((val, idx) => {
                        const cx = idx === 0 ? 15 : idx === 1 ? 130 : idx === 2 ? 245 : 360;
                        const cy = 120 - (val * 1.05);
                        return (
                          <g key={idx} className="cursor-pointer">
                            <circle cx={cx} cy={cy} r="5" fill="#A8D301" stroke="#000" strokeWidth="2" />
                            <circle cx={cx} cy={cy} r="10" fill="#A8D301" fillOpacity="0.15" className="hover:scale-125 transition-transform" />
                            <text x={cx} y={cy - 10} fill="#A8D301" fontSize="9" fontWeight="bold" textAnchor="middle" className="font-mono">
                              {val}%
                            </text>
                          </g>
                        );
                      })}

                      {/* X Axis Labels */}
                      <text x="15" y="130" fill="#52525b" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono">Semana 1</text>
                      <text x="130" y="130" fill="#52525b" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono">Semana 2</text>
                      <text x="245" y="130" fill="#52525b" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono">Semana 3</text>
                      <text x="360" y="130" fill="#52525b" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono">Semana 4</text>
                    </svg>

                    <p className="text-[9px] font-mono text-zinc-500 uppercase leading-normal">
                      *Indica el % de veces por sesión en que el alumno recurrió al botón &quot;Botón de Auxilio (Traducir)&quot; ante las intervenciones del bot conversacional.
                    </p>
                  </div>

                  {/* Playback speed footer */}
                  <div className="bg-zinc-900/30 border border-zinc-900 p-4.5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
                    <div className="space-y-0.5 text-left">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block font-bold leading-none">
                        🎛️ VELOCIDAD DE REPRODUCCIÓN PROMEDIO
                      </span>
                      <p className="text-[9.5px] text-zinc-400 font-sans">
                        Velocidad de audio sintonizada por el alumno en su control deslizable para entrenar la audición.
                      </p>
                    </div>

                    <div className="grid grid-cols-4 gap-2.5 shrink-0 min-w-[280px]">
                      {currentSZ.speeds.map((spd, i) => (
                        <div key={i} className="bg-zinc-950 border border-zinc-900 p-2 rounded-xl text-center flex flex-col gap-0.5">
                          <span className="text-[8px] font-mono text-zinc-500 uppercase">SEM {i+1}</span>
                          <span className="text-xs font-mono font-black text-[#A8D301]">{spd}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- AUDITORÍA DE AVANCES & LIBRO VIRTUAL MAESTRO MODAL (image_92553a.png) --- */}
      <AnimatePresence>
        {isLibroVirtualModalOpen && (
          <div 
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
            onClick={() => setIsLibroVirtualModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
              className="bg-[#05070a]/98 border border-zinc-900 w-full max-w-7xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden my-4 text-white text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow accents */}
              <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-[#A8D301]/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

              {/* Modal Header */}
              <div className="flex flex-col xl:flex-row xl:items-center justify-between border-b border-zinc-900 pb-6 mb-6 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="w-2 h-2 rounded-full bg-[#A8D301] animate-ping" />
                    <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black bg-[#A8D301]/10 px-2.5 py-0.5 rounded border border-[#A8D301]/20">
                      MONITOR DE CLASE VIRTUAL • ADMINISTRATIVO
                    </span>
                    <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold">
                      • TECLINGO SUITE CONECTIVA
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                    AUDITORÍA DE AVANCES & LIBRO VIRTUAL MAESTRO
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 max-w-3xl leading-relaxed">
                    Examine los materiales curriculares de los 6 semestres principales. Supervise síncronamente las respuestas del workbook y portafolios asíncronos ingresados por sus alumnos inscritos.
                  </p>
                </div>
                
                {/* Metrics Header Cards on Right */}
                <div className="flex items-center gap-3 shrink-0 flex-wrap">
                  {/* Metric 1 */}
                  <div className="bg-[#090b0e] border border-zinc-900 rounded-2xl px-5 py-3 text-left shadow-lg">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase font-black block leading-none mb-1 text-zinc-400">PROMEDIO GRUPAL</span>
                    <span className="text-xl font-mono font-black text-[#A8D301]">85 / 100</span>
                  </div>
                  {/* Metric 2 */}
                  <div className="bg-[#090b0e] border border-zinc-900 rounded-2xl px-5 py-3 text-left shadow-lg">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase font-black block leading-none mb-1 text-zinc-400">ALUMNOS ACTIVOS</span>
                    <span className="text-xl font-mono font-black text-white">3 Registrados</span>
                  </div>
                  {/* Metric 3 */}
                  <div className="bg-[#090b0e] border border-zinc-900 rounded-2xl px-5 py-3 text-left shadow-lg">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase font-black block leading-none mb-1 text-zinc-400">MALLA CURRICULAR</span>
                    <span className="text-xl font-mono font-black text-cyan-400">18 Semanas</span>
                  </div>

                  {/* Close button */}
                  <button 
                    onClick={() => setIsLibroVirtualModalOpen(false)}
                    className="text-zinc-500 hover:text-white transition-all text-xs font-mono uppercase tracking-wider bg-zinc-900/40 hover:bg-zinc-900 px-4 py-5 rounded-2xl border border-zinc-800 cursor-pointer h-full self-stretch flex items-center justify-center"
                  >
                    Cerrar ×
                  </button>
                </div>
              </div>

              {/* Filtros de Audiencia Row */}
              <div className="bg-[#0a0d12] border border-zinc-900 p-4 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-lime/10 border border-[#A8D301]/20 flex items-center justify-center text-[#A8D301]">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase font-black block leading-none">Filtro de Audiencia Escolar</span>
                    <p className="text-[11px] text-zinc-300 font-sans">
                      Visualizando avances del alumno: <span className="text-[#A8D301] font-bold">
                        {libroStudentId === "STU-001" ? "José Robert Garza" : libroStudentId === "STU-002" ? "Carlos Mendoza" : "Ana Maria Silva"}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Student Selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Alumno:</span>
                    <select 
                      value={libroStudentId}
                      onChange={(e) => setLibroStudentId(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs font-black text-zinc-350 focus:outline-none focus:border-brand-lime font-sans cursor-pointer shadow-inner"
                    >
                      <option value="STU-001">José Robert Garza (ST-01) - Mod. 12/18</option>
                      <option value="STU-002">Carlos Mendoza (ST-02) - Mod. 15/18</option>
                      <option value="STU-003">Ana Maria Silva (ST-03) - Mod. 18/18</option>
                    </select>
                  </div>

                  {/* Week Selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Fin de Estudio:</span>
                    <select 
                      value={libroWeek}
                      onChange={(e) => setLibroWeek(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs font-black text-zinc-350 focus:outline-none focus:border-brand-lime font-sans cursor-pointer shadow-inner"
                    >
                      <option value="S01">Semana 01 - Personal Profiles</option>
                      <option value="S02">Semana 02 - Workplace Dialogues</option>
                      <option value="S03">Semana 03 - Technical Systems</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Main Content Split: Book vs Student Answers */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* LEFT COLUMN: El Libro Digital (60% width -> col-span-7) */}
                <div className="lg:col-span-7 bg-zinc-950/60 border border-zinc-900 rounded-[2.5rem] p-5 md:p-6 shadow-inner flex flex-col justify-between">
                  {/* Virtual Book Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-900 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-500 text-zinc-950 font-mono text-[9px] px-2.5 py-1 rounded-md font-black uppercase shrink-0">
                        MYBOOK
                      </span>
                      <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">
                        Vista Instructor • Unidad 1: Personal Profiles
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="p-1 bg-zinc-900 border border-zinc-800 rounded-md text-zinc-500 hover:text-white transition-all text-xs">
                        &lt;
                      </button>
                      <span className="text-[10px] font-mono text-zinc-400">001 / 18</span>
                      <button className="p-1 bg-zinc-900 border border-zinc-800 rounded-md text-zinc-500 hover:text-white transition-all text-xs">
                        &gt;
                      </button>
                    </div>
                  </div>

                  {/* Printed Book Simulation Page */}
                  <div className="bg-white text-zinc-900 p-6 md:p-8 rounded-2xl shadow-2xl border border-zinc-200 flex-1 flex flex-col justify-between text-left">
                    <div>
                      {/* Top Tiny Brand Bar */}
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-3 mb-5">
                        <span className="text-[8px] font-mono tracking-widest text-[#a1a1aa] uppercase font-black">
                          TECLINGO ACADEMIC LIBRARY PROJECT
                        </span>
                        <span className="text-[8px] font-mono text-zinc-400 uppercase font-black">
                          PÁG. 12
                        </span>
                      </div>

                      {/* Unit Badge */}
                      <div>
                        <span className="bg-emerald-100 text-emerald-800 text-[9px] font-mono font-black px-2.5 py-1 rounded border border-emerald-200 uppercase">
                          UNIT 1 • PERSONAL PROFILES
                        </span>
                      </div>

                      {/* Header block */}
                      <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase mt-4 tracking-wider">
                        SEMANA 01 • ACADEMIC MATERIAL
                      </p>
                      <h4 className="text-xl md:text-2xl font-black tracking-tight text-zinc-950 mt-1 mb-5">
                        SALUDOS, PRESENTACIONES PERSONALES Y CORTESÍA BÁSICA
                      </h4>

                      {/* Grammar Criterion */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-brand-green bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase font-bold">
                            🔑 GRAMMAR & VOCABULARY CRITERIA:
                          </span>
                        </div>
                        <h5 className="text-xs font-black text-zinc-800 uppercase tracking-wide">
                          THE MANDATORY SUBJECT PRONOUNS (SUJETO OBLIGATORIO)
                        </h5>

                        {/* Structural Table */}
                        <div className="overflow-hidden border border-zinc-200 rounded-xl mt-3">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-zinc-50 border-b border-zinc-200 text-[10px] font-mono text-zinc-500 uppercase">
                                <th className="p-3 font-bold border-r border-zinc-200">SUBJECT PRONOUN</th>
                                <th className="p-3 font-bold border-r border-zinc-200">VERBO BE (SIMPLE)</th>
                                <th className="p-3 font-bold">EXAMPLE CIVTAS</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 text-zinc-800 font-sans">
                              <tr>
                                <td className="p-3 font-mono font-bold bg-zinc-50/50 border-r border-zinc-200">I</td>
                                <td className="p-3 font-mono border-r border-zinc-200">am</td>
                                <td className="p-3 italic">I am a support engineer.</td>
                              </tr>
                              <tr>
                                <td className="p-3 font-mono font-bold bg-zinc-50/50 border-r border-zinc-200">You</td>
                                <td className="p-3 font-mono border-r border-zinc-200">are</td>
                                <td className="p-3 italic">You are ready for TOEFL.</td>
                              </tr>
                              <tr>
                                <td className="p-3 font-mono font-bold bg-zinc-50/50 border-r border-zinc-200">He / She / It</td>
                                <td className="p-3 font-mono border-r border-zinc-200">is</td>
                                <td className="p-3 italic">It is bound to port 3000.</td>
                              </tr>
                              <tr>
                                <td className="p-3 font-mono font-bold bg-zinc-50/50 border-r border-zinc-200">We / They</td>
                                <td className="p-3 font-mono border-r border-zinc-200">are</td>
                                <td className="p-3 italic">They are from Monterrey.</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {/* Rules */}
                        <div className="space-y-2 text-xs text-zinc-600 font-sans pt-3 leading-relaxed">
                          <p>
                            <span className="font-bold text-zinc-900">• Regla Base:</span> En inglés, a diferencia del español, <span className="font-bold text-red-600">NUNCA</span> se omite el pronombre sujeto. "Es un ingeniero" se traduce obligatoriamente como <span className="font-mono bg-zinc-100 px-1 py-0.5 rounded text-zinc-800">"He/She is an engineer"</span>.
                          </p>
                          <p>
                            <span className="font-bold text-zinc-900">• El pronombre 'it':</span> es vital para sistemas informáticos, servidores y estados operativos de error.
                          </p>
                          <p>
                            <span className="font-bold text-zinc-900">• Fórmulas de Cortesía:</span> Complementa las interacciones con <span className="italic">"Nice to meet you"</span>, <span className="italic">"Good morning"</span> y formas formales.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Alert/Highlight Box */}
                    <div className="space-y-4 mt-6">
                      <div className="border-l-4 border-amber-500 bg-amber-50/70 p-4 rounded-r-xl">
                        <span className="text-[10px] font-mono text-amber-800 font-black uppercase tracking-wider block mb-1">
                          TOEFL Prep Tips
                        </span>
                        <p className="text-[11px] text-amber-900 leading-relaxed font-sans font-medium">
                          <strong>TOEFL iBT Key:</strong> En la sección de <em>Structure & Written Expression</em>, los reactivos suelen incluir el error omitiendo el sujeto "it" antes de verbos meteorológicos o de estado. Recuerda siempre verificar su presencia.
                        </p>
                      </div>

                      {/* KPI indicator */}
                      <div className="border border-emerald-300 bg-emerald-50/80 p-3.5 rounded-xl text-[9.5px] font-mono font-black text-emerald-800 flex items-center gap-2 shadow-sm uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping shrink-0" />
                        <span>INDICADOR KPI: TARJETA DE CONTACTO PERSONAL ESCRITA Y AUDIO DE PRESENTACIÓN DE 1 MIN.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Respuestas del Alumno y Calificación (40% width -> col-span-5) */}
                <div className="lg:col-span-5 bg-zinc-950/60 border border-zinc-900 rounded-[2.5rem] p-5 md:p-6 flex flex-col justify-between space-y-6">
                  
                  {/* Section Title */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                      <h4 className="text-xs font-black uppercase tracking-wider text-zinc-400">RESPUESTAS DEL ALUMNO</h4>
                      <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded uppercase">PORTAFOLIO EN LÍNEA</span>
                    </div>

                    {/* Alumno Sub-Tarjeta */}
                    <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-4.5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-[#A8D301]/10 border border-[#A8D301]/20 flex items-center justify-center text-[#A8D301] font-black font-mono text-sm shadow-inner">
                          {libroStudentId === "STU-001" ? "JR" : libroStudentId === "STU-002" ? "CM" : "AS"}
                        </div>
                        <div className="space-y-0.5 text-left">
                          <h5 className="text-xs font-black text-white uppercase tracking-wide">
                            {libroStudentId === "STU-001" ? "José Robert Garza" : libroStudentId === "STU-002" ? "Carlos Mendoza" : "Ana Maria Silva"}
                          </h5>
                          <span className="text-[10px] font-mono text-zinc-500 block leading-none">
                            ID: {libroStudentId === "STU-001" ? "ST-01" : libroStudentId === "STU-002" ? "ST-02" : "ST-03"} • Progreso {libroStudentId === "STU-001" ? "12/18" : libroStudentId === "STU-002" ? "15/18" : "18/18"}
                          </span>
                        </div>
                      </div>

                      <span className="text-[9px] font-mono text-brand-lime bg-brand-lime/10 border border-brand-lime/30 px-2.5 py-1 rounded-full font-black uppercase">
                        Active
                      </span>
                    </div>

                    {/* Tab Selection */}
                    <div className="grid grid-cols-2 gap-2 bg-zinc-950 p-1 rounded-xl border border-zinc-900">
                      <button className="bg-zinc-900 text-white text-[10px] font-black uppercase py-2 rounded-lg border border-[#A8D301]/30 shadow-md shadow-[#A8D301]/5 tracking-wider">
                        CLASSWORK
                      </button>
                      <button className="text-zinc-500 hover:text-white text-[10px] font-black uppercase py-2 rounded-lg tracking-wider transition-all">
                        WORKBOOK / KPI
                      </button>
                    </div>

                    {/* Deliverables Panel */}
                    <div className="border border-brand-lime/30 bg-[#07090c] p-4.5 rounded-3xl space-y-4 shadow-inner text-left">
                      <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                        <span className="text-[9px] font-mono text-zinc-400 uppercase font-black tracking-wide">SEMANA 1 DEL WORKBOOK</span>
                        <span className="text-[8.5px] font-mono text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/20 font-black uppercase">ENTREGADO</span>
                      </div>

                      <div className="bg-brand-lime/10 text-brand-lime text-[9px] font-mono font-black px-2.5 py-1 rounded border border-brand-lime/20 w-fit uppercase">
                        [ ENTREGA APROBADA - EXCELENTE ]
                      </div>

                      {/* Work Items */}
                      <div className="space-y-3.5 max-h-[260px] overflow-y-auto pr-1">
                        
                        {/* Item 1 */}
                        <div className="space-y-1.5">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase block font-black leading-none">SUJETO OBLIGATORIO - EJERCICIO PRÁCTICO (ERROR-CHECK)</span>
                          <div className="bg-zinc-950 border border-zinc-900 p-2.5 rounded-xl font-mono text-xs text-brand-lime font-bold">
                            "{libroStudentId === "STU-001" ? "It is a beautiful day today in greenfield." : libroStudentId === "STU-002" ? "It is a sunny morning here." : "It is essential to declare environment variables."}"
                          </div>
                        </div>

                        {/* Item 2 */}
                        <div className="space-y-1.5">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase block font-black leading-none">FORMULARIO DE CONTACTO DEL ALUMNO (INPUT-DOUBLE)</span>
                          <div className="bg-zinc-950 border border-zinc-900 p-2.5 rounded-xl font-sans text-xs text-zinc-300">
                            {libroStudentId === "STU-001" ? "My name is José Garza" : libroStudentId === "STU-002" ? "My name is Carlos Mendoza" : "My name is Ana Maria Silva"}
                          </div>
                        </div>

                        {/* Item 3: Interactive simulated audio */}
                        <div className="space-y-1.5">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase block font-black leading-none">
                            AUDIO DE PRESENTACIÓN DE 30 SEG [ Bridge Accent Match: {libroStudentId === "STU-001" ? "92%" : libroStudentId === "STU-002" ? "86%" : "98%"} ]
                          </span>
                          <div className="bg-zinc-950 border border-zinc-900 p-3 rounded-2xl flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setLibroAudioPlaying(!libroAudioPlaying)}
                              className="w-8 h-8 rounded-full bg-brand-lime hover:bg-[#28E101] text-zinc-950 flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-lg shadow-brand-lime/20 animate-pulse"
                            >
                              {libroAudioPlaying ? (
                                <Pause className="w-4 h-4 fill-current text-zinc-950" />
                              ) : (
                                <Play className="w-4 h-4 fill-current text-zinc-950 ml-0.5" />
                              )}
                            </button>

                            <div className="flex-1 space-y-1">
                              <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden relative">
                                <div 
                                  className="h-full bg-brand-lime rounded-full transition-all duration-300"
                                  style={{ width: `${libroAudioProgress}%` }}
                                />
                              </div>
                              <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500">
                                <span>0:{libroAudioProgress < 10 ? '0' + libroAudioProgress : libroAudioProgress} / 1:00</span>
                                <span>Native Codec</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Item 4 */}
                        <div className="space-y-1.5">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase block font-black leading-none">GLOSARIO DE SALUDOS Y CORTESÍA (GLOSSARY)</span>
                          <div className="bg-zinc-950 border border-zinc-900 p-2.5 rounded-xl font-sans text-xs text-zinc-300">
                            {libroStudentId === "STU-001" ? "Good morning, Hello, Good afternoon" : libroStudentId === "STU-002" ? "Hi, Hello, Good evening" : "Greetings, Good morning, Welcome"}
                          </div>
                        </div>

                        {/* Item 5 */}
                        <div className="space-y-1.5">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase block font-black leading-none">SIMULACIÓN DE DIÁLOGO DE RESPUESTA (DIALOGUE)</span>
                          <div className="bg-zinc-950 border border-zinc-900 p-2.5 rounded-xl font-sans text-xs text-zinc-300">
                            {libroStudentId === "STU-001" ? "I am from Mexico and I speak Spanish and English." : libroStudentId === "STU-002" ? "I live in Monterrey and work in IT support." : "We are developing scalable React systems."}
                          </div>
                        </div>

                        {/* Item 6 */}
                        <div className="space-y-1.5">
                          <span className="text-[8.5px] font-mono text-zinc-500 uppercase block font-black leading-none">REDACCIÓN: MI PERFIL PERSONAL (TEXTAREA)</span>
                          <div className="bg-zinc-950 border border-zinc-900 p-2.5 rounded-xl font-sans text-xs text-zinc-300 italic leading-relaxed">
                            "{libroStudentId === "STU-001" ? "Hello everyone, my name is Jose, I am 22 and I want to improve my formal writing skills in english. Nice to meet you all!" : libroStudentId === "STU-002" ? "I am learning English to boost my tech career. Practicing vocabulary everyday." : "Dear team, this is my final report. I reviewed all criteria."}"
                          </div>
                        </div>

                      </div>

                      {/* Footer archived grade */}
                      <div className="flex justify-between items-center pt-2.5 border-t border-zinc-900 text-xs">
                        <span className="text-zinc-500 font-mono text-[10px] uppercase font-bold">Calificación Sincronizada:</span>
                        <span className="text-[10px] font-mono text-brand-lime bg-brand-lime/10 px-2.5 py-0.5 rounded border border-brand-lime/20 font-black">
                          {libroScore} / 100
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM GRADING AND FEEDBACK CONTROLS */}
                  <div className="bg-zinc-900/20 border border-zinc-900 p-4.5 rounded-3xl space-y-4">
                    <h5 className="text-[10px] font-mono text-[#A8D301] uppercase font-black block tracking-widest border-b border-zinc-900 pb-2">
                      ✍️ RETROALIMENTACIÓN ACADÉMICA
                    </h5>

                    {/* Numeric Score control display */}
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-bold text-zinc-300 font-sans">Calificar Entrega (0 - 100):</span>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          type="button"
                          onClick={() => setLibroScore(prev => Math.max(0, prev - 1))}
                          className="w-7 h-7 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white font-black text-xs cursor-pointer flex items-center justify-center transition-all"
                        >
                          -
                        </button>
                        <input 
                          type="number"
                          min="0"
                          max="100"
                          value={libroScore}
                          onChange={(e) => setLibroScore(Math.min(100, Math.max(0, Number(e.target.value))))}
                          className="w-16 bg-zinc-950 border border-zinc-800 focus:border-brand-lime rounded-xl px-2 py-1 text-center font-mono font-black text-xs text-brand-lime shadow-inner"
                        />
                        <button 
                          type="button"
                          onClick={() => setLibroScore(prev => Math.min(100, prev + 1))}
                          className="w-7 h-7 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white font-black text-xs cursor-pointer flex items-center justify-center transition-all"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Feedback comment */}
                    <div className="space-y-1.5 text-left">
                      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 uppercase font-bold">
                        <span>Anotaciones del Director / Instructor:</span>
                        <span className="text-zinc-600 font-normal">Modificable</span>
                      </div>
                      <div className="relative">
                        <textarea
                          rows={2}
                          value={libroFeedback}
                          onChange={(e) => setLibroFeedback(e.target.value)}
                          placeholder="Escriba la retroalimentación oficial de la auditoría..."
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-brand-lime rounded-xl p-3 pr-8 font-sans text-xs text-zinc-300 focus:outline-none resize-none shadow-inner"
                        />
                        <div className="absolute right-2.5 bottom-3.5 text-zinc-500">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Hash official encrypted code */}
                    <div className="text-left bg-black/40 border border-zinc-900 p-2 rounded-xl text-[8px] font-mono text-zinc-500 select-all truncate uppercase">
                      <strong>CONTROL OFICIAL CIPV ENCRIPTADO:</strong> {libroStudentId === "STU-001" ? "CIPV_Tx_8v17_01_A1_GFCURF" : libroStudentId === "STU-002" ? "CIPV_Tx_9w24_02_A2_BCKDLF" : "CIPV_Tx_7z11_03_B2_ZXVYWE"}
                    </div>

                    {/* Big Action button */}
                    <button
                      type="button"
                      onClick={() => {
                        // Sincronizar de forma interactiva con los datos de defaultStudents
                        const matched = defaultStudents.find(s => s.studentId === (libroStudentId === "STU-001" ? "ST-01" : libroStudentId === "STU-002" ? "ST-02" : "ST-03"));
                        if (matched) {
                          matched.classworkScore = libroScore;
                          matched.feedback = libroFeedback;
                        }
                        setIsLibroVirtualModalOpen(false);
                        setSavedToastMsg("💾 Auditoría Guardada Oficialmente con Éxito. Sincronizado en tiempo real con Planeación Semanal y Evaluaciones de IA.");
                      }}
                      className="w-full bg-brand-lime hover:bg-[#28E101] text-zinc-950 font-black text-xs uppercase tracking-wider py-3.5 rounded-2xl transition-all cursor-pointer shadow-lg shadow-brand-lime/20 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4 fill-current text-zinc-950" viewBox="0 0 24 24">
                        <path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
                      </svg>
                      <span>GUARDAR AUDITORÍA OFICIAL</span>
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ACTIVIDAD DE MIS GRUPOS - BUSINESS INTELLIGENCE ENGINE V.2.0 */}
      <AnimatePresence>
        {isActividadGruposModalOpen && (
          <div 
            className="fixed inset-0 bg-zinc-950/95 backdrop-blur-xl z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto font-sans"
            onClick={() => setIsActividadGruposModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="bg-[#0b0c0d] border border-zinc-800/80 w-full max-w-7xl rounded-[2rem] p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden my-4 text-white text-left flex flex-col gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background gradient flares */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-lime/5 rounded-full blur-[140px] pointer-events-none" />

              {/* Header section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-800/60 pb-6 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-brand-lime animate-pulse shadow-[0_0_12px_#A8D301]" />
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-wider text-white uppercase font-sans">
                      ACTIVIDAD DE MIS GRUPOS
                    </h2>
                  </div>
                  <span className="text-xs md:text-sm font-black font-mono tracking-widest text-[#A8D301] bg-[#A8D301]/10 px-3 py-1 rounded-full w-fit">
                    BUSINESS INTELLIGENCE ENGINE V.2.0
                  </span>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  {/* Selector desplegable */}
                  <div className="relative">
                    <select
                      value={biGroupFilter}
                      onChange={(e) => setBiGroupFilter(e.target.value)}
                      className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-bold rounded-xl px-4 py-2.5 pr-8 appearance-none focus:outline-none focus:border-brand-lime transition-all cursor-pointer"
                    >
                      <option value="all">🟢 TODOS LOS GRUPOS (GLOBAL)</option>
                      <option value="g1">📘 GRUPO A1-104 (BASIC)</option>
                      <option value="g2">📙 GRUPO B2-201 (INTERMEDIATE)</option>
                      <option value="g3">📕 GRUPO C1-305 (ADVANCED)</option>
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-zinc-400">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                      </svg>
                    </div>
                  </div>

                  {/* Barra de búsqueda */}
                  <div className="relative w-full md:w-64">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      placeholder="BUSCAR ALUMNO..."
                      value={biSearchText}
                      onChange={(e) => setBiSearchText(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 text-zinc-300 placeholder-zinc-500 text-xs font-bold rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-brand-lime transition-all"
                    />
                  </div>

                  {/* Close button */}
                  <button
                    onClick={() => setIsActividadGruposModalOpen(false)}
                    className="p-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer"
                    title="Cerrar Panel BI"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto max-h-[calc(80vh-140px)] pr-2">
                
                {/* 1. MASTER SKILL MATRIX (65% width on lg => col-span-8) */}
                <div className="lg:col-span-8 bg-[#121315] border border-zinc-800/60 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-brand-lime/2 rounded-full blur-[40px] pointer-events-none" />
                  
                  <div>
                    <div className="flex items-center gap-2.5 border-b border-zinc-800/40 pb-4 mb-5">
                      <Layers className="w-5 h-5 text-brand-lime" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
                        MASTER SKILL MATRIX
                      </h3>
                    </div>

                    <div className="space-y-5">
                      {/* SPEAKING */}
                      <div>
                        <div className="flex justify-between items-center mb-1 text-xs font-bold tracking-wide">
                          <div className="flex items-center gap-2">
                            <span className="text-white">SPEAKING</span>
                            <span className="text-[10px] bg-[#A8D301]/10 text-brand-lime px-2 py-0.5 rounded-full font-mono">
                              +12%
                            </span>
                          </div>
                          <span className="text-zinc-300">65%</span>
                        </div>
                        <div className="w-full bg-zinc-900/80 rounded-full h-3 overflow-hidden border border-zinc-800/30">
                          <div 
                            className="h-full bg-gradient-to-r from-yellow-400 to-[#A8D301] rounded-full transition-all duration-1000"
                            style={{ width: '65%' }}
                          />
                        </div>
                      </div>

                      {/* LISTENING */}
                      <div>
                        <div className="flex justify-between items-center mb-1 text-xs font-bold tracking-wide">
                          <div className="flex items-center gap-2">
                            <span className="text-white">LISTENING</span>
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-mono">
                              +5%
                            </span>
                          </div>
                          <span className="text-zinc-300">82%</span>
                        </div>
                        <div className="w-full bg-zinc-900/80 rounded-full h-3 overflow-hidden border border-zinc-800/30">
                          <div 
                            className="h-full bg-[#10b981] rounded-full transition-all duration-1000"
                            style={{ width: '82%' }}
                          />
                        </div>
                      </div>

                      {/* READING */}
                      <div>
                        <div className="flex justify-between items-center mb-1 text-xs font-bold tracking-wide">
                          <div className="flex items-center gap-2">
                            <span className="text-white">READING</span>
                            <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full font-mono">
                              +0%
                            </span>
                          </div>
                          <span className="text-zinc-300">74%</span>
                        </div>
                        <div className="w-full bg-zinc-900/80 rounded-full h-3 overflow-hidden border border-zinc-800/30">
                          <div 
                            className="h-full bg-[#06b6d4] rounded-full transition-all duration-1000"
                            style={{ width: '74%' }}
                          />
                        </div>
                      </div>

                      {/* WRITING */}
                      <div>
                        <div className="flex justify-between items-center mb-1 text-xs font-bold tracking-wide">
                          <div className="flex items-center gap-2">
                            <span className="text-white">WRITING</span>
                            <span className="text-[10px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded-full font-mono">
                              -2%
                            </span>
                          </div>
                          <span className="text-zinc-300">58%</span>
                        </div>
                        <div className="w-full bg-zinc-900/80 rounded-full h-3 overflow-hidden border border-zinc-800/30">
                          <div 
                            className="h-full bg-[#f97316] rounded-full transition-all duration-1000"
                            style={{ width: '58%' }}
                          />
                        </div>
                      </div>

                      {/* GRAMMAR */}
                      <div>
                        <div className="flex justify-between items-center mb-1 text-xs font-bold tracking-wide">
                          <div className="flex items-center gap-2">
                            <span className="text-white">GRAMMAR</span>
                            <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full font-mono">
                              +15%
                            </span>
                          </div>
                          <span className="text-zinc-300">71%</span>
                        </div>
                        <div className="w-full bg-zinc-900/80 rounded-full h-3 overflow-hidden border border-zinc-800/30">
                          <div 
                            className="h-full bg-[#a855f7] rounded-full transition-all duration-1000"
                            style={{ width: '71%' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-8 pt-4 border-t border-zinc-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#A8D301]/10 flex items-center justify-center text-brand-lime">
                        <Trophy className="w-5 h-5 text-brand-lime" />
                      </div>
                      <div>
                        <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                          PUNTAJE PROMEDIO
                        </div>
                        <div className="text-sm font-black text-white font-mono uppercase tracking-wide">
                          70.4 ADVANCED
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setSavedToastMsg("📊 Reporte Detallado Descargado con Éxito. Contiene las métricas integrales de todos los grupos.")}
                      className="text-xs font-bold text-brand-lime hover:text-white transition-all underline tracking-wide uppercase font-mono cursor-pointer bg-transparent border-none outline-none"
                    >
                      VER REPORTE DETALLADO
                    </button>
                  </div>
                </div>

                {/* 2. AI TOOL IMPACT (35% width on lg => col-span-4) */}
                <div className="lg:col-span-4 bg-[#121315] border border-zinc-800/60 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/2 rounded-full blur-[40px] pointer-events-none" />
                  
                  <div>
                    <div className="flex items-center gap-2.5 border-b border-zinc-800/40 pb-4 mb-4">
                      <Brain className="w-5 h-5 text-brand-lime animate-pulse" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
                        AI TOOL IMPACT
                      </h3>
                    </div>

                    {/* Donut Chart SVG */}
                    <div className="flex justify-center my-4 relative">
                      <svg width="180" height="180" viewBox="0 0 100 100" className="transform -rotate-90">
                        {/* THE BRIDGE: 35% => strokeDasharray="35 65" strokeDashoffset="0" color: #A8D301 */}
                        <circle
                          cx="50"
                          cy="50"
                          r="35"
                          fill="transparent"
                          stroke="#A8D301"
                          strokeWidth="10"
                          strokeDasharray="35 65"
                          strokeDashoffset="0"
                          className="hover:stroke-[12] transition-all cursor-pointer duration-300"
                          onMouseEnter={() => setBiHoveredTool("THE BRIDGE")}
                          onMouseLeave={() => setBiHoveredTool(null)}
                        />
                        {/* AR PORTAL: 25% => strokeDasharray="25 75" strokeDashoffset="-35" color: #06b6d4 */}
                        <circle
                          cx="50"
                          cy="50"
                          r="35"
                          fill="transparent"
                          stroke="#06b6d4"
                          strokeWidth="10"
                          strokeDasharray="25 75"
                          strokeDashoffset="-35"
                          className="hover:stroke-[12] transition-all cursor-pointer duration-300"
                          onMouseEnter={() => setBiHoveredTool("AR PORTAL")}
                          onMouseLeave={() => setBiHoveredTool(null)}
                        />
                        {/* AI TUTOR: 20% => strokeDasharray="20 80" strokeDashoffset="-60" color: #10b981 */}
                        <circle
                          cx="50"
                          cy="50"
                          r="35"
                          fill="transparent"
                          stroke="#10b981"
                          strokeWidth="10"
                          strokeDasharray="20 80"
                          strokeDashoffset="-60"
                          className="hover:stroke-[12] transition-all cursor-pointer duration-300"
                          onMouseEnter={() => setBiHoveredTool("AI TUTOR")}
                          onMouseLeave={() => setBiHoveredTool(null)}
                        />
                        {/* LISTENING LAB: 15% => strokeDasharray="15 85" strokeDashoffset="-80" color: #f97316 */}
                        <circle
                          cx="50"
                          cy="50"
                          r="35"
                          fill="transparent"
                          stroke="#f97316"
                          strokeWidth="10"
                          strokeDasharray="15 85"
                          strokeDashoffset="-80"
                          className="hover:stroke-[12] transition-all cursor-pointer duration-300"
                          onMouseEnter={() => setBiHoveredTool("LISTENING LAB")}
                          onMouseLeave={() => setBiHoveredTool(null)}
                        />
                        {/* GRAMMAR FIXER: 5% => strokeDasharray="5 95" strokeDashoffset="-95" color: #a855f7 */}
                        <circle
                          cx="50"
                          cy="50"
                          r="35"
                          fill="transparent"
                          stroke="#a855f7"
                          strokeWidth="10"
                          strokeDasharray="5 95"
                          strokeDashoffset="-95"
                          className="hover:stroke-[12] transition-all cursor-pointer duration-300"
                          onMouseEnter={() => setBiHoveredTool("GRAMMAR FIXER")}
                          onMouseLeave={() => setBiHoveredTool(null)}
                        />
                      </svg>
                      
                      {/* Tooltip center */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">
                          {biHoveredTool ? biHoveredTool : 'IA GLOBAL'}
                        </span>
                        <span className="text-xl font-extrabold text-white">
                          {biHoveredTool === "THE BRIDGE" ? "35%" :
                           biHoveredTool === "AR PORTAL" ? "25%" :
                           biHoveredTool === "AI TUTOR" ? "20%" :
                           biHoveredTool === "LISTENING LAB" ? "15%" :
                           biHoveredTool === "GRAMMAR FIXER" ? "5%" : "100%"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet legend */}
                  <div className="mt-4 space-y-2.5 border-t border-zinc-800/40 pt-4 text-xs font-semibold tracking-wide">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#A8D301]" />
                        <span className="text-zinc-400">THE BRIDGE</span>
                      </div>
                      <span className="font-mono text-zinc-200">35%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" />
                        <span className="text-zinc-400">AR PORTAL</span>
                      </div>
                      <span className="font-mono text-zinc-200">25%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                        <span className="text-zinc-400">AI TUTOR</span>
                      </div>
                      <span className="font-mono text-zinc-200">20%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#f97316]" />
                        <span className="text-zinc-400">LISTENING LAB</span>
                      </div>
                      <span className="font-mono text-zinc-200">15%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7]" />
                        <span className="text-zinc-400">GRAMMAR FIXER</span>
                      </div>
                      <span className="font-mono text-zinc-200">5%</span>
                    </div>
                  </div>
                </div>

                {/* 3. LEARNING CURVE EVOLUTION (65% width on lg => col-span-8) */}
                <div className="lg:col-span-8 bg-[#121315] border border-zinc-800/60 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/2 rounded-full blur-[40px] pointer-events-none" />
                  
                  <div>
                    <div className="flex items-center gap-2.5 border-b border-zinc-800/40 pb-4 mb-5">
                      <Activity className="w-5 h-5 text-brand-lime" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
                        LEARNING CURVE EVOLUTION
                      </h3>
                    </div>

                    {/* SVG Curve Line Graph with gradients */}
                    <div className="relative w-full h-56 mt-4">
                      {/* Grid background lines */}
                      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                        <div className="w-full border-t border-dashed border-zinc-700 h-0" />
                        <div className="w-full border-t border-dashed border-zinc-700 h-0" />
                        <div className="w-full border-t border-dashed border-zinc-700 h-0" />
                        <div className="w-full border-t border-dashed border-zinc-700 h-0" />
                        <div className="w-full border-t border-dashed border-zinc-700 h-0" />
                      </div>

                      {/* Legend scale values Y-axis */}
                      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[8px] font-mono font-bold text-zinc-600 pointer-events-none pl-1 py-1">
                        <span>100</span>
                        <span>75</span>
                        <span>50</span>
                        <span>25</span>
                        <span>0</span>
                      </div>

                      {/* SVG graph */}
                      <svg viewBox="0 0 700 200" width="100%" height="100%" preserveAspectRatio="none" className="overflow-visible">
                        <defs>
                          {/* Linear Gradient for purple curve underfill */}
                          <linearGradient id="purpleGlow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>

                        {/* Spline Path */}
                        <path
                          d="M 40,172 C 85,163 85,154 130,154 C 175,154 175,127 220,127 C 265,127 265,132 310,132 C 355,132 355,96 400,96 C 445,96 445,76 490,76 C 535,76 535,60 580,60 C 625,60 625,42 670,42"
                          fill="none"
                          stroke="#a855f7"
                          strokeWidth="3"
                          className="drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                        />
                        
                        {/* Area path for purple gradient */}
                        <path
                          d="M 40,172 C 85,163 85,154 130,154 C 175,154 175,127 220,127 C 265,127 265,132 310,132 C 355,132 355,96 400,96 C 445,96 445,76 490,76 C 535,76 535,60 580,60 C 625,60 625,42 670,42 L 670,190 L 40,190 Z"
                          fill="url(#purpleGlow)"
                        />

                        {/* Glowing points & interactives */}
                        {[
                          { x: 40, y: 172, label: "W1", progress: "10%" },
                          { x: 130, y: 154, label: "W2", progress: "20%" },
                          { x: 220, y: 127, label: "W3", progress: "35%" },
                          { x: 310, y: 132, label: "W4", progress: "32%" },
                          { x: 400, y: 96, label: "W5", progress: "52%" },
                          { x: 490, y: 76, label: "W6", progress: "63%" },
                          { x: 580, y: 60, label: "W7", progress: "72%" },
                          { x: 670, y: 42, label: "W8", progress: "82%" },
                        ].map((pt, i) => (
                          <g key={i}>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={biHoveredWeek === i ? 6 : 4}
                              fill="#121315"
                              stroke="#a855f7"
                              strokeWidth="2"
                              className="transition-all cursor-pointer hover:stroke-brand-lime"
                              onMouseEnter={() => setBiHoveredWeek(i)}
                              onMouseLeave={() => setBiHoveredWeek(null)}
                            />
                            {biHoveredWeek === i && (
                              <g>
                                <rect
                                  x={pt.x - 25}
                                  y={pt.y - 35}
                                  width="50"
                                  height="20"
                                  rx="5"
                                  fill="#1e1b4b"
                                  stroke="#a855f7"
                                  strokeWidth="1"
                                />
                                <text
                                  x={pt.x}
                                  y={pt.y - 22}
                                  textAnchor="middle"
                                  fill="#fff"
                                  fontSize="9px"
                                  fontWeight="bold"
                                >
                                  {pt.progress}
                                </text>
                              </g>
                            )}
                          </g>
                        ))}
                      </svg>
                    </div>

                    {/* Week labels on X axis */}
                    <div className="flex justify-between text-[10px] font-mono font-extrabold text-zinc-500 px-[40px] mt-2">
                      <span>W1</span>
                      <span>W2</span>
                      <span>W3</span>
                      <span>W4</span>
                      <span>W5</span>
                      <span>W6</span>
                      <span>W7</span>
                      <span>W8</span>
                    </div>
                  </div>
                </div>

                {/* 4. CERTIFICACION Y NOTIFICACIONES DE DATA CLOUD (35% width on lg => col-span-4) */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  
                  {/* Sub-tarjeta 1: Certification Readiness */}
                  <div className="bg-[#121315] border border-zinc-800/60 rounded-2xl p-5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#A8D301]/2 rounded-full blur-[20px] pointer-events-none" />
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">
                        CERTIFICATION READINESS
                      </span>
                      <Award className="w-4 h-4 text-brand-lime" />
                    </div>

                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-4xl font-extrabold text-white tracking-tight">82</span>
                      <span className="text-lg font-bold text-brand-lime">%</span>
                    </div>

                    <p className="text-xs text-zinc-400 font-semibold mb-4 leading-relaxed">
                      Proyección IA para Oxford Test of English.
                    </p>

                    <div className="w-full bg-zinc-900/80 rounded-full h-2 overflow-hidden border border-zinc-800/20">
                      <div 
                        className="h-full bg-gradient-to-r from-[#A8D301] to-emerald-500 rounded-full transition-all duration-1000"
                        style={{ width: '82%' }}
                      />
                    </div>
                  </div>

                  {/* Sub-tarjeta 2: Notificaciones de Data Cloud */}
                  <div className="bg-[#121315] border border-zinc-800/60 rounded-2xl p-5 flex-1 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/2 rounded-full blur-[30px] pointer-events-none" />
                    
                    <div>
                      <div className="flex items-center justify-between border-b border-zinc-800/40 pb-3 mb-4">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">
                          NOTIFICACIONES DE DATA CLOUD
                        </span>
                        <div className="w-2 h-2 rounded-full bg-brand-lime animate-ping" />
                      </div>

                      <div className="space-y-4">
                        {/* Alarm 1: REZAGO EN SPEAKING */}
                        <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                          <div>
                            <div className="text-[10px] font-extrabold text-red-400 uppercase tracking-wider font-mono">
                              REZAGO EN SPEAKING
                            </div>
                            <p className="text-xs text-zinc-300 font-medium leading-relaxed mt-0.5">
                              Grupo A1-104 muestra 15% menos progreso este mes.
                            </p>
                          </div>
                        </div>

                        {/* Alarm 2: ALTO ENGAGEMENT */}
                        <div className="p-3 bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-[#10b981] mt-1.5 shrink-0" />
                          <div>
                            <div className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider font-mono">
                              ALTO ENGAGEMENT
                            </div>
                            <p className="text-xs text-zinc-300 font-medium leading-relaxed mt-0.5">
                              El 92% del Grupo B2-201 completó sus sesiones de AR Portal.
                            </p>
                          </div>
                        </div>

                        {/* Alarm 3: WRITING BLOCK */}
                        <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                          <div>
                            <div className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider font-mono">
                              WRITING BLOCK
                            </div>
                            <p className="text-xs text-zinc-300 font-medium leading-relaxed mt-0.5">
                              3 alumnos de 5to Semestre requieren refuerzo en conectores.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-[9px] text-zinc-500 font-bold font-mono uppercase tracking-widest mt-4">
                      ⚡ DATACLOUD INTEL SYSTEM ACTIVE
                    </div>
                  </div>

                </div>

              </div>
              
              {/* Decorative line */}
              <div className="flex items-center justify-between text-[9px] text-zinc-600 font-mono font-bold tracking-widest pt-2 border-t border-zinc-800/40">
                <span>SYSTEM CORE STATUS: NOMINAL</span>
                <span>DATA INTEGRATION V2.0</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MIS HORARIOS DE CLASE MODAL (image_92ba1f.png) */}
      <AnimatePresence>
        {isHorariosModalOpen && (
          <div 
            className="fixed inset-0 bg-zinc-950/95 backdrop-blur-xl z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto font-sans"
            onClick={() => setIsHorariosModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="bg-[#0b0c0d] border border-zinc-800/80 w-full max-w-7xl rounded-[2rem] p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden my-4 text-white text-left flex flex-col gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background gradient flares */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#A8D301]/5 rounded-full blur-[140px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

              {/* Header section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-800/60 pb-6 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs md:text-sm font-black font-mono tracking-widest text-brand-lime bg-brand-lime/10 px-3 py-1 rounded-full w-fit">
                      OPERACIÓN DIARIA
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black tracking-wider text-white uppercase font-sans mt-1">
                    MIS HORARIOS DE CLASE
                  </h2>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  {/* Semana Actual Pill */}
                  <span className="bg-[#A8D301] text-zinc-950 text-xs font-extrabold px-5 py-2.5 rounded-full uppercase tracking-widest shadow-[0_0_15px_rgba(168,211,1,0.4)] animate-pulse">
                    SEMANA ACTUAL
                  </span>

                  {/* Exportar ICS Button */}
                  <button
                    onClick={() => setSavedToastMsg("📅 Horarios Exportados: Archivo .ics descargado con éxito para Google Calendar u Outlook.")}
                    className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-300 hover:text-white text-xs font-bold rounded-full px-5 py-2.5 uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5 text-brand-lime" />
                    EXPORTAR ICS
                  </button>

                  {/* Close button */}
                  <button
                    onClick={() => setIsHorariosModalOpen(false)}
                    className="p-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer"
                    title="Cerrar Horarios"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Weekly Time Grid */}
              <div className="bg-[#121315]/80 border border-zinc-800/60 rounded-[1.5rem] p-6 overflow-x-auto">
                <div className="min-w-[950px] relative">
                  
                  {/* Grid Header: Days of the week */}
                  <div className="grid grid-cols-11 gap-4 mb-6 text-center border-b border-zinc-800/40 pb-4">
                    {/* Empty space for the hour column */}
                    <div className="col-span-1"></div>
                    
                    <div className="col-span-2">
                      <span className="px-5 py-1.5 bg-zinc-900/90 text-zinc-300 rounded-lg text-xs font-extrabold tracking-widest uppercase border border-zinc-800/40 font-mono block">
                        LUNES
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="px-5 py-1.5 bg-zinc-900/90 text-zinc-300 rounded-lg text-xs font-extrabold tracking-widest uppercase border border-zinc-800/40 font-mono block">
                        MARTES
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="px-5 py-1.5 bg-zinc-900/90 text-zinc-300 rounded-lg text-xs font-extrabold tracking-widest uppercase border border-zinc-800/40 font-mono block">
                        MIÉRCOLES
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="px-5 py-1.5 bg-zinc-900/90 text-zinc-300 rounded-lg text-xs font-extrabold tracking-widest uppercase border border-zinc-800/40 font-mono block">
                        JUEVES
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="px-5 py-1.5 bg-zinc-900/90 text-zinc-300 rounded-lg text-xs font-extrabold tracking-widest uppercase border border-zinc-800/40 font-mono block">
                        VIERNES
                      </span>
                    </div>
                  </div>

                  {/* Grid Body: Hours and floating blocks */}
                  <div className="relative h-[650px] grid grid-cols-11 gap-4">
                    
                    {/* Left vertical timeline indicator */}
                    <div className="col-span-1 flex flex-col justify-between text-zinc-600 font-mono font-bold text-xs pr-2 select-none py-1 h-full">
                      <span>07:00</span>
                      <span>08:00</span>
                      <span>09:00</span>
                      <span>10:00</span>
                      <span>11:00</span>
                      <span>12:00</span>
                      <span>13:00</span>
                      <span>14:00</span>
                      <span>15:00</span>
                      <span>16:00</span>
                    </div>

                    {/* Columns container lane */}
                    <div className="col-span-10 relative h-full border border-zinc-800/30 rounded-2xl bg-zinc-950/40 overflow-hidden">
                      
                      {/* Horizontal lines corresponding to each hour block */}
                      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <div key={i} className="w-full border-t border-zinc-800/20 h-0" />
                        ))}
                      </div>

                      {/* 5 columns lanes */}
                      <div className="absolute inset-0 grid grid-cols-5 h-full divide-x divide-zinc-800/20">
                        
                        {/* LUNES LANE */}
                        <div className="relative h-full px-2">
                          {/* 1. Lunes (Bloque 1): 08:00 - 09:40 */}
                          <motion.div
                            style={{ top: '11.11%', height: '18.5%' }}
                            className="absolute left-2 right-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-850 hover:border-brand-lime p-4 flex flex-col justify-between shadow-[0_12px_24px_rgba(0,0,0,0.6)] transition-all group/card cursor-pointer"
                            whileHover={{ y: -2, scale: 1.01 }}
                            onClick={() => {
                              setSavedToastMsg("📖 Iniciando sesión de clase para el grupo A1-102 (Aula 4-A)");
                            }}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black font-mono text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded uppercase tracking-wider">
                                08:00 - 09:40
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover/card:bg-brand-lime transition-all" />
                            </div>
                            <div>
                              <h4 className="text-lg font-black text-white tracking-wider font-sans uppercase mb-1">
                                A1-102
                              </h4>
                              <div className="flex flex-col gap-1 text-[10px] text-zinc-400 font-bold tracking-wide uppercase font-mono">
                                <div className="flex items-center gap-1.5 text-zinc-300">
                                  <MapPin className="w-3.5 h-3.5 text-brand-lime shrink-0" />
                                  <span>📍 AULA 4-A</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-zinc-400">
                                  <User className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                  <span>👤 24 ALUMNOS</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>

                          {/* 2. Lunes (Bloque 2): 10:00 - 11:40 */}
                          <motion.div
                            style={{ top: '33.33%', height: '18.5%' }}
                            className="absolute left-2 right-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-850 hover:border-cyan-400 p-4 flex flex-col justify-between shadow-[0_12px_24px_rgba(0,0,0,0.6)] transition-all group/card cursor-pointer"
                            whileHover={{ y: -2, scale: 1.01 }}
                            onClick={() => {
                              setSavedToastMsg("📖 Iniciando sesión virtual Zoom Lab para el grupo B2-205");
                            }}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded uppercase tracking-wider">
                                10:00 - 11:40
                              </span>
                              {/* Small cyan icon at top right */}
                              <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                                <Sparkles className="w-3 h-3 animate-pulse" />
                              </div>
                            </div>
                            <div>
                              <h4 className="text-lg font-black text-white tracking-wider font-sans uppercase mb-1">
                                B2-205
                              </h4>
                              <div className="flex flex-col gap-1 text-[10px] text-zinc-400 font-bold tracking-wide uppercase font-mono">
                                <div className="flex items-center gap-1.5 text-cyan-300">
                                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                  <span>📍 ZOOM LAB 2</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-zinc-400">
                                  <User className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                  <span>👤 24 ALUMNOS</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        {/* MARTES LANE */}
                        <div className="relative h-full px-2">
                          {/* 3. Martes: 11:00 - 12:40 */}
                          <motion.div
                            style={{ top: '44.44%', height: '18.5%' }}
                            className="absolute left-2 right-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-850 hover:border-brand-lime p-4 flex flex-col justify-between shadow-[0_12px_24px_rgba(0,0,0,0.6)] transition-all group/card cursor-pointer"
                            whileHover={{ y: -2, scale: 1.01 }}
                            onClick={() => {
                              setSavedToastMsg("📖 Iniciando sesión de clase para el grupo A1-102 (Aula 4-A)");
                            }}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black font-mono text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded uppercase tracking-wider">
                                11:00 - 12:40
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover/card:bg-brand-lime transition-all" />
                            </div>
                            <div>
                              <h4 className="text-lg font-black text-white tracking-wider font-sans uppercase mb-1">
                                A1-102
                              </h4>
                              <div className="flex flex-col gap-1 text-[10px] text-zinc-400 font-bold tracking-wide uppercase font-mono">
                                <div className="flex items-center gap-1.5 text-zinc-300">
                                  <MapPin className="w-3.5 h-3.5 text-brand-lime shrink-0" />
                                  <span>📍 AULA 4-A</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-zinc-400">
                                  <User className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                  <span>👤 24 ALUMNOS</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        {/* MIÉRCOLES LANE */}
                        <div className="relative h-full px-2">
                          {/* 4. Miércoles: 08:00 - 09:40 */}
                          <motion.div
                            style={{ top: '11.11%', height: '18.5%' }}
                            className="absolute left-2 right-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-850 hover:border-purple-400 p-4 flex flex-col justify-between shadow-[0_12px_24px_rgba(0,0,0,0.6)] transition-all group/card cursor-pointer"
                            whileHover={{ y: -2, scale: 1.01 }}
                            onClick={() => {
                              setSavedToastMsg("📖 Iniciando sesión de clase para el grupo B2-205 (Aula 1-C)");
                            }}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black font-mono text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded uppercase tracking-wider">
                                08:00 - 09:40
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover/card:bg-purple-400 transition-all" />
                            </div>
                            <div>
                              <h4 className="text-lg font-black text-white tracking-wider font-sans uppercase mb-1">
                                B2-205
                              </h4>
                              <div className="flex flex-col gap-1 text-[10px] text-zinc-400 font-bold tracking-wide uppercase font-mono">
                                <div className="flex items-center gap-1.5 text-purple-300">
                                  <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                                  <span>📍 AULA 1-C</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-zinc-400">
                                  <User className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                  <span>👤 24 ALUMNOS</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        {/* JUEVES LANE */}
                        <div className="relative h-full px-2">
                          {/* 5. Jueves: 14:00 - 15:40 */}
                          <motion.div
                            style={{ top: '77.78%', height: '18.5%' }}
                            className="absolute left-2 right-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-850 hover:border-amber-400 p-4 flex flex-col justify-between shadow-[0_12px_24px_rgba(0,0,0,0.6)] transition-all group/card cursor-pointer"
                            whileHover={{ y: -2, scale: 1.01 }}
                            onClick={() => {
                              setSavedToastMsg("📖 Iniciando sesión de clase para el grupo B1-105 (Aula Central)");
                            }}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded uppercase tracking-wider">
                                14:00 - 15:40
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover/card:bg-amber-400 transition-all" />
                            </div>
                            <div>
                              <h4 className="text-lg font-black text-white tracking-wider font-sans uppercase mb-1">
                                B1-105
                              </h4>
                              <div className="flex flex-col gap-1 text-[10px] text-zinc-400 font-bold tracking-wide uppercase font-mono">
                                <div className="flex items-center gap-1.5 text-amber-300">
                                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                  <span>📍 AULA CENTRAL</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-zinc-400">
                                  <User className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                  <span>👤 24 ALUMNOS</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        {/* VIERNES LANE */}
                        <div className="relative h-full px-2">
                          {/* 6. Viernes: 09:00 - 10:40 */}
                          <motion.div
                            style={{ top: '22.22%', height: '18.5%' }}
                            className="absolute left-2 right-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-850 hover:border-rose-400 p-4 flex flex-col justify-between shadow-[0_12px_24px_rgba(0,0,0,0.6)] transition-all group/card cursor-pointer"
                            whileHover={{ y: -2, scale: 1.01 }}
                            onClick={() => {
                              setSavedToastMsg("📖 Iniciando sesión de clase para el grupo C1-302 (Auditorio)");
                            }}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black font-mono text-rose-400 bg-rose-400/10 px-2 py-0.5 rounded uppercase tracking-wider">
                                09:00 - 10:40
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover/card:bg-rose-400 transition-all" />
                            </div>
                            <div>
                              <h4 className="text-lg font-black text-white tracking-wider font-sans uppercase mb-1">
                                C1-302
                              </h4>
                              <div className="flex flex-col gap-1 text-[10px] text-zinc-400 font-bold tracking-wide uppercase font-mono">
                                <div className="flex items-center gap-1.5 text-rose-300">
                                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                                  <span>📍 AUDITORIO</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-zinc-400">
                                  <User className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                  <span>👤 24 ALUMNOS</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                      </div>

                    </div>
                  </div>

                </div>
              </div>

              {/* Decorative line */}
              <div className="flex items-center justify-between text-[9px] text-zinc-600 font-mono font-bold tracking-widest pt-2 border-t border-zinc-800/40">
                <span>SYSTEM CORE STATUS: NOMINAL</span>
                <span>DATA INTEGRATION V2.0</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ENGINE::SLOTS_MANAGER (ASESORÍAS MODAL) */}
      <AnimatePresence>
        {isAsesoriasModalOpen && (
          <div 
            className="fixed inset-0 bg-zinc-950/95 backdrop-blur-xl z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto font-sans"
            onClick={() => setIsAsesoriasModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="bg-[#0b0c0d] border border-zinc-800/80 w-full max-w-7xl rounded-[2rem] p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden my-4 text-white text-left flex flex-col gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background ambient lighting */}
              <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
              <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#A8D301]/5 rounded-full blur-[120px] pointer-events-none" />

              {/* Header section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-800/60 pb-6 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-black font-mono tracking-widest text-[#06b6d4]">
                    MÓDULO: RED DE ASESORÍAS SÍNCRONAS
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black tracking-wider text-white uppercase font-sans mt-0.5">
                    ENGINE::SLOTS_MANAGER
                  </h2>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  {/* Handshake Button */}
                  <button
                    onClick={() => {
                      setSavedToastMsg("🔄 Sincronizando slots con Google Calendar y Teams... Handshake exitoso!");
                    }}
                    className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-300 hover:text-white text-xs font-extrabold rounded-full px-5 py-2.5 uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#06b6d4] animate-spin-slow" />
                    FORZAR HANDSHAKE GENERAL
                  </button>

                  {/* Close button */}
                  <button
                    onClick={() => setIsAsesoriasModalOpen(false)}
                    className="p-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer"
                    title="Cerrar Módulo"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Sub-controls and connection status */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/40 pb-4">
                <div className="flex items-center gap-3 flex-wrap">
                  {/* Gestor de Hitos */}
                  <button className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-black font-sans uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all">
                    <span>+ GESTOR DE HITOS ({slots.length})</span>
                  </button>

                  {/* Solicitudes Entrante */}
                  <button 
                    onClick={() => setSavedToastMsg("📥 Mostrando 2 solicitudes entrantes de tutoría bilingüe.")}
                    className="bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800/60 text-zinc-400 hover:text-white text-xs font-bold font-sans uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all"
                  >
                    <span>📥 SOLICITUDES ENTRANTE</span>
                    <span className="bg-amber-500 text-zinc-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                      2
                    </span>
                  </button>

                  {/* Bitácora de Resueltos */}
                  <button 
                    onClick={() => setSavedToastMsg("🕒 Mostrando histórico de asesorías resueltas en este periodo.")}
                    className="bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800/60 text-zinc-400 hover:text-white text-xs font-bold font-sans uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all"
                  >
                    <span>🕒 BITÁCORA DE RESUELTOS (2)</span>
                  </button>
                </div>

                {/* API Status Capsule */}
                <div className="bg-zinc-900/60 border border-zinc-800/80 text-emerald-400 text-[10px] font-black font-mono tracking-widest px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>API CONEXIÓN: ONLINE (SYNC GOOGLE/TEAMS)</span>
                </div>
              </div>

              {/* Main Content: 2 Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Columna Izquierda - Inyectar Disponibilidad (35%) */}
                <div className="lg:col-span-4 bg-[#121315]/80 border border-zinc-800/60 rounded-[1.5rem] p-6 flex flex-col gap-5 relative">
                  <div>
                    <h3 className="text-sm font-extrabold tracking-wider text-white uppercase flex items-center gap-2 font-sans mb-1 text-cyan-400">
                      + INYECTAR DISPONIBILIDAD
                    </h3>
                    <p className="text-[11px] text-zinc-400 font-bold tracking-wide uppercase leading-relaxed font-mono">
                      Establece tus bloques de horas hábiles. Tus alumnos del grupo activo podrán reservar estas ranuras de tutoría personalizada en tiempo real.
                    </p>
                  </div>

                  {/* Form fields */}
                  <div className="flex flex-col gap-4">
                    {/* Día de la Semana */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-black tracking-widest text-zinc-500 font-mono uppercase">
                        DÍA DE LA SEMANA
                      </label>
                      <div className="relative">
                        <select
                          value={nuevaDia}
                          onChange={(e) => setNuevaDia(e.target.value)}
                          className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-bold text-white uppercase tracking-wider appearance-none focus:outline-none focus:border-cyan-400 transition-all cursor-pointer"
                        >
                          <option value="Lunes">Lunes</option>
                          <option value="Martes">Martes</option>
                          <option value="Miércoles">Miércoles</option>
                          <option value="Jueves">Jueves</option>
                          <option value="Viernes">Viernes</option>
                          <option value="Sábado">Sábado</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                          ▼
                        </div>
                      </div>
                    </div>

                    {/* Hora Síncrona */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-black tracking-widest text-zinc-500 font-mono uppercase">
                        HORA (SÍNCRONA)
                      </label>
                      <input
                        type="text"
                        value={nuevaHora}
                        onChange={(e) => setNuevaHora(e.target.value)}
                        placeholder="Ej. 04:00 PM"
                        className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-cyan-400 transition-all font-mono"
                      />
                    </div>

                    {/* Canal de Transmisión */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-black tracking-widest text-zinc-500 font-mono uppercase">
                        CANAL DE TRANSMISIÓN
                      </label>
                      <div className="relative">
                        <select
                          value={nuevaCanal}
                          onChange={(e) => setNuevaCanal(e.target.value)}
                          className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-bold text-white uppercase tracking-wider appearance-none focus:outline-none focus:border-cyan-400 transition-all cursor-pointer"
                        >
                          <option value="GOOGLE MEET (Cuentas Workspace)">GOOGLE MEET (Cuentas Workspace)</option>
                          <option value="MICROSOFT TEAMS SYNCED LINK">MICROSOFT TEAMS SYNCED LINK</option>
                          <option value="ZOOM LAB ONLINE">ZOOM LAB ONLINE</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                          ▼
                        </div>
                      </div>
                    </div>

                    {/* Action button */}
                    <button
                      onClick={() => {
                        const newId = `slot-${Date.now()}`;
                        setSlots([
                          ...slots,
                          {
                            id: newId,
                            day: nuevaDia,
                            time: nuevaHora,
                            channel: nuevaCanal,
                            status: 'FREE'
                          }
                        ]);
                        setSavedToastMsg(`✨ Ranura de asesoría agregada con éxito para el ${nuevaDia} a las ${nuevaHora}.`);
                      }}
                      className="w-full bg-cyan-400 hover:bg-cyan-500 text-zinc-950 font-black text-xs py-3.5 rounded-xl uppercase tracking-widest transition-all cursor-pointer shadow-[0_4px_20px_rgba(6,182,212,0.3)] mt-2 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>+ PUBLICAR HITO DE ASESORÍA</span>
                    </button>
                  </div>
                </div>

                {/* Columna Derecha - Plantilla de Espacios Abiertos (65%) */}
                <div className="lg:col-span-8 bg-[#121315]/80 border border-zinc-800/60 rounded-[1.5rem] p-6 flex flex-col gap-5">
                  <div className="flex items-center gap-2 border-b border-zinc-800/40 pb-4">
                    <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
                    <h3 className="text-sm font-extrabold tracking-wider text-white uppercase font-sans">
                      PLANTILLA DE ESPACIOS ABIERTOS EN EL DASHBOARD
                    </h3>
                  </div>

                  <div className="flex flex-col gap-4 max-h-[460px] overflow-y-auto pr-1">
                    {slots.length === 0 ? (
                      <div className="text-center py-12 border border-dashed border-zinc-800 rounded-2xl text-zinc-500 font-mono text-xs uppercase tracking-wider">
                        No hay espacios de asesorías creados en este momento.
                      </div>
                    ) : (
                      slots.map((slot) => {
                        const isReserved = slot.status === 'RESERVED';
                        const isCompleted = slot.student?.completed;

                        return (
                          <div
                            key={slot.id}
                            className={`border rounded-2xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all ${
                              isReserved
                                ? 'border-amber-500/50 bg-amber-950/10 shadow-[0_0_15px_rgba(245,158,11,0.03)]'
                                : 'border-zinc-800/80 bg-zinc-900/40 hover:bg-zinc-900/70 hover:border-cyan-500/40'
                            }`}
                          >
                            <div className="flex items-start gap-4 w-full">
                              {/* Left Icon Badge */}
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                isReserved 
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                                  : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                              }`}>
                                <Calendar className="w-5 h-5" />
                              </div>

                              {/* Main Info */}
                              <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center gap-3 flex-wrap">
                                  <span className="text-base font-black tracking-wider uppercase font-sans">
                                    {slot.day} • {slot.time}
                                  </span>

                                  {/* Status tag */}
                                  {isReserved ? (
                                    <span className="text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded uppercase border border-amber-500/30 text-amber-400 bg-amber-500/10">
                                      RESERVADO
                                    </span>
                                  ) : (
                                    <span className="text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded uppercase border border-cyan-500/30 text-cyan-400 bg-cyan-400/10">
                                      LIBRE/VACANTE
                                    </span>
                                  )}
                                </div>

                                <span className="text-[10px] font-bold font-mono text-zinc-400 uppercase tracking-widest">
                                  🗂️ {slot.channel}
                                </span>

                                {/* Student assigned card if reserved */}
                                {isReserved && slot.student && (
                                  <div className="bg-[#0b0c0d]/90 border border-zinc-800/80 rounded-xl p-3 mt-1.5 flex flex-col sm:flex-row gap-3 items-start sm:items-center w-full max-w-2xl">
                                    {/* Small avatar or user icon */}
                                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 font-bold shrink-0 text-sm overflow-hidden select-none">
                                      {slot.student.name.charAt(0)}
                                    </div>

                                    <div className="flex flex-col gap-0.5">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-xs font-black text-white uppercase tracking-wide">
                                          {slot.student.name}
                                        </span>
                                        <span className="text-[8px] font-mono font-bold bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">
                                          {slot.student.group}
                                        </span>
                                      </div>
                                      <p className="text-[9px] font-bold text-amber-400 uppercase tracking-wide font-mono italic mt-0.5">
                                        * Focus: {slot.student.note}
                                      </p>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Actions Right side */}
                            <div className="flex items-center gap-2.5 self-end md:self-auto shrink-0">
                              {isReserved && (
                                <button
                                  onClick={() => {
                                    // Toggle completed state or remove and add to log
                                    setSlots(slots.map(s => {
                                      if (s.id === slot.id && s.student) {
                                        return {
                                          ...s,
                                          student: {
                                            ...s.student,
                                            completed: !s.student.completed
                                          }
                                        };
                                      }
                                      return s;
                                    }));
                                    setSavedToastMsg(`✅ Asesoría con ${slot.student?.name} marcada como ${!isCompleted ? 'COMPLETADA' : 'PENDIENTE'} e integrada a la bitácora.`);
                                  }}
                                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5 border ${
                                    isCompleted 
                                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                                      : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border-zinc-800'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>{isCompleted ? 'COMPLETADA ✔' : 'COMPLETADA'}</span>
                                </button>
                              )}

                              <button
                                onClick={() => {
                                  setSlots(slots.filter(s => s.id !== slot.id));
                                  setSavedToastMsg(`🗑️ Se eliminó la ranura de asesoría del ${slot.day} • ${slot.time}.`);
                                }}
                                className="p-2.5 bg-zinc-900/60 hover:bg-red-500/20 border border-zinc-800 hover:border-red-500/40 text-zinc-400 hover:text-red-400 rounded-xl transition-all cursor-pointer"
                                title="Eliminar Ranura"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

              </div>

              {/* Decorative line / footer info */}
              <div className="flex items-center justify-between text-[9px] text-zinc-600 font-mono font-bold tracking-widest pt-2 border-t border-zinc-800/40">
                <span>SYSTEM CORE STATUS: NOMINAL</span>
                <span>DATA INTEGRATION V2.0</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MIS FOLIOS (CIRCULARES Y FIRMA BIOMÉTRICA) MODAL */}
      <AnimatePresence>
        {isFoliosModalOpen && (
          <div 
            className="fixed inset-0 bg-zinc-950/95 backdrop-blur-xl z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto font-sans"
            onClick={() => {
              setIsFoliosModalOpen(false);
              setIsSignaturePanelOpen(false);
            }}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="bg-[#0b0c0d] border border-zinc-800/80 w-full max-w-6xl rounded-[2rem] p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden my-4 text-white text-left flex flex-col gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background ambient lighting */}
              <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
              <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-brand-lime/5 rounded-full blur-[120px] pointer-events-none" />

              {/* Header section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-800/60 pb-6 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-black font-mono tracking-widest text-amber-500 flex items-center gap-1.5">
                    <Fingerprint className="w-3.5 h-3.5 animate-pulse" />
                    BUZÓN DE COMUNICACIONES OFICIALES • VALIDEZ INSTITUCIONAL
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black tracking-wider text-white uppercase font-sans mt-0.5">
                    MIS FOLIOS Y CIRCULARES
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-black font-mono tracking-widest px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    <span>SISTEMA DE FIRMA BIO-MÉTRICA ACTIVO</span>
                  </div>

                  <button
                    onClick={() => {
                      setIsFoliosModalOpen(false);
                      setIsSignaturePanelOpen(false);
                    }}
                    className="p-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer"
                    title="Cerrar Módulo"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Content: 2 Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Columna Izquierda - Deck de Naipes en Cascada (35%) */}
                <div className="lg:col-span-4 flex flex-col gap-5">
                  <div>
                    <h3 className="text-xs font-black tracking-wider text-zinc-400 uppercase flex items-center gap-2 font-sans mb-1">
                      📬 BARAJA DE DOCUMENTOS RECIBIDOS
                    </h3>
                    <p className="text-[10px] text-zinc-500 font-bold tracking-wide uppercase leading-relaxed font-mono">
                      Selecciona un folio de la baraja en cascada para visualizar su contenido oficial y firmar con validez "Zero Paper".
                    </p>
                  </div>

                  {/* Card Cascade Stack container */}
                  <div className="flex flex-col pt-4 pb-8">
                    {foliosList.map((folio, index) => {
                      const isSelected = selectedFolioId === folio.id;
                      const isSigned = folio.status === "FIRMADO";

                      return (
                        <motion.div
                          key={folio.id}
                          whileHover={{ y: -8, scale: 1.02, zIndex: 30 }}
                          onClick={() => {
                            setSelectedFolioId(folio.id);
                            setIsSignaturePanelOpen(false);
                          }}
                          className={`cursor-pointer border rounded-2xl p-5 transition-all duration-300 relative select-none ${
                            isSelected 
                              ? 'bg-[#141517] border-amber-500/80 shadow-[0_15px_30px_rgba(245,158,11,0.12)] z-20' 
                              : 'bg-[#0f1011] border-zinc-800/80 hover:border-zinc-700 hover:bg-[#121315] z-10 opacity-70 hover:opacity-100'
                          }`}
                          style={{
                            marginTop: index > 0 ? '-35px' : '0px', // Creates the vertical stacked cascade deck effect
                          }}
                        >
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <span className="text-[10px] font-black font-mono text-zinc-500 tracking-wider">
                              {folio.id}
                            </span>
                            {isSigned ? (
                              <span className="bg-emerald-500/10 text-emerald-400 text-[8px] font-black tracking-widest px-2 py-0.5 rounded border border-emerald-500/20">
                                ✔ FIRMADO
                              </span>
                            ) : (
                              <span className="bg-amber-500/10 text-amber-400 text-[8px] font-black tracking-widest px-2 py-0.5 rounded border border-amber-500/20 animate-pulse">
                                ⏳ PENDIENTE
                              </span>
                            )}
                          </div>

                          <h4 className="text-xs font-black tracking-wide text-white uppercase font-sans line-clamp-1">
                            {folio.title}
                          </h4>

                          <div className="flex items-center gap-1.5 mt-3 text-[9px] font-mono font-bold text-zinc-500">
                            <span>{folio.emision}</span>
                            <span>•</span>
                            <span className="truncate">{folio.docente}</span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Columna Derecha - Lector Oficial "Zero Paper" & Panel de Firma (65%) */}
                <div className="lg:col-span-8 bg-[#111214]/90 border border-zinc-800/60 rounded-[2rem] p-6 md:p-8 flex flex-col gap-6 relative min-h-[460px]">
                  
                  {(() => {
                    const selectedFolio = foliosList.find(f => f.id === selectedFolioId);
                    if (!selectedFolio) {
                      return (
                        <div className="text-center py-24 text-zinc-500 font-mono text-xs uppercase tracking-wider">
                          Seleccione un folio de la baraja para leer.
                        </div>
                      );
                    }

                    return (
                      <div className="flex flex-col gap-6 h-full justify-between">
                        {/* Upper Details Block */}
                        <div className="flex flex-col gap-5">
                          {/* Inner Header */}
                          <div className="border-b border-zinc-800/50 pb-4">
                            <h3 className="text-xl md:text-2xl font-black tracking-wide text-white font-sans uppercase">
                              {selectedFolio.title}
                            </h3>
                            <span className="text-xs font-black font-mono text-brand-lime tracking-widest block mt-1 uppercase">
                              {selectedFolio.subtitle}
                            </span>
                          </div>

                          {/* Metadata row */}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-black font-mono text-zinc-400 tracking-wider">
                            <span>DOCENTE: {selectedFolio.docente}</span>
                            <span>EMISIÓN: {selectedFolio.emision}</span>
                          </div>

                          {/* Document Content Box */}
                          <div className="text-zinc-300 text-xs md:text-sm leading-relaxed font-sans uppercase bg-[#08090a]/40 p-5 rounded-2xl border border-zinc-900/60 font-medium whitespace-pre-line tracking-wide">
                            {selectedFolio.content}
                          </div>
                        </div>

                        {/* Interactive Area: Viewing or Signing */}
                        <div className="mt-4 pt-4 border-t border-zinc-800/40">
                          
                          {!isSignaturePanelOpen ? (
                            // VIEWING STATE
                            <div className="flex flex-col gap-4">
                              {selectedFolio.status === "PENDIENTE" ? (
                                <div className="bg-[#14120e]/60 border border-amber-500/30 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                                      <Fingerprint className="w-5 h-5 animate-pulse" />
                                    </div>
                                    <div className="flex flex-col">
                                      <span className="text-xs font-black text-white tracking-wider font-sans uppercase">
                                        REQUIERE FIRMA DIGITAL
                                      </span>
                                      <span className="text-[10px] font-bold text-amber-400/90 tracking-wide font-mono uppercase">
                                        PROCEDA A VALIDAR EL DOCUMENTO PARA SU ARCHIVO
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <div className="bg-emerald-950/10 border border-emerald-500/30 rounded-2xl p-5 flex flex-col gap-2">
                                  <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                                      <Check className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                      <span className="text-xs font-black text-emerald-400 tracking-wider font-sans uppercase">
                                        ✔ DOCUMENTO FIRMADO DIGITALMENTE
                                      </span>
                                      <span className="text-[10px] font-black text-zinc-400 font-mono uppercase tracking-wider">
                                        SISTEMA ZERO PAPER REGISTRO: VALIDADOR COMPLETADO
                                      </span>
                                    </div>
                                  </div>

                                  <div className="bg-zinc-950/60 p-3 rounded-xl border border-zinc-900 mt-2 flex flex-col gap-1 text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                                    <div className="flex justify-between">
                                      <span>FECHA DE FIRMA:</span>
                                      <span className="text-zinc-300">{selectedFolio.signedAt}</span>
                                    </div>
                                    <div className="flex justify-between mt-1">
                                      <span>HASH VALIDADOR SHA-256:</span>
                                      <span className="text-amber-500">SHA256::VAL-{btoa(selectedFolio.id).substring(0, 16).toUpperCase()}</span>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Footer Action buttons */}
                              <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
                                <button
                                  onClick={() => {
                                    setSavedToastMsg(`📥 Copia oficial PDF de ${selectedFolio.id} generada y descargada.`);
                                  }}
                                  className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white font-black text-[10px] py-3.5 px-6 rounded-xl uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>DESCARGAR PDF</span>
                                </button>

                                {selectedFolio.status === "PENDIENTE" && (
                                  <button
                                    onClick={() => {
                                      setIsSignaturePanelOpen(true);
                                    }}
                                    className="w-full sm:flex-1 bg-[#f59e0b] hover:bg-[#d97706] text-zinc-950 font-black text-xs py-3.5 px-6 rounded-xl uppercase tracking-widest transition-all cursor-pointer shadow-[0_4px_25px_rgba(245,158,11,0.25)] flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
                                  >
                                    <Fingerprint className="w-4 h-4" />
                                    <span>ABRIR PANEL DE FIRMA</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          ) : (
                            // SIGNING CANVAS STATE
                            <div className="flex flex-col gap-4">
                              <div className="flex flex-col gap-1 mb-1">
                                <span className="text-xs font-black tracking-wider text-amber-500 uppercase font-sans flex items-center gap-1.5">
                                  <Fingerprint className="w-4 h-4" />
                                  • ÁREA DE FIRMA TÁCTIL
                                </span>
                                <span className="text-[10px] text-zinc-500 font-bold font-mono uppercase tracking-wide leading-relaxed">
                                  Utilice su mouse, trackpad o pantalla táctil para plasmar su trazo biométrico legal en color naranja institucional.
                                </span>
                              </div>

                              {/* HTML5 Canvas Drawing Board */}
                              <div className="relative bg-[#070809] border border-zinc-800/80 rounded-2xl overflow-hidden shadow-inner">
                                <canvas 
                                  ref={canvasRef}
                                  onMouseDown={startDrawing}
                                  onMouseMove={draw}
                                  onMouseUp={stopDrawing}
                                  onMouseLeave={stopDrawing}
                                  onTouchStart={startDrawing}
                                  onTouchMove={draw}
                                  onTouchEnd={stopDrawing}
                                  className="w-full h-44 cursor-crosshair block relative"
                                  width={550}
                                  height={176}
                                />
                                
                                <div className="absolute bottom-2.5 right-3 pointer-events-none text-[8px] font-mono font-bold text-zinc-600 tracking-widest uppercase">
                                  CANVAS TOUCH RESOLVED
                                </div>
                              </div>

                              {/* Signature Controls */}
                              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                                <div className="flex items-center gap-2.5 w-full sm:w-auto font-sans">
                                  <button
                                    onClick={clearCanvas}
                                    className="w-full sm:w-auto bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white font-black text-[10px] py-3.5 px-5 rounded-xl uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>LIMPIAR TRAZO</span>
                                  </button>

                                  <button
                                    onClick={() => {
                                      setIsSignaturePanelOpen(false);
                                      clearCanvas();
                                    }}
                                    className="w-full sm:w-auto text-[10px] font-black text-zinc-500 hover:text-zinc-300 uppercase tracking-widest transition-all cursor-pointer bg-transparent border-none py-2 px-3"
                                  >
                                    CANCELAR OPERACIÓN
                                  </button>
                                </div>

                                <button
                                  onClick={() => {
                                    // Mark selected folio as signed
                                    const now = new Date();
                                    const options: Intl.DateTimeFormatOptions = { 
                                      day: '2-digit', 
                                      month: 'short', 
                                      year: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit',
                                      hour12: true 
                                    };
                                    const formattedDate = now.toLocaleDateString('en-US', options).toUpperCase();
                                    
                                    setFoliosList(foliosList.map(f => {
                                      if (f.id === selectedFolioId) {
                                        return {
                                          ...f,
                                          status: "FIRMADO",
                                          signedAt: formattedDate
                                        };
                                      }
                                      return f;
                                    }));

                                    setSavedToastMsg(`✨ Folio ${selectedFolioId} firmado legalmente y transmitido con éxito.`);
                                    setIsSignaturePanelOpen(false);
                                    clearCanvas();
                                  }}
                                  className="w-full sm:w-auto bg-[#f59e0b] hover:bg-[#d97706] text-zinc-950 font-black text-xs py-3.5 px-8 rounded-xl uppercase tracking-widest transition-all cursor-pointer shadow-[0_4px_25px_rgba(245,158,11,0.25)] flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
                                >
                                  <Check className="w-4 h-4 text-zinc-950" />
                                  <span>✔ CONFIRMAR FIRMA LEGAL</span>
                                </button>
                              </div>

                            </div>
                          )}

                        </div>

                      </div>
                    );
                  })()}

                </div>

              </div>

              {/* Decorative line / footer info */}
              <div className="flex items-center justify-between text-[9px] text-zinc-600 font-mono font-bold tracking-widest pt-2 border-t border-zinc-800/40">
                <span>CIRCULAR REGISTRY FRAMEWORK v2.0.26</span>
                <span>TECNOLINGO SECURE CORE SECURITY SYNC</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING BOTTOM DOCK / BARRA DE BOTONES BAJA DEL DOCENTE */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-zinc-950/85 backdrop-blur-lg px-6 py-3.5 rounded-full border border-zinc-800/85 flex items-center gap-6 shadow-[0_10px_40px_rgba(0,0,0,0.8)] hover:border-[#A8D301]/40 transition-all group max-w-4xl w-[calc(100%-2rem)]">
        <div className="flex items-center gap-2 border-r border-zinc-800/80 pr-4 shrink-0">
          <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-black">NÚCLEO DOCENTE</span>
        </div>
        
        <div className="flex items-center justify-around w-full">
          <button
            onClick={() => setIsGroupControlModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all relative group/btn ${isGroupControlModalOpen ? 'text-brand-lime font-black' : ''}`}
            title="Gestión de Grupos / Lista de Alumnos"
          >
            <Users className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Gestión de Grupos</span>
            {isGroupControlModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>
          
          {/* Calendario Institucional */}
          <button
            onClick={() => setIsCalendarModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all relative group/btn ${isCalendarModalOpen ? 'text-brand-lime font-black' : ''}`}
            title="Calendario Institucional"
          >
            <Calendar className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Calendario</span>
            {isCalendarModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Quick Stats / Pase de Lista */}
          <button
            onClick={() => setActiveTab('attendance')}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all group/btn relative ${activeTab === 'attendance' ? 'text-brand-lime font-black' : ''}`}
            title="Pase de Lista Rápido"
          >
            <QrCode className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Asistencia QR</span>
            {activeTab === 'attendance' && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Red de Apoyo Chat Button */}
          <button
            onClick={() => setIsRedApoyoModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-[#A8D301] transition-all relative group/btn ${isRedApoyoModalOpen ? 'text-brand-lime font-black' : ''}`}
            title="Red de Apoyo / Mensajería"
          >
            <MessageSquare className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Red de Apoyo</span>
            {isRedApoyoModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Material Didáctico Button */}
          <button
            onClick={() => setIsMaterialModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all relative group/btn ${isMaterialModalOpen ? 'text-brand-lime font-black' : ''}`}
            title="Material Didáctico / Repositorio"
          >
            <BookOpen className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Material Didáctico</span>
            {isMaterialModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Reconocimiento Institucional Button */}
          <button
            onClick={() => setIsReconocimientoModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all relative group/btn ${isReconocimientoModalOpen ? 'text-[#A8D301] font-black' : ''}`}
            title="Reconocimiento Institucional / Logros"
          >
            <Award className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Reconocimiento</span>
            {isReconocimientoModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* SafeZone AI Button */}
          <button
            onClick={() => setIsSafeZoneModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all relative group/btn ${isSafeZoneModalOpen ? 'text-[#A8D301] font-black' : ''}`}
            title="Privacidad Total SafeZone AI"
          >
            <ShieldCheck className="w-5 h-5 group-hover/btn:scale-110 transition-transform text-[#A8D301]" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans text-white">SafeZone AI</span>
            {isSafeZoneModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Asistencias Button */}
          <button
            onClick={() => setIsAsistenciasModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all relative group/btn ${isAsistenciasModalOpen ? 'text-[#A8D301] font-black' : ''}`}
            title="Módulo de Asistencias / Control de Puntualidad"
          >
            <ClipboardCheck className="w-5 h-5 group-hover/btn:scale-110 transition-transform text-[#A8D301]" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans text-white">Asistencias</span>
            {isAsistenciasModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Actividad de Grupos */}
          <button
            onClick={() => setIsActividadGruposModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-[#A8D301] transition-all relative group/btn ${isActividadGruposModalOpen ? 'text-brand-lime font-black' : ''}`}
            title="Actividad de Grupos - Business Intelligence Engine v.2.0"
          >
            <Activity className="w-5 h-5 group-hover/btn:scale-110 transition-transform text-[#A8D301]" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans text-white">Actividad de Grupos</span>
            {isActividadGruposModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Mis Horarios */}
          <button
            onClick={() => setIsHorariosModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-[#A8D301] transition-all relative group/btn ${isHorariosModalOpen ? 'text-brand-lime font-black' : ''}`}
            title="Mis Horarios de Clase"
          >
            <Clock className="w-5 h-5 group-hover/btn:scale-110 transition-transform text-[#A8D301]" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans text-white">Mis Horarios</span>
            {isHorariosModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Asesorías Button */}
          <button
            onClick={() => setIsAsesoriasModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-cyan-400 transition-all relative group/btn ${isAsesoriasModalOpen ? 'text-cyan-400 font-black' : ''}`}
            title="Asesorías (Slots Manager)"
          >
            <Calendar className="w-5 h-5 group-hover/btn:scale-110 transition-transform text-[#06b6d4]" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans text-white">Asesorías</span>
            {isAsesoriasModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-cyan-400 rounded-full" />
            )}
          </button>

          {/* Mis Folios Button */}
          <button
            onClick={() => setIsFoliosModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-amber-500 transition-all relative group/btn ${isFoliosModalOpen ? 'text-amber-500 font-black' : ''}`}
            title="Mis Folios (Circulares & Firma Biométrica)"
          >
            <Fingerprint className="w-5 h-5 group-hover/btn:scale-110 transition-transform text-amber-500" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans text-white">Mis Folios</span>
            {isFoliosModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-amber-500 rounded-full" />
            )}
          </button>

          {/* Auditoría AI */}
          <button
            onClick={() => setActiveTab('audit')}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-[#A8D301] transition-all relative group/btn ${activeTab === 'audit' ? 'text-brand-lime font-black' : ''}`}
            title="Auditoría AI"
          >
            <Star className="w-5 h-5 group-hover/btn:scale-110 transition-transform text-yellow-500 fill-current" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Auditoría AI</span>
            {activeTab === 'audit' && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>

          {/* Configuración */}
          <button
            onClick={() => setIsConfigModalOpen(true)}
            className={`flex flex-col items-center gap-0.5 text-zinc-400 hover:text-brand-lime transition-all relative group/btn ${isConfigModalOpen ? 'text-brand-lime font-black' : ''}`}
            title="Configuración General (Baraja 3D)"
          >
            <Settings className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[9px] font-bold uppercase tracking-wider font-sans">Configuración</span>
            {isConfigModalOpen && (
              <span className="absolute -bottom-1.5 w-5 h-[2px] bg-[#A8D301] rounded-full" />
            )}
          </button>
        </div>
      </div>

      {/* MÓDULO DE ASISTENCIAS ANALÍTICO MODAL */}
      <AnimatePresence>
        {isAsistenciasModalOpen && (
          <div 
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
            onClick={() => setIsAsistenciasModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
              className="bg-[#050505]/95 border border-zinc-900 w-full max-w-6xl rounded-[2.5rem] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden my-8 text-white text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow accents */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#A8D301]/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

              {/* Modal Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-5 mb-6 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8D301] animate-ping" />
                    <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black">
                      REPORTE ANALÍTICO
                    </span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                    MÓDULO DE ASISTENCIAS
                  </h3>
                </div>
                
                <div className="flex items-center gap-3 shrink-0 flex-wrap">
                  {/* Selector de Grupo */}
                  <select className="bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2 text-xs font-black text-zinc-300 focus:outline-none focus:border-[#A8D301] font-sans">
                    <option value="GRUPO A1-102">GRUPO A1-102</option>
                    <option value="GRUPO B2-205">GRUPO B2-205</option>
                  </select>

                  {/* Conmutador de tiempo */}
                  <div className="bg-zinc-900/60 border border-zinc-850 p-1 rounded-xl flex items-center gap-1">
                    {['HOY', 'SEMANA', 'MES', 'CICLO'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        className={`px-3 py-1 rounded-lg text-[10px] font-black tracking-wider transition-all cursor-pointer ${tab === 'SEMANA' ? 'bg-[#A8D301] text-black font-black shadow-lg shadow-brand-lime/20' : 'text-zinc-400 hover:text-white'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Botón circular de filtro cian */}
                  <button 
                    type="button"
                    onClick={() => setSavedToastMsg("⚙️ Abriendo filtros avanzados de asistencia...")}
                    className="w-9 h-9 rounded-full bg-cyan-950/40 border border-cyan-800/30 flex items-center justify-center text-cyan-400 hover:text-white hover:bg-cyan-900/40 transition-all cursor-pointer shadow-lg shadow-cyan-950/20"
                    title="Filtro Avanzado"
                  >
                    <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 8.293A1 1 0 013 7.586V4z" />
                    </svg>
                  </button>

                  <button 
                    onClick={() => setIsAsistenciasModalOpen(false)}
                    className="text-zinc-500 hover:text-white transition-all text-xs font-mono uppercase tracking-wider bg-zinc-900/40 hover:bg-zinc-900 px-4 py-3 rounded-2xl border border-zinc-800 cursor-pointer h-full"
                  >
                    Cerrar ×
                  </button>
                </div>
              </div>

              {/* Inside Layout */}
              <div className="space-y-6">
                
                {/* 3 KPIs Card Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  
                  {/* KPI 1: KPI Saludable */}
                  <div className="bg-[#0b0c0d]/80 border border-zinc-900 rounded-[2rem] p-5 flex items-center gap-4 text-left shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#A8D301]/5 rounded-full blur-[40px] pointer-events-none" />
                    <div className="relative shrink-0 flex items-center justify-center">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="26" stroke="#18181b" strokeWidth="4" fill="transparent" />
                        <circle cx="32" cy="32" r="26" stroke="#A8D301" strokeWidth="4" fill="transparent"
                                strokeDasharray={2 * Math.PI * 26}
                                strokeDashoffset={2 * Math.PI * 26 * (1 - 0.92)}
                                strokeLinecap="round"
                                className="transition-all duration-1000" />
                      </svg>
                      <span className="absolute text-xs font-black text-white">92%</span>
                    </div>
                    <div className="space-y-1 text-left">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">ASISTENCIA TOTAL</span>
                      <h4 className="text-sm font-black text-white uppercase tracking-tight">KPI SALUDABLE</h4>
                      <p className="text-[10px] text-[#A8D301] font-mono font-bold leading-none">+5% vs anterior</p>
                    </div>
                  </div>

                  {/* KPI 2: Promedio Entrada */}
                  <div className="bg-[#0b0c0d]/80 border border-zinc-900 rounded-[2rem] p-5 flex items-center gap-4 text-left shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[40px] pointer-events-none" />
                    <div className="w-16 h-16 rounded-2xl bg-blue-950/40 border border-blue-900/30 flex items-center justify-center text-blue-400 shrink-0">
                      <Clock className="w-8 h-8" />
                    </div>
                    <div className="space-y-1 text-left">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">PUNTUALIDAD GD</span>
                      <h4 className="text-xl font-black text-white tracking-tight leading-none">08:04 <span className="text-xs text-zinc-400 font-mono">AM</span></h4>
                      <p className="text-[10px] text-zinc-500 font-mono font-bold uppercase leading-none">PROMEDIO ENTRADA</p>
                    </div>
                  </div>

                  {/* KPI 3: Riesgo Detectado */}
                  <div className="bg-[#0b0c0d]/80 border border-zinc-900 rounded-[2rem] p-5 flex items-center gap-4 text-left shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[40px] pointer-events-none" />
                    <div className="relative w-16 h-16 rounded-2xl bg-amber-950/40 border border-amber-900/30 flex items-center justify-center text-amber-500 shrink-0">
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-600 border border-black text-[9px] font-black text-white flex items-center justify-center">2</span>
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div className="space-y-1 text-left">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase font-black block">ALERTAS EVALUACIÓN</span>
                      <h4 className="text-sm font-black text-white uppercase tracking-tight">RIESGO DETECTADO</h4>
                      <p className="text-[10px] text-amber-500 font-mono font-bold uppercase leading-none">2 ALUMNOS CRÍTICOS</p>
                    </div>
                  </div>

                </div>

                {/* Graphics Row */}
                <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
                  
                  {/* Column 1: Rendimiento Semanal (70%) */}
                  <div className="lg:col-span-7 bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-6 space-y-4 shadow-inner text-left">
                    <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
                      <Activity className="w-4 h-4 text-brand-lime" />
                      <span className="text-[11px] font-mono text-zinc-400 uppercase font-black tracking-wide">
                        RENDIMIENTO SEMANAL DEL GRUPO
                      </span>
                    </div>

                    <div className="pt-2">
                      <svg className="w-full h-56 overflow-visible" viewBox="0 0 500 200">
                        <defs>
                          <linearGradient id="barVerde" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#A8D301" />
                            <stop offset="100%" stopColor="#A8D301" stopOpacity="0.3" />
                          </linearGradient>
                          <linearGradient id="barCian" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
                          </linearGradient>
                          <linearGradient id="barRosa" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ec4899" />
                            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.3" />
                          </linearGradient>
                        </defs>
                        {/* Grid horizontal lines */}
                        {[100, 75, 50, 25, 0].map((val) => {
                          const y = 20 + (100 - val) * 1.5; // range 20 to 170
                          return (
                            <g key={val}>
                              <line x1="30" y1={y} x2="480" y2={y} stroke="#18181b" strokeDasharray="3 3" />
                              <text x="5" y={y + 4} fill="#52525b" fontSize="8" fontFamily="monospace" fontWeight="bold">{val}%</text>
                            </g>
                          );
                        })}
                        {/* Bars */}
                        {[
                          { day: 'Lunes', val: 95, grad: 'url(#barVerde)', label: '95%' },
                          { day: 'Martes', val: 80, grad: 'url(#barCian)', label: '80%' },
                          { day: 'Miércoles', val: 88, grad: 'url(#barVerde)', label: '88%' },
                          { day: 'Jueves', val: 75, grad: 'url(#barRosa)', label: '75%' },
                          { day: 'Viernes', val: 82, grad: 'url(#barCian)', label: '82%' }
                        ].map((b, i) => {
                          const x = 50 + i * 90;
                          const w = 48;
                          const h = b.val * 1.5;
                          const y = 170 - h;
                          return (
                            <g key={b.day} className="group">
                              {/* Bar Rect */}
                              <rect x={x} y={y} width={w} height={h} fill={b.grad} rx="10" className="transition-all duration-500 hover:opacity-90 cursor-pointer" />
                              {/* Top value */}
                              <text x={x + w/2} y={y - 8} fill="#ffffff" fontSize="9" fontWeight="black" textAnchor="middle">{b.label}</text>
                              {/* Bottom day */}
                              <text x={x + w/2} y="190" fill="#a1a1aa" fontSize="10" fontWeight="black" textAnchor="middle" className="uppercase tracking-wider font-mono">{b.day}</text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  </div>

                  {/* Column 2: Heatmap Mensual (30%) */}
                  <div className="lg:col-span-3 bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-6 space-y-4 shadow-inner text-left">
                    <div className="space-y-4 text-left">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
                        <Calendar className="w-4 h-4 text-[#A8D301]" />
                        <span className="text-[11px] font-mono text-zinc-400 uppercase font-black tracking-wide">
                          HEATMAP MENSUAL
                        </span>
                      </div>
                      
                      {/* Grid 4x7 */}
                      <div className="grid grid-cols-7 gap-2 p-1.5 bg-zinc-900/30 border border-zinc-900 rounded-2xl">
                        {Array.from({ length: 28 }).map((_, idx) => {
                          const density = [
                            1, 2, 0, 1, 3, 2, 1,
                            2, 3, 1, 0, 2, 3, 2,
                            1, 0, 2, 1, 3, 1, 2,
                            3, 2, 3, 0, 2, 3, 1
                          ][idx];
                          
                          let cellColor = "bg-zinc-900 border-zinc-850"; // low/none
                          if (density === 1) cellColor = "bg-emerald-950/60 border-emerald-900/40"; // low-med
                          else if (density === 2) cellColor = "bg-emerald-800/80 border-emerald-700/50"; // med-high
                          else if (density === 3) cellColor = "bg-[#A8D301] border-brand-lime/50 shadow-[0_0_12px_rgba(168,211,1,0.35)]"; // total-neon
                          
                          return (
                            <div
                              key={idx}
                              className={`aspect-square rounded-lg border transition-all hover:scale-110 cursor-pointer ${cellColor}`}
                              title={`Día ${idx + 1}: Densidad de asistencia`}
                            />
                          );
                        })}
                      </div>

                      {/* Legends */}
                      <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500 pt-1.5 border-t border-zinc-900">
                        <span className="uppercase font-bold">Asistencia Baja</span>
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-sm bg-zinc-900 border border-zinc-850" />
                          <div className="w-2 h-2 rounded-sm bg-emerald-950/60 border border-emerald-900/40" />
                          <div className="w-2 h-2 rounded-sm bg-emerald-800/80 border border-emerald-700/50" />
                          <div className="w-2 h-2 rounded-sm bg-[#A8D301] border border-brand-lime/50" />
                        </div>
                        <span className="uppercase font-bold text-[#A8D301]">Asistencia Total</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Bottom Section: Trend Table */}
                <div className="bg-zinc-950/60 border border-zinc-900 rounded-[2rem] p-6 space-y-4 shadow-inner text-left">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#A8D301]" />
                      <h4 className="text-sm font-black uppercase tracking-wider text-zinc-200">
                        👥 TREND INDIVIDUAL DE ASISTENCIA
                      </h4>
                    </div>
                    <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-black">
                      REGISTRO EN VIVO - ÚLTIMOS 7 DÍAS
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 text-[10px] font-mono text-zinc-500 uppercase font-black">
                          <th className="py-3 px-4">Alumno</th>
                          <th className="py-3 px-4 text-center">Porcentaje</th>
                          <th className="py-3 px-4 text-center">Trend (Últimos 7 Días)</th>
                          <th className="py-3 px-4 text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900/50">
                        {[
                          { 
                            name: "JUAN PÉREZ", 
                            email: "est.juan.perez@tec.mx", 
                            pct: 92, 
                            pctColor: "text-brand-lime", 
                            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
                            dots: [true, true, false, true, true, true, true] 
                          },
                          { 
                            name: "MARÍA GARCÍA", 
                            email: "est.maria.garcia@tec.mx", 
                            pct: 65, 
                            pctColor: "text-cyan-400", 
                            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
                            dots: [false, true, true, true, true, true, false] 
                          },
                          { 
                            name: "LUIS MARTÍNEZ", 
                            email: "est.luis.mtz@tec.mx", 
                            pct: 72, 
                            pctColor: "text-amber-500", 
                            avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80",
                            dots: [false, false, true, true, true, false, true] 
                          },
                          { 
                            name: "ANA SÁNCHEZ", 
                            email: "est.ana.sanchez@tec.mx", 
                            pct: 100, 
                            pctColor: "text-brand-lime", 
                            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80",
                            dots: [true, true, true, true, true, true, true] 
                          },
                          { 
                            name: "PEDRO RODRÍGUEZ", 
                            email: "est.pedro.rod@tec.mx", 
                            pct: 92, 
                            pctColor: "text-brand-lime", 
                            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
                            dots: [true, true, false, true, true, true, true] 
                          }
                        ].map((student, idx) => (
                          <tr key={idx} className="hover:bg-zinc-900/20 transition-all group text-left">
                            {/* Foto & Nombre */}
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <img 
                                  src={student.avatar} 
                                  alt={student.name}
                                  className="w-10 h-10 rounded-full object-cover border border-zinc-800 group-hover:border-brand-lime/50 transition-all"
                                  referrerPolicy="no-referrer"
                                />
                                <div>
                                  <h5 className="text-xs font-black text-white group-hover:text-brand-lime transition-all">{student.name}</h5>
                                  <span className="text-[10px] font-mono text-zinc-500">{student.email}</span>
                                </div>
                              </div>
                            </td>
                            {/* Porcentaje */}
                            <td className="py-4 px-4 text-center">
                              <span className={`text-sm font-mono font-black ${student.pctColor}`}>{student.pct}%</span>
                            </td>
                            {/* Trend de puntos */}
                            <td className="py-4 px-4">
                              <div className="flex items-center justify-center gap-1.5">
                                {student.dots.map((present, dotIdx) => (
                                  <span 
                                    key={dotIdx}
                                    className={`w-2.5 h-2.5 rounded-full border transition-all hover:scale-125 ${present ? 'bg-brand-lime border-brand-lime/40 shadow-[0_0_8px_rgba(168,211,1,0.4)]' : 'bg-red-500 border-red-500/40 shadow-[0_0_8px_rgba(239,68,68,0.4)]'}`}
                                    title={present ? "Presente" : "Ausencia/Retardo"}
                                  />
                                ))}
                              </div>
                            </td>
                            {/* Acciones */}
                            <td className="py-4 px-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setSavedToastMsg(`🔍 Solicitando auditoría para ${student.name}...`)}
                                  className="p-2 bg-zinc-900 hover:bg-zinc-850 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
                                  title="Ver Detalle"
                                >
                                  <Search className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setSavedToastMsg(`📊 Generando reporte analítico para ${student.name}...`)}
                                  className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-brand-lime text-[10px] font-black uppercase tracking-wider rounded-lg border border-zinc-800 hover:border-zinc-700 transition-all cursor-pointer flex items-center gap-1"
                                >
                                  📊 REPORTE
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL DETALLE DE HERRAMIENTA CON GLASSMORPHISM OSCURO */}
      <AnimatePresence>
        {selectedEcosystemTool && (
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedEcosystemTool(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-zinc-950/90 border border-zinc-850 w-full max-w-xl rounded-3xl p-6 shadow-2xl relative overflow-hidden space-y-5 my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background glowing ambient light */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#A8D301]/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono bg-zinc-900 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800 uppercase">
                    {selectedEcosystemTool.category}
                  </span>
                  <span className="text-[9px] font-mono bg-[#A8D301]/10 text-[#A8D301] px-2 py-0.5 rounded border border-[#A8D301]/20 uppercase font-black">
                    {selectedEcosystemTool.status}
                  </span>
                </div>
                <button 
                  onClick={() => setSelectedEcosystemTool(null)}
                  className="text-zinc-500 hover:text-white transition-colors text-xs font-mono uppercase tracking-wider cursor-pointer"
                >
                  Cerrar ×
                </button>
              </div>

              {/* Main title and icon */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-zinc-900/60 rounded-2xl border border-zinc-850 shrink-0">
                  {getLargeIconComponent(selectedEcosystemTool.icon)}
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-black text-white">{selectedEcosystemTool.name}</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">{selectedEcosystemTool.description}</p>
                </div>
              </div>

              {/* Referral visual simulator or interactive details */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold tracking-wider block">
                  Simulación Operativa en Vivo
                </span>
                {renderEcosystemMock(selectedEcosystemTool.id)}
              </div>

              {/* Additional explanatory info block */}
              <div className="bg-zinc-900/20 border border-zinc-900 rounded-2xl p-3.5 space-y-1">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block font-bold">Resumen Técnico / Pedagógico</span>
                <p className="text-[10.5px] text-zinc-400 leading-relaxed font-sans">{selectedEcosystemTool.extendedInfo}</p>
              </div>

              {/* Performance indicators */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                {selectedEcosystemTool.metrics.map((met, i) => (
                  <div key={i} className="bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-900 text-center space-y-0.5">
                    <span className="text-[8.5px] font-mono text-zinc-500 uppercase block">{met.label}</span>
                    <span className="text-xs font-mono font-black text-white">{met.value}</span>
                  </div>
                ))}
              </div>

              {/* Action button inside modal */}
              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => setSelectedEcosystemTool(null)}
                  className="flex-1 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 text-[10.5px] font-black uppercase tracking-wider py-2.5 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all cursor-pointer text-center"
                >
                  Cerrar Vista
                </button>
                <button
                  onClick={() => {
                    setSelectedEcosystemTool(null);
                  }}
                  className="flex-1 bg-gradient-to-r from-brand-lime to-brand-green text-black text-[10.5px] font-black uppercase tracking-wider py-2.5 rounded-xl transition-all cursor-pointer text-center hover:opacity-90 font-bold"
                >
                  Sincronizar Módulo
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- SISTEMA ÉLITE UNIFICADO: FAB & MODAL --- */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* Tooltip Card (siempre visible en pantallas medianas+) */}
        <div className="hidden md:flex flex-col max-w-[280px] bg-zinc-950/95 backdrop-blur-md border border-[#A8D301]/40 p-3.5 rounded-2xl shadow-[0_0_30px_rgba(168,211,1,0.2)] text-left relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#A8D301]/5 rounded-full blur-2xl pointer-events-none" />
          <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black flex items-center gap-1.5 mb-1.5 animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-[#A8D301]" /> SISTEMA ÉLITE UNIFICADO
          </span>
          <p className="text-[10.5px] text-zinc-300 font-medium leading-relaxed">
            Siga la planeación al pie de la letra y la IA calificará automáticamente basándose en evidencias y asistencias académicas.
          </p>
        </div>

        {/* FAB Button Premium Estilo Cristal Tridimensional */}
        <button
          onClick={() => {
            setIsEliteModalOpen(true);
            setEliteActiveTab('planeacion');
          }}
          className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 via-emerald-500 to-[#A8D301] p-[3px] shadow-[0_0_30px_rgba(168,211,1,0.4)] hover:shadow-[0_0_40px_rgba(168,211,1,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center group"
          title="Abrir Sistema Élite Unificado"
        >
          {/* Sutil efecto de pulso luminoso perimetral */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500 to-[#A8D301] blur-md opacity-75 group-hover:opacity-100 transition-opacity animate-pulse pointer-events-none" />
          
          <div className="absolute inset-[3px] rounded-full bg-zinc-950 flex items-center justify-center">
            <div className="relative">
              <Brain className="w-7 h-7 text-[#A8D301] group-hover:scale-110 transition-transform duration-300" />
              <Calendar className="w-4 h-4 text-cyan-400 absolute -bottom-1 -right-1 bg-zinc-950 rounded-full p-[1px] border border-zinc-900" />
            </div>
          </div>
        </button>
      </div>

      <AnimatePresence>
        {isEliteModalOpen && (
          <div 
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto font-sans text-white text-left"
            onClick={() => {
              setIsEliteModalOpen(false);
              setSelectedAuditStudent(null);
            }}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="bg-[#050505]/98 border border-zinc-900 w-full max-w-7xl h-[88vh] rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.95)] relative overflow-hidden flex flex-col backdrop-blur-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Luces de Fondo Glowing Ambientales */}
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#A8D301]/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />

              {/* Cabecera del Entorno Unificado */}
              <div className="border-b border-zinc-900 px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 relative z-10 bg-[#070707]/90">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-[#A8D301] uppercase font-black flex items-center gap-1.5">
                    🧠 SISTEMA ÉLITE COGNITIVO UNIFICADO • TECLINGO AUTOMATIC CONTROL
                  </span>
                  <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
                    <span>CO-PILOTO OPERATIVO DOCENTE</span>
                  </h2>
                </div>

                {/* Doble Pestaña Interactiva */}
                <div className="flex items-center bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-850 self-start md:self-center">
                  <button
                    onClick={() => {
                      setEliteActiveTab('planeacion');
                      setSelectedAuditStudent(null);
                    }}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                      eliteActiveTab === 'planeacion'
                        ? 'bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-black shadow-md'
                        : 'text-zinc-400 hover:text-white border border-transparent'
                    }`}
                  >
                    <span>📑 Planeación Curricular</span>
                  </button>
                  <button
                    onClick={() => {
                      setEliteActiveTab('evaluaciones');
                    }}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                      eliteActiveTab === 'evaluaciones'
                        ? 'bg-gradient-to-r from-[#A8D301]/20 to-[#A8D301]/10 border border-[#A8D301]/30 text-[#A8D301] font-black shadow-md'
                        : 'text-zinc-400 hover:text-white border border-transparent'
                    }`}
                  >
                    <span>🤖 Evaluaciones Inteligentes</span>
                  </button>
                </div>

                <button 
                  onClick={() => {
                    setIsEliteModalOpen(false);
                    setSelectedAuditStudent(null);
                  }}
                  className="px-4 py-2 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-all text-xs font-mono uppercase tracking-wider rounded-xl border border-zinc-800 cursor-pointer self-start md:self-center"
                >
                  Cerrar ×
                </button>
              </div>

              {/* Contenido Dinámico de la Pestaña Activa */}
              <div className="flex-1 overflow-hidden flex relative z-10">
                {eliteActiveTab === 'planeacion' ? (
                  /* ==================================================================== */
                  /* TAB 1: CALENDARIOS DE PLANEACIÓN Y AUDITORÍA SEMANALES */
                  /* ==================================================================== */
                  <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col lg:flex-row gap-6">
                    {/* Bloque Izquierdo: Avance de Planeaciones */}
                    <div className="w-full lg:w-80 shrink-0 space-y-4">
                      <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                        <span className="text-xs font-mono font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                          📋 AVANCE DE PLANEACIONES
                        </span>
                        <span className="text-[10px] font-mono text-[#A8D301] font-black bg-[#A8D301]/10 px-2 py-0.5 rounded">
                          SEP A1.1
                        </span>
                      </div>

                      <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
                        {[
                          { id: "S01", title: "S01 Personal Profiles", desc: "Saludos, Presentaciones Personales y Cortesía Básica", completed: "100%" },
                          { id: "S02", title: "S02 Classroom Space", desc: "Objetos Escolares y del Aula de Clase", completed: "100%" },
                          { id: "S03", title: "S03 Family Tree", desc: "Miembros de La Familia y Relaciones Básicas", completed: "65%" },
                          { id: "S04", title: "S04 Global Citizens", desc: "Países, Nacionalidades e Idiomas del Mundo", completed: "28%" },
                          { id: "S05", title: "S05 Free Time & Sports", desc: "Pasatiempos, Deporte y Actividades Recreativas", completed: "0%" },
                          { id: "S06", title: "S06 Character Profiles", desc: "Descripción Física de Personas y Adjetivos de Aspecto", completed: "0%" },
                          { id: "S07", title: "S07 Morning Routines", desc: "Actividades de La Rutina Diaria (Por La Mañana)", completed: "0%" },
                          { id: "S08", title: "S08 Afternoon Tasks", desc: "Rutina de Trabajo y Actividades por La Tarde", completed: "0%" }
                        ].map((wk) => {
                          const isSelected = selectedEliteWeek === wk.id;
                          return (
                            <button
                              key={wk.id}
                              onClick={() => setSelectedEliteWeek(wk.id)}
                              className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer relative overflow-hidden group/wk ${
                                isSelected 
                                  ? 'bg-[#A8D301]/10 border-[#A8D301]/40 shadow-[0_0_15px_rgba(168,211,1,0.05)]' 
                                  : 'bg-zinc-950/40 border-zinc-900/60 hover:border-zinc-800'
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2 mb-1.5">
                                <h4 className={`text-xs font-black uppercase tracking-tight ${isSelected ? 'text-[#A8D301]' : 'text-zinc-200'}`}>
                                  {wk.title}
                                </h4>
                                <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-md ${
                                  wk.completed === '100%' 
                                    ? 'bg-emerald-500/10 text-emerald-400' 
                                    : wk.completed === '0%' 
                                      ? 'bg-zinc-900 text-zinc-500' 
                                      : 'bg-amber-500/10 text-amber-400'
                                }`}>
                                  {wk.completed}
                                </span>
                              </div>
                              <p className="text-[10.5px] text-zinc-400 leading-snug font-sans font-medium line-clamp-1">{wk.desc}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bloque Derecho: Detalles Curriculares - Dinámico */}
                    {(() => {
                      const activeWkData = [
                        { id: "S01", title: "S01 Personal Profiles", desc: "Saludos, Presentaciones Personales y Cortesía Básica", completed: "100%", level: "A1.1", unit: "UNIDAD 1: PERSONAL PROFILES", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Excelente índice de participación al inicio del ciclo académico.", syllabus: "Saludos, Presentaciones Personales y Cortesía Básica", syllabusProgress: 100, audits: ["VALIDAR PRONOMBRES PERSONALES SUJETO (I, YOU, HE, SHE, IT) EN EL PLACEMENT TEST", "GARANTIZAR SIMULACIÓN SÍNCRONA REACTIVA ORAL DE PRESENTACIÓN PERSONAL"], kpis: [{ name: "Evidencia de Tarjeta de Contacto Personal", date: "12 Sep 11:59 PM", accredited: "Sí" }, { name: "Audio de Presentación de 1 Minuto", date: "12 Sep 11:59 PM", accredited: "Sí" }] },
                        { id: "S02", title: "S02 Classroom Space", desc: "Objetos Escolares y del Aula de Clase", completed: "100%", level: "A1.1", unit: "UNIDAD 2: CLASSROOM SPACE", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Materiales y simulaciones completados exitosamente por la plantilla escolar.", syllabus: "Identificación de mobiliario escolar y preposiciones de lugar.", syllabusProgress: 100, audits: ["VALIDAR VOCABULARIO DE OBJETOS COMUNES", "EJECUTAR DINÁMICA DE SEÑALAMIENTO EN VIVO"], kpis: [{ name: "Práctica de Vocabulario (Libro Virtual)", date: "19 Sep 11:59 PM", accredited: "Sí" }] },
                        { id: "S03", title: "S03 Family Tree", desc: "Miembros de La Familia y Relaciones Básicas", completed: "65%", level: "A1.1", unit: "UNIDAD 3: FAMILY TREE", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Progreso regular. Se sugiere reforzar los pronombres posesivos.", syllabus: "Descripción de miembros familiares directos e indirectos.", syllabusProgress: 65, audits: ["REPASAR PRONOMBRES POSESIVOS (MY, YOUR, HIS, HER)", "COMPLETAR MAPA DE PARENTESCO INDIVIDUAL"], kpis: [{ name: "Árbol Genealógico Ilustrado", date: "26 Sep 11:59 PM", accredited: "Pendiente" }] },
                        { id: "S04", title: "S04 Global Citizens", desc: "Países, Nacionalidades e Idiomas del Mundo", completed: "28%", level: "A1.1", unit: "UNIDAD 4: GLOBAL CITIZENS", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Recién iniciado. Estudiantes entusiasmados por la simulación diplomática.", syllabus: "Estructura 'Where are you from?' e idiomas oficiales.", syllabusProgress: 28, audits: ["EJERCITAR PRONUNCIACIÓN DE PAÍSES CLAVE", "COMPLETAR JUEGO DE ROL GEOGRÁFICO EN AUDITORIO"], kpis: [{ name: "Evidencia de Pasaporte Simulado", date: "03 Oct 11:59 PM", accredited: "Pendiente" }] },
                        { id: "S05", title: "S05 Free Time & Sports", desc: "Pasatiempos, Deporte y Actividades Recreativas", completed: "0%", level: "A1.1", unit: "UNIDAD 5: FREE TIME & SPORTS", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Pendiente de inicio.", syllabus: "Verbos de acción y frecuencia básica.", syllabusProgress: 0, audits: ["ESTABLECER MÓDULO DE DEPORTES", "AUDITAR AUDIO DE RUTINA DE EJERCICIO"], kpis: [{ name: "Audio de Rutina Favorita", date: "10 Oct 11:59 PM", accredited: "No" }] },
                        { id: "S06", title: "S06 Character Profiles", desc: "Descripción Física de Personas y Adjetivos de Aspecto", completed: "0%", level: "A1.1", unit: "UNIDAD 6: CHARACTER PROFILES", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Pendiente de inicio.", syllabus: "Uso de adjetivos calificativos y estructura física.", syllabusProgress: 0, audits: ["GARANTIZAR EVALUACIÓN DE ADJETIVOS", "CREAR AVATAR TEXTUAL EN TIEMPO REAL"], kpis: [] },
                        { id: "S07", title: "S07 Morning Routines", desc: "Actividades de La Rutina Diaria (Por La Mañana)", completed: "0%", level: "A1.1", unit: "UNIDAD 7: MORNING ROUTINES", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Pendiente de inicio.", syllabus: "Uso del presente simple en primera persona.", syllabusProgress: 0, audits: [], kpis: [] },
                        { id: "S08", title: "S08 Afternoon Tasks", desc: "Rutina de Trabajo y Actividades por La Tarde", completed: "0%", level: "A1.1", unit: "UNIDAD 8: AFTERNOON TASKS", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Pendiente de inicio.", syllabus: "Actividades vespertinas y nocturnas.", syllabusProgress: 0, audits: [], kpis: [] }
                      ].find(x => x.id === selectedEliteWeek) || { id: "S01", title: "S01 Personal Profiles", desc: "Saludos, Presentaciones Personales y Cortesía Básica", completed: "100%", level: "A1.1", unit: "UNIDAD 1: PERSONAL PROFILES", teacher: "PROF. ALEJANDRO ORTEGA", validation: "Excelente índice de participación al inicio del ciclo académico.", syllabus: "Saludos, Presentaciones Personales y Cortesía Básica", syllabusProgress: 100, audits: ["VALIDAR PRONOMBRES PERSONALES SUJETO (I, YOU, HE, SHE, IT) EN EL PLACEMENT TEST", "GARANTIZAR SIMULACIÓN SÍNCRONA REACTIVA ORAL DE PRESENTACIÓN PERSONAL"], kpis: [{ name: "Evidencia de Tarjeta de Contacto Personal", date: "12 Sep 11:59 PM", accredited: "Sí" }, { name: "Audio de Presentación de 1 Minuto", date: "12 Sep 11:59 PM", accredited: "Sí" }] };

                      return (
                        <div className="flex-1 bg-[#090a0b]/60 border border-zinc-900 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
                          
                          {/* Fila superior: Unidad y Docente */}
                          <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-4">
                              <div className="flex items-center gap-2.5">
                                <span className="p-2 bg-cyan-500/10 rounded-xl border border-cyan-500/20 text-cyan-400">
                                  <Calendar className="w-5 h-5" />
                                </span>
                                <div>
                                  <h3 className="text-sm font-mono text-zinc-400 uppercase tracking-wider font-black">
                                    DETALLES CURRICULARES - {activeWkData.id === "S01" ? "SEMANA 1" : `SEMANA ${parseInt(activeWkData.id.replace("S", ""))}`}
                                  </h3>
                                  <p className="text-xs text-[#A8D301] font-bold">{activeWkData.title}</p>
                                </div>
                              </div>
                              <button 
                                onClick={() => setSavedToastMsg(`📅 Abriendo cronograma general del nivel ${activeWkData.level}...`)}
                                className="bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 text-[10.5px] font-black uppercase tracking-wider px-4 py-2.5 rounded-xl border border-cyan-500/25 cursor-pointer transition-all flex items-center gap-1.5 self-start sm:self-center"
                              >
                                <Calendar className="w-3.5 h-3.5" />
                                <span>📅 CRONOGRAMA GENERAL</span>
                              </button>
                            </div>

                            {/* Campos del Syllabus */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-black/40 border border-zinc-900 p-4 rounded-2xl">
                                <span className="text-[9.5px] font-mono text-zinc-500 uppercase block font-bold mb-1">UNIDAD DEL LIBRO</span>
                                <span className="text-sm font-black text-white">{activeWkData.unit}</span>
                              </div>
                              <div className="bg-black/40 border border-zinc-900 p-4 rounded-2xl">
                                <span className="text-[9.5px] font-mono text-zinc-500 uppercase block font-bold mb-1">DOCENTE IMPARTIDOR</span>
                                <span className="text-sm font-black text-white">{activeWkData.teacher}</span>
                              </div>
                            </div>

                            {/* Tema general */}
                            <div className="bg-zinc-950/80 border border-cyan-500/30 p-5 rounded-2xl space-y-3 shadow-[0_4px_20px_rgba(6,182,212,0.03)] relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
                              <span className="text-[9.5px] font-mono text-cyan-400 uppercase block font-black">TEMA GENERAL (SYLLABUS)</span>
                              <p className="text-sm font-black text-zinc-200">{activeWkData.syllabus}</p>
                              <div className="space-y-1.5 pt-1.5">
                                <div className="flex justify-between items-center text-[10px] font-mono">
                                  <span className="text-zinc-500 uppercase font-black">ESTRUCTURA IMPARTIDA / ACREDITADA</span>
                                  <span className="text-cyan-400 font-black">{activeWkData.syllabusProgress}% completado</span>
                                </div>
                                <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-850">
                                  <div 
                                    className="h-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)] transition-all duration-500" 
                                    style={{ width: `${activeWkData.syllabusProgress}%` }}
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Auditoría de cumplimiento escolar */}
                            {activeWkData.audits.length > 0 && (
                              <div className="space-y-2.5">
                                <span className="text-[9.5px] font-mono text-zinc-400 uppercase block font-black">AUDITORÍA DE CUMPLIMIENTO ESCOLAR:</span>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {activeWkData.audits.map((aud, idx) => (
                                    <div key={idx} className="bg-[#050505]/80 border border-zinc-850 p-4 rounded-2xl flex items-start gap-3">
                                      <div className="p-1 bg-[#A8D301]/10 rounded-lg text-[#A8D301] border border-[#A8D301]/20 mt-0.5">
                                        <Check className="w-3.5 h-3.5" />
                                      </div>
                                      <div className="space-y-0.5">
                                        <p className="text-[11px] font-bold text-zinc-100 uppercase tracking-tight leading-normal">{aud}</p>
                                        <span className="text-[9px] font-mono text-zinc-500 uppercase block font-medium">Acción Académica Obligatoria</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* KPIs y Entregables */}
                            {activeWkData.kpis.length > 0 && (
                              <div className="space-y-2.5">
                                <span className="text-[9.5px] font-mono text-zinc-400 uppercase block font-black">KPIS / ENTREGABLES PROGRAMADOS:</span>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {activeWkData.kpis.map((kp, idx) => (
                                    <div key={idx} className="bg-zinc-950/60 border border-zinc-900 p-4 rounded-2xl flex items-center justify-between gap-4">
                                      <div className="flex items-center gap-3">
                                        <span className="text-xl">📄</span>
                                        <div>
                                          <h5 className="text-[11.5px] font-black text-white uppercase tracking-tight">{kp.name}</h5>
                                          <p className="text-[9.5px] font-mono text-zinc-500">Entrega Máxima: {kp.date}</p>
                                        </div>
                                      </div>
                                      <div className="shrink-0">
                                        <span className={`px-2.5 py-1 text-[9.5px] font-mono font-black rounded-lg border uppercase ${
                                          kp.accredited === 'Sí' 
                                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                            : kp.accredited === 'No' 
                                              ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                                              : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                        }`}>
                                          Acreditada {kp.accredited === 'Sí' ? '✔ Sí' : kp.accredited}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Sello de validación directiva en el footer del bloque derecho */}
                          <div className="mt-6 pt-5 border-t border-zinc-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex-1 bg-amber-500/5 border border-amber-500/15 p-4 rounded-2xl text-left relative overflow-hidden flex items-start gap-3">
                              <span className="text-xl mt-0.5">🏆</span>
                              <div className="space-y-1">
                                <span className="text-[9px] font-mono text-amber-500 uppercase block font-black tracking-wider">🏅 SELLO DE VALIDACIÓN DIRECTIVA</span>
                                <p className="text-xs text-zinc-300 font-medium italic">"{activeWkData.validation}"</p>
                              </div>
                            </div>
                            <button
                              onClick={() => setSavedToastMsg(`✏️ Cargando editor de plan docente para ${activeWkData.id}...`)}
                              className="px-5 py-3 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white text-xs font-black uppercase tracking-wider rounded-xl border border-zinc-800 transition-all cursor-pointer self-end shrink-0"
                            >
                              EDITAR PLAN
                            </button>
                          </div>

                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  /* ==================================================================== */
                  /* TAB 2: EVALUACIONES Y SUGERENCIAS IA */
                  /* ==================================================================== */
                  <div className="flex-1 overflow-hidden flex flex-col md:flex-row p-6 md:p-8 gap-6">
                    <div className="flex-1 overflow-y-auto space-y-6 pr-1">
                      
                      {/* Carrusel Superior de Grupos */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
                        {[
                          { id: "g1", title: "ING. SISTEMAS - 4° A", desc: "INGENIERÍA EN SISTEMAS COMPUTACIONALES", progress: "82%", attendance: "94%", enRiesgo: "2 ALUM." },
                          { id: "g2", title: "ING. INDUSTRIAL - 2° B", desc: "INGENIERÍA INDUSTRIAL", progress: "75%", attendance: "88%", enRiesgo: "5 ALUM." },
                          { id: "g3", title: "ING. CIVIL - 1° C", desc: "INGENIERÍA CIVIL", progress: "68%", attendance: "81%", enRiesgo: "4 ALUM." },
                          { id: "g4", title: "LIC. ADMINISTRACIÓN - 3° A", desc: "LICENCIATURA EN ADMINISTRACIÓN", progress: "89%", attendance: "98%", enRiesgo: "1 ALUM." }
                        ].map((grp) => {
                          const isSelected = selectedEliteGroup === grp.id;
                          return (
                            <button
                              key={grp.id}
                              onClick={() => {
                                setSelectedEliteGroup(grp.id);
                                setSelectedAuditStudent(null);
                              }}
                              className={`text-left p-4 rounded-[1.8rem] border transition-all duration-200 cursor-pointer relative overflow-hidden group/gp ${
                                isSelected 
                                  ? 'bg-[#A8D301]/10 border-[#A8D301]/45 shadow-[0_0_20px_rgba(168,211,1,0.06)]' 
                                  : 'bg-zinc-950/40 border-zinc-900/60 hover:border-zinc-850'
                              }`}
                            >
                              {/* Glowing border top */}
                              <div className={`absolute top-0 inset-x-0 h-[3px] transition-colors ${isSelected ? 'bg-[#A8D301]' : 'bg-transparent'}`} />
                              
                              <div className="space-y-2 relative z-10">
                                <div>
                                  <h4 className={`text-sm font-black uppercase tracking-tight ${isSelected ? 'text-[#A8D301]' : 'text-zinc-200'}`}>
                                    {grp.title}
                                  </h4>
                                  <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider truncate mt-0.5">{grp.desc}</p>
                                </div>
                                
                                <hr className="border-zinc-900/80" />

                                <div className="grid grid-cols-3 gap-1 text-[9.5px] font-mono">
                                  <div className="text-center bg-black/40 p-1.5 rounded-lg border border-zinc-900">
                                    <span className="text-zinc-500 uppercase block font-black leading-none">PROG</span>
                                    <strong className="text-white block mt-1 font-bold">{grp.progress}</strong>
                                  </div>
                                  <div className="text-center bg-black/40 p-1.5 rounded-lg border border-zinc-900">
                                    <span className="text-zinc-500 uppercase block font-black leading-none">ASIST</span>
                                    <strong className="text-white block mt-1 font-bold">{grp.attendance}</strong>
                                  </div>
                                  <div className="text-center bg-black/40 p-1.5 rounded-lg border border-zinc-900">
                                    <span className="text-zinc-500 uppercase block font-black leading-none">RIESGO</span>
                                    <strong className="text-amber-500 block mt-1 font-black animate-pulse">{grp.enRiesgo}</strong>
                                  </div>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Tabla Central de Calificaciones */}
                      <div className="bg-[#0c0d0e]/60 border border-zinc-900 rounded-[2rem] p-6 space-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-[#A8D301] uppercase tracking-widest font-black block">
                            ⚡ PANEL DE EVALUACIÓN: {selectedEliteGroup === 'g1' ? "ING. SISTEMAS - 4° A" : selectedEliteGroup === 'g2' ? "ING. INDUSTRIAL - 2° B" : selectedEliteGroup === 'g3' ? "ING. CIVIL - 1° C" : "LIC. ADMINISTRACIÓN - 3° A"}
                          </span>
                          <p className="text-[11.5px] text-zinc-400 leading-relaxed font-sans font-medium">
                            El asistente propone calificaciones basándose en el ecosistema completo (tareas, libro virtual, prácticas de IA y asistencias desde el Data Lake). Como docente, tú posees el control absoluto: edita cualquier celda o haz clic en <strong>AUDITAR AI</strong> para auditar el razonamiento detrás de cada propuesta de nota.
                          </p>
                        </div>

                        {/* Roster de Alumnos */}
                        <div className="border border-zinc-900 rounded-2xl overflow-hidden bg-zinc-950/25">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-zinc-900 bg-zinc-950/80 text-zinc-500 text-[10px] font-mono font-black uppercase tracking-wider">
                                <th className="p-4 pl-5">ALUMNO</th>
                                <th className="p-4 text-center">SPEAKING</th>
                                <th className="p-4 text-center">LISTENING</th>
                                <th className="p-4 text-center">READING</th>
                                <th className="p-4 text-center">WRITING</th>
                                <th className="p-4 text-center">GRAMMAR</th>
                                <th className="p-4 text-center">PROPUESTA FINAL</th>
                                <th className="p-4 text-right pr-5">AUDITORÍA IA</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-900/60 font-mono text-xs text-zinc-300">
                              {[
                                { id: "STU-001", name: "JEAN PÉREZ", email: "jean.perez@teclingo.edu", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80", status: "corriente" },
                                { id: "STU-002", name: "MARÍA GARCÍA", email: "maria.garcia@teclingo.edu", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80", status: "corriente" },
                                { id: "STU-003", name: "LUIS MARTÍNEZ", email: "luis.martinez@teclingo.edu", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80", status: "riesgo" },
                                { id: "STU-004", name: "ANA SÁNCHEZ", email: "ana.sanchez@teclingo.edu", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80", status: "corriente" },
                                { id: "STU-005", name: "PEDRO RODRÍGUEZ", email: "pedro.rodriguez@teclingo.edu", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", status: "corriente" },
                                { id: "STU-006", name: "SOFÍA LÓPEZ", email: "sofia.lopez@teclingo.edu", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80", status: "corriente" },
                                { id: "STU-007", name: "HÉCTOR VALENZUELA", email: "hector.v@teclingo.edu", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", status: "preventivo" },
                                { id: "STU-008", name: "ELENA DÍAZ", email: "elena.diaz@teclingo.edu", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80", status: "corriente" }
                              ].map((st) => {
                                const currentAverage = (
                                  (eliteStudentScores[st.id]?.speaking +
                                    eliteStudentScores[st.id]?.listening +
                                    eliteStudentScores[st.id]?.reading +
                                    eliteStudentScores[st.id]?.writing +
                                    eliteStudentScores[st.id]?.grammar) / 5
                                ).toFixed(1);
                                const isAtRisk = parseFloat(currentAverage) < 7.0;

                                return (
                                  <tr key={st.id} className="hover:bg-zinc-900/20 transition-all">
                                    {/* Alumno Profile cell */}
                                    <td className="p-4 pl-5">
                                      <div className="flex items-center gap-3">
                                        <div className="relative shrink-0">
                                          <img 
                                            src={st.avatar} 
                                            alt={st.name} 
                                            className="w-10 h-10 rounded-full object-cover border border-zinc-800"
                                            referrerPolicy="no-referrer"
                                          />
                                          <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-zinc-950 ${
                                            st.status === 'riesgo' 
                                              ? 'bg-amber-500' 
                                              : st.status === 'preventivo'
                                                ? 'bg-yellow-400'
                                                : 'bg-emerald-500'
                                          }`} />
                                        </div>
                                        <div className="space-y-0.5">
                                          <span className="text-xs font-black text-white block tracking-tight uppercase leading-none">{st.name}</span>
                                          <span className="text-[9px] text-zinc-500 uppercase tracking-widest block">ID: {st.id}</span>
                                        </div>
                                      </div>
                                    </td>

                                    {/* Speaking input cell */}
                                    <td className="p-4 text-center">
                                      <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.1"
                                        value={eliteStudentScores[st.id]?.speaking ?? 0}
                                        onChange={(e) => {
                                          const val = parseFloat(parseFloat(e.target.value).toFixed(1));
                                          if (isNaN(val) || val < 0 || val > 10) return;
                                          setEliteStudentScores((prev: any) => ({
                                            ...prev,
                                            [st.id]: { ...prev[st.id], speaking: val }
                                          }));
                                        }}
                                        className="w-14 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-[#A8D301] text-white text-center py-1.5 rounded-xl font-bold transition-all focus:outline-none focus:ring-1 focus:ring-[#A8D301]/25"
                                      />
                                    </td>

                                    {/* Listening input cell */}
                                    <td className="p-4 text-center">
                                      <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.1"
                                        value={eliteStudentScores[st.id]?.listening ?? 0}
                                        onChange={(e) => {
                                          const val = parseFloat(parseFloat(e.target.value).toFixed(1));
                                          if (isNaN(val) || val < 0 || val > 10) return;
                                          setEliteStudentScores((prev: any) => ({
                                            ...prev,
                                            [st.id]: { ...prev[st.id], listening: val }
                                          }));
                                        }}
                                        className="w-14 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-[#A8D301] text-white text-center py-1.5 rounded-xl font-bold transition-all focus:outline-none focus:ring-1 focus:ring-[#A8D301]/25"
                                      />
                                    </td>

                                    {/* Reading input cell */}
                                    <td className="p-4 text-center">
                                      <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.1"
                                        value={eliteStudentScores[st.id]?.reading ?? 0}
                                        onChange={(e) => {
                                          const val = parseFloat(parseFloat(e.target.value).toFixed(1));
                                          if (isNaN(val) || val < 0 || val > 10) return;
                                          setEliteStudentScores((prev: any) => ({
                                            ...prev,
                                            [st.id]: { ...prev[st.id], reading: val }
                                          }));
                                        }}
                                        className="w-14 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-[#A8D301] text-white text-center py-1.5 rounded-xl font-bold transition-all focus:outline-none focus:ring-1 focus:ring-[#A8D301]/25"
                                      />
                                    </td>

                                    {/* Writing input cell */}
                                    <td className="p-4 text-center">
                                      <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.1"
                                        value={eliteStudentScores[st.id]?.writing ?? 0}
                                        onChange={(e) => {
                                          const val = parseFloat(parseFloat(e.target.value).toFixed(1));
                                          if (isNaN(val) || val < 0 || val > 10) return;
                                          setEliteStudentScores((prev: any) => ({
                                            ...prev,
                                            [st.id]: { ...prev[st.id], writing: val }
                                          }));
                                        }}
                                        className="w-14 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-[#A8D301] text-white text-center py-1.5 rounded-xl font-bold transition-all focus:outline-none focus:ring-1 focus:ring-[#A8D301]/25"
                                      />
                                    </td>

                                    {/* Grammar input cell */}
                                    <td className="p-4 text-center">
                                      <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.1"
                                        value={eliteStudentScores[st.id]?.grammar ?? 0}
                                        onChange={(e) => {
                                          const val = parseFloat(parseFloat(e.target.value).toFixed(1));
                                          if (isNaN(val) || val < 0 || val > 10) return;
                                          setEliteStudentScores((prev: any) => ({
                                            ...prev,
                                            [st.id]: { ...prev[st.id], grammar: val }
                                          }));
                                        }}
                                        className="w-14 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-[#A8D301] text-white text-center py-1.5 rounded-xl font-bold transition-all focus:outline-none focus:ring-1 focus:ring-[#A8D301]/25"
                                      />
                                    </td>

                                    {/* Propuesta Final (Average computed automatically) */}
                                    <td className="p-4 text-center">
                                      <span className={`px-3 py-1 rounded-full text-xs font-black font-mono border ${
                                        isAtRisk 
                                          ? 'bg-amber-500/15 border-amber-500/30 text-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.15)] animate-pulse' 
                                          : 'bg-[#A8D301]/10 border-[#A8D301]/20 text-[#A8D301]'
                                      }`}>
                                        {currentAverage}
                                      </span>
                                    </td>

                                    {/* Action Column */}
                                    <td className="p-4 text-right pr-5">
                                      <button
                                        onClick={() => setSelectedAuditStudent(st)}
                                        className="px-3.5 py-1.5 bg-[#A8D301]/10 hover:bg-[#A8D301]/25 border border-[#A8D301]/30 text-[#A8D301] rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1 ml-auto"
                                      >
                                        <span>🔍</span>
                                        <span>AUDITAR AI</span>
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                    </div>

                    {/* Sub-Panel Lateral Derecho de Contexto Base (Slide out) */}
                    <AnimatePresence>
                      {selectedAuditStudent && (() => {
                        const scoreData = eliteStudentScores[selectedAuditStudent.id];
                        const origData = originalEliteScores[selectedAuditStudent.id];
                        let modifCount = 0;
                        if (scoreData && origData) {
                          if (scoreData.speaking !== origData.speaking) modifCount++;
                          if (scoreData.listening !== origData.listening) modifCount++;
                          if (scoreData.reading !== origData.reading) modifCount++;
                          if (scoreData.writing !== origData.writing) modifCount++;
                          if (scoreData.grammar !== origData.grammar) modifCount++;
                        }
                        const finalProp = (
                          (scoreData.speaking +
                            scoreData.listening +
                            scoreData.reading +
                            scoreData.writing +
                            scoreData.grammar) / 5
                        ).toFixed(1);

                        // Audit explanations for selected student
                        const auditExp = auditDetailsMap[selectedAuditStudent.id] || {
                          speaking: { score: `${scoreData.speaking} / 10`, text: "Evaluado mediante simulaciones prácticas y audios síncronos en plataforma." },
                          listening: { score: `${scoreData.listening} / 10`, text: "Comprensión general de audios grabados y lecturas asistidas virtuales." },
                          reading: { score: `${scoreData.reading} / 10`, text: "Participación en lecturas y entrega general de ensayos sintácticos programados." },
                          assistances: "Sincronizado con Data Lake. Pases de lista regulares mediante QR institucional.",
                          consistency: "Consistencia de estudio moderada y accesos esporádicos los fines de semana."
                        };

                        return (
                          <motion.div
                            initial={{ x: 400, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 400, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 120, damping: 20 }}
                            className="w-full md:w-96 shrink-0 bg-[#070809]/95 border-l border-zinc-900 p-6 flex flex-col justify-between overflow-y-auto space-y-6 relative h-full rounded-[2rem]"
                          >
                            {/* Glow accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#A8D301]/5 rounded-full blur-[40px] pointer-events-none" />

                            <div className="space-y-5">
                              {/* Header del Sub-Panel */}
                              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                                <div className="space-y-0.5">
                                  <span className="text-[9px] font-mono tracking-widest text-[#A8D301] uppercase font-black block">
                                    ⚡ AUDITORÍA DE RENDIMIENTO AI
                                  </span>
                                  <h4 className="text-sm font-black text-white tracking-tight uppercase">DESGLOSE ANALÍTICO</h4>
                                </div>
                                <button
                                  onClick={() => setSelectedAuditStudent(null)}
                                  className="p-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 rounded-lg text-zinc-400 hover:text-white transition-all cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {/* Ficha del Alumno Activo */}
                              <div className="bg-zinc-950/60 border border-zinc-900 p-4 rounded-2xl flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  <img 
                                    src={selectedAuditStudent.avatar} 
                                    alt={selectedAuditStudent.name} 
                                    className="w-12 h-12 rounded-xl object-cover border border-zinc-800 shadow-md"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div>
                                    <h5 className="text-xs font-black text-white uppercase tracking-tight">{selectedAuditStudent.name}</h5>
                                    <span className="text-[9px] font-mono text-zinc-500">ID: {selectedAuditStudent.id}</span>
                                    <div className="flex items-center gap-1 mt-1">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                      <span className="text-[8.5px] font-mono text-zinc-400 uppercase tracking-wider">PROPUESTA GRUPAL: 8.5</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="text-right space-y-1.5">
                                  <div className="bg-zinc-900 p-1.5 rounded-xl border border-zinc-850 text-center min-w-[70px]">
                                    <span className="text-[8px] font-mono text-zinc-500 uppercase block font-bold leading-none">PROPUESTA AI</span>
                                    <strong className="text-sm font-mono font-black text-[#A8D301] block mt-1">{finalProp}</strong>
                                  </div>
                                  <div className="text-[9px] font-mono text-zinc-500 uppercase">
                                    MODIF: <span className="text-amber-500 font-bold">{modifCount} / 5</span>
                                  </div>
                                </div>
                              </div>

                              {/* Evidencia Detallada por Habilidad (5 categorías + asistencias) */}
                              <div className="space-y-3.5">
                                <span className="text-[9px] font-mono text-zinc-400 uppercase block font-black">EVIDENCIA DETALLADA POR HABILIDAD:</span>

                                {/* speaking */}
                                <div className="bg-zinc-950/40 border border-zinc-900 p-3.5 rounded-xl space-y-1.5 text-left">
                                  <div className="flex justify-between items-center text-[10.5px] font-bold">
                                    <span className="text-cyan-400 uppercase">SPEAKING SKILLS (LAB IA)</span>
                                    <span className="text-zinc-300 font-mono font-black">{scoreData.speaking} / 10</span>
                                  </div>
                                  <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">{auditExp.speaking.text}</p>
                                </div>

                                {/* listening */}
                                <div className="bg-zinc-950/40 border border-zinc-900 p-3.5 rounded-xl space-y-1.5 text-left">
                                  <div className="flex justify-between items-center text-[10.5px] font-bold">
                                    <span className="text-cyan-400 uppercase">LISTENING SKILLS (VIRTUAL BOOK)</span>
                                    <span className="text-zinc-300 font-mono font-black">{scoreData.listening} / 10</span>
                                  </div>
                                  <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">{auditExp.listening.text}</p>
                                </div>

                                {/* reading & writing */}
                                <div className="bg-zinc-950/40 border border-zinc-900 p-3.5 rounded-xl space-y-1.5 text-left">
                                  <div className="flex justify-between items-center text-[10.5px] font-bold">
                                    <span className="text-cyan-400 uppercase">READING & WRITING (TAREAS)</span>
                                    <span className="text-zinc-300 font-mono font-black">{( (scoreData.reading + scoreData.writing) / 2 ).toFixed(1)} / 10</span>
                                  </div>
                                  <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">{auditExp.reading.text}</p>
                                </div>

                                {/* assistances */}
                                <div className="bg-[#050505] border border-zinc-900 p-3.5 rounded-xl space-y-1.5 text-left">
                                  <div className="flex justify-between items-center text-[10px] font-bold">
                                    <span className="text-[#A8D301] uppercase font-black">ASISTENCIAS Y QR (DATA LAKE)</span>
                                    <span className="text-emerald-400 font-mono font-black text-[9px] uppercase tracking-wider bg-emerald-500/10 px-1.5 py-0.5 rounded">Sincronizado</span>
                                  </div>
                                  <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">{auditExp.assistances}</p>
                                </div>

                                {/* study consistency */}
                                <div className="bg-[#050505] border border-zinc-900 p-3.5 rounded-xl space-y-1.5 text-left">
                                  <span className="text-[9.5px] font-mono text-[#A8D301] uppercase block font-black flex items-center gap-1">
                                    <span>⚡</span> CONSISTENCIA DE ESTUDIO AI
                                  </span>
                                  <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">{auditExp.consistency}</p>
                                </div>
                              </div>
                            </div>

                            {/* Footer del Sub-Panel */}
                            <div className="pt-4 border-t border-zinc-900 flex flex-col gap-2 shrink-0">
                              <button
                                onClick={() => setSelectedAuditStudent(null)}
                                className="w-full text-center py-2.5 text-xs text-zinc-500 hover:text-zinc-300 font-bold uppercase tracking-wider cursor-pointer transition-colors"
                              >
                                CERRAR AUDITORÍA
                              </button>
                              <button
                                onClick={() => {
                                  setSavedToastMsg(`Propuestas de evaluación validadas para ${selectedAuditStudent.name} con éxito.`);
                                  setSelectedAuditStudent(null);
                                }}
                                className="w-full text-center py-3 bg-[#A8D301] hover:bg-brand-green text-zinc-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all shadow-[0_0_15px_rgba(168,211,1,0.2)] hover:shadow-[0_0_20px_rgba(168,211,1,0.3)] font-black"
                              >
                                ACEPTAR PROPUESTAS
                              </button>
                            </div>

                          </motion.div>
                        );
                      })()}
                    </AnimatePresence>

                  </div>
                )}
              </div>

              {/* Pie del Entorno Unificado */}
              <div className="border-t border-zinc-900 px-8 py-4 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between text-[10px] font-mono text-zinc-500 uppercase bg-[#050505] z-10">
                <span>ESTADO: SISTEMA ÉLITE ONLINE</span>
                <span>TECLINGO CONTROL COGNITIVO • FIRMA CRIPTOGRÁFICA ACTIVA</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
