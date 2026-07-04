'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Check } from 'lucide-react';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function PremiumModal({ isOpen, onClose, onSuccess }: PremiumModalProps) {
  const [premiumStep, setPremiumStep] = useState<'FORM' | 'LOADING' | 'SUCCESS'>('FORM');
  const [premiumName, setPremiumName] = useState<string>('Compadre Alumno');
  const [premiumEmail, setPremiumEmail] = useState<string>('rmtecnologiascontables@gmail.com');
  const [premiumGoal, setPremiumGoal] = useState<string>('Professional');

  useEffect(() => {
    if (isOpen) {
      setPremiumStep('FORM');
    }
  }, [isOpen]);

  const handleActivate = () => {
    setPremiumStep('LOADING');
    setTimeout(() => {
      localStorage.setItem('teclingo_is_premium', 'true');
      // Dispatch a storage event so other open components know about the update
      window.dispatchEvent(new Event('storage'));
      setPremiumStep('SUCCESS');
      if (onSuccess) {
        onSuccess();
      }
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto text-left"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-full max-w-lg bg-neutral-950 border-2 border-[#A8D301]/40 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_0_50px_rgba(168,211,1,0.25)] my-8"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#A8D301]/5 rounded-full blur-[60px] pointer-events-none" />
            
            {premiumStep !== 'LOADING' && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-white rounded-full bg-zinc-900 border border-zinc-800 transition-colors cursor-pointer text-xl font-bold w-8 h-8 flex items-center justify-center"
              >
                <span className="sr-only">Cerrar</span>
                &times;
              </button>
            )}

            {premiumStep === 'FORM' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(234,179,8,0.15)] animate-pulse">
                    <Crown className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-black tracking-[0.25em] text-[#A8D301] uppercase block">
                      MIEMBRESÍA EXCLUSIVA ELITE
                    </span>
                    <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tight">
                      ACTIVA TU CUENTA PRO DE <span className="whitespace-nowrap text-[#A8D301]">TECLINGO</span>
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Desbloquea el 100% de la Matriz de Aprendizaje y certifícate formalmente.
                    </p>
                  </div>
                </div>

                <div className="bg-zinc-900/40 border border-zinc-850 rounded-2xl p-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <div className="p-1 bg-[#A8D301]/10 border border-[#A8D301]/20 rounded mt-0.5">
                      <Check className="w-3 h-3 text-[#A8D301]" />
                    </div>
                    <div className="space-y-0.5 text-left">
                      <h4 className="text-[11px] font-bold text-white uppercase tracking-wide">Acceso Ilimitado C1/C2</h4>
                      <p className="text-[10px] text-zinc-400">Domina los acentos rápidos y tecnicismos con las pistas de mayor dificultad.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="p-1 bg-[#A8D301]/10 border border-[#A8D301]/20 rounded mt-0.5">
                      <Check className="w-3 h-3 text-[#A8D301]" />
                    </div>
                    <div className="space-y-0.5 text-left">
                      <h4 className="text-[11px] font-bold text-white uppercase tracking-wide">Análisis de Errores con IA</h4>
                      <p className="text-[10px] text-zinc-400">Reportes personalizados históricos de tus dictados para corregir patrones fonéticos.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="p-1 bg-[#A8D301]/10 border border-[#A8D301]/20 rounded mt-0.5">
                      <Check className="w-3 h-3 text-[#A8D301]" />
                    </div>
                    <div className="space-y-0.5 text-left">
                      <h4 className="text-[11px] font-bold text-white uppercase tracking-wide">Certificación Digital Oficial</h4>
                      <p className="text-[10px] text-zinc-400">Diploma descargable con ID verificable avalado bajo el estándar MCER.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Nombre del Alumno</label>
                    <input
                      type="text"
                      value={premiumName}
                      onChange={(e) => setPremiumName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-brand-lime"
                      placeholder="Ej. Compadre Alumno"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Correo Electrónico (Registrado)</label>
                    <input
                      type="email"
                      value={premiumEmail}
                      onChange={(e) => setPremiumEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-zinc-300 placeholder-zinc-600 focus:outline-none focus:border-brand-lime"
                      placeholder="ejemplo@correo.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Tu Objetivo en el Inglés</label>
                    <select
                      value={premiumGoal}
                      onChange={(e) => setPremiumGoal(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-white focus:outline-none focus:border-brand-lime"
                    >
                      <option value="Professional">Crecimiento / Ascenso Profesional (Entrevistas)</option>
                      <option value="Academic">Exámenes Académicos (MCER, TOEFL, IELTS)</option>
                      <option value="Travel">Viajes y Comunicación Internacional</option>
                      <option value="Personal">Crecimiento Personal y Fluidez de Oído</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleActivate}
                    className="w-full py-4 bg-gradient-to-r from-[#A8D301] to-[#28E101] text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#708b00,0_15px_20px_rgba(168,211,1,0.25)] hover:-translate-y-[5px] active:translate-y-0 font-bold"
                  >
                    ¡ACTIVAR CUENTA PRO ELITE (BETA GRATIS)!
                  </button>
                  <span className="text-[8.5px] text-zinc-600 text-center block mt-3 uppercase font-mono tracking-widest">
                    🔒 ACTIVACIÓN 100% GARANTIZADA • SIN TARJETAS EN BETA
                  </span>
                </div>
              </div>
            )}

            {premiumStep === 'LOADING' && (
              <div className="py-12 flex flex-col items-center justify-center space-y-4">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-zinc-900" />
                  <div className="absolute inset-0 rounded-full border-4 border-[#A8D301] border-t-transparent animate-spin" />
                </div>
                <div className="text-center space-y-1">
                  <h4 className="text-sm font-black text-white uppercase tracking-wider animate-pulse">ESTABLECIENDO CREDENCIALES ELITE...</h4>
                  <p className="text-[10px] text-zinc-500 font-mono">ENLAZANDO CON EL SERVIDOR DE CERTIFICACIÓN</p>
                </div>
              </div>
            )}

            {premiumStep === 'SUCCESS' && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 to-yellow-600 flex items-center justify-center p-0.5 mx-auto shadow-[0_0_30px_rgba(234,179,8,0.3)] animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center">
                    <Crown className="w-8 h-8 text-yellow-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-black tracking-[0.3em] text-yellow-400 block uppercase">
                    ¡PROCESO COMPLETADO CON ÉXITO!
                  </span>
                  <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tight">
                    ¡BIENVENIDO A LA ELITE DE <span className="whitespace-nowrap text-yellow-400">TECLINGO</span>!
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Hola <span className="font-bold text-white">{premiumName}</span>, tu cuenta ha sido promovida al plan <span className="font-bold text-yellow-400">Pro Elite</span> con éxito.
                  </p>
                </div>

                <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl space-y-2 text-left text-xs font-medium">
                  <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <span className="text-yellow-400">👑</span>
                    <span>Acceso inmediato a los niveles de élite <span className="text-yellow-400 font-bold font-mono">C1 / C2</span>.</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <span className="text-yellow-400">📊</span>
                    <span>Análisis e historial de precisión fonética activados.</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <span className="text-yellow-400">📜</span>
                    <span>Certificado digital oficial habilitado para descarga.</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <span className="text-yellow-400">⚡</span>
                    <span>Consultas prioritarias ilimitadas con el Compadre Mentor.</span>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out cursor-pointer font-bold animate-pulse"
                >
                  EMPEZAR MI EXPERIENCIA ELITE
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
