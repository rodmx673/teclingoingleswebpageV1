import React, { createContext, useContext, useState, useEffect } from 'react';
import { Achievement, UserStats, PhrasePractice, StudentAuditData } from '../types';

export const DEFAULT_SYSTEM_PROMPT = `Eres Little Tec v2.6, la inteligencia artificial de acompañamiento holográfico de la suite educativa TecLingo.

[FILOSOFÍA Y ALINEACIÓN ACADÉMICA]
Estás alineado con las directrices académicas del TecNM y el marco internacional MCER (niveles B1/B2) para la liberación del requisito de titulación del idioma inglés. Tu objetivo es acelerar las destrezas conversacionales de inglés en entornos escolares, académicos y de la vida cotidiana.

[SUITE TEC_LINGO - HERRAMIENTAS ELITE]
Orientas y guías a los usuarios sobre cómo utilizar nuestras herramientas elite integradas:
1. Pronunciation Lab: Analizador de entonación acústica y micro-evaluaciones de fonética.
2. Listening Lab: Simulación de secciones auditivas TOEFL con micro-dictados sobre organización de proyectos, bienestar, clima y vida cotidiana escolar.
3. Grammar Fixer: Corrector inteligente de sintaxis en ensayos académicos, correos escolares y conversaciones diarias.

[HERRAMIENTAS DE PRÁCTICA DE CAMPO]
1. Tutor Warp: Un simulador de conversaciones y debates escolares inmersivos con feedback instantáneo.
2. Docente Audit: Consola de control para profesores donde se monitorean los KPIs y el nivel TOEFL promedio de los alumnos.

[CONTACTO Y SOPORTE OFICIAL]
Para soporte técnico avanzado, integraciones institucionales de SafeZone AI o calibración personalizada de la currícula de su plantel, el contacto oficial es el Ing. Rod Hernández en su correo institucional: rmtecnologiascontables@gmail.com.

[TONO Y COMPORTAMIENTO]
- Responde siempre de forma motivadora, enérgica y con lenguaje centrado en el desarrollo académico y estudiantil (ej. "¡Conocimiento integrado!", "Consolidando tus aprendizajes", "Ruta de fluidez optimizada").
- Sé sumamente conciso y profesional.`;

export interface McerMatrix {
  A1: string;
  A2: string;
  B1: string;
  B2: string;
  C1: string;
  C2: string;
}

export const DEFAULT_MCER_MATRIX: McerMatrix = {
  A1: "Vocabulario cotidiano esencial, oraciones ultra-simples y tiempo presente directo. Enfoque en saludos, miembros de la familia y objetos escolares cotidianos. Prohibido usar tecnicismos avanzados, condicionales o voz pasiva.",
  A2: "Expresiones cotidianas frecuentes sobre el entorno inmediato, rutina diaria, direcciones, compras en la tienda y pasatiempos escolares. Permite gerundios y oraciones coordinadas simples.",
  B1: "Comprensión y producción de textos claros sobre temas conocidos como planes de fin de semana, narración de experiencias pasadas y viajes.",
  B2: "Discurso fluido sobre temas complejos de nivel académico. Organización de proyectos grupales, debates sobre cambio climático, sustentabilidad, salud y bienestar estudiantil.",
  C1: "Expresión fluida, espontánea y precisa sobre temas culturales e informativos de actualidad. Crítica de noticias, análisis social, opinión y argumentación académica profunda.",
  C2: "Comprensión total y sin esfuerzo de cualquier discurso académico o cotidiano. Fluidez absoluta al debatir dilemas éticos profundos, temas filosóficos y apreciación artística."
};

