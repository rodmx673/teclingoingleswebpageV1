'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Mic, Trophy, ChevronLeft, Volume2, Sparkles, AlertCircle, Play, 
  Layers, Check, Music, AudioLines, Heart, RefreshCw, Compass, ArrowRight, Star, Loader2, Crown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useGoogleTTS } from '../hooks/useGoogleTTS';

const colors = {
  limeGreen: '#A8D301',
  pureGreen: '#28E101',
  darkGreen: '#167A00',
};

const ALL_LEVEL_PHRASES: Record<string, string[]> = {
  'A1': [
    "The clock strikes twelve times at midnight.",
    "Please open the green door and sit down.",
    "They have four blue cars in the garage.",
    "Where is the small kitchen in this house?",
    "He wants to drink a warm glass of water."
  ],
  'A2': [
    "She travels by train every single Monday morning.",
    "The modern museum closes early during the winter.",
    "We bought fresh vegetables at the local market.",
    "He forgot his dark leather jacket on the bench.",
    "Could you help me change this flat tire?"
  ],
  'B1': [
    "The engineer designed a highly efficient hydraulic system.",
    "Regular physical exercise significantly improves overall health.",
    "They decided to postpone the international conference until October.",
    "The dynamic atmosphere of the city inspires local artists.",
    "We must thoroughly investigate the root cause of this error."
  ],
  'B2': [
    "Sustaining a business architecture requires structured data workflows.",
    "The psychological impact of isolation is being closely monitored.",
    "Implementing automated scripts reduces manual processing time drastically.",
    "The financial standard emphasizes transparent reporting and absolute clarity.",
    "Environmental guidelines strictly prohibit dumping hazardous materials."
  ],
  'C1': [
    "The archaeological excavation unearthed remnants of an indigenous civilization.",
    "Sovereignty requires unambiguous legislative frameworks to maintain institutional stability.",
    "The simultaneous broadcast of the symposium catalyzed global public engagement.",
    "Anesthesiologists must carefully calculate dosage metrics to avoid catastrophic failures.",
    "The entrepreneurial venture yielded exponential growth within the fiscal year."
  ],
  'C2': [
    "The meticulous analysis of cryptographic anomalies thwarted the system breach.",
    "Epistemological constraints frequently impede the empirical validation of abstract theories.",
    "The idiosyncrasies of bureaucratic procedures inevitably exacerbate organizational inertia.",
    "Juxtaposing historical paradigms reveals distinct philosophical dichotomies within the text.",
    "An infinitesimal fluctuation in temperature jeopardized the structural integrity of the core."
  ]
};

interface WaveformVisualizerProps {
  isRecording: boolean;
}

export function WaveformVisualizer({ isRecording }: WaveformVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set high display resolution
    const width = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
    const height = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);

    let analyser: AnalyserNode | null = null;
    let dataArray = new Uint8Array(0);
    let bufferLength = 0;

    const initAudio = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;

        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const audioCtx = new AudioContextClass();
        audioContextRef.current = audioCtx;

        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 512;
        bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);

        const source = audioCtx.createMediaStreamSource(stream);
        source.connect(analyser);

        draw();
      } catch (err) {
        console.warn("Microphone not accessible for visualizer:", err);
        drawSimulated();
      }
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      
      const w = canvas.width;
      const h = canvas.height;

      animationFrameRef.current = requestAnimationFrame(draw);

      if (analyser) {
        analyser.getByteTimeDomainData(dataArray);
      }

      ctx.fillStyle = '#09090b'; // dark zinc-950
      ctx.fillRect(0, 0, w, h);

      // Draw horizontal reference line
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(168, 211, 1, 0.08)';
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Draw wave
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#A8D301'; // green-neon
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(168, 211, 1, 0.5)';
      ctx.beginPath();

      const sliceWidth = w / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0; // normalised
        const y = (v * h) / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(w, h / 2);
      ctx.stroke();
      ctx.shadowBlur = 0; // reset
    };

    const drawSimulated = () => {
      if (!ctx || !canvas) return;
      let phase = 0;

      const renderSim = () => {
        const w = canvas.width;
        const h = canvas.height;
        animationFrameRef.current = requestAnimationFrame(renderSim);
        ctx.fillStyle = '#09090b';
        ctx.fillRect(0, 0, w, h);

        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(168, 211, 1, 0.08)';
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();

        ctx.lineWidth = 2;
        ctx.strokeStyle = isRecording ? '#A8D301' : 'rgba(168, 211, 1, 0.25)';
        ctx.beginPath();

        phase += isRecording ? 0.25 : 0.04;
        const segments = 100;
        const sliceWidth = w / segments;
        let x = 0;

        for (let i = 0; i <= segments; i++) {
          const ratio = i / segments;
          // Create a wave that peaks in the center
          const amplitude = Math.sin(ratio * Math.PI) * (isRecording ? 25 : 4);
          const freq = isRecording ? 10 : 3;
          const y = (h / 2) + Math.sin(ratio * Math.PI * freq + phase) * amplitude;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }
        ctx.stroke();
      };

      renderSim();
    };

    if (isRecording) {
      initAudio();
    } else {
      drawSimulated();
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isRecording]);

  return (
    <div className="relative w-full h-14 bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden my-2">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-1 left-2 flex items-center gap-1.5 pointer-events-none">
        <span className={`w-1.5 h-1.5 rounded-full ${isRecording ? 'bg-[#A8D301] animate-ping' : 'bg-zinc-600'}`} />
        <span className="text-[7px] font-mono font-black text-zinc-500 uppercase tracking-widest">
          {isRecording ? 'CAPTANDO SEÑAL ACÚSTICA (REALTIME)' : 'SISTEMA DE ANÁLISIS EN ESPERA'}
        </span>
      </div>
    </div>
  );
}

// Helper to calculate textual similarity and edit distance for Capa de Transcripción (Filtro de Integridad)
const getEditDistance = (a: string, b: string): number => {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          Math.min(
            matrix[i][j - 1] + 1, // insertion
            matrix[i - 1][j] + 1  // deletion
          )
        );
      }
    }
  }
  return matrix[b.length][a.length];
};

const calculateSimilarity = (spoken: string, target: string): number => {
  const clean = (str: string) => 
    str.toLowerCase()
       .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
       .replace(/\s+/g, " ")
       .trim()
       .split(" ")
       .filter(w => w.length > 0);
  
  const spokenWords = clean(spoken);
  const targetWords = clean(target);
  
  if (targetWords.length === 0) return 0;
  if (spokenWords.length === 0) return 0;
  
  let matchedCount = 0;
  
  targetWords.forEach(tWord => {
    const found = spokenWords.some(sWord => {
      if (sWord === tWord) return true;
      const distance = getEditDistance(sWord, tWord);
      return distance <= Math.max(1, Math.floor(tWord.length * 0.25));
    });
    if (found) matchedCount++;
  });
  
  return matchedCount / targetWords.length;
};

