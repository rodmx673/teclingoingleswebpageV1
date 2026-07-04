'use client'

import React, { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  GraduationCap, SendHorizontal, Bot, Sparkles, Languages, CheckCircle2, 
  HelpCircle, RefreshCw, BookOpen, AlertCircle, Award, Terminal, Zap, ChevronRight 
} from "lucide-react"
import { cn } from "../../lib/utils"
import { useApp } from "../../context/AppContext"
import { useFreemiumGate } from "../../hooks/useFreemiumGate"
import { PremiumModal } from "./PremiumModal"

interface GrammarChallenge {
  id: string;
  topic: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  prompt: string;
  helper: string;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot" | "system";
  text: string;
  timestamp: Date;
  analysis?: {
    level: string;
    score: number;
    syntaxOk: boolean;
    feedback: string;
    details: Array<{ type: string; desc: string; original: string; suggested: string }>;
  };
}

const GRAMMAR_CHALLENGES: GrammarChallenge[] = [
  {
    id: "ch-1",
    topic: "Present Simple for Routines",
    level: "A1",
    prompt: "Describe what you do every morning before going to school. (Hint: Use Present Simple verbs like wake up, brush, eat).",
    helper: "Example: 'I wake up at 6 AM, brush my teeth, and eat a healthy breakfast.'"
  },
  {
    id: "ch-1b",
    topic: "Present Simple - Favorite Meal",
    level: "A1",
    prompt: "Describe your favorite meal of the day and why. (Hint: Use Present Simple verbs like love, eat, taste, because it is).",
    helper: "Example: 'My favorite meal is dinner because I eat warm tacos with my family.'"
  },
  {
    id: "ch-1c",
    topic: "Articles & Plurals - School Backpack",
    level: "A1",
    prompt: "What are three things you have in your school backpack? (Hint: Use articles 'a'/'an', plurals, and 'have'/'has').",
    helper: "Example: 'I have a red notebook, an eraser, and three pencils in my backpack.'"
  },
  {
    id: "ch-2",
    topic: "Past Simple & Sequence Connectors",
    level: "A2",
    prompt: "Tell me about a trip you took last weekend. (Hint: Use Past Simple verbs and sequence connectors like then, after that, next).",
    helper: "Example: 'First, we traveled to the lake, then we swam, and after that we went home.'"
  },
  {
    id: "ch-2b",
    topic: "Past Simple - Helping a Friend",
    level: "A2",
    prompt: "Tell me about a time you helped a friend at school. (Hint: Use Past Simple verbs like helped, explained, shared).",
    helper: "Example: 'Yesterday, I helped my classmate with math and shared my homework notes.'"
  },
  {
    id: "ch-2c",
    topic: "Future Desires - Would Like",
    level: "A2",
    prompt: "What would you like to do next weekend? (Hint: Use the 'would like to' or 'would love to' structure to express desires).",
    helper: "Example: 'Next weekend, I would like to visit my grandparents and I would love to watch a movie.'"
  },
  {
    id: "ch-3",
    topic: "Conditionals (Type 2) for Hypotheses",
    level: "B1",
    prompt: "If you could change one thing about your neighborhood, what would it be? (Hint: Use 'If I could change... I would...').",
    helper: "Example: 'If I could change one thing, I would add more green parks.'"
  },
  {
    id: "ch-4",
    topic: "Passive Voice & Comparatives",
    level: "B2",
    prompt: "Discuss the advantages and disadvantages of studying with friends. (Hint: Use passive voice like 'is believed' or comparatives like 'more effective than').",
    helper: "Example: 'Studying with friends is believed to be more effective than studying alone.'"
  },
  {
    id: "ch-5",
    topic: "Modal Perfects & Contrast",
    level: "C1",
    prompt: "Analyze the impact of social media on modern friendship dynamics. (Hint: Use modal perfects like 'should have' or contrast connectors like 'although', 'despite', 'nevertheless').",
    helper: "Example: 'Although social media connects us, it might have weakened deep bonds; some argue we should have spent more time face-to-face.'"
  },
  {
    id: "ch-6",
    topic: "Inversion & Formal Register",
    level: "C1",
    prompt: "Discuss the necessity of arts education in the school curriculum. (Hint: Use negative or restrictive inversion like 'Not only do we need...' or 'Under no circumstances should we...').",
    helper: "Example: 'Not only do we need arts in schools, but it also develops crucial empathy.'"
  },
  {
    id: "ch-7",
    topic: "Subjunctive & Emphatic Mood",
    level: "C2",
    prompt: "Critically evaluate the role of empathy in our local community. (Hint: Use subjunctive expressions like 'It is essential that everyone understand...' or emphatic cleft sentences like 'What we need is...').",
    helper: "Example: 'It is vital that our community foster empathy; what we truly need is genuine connection.'"
  },
  {
    id: "ch-8",
    topic: "Indirect Speech & Subordination",
    level: "C2",
    prompt: "Reflect on a philosophical dilemma regarding time management in daily life. (Hint: Use advanced indirect structures or complex noun/adjective clauses).",
    helper: "Example: 'Sages have long questioned whether managing time rigidly might restrict spontaneous joy.'"
  }
]

