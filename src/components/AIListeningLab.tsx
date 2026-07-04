'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Headphones, Play, Pause, RotateCcw, Volume2, Sparkles, CheckCircle2, 
  ChevronRight, AlertCircle, RefreshCw, Layers, Keyboard, Check, VolumeX,
  FileAudio, Sliders, HelpCircle, Clock, Award, Crown, Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useGoogleTTS } from '../hooks/useGoogleTTS';

// Type definitions for the listening lab
type Phase = 'INTRO' | 'SELECTION' | 'CONSOLE';

interface LevelCard {
  id: string;
  code: string;
  title: string;
  description: string;
  duration: string;
  tracksCount: number;
}

const B2_EXERCISES = [
  {
    id: 'LST_B2_01',
    title: 'Campus Recycling Campaign',
    challenge: 'Campañas de reciclaje y gestión de residuos.',
    text: 'Implementing a campus-wide recycling program helps reduce waste and encourages students to practice environmental sustainability in their daily routines.',
    hints: ['recycling program', 'reduce waste', 'sustainability']
  },
  {
    id: 'LST_B2_02',
    title: 'Student Health and Wellness',
    challenge: 'Servicios de salud mental y bienestar estudiantil.',
    text: 'The university is expanding its counseling services to provide students with easier access to mental health resources and stress management workshops.',
    hints: ['counseling services', 'mental health', 'stress management']
  },
  {
    id: 'LST_B2_03',
    title: 'Academic Group Projects',
    challenge: 'Colaboración académica y distribución de tareas.',
    text: 'Working on complex group projects teaches students how to delegate tasks, collaborate effectively, and resolve academic conflicts under tight deadlines.',
    hints: ['group projects', 'delegate tasks', 'collaborate']
  },
  {
    id: 'LST_B2_04',
    title: 'Climate Change Seminar',
    challenge: 'Debates de sustentabilidad y cambio climático.',
    text: 'Our environmental science department organized an international seminar to debate global warming, clean energy solutions, and climate policy changes.',
    hints: ['environmental science', 'global warming', 'clean energy']
  },
  {
    id: 'LST_B2_05',
    title: 'Library Study Spaces',
    challenge: 'Optimización de áreas de estudio y recursos silenciosos.',
    text: 'Renovating the main campus library created more silent study spaces and collaborative zones equipped with modern learning resources for students.',
    hints: ['silent study spaces', 'collaborative zones', 'learning resources']
  },
  {
    id: 'LST_B2_06',
    title: 'Local Food Sourcing',
    challenge: 'Nutrición y alimentación sustentable en la cafetería.',
    text: 'Sourcing fresh ingredients from local farms significantly reduces the carbon footprint of our school cafeteria while supporting nearby agriculture.',
    hints: ['local farms', 'carbon footprint', 'school cafeteria']
  },
  {
    id: 'LST_B2_07',
    title: 'Public Speaking Club',
    challenge: 'Desarrollo de habilidades de debate y oratoria.',
    text: 'Joining the public speaking club helps students overcome stage fright and develop strong persuasive communication techniques for classroom debates.',
    hints: ['public speaking', 'stage fright', 'persuasive communication']
  },
  {
    id: 'LST_B2_08',
    title: 'Sustainable Transportation',
    challenge: 'Movilidad ecológica y transporte compartido.',
    text: 'To promote green mobility, the student council successfully negotiated free public transport passes and secure bicycle parking spots on campus.',
    hints: ['green mobility', 'public transport passes', 'bicycle parking']
  },
  {
    id: 'LST_B2_09',
    title: 'Community Volunteer Day',
    challenge: 'Vinculación social y proyectos comunitarios.',
    text: 'Our annual community volunteer day mobilizes hundreds of students to participate in local park cleanups and educational mentoring programs.',
    hints: ['volunteer day', 'park cleanups', 'educational mentoring']
  },
  {
    id: 'LST_B2_10',
    title: 'School Curriculum Debate',
    challenge: 'Reformas de planes de estudio y materias electivas.',
    text: 'The academic board debated whether to include financial literacy as a mandatory course in the high school curriculum to better prepare students.',
    hints: ['academic board', 'financial literacy', 'school curriculum']
  }
];

const LEVEL_DATA: LevelCard[] = [
  { id: 'a1', code: 'A1', title: 'Acceso Inicial', description: 'Comprensión de frases cotidianas sencillas, saludos, números y colores.', duration: '1.2 min', tracksCount: 4 },
  { id: 'a2', code: 'A2', title: 'Plataforma Común', description: 'Expresiones de relevancia inmediata (familia, compras, rutinas y pasatiempos).', duration: '1.8 min', tracksCount: 5 },
  { id: 'b1', code: 'B1', title: 'Umbral Autónomo', description: 'Puntos principales de textos claros sobre planes de fin de semana, experiencias y viajes.', duration: '2.5 min', tracksCount: 6 },
  { id: 'b2', code: 'B2', title: 'Avanzado Independiente', description: 'Ideas principales de textos complejos, debates académicos, ecológicos e informativos.', duration: '3.2 min', tracksCount: 10 },
  { id: 'c1', code: 'C1', title: 'Dominio Operativo', description: 'Textos extensos y exigentes sobre opinión, cultura y problemas de actualidad social.', duration: '4.0 min', tracksCount: 8 },
  { id: 'c2', code: 'C2', title: 'Maestría Lingüística', description: 'Facilidad de comprender discusiones complejas, debates filosóficos, éticos y artísticos.', duration: '4.5 min', tracksCount: 9 },
];

const MOCK_PHRASES: Record<string, { audioFile: string; text: string; hints: string[] }> = {
  'A1': {
    audioFile: 'a1_welcome_to_teclingo.mp3',
    text: 'Welcome to our school. We are happy to help you learn English every single day.',
    hints: ['Welcome', 'school', 'learn English']
  },
  'A2': {
    audioFile: 'a2_airport_announcement.mp3',
    text: 'Please remember to bring your textbook and notebook to every class this week.',
    hints: ['textbook', 'notebook', 'every class']
  },
  'B1': {
    audioFile: 'b1_cloud_architectures.mp3',
    text: 'I believe that studying abroad is a wonderful opportunity to experience new cultures and practice speaking with local people.',
    hints: ['studying abroad', 'opportunity', 'new cultures']
  },
  'B2': {
    audioFile: 'b2_system_upgrade.mp3',
    text: 'Our class is organizing a field trip to the local nature reserve to study plant species and environmental preservation.',
    hints: ['field trip', 'nature reserve', 'environmental preservation']
  },
  'C1': {
    audioFile: 'c1_neural_processing.mp3',
    text: 'Analyzing the societal impact of historical education reforms requires comparing multiple independent academic studies and statistics.',
    hints: ['societal impact', 'education reforms', 'academic studies']
  },
  'C2': {
    audioFile: 'c2_cognitive_mitigation.mp3',
    text: 'Synthesizing diverse philosophical arguments enables students to cultivate rigorous analytical tools for evaluating contemporary ethical dilemmas.',
    hints: ['philosophical arguments', 'rigorous analytical tools', 'ethical dilemmas']
  }
};

const generateAiFeedback = (level: string, b2Index: number, diff: Array<{ word: string; status: 'correct' | 'missing' | 'wrong' }>, score: number): string => {
  if (level !== 'B2') {
    if (score === 100) {
      return "¡Perfecto! Has capturado con total precisión la pronunciación y sintaxis de este nivel escolar y cotidiano.";
    }
    return "Buen intento. Te recomendamos volver a escuchar prestando atención a las preposiciones y conectores gramaticales de este nivel.";
  }

  const ex = B2_EXERCISES[b2Index];
  
  if (score === 100) {
    return `¡Impecable! Has dominado el vocabulario académico de "${ex.title}". Tu transcripción de la discusión de ${ex.challenge.toLowerCase()} cumple plenamente con los estándares de fluidez y terminología escolar o cotidiana requeridos en el Nivel B2 del MCER.`;
  }

  let tip = "";
  if (ex.id === 'LST_B2_01') {
    tip = "Enfoque ambiental: Asegúrate de escribir correctamente 'recycling program' y 'sustainability'. En el nivel B2, usamos estos términos con precisión para argumentar sobre el desarrollo sustentable.";
  } else if (ex.id === 'LST_B2_02') {
    tip = "Enfoque de bienestar: Los términos 'counseling services' y 'stress management' son clave. En discusiones sobre bienestar estudiantil, es fundamental expresar cómo se gestionan estos recursos.";
  } else if (ex.id === 'LST_B2_03') {
    tip = "Trabajo colaborativo: Presta especial atención a 'group projects' y 'delegate tasks'. Explicar la distribución de tareas de forma fluida demuestra un excelente vocabulario cooperativo.";
  } else if (ex.id === 'LST_B2_04') {
    tip = "Cambio climático: Asegúrate de capturar 'environmental science' y 'global warming'. En el nivel B2, estas expresiones se emplean para justificar posturas en debates de ciencias ecológicas.";
  } else if (ex.id === 'LST_B2_05') {
    tip = "Espacios del campus: Verifica la ortografía de 'silent study spaces' y 'collaborative zones'. Describir los entornos de aprendizaje escolar de forma precisa es muy valorado.";
  } else if (ex.id === 'LST_B2_06') {
    tip = "Alimentación sustentable: Asegúrate de transcribir bien 'carbon footprint' y 'school cafeteria'. Argumentar sobre la huella de carbono en la comida local es un tema académico típico de B2.";
  } else if (ex.id === 'LST_B2_07') {
    tip = "Oratoria y debate: Comprueba 'public speaking' y 'persuasive communication'. Hablar de superar el miedo escénico y de técnicas de debate demuestra un vocabulario avanzado.";
  } else if (ex.id === 'LST_B2_08') {
    tip = "Transporte ecológico: El uso preciso de 'green mobility' y 'public transport passes' es esencial en este ejercicio sobre iniciativas del consejo de estudiantes.";
  } else if (ex.id === 'LST_B2_09') {
    tip = "Servicios comunitarios: Las frases 'volunteer day' y 'educational mentoring' son vitales para narrar la participación estudiantil en proyectos sociales comunitarios.";
  } else {
    tip = "Reforma curricular: Asegúrate de capturar 'academic board' y 'financial literacy'. En el nivel B2 académico, es clave detallar el plan de estudios y la toma de decisiones institucionales.";
  }

  return `Little Tec AI Feedback: ${tip}`;
};

