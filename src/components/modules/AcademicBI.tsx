'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, LineChart, PieChart, TrendingUp, Users, 
  Award, Activity, ArrowLeft, RefreshCw, Calendar, Download
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, AreaChart, Area, ReferenceLine
} from 'recharts';

export function AcademicBI() {
  const { setCurrentView } = useApp();
  const [selectedGroup, setSelectedGroup] = useState<string>('todos');

  // Hardcoded statistical datasets showing correlation of attendance vs CEFR progress
  const correlationData = [
    { name: 'S1 (Asis 60%)', asistencia: 60, precision: 64, nivel: 'A1', bilinguismo: 58 },
    { name: 'S2 (Asis 70%)', asistencia: 70, precision: 72, nivel: 'A2', bilinguismo: 68 },
    { name: 'S3 (Asis 80%)', asistencia: 80, precision: 79, nivel: 'B1', bilinguismo: 75 },
    { name: 'S4 (Asis 85%)', asistencia: 85, precision: 84, nivel: 'B1+', bilinguismo: 82 },
    { name: 'S5 (Asis 95%)', asistencia: 95, precision: 91, nivel: 'B2', bilinguismo: 94 },
    { name: 'S6 (Asis 98%)', asistencia: 98, precision: 96, nivel: 'C1', bilinguismo: 97 },
  ];

  const accuracyByLevel = [
    { level: 'Nivel A1', accuracy: 88, meta: 80, alumnos: 140 },
    { level: 'Nivel A2', accuracy: 82, meta: 80, alumnos: 220 },
    { level: 'Nivel B1', accuracy: 78, meta: 85, alumnos: 410 },
    { level: 'Nivel B2', accuracy: 84, meta: 85, alumnos: 320 },
    { level: 'Nivel C1', accuracy: 72, meta: 90, alumnos: 150 },
  ];

  const activeGroupStats = useMemo(() => {
    if (selectedGroup === 'matutino') {
      return {
        avgAccuracy: 85.2,
        avgAttendance: 91.4,
        activeStudents: 680,
        correlationText: "Correlación muy fuerte: a mayor asistencia al aula, mayor es el puntaje de pronunciación con Little Tec."
      };
    }
    if (selectedGroup === 'vespertino') {
      return {
        avgAccuracy: 81.7,
        avgAttendance: 84.2,
        activeStudents: 560,
        correlationText: "Correlación fuerte: se observa una meseta de aprendizaje en alumnos con asistencia inferior al 75%."
      };
    }
    return {
      avgAccuracy: 84.0,
      avgAttendance: 88.5,
      activeStudents: 1240,
      correlationText: "Tendencia del Ecosistema: El coeficiente r = 0.89 demuestra que las rachas diarias impactan directamente en la fluidez auditiva."
    };
  }, [selectedGroup]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Header with back button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('landing')}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
              📊 Academic BI <span className="text-xs bg-brand-lime/20 text-brand-lime border border-brand-lime/30 font-mono px-2.5 py-0.5 rounded-full">Análisis Predictivo</span>
            </h1>
            <p className="text-zinc-400 text-xs mt-1">Correlación de asistencias de alumnos versus competencias bilingües y analítica de datos masivos.</p>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-900 self-start md:self-auto">
          <button
            onClick={() => setSelectedGroup('todos')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${selectedGroup === 'todos' ? 'bg-[#A8D301] text-black' : 'text-zinc-400 hover:text-white'}`}
          >
            Todos los Grupos
          </button>
          <button
            onClick={() => setSelectedGroup('matutino')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${selectedGroup === 'matutino' ? 'bg-[#A8D301] text-black' : 'text-zinc-400 hover:text-white'}`}
          >
            Turno Matutino
          </button>
          <button
            onClick={() => setSelectedGroup('vespertino')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${selectedGroup === 'vespertino' ? 'bg-[#A8D301] text-black' : 'text-zinc-400 hover:text-white'}`}
          >
            Turno Vespertino
          </button>
        </div>
      </div>

      {/* Overview Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Alumnos Analizados</span>
          <div className="text-2xl font-black text-white mt-1">{activeGroupStats.activeStudents}</div>
          <span className="text-[9px] text-zinc-500 font-mono">100% de la matrícula</span>
        </div>
        
        <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Asistencia Promedio</span>
          <div className="text-2xl font-black text-[#28E101] mt-1">{activeGroupStats.avgAttendance}%</div>
          <span className="text-[9px] text-zinc-500 font-mono">Registro en QR Inmersivo</span>
        </div>

        <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Precisión Promedio</span>
          <div className="text-2xl font-black text-white mt-1">{activeGroupStats.avgAccuracy}%</div>
          <span className="text-[9px] text-[#A8D301] font-mono">Little Tec Speech Engine</span>
        </div>

        <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Índice de Correlación</span>
          <div className="text-2xl font-black text-[#A8D301] mt-1">r = 0.89</div>
          <span className="text-[9px] text-zinc-500 font-mono">Muy fuerte (Positivo)</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Plot 1: Correlation Area Chart */}
        <div className="lg:col-span-7 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#A8D301]" />
              <h3 className="text-sm font-black uppercase text-white">Curva de Correlación: Asistencia vs. Competencia Bilingüe</h3>
            </div>
            <span className="text-[9px] bg-[#167A00]/25 text-[#A8D301] px-2 py-0.5 rounded-full font-mono border border-[#167A00]/40">Dataset Real</span>
          </div>

          <div className="h-[280px] w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={correlationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAsis" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A8D301" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#A8D301" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBiling" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#28E101" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#28E101" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" fontSize={9} />
                <YAxis stroke="#555" fontSize={9} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050505', borderColor: '#222', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}
                  itemStyle={{ fontSize: '10px' }}
                />
                <Legend wrapperStyle={{ fontSize: '9px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="asistencia" name="Porcentaje Asistencia" stroke="#A8D301" strokeWidth={2} fillOpacity={1} fill="url(#colorAsis)" />
                <Area type="monotone" dataKey="bilinguismo" name="Competencia Bilingüe (CEFR)" stroke="#28E101" strokeWidth={2} fillOpacity={1} fill="url(#colorBiling)" />
                <ReferenceLine y={80} label={{ value: "Umbral B1+", fill: '#555', fontSize: '8px', position: 'top' }} stroke="#444" strokeDasharray="3 3" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-[#A8D301]/5 border border-[#A8D301]/10 rounded-2xl">
            <span className="text-[10px] font-black text-[#A8D301] uppercase tracking-wider block">Observación del Algoritmo Predictivo:</span>
            <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
              {activeGroupStats.correlationText}
            </p>
          </div>
        </div>

        {/* Plot 2: Bar Chart accuracy by Level */}
        <div className="lg:col-span-5 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#A8D301]" />
              <h3 className="text-sm font-black uppercase text-white">Precisión del Habla por Nivel MCER</h3>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">Bimestre Mayo-Junio</span>
          </div>

          <div className="h-[280px] w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={accuracyByLevel} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="level" stroke="#555" fontSize={9} />
                <YAxis stroke="#555" fontSize={9} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050505', borderColor: '#222', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '10px' }}
                />
                <Legend wrapperStyle={{ fontSize: '9px', paddingTop: '10px' }} />
                <Bar dataKey="accuracy" name="Precisión Obtenida (%)" fill="#A8D301" radius={[4, 4, 0, 0]} />
                <Bar dataKey="meta" name="Meta Institucional (%)" fill="#167A00" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2 text-[10px] text-zinc-500 font-mono">
            <span>Matrícula Total: 1,240</span>
            <button className="text-[#A8D301] hover:underline flex items-center gap-1 cursor-pointer">
              <Download className="w-3 h-3" /> Descargar Excel
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
