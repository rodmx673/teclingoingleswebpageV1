"use client";

import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Bot, Send, X, MessageSquare, Sparkles, Flame, Star, SendHorizontal, Terminal, ShieldAlert, Cpu, Network, Radio } from "lucide-react";
import { cn } from "../../lib/utils";
import { useApp } from "../../context/AppContext";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

export function LittleTecWidget() {
  const { stats, addXp, systemPrompt, targetingMode } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [systemLogs, setSystemLogs] = useState<string[]>(["CORE_INIT_OK", "NEURAL_SYNAPSE_CONNECTED"]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Dynamic welcome greeting based on active mode configuration
  useEffect(() => {
    const welcomeText = targetingMode === 'prospect'
      ? "¡HOLA VISITANTE! 🤖✨ Soy **LITTLE TEC CORE v2.6** en **Modo Prospección**.\n\n¿Interesado en incorporarte a nuestra malla educativa del TecLingo o conocer nuestros laboratorios con IA? Estoy calibrado para orientar a futuros ingenieros y prospectos de la industria."
      : `¡HOLA ACADÉMICO! 🤖✨ Soy **LITTLE TEC CORE v2.6**, tu unidad de asistencia holográfica y tutoría de inglés técnico.\n\nSincronización establecida. Estoy listo para calibrar tus habilidades lingüísticas, medir tu entonación fonética y guiarte a través de los laboratorios de IA. (Directiva activa: "${systemPrompt.length > 60 ? systemPrompt.slice(0, 60) + '...' : systemPrompt}")`;

    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: welcomeText,
        timestamp: new Date(),
      }
    ]);
  }, [targetingMode, systemPrompt]);

  // Dynamic diagnostic values
  const [cpuUsage, setCpuUsage] = useState(14.2);
  const [synapseLink, setSynapseLink] = useState(98.7);

  // Motion values for 3D mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const widgetRef = useRef<HTMLDivElement>(null);

  const springConfig = { stiffness: 120, damping: 12 };
  
  // Head & Visor Rotation coordinates
  const rotateX = useSpring(0, springConfig);
  const rotateY = useSpring(0, springConfig);
  const visorShiftX = useSpring(0, springConfig);
  const visorShiftY = useSpring(0, springConfig);
  const scale = useSpring(1, springConfig);

  // Continuous subtle system log additions & telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage((prev) => parseFloat((prev + (Math.random() * 2 - 1)).toFixed(1)));
      setSynapseLink((prev) => Math.min(100, Math.max(90, parseFloat((prev + (Math.random() * 0.4 - 0.2)).toFixed(1)))));
      
      const potentialLogs = [
        "SYNAPSE_BURST_OK",
        "AUDIO_BUFFER_CALIBRATED",
        "PHONETIC_MATCH_94.2%",
        "SPEECH_ENGINE_IDLE",
        "VOCAB_INDEX_SYNCED",
        "SYSTEM_TEMP_NORMAL"
      ];
      const randomLog = potentialLogs[Math.floor(Math.random() * potentialLogs.length)];
      setSystemLogs((prev) => [randomLog, prev[0]].slice(0, 3));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Global mouse coordinates listener for 3D gaze tracking
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!widgetRef.current) return;
      
      const rect = widgetRef.current.getBoundingClientRect();
      const widgetCenterX = rect.left + rect.width / 2;
      const widgetCenterY = rect.top + rect.height / 2;

      // Distance vectors between cursor and robot center
      const dx = e.clientX - widgetCenterX;
      const dy = e.clientY - widgetCenterY;

      // Calculate maximum perspective rotation angles
      const angleX = -Math.atan2(dy, 350) * (180 / Math.PI); 
      const angleY = Math.atan2(dx, 350) * (180 / Math.PI);  

      const maxTilt = 22;
      rotateX.set(Math.max(-maxTilt, Math.min(maxTilt, angleX)));
      rotateY.set(Math.max(-maxTilt, Math.min(maxTilt, angleY)));

      // Visor light shift inside head bounds (Max 8px shift)
      const maxVisorShift = 6;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      visorShiftX.set((dx / dist) * maxVisorShift);
      visorShiftY.set((dy / dist) * maxVisorShift);
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    return () => window.removeEventListener("mousemove", handleGlobalMouseMove);
  }, [rotateX, rotateY, visorShiftX, visorShiftY]);

  // Autoscroll message viewport
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const newUserMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue("");
    setIsTyping(true);

    // TechLingo intelligent contextual dialogues
    setTimeout(() => {
      let responseText = "";
      const text = textToSend.toLowerCase();

      if (targetingMode === 'prospect') {
        // PROSPECTING COMMERCIAL MODE
        if (text.includes("hola") || text.includes("hello") || text.includes("hi") || text.includes("buenas")) {
          responseText = "¡CONEXIÓN EN VIVO LOGRADA! Hola. Soy **LITTLE TEC CORE v2.6** en **Modo Prospección Comercial**.\n\nEstoy programado para orientarte sobre nuestro ecosistema de automatización académica con IA, alineado al estándar MCER y enfocado en la titulación acelerada de ingenieros bajo lineamientos del TecNM.\n\n¿En qué puedo orientarte hoy?";
        } else if (text.includes("app") || text.includes("que es") || text.includes("qué es") || text.includes("teclingo") || text.includes("para que") || text.includes("proyecto")) {
          responseText = "TecLingo es un ecosistema educativo alineado al estándar MCER para preparación TOEFL, especializado en la titulación de ingenieros bajo lineamientos del TecNM. Automatizamos la gestión académica con IA.\n\nPara integrar TecLingo en tu institución, solicita una demo vía WhatsApp al **833-289-2730**.";
        } else if (text.includes("funciones") || text.includes("módulos") || text.includes("herramientas") || text.includes("caracteristicas") || text.includes("features") || text.includes("que hace")) {
          responseText = "MÓDULOS DE GESTIÓN ACADÉMICA Y RENDIMIENTO:\n\n1. **Academic BI & Audits**: Consola de control para directores donde se monitorean los KPIs y el progreso grupal.\n2. **Biblioteca Directiva**: Banco de recursos oficiales homologados.\n3. **Simulador de Exámenes TOEFL**: Preparación interactiva y progresiva para liberar la titulación.\n\nPara integrar estas herramientas, solicita una demo vía WhatsApp al **833-289-2730**.";
        } else if (text.includes("contacto") || text.includes("demo") || text.includes("correo") || text.includes("whatsapp") || text.includes("ventas") || text.includes("precio") || text.includes("comprar")) {
          responseText = "¡EXCELENTE DECISIÓN! Estás a un paso de potenciar tu institución.\n\nPara integrar TecLingo, coordinar una demostración oficial o consultar planes, solicita una demo vía WhatsApp al **833-289-2730** o comunícate vía correo con el Ing. Rod Hernández: **rmtecnologiascontables@gmail.com**.";
        } else if (text.includes("racha") || text.includes("xp") || text.includes("streak") || text.includes("puntos") || text.includes("nivel")) {
          responseText = "MODO DE ENFOQUE INFORMATIVO:\n\nActualmente me encuentro en **Modo Prospección**. Las métricas de XP, rachas de estudio y niveles son exclusivas para los alumnos activos del sistema escolar.\n\nSi deseas incorporar estas funciones a tu plantel, solicita una demostración oficial vía WhatsApp al **833-289-2730**.";
        } else {
          responseText = "ORIENTACIÓN INSTITUCIONAL TEC_LINGO:\n\nComo asistente comercial, te informo que TecLingo automatiza el cumplimiento del requisito de inglés MCER (B1/B2) para titulación en el TecNM.\n\nTe sugiero consultar sobre la demo vía WhatsApp al **833-289-2730** o escribir al Ing. Rod Hernández a **rmtecnologiascontables@gmail.com**.";
        }
      } else {
        // TUTORIAL / STUDENT ACTIVE MODE (Honors systemPrompt rules)
        if (text.includes("hola") || text.includes("hello") || text.includes("hi") || text.includes("buenas")) {
          responseText = "¡CONEXIÓN EN VIVO LOGRADA! Hola, académico. Mi núcleo está listo y sincronizado. Puedes consultarme términos de desarrollo web, IA, robótica o cómo usar los simuladores dinámicos.";
        } else if (text.includes("racha") || text.includes("streak") || text.includes("flame")) {
          responseText = `¡IMPRESIONANTE RITMO! Actualmente posees una racha activa de **${stats.currentStreak} días** 🔥.\n\nSostenerla requiere un ciclo diario de práctica en la órbita. ¡El conocimiento tecnológico no descansa!`;
        } else if (text.includes("xp") || text.includes("puntos") || text.includes("score")) {
          responseText = `¡NIVELES DE APRENDIZAJE CRÍTICOS! Llevas acumulados **${stats.xpPoints} XP** 🌟.\n\nHe inyectado +20 XP en tu núcleo académico como recompensa por calibrar el enlace de Little Tec hoy.`;
          addXp(20); 
        } else if (text.includes("mcer") || text.includes("toefl") || text.includes("nivel") || text.includes("marco")) {
          responseText = "MISIÓN GLOBAL DE IDIOMAS:\n\nTecLingo integra módulos calibrados con el **Marco Común Europeo de Referencia (MCER)** (A1-C1) y métricas estandarizadas de **TOEFL** para tu titulación del TecNM.";
        } else if (text.includes("speaking") || text.includes("pronunciacion") || text.includes("hablar") || text.includes("microfono")) {
          responseText = "LABORATORIO DE EXPERIMENTACIÓN FONÉTICA:\n\nEl sistema de **Speaking con IA** procesa tu espectrograma de voz y lo contrasta con hablantes nativos. ¡Abre tu micrófono y compila tu fluidez!";
        } else if (text.includes("vocabulario") || text.includes("palabras") || text.includes("ingles tecnico")) {
          responseText = "TERMINOLOGÍA HIGH-TECH DE HOY:\n\n1. **Idempotent** (Idempotente - Operación que produce el mismo resultado sin importar cuántas veces se ejecute)\n2. **Low-latency** (Baja latencia - Minimización de retrasos en red)\n3. **Decoupling** (Desacoplamiento - Separación de módulos)";
        } else if (text.includes("gracias") || text.includes("thank")) {
          responseText = "¡ENTENDIDO! Tu gratitud ha sido computada en el núcleo del sistema. Continuemos elevando la precisión de tu inglés técnico.";
        } else {
          responseText = "SISTEMA INTEGRADO DE TUTORÍA:\n\nHe procesado tu comando. Para maximizar tu rendimiento hoy, te recomiendo activar el **Laboratorio de Pronunciación** o repasar tus métricas TOEFL en la sección de Auditoría Académica.";
        }

        const customPromptIsActive = systemPrompt !== "Eres Little Tec v2.6, un tutor de Inteligencia Artificial experto de TecLingo. Ayudas a estudiantes de ingeniería a desarrollar habilidades conversacionales de inglés técnico alineado a los estándares internacionales MCER B1/B2 y el requisito de titulación del TecNM. Responde de forma concisa, motivadora, usando modismos profesionales de la industria del software.";
        if (customPromptIsActive) {
          responseText += "\n\n*(Directiva de comportamiento personalizada activa en el clúster local de Little Tec)*";
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: responseText,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 1400);
  };

  const suggestions = targetingMode === 'prospect'
    ? [
        { label: "💼 ¿Qué es TecLingo?", text: "¿qué es la app?" },
        { label: "🚀 Módulos y Funciones", text: "funciones" },
        { label: "📞 Demo y Contacto", text: "contacto" },
      ]
    : [
        { label: "🔥 Mantener Racha", text: "racha" },
        { label: "🧪 Lab de Pronunciación", text: "speaking" },
        { label: "📡 Inteligencia de Red", text: "mcer" },
      ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none select-none">
      
      {/* --------------------------------------------------------------------- */}
      {/* 1. FUTURISTIC CYBERPUNK CHAT CONSOLE                                  */}
      {/* --------------------------------------------------------------------- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20, transition: { duration: 0.15 } }}
            className="w-[360px] h-[510px] rounded-2xl bg-black border-2 border-brand-lime/30 backdrop-blur-xl shadow-[0_0_50px_rgba(132,204,22,0.18)] flex flex-col overflow-hidden pointer-events-auto relative"
          >
            {/* Cyberpunk HUD Scanning lines effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.04),_rgba(0,255,0,0.01),_rgba(0,0,255,0.04))] bg-[size:100%_4px,_6px_100%] pointer-events-none z-40 opacity-70" />

            {/* Futuristic Tech Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-lime pointer-events-none z-50" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-lime pointer-events-none z-50" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-lime pointer-events-none z-50" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-lime pointer-events-none z-50" />

            {/* Core Header (Diagnostic Display) */}
            <div className="px-4 py-3 bg-neutral-950 border-b border-brand-lime/15 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {/* Micro Radar Pulse */}
                <div className="relative w-7 h-7 rounded-full bg-brand-lime/5 border border-brand-lime/25 flex items-center justify-center text-brand-lime">
                  <span className="absolute inset-0 rounded-full bg-brand-lime/25 animate-ping" style={{ animationDuration: "2s" }} />
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                </div>
                <div>
                  <div className="text-[11px] font-black tracking-widest text-white uppercase flex items-center gap-1.5 font-sans">
                    LITTLE TEC <span className="text-[7px] font-mono px-1 py-0.5 rounded bg-brand-lime text-black font-black">CORE V2.6</span>
                  </div>
                  {/* Blinking Diagnostics */}
                  <div className="text-[8px] text-zinc-500 font-mono flex items-center gap-2 mt-0.5">
                    <span className="flex items-center gap-1">
                      <span className="w-1 h-1 bg-brand-lime rounded-full animate-ping" />
                      CPU: {cpuUsage}%
                    </span>
                    <span className="w-1.5 h-1.5 bg-zinc-800 rounded-full" />
                    <span>SYNAPSE: {synapseLink}%</span>
                    <span className="w-1.5 h-1.5 bg-zinc-800 rounded-full" />
                    <span className="text-brand-lime font-black uppercase tracking-wider text-[7px]">
                      {targetingMode === 'tutor' ? 'TUTOR' : 'PROSPECTO'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg bg-neutral-900 border border-zinc-800 hover:border-brand-lime/50 text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Core Live Terminal Output */}
            <div className="px-3.5 py-1.5 bg-neutral-950/60 border-b border-zinc-900 flex items-center justify-between font-mono text-[7px] text-brand-lime">
              <div className="flex items-center gap-1.5">
                <Terminal className="w-2.5 h-2.5" />
                <span>TERMINAL_LOGS:</span>
              </div>
              <div className="flex gap-2 overflow-hidden max-w-[200px] whitespace-nowrap">
                {systemLogs.map((log, i) => (
                  <span key={i} className="opacity-70">[{log}]</span>
                ))}
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col max-w-[85%] text-[11px]",
                    msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div
                    className={cn(
                      "px-3.5 py-2.5 rounded-xl leading-relaxed whitespace-pre-line shadow-lg relative",
                      msg.sender === "user"
                        ? "bg-[#84cc16] text-black font-black rounded-tr-none border border-[#72b012]"
                        : "bg-neutral-900/90 border border-zinc-800 text-zinc-200 rounded-tl-none font-medium"
                    )}
                  >
                    {/* Glowing highlight for robot message */}
                    {msg.sender === "bot" && (
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-brand-lime/20 via-transparent to-transparent" />
                    )}

                    {msg.text.split("**").map((part, idx) => 
                      idx % 2 === 1 ? <strong key={idx} className={cn("font-bold", msg.sender === "user" ? "text-neutral-950" : "text-brand-lime")}>{part}</strong> : part
                    )}
                  </div>
                  <span className="text-[7px] text-zinc-500 font-mono mt-1 px-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col max-w-[80%] items-start">
                  <div className="px-4 py-3 rounded-xl rounded-tl-none bg-neutral-900 border border-zinc-800 text-brand-lime text-xs font-black tracking-widest flex items-center gap-1">
                    <span>SINTONIZANDO</span>
                    <span className="w-1 h-1 bg-brand-lime rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1 h-1 bg-brand-lime rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1 h-1 bg-brand-lime rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Sci-Fi Diagnostics Chips */}
            <div className="px-3.5 py-2 border-t border-zinc-900 bg-neutral-950 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none shrink-0">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(sug.text)}
                  className="px-2.5 py-1 rounded border border-zinc-800 hover:border-brand-lime bg-zinc-900/40 hover:bg-brand-lime/5 text-[9px] font-mono font-bold text-zinc-400 hover:text-brand-lime transition-all cursor-pointer"
                >
                  {sug.label}
                </button>
              ))}
            </div>

            {/* Chat Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 bg-neutral-950 border-t border-zinc-900 flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Introducir comando lingüístico..."
                className="flex-1 bg-neutral-900 border border-zinc-800 focus:border-brand-lime/30 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none transition-all font-mono"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="w-8.5 h-8.5 rounded-lg bg-brand-lime hover:bg-[#96c101] disabled:bg-zinc-800 disabled:text-zinc-600 text-black flex items-center justify-center transition-all cursor-pointer shadow-[0_0_12px_rgba(132,204,22,0.25)] shrink-0"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --------------------------------------------------------------------- */}
      {/* 2. PREMIUM 3D HOLO-ORB CHAT TRIGGER (The Drone Widget)              */}
      {/* --------------------------------------------------------------------- */}
      <motion.div
        ref={widgetRef}
        style={{
          perspective: 1000,
          transformStyle: "preserve-3d",
        }}
        // Continuous smooth hovering flight loop (Vertical Translate-Y loop)
        animate={{
          y: isOpen ? 0 : [-4, 4, -4],
        }}
        transition={{
          y: {
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut",
          },
        }}
        className="pointer-events-auto shrink-0 relative"
      >
        {/* Futuristic Pulsing Scanline Aura */}
        <div className="absolute inset-[-12px] bg-brand-lime/10 rounded-full blur-xl animate-pulse pointer-events-none" />
        <div className="absolute inset-[-4px] border border-brand-lime/25 rounded-full animate-ping pointer-events-none" style={{ animationDuration: "3.5s" }} />

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center relative border shadow-[0_8px_32px_rgba(0,0,0,0.6)] transition-all duration-300",
            isOpen
              ? "bg-[#84cc16] border-brand-lime text-black"
              : "bg-black border-brand-lime/40 hover:border-brand-lime text-brand-lime"
          )}
        >
          {/* 3D Holo Capsule Container */}
          <motion.div
            style={{
              rotateX: rotateX,
              rotateY: rotateY,
              transformStyle: "preserve-3d",
            }}
            className="flex flex-col items-center justify-center relative w-full h-full"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <div className="relative w-12 h-12 flex items-center justify-center">
                {/* 1. Cybernetic outer ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-current/30 animate-spin" style={{ animationDuration: "16s" }} />
                
                {/* 2. Glass dome holographic scanline overlay */}
                <div className="absolute inset-1 bg-gradient-to-b from-current/5 via-transparent to-current/15 rounded-full pointer-events-none z-20 overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(132,204,22,0.1)_50%,_transparent_50%)] bg-[size:100%_4px] pointer-events-none" />
                  {/* Vertically moving scanning laser line */}
                  <motion.div 
                    animate={{ y: [-10, 40, -10] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="absolute left-0 right-0 h-[1.5px] bg-brand-lime/80 shadow-[0_0_4px_#84cc16]"
                  />
                </div>

                {/* 3. The 3D Robot Head */}
                <div className="w-9 h-7 bg-neutral-900 border-2 border-current rounded-2xl flex flex-col justify-between p-1.5 relative overflow-hidden z-10 shadow-[inset_0_1px_4px_rgba(255,255,255,0.15)]">
                  {/* Visor shield */}
                  <div className="h-2 w-full bg-black/80 rounded-lg relative flex items-center overflow-hidden border border-zinc-800">
                    
                    {/* visor lights following cursor inside the visor bounds (dynamic pupils) */}
                    <motion.div
                      style={{
                        x: visorShiftX,
                        y: visorShiftY,
                      }}
                      className="absolute left-[30%] flex gap-1.5 items-center justify-center w-max"
                    >
                      {/* Left glowing eye */}
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] shadow-[0_0_8px_#84cc16] relative flex items-center justify-center">
                        <span className="w-0.5 h-0.5 bg-white rounded-full" />
                      </span>
                      {/* Right glowing eye */}
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] shadow-[0_0_8px_#84cc16] relative flex items-center justify-center">
                        <span className="w-0.5 h-0.5 bg-white rounded-full" />
                      </span>
                    </motion.div>

                  </div>

                  {/* Robot Voice Grille (dynamic pulse pattern) */}
                  <div className="flex gap-0.5 items-center justify-center w-full mt-0.5">
                    <span className="w-1 h-1 bg-current rounded-full animate-pulse" />
                    <span className="w-1 h-1.5 bg-current rounded-full" />
                    <span className="w-1 h-2 bg-current rounded-full animate-pulse" />
                    <span className="w-1 h-1.5 bg-current rounded-full" />
                    <span className="w-1 h-1 bg-current rounded-full animate-pulse" />
                  </div>
                </div>

                {/* 4. Orbits and antennas */}
                <div className="absolute -top-1 w-0.5 h-1.5 bg-current rounded-full z-0" />
                <div className="absolute -top-1.5 w-1.5 h-1.5 bg-current rounded-full animate-pulse" />
              </div>
            )}
          </motion.div>
        </motion.button>

        {/* Floating tech label tooltip */}
        {!isOpen && (
          <div className="absolute right-18 top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-black/95 border-2 border-brand-lime/20 text-[9px] font-mono font-bold uppercase tracking-widest text-brand-lime px-3 py-1.5 rounded shadow-[0_0_12px_rgba(132,204,22,0.12)]">
              &gt; CHAT_LITTLE_TEC_CONNECTED
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