interface TrackInstance {
  level: string;
  type: 'consolidation' | 'core' | 'stretch';
  audioFile: string;
  text: string;
  hints: string[];
  label: string;
  status: 'pending' | 'completed';
  score?: number;
}

const LEVEL_METAS_RULES: Record<string, { meta: string; regla: string; minScore: number }> = {
  'A1': {
    meta: 'Captar conceptos básicos y palabras aisladas en frases cotidianas sencillas.',
    regla: 'Solo se requiere una precisión del 60% para avanzar.',
    minScore: 60
  },
  'A2': {
    meta: 'Identificar expresiones de relevancia inmediata en ámbitos cotidianos o laborales simples.',
    regla: 'Se requiere precisión del 70% y capturar oraciones breves.',
    minScore: 70
  },
  'B1': {
    meta: 'Entender la estructura de la idea principal y descripciones sobre experiencias.',
    regla: 'Se requiere precisión del 75% y uso correcto de tiempos verbales.',
    minScore: 75
  },
  'B2': {
    meta: 'Dominio y precisión léxica académica o escolar, centrado en organización de proyectos, sustentabilidad y bienestar.',
    regla: 'Se requiere una precisión mínima estricta del 85% para avanzar. Los términos del entorno escolar deben ser exactos.',
    minScore: 85
  },
  'C1': {
    meta: 'Captar sentido implícito, vocabulario idiomático complejo y matices académicos.',
    regla: 'Se requiere una precisión del 95%. Se evalúa la ortografía avanzada y conectores lógicos.',
    minScore: 95
  },
  'C2': {
    meta: 'Fluidez absoluta con reconocimiento automático de estructuras coloquiales y académicas extremas.',
    regla: 'Se requiere una precisión del 95% para certificar la maestría lingüística.',
    minScore: 95
  }
};

const getMentorFeedback = (level: string, averageScore: number): { title: string; text: string; success: boolean } => {
  const isPassed = averageScore >= 60;
  if (isPassed) {
    let text = "";
    switch (level) {
      case 'A1':
        text = "¡Nivel A1 conquistado, compadre! Dominas perfectamente las bases cotidianas. Pero esto es solo el comienzo del viaje bilingüe, no te detengas aquí.";
        break;
      case 'A2':
        text = "¡Excelente avance, compadre! Las rutinas diarias, compras cotidianas y pasatiempos en inglés ya no tienen secretos para tu oído. Estás listo para interacciones más dinámicas.";
        break;
      case 'B1':
        text = "¡Nivelazo, compadre! Comprender experiencias pasadas y detallar tus planes y viajes demuestra que tu oído está listo para situaciones sociales reales de forma fluida.";
        break;
      case 'B2':
        text = "¡Qué gran maestría, compadre! Explicar proyectos grupales, debatir sobre cambio climático y salud estudiantil con términos precisos demuestra un nivel de debate sofisticado y pulido.";
        break;
      case 'C1':
        text = "¡Espectacular, compadre! Analizar problemas socioculturales complejos, opinar críticamente sobre noticias y estructurar argumentos académicos sólidos está al nivel de los grandes oradores.";
        break;
      case 'C2':
        text = "¡Leyenda absoluta, compadre! Dominar debates filosóficos profundos, dilemas éticos y apreciaciones artísticas abstractas demuestra que tienes el oído de un verdadero nativo distinguido.";
        break;
      default:
        text = "¡Sigue así, compadre! Tu progreso es admirable y tu fluidez está rompiendo todos los límites.";
    }
    return {
      title: "¡SECCIÓN COMPLETAMENTE ACREDITADA, COMPADRE!",
      text,
      success: true
    };
  } else {
    let text = "";
    switch (level) {
      case 'A1':
        text = "Ánimo, compadre. La meta del Nivel A1 es consolidar el vocabulario ultra-básico escolar y personal. Te sugiero repetir el track 2 para reforzar bien los saludos y objetos cotidianos antes de avanzar.";
        break;
      case 'A2':
        text = "No te preocupes, compadre. El Nivel A2 requiere captar descripciones del entorno diario y pasatiempos. Te recomiendo repetir el track 2 para solidificar las preposiciones y verbos en presente simple.";
        break;
      case 'B1':
        text = "Tranquilo, compadre. El Nivel B1 requiere conectar ideas sobre planes futuros y viajes pasados. Te sugiero practicar el track 2 para dominar los conectores de tiempo y verbos irregulares.";
        break;
      case 'B2':
        text = "Un pequeño tropiezo, compadre. El Nivel B2 exige precisión con vocabulario académico de debates ecológicos y bienestar. Repite el track 2 para dominar la jerga y estructurar mejor tu dictado.";
        break;
      case 'C1':
        text = "Casi lo logras, compadre. El Nivel C1 evalúa argumentación y opinión de actualidad social. Te sugerimos repetir el track 2 para familiarizarte con las estructuras gramaticales avanzadas.";
        break;
      case 'C2':
        text = "Es un reto de élite, compadre. El Nivel C2 busca maestría absoluta en dilemas éticos y abstractos. Practica el track 2 para afinar el oído con los matices más sutiles de la pronunciación rápida.";
        break;
      default:
        text = "Sección no acreditada. Te sugerimos repetir el track 2 para afinar la precisión fonética y gramatical.";
    }
    return {
      title: "SECCIÓN NO ACREDITADA",
      text,
      success: false
    };
  }
};