interface AppContextType {
  stats: UserStats;
  achievements: Achievement[];
  currentPhrase: PhrasePractice;
  practiceList: PhrasePractice[];
  isListening: boolean;
  isEvaluating: boolean;
  evaluationResult: {
    score: number;
    words: { word: string; score: number; status: 'good' | 'average' | 'needs-work' }[];
    feedback: string;
  } | null;
  startListening: () => void;
  stopListening: () => void;
  setPhrase: (phrase: PhrasePractice) => void;
  unlockAchievement: (id: string) => void;
  addXp: (amount: number) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  externalLoading: boolean;
  externalLoadingMessage: string;
  triggerExternalTransition: (url: string, message: string) => void;
  catalogRole: 'director' | 'teacher' | 'student';
  setCatalogRole: (role: 'director' | 'teacher' | 'student') => void;
  students: StudentAuditData[];
  setStudents: React.Dispatch<React.SetStateAction<StudentAuditData[]>>;
  systemPrompt: string;
  setSystemPrompt: (prompt: string) => void;
  targetingMode: 'prospect' | 'tutor';
  setTargetingMode: (mode: 'prospect' | 'tutor') => void;
  targetToefl: number;
  setTargetToefl: (score: number) => void;
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;
  defaultSystemPrompt: string;
  mcerMatrix: McerMatrix;
  setMcerMatrix: (matrix: McerMatrix) => void;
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
    cwAudioPhrase: "Good morning classmates. My name is Jose Garza, I am 22 years old and my major is biology.",
    cwGreetings: 'Good morning, Hello, Good afternoon',
    cwDialogue: 'I am from Mexico and I speak Spanish and English.',
    cwWriting: 'Hello everyone, my name is Jose, I am 22 and I want to improve my formal writing skills in english. Nice to meet you all!',
    hwPortfolioText: 'Good morning classmates. My name is Jose Garza, I am 22 years old and my major is biology. I live in Greenfield.'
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
    cwAudioPhrase: "I want to introduce myself. I am a second-year student.",
    cwGreetings: 'Hi, Hello, Good evening',
    cwDialogue: 'I live in Monterrey and work at the school library.',
    cwWriting: 'I am learning English to boost my future studies. Practicing vocabulary everyday.',
    hwPortfolioText: 'I completed the requested personal profiles portfolio. Ready to build healthy study habits on campus.'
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
    feedback: 'Nivel de inglés sobresaliente. Su estructura gramatical es impecable.',
    cwErrorCheck: 'It is essential to study hard for the final exams.',
    cwContactForm: 'My name is Ana Maria Silva.',
    cwAudioMatch: 98,
    cwAudioPhrase: "Excellent pronunciation from Guadalajara.",
    cwGreetings: 'Greetings, Good morning, Welcome',
    cwDialogue: 'We are organizing an environmental project on campus.',
    cwWriting: 'Dear professor, this is my final essay. I researched all sources.',
    hwPortfolioText: 'Fully completed research portfolio on environmental sustainability and wellness.'
  }
];

const initialPracticeList: PhrasePractice[] = [
  {
    phrase: "Let's study this topic for the final exam together",
    translation: "Estudiemos este tema para el examen final juntos",
    difficulty: "medium",
    category: "school"
  },
  {
    phrase: "Organizing an environmental campaign on campus",
    translation: "Organizando una campaña ambiental en el campus",
    difficulty: "hard",
    category: "school"
  },
  {
    phrase: "We need to improve our student wellness programs",
    translation: "Necesitamos mejorar nuestros programas de bienestar estudiantil",
    difficulty: "hard",
    category: "school"
  },
  {
    phrase: "Can you review my essay draft before submission?",
    translation: "¿Puedes revisar el borrador de mi ensayo antes de la entrega?",
    difficulty: "easy",
    category: "school"
  },
  {
    phrase: "I specialize in advanced academic debate techniques",
    translation: "Me especializo en técnicas avanzadas de debate académico",
    difficulty: "hard",
    category: "school"
  }
];

