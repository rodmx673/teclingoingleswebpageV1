'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Check, Cpu, Info, Volume2 } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { useGoogleTTS } from '@/src/hooks/useGoogleTTS';

export function VoiceWaveEvaluator() {
  const { 
    isListening, 
    isEvaluating, 
    evaluationResult, 
    startListening, 
    stopListening,
    currentPhrase 
  } = useApp();

  const [barHeights, setBarHeights] = useState<number[]>([15, 25, 40, 50, 30, 20, 35, 60, 45, 25, 15]);

  // Update animated heights periodically during listening
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isListening) {
      interval = setInterval(() => {
        setBarHeights(prev => prev.map(() => Math.floor(Math.random() * 55) + 15));
      }, 100);
    } else if (isEvaluating) {
      // Slower, pulsing scanner animation
      interval = setInterval(() => {
        setBarHeights(prev => prev.map((_, i) => {
          const wave = Math.sin((Date.now() / 200) + i) * 20 + 35;
          return Math.max(10, wave);
        }));
      }, 80);
    } else if (evaluationResult) {
      // Perfect static or glowing wave representation
      setBarHeights([10, 15, 20, 25, 30, 40, 30, 25, 20, 15, 10]);
    } else {
      // Idle state
      setBarHeights([12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12]);
    }
    return () => clearInterval(interval);
  }, [isListening, isEvaluating, evaluationResult]);

  const { speak: ttsSpeak } = useGoogleTTS();

  const speakPhrase = () => {
    ttsSpeak({
      text: currentPhrase.phrase,
      speakingRate: 0.9,
    });
  };

  return (
    <div className="bg-[#030303] border border-zinc-900 rounded-3xl p-6 relative overflow-hidden shadow-2xl flex flex-col gap-6 select-none">
      
      {/* Absolute Glow Backgrounds */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#A8D301]/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#28E101]/5 rounded-full blur-2xl pointer-events-none" />

      {/* Top Interactive Row & AI Status Badge */}
      <div className="flex justify-between items-center z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#28E101] animate-ping" />
          <span className="text-xs uppercase tracking-widest font-black text-zinc-400">
            Frecuencia de Voz
          </span>
        </div>

        {/* AI Circular Status Badge */}
        <div className="flex items-center gap-2 bg-[#167A00]/25 border border-[#A8D301]/30 px-3 py-1 rounded-full text-[10px] font-black text-[#A8D301] shadow-lg shadow-[#167A00]/10">
          <Cpu className="w-3 h-3 animate-pulse" />
          <span>AI Activa - Gemini & ElevenLabs</span>
        </div>
      </div>

      {/* Dynamic Waveform Section (Interactive frequency bars) */}
      <div className="h-32 flex items-center justify-center gap-1.5 relative border border-zinc-900/60 rounded-2xl bg-[#000000] p-4 overflow-hidden">
        
        {/* Decorative Grid Line */}
        <div className="absolute left-0 right-0 h-px bg-zinc-900/40 top-1/2 pointer-events-none" />

        {/* Ambient Glow behind waveform */}
        {isListening && (
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#28E101]/5 to-transparent pointer-events-none animate-pulse" />
        )}

        {/* Dynamic Frequency Bars */}
        <div className="flex items-end justify-center gap-1.5 h-24 z-10 w-full px-4">
          {barHeights.map((height, index) => {
            // Get gradient styling based on state
            let barColor = 'bg-zinc-800';
            if (isListening) {
              barColor = 'bg-gradient-to-t from-[#167A00] via-[#28E101] to-[#CCFF00]';
            } else if (isEvaluating) {
              barColor = 'bg-gradient-to-t from-[#167A00] to-[#A8D301]';
            } else if (evaluationResult) {
              if (evaluationResult.score >= 90) {
                barColor = 'bg-gradient-to-t from-[#167A00] via-[#28E101] to-[#CCFF00] shadow-[0_0_15px_#28E101]';
              } else if (evaluationResult.score >= 70) {
                barColor = 'bg-gradient-to-t from-[#167A00] to-[#A8D301]';
              } else {
                barColor = 'bg-amber-500';
              }
            }

            return (
              <motion.div
                key={index}
                className={`w-2.5 rounded-full ${barColor} transition-all duration-100`}
                style={{ height: `${height}%` }}
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 1 }}
              />
            );
          })}
        </div>

        {/* Overlay States */}
        {isListening && (
          <div className="absolute bottom-2 text-[10px] text-zinc-500 tracking-wider uppercase font-bold animate-pulse">
            Habla ahora en inglés...
          </div>
        )}
        {isEvaluating && (
          <div className="absolute inset-0 bg-[#000000]/80 flex items-center justify-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-lime-500"></span>
            </span>
            <span className="text-xs text-zinc-300 font-bold tracking-widest uppercase">
              Procesando pronunciación...
            </span>
          </div>
        )}
      </div>

      {/* Main Trigger Speech Practice controls */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={isListening ? stopListening : startListening}
            disabled={isEvaluating}
            className={`flex-1 py-4 px-6 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg cursor-pointer ${
              isListening 
                ? 'bg-red-600 text-white hover:bg-red-700 shadow-red-950/20' 
                : 'bg-white text-black hover:bg-zinc-100 hover:scale-[1.01]'
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-5 h-5 animate-pulse" />
                <span>Terminar de Hablar</span>
              </>
            ) : (
              <>
                <Mic className="w-5 h-5 text-black" />
                <span className="font-extrabold">Presionar para Hablar</span>
              </>
            )}
          </button>

          <button
            onClick={speakPhrase}
            className="p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 transition-all text-[#A8D301] cursor-pointer"
            title="Escuchar Pronunciación Correcta"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback / Evaluator Result Segment */}
        {evaluationResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-[#167A00]/5 border border-[#A8D301]/20 flex flex-col gap-3"
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Puntuación</span>
              <div 
                className="text-lg font-black"
                style={{ color: evaluationResult.score >= 90 ? '#28E101' : evaluationResult.score >= 70 ? '#A8D301' : '#f59e0b' }}
              >
                {evaluationResult.score}% Precisión
              </div>
            </div>

            {/* Syllables Analysis */}
            <div className="flex flex-wrap gap-1.5 py-1">
              {evaluationResult.words.map((w, idx) => (
                <span
                  key={idx}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-semibold ${
                    w.status === 'good'
                      ? 'bg-emerald-950/25 text-emerald-400 border-emerald-500/30'
                      : w.status === 'average'
                      ? 'bg-amber-950/25 text-amber-400 border-amber-500/30'
                      : 'bg-red-950/25 text-red-400 border-red-500/30'
                  }`}
                >
                  {w.word}
                </span>
              ))}
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed font-medium">
              {evaluationResult.feedback}
            </p>
          </motion.div>
        )}
      </div>

    </div>
  );
}