export function AIListeningLab({ selectedLevel: propLevel, onLevelSelect }: { selectedLevel?: string; onLevelSelect?: (lvl: string) => void }) {
  const { mcerMatrix } = useApp();

  const dynamicLevels = LEVEL_DATA.map(lvl => ({
    ...lvl,
    description: mcerMatrix ? (mcerMatrix[lvl.code as keyof typeof mcerMatrix] || lvl.description) : lvl.description
  }));

  const [phase, setPhase] = useState<Phase>('INTRO');
  const [selectedLevel, setSelectedLevelState] = useState<LevelCard>(LEVEL_DATA[0]); // Default A1
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [studentTranscription, setStudentTranscription] = useState<string>('');
  const [validationResult, setValidationResult] = useState<{
    score: number;
    graded: boolean;
    diff: Array<{ word: string; status: 'correct' | 'missing' | 'wrong' }>;
    aiFeedback?: string;
  } | null>(null);

  const [immersionMixta, setImmersionMixta] = useState<boolean>(true);
  const [sessionTracks, setSessionTracks] = useState<TrackInstance[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [selectedB2ExerciseIndex, setSelectedB2ExerciseIndex] = useState<number>(0);
  const [attemptsCount, setAttemptsCount] = useState<number>(0);
  const [showAutoSpeedAlert, setShowAutoSpeedAlert] = useState<boolean>(false);
  const [showReportCard, setShowReportCard] = useState<boolean>(false);

  const [grades, setGrades] = useState<Record<string, { averageScore: number; grade: string; accredited: boolean }>>(() => {
    if (typeof window !== 'undefined') {
      const local = localStorage.getItem('teclingo_listening_grades');
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {}
      }
    }
    return {};
  });

  const [unlockedLevels, setUnlockedLevels] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const local = localStorage.getItem('teclingo_unlocked_levels');
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {}
      }
    }
    return ['A1']; // A1 is always unlocked
  });

  const [isPremiumUser, setIsPremiumUser] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const local = localStorage.getItem('teclingo_is_premium');
      return local === 'true';
    }
    return false;
  });

  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);
  const [premiumStep, setPremiumStep] = useState<'FORM' | 'LOADING' | 'SUCCESS'>('FORM');
  const [premiumGoal, setPremiumGoal] = useState<string>('Professional');
  const [premiumName, setPremiumName] = useState<string>('Compadre Alumno');
  const [premiumEmail, setPremiumEmail] = useState<string>('rmtecnologiascontables@gmail.com');

  useEffect(() => {
    localStorage.setItem('teclingo_is_premium', String(isPremiumUser));
  }, [isPremiumUser]);

  useEffect(() => {
    localStorage.setItem('teclingo_listening_grades', JSON.stringify(grades));
  }, [grades]);

  useEffect(() => {
    localStorage.setItem('teclingo_unlocked_levels', JSON.stringify(unlockedLevels));
  }, [unlockedLevels]);

  const gradesList = Object.values(grades) as Array<{ averageScore: number; grade: string; accredited: boolean }>;

  const { speak: ttsSpeak, stop: ttsStop, isSpeaking: ttsIsSpeaking } = useGoogleTTS();

  const buildSessionTracks = (levelCode: string, useMixed: boolean, b2Index: number = 0): TrackInstance[] => {
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const idx = levels.indexOf(levelCode);
    
    // Non-A1 restricted levels act as a teaser: only 1 track for free users
    if (levelCode !== 'A1' && !isPremiumUser) {
      const phrase = levelCode === 'B2'
        ? { audioFile: `${B2_EXERCISES[b2Index].id.toLowerCase()}.mp3`, text: B2_EXERCISES[b2Index].text, hints: B2_EXERCISES[b2Index].hints, label: B2_EXERCISES[b2Index].title }
        : (MOCK_PHRASES[levelCode] || MOCK_PHRASES['B1']);
      return [{
        level: levelCode,
        type: 'core',
        audioFile: phrase.audioFile,
        text: phrase.text,
        hints: phrase.hints,
        label: levelCode === 'B2' ? `Foco: ${B2_EXERCISES[b2Index].title}` : 'Práctica Base Demo',
        status: 'pending'
      }];
    }
    
    if (!useMixed) {
      const phrase = levelCode === 'B2'
        ? { audioFile: `${B2_EXERCISES[b2Index].id.toLowerCase()}.mp3`, text: B2_EXERCISES[b2Index].text, hints: B2_EXERCISES[b2Index].hints, label: B2_EXERCISES[b2Index].title }
        : (MOCK_PHRASES[levelCode] || MOCK_PHRASES['B1']);
      return [{
        level: levelCode,
        type: 'core',
        audioFile: phrase.audioFile,
        text: phrase.text,
        hints: phrase.hints,
        label: levelCode === 'B2' ? `Foco: ${B2_EXERCISES[b2Index].title}` : 'Práctica Base',
        status: 'pending'
      }];
    }

    const list: TrackInstance[] = [];
    
    // 1. Consolidation (Lower level)
    const lowerIdx = Math.max(0, idx - 1);
    const lowerLvl = levels[lowerIdx];
    const lowerPhrase = MOCK_PHRASES[lowerLvl];
    list.push({
      level: lowerLvl,
      type: 'consolidation',
      audioFile: lowerPhrase.audioFile,
      text: lowerPhrase.text,
      hints: lowerPhrase.hints,
      label: `Calentamiento (${lowerLvl})`,
      status: 'pending'
    });

    // 2. Core (Current level)
    const corePhrase = levelCode === 'B2'
      ? { audioFile: `${B2_EXERCISES[b2Index].id.toLowerCase()}.mp3`, text: B2_EXERCISES[b2Index].text, hints: B2_EXERCISES[b2Index].hints }
      : MOCK_PHRASES[levelCode];
    list.push({
      level: levelCode,
      type: 'core',
      audioFile: corePhrase.audioFile,
      text: corePhrase.text,
      hints: corePhrase.hints,
      label: levelCode === 'B2' ? `Foco: ${B2_EXERCISES[b2Index].title}` : `Foco Base (${levelCode})`,
      status: 'pending'
    });

    // 3. Stretch (Higher level)
    const higherIdx = Math.min(levels.length - 1, idx + 1);
    const higherLvl = levels[higherIdx];
    const higherPhrase = MOCK_PHRASES[higherLvl];
    list.push({
      level: higherLvl,
      type: 'stretch',
      audioFile: higherPhrase.audioFile,
      text: higherPhrase.text,
      hints: higherPhrase.hints,
      label: `Estiramiento (${higherLvl})`,
      status: 'pending'
    });

    return list;
  };

  useEffect(() => {
    if (propLevel) {
      const match = LEVEL_DATA.find(l => l.code === propLevel);
      if (match) {
        setSelectedLevelState(match);
        if (phase === 'CONSOLE') {
          const tracks = buildSessionTracks(match.code, immersionMixta, selectedB2ExerciseIndex);
          setSessionTracks(tracks);
          setCurrentTrackIndex(tracks.length > 1 ? 1 : 0);
          setStudentTranscription('');
          setValidationResult(null);
          setAudioProgress(0);
          setIsPlaying(false);
        }
      }
    }
  }, [propLevel]);

  const setSelectedLevel = (lvl: LevelCard) => {
    setSelectedLevelState(lvl);
    if (onLevelSelect) {
      onLevelSelect(lvl.code);
    }
  };

  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [showHints, setShowHints] = useState<boolean>(false);

  // Web Speech Synthesis (TTS) and Progress Bar Animation Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying) {
      const activeTrack = sessionTracks[currentTrackIndex];
      const textToSpeak = activeTrack ? activeTrack.text : '';

      if (textToSpeak) {
        ttsSpeak({
          text: textToSpeak,
          speakingRate: speechRate,
          onEnd: () => {
            setIsPlaying(false);
            setAudioProgress(0);
          },
        });
      }

      // Smooth progress bar estimation while speaking
      interval = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 98) {
            return 98;
          }
          return prev + (1.8 * speechRate);
        });
      }, 150);
    } else {
      ttsStop();
    }

    return () => {
      clearInterval(interval);
      ttsStop();
    };
  }, [isPlaying, currentTrackIndex, speechRate, sessionTracks]);

  // Restart audio tracking on rate change or level change
  const handleResetAudio = () => {
    setIsPlaying(false);
    setAudioProgress(0);
  };

  const handleStartLab = () => {
    setPhase('SELECTION');
  };

  const handleLevelConfirm = () => {
    const isLvlUnlocked = isPremiumUser || unlockedLevels.includes(selectedLevel.code);
    if (!isLvlUnlocked) {
      setShowPremiumModal(true);
      return;
    }
    setPhase('CONSOLE');
    const tracks = buildSessionTracks(selectedLevel.code, immersionMixta, selectedB2ExerciseIndex);
    setSessionTracks(tracks);
    setCurrentTrackIndex(tracks.length > 1 ? 1 : 0);
    setStudentTranscription('');
    setValidationResult(null);
    setAudioProgress(0);
    setIsPlaying(false);
    setAttemptsCount(0);
    setShowAutoSpeedAlert(false);
    setShowReportCard(false);
  };

  const handleValidateTranscription = () => {
    if (!studentTranscription.trim() || !sessionTracks[currentTrackIndex]) return;

    const activeTrack = sessionTracks[currentTrackIndex];
    const targetPhrase = activeTrack.text;
    const targetWords = targetPhrase.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").split(/\s+/);
    const studentWords = studentTranscription.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").split(/\s+/);

    // Dynamic alignment comparison
    const diff = targetWords.map((word, idx) => {
      const studentWord = studentWords[idx];
      if (!studentWord) {
        return { word, status: 'missing' as const };
      }
      if (studentWord === word) {
        return { word, status: 'correct' as const };
      }
      return { word: studentWord, status: 'wrong' as const };
    });

    const correctCount = diff.filter(d => d.status === 'correct').length;
    const score = Math.round((correctCount / targetWords.length) * 100);
    const feedback = generateAiFeedback(activeTrack.level, selectedB2ExerciseIndex, diff, score);

    // Get rules for this level
    const rules = LEVEL_METAS_RULES[activeTrack.level] || { minScore: 80 };
    const passed = score >= rules.minScore;

    setValidationResult({
      score,
      graded: true,
      diff,
      aiFeedback: feedback
    });

    // Update track status & score
    setSessionTracks(prev => prev.map((t, i) => i === currentTrackIndex ? {
      ...t,
      status: 'completed' as const,
      score
    } : t));

    if (passed) {
      // Passed this track! Reset attempts
      setAttemptsCount(0);
      setShowAutoSpeedAlert(false);
    } else {
      // Failed. Increment attempts
      const nextAttempts = attemptsCount + 1;
      setAttemptsCount(nextAttempts);
      if (nextAttempts >= 2) {
        setSpeechRate(0.7);
        setShowAutoSpeedAlert(true);
      }
    }
  };

  const handleExitToSelection = () => {
    setPhase('SELECTION');
  };

  const activeTrack = sessionTracks[currentTrackIndex];
  const levelCode = activeTrack ? activeTrack.level : selectedLevel.code;
  const capsule = LEVEL_METAS_RULES[levelCode] || { meta: '', regla: '', minScore: 80 };

  const getNextLevelAdvice = (lvl: string) => {
    switch (lvl) {
      case 'A1': return "Para el nivel A2, enfócate en captar descripciones cotidianas de rutinas, direcciones simples y pasatiempos comunes.";
      case 'A2': return "Para el nivel B1, te aconsejamos aprender conectores lógicos para narrar planes de fin de semana, viajes y experiencias pasadas.";
      case 'B1': return "Para el nivel B2, concéntrate en capturar vocabulario de organización de proyectos escolares, cambio climático, bienestar estudiantil y debates de salud.";
      case 'B2': return "Para el nivel C1, practica expresar puntos de vista críticos sobre noticias actuales, analizar tendencias socioculturales y argumentar con fluidez académica.";
      case 'C1': return "Para el nivel C2, perfecciona la asimilación de debates filosóficos rápidos, dilemas éticos profundos y matices artísticos abstractos.";
      default: return "¡Nivel Máximo! Continúa perfeccionando tu asimilación de discusiones complejas sobre el pensamiento crítico y la oratoria en cualquier entorno cotidiano.";
    }
  };

  const handleCompleteSession = (finalTracks: TrackInstance[]) => {
    const totalScore = finalTracks.reduce((acc, t) => acc + (t.score || 0), 0);
    const avgScore = Math.round(totalScore / (finalTracks.length || 1));
    const isAccredited = avgScore >= 60;
    
    let letterGrade = 'F';
    if (avgScore >= 95) letterGrade = 'A+';
    else if (avgScore >= 85) letterGrade = 'A';
    else if (avgScore >= 70) letterGrade = 'B';
    else if (avgScore >= 60) letterGrade = 'C';

    const currentLevelCode = selectedLevel.code;
    
    // update grades
    setGrades(prev => ({
      ...prev,
      [currentLevelCode]: {
        averageScore: avgScore,
        grade: letterGrade,
        accredited: isAccredited
      }
    }));

    if (isAccredited) {
      // unlock next level
      const levelsOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
      const currentIdx = levelsOrder.indexOf(currentLevelCode);
      if (currentIdx !== -1 && currentIdx < levelsOrder.length - 1) {
        const nextLevelCode = levelsOrder[currentIdx + 1];
        setUnlockedLevels(prev => {
          if (!prev.includes(nextLevelCode)) {
            return [...prev, nextLevelCode];
          }
          return prev;
        });
      }
    }

    setShowReportCard(true);
  };

  const handleNextTrack = () => {
    // Interception for non-A1 restricted levels (teaser)
    if (selectedLevel.code !== 'A1' && !isPremiumUser) {
      setShowPremiumModal(true);
      return;
    }

    if (currentTrackIndex < sessionTracks.length - 1) {
      setCurrentTrackIndex(prev => prev + 1);
      setStudentTranscription('');
      setValidationResult(null);
      setAudioProgress(0);
      setIsPlaying(false);
      setAttemptsCount(0);
      setShowAutoSpeedAlert(false);
    } else {
      handleCompleteSession(sessionTracks);
    }
  };

  return (
    <section id="listening-lab" className="relative w-full bg-black py-20 overflow-hidden z-30">
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-brand-lime/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        <AnimatePresence mode="wait">
          
          {/* FASE 1: INTRODUCCIÓN CINEMÁTICA */}
          {phase === 'INTRO' && (
            <motion.div
              key="intro-phase"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="flex flex-col items-center justify-center min-h-[500px] text-center space-y-8 py-12"
            >
              <motion.div
                animate={{ scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="w-24 h-24 rounded-full bg-gradient-to-tr from-brand-lime to-brand-green flex items-center justify-center p-0.5 shadow-[0_0_50px_rgba(168,211,1,0.25)]"
              >
                <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center">
                  <Headphones className="w-10 h-10 text-brand-lime animate-pulse" />
                </div>
              </motion.div>

              <div className="space-y-4">
                <h2 className="text-4xl md:text-7xl font-extrabold tracking-tighter text-white">
                  AI LISTENING LAB
                </h2>
                <p className="text-sm md:text-base font-mono uppercase tracking-[0.3em] bg-clip-text text-transparent bg-gradient-to-r from-brand-lime via-brand-green to-yellow-300 font-bold">
                  AUDIO IMMERSION MATRIX
                </p>
                <p className="text-gray-400 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
                  Entrena tu oído con dictados adaptativos impulsados por inteligencia artificial de alta precisión. Reconocimiento fonético y transcripción en tiempo real.
                </p>
              </div>

              <button
                onClick={handleStartLab}
                className="group relative px-8 py-4 bg-neutral-900 border-2 border-[#A8D301]/80 rounded-xl transition-all duration-150 ease-out transform -translate-y-[4px] shadow-[0_4px_0_0_#708b00,0_15px_22px_rgba(168,211,1,0.25)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#708b00,0_20px_30px_rgba(168,211,1,0.35)] active:translate-y-0 active:shadow-[0_0px_0_0_#708b00,0_4px_10px_rgba(168,211,1,0.15)] cursor-pointer text-white"
              >
                <div className="absolute inset-0 bg-[#A8D301]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                  INGRESAR AL LABORATORIO <ChevronRight className="w-4 h-4 text-[#A8D301] group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase"
              >
                SCROLL OR CLICK TO ENTER
              </motion.div>
            </motion.div>
          )}

          {/* FASE 2: MATRIZ DE SELECCIÓN DE NIVEL */}
          {phase === 'SELECTION' && (
            <motion.div
              key="selection-phase"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="w-full max-w-4xl mx-auto py-6"
            >
              <div className="bg-[#050505] border border-zinc-900 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#167A00]/5 to-transparent pointer-events-none" />
                
                {/* Header info */}
                <div className="flex flex-col items-center text-center space-y-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center shadow-[0_0_30px_rgba(168,211,1,0.1)]">
                    <Headphones className="w-6 h-6 text-brand-lime" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-3xl font-extrabold text-white flex items-center justify-center gap-2 flex-wrap">
                      MATRIZ DE SELECCIÓN MCER
                      {isPremiumUser && (
                        <span className="inline-flex items-center gap-1 text-[9px] font-black tracking-widest text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 px-2 py-0.5 rounded-full uppercase animate-pulse shadow-[0_0_12px_rgba(234,179,8,0.25)]">
                          👑 PRO ELITE
                        </span>
                      )}
                    </h3>
                    <p className="text-[10px] tracking-widest uppercase font-mono text-brand-lime mt-1">
                      SELECCIONA TU NIVEL DE INMERSIÓN
                    </p>
                  </div>
                </div>

                {/* Dashboard de Progreso "The Mastery Engine" */}
                <div className="mb-8 p-4 bg-zinc-950 border border-brand-lime/20 rounded-2xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div className="space-y-1 md:border-r border-zinc-900 pr-2">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block tracking-wider">PROGRESO DE NIVELES</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-black text-white">{gradesList.filter(g => g.accredited).length}</span>
                      <span className="text-xs text-zinc-500 font-mono">/ 6 NIVELES</span>
                    </div>
                    {/* Tiny progress bar */}
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden mt-1">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-lime to-brand-green transition-all duration-500"
                        style={{ width: `${(gradesList.filter(g => g.accredited).length / 6) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1 md:border-r border-zinc-900 px-2">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block tracking-wider font-mono">PROGRESO GLOBAL</span>
                    <div className="text-xl font-black text-brand-lime font-mono">
                      {Math.round((gradesList.filter(g => g.accredited).length / 6) * 100)}%
                    </div>
                    <span className="text-[8px] text-zinc-500 block uppercase font-bold tracking-widest">DE ACADEMIA COMPLETADO</span>
                  </div>

                  <div className="space-y-1 md:border-r border-zinc-900 px-2">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block tracking-wider font-mono">CALIFICACIÓN PROMEDIO</span>
                    <div className="text-xl font-black text-brand-green font-mono flex items-center gap-1.5">
                      {(() => {
                        const accreditedGrades = gradesList.filter(g => g.accredited);
                        if (accreditedGrades.length === 0) return 'S/C';
                        const sum = accreditedGrades.reduce((acc, curr) => acc + curr.averageScore, 0);
                        const avg = Math.round(sum / accreditedGrades.length);
                        let letter = 'F';
                        if (avg >= 95) letter = 'A+';
                        else if (avg >= 85) letter = 'A';
                        else if (avg >= 70) letter = 'B';
                        else if (avg >= 60) letter = 'C';
                        return `${letter} (${avg}%)`;
                      })()}
                    </div>
                    <span className="text-[8px] text-zinc-500 block uppercase font-bold tracking-widest font-sans">NIVEL DE EXCELENCIA</span>
                  </div>

                  <div className="space-y-1 pl-2">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block tracking-wider">CERTIFICADO TECLINGO</span>
                    <div className="flex items-center gap-1.5 mt-1">
                      {gradesList.filter(g => g.accredited).length >= 4 ? (
                        <div className="flex items-center gap-1 text-[10px] text-brand-lime font-black bg-brand-lime/10 px-2 py-1 rounded-lg border border-brand-lime/30 uppercase animate-bounce">
                          <Award className="w-3.5 h-3.5 text-brand-lime animate-spin" style={{ animationDuration: '3s' }} />
                          <span>¡EMITIDO!</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-bold bg-zinc-900 px-2 py-1 rounded-lg border border-zinc-800 uppercase">
                          <Award className="w-3.5 h-3.5 text-zinc-600" />
                          <span>Mín. 4 niveles (60%)</span>
                        </div>
                      )}
                    </div>
                    <span className="text-[8px] text-zinc-600 block leading-tight">Completa el 60% de la matriz para certificar.</span>
                  </div>
                </div>

                {/* Level grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {dynamicLevels.map((lvl) => {
                    const isSelected = selectedLevel.id === lvl.id;
                    const levelGrade = grades[lvl.code];
                    const isLvlUnlocked = isPremiumUser || unlockedLevels.includes(lvl.code);

                    return (
                      <div
                        key={lvl.id}
                        onClick={() => setSelectedLevel(lvl)}
                        className={`group relative p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
                          isSelected 
                            ? 'bg-gradient-to-b from-brand-lime/10 to-brand-green/5 border-brand-lime shadow-[0_4px_20px_rgba(168,211,1,0.08)]' 
                            : 'bg-neutral-950 border-zinc-900 hover:border-zinc-800'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <span className={`text-2xl font-black font-mono transition-colors ${
                            isSelected ? 'text-brand-lime' : 'text-zinc-500 group-hover:text-zinc-300'
                          }`}>
                            {lvl.code}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {levelGrade?.accredited ? (
                              <span className="text-[9px] font-black font-mono text-black bg-[#A8D301] px-1.5 py-0.5 rounded shadow-[0_0_8px_rgba(168,211,1,0.3)]">
                                ⭐️ {levelGrade.grade}
                              </span>
                            ) : isLvlUnlocked ? (
                              <span className="text-[8px] font-mono font-bold text-zinc-400 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
                                🔓
                              </span>
                            ) : (
                              <span className="text-[8px] font-mono font-bold text-zinc-600 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-900/50">
                                🔒
                              </span>
                            )}
                            <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                              {lvl.tracksCount} pistas
                            </span>
                          </div>
                        </div>
                        <h4 className="text-xs font-bold text-white mb-1">{lvl.title}</h4>
                        <p className="text-[10px] text-zinc-400 leading-relaxed min-h-[40px]">
                          {lvl.description}
                        </p>
                        
                        <div className="mt-3 pt-2.5 border-t border-zinc-900/60 flex items-center justify-between text-[8px] font-mono text-zinc-500">
                          <span>DURACIÓN PROMEDIO:</span>
                          <span className="text-brand-lime font-bold">{lvl.duration}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Selector de Modo de Inmersión */}
                <div className="bg-zinc-950/80 border border-zinc-900 rounded-2xl p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Layers className="w-5 h-5 text-brand-lime animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                        MODO DE INMERSIÓN MIXTA (ESCALERA DE FLUIDEZ)
                        <span className="text-[8px] font-black bg-brand-lime/10 text-brand-lime px-1.5 py-0.5 rounded border border-brand-lime/30 uppercase">
                          RECOMENDADO PRO
                        </span>
                      </h4>
                      <p className="text-[10px] text-zinc-400 leading-relaxed mt-1">
                        Inserta dinámicamente una pista de calentamiento del nivel inferior para consolidar bases y una de estiramiento del nivel superior para expandir tus límites de comprensión.
                      </p>
                    </div>
                  </div>

                  <div className="flex bg-neutral-900 p-1 border border-zinc-800 rounded-xl shrink-0">
                    <button
                      onClick={() => setImmersionMixta(true)}
                      className={`px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all cursor-pointer ${
                        immersionMixta 
                          ? 'bg-[#A8D301] text-black shadow-[0_0_12px_rgba(168,211,1,0.25)]' 
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      ACTIVADO
                    </button>
                    <button
                      onClick={() => setImmersionMixta(false)}
                      className={`px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all cursor-pointer ${
                        !immersionMixta 
                          ? 'bg-zinc-800 text-white' 
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      ESTÁNDAR
                    </button>
                  </div>
                </div>

                {/* B2 Exercise Selector */}
                {selectedLevel.code === 'B2' && (
                  <div className="bg-zinc-950/80 border border-zinc-900 rounded-2xl p-5 mb-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-brand-lime animate-pulse" />
                      <span className="text-xs font-black uppercase tracking-wider text-white">
                        Selección de Desafío Académico (B2 Exercises Deployed)
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-relaxed">
                      Elige uno de los 10 ejercicios del entorno académico y cotidiano para el Nivel B2. Cada uno simula un diálogo real sobre proyectos de campus, salud o medio ambiente:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
                      {B2_EXERCISES.map((ex, idx) => {
                        const isSelected = selectedB2ExerciseIndex === idx;
                        return (
                          <div
                            key={ex.id}
                            onClick={() => setSelectedB2ExerciseIndex(idx)}
                            className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                              isSelected
                                ? 'bg-brand-lime/10 border-brand-lime text-white'
                                : 'bg-neutral-900/60 border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-zinc-300'
                            }`}
                          >
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[9px] font-mono font-black text-brand-lime">{ex.id}</span>
                              <span className="text-[8px] font-mono text-zinc-500 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-850">
                                {ex.title}
                              </span>
                            </div>
                            <h5 className="text-[10px] font-extrabold text-white">{ex.title}</h5>
                            <p className="text-[9px] text-zinc-400 mt-0.5">{ex.challenge}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bottom action bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-900/80">
                  <div className="text-left">
                    <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest block">NIVEL SELECCIONADO</span>
                    <span className="text-xs font-bold text-zinc-300 flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 bg-brand-lime rounded-full" />
                      Nivel {selectedLevel.code} • {selectedLevel.title} {immersionMixta && '• Inmersión Mixta'}
                    </span>
                  </div>

                  <button
                    onClick={handleLevelConfirm}
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-brand-lime to-brand-green border-2 border-[#A8D301] text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#708b00,0_12px_18px_rgba(168,211,1,0.2)] hover:-translate-y-[5px] hover:shadow-[0_5px_0_0_#708b00,0_15px_24px_rgba(168,211,1,0.3)] active:translate-y-0 active:shadow-[0_0px_0_0_#708b00,0_4px_8px_rgba(168,211,1,0.1)]"
                  >
                    {immersionMixta ? 'INICIAR INMERSIÓN MIXTA' : 'INICIAR SESIÓN ESTÁNDAR'}
                  </button>
                </div>

              </div>
            </motion.div>
          )}

          {/* FASE 3: CONSOLA DE DICTADO INTERACTIVA */}
          {phase === 'CONSOLE' && (
            <motion.div
              key="console-phase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="w-full max-w-5xl mx-auto py-4"
            >
              
              {/* Top Navigation */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
                <button
                  onClick={handleExitToSelection}
                  className="text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  <span>REGRESAR A LA MATRIZ</span>
                </button>

                <div className="text-center">
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">AI LISTENING LAB CONSOLE</h3>
                  <span className="text-[8px] tracking-widest uppercase font-black text-brand-lime">
                    MODO DICTADO AUTOMÁTICO • NIVEL {selectedLevel.code}
                  </span>
                </div>

                <div className="px-2.5 py-1 rounded bg-brand-lime/10 border border-brand-lime/20 text-[9px] text-brand-lime font-mono font-bold uppercase">
                  BETA 2.1
                </div>
              </div>

              {/* Console Workspace: Split-screen */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Column Left: Audio Reproductor & Control */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                  
                  {/* Escalera de Fluidez: Session Tracks Playlist Stepper */}
                  {sessionTracks.length > 1 && (
                    <div className="bg-[#020202] border border-zinc-900 rounded-3xl p-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase">
                        <span className="flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-brand-lime" />
                          Escalera de Fluidez (Inmersión Mixta)
                        </span>
                        <span className="text-brand-lime font-mono">TRACK {currentTrackIndex + 1} DE {sessionTracks.length}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {sessionTracks.map((track, i) => {
                          const isActive = currentTrackIndex === i;
                          const isCompleted = track.status === 'completed';
                          return (
                            <button
                              key={i}
                              onClick={() => {
                                setCurrentTrackIndex(i);
                                setStudentTranscription('');
                                setValidationResult(null);
                                setAudioProgress(0);
                                setIsPlaying(false);
                              }}
                              className={`relative p-2 rounded-xl border text-left transition-all cursor-pointer ${
                                isActive 
                                  ? 'bg-zinc-900 border-brand-lime shadow-[0_0_12px_rgba(168,211,1,0.1)]' 
                                  : 'bg-black border-zinc-900 hover:border-zinc-800'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-[8px] font-mono font-black uppercase ${
                                  track.type === 'consolidation' 
                                    ? 'text-blue-400' 
                                    : track.type === 'core' 
                                    ? 'text-brand-lime' 
                                    : 'text-purple-400'
                                }`}>
                                  {track.type === 'consolidation' ? 'Calentamiento' : track.type === 'core' ? 'Foco Base' : 'Estiramiento'}
                                </span>
                                {isCompleted && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                                )}
                              </div>
                              <h5 className="text-[10px] font-bold text-white truncate">{track.label}</h5>
                              
                              {isCompleted && track.score !== undefined && (
                                <span className="text-[8px] font-mono text-brand-lime font-black absolute bottom-1 right-2">
                                  {track.score}%
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedLevel.code === 'B2' && (
                    <div className="bg-[#020202] border border-zinc-900 rounded-3xl p-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase">
                        <span className="flex items-center gap-1">
                          <Sliders className="w-3.5 h-3.5 text-brand-lime animate-pulse" />
                          Ejercicio Activo (B2 Matrix)
                        </span>
                        <span className="text-zinc-600 font-mono">{B2_EXERCISES[selectedB2ExerciseIndex].id}</span>
                      </div>
                      
                      <div className="relative">
                        <select
                          value={selectedB2ExerciseIndex}
                          onChange={(e) => {
                            const newIdx = parseInt(e.target.value, 10);
                            setSelectedB2ExerciseIndex(newIdx);
                            // Rebuild tracks with new exercise index
                            const tracks = buildSessionTracks('B2', immersionMixta, newIdx);
                            setSessionTracks(tracks);
                            setCurrentTrackIndex(tracks.length > 1 ? 1 : 0);
                            setStudentTranscription('');
                            setValidationResult(null);
                            setAudioProgress(0);
                            setIsPlaying(false);
                          }}
                          className="w-full bg-zinc-950 border border-zinc-900 hover:border-zinc-800 text-zinc-300 text-xs py-2 px-3 rounded-xl focus:outline-none focus:border-brand-lime cursor-pointer appearance-none font-sans font-bold"
                        >
                          {B2_EXERCISES.map((ex, idx) => (
                            <option key={idx} value={idx} className="bg-black text-white">
                              {ex.id} - {ex.title} ({ex.challenge})
                            </option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-zinc-500">
                          <ChevronRight className="w-4 h-4 rotate-90" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Reproductor */}
                  <div className="bg-[#020202] border border-zinc-900 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden flex-1 min-h-[300px]">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#167A00]/5 to-transparent pointer-events-none" />

                    <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase border-b border-zinc-900 pb-3">
                      <span>REPRODUCTOR DE AUDIO</span>
                      <span className="text-brand-green flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
                        SEÑAL ACTIVA
                      </span>
                    </div>

                    {/* CD/Audio Disc animation visualizer */}
                    <div className="my-auto py-4 flex flex-col items-center space-y-4">
                      <div className="relative w-28 h-28 flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: isPlaying ? 360 : 0 }}
                          transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                          className="w-full h-full rounded-full border-2 border-zinc-800 p-1 bg-zinc-950 flex items-center justify-center relative"
                        >
                          {/* Inner patterns */}
                          <div className="w-full h-full rounded-full border border-zinc-900 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(40,225,1,0.15)_0%,transparent_75%)]">
                            <FileAudio className="w-8 h-8 text-brand-lime opacity-45" />
                          </div>
                        </motion.div>

                        {/* Interactive glow ring */}
                        {isPlaying && (
                          <span className="absolute inset-0 border border-brand-lime rounded-full animate-ping opacity-30" />
                        )}
                      </div>

                      <div className="text-center">
                        <h4 className="text-xs font-black uppercase text-white tracking-widest">
                          {sessionTracks[currentTrackIndex]?.audioFile || MOCK_PHRASES[selectedLevel.code].audioFile}
                        </h4>
                        <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-mono mt-0.5 block">
                          TECLINGO CONCENTRATE AUDIO STREAM
                        </span>
                      </div>
                    </div>

                    {/* Controls & Speech rate slider */}
                    <div className="space-y-4 mt-auto">
                      
                      {/* Audio Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[8px] font-mono text-zinc-500 uppercase">
                          <span>PROGRESO DE PISTA</span>
                          <span>{Math.round(audioProgress)}%</span>
                        </div>
                        <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-gradient-to-r from-brand-lime to-brand-green"
                            style={{ width: `${audioProgress}%` }}
                          />
                        </div>
                      </div>

                      {/* Main Playback Bar */}
                      <div className="flex items-center justify-center gap-4 py-1">
                        <button
                          onClick={handleResetAudio}
                          className="w-8 h-8 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                          title="Reiniciar pista"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-lime to-brand-green hover:shadow-[0_0_20px_rgba(168,211,1,0.25)] flex items-center justify-center text-black font-extrabold transition-all cursor-pointer"
                        >
                          {isPlaying ? <Pause className="w-5 h-5 text-black" /> : <Play className="w-5 h-5 text-black translate-x-0.5" />}
                        </button>

                        <button
                          onClick={() => setShowHints(!showHints)}
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                            showHints 
                              ? 'bg-brand-lime/10 border-brand-lime text-brand-lime font-bold' 
                              : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-white'
                          }`}
                          title="Ayuda / Pistas"
                        >
                          <HelpCircle className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Speech Rate Speed Selector */}
                      <div className="bg-zinc-950 p-3 rounded-2xl border border-zinc-900/80 space-y-2">
                        <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
                          <span className="flex items-center gap-1"><Sliders className="w-3 h-3 text-brand-lime" /> VELOCIDAD (SPEECH RATE)</span>
                          <span className="text-brand-lime font-bold">{speechRate.toFixed(1)}x</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="1.5"
                          step="0.15"
                          value={speechRate}
                          onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                          className="w-full accent-brand-lime h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-[8px] text-zinc-600 font-mono">
                          <span>0.5x (SLOW)</span>
                          <span>1.0x (NATIVO)</span>
                          <span>1.5x (FAST)</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Hidden Visual References / Help card */}
                  <div className="bg-[#020202] border border-zinc-900 rounded-3xl p-4 space-y-2.5">
                    <span className="text-[9px] text-zinc-500 font-bold uppercase select-none block">
                      RECURSOS / PALABRAS PISTAS
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {showHints ? (
                        (sessionTracks[currentTrackIndex]?.hints || MOCK_PHRASES[selectedLevel.code].hints).map((hint, idx) => (
                          <span 
                            key={idx}
                            className="text-[9px] font-mono font-bold bg-brand-lime/10 border border-brand-lime/20 text-brand-lime px-2 py-0.5 rounded"
                          >
                            {hint}
                          </span>
                        ))
                      ) : (
                        <span className="text-[9px] text-zinc-600 italic">
                          Las pistas visuales se mostrarán aquí al hacer clic en el botón (?) del reproductor.
                        </span>
                      )}
                    </div>
                  </div>

                </div>

                {/* Column Right: Dictation Lab Workspace */}
                <div className="lg:col-span-7 flex flex-col gap-5">
                  
                  {/* Console work board */}
                  <div className="bg-[#020202] border border-zinc-900 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden flex-1">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#28E101]/2 to-transparent pointer-events-none" />

                    <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase border-b border-zinc-900 pb-3">
                      <span className="flex items-center gap-1.5"><Keyboard className="w-3.5 h-3.5 text-brand-lime" /> AI DICTATION LAB</span>
                      <span>SOPORTE DE TECLADO: ACTIVO</span>
                    </div>

                    {/* CÁPSULA DE CONTEXTO ACADÉMICO */}
                    <div className="mt-3 p-3.5 bg-brand-lime/5 border border-brand-lime/20 rounded-2xl flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-black uppercase tracking-wider text-brand-lime flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-brand-lime animate-pulse" />
                          CÁPSULA DE CONTEXTO ({levelCode})
                        </span>
                        <span className="text-[9px] font-mono font-black text-white bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded">
                          REGLA: MIN {capsule.minScore}%
                        </span>
                      </div>
                      <p className="text-[10.5px] leading-relaxed text-zinc-300 font-sans">
                        <strong className="text-white font-extrabold">[META]:</strong> {capsule.meta}
                      </p>
                      <p className="text-[10px] leading-relaxed text-zinc-400 font-sans">
                        <strong className="text-white font-extrabold">[REGLA]:</strong> {capsule.regla}
                      </p>
                    </div>

                    {/* Intelligent Speed Difficulty alert */}
                    {showAutoSpeedAlert && (
                      <div className="mt-2.5 p-3 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5 animate-bounce" />
                        <div>
                          <span className="text-[9.5px] font-bold text-red-400 uppercase block">INTELLIGENT ASSISTANCE SYSTEM</span>
                          <p className="text-[10px] text-zinc-300 leading-normal mt-0.5">
                            Detección de dificultad en vocabulario avanzado. Reduciendo velocidad para asegurar precisión fonética.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Text area input dictation */}
                    <div className="my-auto py-4 space-y-3 flex-1 flex flex-col">
                      <label className="text-[10px] font-mono text-zinc-400 block uppercase">
                        TRANSCRIPCIÓN DEL ALUMNO (ESCRIBE LO QUE ESCUCHAS):
                      </label>
                      <textarea
                        value={studentTranscription}
                        onChange={(e) => {
                          setStudentTranscription(e.target.value);
                          if (validationResult) setValidationResult(null); // reset result on change
                        }}
                        disabled={validationResult?.graded}
                        placeholder="Comienza a reproducir el audio del módulo a la izquierda y transcribe la frase exacta que alcances a percibir aquí..."
                        className="w-full flex-1 min-h-[140px] p-4 rounded-2xl bg-zinc-950 border border-zinc-900 text-xs md:text-sm text-gray-200 placeholder-zinc-700 focus:outline-none focus:border-brand-lime transition-all resize-none font-sans leading-relaxed"
                      />
                    </div>

                    {/* Action validate buttons */}
                    <div className="space-y-3">
                      
                      {/* Interactive score grading banner if completed */}
                      <AnimatePresence>
                        {validationResult?.graded && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="p-4 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] text-zinc-500 font-bold uppercase">RESULTADO DEL GRADUADO</span>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold">Similitud global:</span>
                                <span className={`text-base font-black ${validationResult.score >= capsule.minScore ? 'text-brand-green' : 'text-yellow-500'}`}>
                                  {validationResult.score}%
                                </span>
                              </div>
                            </div>

                            {/* Word-by-word diff output */}
                            <div className="flex flex-wrap gap-1 bg-black p-3 rounded-xl border border-zinc-900 max-h-[100px] overflow-y-auto">
                              {validationResult.diff.map((item, idx) => (
                                <span 
                                  key={idx}
                                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                    item.status === 'correct' 
                                      ? 'bg-brand-green/10 text-brand-green' 
                                      : item.status === 'wrong'
                                      ? 'bg-yellow-500/10 text-yellow-500 line-through'
                                      : 'bg-red-500/10 text-red-500 italic'
                                  }`}
                                >
                                  {item.word}
                                </span>
                              ))}
                            </div>

                            {/* Status indicator badge */}
                            <div className="my-1">
                              {validationResult.score >= capsule.minScore ? (
                                <div className="p-2.5 bg-brand-green/10 border border-brand-green/20 rounded-lg text-[10px] text-brand-green font-bold flex items-center gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" />
                                  ¡META SUPERADA! Felicidades compadre, has demostrado un dominio excelente. ¡Sigue así!
                                </div>
                              ) : (
                                <div className="p-2.5 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-[10px] text-yellow-500 font-bold flex items-center gap-2">
                                  <AlertCircle className="w-3.5 h-3.5 text-yellow-500" />
                                  No has alcanzado el umbral requerido del {capsule.minScore}%. Te recomendamos escuchar de nuevo.
                                </div>
                              )}
                            </div>

                            {/* AI Expert technical feedback */}
                            {validationResult.aiFeedback && (
                              <div className="bg-brand-lime/5 border border-brand-lime/10 rounded-xl p-3 text-[11px] leading-relaxed text-zinc-300 font-sans">
                                <span className="font-extrabold text-brand-lime block mb-1 uppercase tracking-wider text-[9px] flex items-center gap-1.5">
                                  <Sparkles className="w-3.5 h-3.5 text-brand-lime animate-pulse" />
                                  AI EVALUACIÓN EXPERTA (MÉTRICA MCER {levelCode})
                                </span>
                                {validationResult.aiFeedback}
                              </div>
                            )}

                            <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500">
                              <span>VERDE: CORRECTO | AMARILLO: PALABRA AJENA | ROJO: OMITIDA</span>
                              <button 
                                onClick={() => {
                                  setStudentTranscription('');
                                  setValidationResult(null);
                                }}
                                className="text-brand-lime font-black uppercase flex items-center gap-1 cursor-pointer"
                              >
                                <RefreshCw className="w-3 h-3" /> INTENTAR DE NUEVO
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex flex-col gap-3">
                        {!validationResult?.graded ? (
                          <button
                            onClick={handleValidateTranscription}
                            disabled={!studentTranscription.trim()}
                            className="w-full py-4 bg-gradient-to-r from-brand-lime to-brand-green border-2 border-[#A8D301] disabled:from-zinc-900 disabled:to-zinc-900 text-black disabled:text-zinc-600 text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out flex items-center justify-center gap-2 cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#708b00,0_15px_20px_rgba(168,211,1,0.25)] hover:-translate-y-[5px] hover:shadow-[0_5px_0_0_#708b00,0_20px_30px_rgba(168,211,1,0.35)] active:translate-y-0 active:shadow-[0_0px_0_0_#708b00,0_4px_10px_rgba(168,211,1,0.15)] disabled:transform-none disabled:shadow-none"
                          >
                            <Check className="w-4 h-4" />
                            <span>VALIDAR TRANSCRIPCIÓN</span>
                          </button>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-3 w-full">
                            {validationResult.score >= capsule.minScore ? (
                              <button
                                onClick={handleNextTrack}
                                className="flex-1 py-4 bg-gradient-to-r from-brand-lime to-brand-green border-2 border-[#A8D301] text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out flex items-center justify-center gap-2 cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#708b00,0_15px_20px_rgba(168,211,1,0.25)] hover:-translate-y-[5px] hover:shadow-[0_5px_0_0_#708b00,0_20px_30px_rgba(168,211,1,0.35)] active:translate-y-0 active:shadow-[0_0px_0_0_#708b00,0_4px_10px_rgba(168,211,1,0.15)]"
                              >
                                <ChevronRight className="w-4 h-4" />
                                <span>{currentTrackIndex === sessionTracks.length - 1 ? 'VER REPORTE DE GRADUACIÓN' : 'SIGUIENTE PISTA'}</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  setStudentTranscription('');
                                  setValidationResult(null);
                                }}
                                className="flex-1 py-4 bg-zinc-900 border-2 border-zinc-850 text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out flex items-center justify-center gap-2 cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#222,0_15px_20px_rgba(0,0,0,0.5)] hover:-translate-y-[5px] active:translate-y-0"
                              >
                                <RefreshCw className="w-4 h-4" />
                                <span>INTENTAR DE NUEVO</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* Warning guideline helper banner */}
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-brand-lime shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] font-bold text-white uppercase block">CONSEJO PARA LA TRANSCRIPCIÓN:</span>
                      <p className="text-[9.5px] text-zinc-400 leading-normal mt-0.5">
                        La IA evaluará los signos gramaticales de forma flexible, pero se enfoca críticamente en que captures todos los términos. Te sugerimos reproducir el audio a velocidad reducida (0.7x) si tienes dificultades.
                      </p>
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
        
      </div>

      {/* OVERLAY MODAL: REPORTE RESUMEN DE GRADUACIÓN DE ESTIRAMIENTO */}
      <AnimatePresence>
        {showReportCard && (() => {
          const totalScore = sessionTracks.reduce((acc, t) => acc + (t.score || 0), 0);
          const avgScore = Math.round(totalScore / (sessionTracks.length || 1));
          const isAccredited = avgScore >= 60;
          
          let letterGrade = 'F';
          if (avgScore >= 95) letterGrade = 'A+';
          else if (avgScore >= 85) letterGrade = 'A';
          else if (avgScore >= 70) letterGrade = 'B';
          else if (avgScore >= 60) letterGrade = 'C';

          const mentorResult = getMentorFeedback(selectedLevel.code, avgScore);
          const totalCompletedLevels = gradesList.filter(g => g.accredited).length;
          const globalPercent = Math.round((totalCompletedLevels / 6) * 100);
          const hasCertificate = globalPercent >= 60;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="w-full max-w-2xl bg-[#030303] border-2 border-brand-lime/30 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_0_50px_rgba(168,211,1,0.15)] my-8 animate-fade-in"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-lime/5 rounded-full blur-[80px] pointer-events-none" />
                
                <div className="text-center space-y-3">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-tr ${isAccredited ? 'from-brand-lime to-brand-green' : 'from-red-500 to-red-700'} flex items-center justify-center p-0.5 mx-auto shadow-[0_0_30px_rgba(168,211,1,0.2)]`}>
                    <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center">
                      <Award className={`w-8 h-8 ${isAccredited ? 'text-brand-lime' : 'text-red-500'} animate-pulse`} />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <span className={`text-[10px] font-black tracking-[0.3em] ${isAccredited ? 'text-brand-lime' : 'text-red-400'} block uppercase`}>
                      {isAccredited ? '¡PRIMER PASO COMPLETADO CON ÉXITO!' : 'SECCIÓN NO ACREDITADA'}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                      {isAccredited ? 'LOGRO ALCANZADO EN TECLINGO' : 'REPORTE DE EVALUACIÓN TECLINGO'}
                    </h3>
                    <p className="text-[11px] text-zinc-500 font-mono uppercase">
                      NIVEL ACADÉMICO: {selectedLevel.code} • {selectedLevel.title}
                    </p>
                  </div>
                </div>

                {/* Grid with statistics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                  <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 text-center space-y-1">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block">PALABRAS PROCESADAS</span>
                    <div className="text-xl font-black text-white font-mono">
                      {sessionTracks.reduce((acc, t) => acc + t.text.split(/\s+/).length, 0)}
                    </div>
                    <span className="text-[8px] text-zinc-600 font-mono">EN ESTA ESCALERA</span>
                  </div>
                  
                  <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 text-center space-y-1">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block">SIMILITUD PROM.</span>
                    <div className="text-xl font-black text-brand-lime font-mono">
                      {avgScore}%
                    </div>
                    <span className="text-[8px] text-zinc-600 font-mono">SOBRE EL CANAL AUDIO</span>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 text-center space-y-1">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block">CALIFICACIÓN</span>
                    <div className={`text-2xl font-black font-mono ${isAccredited ? 'text-brand-lime' : 'text-red-500'}`}>
                      {letterGrade}
                    </div>
                    <span className="text-[8px] text-zinc-600 font-mono">ESCALA DE DESEMPEÑO</span>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 text-center space-y-1 col-span-2 sm:col-span-1">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase block">ESTADO</span>
                    <div className={`text-sm font-black uppercase tracking-wider py-1 rounded ${isAccredited ? 'text-brand-lime bg-brand-lime/10 border border-brand-lime/20' : 'text-red-400 bg-red-950/20 border border-red-900/30'}`}>
                      {isAccredited ? 'Aprobado' : 'Repetir'}
                    </div>
                    <span className="text-[8px] text-zinc-600 font-mono">MÍNIMO REQUERIDO 60%</span>
                  </div>
                </div>

                {/* Mentor Feedback (Compadre / Mentor de Élite) */}
                <div className={`mt-6 p-4 rounded-2xl border ${isAccredited ? 'bg-brand-lime/5 border-brand-lime/20' : 'bg-red-950/10 border-red-900/20'} space-y-2`}>
                  <div className="flex items-center gap-2">
                    <Sparkles className={`w-4 h-4 ${isAccredited ? 'text-brand-lime animate-spin' : 'text-red-400'}`} style={{ animationDuration: '4s' }} />
                    <span className={`text-[10px] font-black uppercase tracking-wider ${isAccredited ? 'text-brand-lime' : 'text-red-400'}`}>
                      MANDATO DE EVALUACIÓN DEL COMPADRE MENTOR:
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white">{mentorResult.title}</h4>
                  <p className="text-[11.5px] leading-relaxed text-zinc-300 font-sans">
                    {mentorResult.text}
                  </p>
                </div>

                {/* Certificate of Competency (If >= 60% Global progress) */}
                {hasCertificate && (
                  <div className="mt-6 p-5 bg-gradient-to-b from-[#111] to-[#050505] border-2 border-yellow-500/40 rounded-2xl relative overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.15)] animate-bounce" style={{ animationDuration: '4s' }}>
                    <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-yellow-500/10 border border-yellow-500/30 rounded-xl shrink-0">
                        <Award className="w-8 h-8 text-yellow-500 animate-pulse" />
                      </div>
                      <div className="space-y-1 flex-1 text-left">
                        <span className="text-[8.5px] font-extrabold tracking-widest text-yellow-500 uppercase block">
                          RECONOCIMIENTO DE ÉLITE TECLINGO
                        </span>
                        <h4 className="text-sm font-black text-white uppercase tracking-tight">
                          CERTIFICADO DE COMPETENCIA AUDITIVA
                        </h4>
                        <p className="text-[10.5px] text-zinc-300 leading-relaxed font-sans">
                          Se otorga formalmente al alumno <span className="font-bold text-yellow-400">rmtecnologiascontables@gmail.com</span> por haber completado exitosamente más del <span className="font-bold text-yellow-400">60% de la Matriz de Inmersión Auditiva</span> bajo los estrictos criterios de la escala de calificación académica MCER.
                        </p>
                        <div className="pt-2 flex justify-between items-center text-[8px] font-mono text-zinc-500">
                          <span>EMISIÓN OFICIAL TECLINGO S.A.</span>
                          <span>ID: CERT-LST-{selectedLevel.code}-{(Math.random() * 10000).toFixed(0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* THE PRO GATEWAY CTA FOR NON-PREMIUM USERS */}
                {!isPremiumUser && isAccredited && (
                  <div className="mt-6 p-5 bg-gradient-to-r from-neutral-950 via-[#0e1601] to-neutral-950 border-2 border-brand-lime/30 rounded-2xl relative overflow-hidden shadow-[0_0_25px_rgba(168,211,1,0.12)]">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lime/5 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex flex-col md:flex-row items-center justify-between gap-5">
                      <div className="space-y-1.5 text-left flex-1">
                        <div className="flex items-center gap-1.5">
                          <Crown className="w-4 h-4 text-brand-lime animate-bounce" />
                          <span className="text-[9px] font-black tracking-[0.2em] text-brand-lime uppercase block">
                            ¡NIVEL {selectedLevel.code} ACREDITADO CON ÉXITO!
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-white">
                          ¡Nivel {selectedLevel.code} Acreditado con éxito!
                        </h4>
                        <p className="text-[10.5px] text-zinc-300 leading-relaxed font-sans">
                          Para continuar tu camino hacia la fluidez real y desbloquear los niveles avanzados (A2, B1, B2, C1 y C2), activa tu Cuenta PRO Elite hoy mismo.
                        </p>
                      </div>
                      
                      <button
                        onClick={() => setShowPremiumModal(true)}
                        className="w-full md:w-auto shrink-0 px-6 py-3 bg-[#A8D301] text-black text-[11px] font-black uppercase tracking-[0.15em] rounded-xl hover:bg-[#bce60c] hover:shadow-[0_0_20px_rgba(168,211,1,0.4)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 transform hover:-translate-y-[2px]"
                      >
                        <Crown className="w-3.5 h-3.5" />
                        <span>ACTIVAR CUENTA PRO</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Advice panel for next level */}
                {isAccredited && (
                  <div className="mt-4 p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-1.5">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase block tracking-wider">
                      CONSEJO TÁCTICO PARA EL SIGUIENTE NIVEL:
                    </span>
                    <p className="text-[11px] leading-relaxed text-zinc-400">
                      {getNextLevelAdvice(selectedLevel.code)}
                    </p>
                  </div>
                )}

                {/* Action buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  {!isAccredited && (
                    <button
                      onClick={() => {
                        setShowReportCard(false);
                        // Reload current level tracks
                        const reTracks = dynamicLevels.find(l => l.code === selectedLevel.code);
                        if (reTracks) {
                          // Force state clean up and retry
                          setStudentTranscription('');
                          setValidationResult(null);
                          setAttemptsCount(0);
                          setAudioProgress(0);
                          setIsPlaying(false);
                          setCurrentTrackIndex(0);
                        }
                      }}
                      className="flex-1 py-4 bg-zinc-900 border-2 border-zinc-800 hover:border-zinc-700 text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>REPETIR ESTE NIVEL</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (isAccredited && !isPremiumUser) {
                        setShowPremiumModal(true);
                      } else {
                        setShowReportCard(false);
                        setPhase('SELECTION');
                      }
                    }}
                    className="flex-1 py-4 bg-gradient-to-r from-brand-lime to-brand-green border-2 border-[#A8D301] text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out flex items-center justify-center gap-2 cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#708b00,0_15px_20px_rgba(168,211,1,0.25)] hover:-translate-y-[5px] active:translate-y-0"
                  >
                    <span>
                      {isAccredited 
                        ? (selectedLevel.code === 'A1' ? 'DESBLOQUEAR SIGUIENTE NIVEL (A2)' : 'CONTINUAR APRENDIZAJE') 
                        : 'REGRESAR E INTENTAR OTRO'}
                    </span>
                  </button>
                </div>

              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* OVERLAY MODAL: THE PRO GATEWAY PRE CONVERSOR (PREMIUM SIGNUP) */}
      <AnimatePresence>
        {showPremiumModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-full max-w-lg bg-neutral-950 border-2 border-brand-lime/40 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_0_50px_rgba(168,211,1,0.25)] my-8"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-lime/5 rounded-full blur-[60px] pointer-events-none" />
              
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
                      <div className="p-1 bg-brand-lime/10 border border-brand-lime/20 rounded mt-0.5">
                        <Check className="w-3 h-3 text-brand-lime" />
                      </div>
                      <div className="space-y-0.5 text-left">
                        <h4 className="text-[11px] font-bold text-white uppercase tracking-wide">Acceso Ilimitado C1/C2</h4>
                        <p className="text-[10px] text-zinc-400">Domina los acentos rápidos y tecnicismos con las pistas de mayor dificultad.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="p-1 bg-brand-lime/10 border border-brand-lime/20 rounded mt-0.5">
                        <Check className="w-3 h-3 text-brand-lime" />
                      </div>
                      <div className="space-y-0.5 text-left">
                        <h4 className="text-[11px] font-bold text-white uppercase tracking-wide">Análisis de Errores con IA</h4>
                        <p className="text-[10px] text-zinc-400">Reportes personalizados históricos de tus dictados para corregir patrones fonéticos.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="p-1 bg-brand-lime/10 border border-brand-lime/20 rounded mt-0.5">
                        <Check className="w-3 h-3 text-brand-lime" />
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

                  {/* CTA button */}
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setPremiumStep('LOADING');
                        setTimeout(() => {
                          setIsPremiumUser(true);
                          setPremiumStep('SUCCESS');
                        }, 1200);
                      }}
                      className="w-full py-4 bg-gradient-to-r from-brand-lime to-[#A8D301] text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#708b00,0_15px_20px_rgba(168,211,1,0.25)] hover:-translate-y-[5px] active:translate-y-0 font-bold"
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
                    <div className="absolute inset-0 rounded-full border-4 border-brand-lime border-t-transparent animate-spin" />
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
                      // If they were on the report card, let's also close it to let them enjoy selecting newly unlocked levels
                      setShowReportCard(false);
                      setPhase('SELECTION');
                    }}
                    className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-150 ease-out cursor-pointer font-bold"
                  >
                    EMPEZAR MI EXPERIENCIA ELITE
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