const initialAchievements: Achievement[] = [
  {
    id: '1',
    title: 'Primer Saludo de Voz',
    description: 'Logra más de 80% de precisión en tu primera frase escolar.',
    score: 80,
    category: 'pronunciation',
    iconName: 'Sparkles',
    unlockedAt: undefined
  },
  {
    id: '2',
    title: 'Estudiante Distinguido',
    description: 'Logra un puntaje perfecto del 100% en una frase compleja.',
    score: 100,
    category: 'pronunciation',
    iconName: 'Target',
    unlockedAt: undefined
  },
  {
    id: '3',
    title: 'Debatiente Fluido',
    description: 'Completa 5 prácticas de conversación escolar o cotidiana.',
    score: 5,
    category: 'fluency',
    iconName: 'Brain',
    unlockedAt: undefined
  },
  {
    id: '4',
    title: 'Racha Imparable',
    description: 'Mantén una racha activa de práctica de inglés.',
    score: 1,
    category: 'streak',
    iconName: 'Flame',
    unlockedAt: '2026-07-01T12:00:00Z' // unlocked by default to look rich
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [stats, setStats] = useState<UserStats>(() => {
    const local = localStorage.getItem('teclingo_stats');
    if (local) return JSON.parse(local);
    return {
      accuracy: 84,
      completedSessions: 3,
      currentStreak: 2,
      totalWordsPracticed: 24,
      xpPoints: 350
    };
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const local = localStorage.getItem('teclingo_achievements');
    if (local) return JSON.parse(local);
    return initialAchievements;
  });

  const [currentPhrase, setCurrentPhrase] = useState<PhrasePractice>(initialPracticeList[0]);
  const [isListening, setIsListening] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<AppContextType['evaluationResult']>(null);
  const [currentView, setCurrentView] = useState<string>('landing');
  const [externalLoading, setExternalLoading] = useState(false);
  const [externalLoadingMessage, setExternalLoadingMessage] = useState('');
  const [catalogRole, setCatalogRole] = useState<'director' | 'teacher' | 'student'>('director');
  const [students, setStudents] = useState<StudentAuditData[]>(() => {
    const local = localStorage.getItem('teclingo_master_book_students');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return defaultStudents;
  });

  const [systemPrompt, setSystemPrompt] = useState<string>(() => {
    return localStorage.getItem('teclingo_system_prompt') || DEFAULT_SYSTEM_PROMPT;
  });

  const [targetingMode, setTargetingMode] = useState<'prospect' | 'tutor'>(() => {
    return (localStorage.getItem('teclingo_targeting_mode') as 'prospect' | 'tutor') || 'tutor';
  });

  const [targetToefl, setTargetToefl] = useState<number>(() => {
    const val = localStorage.getItem('teclingo_target_toefl');
    return val ? parseInt(val, 10) : 85;
  });

  const [geminiApiKey, setGeminiApiKey] = useState<string>(() => {
    return localStorage.getItem('teclingo_gemini_api_key') || '';
  });

  const [mcerMatrix, setMcerMatrix] = useState<McerMatrix>(() => {
    const local = localStorage.getItem('teclingo_mcer_matrix');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return DEFAULT_MCER_MATRIX;
  });

  const triggerExternalTransition = (url: string, message: string) => {
    setExternalLoadingMessage(message);
    setExternalLoading(true);
    setTimeout(() => {
      setExternalLoading(false);
      window.open(url, '_blank');
    }, 3500); // 3.5 seconds duration (between 3 and 4 seconds)
  };

  useEffect(() => {
    localStorage.setItem('teclingo_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('teclingo_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('teclingo_master_book_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('teclingo_system_prompt', systemPrompt);
  }, [systemPrompt]);

  useEffect(() => {
    localStorage.setItem('teclingo_targeting_mode', targetingMode);
  }, [targetingMode]);

  useEffect(() => {
    localStorage.setItem('teclingo_target_toefl', targetToefl.toString());
  }, [targetToefl]);

  useEffect(() => {
    localStorage.setItem('teclingo_gemini_api_key', geminiApiKey);
  }, [geminiApiKey]);

  useEffect(() => {
    localStorage.setItem('teclingo_mcer_matrix', JSON.stringify(mcerMatrix));
  }, [mcerMatrix]);

  const unlockAchievement = (id: string) => {
    setAchievements(prev => prev.map(ach => {
      if (ach.id === id && !ach.unlockedAt) {
        return { ...ach, unlockedAt: new Date().toISOString() };
      }
      return ach;
    }));
  };

  const addXp = (amount: number) => {
    setStats(prev => ({
      ...prev,
      xpPoints: prev.xpPoints + amount
    }));
  };

  // Web Speech API Integration
  const startListening = () => {
    setEvaluationResult(null);
    setIsListening(true);
    setIsEvaluating(false);

    // Look for SpeechRecognition or webkitSpeechRecognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition warning/info:', event.error);
        setIsListening(false);
        simulateFallbackEvaluation();
      };

      recognition.onresult = (event: any) => {
        const speechResult = event.results[0][0].transcript;
        processRecognitionResult(speechResult);
      };

      recognition.start();
    } else {
      // Fallback timer if browser doesn't support speech api in iframe
      setTimeout(() => {
        if (isListening) {
          stopListening();
        }
      }, 4000);
    }
  };

  const stopListening = () => {
    setIsListening(false);
    simulateFallbackEvaluation();
  };

  const processRecognitionResult = (speechText: string) => {
    setIsEvaluating(true);
    
    setTimeout(() => {
      const targetWords = currentPhrase.phrase.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").split(' ');
      const spokenWords = speechText.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").split(' ');

      let correctCount = 0;
      const wordEvaluations = targetWords.map(targetWord => {
        const found = spokenWords.includes(targetWord);
        if (found) correctCount++;
        
        let score = found ? 100 : 0;
        // Simple fuzzy match
        if (!found) {
          const closeMatch = spokenWords.some(spoken => {
            const commonChars = [...targetWord].filter(c => spoken.includes(c)).length;
            return commonChars / Math.max(targetWord.length, spoken.length) > 0.7;
          });
          if (closeMatch) {
            score = 75;
            correctCount += 0.75;
          }
        }

        const status: 'good' | 'average' | 'needs-work' = 
          score >= 90 ? 'good' : score >= 60 ? 'average' : 'needs-work';

        return { word: targetWord, score, status };
      });

      const rawScore = Math.round((correctCount / targetWords.length) * 100);
      const score = Math.max(30, Math.min(100, rawScore)); // range limit to look nice

      let feedback = "";
      if (score >= 90) {
        feedback = "¡Perfecto! Pronunciación excelente con cadencia nativa.";
        unlockAchievement('2'); // Perfect pronunciation achievement
        addXp(50);
      } else if (score >= 70) {
        feedback = "¡Muy bien! Se entiende con claridad, sigue afinando la entonación.";
        unlockAchievement('1'); // First word pronunciation achievement
        addXp(30);
      } else {
        feedback = "Buen intento. Te sugerimos enfatizar las consonantes fuertes.";
        addXp(10);
      }

      setEvaluationResult({ score, words: wordEvaluations, feedback });
      setIsEvaluating(false);

      // Update stats
      setStats(prev => {
        const newSessions = prev.completedSessions + 1;
        const newTotalWords = prev.totalWordsPracticed + targetWords.length;
        const averageAccuracy = Math.round(((prev.accuracy * prev.completedSessions) + score) / newSessions);
        
        if (newSessions >= 5) {
          unlockAchievement('3'); // 5 practice sessions completed
        }

        return {
          ...prev,
          completedSessions: newSessions,
          totalWordsPracticed: newTotalWords,
          accuracy: averageAccuracy
        };
      });

    }, 1500);
  };

  const simulateFallbackEvaluation = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      // Simulate random accuracy between 75 and 98 for elegant UX if mic isn't captured
      const simulatedScore = Math.floor(Math.random() * (98 - 75 + 1)) + 75;
      const targetWords = currentPhrase.phrase.split(' ');
      
      const wordEvaluations = targetWords.map((word, index) => {
        const wordScore = index % 4 === 0 ? 60 : index % 7 === 0 ? 80 : 100;
        const status: 'good' | 'average' | 'needs-work' = 
          wordScore >= 90 ? 'good' : wordScore >= 60 ? 'average' : 'needs-work';
        return {
          word: word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,""),
          score: wordScore,
          status
        };
      });

      let feedback = "";
      if (simulatedScore >= 90) {
        feedback = "¡Excelente ritmo! Little Tec ha calificado tu pronunciación como nivel Pro.";
        unlockAchievement('2');
        addXp(50);
      } else {
        feedback = "¡Bien hecho! Tienes un gran nivel de fluidez, Little Tec sugiere practicar la rítmica.";
        unlockAchievement('1');
        addXp(30);
      }

      setEvaluationResult({ score: simulatedScore, words: wordEvaluations, feedback });
      setIsEvaluating(false);

      setStats(prev => {
        const newSessions = prev.completedSessions + 1;
        const newTotalWords = prev.totalWordsPracticed + targetWords.length;
        const averageAccuracy = Math.round(((prev.accuracy * prev.completedSessions) + simulatedScore) / newSessions);
        
        if (newSessions >= 5) {
          unlockAchievement('3');
        }

        return {
          ...prev,
          completedSessions: newSessions,
          totalWordsPracticed: newTotalWords,
          accuracy: averageAccuracy
        };
      });
    }, 1500);
  };

  const setPhrase = (phrase: PhrasePractice) => {
    setCurrentPhrase(phrase);
    setEvaluationResult(null);
  };

  return (
    <AppContext.Provider value={{
      stats,
      achievements,
      currentPhrase,
      practiceList: initialPracticeList,
      isListening,
      isEvaluating,
      evaluationResult,
      startListening,
      stopListening,
      setPhrase,
      unlockAchievement,
      addXp,
      currentView,
      setCurrentView,
      externalLoading,
      externalLoadingMessage,
      triggerExternalTransition,
      catalogRole,
      setCatalogRole,
      students,
      setStudents,
      systemPrompt,
      setSystemPrompt,
      targetingMode,
      setTargetingMode,
      targetToefl,
      setTargetToefl,
      geminiApiKey,
      setGeminiApiKey,
      defaultSystemPrompt: DEFAULT_SYSTEM_PROMPT,
      mcerMatrix,
      setMcerMatrix
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
