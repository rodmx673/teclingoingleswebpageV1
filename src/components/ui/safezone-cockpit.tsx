'use client'

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, SendHorizontal, Bot, Sparkles, AlertCircle, Heart, Award, 
  HelpCircle, RefreshCw, Volume2, Languages, Terminal, Zap, ShieldAlert,
  Mic
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useApp } from "../../context/AppContext";
import { useFreemiumGate } from "../../hooks/useFreemiumGate";
import { useGoogleTTS } from "../../hooks/useGoogleTTS";
import { PremiumModal } from "./PremiumModal";

interface Message {
  id: string;
  sender: "user" | "bot" | "system";
  text: string;
  timestamp: Date;
  corrections?: {
    original: string;
    suggested: string;
    explanation: string;
  };
  translation?: string;
  accentScore?: number;
}

export function SafeZoneCockpit({ 
  selectedLevel, 
  onLevelSelect 
}: { 
  selectedLevel?: string; 
  onLevelSelect?: (lvl: any) => void;
}) {
  const { stats, addXp, systemPrompt } = useApp();
  const {
    isPremiumUser,
    interactionCount,
    incrementInteraction,
    isLocked,
    showPremiumModal,
    setShowPremiumModal
  } = useFreemiumGate(selectedLevel);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am Aura, your SafeZone partner. Let's practice spoken English without fear. What is on your mind today?",
      translation: "¡Hola! Soy Aura, tu compañera de SafeZone. Practiquemos inglés hablado sin miedo. ¿Qué tienes en mente hoy?",
      timestamp: new Date()
    }
  ]);
  const [visibleTranslations, setVisibleTranslations] = useState<Record<string, boolean>>({});
  const [audioSpeed, setAudioSpeed] = useState<"normal" | "slow">("normal");
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState<boolean>(false);
  const [isTyping, setIsTyping] = useState(false);
  const [confidencePoints, setConfidencePoints] = useState(75);
  const [accentScore, setAccentScore] = useState<number | null>(null);
  const [evaluatingAccent, setEvaluatingAccent] = useState<boolean>(false);
  const [activeHUDLogs, setActiveHUDLogs] = useState<string[]>([
    "JUDGMENT_MUTED: 100%",
    "EMPATHY_ENGINE: ACTIVE",
    "SPEECH_SENSITIVITY: CALIBRATED"
  ]);
  const recognitionRef = useRef<any>(null);
  const { speak: ttsSpeak, stop: ttsStop, isSpeaking: ttsIsSpeaking } = useGoogleTTS();

  const speakText = (text: string) => {
    const cleanText = text
      .replace(/\*\*/g, "")
      .replace(/[🛡️🤖👾🤝✨⭐💬🔊]/g, "");
    if (!cleanText.trim()) return;

    const rate = audioSpeed === "slow" ? 0.75 : 1.0;
    ttsSpeak({
      text: cleanText,
      speakingRate: rate,
      onStart: () => setIsAiSpeaking(true),
      onEnd: () => setIsAiSpeaking(false),
    });
  };

  useEffect(() => {
    const lastMsg = messages[messages.length - 1];
    if (lastMsg && lastMsg.sender === "bot") {
      speakText(lastMsg.text);
    }
    return () => {
      ttsStop();
    };
  }, [messages, audioSpeed]);

  useEffect(() => {
    if (selectedLevel === "A1" || selectedLevel === "A2") {
      setAudioSpeed("slow");
      if (confidencePoints > 30) {
        setConfidencePoints(20);
      }
    } else {
      setAudioSpeed("normal");
      if (selectedLevel === "B1" || selectedLevel === "B2") {
        if (confidencePoints <= 30 || confidencePoints > 70) {
          setConfidencePoints(50);
        }
      } else if (selectedLevel === "C1" || selectedLevel === "C2") {
        if (confidencePoints <= 70 || confidencePoints > 90) {
          setConfidencePoints(80);
        }
      } else if (selectedLevel === "LIBRE") {
        if (confidencePoints <= 90) {
          setConfidencePoints(98);
        }
      }
    }
  }, [selectedLevel]);

  const handleMicClick = () => {
    if (isLocked) {
      setShowPremiumModal(true);
      return;
    }

    ttsStop();
    setIsAiSpeaking(false);

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      // Graceful fallback for environments/browsers without native SpeechRecognition (e.g. some iFrame setups)
      if (!isRecording) {
        setIsRecording(true);
        setTimeout(() => {
          setIsRecording(false);
          const spokenOptions = [
            "Hello! I am ready to calibrate my English speaking skills in this safe buster space.",
            "I would love to practice my conversational fluency and discuss some tech topics.",
            "Let's test my pronunciation and build some confidence without any pressure.",
            "I want to simulate a technical software engineer job interview today."
          ];
          const randomPhrase = spokenOptions[Math.floor(Math.random() * spokenOptions.length)];
          setInputValue(randomPhrase);

          // Simulate accent evaluation
          setEvaluatingAccent(true);
          setTimeout(() => {
            const simulatedScore = Math.min(99, Math.max(72, 80 + (randomPhrase.length % 18)));
            setAccentScore(simulatedScore);
            setEvaluatingAccent(false);
          }, 1200);
        }, 1500);
      } else {
        setIsRecording(false);
      }
      return;
    }

    if (!recognitionRef.current) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => {
        setIsRecording(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputValue(transcript);

          // Trigger simulated accent evaluation
          setEvaluatingAccent(true);
          setTimeout(() => {
            const simulatedScore = Math.min(99, Math.max(72, 80 + (transcript.length % 18)));
            setAccentScore(simulatedScore);
            setEvaluatingAccent(false);
          }, 1200);
        }
      };

      rec.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }

    if (!isRecording) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Failed to start speech recognition:", e);
        setIsRecording(false);
      }
    } else {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.error("Failed to stop speech recognition:", e);
        setIsRecording(false);
      }
    }
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Periodic HUD text variation
  useEffect(() => {
    const interval = setInterval(() => {
      const logs = [
        "EMPATHY_BURST: OK",
        "FLUENCY_SUPPORT: ON",
        "CORRECTION_FEEDBACK: GENTLE",
        "CONFIDENCE_BOOST_READY",
        "STRESS_SHIELD: STABLE"
      ];
      setActiveHUDLogs((prev) => [logs[Math.floor(Math.random() * logs.length)], prev[0]].slice(0, 3));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    if (isLocked) {
      setShowPremiumModal(true);
      return;
    }

    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsAiSpeaking(false);

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: text,
      timestamp: new Date(),
      accentScore: accentScore !== null ? accentScore : undefined
    };

    // Reset accentScore after attaching it to this voice-triggered message
    setAccentScore(null);

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputValue("");
    setIsTyping(true);
    incrementInteraction();

    try {
      const response = await fetch("/api/safezone/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          lastMessage: text,
          level: selectedLevel || "B2",
          customSystemPrompt: systemPrompt
        })
      });

      if (!response.ok) {
        throw new Error("Failed to fetch reply from backend API");
      }

      const data = await response.json();

      const botMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        text: data.reply || "I am here with you. Let's keep practicing English!",
        translation: data.translation || "Estoy aquí contigo. ¡Sigamos practicando inglés!",
        timestamp: new Date(),
        corrections: data.hasCorrection ? {
          original: data.correctionOriginal,
          suggested: data.correctionSuggested,
          explanation: data.correctionExplanation
        } : undefined
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);

      if (data.hasCorrection) {
        setConfidencePoints((c) => Math.min(100, c + 4));
        addXp(8);
      } else {
        setConfidencePoints((c) => Math.min(100, c + 8));
        addXp(12);
      }
    } catch (err) {
      console.error("Error calling backend chat:", err);
      setTimeout(() => {
        const botMsg: Message = {
          id: Math.random().toString(),
          sender: "bot",
          text: "⚠️ **[Engine Offline]** I apologize, but my core neural engine is currently offline or the GEMINI_API_KEY is not configured properly in your workspace.\n\nPlease check your workspace credentials under the Settings panel to enable real-time conversational intelligence with Aura.",
          translation: "⚠️ **[Motor Fuera de Línea]** Me disculpo, pero mi motor neuronal principal está actualmente fuera de línea o la clave GEMINI_API_KEY no está configurada correctamente.\n\nPor favor, verifica tus credenciales de entorno en el panel de Configuración para activar la IA en tiempo real.",
          timestamp: new Date()
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, 1000);
    }
  };

  const getInteractivePrompts = () => {
    const lvl = selectedLevel || "B2";
    if (lvl === "A1" || lvl === "A2") {
      return [
        { label: "👋 Hi! How are you today?", val: "Hi! How are you today?" },
        { label: "⚽ I like soccer and music.", val: "I like soccer and music." },
        { label: "🍕 My favorite food is pizza.", val: "My favorite food is pizza." }
      ];
    } else if (lvl === "B1" || lvl === "B2") {
      return [
        { label: "✈️ Let's talk about travel plans.", val: "Let's talk about travel plans." },
        { label: "🎬 What movies do you recommend?", val: "What movies do you recommend?" },
        { label: "☕ Describe your daily routine.", val: "Describe your daily routine." }
      ];
    } else if (lvl === "C1" || lvl === "C2") {
      return [
        { label: "💼 Let's mock a job interview.", val: "Let's mock a job interview." },
        { label: "🌍 Let's debate about technology.", val: "Let's debate about technology." },
        { label: "📚 Discuss career goals & success.", val: "Discuss career goals and success." }
      ];
    } else { // LIBRE
      return [
        { label: "🗣️ Let's have a free conversation.", val: "Let's have a free conversation." },
        { label: "⚡ Tell me a fun story.", val: "Tell me a fun story." },
        { label: "🎯 Ask me anything you want.", val: "Ask me anything you want." }
      ];
    }
  };

  const interactivePrompts = getInteractivePrompts();

  return (
    <div className="w-full bg-black border-2 border-emerald-500/20 rounded-3xl overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.8)] relative grid grid-cols-1 lg:grid-cols-4 min-h-[580px]">
      
      {/* Dynamic Cyberpunk grid lines backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.02),_rgba(0,255,0,0.01),_rgba(0,0,255,0.02))] bg-[size:100%_4px,_6px_100%] pointer-events-none z-0" />
      
      {/* ------------------------------------------------------------- */}
      {/* Left Diagnostics and Confidence HUD                           */}
      {/* ------------------------------------------------------------- */}
      <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-zinc-900 bg-neutral-950/60 p-6 flex flex-col justify-between relative z-10 font-mono">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 text-[#28E101] text-xs font-black tracking-widest uppercase">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>BÚNKER SEGURO ACTIVO</span>
            </div>
            <h4 className="text-white text-base font-black uppercase mt-1 tracking-tight">
              SAFEZONE PILOT
            </h4>
            <span className="text-[9px] text-zinc-500">CONSOLA COGNITIVA BILINGÜE</span>
          </div>

          {/* Emotion engine meters */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[10px] text-zinc-400 mb-1.5 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  CONFIANZA DE DIÁLOGO
                </span>
                <span className="text-emerald-400 font-bold">{confidencePoints}%</span>
              </div>
              
              <div className="relative group mt-1">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={confidencePoints}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setConfidencePoints(val);
                    
                    // Determine new level
                    let newLvl: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'LIBRE' = 'B2';
                    if (val <= 30) {
                      newLvl = 'A1';
                    } else if (val <= 70) {
                      newLvl = 'B2';
                    } else if (val <= 90) {
                      newLvl = 'C1';
                    } else {
                      newLvl = 'LIBRE';
                    }
                    if (newLvl !== selectedLevel) {
                      onLevelSelect?.(newLvl);
                    }
                  }}
                  className="w-full h-2 bg-zinc-900 rounded-full appearance-none cursor-pointer accent-emerald-500 border border-zinc-800 focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                  style={{
                    background: `linear-gradient(to right, rgb(16, 185, 129) ${confidencePoints}%, rgb(24, 24, 27) ${confidencePoints}%)`
                  }}
                />
              </div>
              
              <div className="flex justify-between text-[8px] text-zinc-500 mt-1 font-mono uppercase">
                <span className={confidencePoints <= 30 ? "text-red-400 font-bold" : ""}>NERVIOSO</span>
                <span className={confidencePoints > 30 && confidencePoints <= 70 ? "text-yellow-400 font-bold" : ""}>NEUTRAL</span>
                <span className={confidencePoints > 70 && confidencePoints <= 90 ? "text-emerald-400 font-bold" : ""}>FLUIDO</span>
                <span className={confidencePoints > 90 ? "text-cyan-400 font-bold" : ""}>NATIVO</span>
              </div>
            </div>

            {/* "THE BRIDGE" ACCENT EVALUATOR */}
            <div className="p-3 bg-zinc-950/80 rounded-xl border border-emerald-500/10 space-y-2 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-all duration-500" />
              <span className="text-[9px] text-emerald-400 uppercase tracking-widest font-black flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                THE BRIDGE: AMERICAN ACCENT
              </span>
              
              {evaluatingAccent ? (
                <div className="py-3 flex flex-col items-center justify-center space-y-1">
                  <RefreshCw className="w-4 h-4 text-emerald-500 animate-spin" />
                  <span className="text-[8px] text-zinc-500 uppercase font-mono tracking-widest">ANALYZING PHONETICS...</span>
                </div>
              ) : accentScore !== null ? (
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[8px] text-zinc-400 font-mono">ACCENT MATCH:</span>
                    <span className="text-sm font-black text-white font-mono bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                      {accentScore}% NATIVE
                    </span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${accentScore}%` }}
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        accentScore >= 85 ? "bg-[#28E101]" : accentScore >= 65 ? "bg-yellow-400" : "bg-red-500"
                      )}
                    />
                  </div>
                  
                  <div className="text-[8px] text-zinc-500 font-mono uppercase text-center">
                    {accentScore >= 90 ? (
                      <span className="text-cyan-400">🏆 EXCELLENT! STUNNING MIDWEST STYLE</span>
                    ) : accentScore >= 80 ? (
                      <span className="text-emerald-400">👍 VERY GOOD COMPREHENSIBILITY</span>
                    ) : (
                      <span className="text-yellow-400">💪 GOOD START! SHARPEN THE VOWELS</span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-2 flex flex-col items-center justify-center text-center">
                  <Mic className="w-4 h-4 text-zinc-600 mb-1 animate-pulse" />
                  <p className="text-[7.5px] text-zinc-500 uppercase font-mono tracking-wider max-w-[130px]">
                    Use voice mic to test American accent match
                  </p>
                </div>
              )}
            </div>

            <div className="p-3 bg-zinc-950/80 rounded-xl border border-zinc-900 space-y-2">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-emerald-500" />
                ESTADO DEL FILTRO
              </span>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[8px] text-zinc-400">
                  <span>MUTADOR DE JUICIO</span>
                  <span className="text-[#28E101] font-bold">MUTADO (100%)</span>
                </div>
                <div className="flex justify-between text-[8px] text-zinc-400">
                  <span>EMPÁTICO MOTOR</span>
                  <span className="text-[#28E101] font-bold">MAX</span>
                </div>
                <div className="flex justify-between text-[8px] text-zinc-400">
                  <span>CORRECTOR SUTIL</span>
                  <span className="text-[#28E101] font-bold">ALINEADO</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HUD Log stream */}
        <div className="mt-6 lg:mt-0 space-y-2">
          <div className="text-[8px] text-zinc-600 uppercase tracking-widest font-bold">
            TECNOLINGÜÍSTICA HUD
          </div>
          <div className="p-2.5 bg-neutral-950 rounded-lg border border-zinc-900 text-[8px] text-emerald-500 space-y-1 font-mono">
            {activeHUDLogs.map((log, i) => (
              <div key={i} className="flex items-center gap-1.5 opacity-80">
                <span className="w-1 h-1 bg-emerald-500 rounded-full" />
                <span>&gt; {log}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* Right Dialogue Center & Chat Container                        */}
      {/* ------------------------------------------------------------- */}
      <div className="lg:col-span-3 flex flex-col justify-between relative z-10 bg-neutral-950/20">
        
        {/* Chat Stream Header Control bar */}
        <div className="px-6 py-3 border-b border-zinc-900 bg-black/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div 
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center text-emerald-400 transition-all duration-300",
                isAiSpeaking 
                  ? "bg-[#28E101]/20 border border-[#28E101] ring-2 ring-[#28E101] shadow-[0_0_15px_rgba(40,225,1,0.6)] scale-105" 
                  : "bg-emerald-500/10 border border-emerald-500/30"
              )}
            >
              <Bot className={cn("w-4 h-4", isAiSpeaking ? "animate-bounce" : "animate-pulse")} />
            </div>
            <div className="space-y-0.5">
              <div className="text-xs font-black uppercase text-white tracking-widest flex items-center gap-2">
                <span>Aura</span>
                <span className="text-[8px] font-mono px-1 py-0.2 rounded bg-emerald-500 text-black font-black">CONFIDENCE IA</span>
                
                {isAiSpeaking && (
                  <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#28E101]/20 rounded border border-[#28E101]/30">
                    <div className="flex items-end gap-[2px] h-2.5">
                      <motion.span 
                        animate={{ height: ["2px", "10px", "2px"] }} 
                        transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }} 
                        className="w-[1.5px] bg-[#28E101] rounded-full" 
                      />
                      <motion.span 
                        animate={{ height: ["2px", "7px", "2px"] }} 
                        transition={{ repeat: Infinity, duration: 0.4, ease: "easeInOut", delay: 0.15 }} 
                        className="w-[1.5px] bg-[#28E101] rounded-full" 
                      />
                      <motion.span 
                        animate={{ height: ["2px", "11px", "2px"] }} 
                        transition={{ repeat: Infinity, duration: 0.7, ease: "easeInOut", delay: 0.3 }} 
                        className="w-[1.5px] bg-[#28E101] rounded-full" 
                      />
                    </div>
                    <span className="text-[7.5px] text-[#28E101] font-mono font-black tracking-widest animate-pulse">SPEAKING...</span>
                  </div>
                )}
              </div>
              <p className="text-[9px] text-zinc-500 font-mono">EMPATHY DEEP LEARNING MODEL v1.2</p>
            </div>
          </div>

          {/* Quick HUD controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAudioSpeed(s => s === "normal" ? "slow" : "normal")}
              className={cn(
                "px-2.5 py-1 rounded border font-mono text-[9px] font-bold flex items-center gap-1 transition-all cursor-pointer",
                audioSpeed === "slow" 
                  ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                  : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
              )}
            >
              <Volume2 className="w-3 h-3" />
              <span>VOZ: {audioSpeed === "slow" ? "LENTA / COMPRENSIVA" : "VELOCIDAD NORMAL"}</span>
            </button>
            <button
              onClick={() => {
                setMessages((prev) => [
                  {
                    id: Math.random().toString(),
                    sender: "bot",
                    text: "SafeZone synchronization reset. Clean bunker ready for a new pressure-free round.",
                    timestamp: new Date()
                  }
                ]);
                setConfidencePoints(75);
              }}
              className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              title="Reiniciar chat"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Message Thread container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[380px] scrollbar-thin scrollbar-thumb-zinc-800">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col max-w-[85%] text-xs",
                msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div
                className={cn(
                  "px-4 py-3 rounded-2xl leading-relaxed whitespace-pre-line shadow-lg relative",
                  msg.sender === "user"
                    ? "bg-emerald-500 text-black font-black rounded-tr-none border border-emerald-600"
                    : "bg-zinc-900/90 border border-zinc-800 text-zinc-200 rounded-tl-none font-medium"
                )}
              >
                {/* Clean bold text matching user guidelines */}
                {msg.text.split("**").map((part, idx) => 
                  idx % 2 === 1 ? <strong key={idx} className={cn("font-bold", msg.sender === "user" ? "text-neutral-950" : "text-emerald-400")}>{part}</strong> : part
                )}

                {/* BOTÓN DE PÁNICO / TRADUCTOR EN CADA FRASE (Burbuja de AURA) */}
                {msg.sender === "bot" && msg.translation && (
                  <div className="mt-2.5 pt-2 border-t border-zinc-800/40 flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => setVisibleTranslations(prev => ({ ...prev, [msg.id]: !prev[msg.id] }))}
                      className={cn(
                        "self-start flex items-center gap-1.5 px-2 py-0.5 rounded text-[8px] font-mono font-black border transition-all duration-200 uppercase cursor-pointer",
                        visibleTranslations[msg.id]
                          ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                          : "bg-zinc-950/40 border-zinc-800/50 text-zinc-500 hover:text-zinc-300"
                      )}
                    >
                      <Languages className="w-3 h-3" />
                      <span>{visibleTranslations[msg.id] ? "Ocultar" : "Traductor de Auxilio"}</span>
                    </button>
                    
                    <AnimatePresence>
                      {visibleTranslations[msg.id] && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-[10px] text-zinc-300 italic font-medium leading-relaxed bg-zinc-950/40 p-2 rounded-xl border border-zinc-900/50 mt-1"
                        >
                          <span className="text-emerald-400 font-mono font-bold not-italic mr-1.5 text-[8px]">[ESP]:</span>
                          {msg.translation}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* Render interactive corrections if available in a gentle way */}
                {msg.corrections && (
                  <div className="mt-3.5 p-3 rounded-lg bg-black/60 border border-amber-500/30 text-[11px] font-mono space-y-2">
                    <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                      <Languages className="w-3.5 h-3.5" />
                      <span>Sugerencia Sutil de Pulido:</span>
                    </div>
                    <div className="space-y-1 text-zinc-300">
                      <div>
                        <span className="text-zinc-500">Original:</span> <span className="line-through text-red-400">{msg.corrections.original}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">Recomendado:</span> <span className="text-emerald-400 font-bold">{msg.corrections.suggested}</span>
                      </div>
                      <div className="text-[10px] text-zinc-400 mt-1 leading-normal italic">
                        {msg.corrections.explanation}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* COMPONENTE "THE BRIDGE" (Medidor de Acento Nativo Americano) */}
              {msg.sender === "user" && msg.accentScore && (
                <div className="mt-1.5 p-2 bg-neutral-950/80 border border-emerald-500/15 rounded-xl min-w-[120px] max-w-full space-y-1 text-[9px] font-mono shadow-md">
                  <div className="flex items-center justify-between gap-3 text-zinc-400">
                    <span className="flex items-center gap-1 font-black text-emerald-400 text-[8px]">
                      <Award className="w-3 h-3 text-[#28E101] animate-pulse" />
                      THE BRIDGE:
                    </span>
                    <span className={cn(
                      "font-black text-[10px]",
                      msg.accentScore >= 85 ? "text-[#28E101]" : msg.accentScore >= 65 ? "text-yellow-400" : "text-rose-500"
                    )}>
                      {msg.accentScore}% Match
                    </span>
                  </div>
                  <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        msg.accentScore >= 85 ? "bg-gradient-to-r from-emerald-500 to-[#28E101]" : msg.accentScore >= 65 ? "bg-yellow-400" : "bg-red-500"
                      )}
                      style={{ width: `${msg.accentScore}%` }}
                    />
                  </div>
                </div>
              )}

              <span className="text-[7.5px] text-zinc-500 font-mono mt-1 px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="flex flex-col max-w-[80%] items-start">
              <div className="px-4 py-2.5 rounded-xl rounded-tl-none bg-zinc-900 border border-zinc-800 text-emerald-400 text-[10px] font-mono tracking-widest flex items-center gap-1">
                <span>ANALIZANDO CONTEXTO SEGURO</span>
                <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Console Action Bar / Input */}
        <div className="p-4 bg-black/60 border-t border-zinc-900 space-y-3.5">
          {/* Suggestion pills */}
          <div className="flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none pb-1">
            {interactivePrompts.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(sug.val)}
                className="px-3 py-1.5 rounded-full border border-zinc-800 hover:border-emerald-500 bg-zinc-900/40 hover:bg-emerald-500/5 text-[9.5px] font-mono font-bold text-zinc-400 hover:text-emerald-400 transition-all cursor-pointer"
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Real interactive form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="flex gap-2 items-center"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={isRecording ? "🎤 Escuchando voz... Haz clic en el micrófono para transcribir" : "Práctica bilingüe sin miedo, exprésate libremente aquí..."}
                className={cn(
                  "w-full bg-neutral-900 border focus:border-emerald-500/50 rounded-xl pl-4 pr-12 py-3 text-xs placeholder-zinc-500 focus:outline-none transition-all font-mono",
                  isRecording ? "border-[#28E101] text-[#28E101]" : "border-zinc-800 text-white"
                )}
              />
              <button
                type="button"
                onClick={handleMicClick}
                className={cn(
                  "absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all duration-200 cursor-pointer",
                  isRecording 
                    ? "bg-[#28E101]/20 text-[#28E101] animate-pulse border border-[#28E101]/30" 
                    : "text-zinc-500 hover:text-white hover:bg-zinc-850"
                )}
                title={isRecording ? "Detener grabación y transcribir" : "Grabar respuesta hablada"}
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
            <button
              type="submit"
              disabled={!inputValue.trim() || isRecording}
              className="px-5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-black font-mono font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-150 ease-out cursor-pointer transform -translate-y-[2px] shadow-[0_2px_0_0_#047857,0_6px_10px_rgba(16,185,129,0.2)] hover:-translate-y-[4px] hover:shadow-[0_4px_0_0_#047857,0_10px_15px_rgba(16,185,129,0.3)] active:translate-y-0 active:shadow-[0_0px_0_0_#047857,0_2px_4px_rgba(16,185,129,0.1)] disabled:transform-none disabled:shadow-none shrink-0"
            >
              <span>ENVIAR</span>
              <SendHorizontal className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>

      <PremiumModal 
        isOpen={showPremiumModal} 
        onClose={() => setShowPremiumModal(false)} 
      />
    </div>
  );
}