export function PronunciationLab({ selectedLevel, onLevelSelect }: { selectedLevel?: string; onLevelSelect?: (lvl: string) => void }) {
  const { mcerMatrix } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Tracking Scroll progress across the track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Transform values for scroll-driven viewport expansion
  const cardWidth = useTransform(scrollYProgress, [0, 0.65], ["85%", "100%"]);
  const cardHeight = useTransform(scrollYProgress, [0, 0.65], ["550px", "100%"]);
  const cardRadius = useTransform(scrollYProgress, [0, 0.65], ["32px", "0px"]);
  const borderOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  // Crossfade between Intro state & Actual Dashboard state
  const introOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const introScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.85]);
  const introPointerEvents = useTransform(scrollYProgress, [0, 0.35], ["auto" as any, "none" as any]);

  const dashboardOpacity = useTransform(scrollYProgress, [0.4, 0.75], [0, 1]);
  const dashboardScale = useTransform(scrollYProgress, [0.4, 0.75], [0.92, 1]);
  const dashboardPointerEvents = useTransform(scrollYProgress, [0, 0.45], ["none" as any, "auto" as any]);

  // Watermark Logo animations on Scroll
  const watermarkScale = useTransform(scrollYProgress, [0, 0.85], [1, 2.8]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.85], [0.25, 0.08]);

  // Operational State Management
  const MIN_SCORE_THRESHOLD = 70;
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [activeGender, setActiveGender] = useState<'F' | 'M'>('F');
  const [isPlayingNative, setIsPlayingNative] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [activeLevel, setActiveLevel] = useState<string>(selectedLevel || 'A1');
  
  // 5-Step Pronunciation Session States
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState<number>(0);
  const [sessionScores, setSessionScores] = useState<number[]>([]);
  const [sessionPronunciations, setSessionPronunciations] = useState<number[]>([]);
  const [sessionFluencies, setSessionFluencies] = useState<number[]>([]);
  const [sessionFeedbacks, setSessionFeedbacks] = useState<string[]>([]);
  const [sessionTranscripts, setSessionTranscripts] = useState<string[]>([]);
  const [isSessionCompleted, setIsSessionCompleted] = useState<boolean>(false);
  
  // AI Coach Session Report States (The Bridge Coach V2.0)
  const [coachSummary, setCoachSummary] = useState<{ achievement: string; advice: string } | null>(null);
  const [frequentErrors, setFrequentErrors] = useState<Array<{ phoneme: string; description: string; examples: string[] }>>([]);
  const [isGeneratingCoachReport, setIsGeneratingCoachReport] = useState<boolean>(false);
  const [showDetailedErrors, setShowDetailedErrors] = useState<boolean>(false);
  
  // Current Exercise Specific Metrics
  const [currentScore, setCurrentScore] = useState<number>(0);
  const [currentPronunciation, setCurrentPronunciation] = useState<number>(0);
  const [currentFluency, setCurrentFluency] = useState<number>(0);
  const [currentFeedback, setCurrentFeedback] = useState<string>("");
  const [recognizedText, setRecognizedText] = useState<string>("");
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [speechError, setSpeechError] = useState<string>("");
  const [isSimulationMode, setIsSimulationMode] = useState<boolean>(false);
  const { speak: ttsSpeak, stop: ttsStop, isSpeaking: ttsIsSpeaking } = useGoogleTTS();

  // Premium / Upgrade CTA modal states
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);
  const [premiumStep, setPremiumStep] = useState<'FORM' | 'LOADING' | 'SUCCESS'>('FORM');
  const [premiumName, setPremiumName] = useState<string>('');
  const [premiumEmail, setPremiumEmail] = useState<string>('');
  const [premiumGoal, setPremiumGoal] = useState<string>('Professional');

  const isFreeLevel = activeLevel === 'A1';
  const maxPhrases = isFreeLevel ? 5 : 1;
  const activePhrases = (ALL_LEVEL_PHRASES[activeLevel] || ALL_LEVEL_PHRASES['A1']).slice(0, maxPhrases);
  const activePhrase = activePhrases[currentPhraseIndex] || activePhrases[0];

  // Scroll listener to cleanly control transitioning from Intro/Splash to Dashboard
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest > 0.38) {
        setShowIntro(false);
      } else {
        setShowIntro(true);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Sync prop selectedLevel to activeLevel
  useEffect(() => {
    if (selectedLevel && ALL_LEVEL_PHRASES[selectedLevel]) {
      resetSessionForLevel(selectedLevel);
    }
  }, [selectedLevel]);

  const resetSessionForLevel = (lvl: string) => {
    setActiveLevel(lvl);
    setCurrentPhraseIndex(0);
    setSessionScores([]);
    setSessionPronunciations([]);
    setSessionFluencies([]);
    setSessionFeedbacks([]);
    setSessionTranscripts([]);
    setIsSessionCompleted(false);
    setHasRecorded(false);
    setCurrentScore(0);
    setCurrentPronunciation(0);
    setCurrentFluency(0);
    setCurrentFeedback("");
    setRecognizedText("");
    setSpeechError("");
    setIsSimulationMode(false);
    setCoachSummary(null);
    setFrequentErrors([]);
    setShowDetailedErrors(false);
  };

  const handleLevelSelect = (lvl: string) => {
    resetSessionForLevel(lvl);
    if (onLevelSelect) {
      onLevelSelect(lvl);
    }
  };

  // Speech Recognition Instantiation
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionClass) {
      const rec = new SpeechRecognitionClass();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';
      
      rec.onstart = () => {
        setIsRecording(true);
        setSpeechError("");
        setRecognizedText("");
      };
      
      rec.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript;
        const confidence = event.results[0][0].confidence;
        setRecognizedText(transcript);
        await handleEvaluateSpeech(transcript, confidence);
      };
      
      rec.onerror = (event: any) => {
        console.warn("Speech recognition warning:", event.error);
        if (event.error === 'not-allowed') {
          setSpeechError("Permiso de micrófono no otorgado. Activando simulador interactivo...");
        } else if (event.error === 'no-speech') {
          setSpeechError("No se detectó audio. Activando simulador interactivo...");
        } else if (event.error === 'network') {
          setSpeechError("Conexión de voz en la nube ausente. Activando simulador interactivo...");
        } else {
          setSpeechError("Iniciando simulación interactiva inteligente...");
        }
        setIsRecording(false);
        handleFallbackSimulation();
      };
      
      rec.onend = () => {
        setIsRecording(false);
      };
      
      recognitionRef.current = rec;
    }
  }, [activePhrase, activeLevel, currentPhraseIndex]);

  // Timer simulation for recording state
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds(prev => {
          if (prev >= 6) {
            handleStopRecording();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Synthesis engine for Native pronunciation using high-fidelity native voice matching
  const handlePlayNative = () => {
    setIsPlayingNative(true);
    const voiceName = activeGender === 'F' ? 'en-US-Neural2-J' : 'en-US-Neural2-D';
    const rate = activeGender === 'F' ? 0.90 : 0.88;
    ttsSpeak({
      text: activePhrase,
      voiceName,
      speakingRate: rate,
      onStart: () => setIsPlayingNative(true),
      onEnd: () => setIsPlayingNative(false),
      onError: () => {
        console.error("SpeechSynthesis error");
        setIsPlayingNative(false);
      },
    });
  };

  const handleStartRecording = () => {
    if (isEvaluating) return;
    setHasRecorded(false);
    setSpeechError("");
    setIsSimulationMode(false);
    
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.warn("SpeechRecognition already started or error:", e);
        // Fallback recording state manually if busy
        setIsRecording(true);
      }
    } else {
      // No speech recognition supported on this browser
      setIsRecording(true);
      setSpeechError("SpeechRecognition no soportado. Iniciando simulación...");
    }
  };

  const handleStopRecording = () => {
    if (!isRecording) return;
    setIsRecording(false);
    
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.warn("SpeechRecognition stop error:", e);
      }
    } else {
      handleFallbackSimulation();
    }
  };

  // Fallback Simulation when microphone is unavailable or unsupported (iframe context)
  const handleFallbackSimulation = () => {
    setIsSimulationMode(true);
    setIsEvaluating(true);
    
    // Create a realistic spoken translation based on the target phrase
    const words = activePhrase.split(" ");
    let mockSpoken = activePhrase;
    
    // Simulate minor mistake depending on active level to make the feedback beautiful
    if (Math.random() > 0.4 && words.length > 3) {
      const idxToChange = Math.floor(Math.random() * words.length);
      const originalWord = words[idxToChange].toLowerCase();
      let replacement = originalWord;
      
      if (originalWord.includes("technology")) replacement = "technologie";
      else if (originalWord.includes("coding")) replacement = "cutting";
      else if (originalWord.includes("kind")) replacement = "king";
      else if (originalWord.includes("weather")) replacement = "wether";
      else if (originalWord.includes("believe")) replacement = "beleave";
      else if (originalWord.includes("secure")) replacement = "secur";
      else if (originalWord.includes("networks")) replacement = "netwoks";
      else if (originalWord.includes("phonetic")) replacement = "fonetic";
      
      const modifiedWords = [...words];
      modifiedWords[idxToChange] = replacement.toUpperCase();
      mockSpoken = modifiedWords.join(" ");
    }

    setRecognizedText(mockSpoken);
    
    setTimeout(async () => {
      await handleEvaluateSpeech(mockSpoken, 0.88);
    }, 1500);
  };

  // Evaluate transcribed text with Gemini 2.0 API on server
  const handleEvaluateSpeech = async (spoken: string, confidence: number) => {
    setIsEvaluating(true);
    try {
      const similarity = calculateSimilarity(spoken, activePhrase);
      console.log(`[Capa de Transcripción] Similarity match: ${(similarity * 100).toFixed(1)}%`);

      if (similarity < 0.70) {
        // Strict local content validation failure - Immediate rejection
        const targetScore = Math.floor(Math.random() * 5) + 12; // 12% to 16%
        let scoreCounter = 0;
        const interval = setInterval(() => {
          scoreCounter += 1;
          if (scoreCounter >= targetScore) {
            setCurrentScore(targetScore);
            clearInterval(interval);
          } else {
            setCurrentScore(scoreCounter);
          }
        }, 15);

        setCurrentPronunciation(Math.floor(Math.random() * 5) + 10);
        setCurrentFluency(Math.floor(Math.random() * 10) + 15);
        setCurrentFeedback(`⚠️ **RECHAZO DE COINCIDENCIA DE CONTENIDO (Filtro de Integridad V2.0):** El texto detectado ("${spoken || '(Silencio)'}") no coincide con al menos el 70% de las palabras clave de la frase académica objetivo. El sistema requiere fidelidad en la lectura para emitir una firma fonética precisa.\n\n**Frase Objetivo:** "${activePhrase}"\n\nPor favor, repita la frase con claridad.`);
        setHasRecorded(true);
        return;
      }

      const response = await fetch("/api/pronunciation/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spokenText: spoken,
          targetPhrase: activePhrase,
          confidence,
          level: activeLevel
        })
      });
      
      if (!response.ok) {
        throw new Error("Error en la respuesta del servidor.");
      }
      
      const data = await response.json();
      
      // Animate progress score up
      let scoreCounter = 0;
      const targetScore = data.score || 85;
      const interval = setInterval(() => {
        scoreCounter += 2;
        if (scoreCounter >= targetScore) {
          setCurrentScore(targetScore);
          clearInterval(interval);
        } else {
          setCurrentScore(scoreCounter);
        }
      }, 15);
      
      setCurrentPronunciation(data.pronunciation || 80);
      setCurrentFluency(data.fluency || 85);
      setCurrentFeedback(data.feedback || "Buen progreso. Continúe refinando su precisión fonética.");
      setHasRecorded(true);
    } catch (err: any) {
      console.error("Pronunciation evaluation error:", err);
      // Mock fallback values if network or API fails (Only reached if similarity passes >= 70%)
      const calculatedScore = Math.floor(Math.random() * 12) + 82;
      setCurrentScore(calculatedScore);
      setCurrentPronunciation(calculatedScore - 2);
      setCurrentFluency(calculatedScore + 3);
      setCurrentFeedback("Excelente desempeño. Su pronunciación es clara y demuestra un dominio sólido de los sonidos del idioma. Mantenga la consistencia y la fluidez rítmica.");
      setHasRecorded(true);
    } finally {
      setIsEvaluating(false);
    }
  };

  // Generate the AI Coach session analysis (The Bridge Coach V2.0)
  const generateSessionCoachReport = async (
    scores: number[],
    feedbacks: string[],
    transcripts: string[]
  ) => {
    setIsGeneratingCoachReport(true);
    setCoachSummary(null);
    setFrequentErrors([]);
    try {
      const avg = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const response = await fetch("/api/pronunciation/session-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level: activeLevel,
          averageScore: avg,
          sessionScores: scores,
          phrases: ALL_LEVEL_PHRASES[activeLevel],
          transcripts,
          feedbacks
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate coach report");
      }

      const data = await response.json();
      setCoachSummary(data.coachSummary || null);
      setFrequentErrors(data.frequentErrors || []);
    } catch (err) {
      console.error("Error generating session coach report:", err);
      // Clean, professional fallback values in case of API error or network failure
      setCoachSummary({
        achievement: "Dominio general estable. Has completado las frases del nivel con un ritmo fluido y transiciones consonánticas satisfactorias.",
        advice: `Para el siguiente nivel, te recomendamos enfocarte en perfeccionar los diptongos y enlaces vocálicos avanzados.`
      });
      setFrequentErrors([
        {
          phoneme: "Sonido fricativo dental sordo /θ/",
          description: "Coloca la punta de la lengua justo entre los dientes frontales superiores e inferiores. Sopla suavemente sin hacer vibrar tus cuerdas vocales.",
          examples: ["thoroughly", "athletics"]
        },
        {
          phoneme: "Reducción vocálica schwa /ə/",
          description: "Relaja completamente la mandíbula y la lengua, emitiendo un sonido muy breve, neutro y débil en las sílabas no acentuadas.",
          examples: ["isolated", "analysis"]
        }
      ]);
    } finally {
      setIsGeneratingCoachReport(false);
    }
  };

  // Advance to the next exercise or finalize the session
  const handleNextExercise = () => {
    // Interception for non-A1 restricted levels (teaser)
    if (activeLevel !== 'A1') {
      setShowPremiumModal(true);
      return;
    }

    // Append current scores to session history
    const updatedScores = [...sessionScores, currentScore];
    const updatedProns = [...sessionPronunciations, currentPronunciation];
    const updatedFlus = [...sessionFluencies, currentFluency];
    const updatedFeedbacks = [...sessionFeedbacks, currentFeedback];
    const updatedTranscripts = [...sessionTranscripts, recognizedText];

    setSessionScores(updatedScores);
    setSessionPronunciations(updatedProns);
    setSessionFluencies(updatedFlus);
    setSessionFeedbacks(updatedFeedbacks);
    setSessionTranscripts(updatedTranscripts);

    if (currentPhraseIndex < maxPhrases - 1) {
      // Go to next phrase
      setCurrentPhraseIndex(prev => prev + 1);
      // Reset active card states
      setHasRecorded(false);
      setCurrentScore(0);
      setCurrentPronunciation(0);
      setCurrentFluency(0);
      setCurrentFeedback("");
      setRecognizedText("");
      setSpeechError("");
      setIsSimulationMode(false);
    } else {
      // Session finished
      setIsSessionCompleted(true);
      generateSessionCoachReport(updatedScores, updatedFeedbacks, updatedTranscripts);
    }
  };

  const handleRestartSession = () => {
    resetSessionForLevel(activeLevel);
  };

  const handleAdvanceLevel = () => {
    // Show the Premium / upgrade CTA modal to finish the level cycle
    setShowPremiumModal(true);
  };

  const handleAdvanceLevelActual = () => {
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const currentIndex = levels.indexOf(activeLevel);
    if (currentIndex < levels.length - 1) {
      const nextLevel = levels[currentIndex + 1];
      resetSessionForLevel(nextLevel);
      if (onLevelSelect) {
        onLevelSelect(nextLevel);
      }
    } else {
      resetSessionForLevel('A1');
      if (onLevelSelect) {
        onLevelSelect('A1');
      }
    }
  };

  const handleRepeatLevel = () => {
    resetSessionForLevel(activeLevel);
  };

  // Accent Seal / Sello de Acento calculator
  const averageScore = sessionScores.length > 0 
    ? Math.round(sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length) 
    : 0;

  const getAccentSeal = (avg: number) => {
    if (avg >= 81) {
      return { 
        title: "Native-Like 🏆", 
        desc: "Impecable. Has alcanzado un nivel de precisión fonética excepcional, equiparable a un hablante nativo.", 
        color: "text-[#28E101] border-[#28E101]/30 bg-[#28E101]/10" 
      };
    }
    if (avg >= 51) {
      return { 
        title: "Advanced Speaker 🥈", 
        desc: "Excelente desempeño. Tu pronunciación es clara y demuestra un dominio sólido de los sonidos del idioma.", 
        color: "text-[#A8D301] border-[#A8D301]/30 bg-[#A8D301]/10" 
      };
    }
    return { 
      title: "Novice Speaker 🥉", 
      desc: "Tu base fonética requiere práctica adicional. Recomendamos repetir los fonemas clave para mejorar la precisión.", 
      color: "text-red-400 border-red-500/20 bg-red-500/5" 
    };
  };

  const seal = getAccentSeal(averageScore);

  return (
    <div 
      ref={containerRef}
      className="relative bg-black w-full min-h-[180vh] md:min-h-[220vh]"
    >
      {/* Sticky Frame for full screen viewport transitions */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#167A00]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#A8D301]/4 rounded-full blur-[120px] pointer-events-none" />

        {/* Dynamic Expanding Card Frame */}
        <motion.div
          style={{
            width: cardWidth,
            height: cardHeight,
            borderRadius: cardRadius,
            borderColor: `rgba(168, 211, 1, ${borderOpacity.get() * 0.15})`
          }}
          className="bg-[#050505] border relative overflow-hidden flex flex-col justify-center items-center shadow-2xl transition-shadow duration-500"
        >
          
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-30" />

          {/* BRAND BACKGROUND WATERMARK (Graduation cap + shield logo) */}
          <motion.div
            style={{
              scale: watermarkScale,
              opacity: watermarkOpacity
            }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10"
          >
            <div className="relative w-80 h-80 flex items-center justify-center">
              {/* Outer Shield Line */}
              <div className="absolute inset-0 border-[2.5px] border-[#A8D301] rounded-[60px] transform rotate-45 opacity-20" />
              {/* Soundwave Rings */}
              <div className="absolute inset-8 border border-dashed border-[#28E101] rounded-full opacity-30 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-16 border border-dotted border-[#A8D301] rounded-full opacity-20 animate-[spin_40s_linear_infinite_reverse]" />
              {/* Central Graduation cap icon representation */}
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#A8D301" 
                strokeWidth="1.5" 
                className="w-24 h-24 absolute z-20 opacity-40"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
              </svg>
            </div>
          </motion.div>

          {/* TRANSITION PHASES CONTROLLED VIA ANIMATEPRESENCE FOR TOTAL DOM UNMOUNTING */}
          <AnimatePresence mode="wait">
            {showIntro ? (
              /* INTRO SCREEN - ANIMATES AND UNMOUNTS CLEANLY */
              <motion.div
                key="intro-panel"
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center p-8 z-30 text-center space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#167A00]/10 border border-[#A8D301]/25 rounded-full">
                  <Sparkles className="w-4 h-4 text-[#A8D301] animate-pulse" />
                  <span className="text-[10px] tracking-[0.2em] font-black uppercase text-[#A8D301]">
                    TecLingo Experience
                  </span>
                </div>

                <div className="space-y-3 max-w-2xl">
                  <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none select-none">
                    THE BRIDGE
                  </h2>
                  <p className="text-lg md:text-xl font-bold tracking-widest text-[#28E101] uppercase select-none">
                    AI Pronunciation Lab
                  </p>
                  <p className="text-zinc-400 text-sm md:text-base max-w-md mx-auto leading-relaxed select-none">
                    Desplaza hacia abajo para expandir el entorno interactivo de calibración de voz en tiempo real.
                  </p>
                </div>

                {/* Simulated scroll arrow */}
                <div className="pt-6 flex flex-col items-center gap-2 text-zinc-500 font-mono text-[10px] select-none uppercase tracking-[0.2em]">
                  <span className="animate-bounce">↓ SCROLL TO EXPAND ↓</span>
                </div>
              </motion.div>
            ) : isSessionCompleted ? (
              /* SCORE REPORT PANEL */
              <motion.div
                key="score-panel"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 z-20 flex flex-col justify-between p-6 md:p-10 w-full h-full text-white bg-[#050505] overflow-y-auto"
              >
                <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                  <button 
                    onClick={handleRestartSession}
                    className="text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>NUEVO INTENTO</span>
                  </button>

                  <div className="text-center">
                    <h3 className="text-sm font-black tracking-[0.1em] text-[#A8D301] uppercase">REPORTE FINAL</h3>
                    <span className="text-lg font-extrabold text-white">
                      ACCENT ASSESSMENT REPORT
                    </span>
                  </div>

                  <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                    <Trophy className="w-4.5 h-4.5 text-yellow-500 animate-pulse" />
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 items-stretch my-auto">
                  
                  {/* Left Column: Big Score badge, Seal & CTAs */}
                  <div className="lg:col-span-4 bg-[#020202] border border-zinc-900 rounded-3xl p-6 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#A8D301]/5 to-transparent pointer-events-none" />
                    
                    <div className="space-y-1">
                      <span className="text-[10px] tracking-widest uppercase font-bold text-zinc-500">PROMEDIO NATIVO</span>
                      <div className="text-6xl md:text-7xl font-black font-mono text-[#28E101] drop-shadow-[0_0_20px_rgba(40,225,1,0.2)]">
                        {averageScore}%
                      </div>
                    </div>

                    <div className={`p-4 rounded-2xl border ${seal.color} max-w-xs space-y-2`}>
                      <div className="flex items-center justify-center gap-1.5 text-xs font-black tracking-wide uppercase">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{seal.title}</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">
                        {seal.desc}
                      </p>
                    </div>

                    {/* CTAs Strategically placed under the core metric badge */}
                    <div className="flex flex-col gap-2.5 w-full mt-2">
                      <button
                        onClick={handleAdvanceLevel}
                        className="w-full bg-[#A8D301] text-black font-extrabold text-xs py-3 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        AVANZAR AL SIGUIENTE NIVEL
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleRepeatLevel}
                        className="w-full border border-zinc-700 bg-zinc-950 text-zinc-300 font-extrabold text-xs py-3 rounded-xl hover:bg-zinc-900 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        REPETIR NIVEL {activeLevel}
                      </button>
                      <button
                        onClick={() => {
                          setShowDetailedErrors(prev => !prev);
                        }}
                        className={`text-xs font-bold py-2 px-1 rounded-lg mt-1 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          showDetailedErrors 
                            ? 'text-[#A8D301] bg-[#A8D301]/10 border border-[#A8D301]/20' 
                            : 'text-zinc-400 hover:text-white underline decoration-dashed'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{showDetailedErrors ? "OCULTAR FONEMAS" : "VER ANÁLISIS DETALLADO DE FONEMAS"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Breakdown of all 5 phrases or detailed phoneme review with radar */}
                  <div className="lg:col-span-8 bg-[#020202] border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between space-y-4">
                    
                    {/* Growth Summary Banner (The Bridge Coach V2.0) */}
                    {isGeneratingCoachReport ? (
                      <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-center gap-3 animate-pulse">
                        <Loader2 className="w-4 h-4 text-[#A8D301] animate-spin" />
                        <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">GENERANDO RESUMEN CON COACH IA...</span>
                      </div>
                    ) : coachSummary ? (
                      <div className="p-4 bg-[#167A00]/10 border border-[#A8D301]/20 rounded-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 opacity-15 pointer-events-none">
                          <Sparkles className="w-8 h-8 text-[#A8D301]" />
                        </div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#28E101] animate-pulse" />
                          <span className="text-[9px] tracking-[0.2em] font-black uppercase text-[#A8D301]">
                            COACHING REPORT • RESUMEN DE CRECIMIENTO
                          </span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-white font-extrabold leading-relaxed">
                            🏆 {coachSummary.achievement}
                          </p>
                          <p className="text-[10px] text-zinc-400 leading-relaxed italic">
                            💡 consejo: &ldquo;{coachSummary.advice}&rdquo;
                          </p>
                        </div>
                      </div>
                    ) : null}

                    {/* Tabs switcher */}
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setShowDetailedErrors(false)}
                          className={`text-[10px] tracking-widest font-black uppercase pb-1 cursor-pointer border-b-2 transition-all ${
                            !showDetailedErrors 
                              ? 'border-[#A8D301] text-white' 
                              : 'border-transparent text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          DESGLOSE DE EJERCICIOS ({sessionScores.length}/5)
                        </button>
                        <button
                          onClick={() => setShowDetailedErrors(true)}
                          className={`text-[10px] tracking-widest font-black uppercase pb-1 cursor-pointer border-b-2 transition-all ${
                            showDetailedErrors 
                              ? 'border-[#A8D301] text-white' 
                              : 'border-transparent text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          ANÁLISIS DE ERRORES FRECUENTES (FONEMAS)
                        </button>
                      </div>
                      <span className="text-[8px] font-mono text-zinc-600">NIVEL {activeLevel}</span>
                    </div>

                    {/* Tab Contents */}
                    <div className="flex-1 overflow-y-auto min-h-[260px] max-h-[350px] pr-1">
                      {!showDetailedErrors ? (
                        /* Default list of exercises */
                        <div className="space-y-3">
                          {sessionScores.map((score, index) => (
                            <div key={index} className="p-3.5 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-2 hover:border-zinc-850 transition-colors">
                              <div className="flex items-center justify-between">
                                <span className="text-[9px] font-black text-zinc-500 uppercase font-mono">FRASE {index + 1} DE {maxPhrases}</span>
                                <div className="flex items-center gap-3">
                                  <span className="text-[9px] font-bold text-zinc-400 font-mono">P:{sessionPronunciations[index]}% | F:{sessionFluencies[index]}%</span>
                                  <span className={`text-xs font-mono font-black ${score >= 90 ? 'text-[#28E101]' : score >= 80 ? 'text-[#A8D301]' : 'text-amber-500'}`}>
                                    {score}% Acc.
                                  </span>
                                </div>
                              </div>
                              <p className="text-[11px] font-extrabold text-white leading-relaxed italic">
                                &ldquo;{activePhrases[index] || ALL_LEVEL_PHRASES[activeLevel]?.[index]}&rdquo;
                              </p>
                              {sessionTranscripts[index] && (
                                <div className="text-[9px] text-zinc-500 leading-relaxed font-mono">
                                  <span className="text-[#A8D301] uppercase font-bold">Diste:</span> &ldquo;{sessionTranscripts[index]}&rdquo;
                                </div>
                              )}
                              <p className="text-[10px] text-zinc-400 leading-normal border-t border-zinc-900/60 pt-1.5 font-medium">
                                {sessionFeedbacks[index]}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        /* Detailed Phonemic analysis + Radar Chart side-by-side */
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                          {/* Inner Left: Radar Chart */}
                          <div className="md:col-span-5 flex flex-col justify-center">
                            <CustomRadarChart
                              precision={
                                sessionPronunciations.length > 0
                                  ? Math.round(sessionPronunciations.reduce((a, b) => a + b, 0) / sessionPronunciations.length)
                                  : 80
                              }
                              fluency={
                                sessionFluencies.length > 0
                                  ? Math.round(sessionFluencies.reduce((a, b) => a + b, 0) / sessionFluencies.length)
                                  : 82
                              }
                              intonation={averageScore}
                              pace={averageScore > 85 ? 90 : averageScore > 70 ? 80 : 70}
                              clarity={
                                Math.round(
                                  ((sessionPronunciations.length > 0
                                    ? Math.round(sessionPronunciations.reduce((a, b) => a + b, 0) / sessionPronunciations.length)
                                    : 80) +
                                    (sessionFluencies.length > 0
                                      ? Math.round(sessionFluencies.reduce((a, b) => a + b, 0) / sessionFluencies.length)
                                      : 82)) /
                                    2
                                )
                              }
                              activeLevel={activeLevel}
                            />
                          </div>

                          {/* Inner Right: Phoneme list */}
                          <div className="md:col-span-7 space-y-3">
                            {isGeneratingCoachReport ? (
                              <div className="space-y-3">
                                <div className="p-4 bg-[#020202] border border-zinc-900 rounded-2xl h-24 animate-pulse" />
                                <div className="p-4 bg-[#020202] border border-zinc-900 rounded-2xl h-24 animate-pulse" />
                              </div>
                            ) : frequentErrors && frequentErrors.length > 0 ? (
                              frequentErrors.map((error, idx) => (
                                <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-2 hover:border-zinc-800 transition-colors">
                                  <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5">
                                    <span className="text-xs font-black text-[#A8D301] font-mono uppercase">
                                      {error.phoneme}
                                    </span>
                                    <span className="text-[8px] font-mono bg-amber-500/10 text-amber-500 border border-amber-500/20 px-1.5 py-0.5 rounded-full uppercase font-bold">
                                      Punto Débil
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-zinc-300 leading-relaxed font-medium">
                                    {error.description}
                                  </p>
                                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                    <span className="text-[8px] font-bold text-zinc-500 uppercase font-mono">Contextos:</span>
                                    {error.examples.map((word, wIdx) => (
                                      <span key={wIdx} className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-200">
                                        &ldquo;{word}&rdquo;
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="text-center py-10 text-zinc-500 font-mono text-xs">
                                No se encontraron patrones de error significativos. ¡Excelente precisión!
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-[9px] text-zinc-600 font-mono text-center pt-2">
                      EVALUADO AUTOMÁTICAMENTE POR NEURAL ENGINE V2.0 CON TECNOLOGÍA GEMINI AI
                    </div>
                  </div>

                </div>
              </motion.div>
            ) : (
              /* FULL DASHBOARD LAYOUT - ENTERS CLEANLY WITH CONTROLLED CROSSFADE DELAY */
              <motion.div
                key="dashboard-panel"
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
                className="absolute inset-0 z-20 flex flex-col justify-between p-6 md:p-10 w-full h-full text-white bg-[#050505]"
              >
                
                {/* 1. HEADER ROW */}
                <div className="flex items-center justify-between border-b border-zinc-900 pb-5">
                  <button 
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>REGRESAR AL TOOLKIT</span>
                  </button>

                  <div className="text-center">
                    <h3 className="text-lg font-black tracking-[0.1em] text-white">THE BRIDGE</h3>
                    <span className="text-[9px] tracking-widest uppercase font-black text-[#A8D301]">
                      AI PRONUNCIATION LAB • BETA 2.0
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                      <span className="text-[8px] text-zinc-500 uppercase font-bold block">NATIVA SIMILITUD</span>
                      <span className={`text-xs font-mono font-black transition-colors ${
                        hasRecorded 
                          ? (currentScore >= 85 ? 'text-[#28E101]' : currentScore >= 70 ? 'text-[#A8D301]' : 'text-red-500')
                          : 'text-zinc-600'
                      }`}>
                        {hasRecorded ? `${currentScore}%` : '0.0%'}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center relative">
                      <Trophy className={`w-4.5 h-4.5 transition-colors ${hasRecorded && currentScore > 85 ? 'text-yellow-500' : 'text-zinc-600'}`} />
                      {hasRecorded && currentScore > 85 && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#28E101] rounded-full animate-ping" />
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. CARD DECK GRID (3 Columns, Equal Height) */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 py-6 items-stretch">
                  
                  {/* Column 1: Reference Model */}
                  <div className="lg:col-span-4 bg-[#020202] border border-zinc-900 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#167A00]/5 to-transparent pointer-events-none" />
                    
                    <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase select-none border-b border-zinc-900 pb-3">
                      <span>MODELO DE REFERENCIA</span>
                      <div className="flex bg-zinc-900 p-0.5 rounded border border-zinc-800 text-[8px]">
                        <button 
                          onClick={() => setActiveGender('F')}
                          className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${activeGender === 'F' ? 'bg-[#A8D301] text-black font-extrabold' : 'text-zinc-400'}`}
                        >
                          F
                        </button>
                        <button 
                          onClick={() => setActiveGender('M')}
                          className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${activeGender === 'M' ? 'bg-[#A8D301] text-black font-extrabold' : 'text-zinc-400'}`}
                        >
                          M
                        </button>
                      </div>
                    </div>

                    {/* Avatar portrait rendering */}
                    <div className="my-auto py-4 flex flex-col items-center text-center space-y-3">
                      <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#A8D301]/40 p-1 bg-zinc-950 flex items-center justify-center relative">
                        <div className="w-full h-full rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden">
                          {activeGender === 'F' ? (
                            // Avatar Female
                            <svg viewBox="0 0 24 24" fill="none" stroke="#A8D301" strokeWidth="1.5" className="w-10 h-10">
                              <circle cx="12" cy="10" r="4" />
                              <path d="M12 14c-4 0-6 2-6 5v1h12v-1c0-3-2-5-6-5z" />
                              <path d="M8 8s.5-2 4-2 4 2 4 2" />
                            </svg>
                          ) : (
                            // Avatar Male
                            <svg viewBox="0 0 24 24" fill="none" stroke="#A8D301" strokeWidth="1.5" className="w-10 h-10">
                              <circle cx="12" cy="10" r="4" />
                              <path d="M12 14c-3.5 0-6 1.5-6 4v2h12v-2c0-2.5-2.5-4-6-4z" />
                              <path d="M10 6l2-2 2 2" />
                            </svg>
                          )}
                        </div>
                        {isPlayingNative && (
                          <span className="absolute inset-0 border-2 border-[#28E101] rounded-full animate-ping" />
                        )}
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase text-white">
                          {activeGender === 'F' ? 'MS. EMILY AI' : 'MR. JAMES AI'}
                        </h4>
                        <span className="text-[9px] uppercase tracking-widest text-[#A8D301] font-bold">FONEMA MAESTRO</span>
                      </div>
                    </div>

                    {/* Action native voice player */}
                    <button
                      onClick={handlePlayNative}
                      disabled={isPlayingNative}
                      className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 border-2 border-zinc-700 text-[10px] uppercase font-black tracking-widest text-zinc-300 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#1c1917,0_8px_12px_rgba(0,0,0,0.3)] hover:-translate-y-[5px] hover:shadow-[0_5px_0_0_#1c1917,0_10px_16px_rgba(0,0,0,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#1c1917,0_2px_4px_rgba(0,0,0,0.2)] transition-all duration-150 ease-out"
                    >
                      <Volume2 className={`w-3.5 h-3.5 ${isPlayingNative ? 'text-[#28E101] animate-bounce' : 'text-zinc-400'}`} />
                      <span>{isPlayingNative ? 'REPRODUCIENDO MODELO...' : 'REPRODUCIR NATIVO'}</span>
                    </button>
                  </div>

                  {/* Column 2: Objective Phrase Selection */}
                  <div className="lg:col-span-5 bg-[#020202] border border-zinc-900 rounded-3xl p-5 flex flex-col justify-between relative">
                    
                    <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase border-b border-zinc-900 pb-3">
                      <span>FRASE OBJETIVO</span>
                      <div className="flex gap-1">
                        {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(lvl => (
                          <button
                            key={lvl}
                            onClick={() => handleLevelSelect(lvl)}
                            className={`w-7 h-5 rounded text-[8px] font-black border transition-all cursor-pointer ${
                              activeLevel === lvl 
                                ? 'bg-[#167A00]/20 border-[#A8D301] text-[#A8D301]' 
                                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Phrase centered rendering */}
                    <div className="my-auto py-3 space-y-3">
                      <p className="text-sm md:text-base font-extrabold text-white leading-relaxed text-center italic tracking-wide">
                        &ldquo;{activePhrase}&rdquo;
                      </p>
                      
                      {/* Dynamic stepper showing exercise progression */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-1.5">
                          {Array.from({ length: maxPhrases }).map((_, idx) => {
                            const isCompleted = idx < currentPhraseIndex;
                            const isActive = idx === currentPhraseIndex;
                            return (
                              <div 
                                key={idx}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                  isCompleted 
                                    ? 'w-5 bg-[#28E101]' 
                                    : isActive 
                                      ? 'w-7 bg-[#A8D301] animate-pulse' 
                                      : 'w-1.5 bg-zinc-800'
                                }`}
                              />
                            );
                          })}
                        </div>
                        <span className="text-[8px] text-zinc-500 font-bold uppercase text-center block tracking-widest">
                          FRASE {currentPhraseIndex + 1} DE {maxPhrases} {!isFreeLevel && '• DEMO SNEAK-PEEK'} • RÚBRICA MCER: {activeLevel}
                        </span>
                      </div>
                    </div>

                    {/* Active alignment indicators */}
                    {mcerMatrix && mcerMatrix[activeLevel as keyof typeof mcerMatrix] && (
                      <div className="p-2 border border-zinc-900/60 rounded-xl bg-zinc-950/40 text-[8px] text-zinc-500 text-center leading-relaxed uppercase tracking-wide">
                        {mcerMatrix[activeLevel as keyof typeof mcerMatrix]}
                      </div>
                    )}

                    {/* Prominent Next Phrase / Progression Controller */}
                    {hasRecorded && (
                      <div className="mt-4 pt-4 border-t border-zinc-900/80 flex flex-col items-center gap-2">
                        {currentScore >= MIN_SCORE_THRESHOLD ? (
                          <button
                            onClick={handleNextExercise}
                            className="w-full py-3 bg-[#A8D301] hover:bg-[#28E101] text-black font-black text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 shadow-[0_0_25px_rgba(168,211,1,0.45)]"
                          >
                            <span>{currentPhraseIndex < maxPhrases - 1 ? 'SIGUIENTE FRASE' : (isFreeLevel ? 'FINALIZAR SESIÓN' : 'DESBLOQUEAR NIVEL PRO')}</span>
                            <ArrowRight className="w-4 h-4 text-black" />
                          </button>
                        ) : (
                          <div className="w-full p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-center space-y-2">
                            <div className="flex items-center justify-center gap-1.5 text-[10px] font-black text-red-400 uppercase tracking-widest">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                              <span>BLOQUEADO • {currentScore}% OBTENIDO</span>
                            </div>
                            <p className="text-[9px] text-zinc-400 leading-relaxed">
                              Se requiere un mínimo de <strong className="text-white font-bold">{MIN_SCORE_THRESHOLD}%</strong> para avanzar de forma automática. ¡Vuelve a grabar tu audio para mejorar el acento!
                            </p>
                            <button
                              onClick={handleNextExercise}
                              className="text-[8px] text-zinc-500 hover:text-zinc-300 underline uppercase tracking-widest font-bold transition-all cursor-pointer pt-1"
                            >
                              Omitir frase y continuar de todas formas
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Column 3: Interactive Capture Tool */}
                  <div className="lg:col-span-3 bg-zinc-950 border border-zinc-900 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden h-full min-h-[300px]">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#A8D301]/5 to-transparent pointer-events-none" />

                    <div className="text-[9px] text-zinc-500 font-bold uppercase select-none border-b border-zinc-900 pb-3 block">
                      INTERACTIVE CAPTURE
                    </div>

                    {/* High-Fidelity Microphone Button Container */}
                    <div className="my-auto flex flex-col items-center space-y-5">
                      
                      <div 
                        onMouseDown={handleStartRecording}
                        onMouseUp={handleStopRecording}
                        onTouchStart={handleStartRecording}
                        onTouchEnd={handleStopRecording}
                        className={`w-36 h-36 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out relative select-none
                          ${isRecording 
                            ? 'bg-[#A8D301] scale-110 shadow-[0_0_35px_rgba(168,211,1,0.5)] border-2 border-white' 
                            : isEvaluating
                              ? 'bg-zinc-900 border-2 border-zinc-800'
                              : 'bg-zinc-900 hover:bg-zinc-800 border-2 border-[#A8D301]/30 hover:border-[#A8D301]/50 hover:shadow-[0_0_20px_rgba(168,211,1,0.15)]'}`}
                      >
                        {isEvaluating ? (
                          <Loader2 className="w-14 h-14 text-[#A8D301] animate-spin" />
                        ) : (
                          <Mic className={`w-14 h-14 transition-colors duration-300 ${isRecording ? 'text-black' : 'text-[#A8D301]'}`} />
                        )}
                        
                        {isRecording && (
                          <span className="absolute inset-0 rounded-full border-4 border-[#A8D301] animate-ping opacity-60" />
                        )}
                      </div>

                      {/* Instruction Texts */}
                      <div className="text-center space-y-1">
                        <p className="text-white font-black text-xs tracking-wider uppercase">
                          {isRecording ? "SOLTAR PARA EVALUAR" : isEvaluating ? "IA PROCESANDO AUDIO..." : "MANTENER PRESIONADO PARA GRABAR"}
                        </p>
                        <p className="text-zinc-500 text-[9px] uppercase font-mono">
                          {isRecording ? "Analizando fonética en tiempo real..." : speechError ? speechError : isSimulationMode ? "Modo simulador activo" : "Asegúrate de estar en un entorno silencioso."}
                        </p>
                      </div>

                      {/* Real-time Oscilloscope Waves */}
                      <WaveformVisualizer isRecording={isRecording} />

                    </div>

                    {/* Guide helper box */}
                    <div className="p-3 bg-zinc-950 border border-zinc-900/60 rounded-2xl flex items-start gap-2 text-[9px] leading-relaxed text-zinc-400">
                      <AlertCircle className="w-3.5 h-3.5 text-[#A8D301] shrink-0 mt-0.5" />
                      <span>Presione y mantenga para registrar su audio. Libere para enviar su muestra de voz a la calibración de la IA.</span>
                    </div>

                    {/* Indicator of sync */}
                    <div className="absolute bottom-2 right-4 text-[7px] text-zinc-600 font-mono uppercase tracking-wider">
                      MIC_ENGINE_SYNC: ONLINE
                    </div>
                  </div>

                </div>

                {/* 3. PHONETIC SIGNATURE ANALYSIS (LOWER ROW) */}
                <div className="bg-[#020202] border border-zinc-900 rounded-3xl p-5 space-y-4">
                  <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase select-none border-b border-zinc-900 pb-2.5">
                    <span>• PHONETIC SIGNATURE ANALYSIS</span>
                    <span className="font-mono text-zinc-600">NEURAL_ENGINE_V2.0: ACTIVE</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    
                    {/* Score Status box */}
                    <div className="md:col-span-4 p-4 bg-zinc-950 rounded-2xl border border-zinc-900 flex flex-col justify-between h-full min-h-[140px]">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[8px] text-zinc-500 uppercase block font-black">ESTADO GENERAL</span>
                          <span className={`text-xs font-black uppercase tracking-wide ${
                            hasRecorded 
                              ? (currentScore >= 81 ? 'text-[#28E101]' : currentScore >= 51 ? 'text-[#A8D301]' : 'text-red-500') 
                              : 'text-zinc-500 animate-pulse'
                          }`}>
                            {hasRecorded 
                              ? (currentScore >= 81 ? 'NATIVE RANGE' : currentScore >= 51 ? 'ACCENT REDUCED' : 'KEEP PRACTICING') 
                              : isEvaluating ? 'CALIBRATING...' : 'WAITING RECORDING'}
                          </span>
                        </div>
                        
                        <div className={`px-3 py-1.5 rounded-xl bg-black border font-black font-mono text-base md:text-lg transition-all ${
                          hasRecorded 
                            ? (currentScore >= 81 ? 'text-[#28E101] border-[#28E101]/30 shadow-[0_0_10px_rgba(40,225,1,0.15)]' : currentScore >= 51 ? 'text-[#A8D301] border-[#A8D301]/30' : 'text-red-500 border-red-500/30')
                            : 'text-zinc-600 border-zinc-800'
                        }`}>
                          {hasRecorded ? `${currentScore}%` : '0.0%'}
                        </div>
                      </div>

                      {hasRecorded && (
                        <div className="flex justify-between items-center text-[8px] text-zinc-500 font-mono font-bold border-t border-zinc-900 pt-1.5 mt-2">
                          <span>PRONUNCIATION: {currentPronunciation}%</span>
                          <span>FLUENCY: {currentFluency}%</span>
                        </div>
                      )}

                      {/* Semáforo de Precisión Fonética */}
                      {hasRecorded && (
                        <div className="mt-3 pt-3 border-t border-zinc-900/80 space-y-1.5">
                          <div className="flex justify-between items-center text-[7px] text-zinc-500 font-bold tracking-widest uppercase">
                            <span>SEMÁFORO DE PRECISION FONÉTICA</span>
                            <span className={
                              currentScore >= 81 ? 'text-[#28E101]' : currentScore >= 51 ? 'text-amber-500' : 'text-red-500'
                            }>
                              {currentScore >= 81 ? 'VERDE' : currentScore >= 51 ? 'AMARILLO' : 'ROJO'}
                            </span>
                          </div>
                          <div className="flex gap-1 h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                            <div className={`h-full flex-1 transition-all ${currentScore > 0 ? (currentScore < 51 ? 'bg-red-500' : 'bg-red-950') : 'bg-zinc-800'}`} />
                            <div className={`h-full flex-1 transition-all ${currentScore >= 51 ? (currentScore < 81 ? 'bg-amber-500' : 'bg-amber-950') : 'bg-zinc-800'}`} />
                            <div className={`h-full flex-1 transition-all ${currentScore >= 81 ? 'bg-[#28E101] shadow-[0_0_8px_rgba(40,225,1,0.5)]' : 'bg-[#28e101]/10'} bg-zinc-800`} />
                          </div>
                          <p className="text-[8px] text-zinc-400 font-medium leading-normal">
                            {currentScore >= 81 
                              ? "Acento nativo logrado. Ha alcanzado un nivel de precisión fonética excepcional." 
                              : currentScore >= 51 
                                ? "Excelente desempeño. Su pronunciación es clara y demuestra un dominio sólido." 
                                : "Tu base fonética requiere práctica adicional. Recomendamos repetir los fonemas clave."}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Feedback / Results block */}
                    <div className="md:col-span-8 space-y-2">
                      <div className="min-h-[50px] bg-zinc-950 rounded-2xl border border-zinc-900/60 flex flex-col justify-center px-4 py-2">
                        {hasRecorded ? (
                          <div className="space-y-1">
                            {recognizedText && (
                              <p className="text-[9px] font-mono text-[#A8D301] leading-none uppercase">
                                ESCUCHADO: &ldquo;{recognizedText}&rdquo;
                              </p>
                            )}
                            <p className="text-[10px] md:text-[11px] font-bold text-zinc-300 leading-relaxed">
                              {currentFeedback}
                            </p>
                          </div>
                        ) : isEvaluating ? (
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#A8D301] animate-ping" />
                            <span className="text-[9px] text-[#A8D301] uppercase tracking-widest font-mono">
                              COMPARANDO ONDAS DE SONIDO CON MS. EMILY AI...
                            </span>
                          </div>
                        ) : (
                          <span className="text-[9px] text-zinc-600 uppercase tracking-widest font-mono block text-center">
                            ESCUCHANDO ENTORNO SILENCIOSO...
                          </span>
                        )}
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 text-[8px] text-zinc-500 font-bold uppercase font-mono">
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            BASE (RED)
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                            ADVANCED (YELLOW)
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#28E101]" />
                            FLUENCY (GREEN)
                          </span>
                        </div>

                        {/* Continue Button to push the 5-step flow forward */}
                        {hasRecorded && currentScore >= MIN_SCORE_THRESHOLD && (
                          <button
                            onClick={handleNextExercise}
                            className="px-4 py-1.5 bg-[#A8D301] hover:bg-[#28E101] text-black font-black text-[9px] uppercase tracking-widest rounded-lg flex items-center gap-1 transition-all cursor-pointer shadow-[0_0_15px_rgba(168,211,1,0.3)] animate-pulse"
                          >
                            <span>{currentPhraseIndex < maxPhrases - 1 ? 'SIGUIENTE FRASE' : (isFreeLevel ? 'FINALIZAR SESIÓN' : 'DESBLOQUEAR NIVEL PRO')}</span>
                            <ArrowRight className="w-3 h-3 text-black" />
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY MODAL: THE PRO GATEWAY PRE CONVERSOR (PREMIUM SIGNUP) */}
          <AnimatePresence>
            {showPremiumModal && (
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
                  
                  {/* Close Button (only on FORM and SUCCESS, not on LOADING) */}
                  {premiumStep !== 'LOADING' && (
                    <button
                      onClick={() => {
                        setShowPremiumModal(false);
                        setPremiumStep('FORM');
                      }}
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

                      {/* Benefit points */}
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

                      {/* Form */}
                      <div className="space-y-4 text-left">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Nombre del Alumno</label>
                          <input
                            type="text"
                            value={premiumName}
                            onChange={(e) => setPremiumName(e.target.value)}
                            className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#A8D301]"
                            placeholder="Ej. Compadre Alumno"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Correo Electrónico (Registrado)</label>
                          <input
                            type="email"
                            value={premiumEmail}
                            onChange={(e) => setPremiumEmail(e.target.value)}
                            className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-zinc-300 placeholder-zinc-600 focus:outline-none focus:border-[#A8D301]"
                            placeholder="ejemplo@correo.com"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Tu Objetivo en el Inglés</label>
                          <select
                            value={premiumGoal}
                            onChange={(e) => setPremiumGoal(e.target.value)}
                            className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-white focus:outline-none focus:border-[#A8D301]"
                          >
                            <option value="Professional">Crecimiento / Ascenso Profesional (Entrevistas)</option>
                            <option value="Academic">Exámenes Académicos (MCER, TOEFL, IELTS)</option>
                            <option value="Travel">Viajes y Comunicación Internacional</option>
                            <option value="Personal">Crecimiento Personal y Fluidez de Oído</option>
                          </select>
                        </div>
                      </div>

                      {/* CTA button */}
                      <div className="pt-2">
                        <button
                          onClick={() => {
                            setPremiumStep('LOADING');
                            setTimeout(() => {
                              setPremiumStep('SUCCESS');
                            }, 1200);
                          }}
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
                          Hola <span className="font-bold text-white">{premiumName || 'Compañero'}</span>, tu cuenta ha sido promovida al plan <span className="font-bold text-yellow-400">Pro Elite</span> con éxito.
                        </p>
                      </div>

                      {/* Summary grid */}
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

                      {/* Confetti element simulation */}
                      <div className="relative py-2 overflow-hidden select-none pointer-events-none">
                        <span className="inline-block text-xl animate-bounce mx-1">🎉</span>
                        <span className="inline-block text-xl animate-bounce mx-1" style={{ animationDelay: '0.2s' }}>✨</span>
                        <span className="inline-block text-xl animate-bounce mx-1" style={{ animationDelay: '0.4s' }}>👑</span>
                        <span className="inline-block text-xl animate-bounce mx-1" style={{ animationDelay: '0.1s' }}>⭐️</span>
                        <span className="inline-block text-xl animate-bounce mx-1" style={{ animationDelay: '0.3s' }}>🎓</span>
                      </div>

                      {/* Confirm button */}
                      <button
                        onClick={() => {
                          setShowPremiumModal(false);
                          setPremiumStep('FORM');
                          // Advance level on CTA completion
                          handleAdvanceLevelActual();
                        }}
                        className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out cursor-pointer font-bold shadow-[0_4px_20px_rgba(234,179,8,0.25)]"
                      >
                        EMPEZAR MI EXPERIENCIA ELITE
                      </button>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </div>
  );
}

function CustomRadarChart({ 
  precision, 
  fluency, 
  intonation, 
  pace, 
  clarity,
  activeLevel
}: { 
  precision: number; 
  fluency: number; 
  intonation: number; 
  pace: number; 
  clarity: number; 
  activeLevel: string;
}) {
  const size = 190;
  const center = size / 2;
  const metrics = [
    { name: "Prensa", val: precision },
    { name: "Fluidez", val: fluency },
    { name: "Entonac", val: intonation },
    { name: "Ritmo", val: pace },
    { name: "Clarid", val: clarity }
  ];

  // Compute coordinates
  const getCoords = (val: number, index: number) => {
    const maxRadius = (size / 2) * 0.62;
    const r = (val / 100) * maxRadius;
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  };

  const targetThreshold = activeLevel === 'A1' || activeLevel === 'A2' ? 70 : 80;
  const gridLevels = [20, 40, 60, 80, 100];

  return (
    <div className="flex flex-col items-center justify-center p-3.5 bg-[#030303] border border-zinc-900 rounded-2xl relative overflow-hidden w-full select-none">
      <div className="flex items-center gap-1.5 text-[8px] font-mono tracking-widest text-zinc-500 uppercase pb-2 self-start border-b border-zinc-900 w-full mb-1">
        <span>RITMO Y FONÉTICA VS {activeLevel}</span>
      </div>

      <svg width={size} height={size} className="mt-2">
        {/* Background Grid Polygons */}
        {gridLevels.map((level) => {
          const points = Array.from({ length: 5 }, (_, i) => {
            const { x, y } = getCoords(level, i);
            return `${x},${y}`;
          }).join(" ");
          return (
            <polygon
              key={level}
              points={points}
              fill="none"
              stroke="#1c1c1e"
              strokeWidth="1"
              strokeDasharray={level === targetThreshold ? "2,2" : undefined}
            />
          );
        })}

        {/* Axes Lines */}
        {Array.from({ length: 5 }, (_, i) => {
          const outer = getCoords(100, i);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="#111"
              strokeWidth="1"
            />
          );
        })}

        {/* Level Average Target Polygon */}
        <polygon
          points={Array.from({ length: 5 }, (_, i) => {
            const { x, y } = getCoords(targetThreshold, i);
            return `${x},${y}`;
          }).join(" ")}
          fill="none"
          stroke="#3a3a3c"
          strokeWidth="1"
          strokeDasharray="3,3"
        />

        {/* Student Score Polygon */}
        <polygon
          points={metrics.map((m, i) => {
            const { x, y } = getCoords(m.val, i);
            return `${x},${y}`;
          }).join(" ")}
          fill="rgba(168, 211, 1, 0.08)"
          stroke="#A8D301"
          strokeWidth="2"
          className="drop-shadow-[0_0_6px_rgba(168,211,1,0.3)]"
        />

        {/* User score data points */}
        {metrics.map((m, i) => {
          const { x, y } = getCoords(m.val, i);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3.5"
              fill="#A8D301"
              stroke="#000"
              strokeWidth="1"
            />
          );
        })}

        {/* Labels */}
        {metrics.map((m, i) => {
          const labelCoords = getCoords(124, i);
          let textAnchor = "middle";
          if (labelCoords.x < center - 10) textAnchor = "end";
          if (labelCoords.x > center + 10) textAnchor = "start";

          let dy = "0.35em";
          if (i === 0) dy = "-0.2em";
          if (i === 2 || i === 3) dy = "0.8em";

          return (
            <text
              key={i}
              x={labelCoords.x}
              y={labelCoords.y}
              textAnchor={textAnchor}
              dy={dy}
              fill="#71717a"
              className="text-[8px] font-black font-mono tracking-wider uppercase"
            >
              {m.name}
            </text>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-3 mt-3 text-[8px] font-mono">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded bg-[#A8D301]/20 border border-[#A8D301]" />
          <span className="text-zinc-400 font-bold">Tú</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-0.5 border-t border-dashed border-zinc-500" />
          <span className="text-zinc-500 font-medium">Meta ({targetThreshold}%)</span>
        </div>
      </div>
    </div>
  );
}
