'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Lock, Unlock, ShieldAlert, Key, Users, CheckCircle, 
  ArrowLeft, Eye, Shield, Check, X, BookmarkCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface RolePermission {
  role: string;
  viewWorkbook: boolean;
  submitAudios: boolean;
  manageLicenses: boolean;
  editCurriculum: boolean;
}

export function AccessControl() {
  const { setCurrentView } = useApp();
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [roles, setRoles] = useState<RolePermission[]>([
    { role: 'Estudiante', viewWorkbook: true, submitAudios: true, manageLicenses: false, editCurriculum: false },
    { role: 'Docente', viewWorkbook: true, submitAudios: true, manageLicenses: false, editCurriculum: true },
    { role: 'Director', viewWorkbook: true, submitAudios: false, manageLicenses: true, editCurriculum: true },
    { role: 'Auditor Externo', viewWorkbook: true, submitAudios: false, manageLicenses: false, editCurriculum: false },
  ]);

  // 18 Pedagogical levels linked to workbook weeks
  const pedagogicLevels = Array.from({ length: 18 }, (_, i) => ({
    level: i + 1,
    title: `Nivel Pedagógico ${i + 1}`,
    weekRange: `Semanas ${Math.floor(i * 2) + 1} - ${Math.floor(i * 2) + 2}`,
    grammarTarget: i % 3 === 0 ? 'Present Perfect with Just/Already' : i % 3 === 1 ? 'Conditional Clauses type I & II' : 'Technical jargon & voice cadence',
    vocabulary: i % 3 === 0 ? 'Scrum, sprints, stakeholders' : i % 3 === 1 ? 'Containers, dockerization, microservices' : 'Network telemetry, latency, databases'
  }));

  const activeLevelDetails = pedagogicLevels[selectedLevel - 1];

  const handleTogglePermission = (roleIndex: number, field: keyof Omit<RolePermission, 'role'>) => {
    setRoles(prev => prev.map((r, idx) => {
      if (idx === roleIndex) {
        return { ...r, [field]: !r[field] };
      }
      return r;
    }));
  };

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
              🔐 Security & Progression <span className="text-xs bg-brand-lime/20 text-brand-lime border border-brand-lime/30 font-mono px-2.5 py-0.5 rounded-full">Access Control</span>
            </h1>
            <p className="text-zinc-400 text-xs mt-1">Consola de 18 niveles de planeación pedagógica vinculados a las semanas del Workbook y gestión de roles.</p>
          </div>
        </div>

        {/* Access lock summary badge */}
        <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center gap-3">
          <Shield className="w-5 h-5 text-[#A8D301]" />
          <div>
            <span className="text-[9px] font-mono uppercase text-zinc-500 block">Nivel de Seguridad</span>
            <span className="text-xs font-black text-white">SHA-256 AES-GCM Activo</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column: 18 Levels of pedagogical planning matrix */}
        <div className="lg:col-span-7 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
            <div className="flex items-center gap-2.5">
              <BookmarkCheck className="w-5 h-5 text-[#A8D301]" />
              <h2 className="text-sm font-black uppercase tracking-wider text-white">Consola de 18 Niveles Pedagógicos</h2>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">Mapeo de Avance Workbook</span>
          </div>

          <p className="text-xs text-zinc-400">
            Selecciona cualquiera de los 18 niveles autorizados por TecLingoInglés.com para auditar la planeación gramatical bilingüe y las semanas asociadas del Digital Workbook:
          </p>

          {/* 18 levels grid */}
          <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
            {pedagogicLevels.map((lvl) => (
              <button
                key={lvl.level}
                onClick={() => setSelectedLevel(lvl.level)}
                className={`py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center justify-center border ${
                  selectedLevel === lvl.level
                    ? 'bg-gradient-to-br from-[#A8D301] to-[#28E101] text-black border-transparent shadow-[0_0_10px_rgba(168,211,1,0.2)]'
                    : 'bg-zinc-900/60 hover:bg-zinc-850 border-zinc-800 text-zinc-300'
                }`}
              >
                L{lvl.level}
              </button>
            ))}
          </div>

          {/* Target details of active level */}
          <div className="p-4 bg-zinc-900/40 border border-zinc-900 rounded-2xl space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black text-white">{activeLevelDetails.title}</span>
              <span className="text-[10px] font-mono font-bold bg-[#167A00]/15 text-[#A8D301] px-2.5 py-0.5 rounded-full border border-[#167A00]/35">
                {activeLevelDetails.weekRange}
              </span>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 pt-1 text-[11px]">
              <div>
                <span className="text-zinc-500 font-bold block mb-0.5">Estructura Gramatical:</span>
                <p className="text-zinc-300 font-mono leading-relaxed">{activeLevelDetails.grammarTarget}</p>
              </div>
              <div>
                <span className="text-zinc-500 font-bold block mb-0.5">Vocabulario Técnico:</span>
                <p className="text-zinc-300 font-mono leading-relaxed">{activeLevelDetails.vocabulary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Roles and permissions table */}
        <div className="lg:col-span-5 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
            <Users className="w-4 h-4 text-[#A8D301]" />
            <h3 className="text-xs font-black uppercase tracking-wider text-white">Matriz de Roles y Permisos</h3>
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Como auditor o administrador, puedes auditar o alternar manualmente los permisos de seguridad y acceso de los actores del ecosistema:
          </p>

          <div className="space-y-3 pt-2">
            {roles.map((r, idx) => (
              <div key={idx} className="p-4 bg-zinc-900/30 border border-zinc-900 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-white">{r.role}</span>
                  <span className="text-[9px] bg-zinc-900 text-zinc-500 px-2 py-0.5 rounded border border-zinc-800 uppercase font-mono">Rol de acceso</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <button
                    onClick={() => handleTogglePermission(idx, 'viewWorkbook')}
                    className={`flex items-center justify-between p-2 rounded-xl border transition-all cursor-pointer ${
                      r.viewWorkbook 
                        ? 'border-emerald-900/50 bg-emerald-950/10 text-emerald-400' 
                        : 'border-zinc-800 text-zinc-500 bg-zinc-900/20'
                    }`}
                  >
                    <span>Ver Workbook</span>
                    {r.viewWorkbook ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => handleTogglePermission(idx, 'submitAudios')}
                    className={`flex items-center justify-between p-2 rounded-xl border transition-all cursor-pointer ${
                      r.submitAudios 
                        ? 'border-emerald-900/50 bg-emerald-950/10 text-emerald-400' 
                        : 'border-zinc-800 text-zinc-500 bg-zinc-900/20'
                    }`}
                  >
                    <span>Subir Audios</span>
                    {r.submitAudios ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => handleTogglePermission(idx, 'manageLicenses')}
                    className={`flex items-center justify-between p-2 rounded-xl border transition-all cursor-pointer ${
                      r.manageLicenses 
                        ? 'border-emerald-900/50 bg-emerald-950/10 text-emerald-400' 
                        : 'border-zinc-800 text-zinc-500 bg-zinc-900/20'
                    }`}
                  >
                    <span>Licenciamiento</span>
                    {r.manageLicenses ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => handleTogglePermission(idx, 'editCurriculum')}
                    className={`flex items-center justify-between p-2 rounded-xl border transition-all cursor-pointer ${
                      r.editCurriculum 
                        ? 'border-emerald-900/50 bg-emerald-950/10 text-emerald-400' 
                        : 'border-zinc-800 text-zinc-500 bg-zinc-900/20'
                    }`}
                  >
                    <span>Editar Plan</span>
                    {r.editCurriculum ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
