'use client'

import React, { useState } from "react";
import { SplineScene } from "@/src/components/ui/spline-robot";
import { Card } from "@/src/components/ui/card"
import { Spotlight } from "@/src/components/ui/spotlight-mouse"
import { motion, AnimatePresence } from "framer-motion";

export function LittleTecCoreBlock() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "terminal", text: "SYSTEM_INIT: LITTLE TEC CORE v2.6 - ONLINE" },
    { id: 2, sender: "bot", text: "¡Hola! Soy tu Tutor de IA en TecLingo. ¿Listo para potenciar tu Speaking Lab o revisar tus XP acumulados?" }
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSuggestion = (text: string) => {
    const userMsg = { id: Date.now(), sender: "user", text };
    setMessages(prev => [...prev, userMsg]);
    
    setTimeout(() => {
      let reply = "Procesando telemetría... Tu nivel MCER y racha están estables.";
      if (text.includes("Speaking")) reply = "Abriendo el canal de simulación por voz... Prepara tus audífonos para la evaluación de fonética en tiempo real.";
      if (text.includes("Racha")) reply = "Tu constancia genera sinapsis: Mantén activo el multiplicador de XP ingresando 5 minutos diarios.";
      
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: "bot", text: reply }]);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const text = inputValue;
    handleSuggestion(text);
    setInputValue("");
  };

  return (
    <Card className="w-full h-[650px] bg-black border border-neutral-900 relative overflow-hidden flex flex-col md:flex-row rounded-[2rem]">
      {/* Dynamic Cursor Light Source */}
      <Spotlight className="from-lime-500/10 via-emerald-500/5 to-transparent" size={400} />
      
      {/* Left Content: Interactive Diagnosis Console */}
      <div className="flex-1 p-8 relative z-10 flex flex-col justify-between h-full border-b md:border-b-0 md:border-r border-neutral-900/60">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#84cc16] animate-ping" />
            <span className="text-xs font-mono tracking-widest text-[#84cc16]">LITTLE TEC CORE v2.6 - SYSTEM ONLINE</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-500 uppercase leading-none">
            Aprende. Practica. <br />
            <span className="text-[#84cc16]">Progresa.</span>
          </h1>
          <p className="mt-2 text-xs font-mono text-neutral-400 uppercase tracking-wider">
            Inteligencia Artificial al servicio de la educación.
          </p>
        </div>

        {/* Terminal Chat Stream */}
        <div className="flex-1 my-6 overflow-y-auto space-y-3 pr-2 border-y border-neutral-900/80 py-4 font-mono text-xs selection:bg-lime-500/30 scrollbar-thin scrollbar-thumb-zinc-800">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <span className="text-[10px] uppercase tracking-widest opacity-40 mb-0.5">
                {msg.sender === 'bot' ? '🤖 Little Tec' : msg.sender === 'user' ? '👨‍🎓 Alumno' : '⚡ System'}
              </span>
              <div className={`p-3 rounded-xl max-w-[85%] ${
                msg.sender === 'user' 
                  ? 'bg-[#84cc16]/10 text-white border border-[#84cc16]/20' 
                  : msg.sender === 'terminal'
                  ? 'bg-neutral-950 text-amber-400 border border-amber-500/20 text-[10px]'
                  : 'bg-neutral-900/40 text-neutral-200 backdrop-blur-md border border-neutral-800'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Console Input / Quick Actions */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => handleSuggestion("¿Cómo activo el Speaking Lab?")} 
              className="px-3 py-1.5 rounded-full border border-neutral-800 bg-neutral-950 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 hover:text-[#84cc16] hover:border-[#84cc16]/40 transition-colors cursor-pointer"
            >
              🚀 Activar Speaking Lab
            </button>
            <button 
              onClick={() => handleSuggestion("Verificar estatus de mi Racha y XP")} 
              className="px-3 py-1.5 rounded-full border border-neutral-800 bg-neutral-950 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 hover:text-[#84cc16] hover:border-[#84cc16]/40 transition-colors cursor-pointer"
            >
              🔥 Estatus de Racha
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe un comando o consulta..."
              className="flex-1 bg-neutral-950 border border-neutral-800 focus:border-[#84cc16]/50 px-4 py-2.5 rounded-xl text-xs font-mono text-white placeholder-neutral-600 focus:outline-none transition-all"
            />
            <button 
              type="submit" 
              className="px-4 py-2.5 bg-[#84cc16] text-black font-mono font-bold text-xs rounded-xl hover:bg-[#72b012] transition-colors cursor-pointer"
            >
              ENVIAR
            </button>
          </form>
        </div>
      </div>

      {/* Right Content: Holographic Orbe with Scanlines */}
      <div className="flex-1 relative h-1/2 md:h-full bg-neutral-950/20">
        {/* Futuristic Grid Overlay & Scanlines */}
        <div className="absolute inset-0 pointer-events-none z-20 opacity-10 bg-[linear-gradient(rgba(132,204,22,0.1)_1px,transparent_1px)] bg-[size:100%_4px]" />
        <div className="absolute inset-0 pointer-events-none z-10 bg-[radial-gradient(circle_at_center,transparent_30%,#000000_80%)]" />

        <div className="w-full h-full transform scale-105">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>

        {/* Floating Core Status Badge */}
        <div className="absolute bottom-6 right-6 border border-neutral-800 bg-black/80 backdrop-blur-md p-3 rounded-xl z-20 font-mono text-[10px] uppercase tracking-widest text-neutral-400 flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-[#84cc16] animate-pulse" />
          <span>SYNAPSE INTERFACE: LINKED</span>
        </div>
      </div>
    </Card>
  )
}