export function AITutorCockpit({ 
  selectedLevel: propLevel, 
  onLevelSelect 
}: { 
  selectedLevel?: "A1" | "A2" | "B1" | "B2" | "C1" | "C2"; 
  onLevelSelect?: (lvl: "A1" | "A2" | "B1" | "B2" | "C1" | "C2") => void 
}) {
  const { stats, addXp } = useApp()
  const [selectedLevel, setSelectedLevelState] = useState<"A1" | "A2" | "B1" | "B2" | "C1" | "C2" | string>("A1")

  const {
    isPremiumUser,
    interactionCount,
    incrementInteraction,
    isLocked,
    showPremiumModal,
    setShowPremiumModal
  } = useFreemiumGate(selectedLevel);

  useEffect(() => {
    if (propLevel) {
      setSelectedLevelState(propLevel)
    }
  }, [propLevel])

  const setSelectedLevel = (lvl: "A1" | "A2" | "B1" | "B2" | "C1" | "C2") => {
    setSelectedLevelState(lvl)
    if (onLevelSelect) {
      onLevelSelect(lvl)
    }
  }
  const [activeChallenge, setActiveChallenge] = useState<GrammarChallenge>(GRAMMAR_CHALLENGES[0])
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "tutor-welcome",
      sender: "bot",
      text: "👋 ¡Hola, compadre! Soy **ATHENA**, tu **Tutor de Gramática Inmersiva**.\n\nMi objetivo es ayudarte a estructurar tu inglés para situaciones académicas y de la vida cotidiana con absoluta precisión bajo los estándares del **Marco Común Europeo de Referencia (MCER)**.\n\nElige un nivel o un reto de gramática abajo, escribe una respuesta y realizaré un **Análisis Sintáctico, de Vocabulario y Estilo** instantáneo con feedback estructurado.",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    "PARSER_ENGINE: BILINGUAL_MCER_READY",
    "LEXICAL_DB: LOADED_V2.4",
    "GRAMMAR_HEURISTICS: COMPLIANT_CEFR"
  ])

  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  // Randomize some system logs for beautiful immersion
  useEffect(() => {
    const interval = setInterval(() => {
      const logs = [
        "SYNTAX_PARSER: ACTIVE",
        "CEFR_ALIGNMENT: VERIFIED",
        "LEXICAL_DENSITY: HIGH",
        "PREPOSITION_SCAN: OK",
        "COGNITIVE_SENSING: STABLE"
      ]
      setTelemetryLogs((prev) => [logs[Math.floor(Math.random() * logs.length)], prev[0]].slice(0, 3))
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  const handleSelectChallenge = (ch: GrammarChallenge) => {
    setActiveChallenge(ch)
    setSelectedLevel(ch.level)
    
    // Add a system message indicating challenge switch
    setMessages((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        sender: "system",
        text: `📌 Reto de Gramática Seleccionado: ${ch.topic} (${ch.level})`,
        timestamp: new Date()
      }
    ])
  }

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return

    if (isLocked) {
      setShowPremiumModal(true);
      return;
    }

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: text,
      timestamp: new Date()
    }

    setMessages((prev) => [...prev, userMsg])
    setInputValue("")
    setIsTyping(true)
    incrementInteraction()

    setTimeout(() => {
      let replyText = ""
      let score = 95
      let syntaxOk = true
      let feedback = "¡Excelente estructura, compadre! Tu oración cumple con los estándares de claridad y fluidez académica y de la vida real."
      const details: Array<{ type: string; desc: string; original: string; suggested: string }> = []

      const lowerText = text.toLowerCase().trim()

      // Core Grammar Heuristics Checks for ch-1 to ch-8
      if (activeChallenge.id === "ch-1") {
        // A1: Present Simple routines.
        // Needs Present Simple. If they use past simple verbs like woke, brushed, ate, went, we point it out.
        const pastVerbs = ["woke", "brushed", "ate", "went", "did", "slept", "studied", "had", "took"];
        const foundPast = pastVerbs.filter(v => lowerText.split(/\s+/).includes(v));
        
        if (foundPast.length > 0) {
          score = 70;
          syntaxOk = false;
          feedback = "¡Ojo, compadre! Has utilizado verbos en pasado simple (" + foundPast.join(", ") + "). Para describir tu rutina diaria de cada mañana, el estándar MCER A1 requiere el uso del Present Simple.";
          details.push({
            type: "Present Simple for Routines (A1)",
            desc: "Usa el presente simple (ej. 'wake up', 'brush', 'eat') para hábitos y rutinas regulares en lugar de tiempos pasados.",
            original: foundPast[0],
            suggested: foundPast[0] === "woke" ? "wake" : foundPast[0] === "brushed" ? "brush" : "eat/go"
          });
        }
      } else if (activeChallenge.id === "ch-1b") {
        // A1b: Present Simple - Favorite Meal
        const pastVerbs = ["loved", "ate", "tasted", "was", "had", "liked", "went"];
        const foundPast = pastVerbs.filter(v => lowerText.split(/\s+/).includes(v));
        
        if (foundPast.length > 0) {
          score = 70;
          syntaxOk = false;
          feedback = "¡Ojo, compadre! Has utilizado verbos en pasado simple (" + foundPast.join(", ") + "). Para describir tu comida favorita de forma habitual, el estándar MCER A1 requiere usar el Present Simple.";
          details.push({
            type: "Present Simple for Favorites (A1)",
            desc: "Usa verbos en presente simple (ej. 'love', 'eat', 'is') para hábitos y preferencias generales en lugar de tiempos pasados.",
            original: foundPast[0],
            suggested: foundPast[0] === "loved" ? "love" : foundPast[0] === "ate" ? "eat" : "is"
          });
        }
      } else if (activeChallenge.id === "ch-1c") {
        // A1c: Articles & Plurals - School Backpack
        const hasHave = lowerText.includes("have") || lowerText.includes("has") || lowerText.includes("i've") || lowerText.includes("'s");
        const hasArticlesOrPlurals = lowerText.includes(" a ") || lowerText.includes(" an ") || lowerText.match(/\d+\s+\w+s/) || lowerText.includes("some") || lowerText.includes("many") || lowerText.includes("three");
        
        if (!hasHave) {
          score = 75;
          syntaxOk = false;
          feedback = "¡Atención, compadre! Para este reto de nivel A1 de posesión, es indispensable usar el verbo de pertenencia 'have' o 'has' (ej. 'I have...').";
          details.push({
            type: "Verb 'To Have' Missing (A1)",
            desc: "Expresa posesión usando la forma correcta de 'have' o 'has'.",
            original: text,
            suggested: "I have a red notebook..."
          });
        } else if (!hasArticlesOrPlurals) {
          score = 80;
          syntaxOk = false;
          feedback = "¡Buen esfuerzo, compadre! Sin embargo, para detallar con precisión los objetos en tu mochila, asegúrate de emplear artículos indefinidos ('a' / 'an') o formas en plural correctamente.";
          details.push({
            type: "Articles or Plurals Missing (A1)",
            desc: "Usa artículos para objetos individuales ('a pencil') o números con plurales ('three books').",
            original: text,
            suggested: "I have a book and two pencils..."
          });
        }
      } else if (activeChallenge.id === "ch-2") {
        // A2: Past Simple & Sequence Connectors.
        // Requires sequence connectors (first, then, after, next, finally, later) and past simple.
        const hasSequence = lowerText.includes("then") || lowerText.includes("after") || lowerText.includes("first") || lowerText.includes("next") || lowerText.includes("finally") || lowerText.includes("later");
        const hasPast = lowerText.match(/\b(went|saw|ate|was|were|had|took|played|visited|traveled|swam|walked|bought|enjoyed)\b/) || lowerText.includes("ed");
        
        if (!hasSequence) {
          score = 75;
          syntaxOk = false;
          feedback = "¡Buen esfuerzo, compadre! Pero para un nivel A2 sólido, necesitas organizar el orden de los hechos usando conectores de secuencia como 'then', 'after that' o 'next'.";
          details.push({
            type: "Sequence Connector Missing (A2)",
            desc: "Usa conectores de orden temporal para guiar al lector en tu relato del fin de semana.",
            original: text,
            suggested: "First we went to the lake, and after that..."
          });
        } else if (!hasPast) {
          score = 70;
          syntaxOk = false;
          feedback = "¡Cuidado, compadre! No detecto suficientes verbos en Past Simple. Al hablar de un viaje del fin de semana pasado, debes conjugar tus acciones en tiempo pasado.";
          details.push({
            type: "Past Simple Missing (A2)",
            desc: "Conjuga los verbos de acción en su forma pasada (ej. 'went', 'swam', 'traveled') en vez de presente.",
            original: text,
            suggested: "First, we traveled to the lake, then we swam..."
          });
        }
      } else if (activeChallenge.id === "ch-2b") {
        // A2b: Past Simple - Helping a Friend
        const hasPast = lowerText.match(/\b(helped|explained|shared|did|was|were|gave|talked|showed|wrote|helpt)\b/) || lowerText.includes("ed");
        
        if (!hasPast) {
          score = 70;
          syntaxOk = false;
          feedback = "¡Cuidado, compadre! No detecto verbos en Past Simple. Al relatar una anécdota pasada de ayuda escolar, debes usar formas verbales del pasado (ej. 'helped', 'explained', 'shared').";
          details.push({
            type: "Past Simple Missing (A2)",
            desc: "Conjuga los verbos principales en pasado simple para narrar una acción culminada.",
            original: text,
            suggested: "Yesterday, I helped my classmate with math..."
          });
        }
      } else if (activeChallenge.id === "ch-2c") {
        // A2c: Would Like Desires
        const hasWouldLike = lowerText.includes("would like") || lowerText.includes("would love") || lowerText.includes("i'd like") || lowerText.includes("i'd love");
        
        if (!hasWouldLike) {
          score = 75;
          syntaxOk = false;
          feedback = "¡Casi lo tienes, compadre! Pero para expresar deseos de planes futuros en el nivel A2 de forma educada, el reto requiere incorporar la estructura 'would like to' o 'would love to'.";
          details.push({
            type: "'Would Like' Expression Missing (A2)",
            desc: "Utiliza 'would like to' o su contracción ''d like to' seguido del verbo en infinitivo.",
            original: text,
            suggested: "Next weekend, I would like to visit my grandparents..."
          });
        }
      } else if (activeChallenge.id === "ch-3") {
        // B1: Conditionals (Type 2) for Hypotheses.
        // Requires 'if' and ('would' or 'could' or "'d").
        const hasIf = lowerText.includes("if");
        const hasWould = lowerText.includes("would") || lowerText.includes("could") || lowerText.includes("i'd") || lowerText.includes("we'd");
        
        if (!hasIf) {
          score = 65;
          syntaxOk = false;
          feedback = "¡Escúchame, compadre! Para plantear una hipótesis de cambio (B1), es crucial iniciar tu estructura con la cláusula condicional introducida por 'If'.";
          details.push({
            type: "Conditional Clause Missing (B1)",
            desc: "Estructura la hipótesis empezando con la conjunción condicional 'if'.",
            original: text,
            suggested: "If I could change my neighborhood, I would..."
          });
        } else if (!hasWould) {
          score = 70;
          syntaxOk = false;
          feedback = "¡Casi lo tienes, compadre! Pero en el Conditional Type 2, la cláusula principal de consecuencia hipotética requiere el modal 'would' o 'could'.";
          details.push({
            type: "Hypothetical Mood Error (B1)",
            desc: "Agrega 'would' o 'could' para denotar que el resultado es hipotético y no real.",
            original: "I will add/change",
            suggested: "I would add/change"
          });
        }
      } else if (activeChallenge.id === "ch-4") {
        // B2: Passive Voice & Comparatives.
        // Requires comparative marker (than, more, er, less, as...as) and passive voice (is/are/be/been + ed/verb).
        const hasPassive = lowerText.match(/\b(is|are|was|were|be|been)\s+\w+(ed|thought|believed|said|argued|considered|known)\b/) || lowerText.includes("is believed") || lowerText.includes("are believed") || lowerText.includes("is thought") || lowerText.includes("is considered") || lowerText.includes("are considered");
        const hasComparative = lowerText.includes("than") || lowerText.includes("more ") || lowerText.match(/\w+er\s+than/) || lowerText.includes("less") || lowerText.includes("as ");
        
        if (!hasPassive) {
          score = 75;
          syntaxOk = false;
          feedback = "¡Atención, compadre! En nivel B2 escolar, la voz pasiva es clave para dar un tono más académico y objetivo a tus debates (ej. 'it is believed', 'studying is considered').";
          details.push({
            type: "Passive Voice Construction (B2)",
            desc: "Usa la estructura pasiva (verbo be + participio) para expresar ideas generales de forma impersonal.",
            original: text,
            suggested: "Studying with friends is believed to be..."
          });
        } else if (!hasComparative) {
          score = 80;
          syntaxOk = false;
          feedback = "¡Buen estilo pasivo, compadre! Sin embargo, para balancear ventajas y desventajas, el MCER B2 exige usar comparativos para contrastar adecuadamente.";
          details.push({
            type: "Comparative Language Missing (B2)",
            desc: "Agrega expresiones comparativas (ej. 'more effective than', 'better than') para sopesar opciones.",
            original: text,
            suggested: "...more effective than studying alone."
          });
        }
      } else if (activeChallenge.id === "ch-5") {
        // C1 (1): Modal Perfects & Contrast structures.
        // Requires modal perfects (should/might/could/would/must + have + verb) and contrast (although, despite, nevertheless, however, even though).
        const hasContrast = lowerText.includes("although") || lowerText.includes("despite") || lowerText.includes("nevertheless") || lowerText.includes("however") || lowerText.includes("even though") || lowerText.includes("but");
        const hasModalPerfect = lowerText.match(/\b(should|might|could|would|must|may)\s+have\s+\w+/);
        
        if (!hasContrast) {
          score = 78;
          syntaxOk = false;
          feedback = "¡Excelente vocabulario, compadre! Pero en el nivel C1 requerimos conectores de contraste avanzados como 'although', 'despite' o 'nevertheless' para ligar tus complejas reflexiones sociales.";
          details.push({
            type: "Advanced Contrast Connector Missing (C1)",
            desc: "Sustituye conectores ordinarios por contrastes sofisticados propios de la oratoria académica.",
            original: text,
            suggested: "Although social media connects us, it might..."
          });
        } else if (!hasModalPerfect) {
          score = 80;
          syntaxOk = false;
          feedback = "¡Vas muy bien, compadre! El contraste es impecable, pero el reto demanda incorporar un Modal Perfect ('should have', 'might have', 'could have') para especular retrospectivamente con elegancia.";
          details.push({
            type: "Modal Perfect Missing (C1)",
            desc: "Añade un modal en tiempo perfecto para expresar juicios sobre el pasado de las dinámicas de amistad.",
            original: text,
            suggested: "we should have spent more time face-to-face."
          });
        }
      } else if (activeChallenge.id === "ch-6") {
        // C1 (2): Inversion & Formal Register.
        // Requires negative or restrictive inversion: Not only + do/should/is/can..., Under no, Rarely, Seldom, Little...
        const hasInversion = lowerText.match(/\b(not\s+only|under\s+no|rarely|seldom|little|in\s+no\s+way)\s+(do|does|did|should|can|will|is|are|had)\s+\w+/) || lowerText.includes("not only do") || lowerText.includes("not only should");
        
        if (!hasInversion) {
          score = 75;
          syntaxOk = false;
          feedback = "¡Escúchame, compadre! Para lograr ese registro formal e impactante que se exige en ensayos de nivel C1, debes emplear la inversión sintáctica (ej. 'Not only do we need...').";
          details.push({
            type: "Formal Syntactic Inversion Missing (C1)",
            desc: "Usa inversión con adverbios restrictivos al principio de la oración para dar énfasis y autoridad académica.",
            original: text,
            suggested: "Not only do we need arts in school, but it also..."
          });
        }
      } else if (activeChallenge.id === "ch-7") {
        // C2 (1): Subjunctive & Emphatic structures.
        // Requires subjunctive (essential/vital/important/imperative + that + subject + bare verb) OR emphatic cleft (what we need is..., what is vital is...).
        const hasSubjunctive = lowerText.match(/\b(essential|vital|important|imperative|crucial|recommended|mandatory)\s+that\s+\w+\s+\b(be|foster|understand|have|practice|embrace|cultivate|develop|give)\b/) || lowerText.includes("vital that") || lowerText.includes("essential that") || lowerText.includes("important that");
        const hasCleft = lowerText.match(/\bwhat\s+(we|is|our|people)\s+(need|require|seek|want|is|are)\b/) || lowerText.startsWith("what ") || lowerText.includes("what we truly need");
        
        if (!hasSubjunctive && !hasCleft) {
          score = 70;
          syntaxOk = false;
          feedback = "¡Compadre, estamos en el nivel de Maestría C2! Aquí el estilo lo es todo. Tu argumento sobre la empatía requiere una estructura avanzada como el subjuntivo (ej. 'It is essential that everyone practice...') o una hendida (cleft sentence, ej. 'What we need is...').";
          details.push({
            type: "Subjunctive or Emphatic Cleft Missing (C2)",
            desc: "Usa el subjuntivo (esencia de recomendación formal sin 'should') o estructura hendida para una contundencia impecable.",
            original: text,
            suggested: "It is vital that our community foster empathy..."
          });
        }
      } else if (activeChallenge.id === "ch-8") {
        // C2 (2): Indirect Speech & Subordination.
        // Requires advanced indirect questions/noun clauses (whether, pondered how, questioned whether, to what extent).
        const hasIndirectOrSubordinate = lowerText.match(/\b(whether|how\s+to|what\s+makes|how\s+we|why\s+one|to\s+what\s+extent|that\s+which)\b/) || lowerText.includes("wondered how") || lowerText.includes("questioned whether") || lowerText.includes("pondered whether");
        
        if (!hasIndirectOrSubordinate) {
          score = 75;
          syntaxOk = false;
          feedback = "¡Mi estimado compadre! Para un análisis filosófico de nivel C2, es menester articular subordinaciones indirectas complejas (ej. 'pondered whether time should be managed...') en lugar de oraciones simples coordinadas.";
          details.push({
            type: "Advanced Indirect Subordination Missing (C2)",
            desc: "Estructura el dilema mediante una oración nominal subordinada indirecta para un estilo altamente intelectual y fluido.",
            original: text,
            suggested: "We often question whether managing our time strictly restricts our freedom."
          });
        }
      }

      // Preposition checks
      if (lowerText.includes("congratulate for")) {
        score = Math.max(50, score - 15)
        syntaxOk = false
        feedback = "¡Ojo, compadre! Encontré una desviación de preposición que se comete comúnmente."
        details.push({
          type: "Prepositional Collocation Error",
          desc: "El verbo 'congratulate' se acopla con la preposición 'on', no con 'for'.",
          original: "congratulate for",
          suggested: "congratulate on"
        })
      }

      if (lowerText.includes("depend of")) {
        score = Math.max(50, score - 15)
        syntaxOk = false
        feedback = "¡Ojo, compadre! Encontré una desviación de preposición común."
        details.push({
          type: "Prepositional Collocation Error",
          desc: "El verbo 'depend' se acopla siempre con la preposición 'on', no con 'of'.",
          original: "depend of",
          suggested: "depend on"
        })
      }

      // Prohibit technical / computer terms as part of Golden Rules if they use them in daily challenges
      const forbiddenTechWords = ["software", "server", "deploy", "pipeline", "code", "database", "bug", "developer", "programming", "reboot", "rebooted", "crash", "crashed", "git", "merge", "merged", "compile"];
      const foundTech = forbiddenTechWords.filter(w => lowerText.split(/\s+/).includes(w));
      if (foundTech.length > 0) {
        score = Math.max(40, score - 20);
        syntaxOk = false;
        feedback = "¡Compadre! Recuerda las Reglas de Oro de Athena: prohibido usar términos puramente técnicos, informáticos o de software hoy. Enfoquémonos en el debate cotidiano, personal o social.";
        details.push({
          type: "Athena Rule Violation (Forbidden Tech Term)",
          desc: "Redirige tu respuesta al plano académico o cotidiano escolar. Evita palabras del gremio del software.",
          original: foundTech[0],
          suggested: "school environment / community life / friends"
        });
      }

      replyText = syntaxOk 
        ? `¡Impresionante, compadre! Tu redacción demuestra una alta precisión léxica y de registro para situaciones cotidianas o académicas. Has integrado de forma impecable la estructura solicitada para el nivel **${activeChallenge.level}**.\n\nSigue adelante con esa dedicación de élite.`
        : `Excelente intento de práctica, compadre. Entiendo perfectamente tu argumento para el contexto escolar o social.\n\nSin embargo, para alinearlo con total elegancia bajo el nivel **${activeChallenge.level}**, te sugiero pulir estos componentes estructurales:`

      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "bot",
        text: replyText,
        timestamp: new Date(),
        analysis: {
          level: activeChallenge.level,
          score: score,
          syntaxOk: syntaxOk,
          feedback: feedback,
          details: details
        }
      }

      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
      addXp(15)
    }, 1800)
  }

  return (
    <div className="w-full bg-black border-2 border-sky-500/20 rounded-3xl overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.8)] relative grid grid-cols-1 lg:grid-cols-4 min-h-[600px]">
      
      {/* Space grid line backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(14,165,233,0.015),_rgba(5,150,105,0.01),_rgba(132,204,22,0.015))] bg-[size:100%_4px,_6px_100%] pointer-events-none z-0" />
      
      {/* ------------------------------------------------------------- */}
      {/* Left HUD Panel: MCER Navigator & Retos                         */}
      {/* ------------------------------------------------------------- */}
      <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-zinc-900 bg-neutral-950/60 p-5 flex flex-col justify-between relative z-10 font-mono">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 text-sky-400 text-xs font-black tracking-widest uppercase">
              <GraduationCap className="w-4 h-4 text-sky-500" />
              <span>TUTORÍA ACTIVA</span>
            </div>
            <h4 className="text-white text-base font-black uppercase mt-1 tracking-tight">
              GRAMMAR NAVIGATOR
            </h4>
            <span className="text-[9px] text-zinc-500">MÉTODO MCER / CEFR INMERSIVO</span>
          </div>

          {/* CEFR Level selector buttons */}
          <div className="space-y-2.5">
            <span className="text-[9px] text-zinc-500 uppercase tracking-wider block font-bold">RANGO SINTÁCTICO META</span>
            <div className="grid grid-cols-6 gap-1 bg-zinc-950/90 p-1 border border-zinc-900 rounded-lg">
              {(["A1", "A2", "B1", "B2", "C1", "C2"] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={cn(
                    "py-1 text-[10px] font-bold rounded cursor-pointer transition-all",
                    selectedLevel === lvl 
                      ? "bg-sky-500 text-black shadow-md" 
                      : "text-zinc-500 hover:text-white"
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Grammar Challenges Stack */}
          <div className="space-y-3">
            <span className="text-[9px] text-zinc-500 uppercase tracking-wider block font-bold">RETOS RECOMENDADOS</span>
            <div className="space-y-2 max-h-[180px] overflow-y-auto scrollbar-thin">
              {GRAMMAR_CHALLENGES.filter(c => c.level === selectedLevel).map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => handleSelectChallenge(ch)}
                  className={cn(
                    "w-full text-left p-2.5 rounded-lg border text-xs transition-all flex flex-col gap-1 cursor-pointer",
                    activeChallenge.id === ch.id
                      ? "bg-sky-950/30 border-sky-500/50 text-sky-300"
                      : "bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-white"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-[9px] uppercase tracking-wide truncate max-w-[110px]">{ch.topic}</span>
                    <span className="text-[7.5px] px-1 bg-sky-500/10 border border-sky-500/20 text-sky-400 font-bold rounded">{ch.level}</span>
                  </div>
                  <p className="text-[9.5px] leading-relaxed text-zinc-500 line-clamp-2">{ch.prompt}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Diagnostic logs */}
        <div className="mt-6 lg:mt-0 space-y-2">
          <div className="text-[8px] text-zinc-600 uppercase tracking-widest font-bold">
            SINTÁCTICO DEPT TELEMETRÍA
          </div>
          <div className="p-2.5 bg-neutral-950 rounded-lg border border-zinc-900 text-[8px] text-sky-500 space-y-1 font-mono">
            {telemetryLogs.map((log, i) => (
              <div key={i} className="flex items-center gap-1.5 opacity-80">
                <span className="w-1 h-1 bg-sky-500 rounded-full" />
                <span>&gt; {log}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* Right Container: Dialogue Center & Feedback Screen           */}
      {/* ------------------------------------------------------------- */}
      <div className="lg:col-span-3 flex flex-col justify-between relative z-10 bg-neutral-950/20">
        
        {/* Workspace Control Header */}
        <div className="px-6 py-3 border-b border-zinc-900 bg-black/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Bot className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-white tracking-widest flex items-center gap-1.5">
                Athena <span className="text-[8px] font-mono px-1 py-0.2 rounded bg-sky-500 text-black font-black">AI GRAMMAR TUTOR</span>
              </div>
              <p className="text-[9px] text-zinc-500 font-mono">ATHENA: Grammar Navigator - Academic & Daily Life Edition</p>
            </div>
          </div>

          {/* Quick HUD controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setMessages([
                  {
                    id: "tutor-welcome",
                    sender: "bot",
                    text: "Sincronización de tutoría completada, compadre. Canal de Athena limpio y calibrado para el inglés de la vida real.",
                    timestamp: new Date()
                  }
                ])
              }}
              className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              title="Reiniciar tutor"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Message Thread Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[350px] scrollbar-thin scrollbar-thumb-zinc-800">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col max-w-[85%] text-xs",
                msg.sender === "user" ? "ml-auto items-end" : msg.sender === "system" ? "mx-auto w-full items-center text-center" : "mr-auto items-start"
              )}
            >
              {msg.sender === "system" ? (
                <div className="px-4 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800 text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
                  {msg.text}
                </div>
              ) : (
                <div
                  className={cn(
                    "px-4 py-3 rounded-2xl leading-relaxed whitespace-pre-line shadow-lg relative",
                    msg.sender === "user"
                      ? "bg-sky-500 text-black font-black rounded-tr-none border border-sky-600"
                      : "bg-zinc-900/90 border border-zinc-800 text-zinc-200 rounded-tl-none font-medium"
                  )}
                >
                  {/* Markdown split bold support */}
                  {msg.text.split("**").map((part, idx) => 
                    idx % 2 === 1 ? <strong key={idx} className={cn("font-bold", msg.sender === "user" ? "text-neutral-950" : "text-sky-400")}>{part}</strong> : part
                  )}

                  {/* Render MCER detailed analysis card if available */}
                  {msg.analysis && (
                    <div className="mt-4 p-4 rounded-xl bg-black/70 border border-zinc-800 space-y-3.5 font-mono text-zinc-300">
                      
                      {/* Analysis Header */}
                      <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                        <div className="flex items-center gap-1.5 text-sky-400 font-bold text-[10px] uppercase">
                          <Languages className="w-4 h-4 text-sky-400" />
                          <span>ANÁLISIS DE EFECTIVIDAD</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-[9px] text-zinc-500">SYNTAX SCORE:</span>
                          <span className={cn(
                            "text-xs font-black px-1.5 py-0.5 rounded",
                            msg.analysis.score >= 85 ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                          )}>
                            {msg.analysis.score}%
                          </span>
                        </div>
                      </div>

                      {/* General Feedback summary */}
                      <div className="text-[10.5px] leading-relaxed text-zinc-400">
                        {msg.analysis.feedback}
                      </div>

                      {/* Diagnostic suggestions details list */}
                      {msg.analysis.details.length > 0 && (
                        <div className="space-y-2.5 pt-1.5">
                          {msg.analysis.details.map((det, dIdx) => (
                            <div key={dIdx} className="p-3 bg-zinc-950/80 border border-zinc-900 rounded-lg text-[10px] space-y-1.5">
                              <div className="text-sky-400 font-bold flex items-center gap-1">
                                <AlertCircle className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                                <span>{det.type}</span>
                              </div>
                              <div className="text-zinc-400 text-[9.5px] leading-normal">
                                {det.desc}
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-[9px] pt-1">
                                <div>
                                  <span className="text-zinc-600">Actual:</span> <span className="line-through text-red-400">{det.original}</span>
                                </div>
                                <div>
                                  <span className="text-zinc-600">Sugerido:</span> <span className="text-emerald-400 font-bold">{det.suggested}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Standard certification compliant block */}
                      {msg.analysis.syntaxOk && (
                        <div className="flex items-center gap-2 p-2.5 bg-emerald-500/5 border border-emerald-500/20 rounded-lg text-emerald-400 text-[9.5px]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span>SINTAXIS CORRECTA CONFORME AL RANGO META {msg.analysis.level}</span>
                        </div>
                      )}

                    </div>
                  )}
                </div>
              )}
              <span className="text-[7.5px] text-zinc-500 font-mono mt-1 px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="flex flex-col max-w-[80%] items-start">
              <div className="px-4 py-2.5 rounded-xl rounded-tl-none bg-zinc-900 border border-zinc-800 text-sky-400 text-[10px] font-mono tracking-widest flex items-center gap-1">
                <span>PARSERS DE GRAMÁTICA ANALIZANDO</span>
                <span className="w-1 h-1 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1 h-1 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1 h-1 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Action input bar */}
        <div className="p-4 bg-black/60 border-t border-zinc-900 space-y-3.5">
          {/* Active Challenge Reminder and shortcut */}
          <div className="flex items-center justify-between gap-4 px-4 py-2 bg-sky-950/10 border border-sky-500/10 rounded-xl text-[10px] font-mono">
            <div className="flex items-center gap-2 truncate text-zinc-400">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-bold text-sky-400 uppercase">RETO:</span>
              <span className="truncate">{activeChallenge.prompt}</span>
            </div>
            <button
              onClick={() => setInputValue(activeChallenge.helper.replace("Example: '", "").replace("'", ""))}
              className="text-[9px] text-sky-400 hover:text-sky-300 font-bold shrink-0 underline"
            >
              Usar Ejemplo
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSendMessage(inputValue)
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe tu respuesta técnica en inglés para validar..."
              className="flex-1 bg-neutral-900 border border-zinc-800 focus:border-sky-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none transition-all font-mono"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="px-5 bg-sky-500 hover:bg-sky-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-black font-mono font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all duration-150 ease-out cursor-pointer transform -translate-y-[2px] shadow-[0_2px_0_0_#0369a1,0_6px_10px_rgba(14,165,233,0.2)] hover:-translate-y-[4px] hover:shadow-[0_4px_0_0_#0369a1,0_10px_15px_rgba(14,165,233,0.3)] active:translate-y-0 active:shadow-[0_0px_0_0_#0369a1,0_2px_4px_rgba(14,165,233,0.1)] disabled:transform-none disabled:shadow-none shrink-0"
            >
              <span>VALIDAR</span>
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
  )
}
