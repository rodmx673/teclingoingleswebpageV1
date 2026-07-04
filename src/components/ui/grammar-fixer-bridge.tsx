'use client'

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sparkles, CheckSquare, Eye, RefreshCw, PenTool, AlertTriangle, 
  CheckCircle2, Terminal, Languages, SendHorizontal, Bot, Zap, ArrowRight, Timer
} from "lucide-react"
import { cn } from "../../lib/utils"
import { useApp } from "../../context/AppContext"
import { useFreemiumGate } from "../../hooks/useFreemiumGate"
import { PremiumModal } from "./PremiumModal"

// --- TRANSITION SCENE: SPECTATOR ART GALLERY ---
export function SpectatorGalleryTransition({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 2800) // 2.8 seconds cinematic delay
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="absolute inset-0 w-full h-full bg-[#050505] z-50 flex flex-col items-center justify-between p-8 overflow-hidden select-none">
      {/* Background radial gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.04)_0%,transparent_75%)] pointer-events-none" />

      <div className="text-center mt-4">
        <span className="text-[9px] font-mono tracking-[0.25em] text-fuchsia-500 uppercase font-black flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 animate-ping" />
          CALIBRANDO ENTORNO OPTOMETRICO DE EVALUACIÓN
        </span>
      </div>

      {/* Curved Cinematic Horizon Wall */}
      <div className="w-full max-w-4xl h-[180px] bg-neutral-950 border-y border-neutral-900/60 rounded-3xl relative overflow-hidden flex items-center shadow-[inset_0_0_50px_rgba(0,0,0,0.95)]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-fuchsia-500/5 to-transparent pointer-events-none" />
        
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(217,70,239,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(217,70,239,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Typographical Slow Floating Stream (Right to Left) */}
        <motion.div 
          className="absolute whitespace-nowrap font-mono text-xs md:text-sm tracking-widest text-fuchsia-500/40 uppercase font-black"
          initial={{ x: "100%" }}
          animate={{ x: "-150%" }}
          transition={{ duration: 12, ease: "linear", repeat: Infinity }}
        >
          &gt; ignited in the old courtyard, each morning their swift swords clashing... analyzing syntax structures... style optimization detected... cefr levels predicted...
        </motion.div>
      </div>

      {/* Spectators Back Silhouette Layer */}
      <div className="relative w-28 h-20 flex justify-center items-end gap-3 mb-2 opacity-80 mix-blend-screen z-10">
        {/* Spectator 1 */}
        <div className="w-10 h-16 bg-gradient-to-t from-neutral-950 to-neutral-800 rounded-t-full relative border-t border-zinc-700/20">
          <div className="w-6 h-6 bg-neutral-800 rounded-full absolute -top-5 left-2 shadow-inner" />
        </div>
        {/* Spectator 2 (Slightly shorter) */}
        <div className="w-9 h-14 bg-gradient-to-t from-neutral-950 to-neutral-800 rounded-t-full relative border-t border-zinc-700/20">
          <div className="w-5 h-5 bg-neutral-800 rounded-full absolute -top-4 left-2 shadow-inner" />
        </div>
      </div>

      <div className="font-mono text-[9px] text-zinc-500 tracking-[0.2em] uppercase animate-pulse mb-2 flex items-center gap-1.5">
        <Terminal className="w-3.5 h-3.5 text-fuchsia-500" />
        <span>PERSPECTIVA INMERSIVA • INITIALIZING FIXER INTERFACES</span>
      </div>
    </div>
  )
}

// --- MAIN ACTIVE TOEFL STRUCTURE & WRITTEN EXPRESSION LAB ---
export interface GrammarCorrection {
  type: string;
  original: string;
  suggested: string;
  explanation: string;
}

export interface TOEFLQuestion {
  type?: string; // "Structure" | "Written Expression"
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tip: string;
}

const TOEFL_EXAMPLES = [
  {
    label: "Parallel Structure 🔗",
    text: "The university professor likes to research, teaching undergraduate students, and writing academic papers, but his colleagues is not interested.",
    desc: "Mezcla de gerundios e infinitivos, más error de concordancia en sujeto plural."
  },
  {
    label: "Misplaced Modifier 👤",
    text: "While walking across campus, the historic library was seen by Mary, and she decided to enter their quiet halls.",
    desc: "Modificador colgante (dangling modifier) y error de concordancia en el pronombre posesivo."
  },
  {
    label: "Collocation & Prepositions 📍",
    text: "The student council president is highly responsible of organizing the event, which depends of external school sponsorship.",
    desc: "Errores de colocación con preposiciones fijas reglamentarias del estándar TOEFL."
  }
];

const TOEFL_QUESTIONS_BY_LEVEL: Record<string, TOEFLQuestion[]> = {
  A1: [
    {
      type: "Structure",
      category: "Subject-Verb Agreement",
      question: "The teacher ________ in the classroom now.",
      options: ["is", "are", "am", "be"],
      correctIndex: 0,
      explanation: "Concordancia sujeto-verbo (A1): El sujeto singular 'The teacher' requiere la forma verbal singular 'is'.",
      tip: "Tip de Examen: Asegúrate de identificar si el sujeto es singular (he, she, it) o plural (they, we)."
    },
    {
      type: "Structure",
      category: "Subject-Verb Agreement",
      question: "She ________ a student at the university.",
      options: ["is", "are", "am", "be"],
      correctIndex: 0,
      explanation: "Concordancia sujeto-verbo (A1): El pronombre 'She' representa la tercera persona del singular, por lo que el verbo adecuado es 'is'.",
      tip: "Tip de Examen: Los pronombres he, she, e it siempre usan 'is' en presente simple."
    },
    {
      type: "Structure",
      category: "Verb Tense",
      question: "They ________ books in the library yesterday.",
      options: ["read", "reads", "reading", "to read"],
      correctIndex: 0,
      explanation: "Tiempo Verbal (A1): 'yesterday' nos indica que la acción ocurrió en el pasado. El pasado del verbo 'read' se escribe igual ('read') pero se pronuncia diferente.",
      tip: "Tip de Examen: Identifica marcadores de tiempo pasado como 'yesterday' o 'last week' para seleccionar verbos en pasado."
    },
    {
      type: "Structure",
      category: "Subject-Verb Agreement",
      question: "Where ________ you from?",
      options: ["is", "are", "am", "be"],
      correctIndex: 1,
      explanation: "Concordancia sujeto-verbo (A1): El pronombre de segunda persona 'you' requiere de manera fija el verbo 'are' en presente simple.",
      tip: "Tip de Examen: El pronombre 'you' siempre se conjuga en plural, ya sea singular o plural en significado."
    },
    {
      type: "Structure",
      category: "Subject-Verb Agreement",
      question: "My sister ________ to school every day.",
      options: ["go", "goes", "going", "gone"],
      correctIndex: 1,
      explanation: "Concordancia en Presente Simple (A1): Para el sujeto en tercera persona singular ('My sister' / 'She'), se añade '-es' al verbo ('goes').",
      tip: "Tip de Examen: En presente simple, recuerda la regla de añadir -s o -es para sujetos en tercera persona singular."
    },
    {
      type: "Written Expression",
      category: "Noun Plurals",
      question: "Three student [A] are [B] reading books in [C] the library [D].",
      options: ["[A] student", "[B] are", "[C] in", "[D] library"],
      correctIndex: 0,
      explanation: "Sustantivos Plurales (A1): El adjetivo cardinal 'Three' indica pluralidad, por lo que el sustantivo debe ser plural ('students') en lugar de singular ('student').",
      tip: "Tip de Examen: Presta atención a palabras cuantitativas como many, some, three, que requieren sustantivos en plural."
    },
    {
      type: "Written Expression",
      category: "Subject-Verb Agreement",
      question: "The children [A] is [B] playing soccer [C] in the park [D].",
      options: ["[A] children", "[B] is", "[C] playing", "[D] park"],
      correctIndex: 1,
      explanation: "Sujeto Plural Irregular (A1): 'children' es el plural irregular de 'child'. Por lo tanto, el verbo auxiliar debe ser plural: 'are' en lugar de 'is'.",
      tip: "Tip de Examen: Memoriza plurales irregulares como people, children, feet y mice para evitar errores de concordancia."
    },
    {
      type: "Written Expression",
      category: "Negative Agreement",
      question: "She [A] don't [B] like to [C] drink coffee [D].",
      options: ["[A] She", "[B] don't", "[C] like to", "[D] drink"],
      correctIndex: 1,
      explanation: "Auxiliar Negativo (A1): El sujeto en tercera persona singular ('She') requiere el auxiliar negativo 'doesn't' en lugar de 'don't'.",
      tip: "Tip de Examen: Usa 'doesn't' para he/she/it y 'don't' para I/you/we/they en negaciones de presente simple."
    },
    {
      type: "Written Expression",
      category: "Noun Plurals",
      question: "We [A] visited [B] a [C] beautiful museums [D] yesterday.",
      options: ["[A] visited", "[B] a", "[C] beautiful", "[D] museums"],
      correctIndex: 3,
      explanation: "Sustantivo Singular/Plural (A1): El artículo indefinido 'a' indica cantidad singular, por lo que el sustantivo debe ser singular ('museum') en lugar de plural ('museums').",
      tip: "Tip de Examen: El artículo indefinido 'a' o 'an' solo puede acompañar a sustantivos contables singulares."
    },
    {
      type: "Written Expression",
      category: "Noun Plurals",
      question: "He [A] has two [B] big dog [C] in his house [D].",
      options: ["[A] has", "[B] two", "[C] dog", "[D] house"],
      correctIndex: 2,
      explanation: "Número del Sustantivo (A1): El modificador cardinal 'two' requiere un sustantivo plural, por lo que 'dog' debe corregirse a 'dogs'.",
      tip: "Tip de Examen: Siempre verifica que el número del sustantivo coincida con los determinantes cuantitativos precedentes."
    }
  ],
  A2: [
    {
      type: "Structure",
      category: "Verb Tense",
      question: "Yesterday, the team ________ the campus project on time.",
      options: ["finish", "finished", "finishing", "will finish"],
      correctIndex: 1,
      explanation: "Tiempo Verbal (A2): El adverbio temporal 'Yesterday' indica pasado simple. Por lo tanto, la forma verbal correcta es 'finished'.",
      tip: "Tip de Examen: Busca siempre los marcadores de tiempo (yesterday, last year, ago) para decidir el tiempo verbal correcto."
    },
    {
      type: "Structure",
      category: "Prepositions of Time",
      question: "He has been working here ________ three years.",
      options: ["for", "since", "during", "in"],
      correctIndex: 0,
      explanation: "Preposiciones de Tiempo (A2): Usamos 'for' para indicar la duración de un período de tiempo ('three years') con tiempos perfectos.",
      tip: "Tip de Examen: Recuerda que 'for' se asocia con duración (periodo) y 'since' con el punto de inicio en el tiempo."
    },
    {
      type: "Structure",
      category: "Conditionals",
      question: "If it ________ tomorrow, we will stay at home.",
      options: ["rains", "rain", "will rain", "is raining"],
      correctIndex: 0,
      explanation: "Primer Condicional (A2): En la cláusula condicional (introducida por 'if'), usamos presente simple ('rains') para referirnos a una condición futura probable.",
      tip: "Tip de Examen: En el primer condicional, la estructura estándar es 'If + Present Simple, Will + Verbo'."
    },
    {
      type: "Structure",
      category: "Comparatives",
      question: "She is ________ than her sister.",
      options: ["tall", "taller", "tallest", "more tall"],
      correctIndex: 1,
      explanation: "Estructura Comparativa (A2): Para adjetivos cortos de una sílaba como 'tall', el comparativo se forma añadiendo el sufijo '-er' ('taller').",
      tip: "Tip de Examen: Los adjetivos cortos forman su comparativo agregando '-er', mientras que los largos usan 'more'."
    },
    {
      type: "Structure",
      category: "Verb Tense",
      question: "We ________ to the cinema last night.",
      options: ["go", "went", "gone", "going"],
      correctIndex: 1,
      explanation: "Pasado Simple (A2): El marcador temporal 'last night' exige el uso de la forma en pasado simple del verbo irregular 'go', la cual es 'went'.",
      tip: "Tip de Examen: Domina la lista de verbos irregulares para identificar sus formas correctas en pasado simple."
    },
    {
      type: "Written Expression",
      category: "Pronoun Agreement",
      question: "Every student [A] must submit [B] their [C] homework tomorrow [D].",
      options: ["[A] student", "[B] submit", "[C] their", "[D] tomorrow"],
      correctIndex: 2,
      explanation: "Concordancia de Pronombres (A2): El pronombre indefinido 'Every' es gramaticalmente singular, por lo que formalmente requiere un adjetivo posesivo singular como 'his or her' en lugar de 'their'.",
      tip: "Tip de Examen: Palabras como 'each', 'every', 'everyone' son singulares y requieren concordancia en singular."
    },
    {
      type: "Written Expression",
      category: "Double Comparatives",
      question: "She is [A] more tall [B] than [C] her brother [D].",
      options: ["[A] is", "[B] more tall", "[C] than", "[D] brother"],
      correctIndex: 1,
      explanation: "Comparativos Incorrectos (A2): El adjetivo de una sola sílaba 'tall' debe formar su comparativo mediante el sufijo '-er' ('taller'). Usar 'more tall' es incorrecto.",
      tip: "Tip de Examen: Nunca combines 'more' con un adjetivo que ya termine en '-er'."
    },
    {
      type: "Written Expression",
      category: "Subject-Verb Agreement",
      question: "They has [A] already [B] visited [C] the museum [D].",
      options: ["[A] has", "[B] already", "[C] visited", "[D] museum"],
      correctIndex: 0,
      explanation: "Concordancia con Presente Perfecto (A2): El sujeto plural 'They' requiere el verbo auxiliar 'have' en lugar de la forma singular 'has'.",
      tip: "Tip de Examen: El auxiliar 'has' es exclusivo de la tercera persona singular (he, she, it); los demás usan 'have'."
    },
    {
      type: "Written Expression",
      category: "Verb Tense",
      question: "Yesterday, [A] we go [B] to [C] the beach [D].",
      options: ["[A] Yesterday", "[B] go", "[C] to", "[D] beach"],
      correctIndex: 1,
      explanation: "Consistencia de Tiempos (A2): El marcador temporal de pasado 'Yesterday' está en conflicto directo con el verbo en presente simple 'go'. Debe corregirse a 'went'.",
      tip: "Tip de Examen: Siempre contrasta los verbos principales con las expresiones temporales de la oración."
    },
    {
      type: "Written Expression",
      category: "Adjectives vs Adverbs",
      question: "He [A] plays the piano [B] very good [C] on stage [D].",
      options: ["[A] plays", "[B] piano", "[C] good", "[D] stage"],
      correctIndex: 2,
      explanation: "Adjetivos vs Adverbios (A2): Para modificar al verbo 'plays' necesitamos un adverbio de modo ('well') en lugar de un adjetivo ('good').",
      tip: "Tip de Examen: Los adjetivos describen sustantivos, mientras que los adverbios modifican verbos, adjetivos u otros adverbios."
    }
  ],
  B1: [
    {
      type: "Structure",
      category: "Comparatives & Superlatives",
      question: "This university has a ________ library system than the neighboring college.",
      options: ["large", "larger", "largest", "more large"],
      correctIndex: 1,
      explanation: "Estructura Comparativa (B1): La presencia de la conjunción 'than' exige una forma comparativa ('larger').",
      tip: "Tip de Examen: Si ves la palabra 'than' después de un adjetivo, busca siempre la terminación '-er' o la palabra 'more'."
    },
    {
      type: "Structure",
      category: "Gerunds vs Infinitives",
      question: "The student was not used to ________ so early in the morning.",
      options: ["wake up", "waking up", "woke up", "wakes up"],
      correctIndex: 1,
      explanation: "Gerundio tras Preposición (B1): La estructura 'be used to' ('was used to') es una frase adjetival donde 'to' funciona como preposición. Por lo tanto, requiere ser seguida por un gerundio ('waking up').",
      tip: "Tip de Examen: No confundas 'used to + infinitivo' (hábito pasado) con 'be used to + gerundio' (estar acostumbrado a)."
    },
    {
      type: "Structure",
      category: "Relative Clauses",
      question: "The professor ________ lectured yesterday is highly respected.",
      options: ["who", "which", "whom", "whose"],
      correctIndex: 0,
      explanation: "Pronombres Relativos (B1): 'who' es el pronombre relativo adecuado para personas en función de sujeto de la cláusula adjetiva.",
      tip: "Tip de Examen: Usa 'who' para personas, 'which' para cosas, y 'whose' para indicar posesión."
    },
    {
      type: "Structure",
      category: "Conditionals",
      question: "I would buy a car if I ________ enough money.",
      options: ["have", "had", "will have", "would have"],
      correctIndex: 1,
      explanation: "Segundo Condicional (B1): En la estructura del segundo condicional, la cláusula condicional introducida por 'if' se conjuga en pasado simple ('had') para denotar una situación hipotética.",
      tip: "Tip de Examen: El segundo condicional sigue la fórmula: 'If + Past Simple, Would + Verbo en forma base'."
    },
    {
      type: "Structure",
      category: "Participles",
      question: "The homework ________ by the student yesterday was correct.",
      options: ["done", "did", "doing", "does"],
      correctIndex: 0,
      explanation: "Participios Pasados (B1): La oración requiere un participio pasivo reducido ('done by the student') para modificar al sustantivo 'homework'.",
      tip: "Tip de Examen: El participio pasado (-ed o irregular) se usa para dar un sentido pasivo o completado a un sustantivo."
    },
    {
      type: "Written Expression",
      category: "Adverb Placement",
      question: "She plays [A] beautifully [B] the piano [C] at school [D].",
      options: ["[A] plays", "[B] beautifully", "[C] the piano", "[D] at school"],
      correctIndex: 1,
      explanation: "Posición de Adverbios (B1): En inglés, un adverbio de modo ('beautifully') no debe colocarse entre el verbo transitorio ('plays') y su objeto directo ('the piano'). Lo correcto es 'She plays the piano beautifully'.",
      tip: "Tip de Examen: Mantén siempre el verbo y su objeto directo juntos; no los separes con adverbios."
    },
    {
      type: "Written Expression",
      category: "Relative Pronouns",
      question: "The students [A] which [B] passed the exam [C] were happy [D].",
      options: ["[A] students", "[B] which", "[C] passed", "[D] happy"],
      correctIndex: 1,
      explanation: "Pronombre Relativo de Personas (B1): 'which' se utiliza únicamente para cosas o animales. Para referirnos a personas ('students') debemos usar 'who' o 'that'.",
      tip: "Tip de Examen: Nunca uses 'which' para describir o calificar a seres humanos."
    },
    {
      type: "Written Expression",
      category: "Past Perfect Tense",
      question: "He had [A] already left [B] when the class [C] has started [D].",
      options: ["[A] had", "[B] left", "[C] class", "[D] has started"],
      correctIndex: 3,
      explanation: "Consistencia de Pasados (B1): Cuando describimos una acción en pasado anterior a otra, la acción posterior debe ir en pasado simple ('started') y no en presente perfecto ('has started').",
      tip: "Tip de Examen: En secuencias temporales del pasado, combina el pasado perfecto (had done) únicamente con el pasado simple."
    },
    {
      type: "Written Expression",
      category: "Conjunctions",
      question: "Although [A] the weather was bad, [B] but [C] they went out [D].",
      options: ["[A] Although", "[B] was bad", "[C] but", "[D] went out"],
      correctIndex: 2,
      explanation: "Doble Conector Redundante (B1): En inglés es gramaticalmente incorrecto usar dos conjunciones concesivas o de contraste ('Although' y 'but') para conectar las mismas dos cláusulas. Se debe eliminar 'but'.",
      tip: "Tip de Examen: Si una cláusula inicia con un conector subordinante (although, because), la cláusula principal no lleva conjunción coordinante (but, so)."
    },
    {
      type: "Written Expression",
      category: "Verb Patterns",
      question: "I am [A] looking forward to [B] meet [C] you next week [D].",
      options: ["[A] am", "[B] looking forward to", "[C] meet", "[D] next week"],
      correctIndex: 2,
      explanation: "Gerundio tras Frase Verbal (B1): La expresión 'look forward to' termina con la preposición 'to', lo cual exige que el verbo siguiente tenga terminación '-ing' ('meeting').",
      tip: "Tip de Examen: 'To' no siempre es un marcador de infinitivo. Si actúa como preposición tras frases fijas, exige gerundio."
    }
  ],
  B2: [
    {
      type: "Structure",
      category: "Parallel Structure",
      question: "The university professor likes to research, ________ undergraduate students, and write academic papers.",
      options: [
        "teaching",
        "to teach",
        "taught",
        "for teaching"
      ],
      correctIndex: 1,
      explanation: "Estructura Paralela (Tipo Structure): El enunciado coordina una lista de infinitivos ('to research... [to] teach... and write'). Por ende, el segundo elemento debe mantener la forma infinitiva con 'to' o sin ella para conservar la uniformidad sintáctica formal requerida en el TOEFL.",
      tip: "Tip de Examen: Busca las conjunciones coordinantes (and, or, but) para verificar que las palabras a ambos lados compartan exactamente la misma estructura gramatical."
    },
    {
      type: "Structure",
      category: "Negative Inversion",
      question: "Not only ________ the exam, but she also won a scholarship.",
      options: ["she passed", "did she pass", "passed she", "she did pass"],
      correctIndex: 1,
      explanation: "Inversión Negativa (B2): Cuando iniciamos una oración con un conector correlativo negativo como 'Not only', la primera cláusula requiere una estructura invertida (Auxiliar + Sujeto + Verbo) similar a una pregunta.",
      tip: "Tip de Examen: Memoriza que frases iniciales negativas (not only, rarely, under no circumstances) obligan al uso de inversión sintáctica."
    },
    {
      type: "Structure",
      category: "Subjunctive",
      question: "It is essential that every student ________ the academic rules.",
      options: ["follows", "follow", "followed", "following"],
      correctIndex: 1,
      explanation: "Modo Subjuntivo (B2): Expresiones de importancia o urgencia ('It is essential that...') exigen el modo subjuntivo en la cláusula subordinada. El subjuntivo usa la forma base del verbo ('follow') para todos los sujetos.",
      tip: "Tip de Examen: El subjuntivo en inglés no añade '-s' para la tercera persona singular, manteniéndose en su forma pura e infinitiva."
    },
    {
      type: "Structure",
      category: "Participles",
      question: "The research project ________ by the biology department is innovative.",
      options: ["conducted", "conducting", "conducts", "conduct"],
      correctIndex: 0,
      explanation: "Participio como Adjetivo (B2): Requerimos un participio pasado pasivo ('conducted') para actuar como cláusula de adjetivo reducida ('which was conducted by...').",
      tip: "Tip de Examen: En las reducciones de cláusulas relativas pasivas, elimina el pronombre y el verbo 'to be', conservando únicamente el participio pasado."
    },
    {
      type: "Structure",
      category: "Verb Tenses",
      question: "By the time the professor arrived, the students ________ the classroom.",
      options: ["left", "had left", "have left", "would leave"],
      correctIndex: 1,
      explanation: "Pasado Perfecto (B2): La frase temporal 'By the time...' indica que la acción de salir ocurrió antes de que llegara el profesor. Esto requiere el tiempo pasado perfecto ('had left').",
      tip: "Tip de Examen: 'By the time + Pasado Simple' suele ir acompañado por el Pasado Perfecto en la cláusula principal."
    },
    {
      type: "Written Expression",
      category: "Subject-Verb Agreement",
      question: "The list [A] of students selected for [B] the prestigious scholarships were [C] published on the main bulletin board yesterday [D].",
      options: [
        "[A] list",
        "[B] selected for",
        "[C] were",
        "[D] yesterday"
      ],
      correctIndex: 2,
      explanation: "Concordancia Sujeto-Verbo (Tipo Written Expression): El sujeto de la oración es el sustantivo singular 'list', no el sustantivo en plural 'students' que actúa dentro de la frase preposicional. Por lo tanto, el verbo auxiliar plural 'were' [C] es incorrecto y debe ser reemplazado por la forma singular 'was'.",
      tip: "Tip de Examen: No te dejes engañar por los sustantivos plurales intermedios que se encuentran entre el sujeto y el verbo principal de la oración."
    },
    {
      type: "Written Expression",
      category: "Prepositions",
      question: "Despite of [A] the heavy rain [B], the outdoor graduation [C] ceremony proceeded [D].",
      options: ["[A] Despite of", "[B] heavy rain", "[C] graduation", "[D] proceeded"],
      correctIndex: 0,
      explanation: "Redundancia de Preposiciones (B2): La palabra 'Despite' funciona sola como preposición y nunca debe ir acompañada de 'of'. La combinación correcta con significado idéntico es 'In spite of'.",
      tip: "Tip de Examen: En TOEFL, es un distractor clásico intercambiar las propiedades de 'Despite' (sin 'of') e 'In spite of' (con 'of')."
    },
    {
      type: "Written Expression",
      category: "Inversion",
      question: "Hardly had [A] the lecture started [B] than [C] the fire alarm rang [D].",
      options: ["[A] Hardly had", "[B] started", "[C] than", "[D] rang"],
      correctIndex: 2,
      explanation: "Conector de Inversión (B2): La frase temporal correlativa correcta para 'Hardly had...' al inicio de una oración es 'when' o 'before', y no 'than'. 'than' se reserva para 'No sooner had...'.",
      tip: "Tip de Examen: Memoriza los pares fijos: Hardly... when / No sooner... than."
    },
    {
      type: "Written Expression",
      category: "Subject-Verb Agreement",
      question: "The information [A] she gave [B] to the advisor [C] were incorrect [D].",
      options: ["[A] information", "[B] gave", "[C] advisor", "[D] were"],
      correctIndex: 3,
      explanation: "Sustantivos Incontables (B2): 'information' es un sustantivo incontable y se considera siempre singular en el estándar académico. Por ende, exige el verbo singular 'was' en lugar de 'were'.",
      tip: "Tip de Examen: Sustantivos como information, equipment, homework, y advice nunca llevan forma plural ni concordancia plural."
    },
    {
      type: "Written Expression",
      category: "Double Superlatives",
      question: "She is [A] capable of [B] solving [C] the most hardest [D] math problems.",
      options: ["[A] is", "[B] capable of", "[C] solving", "[D] most hardest"],
      correctIndex: 3,
      explanation: "Superlativos Redundantes (B2): El adjetivo corto 'hard' forma su superlativo como 'hardest'. Agregar 'most' delante genera una doble e incorrecta superlación.",
      tip: "Tip de Examen: Nunca utilices 'most' junto con adjetivos que ya lleven la terminación superlante '-est'."
    }
  ],
  C1: [
    {
      type: "Structure",
      category: "Inversion",
      question: "Rarely ________ such a complex chemical reaction in a high school laboratory.",
      options: [
        "one witnesses",
        "does one witness",
        "witnesses one",
        "has witnessed one"
      ],
      correctIndex: 1,
      explanation: "Inversión Sintáctica (C1): Cuando una oración comienza con un adverbio negativo o limitativo como 'Rarely', 'Seldom' o 'Never', se requiere inversión sujeto-auxiliar ('does one witness').",
      tip: "Tip de Examen: Si una frase u oración inicia con adverbios negativos, busca la estructura de pregunta (Auxiliar + Sujeto + Verbo)."
    },
    {
      type: "Structure",
      category: "Subjunctive",
      question: "The board of trustees suggested that the tuition fees ________ for the next academic year.",
      options: ["be reduced", "are reduced", "will be reduced", "reduce"],
      correctIndex: 0,
      explanation: "Subjuntivo Pasivo (C1): Tras verbos de sugerencia ('suggested that...'), necesitamos el modo subjuntivo. En su forma pasiva, se estructura usando 'be' + participio pasado ('be reduced').",
      tip: "Tip de Examen: La estructura pasiva del subjuntivo se forma estrictamente con 'be' + participio, sin importar si es presente o pasado."
    },
    {
      type: "Structure",
      category: "Conjunctions",
      question: "No sooner had the presentation finished ________ the audience stood up to applaud.",
      options: ["than", "when", "then", "that"],
      correctIndex: 0,
      explanation: "Conectores de Inversión (C1): El conector correlativo obligatorio para la inversión 'No sooner...' es la palabra 'than'.",
      tip: "Tip de Examen: El par correlativo 'No sooner... than' expresa dos eventos ocurridos casi simultáneamente."
    },
    {
      type: "Structure",
      category: "Advanced Conditionals",
      question: "Had the dean known about the conflict, he ________ the schedule.",
      options: ["would change", "would have changed", "had changed", "changed"],
      correctIndex: 1,
      explanation: "Condicionales Invertidos (C1): La estructura es una tercera condicional en su forma invertida (equivalente a 'If the dean had known...'). La cláusula de consecuencia requiere 'would have' + participio pasado ('would have changed').",
      tip: "Tip de Examen: Para hipótesis sobre sucesos pasados no realizados (tercera condicional), usa 'would have + participio'."
    },
    {
      type: "Structure",
      category: "Relative Clauses",
      question: "The scientist ________ research was published last month has been awarded a grant.",
      options: ["whose", "who", "whom", "which"],
      correctIndex: 0,
      explanation: "Pronombres Relativos de Posesión (C1): El pronombre 'whose' es el único que actúa como determinante posesivo relativo para unir dos sustantivos ('The scientist' y 'research').",
      tip: "Tip de Examen: Usa 'whose' cuando la cláusula adjetiva denota posesión respecto al antecedente directo."
    },
    {
      type: "Written Expression",
      category: "Subjunctive Mood",
      question: "The dean insisted [A] that the professor [B] updates [C] the syllabus immediately [D].",
      options: ["[A] insisted", "[B] professor", "[C] updates", "[D] immediately"],
      correctIndex: 2,
      explanation: "Modo Subjuntivo (C1): Verbos de demanda, sugerencia o mandato como 'insist', 'demand', 'recommend' seguidos de la cláusula 'that' requieren la forma base del verbo (infinitivo sin 'to') para el subjuntivo. Lo correcto es 'update', no 'updates'.",
      tip: "Tip de Examen: Los verbos subjuntivos no llevan '-s' ni terminaciones de pasado, sin importar el sujeto o el tiempo de la cláusula principal."
    },
    {
      type: "Written Expression",
      category: "Prepositional Phrases",
      question: "In spite [A] the obstacles, the researchers [B] managed to complete [C] the experiment [D].",
      options: ["[A] In spite", "[B] researchers", "[C] managed to", "[D] experiment"],
      correctIndex: 0,
      explanation: "Frases Preposicionales Incompletas (C1): La locución adverbial concesiva requiere de manera obligatoria la preposición 'of' para vincularse con un sustantivo ('In spite of the obstacles').",
      tip: "Tip de Examen: 'In spite' requiere de forma mandatoria la preposición 'of'. 'Despite' se escribe estrictamente sola."
    },
    {
      type: "Written Expression",
      category: "So vs Such",
      question: "She was [A] so [B] intelligent student [C] that she got a full scholarship [D].",
      options: ["[A] was", "[B] so", "[C] intelligent student", "[D] got"],
      correctIndex: 1,
      explanation: "Estructuras de Consecuencia (C1): 'so' modifica únicamente a adjetivos o adverbios solos. Al presentarse una combinación de adjetivo + sustantivo singular ('intelligent student'), se debe utilizar 'such an' en su lugar.",
      tip: "Tip de Examen: Usa 'so + adjetivo' pero 'such + (adjetivo) + sustantivo' para construir cláusulas de consecuencia."
    },
    {
      type: "Written Expression",
      category: "Adjectives vs Adverbs",
      question: "The newly [A] developed software [B] works more efficient [C] than the old one [D].",
      options: ["[A] newly", "[B] software", "[C] more efficient", "[D] old one"],
      correctIndex: 2,
      explanation: "Modificadores del Verbo (C1): El verbo 'works' requiere de un adverbio de modo ('more efficiently') en lugar de un adjetivo comparativo de grado ('more efficient') para ser calificado de forma académica correcta.",
      tip: "Tip de Examen: Presta mucha atención a si el elemento calificado es un sustantivo o una acción dinámica del sujeto."
    },
    {
      type: "Written Expression",
      category: "Word Order",
      question: "To master [A] a foreign language [B], practice constant [C] is required [D].",
      options: ["[A] master", "[B] language", "[C] practice constant", "[D] is required"],
      correctIndex: 2,
      explanation: "Orden de las Palabras (C1): En la sintaxis formal del inglés, los adjetivos calificativos de una sola palabra deben colocarse antes de los sustantivos a los que modifican ('constant practice' en lugar de 'practice constant').",
      tip: "Tip de Examen: Identifica la inversión incorrecta de la estructura Adjetivo + Sustantivo, un error sumamente común en TOEFL."
    }
  ],
  C2: [
    {
      type: "Structure",
      category: "Advanced Conditionals",
      question: "________ the student known about the deadline change, she would have submitted the application earlier.",
      options: [
        "Had",
        "If had",
        "Should",
        "Were"
      ],
      correctIndex: 0,
      explanation: "Condicional Invertido (C2): La inversión de la tercera condicional omite el 'if' e invierte el auxiliar 'had' con el sujeto ('Had the student known...' equivale a 'If the student had known...').",
      tip: "Tip de Examen: En condicionales avanzadas, la inversión de 'had', 'should' o 'were' reemplaza completamente la palabra 'if'."
    },
    {
      type: "Structure",
      category: "Subjunctive",
      question: "The president demanded that the university ________ immediate steps to secure the servers.",
      options: ["take", "takes", "took", "would take"],
      correctIndex: 0,
      explanation: "Subjuntivo Exigido por Demanda (C2): Verbos imperativos de voluntad o urgencia extrema ('demanded that...') obligan al uso de la forma base verbal pura ('take') sin marcas de número ni tiempo.",
      tip: "Tip de Examen: No alteres la estructura del verbo bajo ningún escenario en oraciones de mandato o sugerencia formal."
    },
    {
      type: "Structure",
      category: "Advanced Conditionals",
      question: "________ for his timely intervention, the project would have collapsed entirely.",
      options: ["Were it not", "Had it not been", "If it weren't", "But for"],
      correctIndex: 1,
      explanation: "Condicional de Pasado Invertida (C2): Para formular una hipótesis negativa sobre el pasado equivalente a 'If it had not been...', se realiza la inversión 'Had it not been...'.",
      tip: "Tip de Examen: Memoriza la locución condicional fija 'Had it not been for...' para indicar condiciones irreales del pasado."
    },
    {
      type: "Structure",
      category: "Inversion",
      question: "So complex ________ the mathematical theorem that only a few scholars understood it.",
      options: ["the theorem was", "was the theorem", "has the theorem been", "did the theorem"],
      correctIndex: 1,
      explanation: "Inversión por Grado Extremo (C2): Cuando iniciamos una oración de consecuencia con la estructura 'So + Adjetivo', se debe invertir el sujeto y el verbo principal de manera obligatoria ('So complex was the theorem...').",
      tip: "Tip de Examen: El orden de inversión con 'So... that' requiere 'So + Adjetivo + Verbo To Be + Sujeto + that'."
    },
    {
      type: "Structure",
      category: "Inversion",
      question: "Only after completing the exhaustive survey ________ to formulate their conclusion.",
      options: ["the scientists were able", "were the scientists able", "did the scientists able", "the scientists did able"],
      correctIndex: 1,
      explanation: "Inversión Temporal Restrictiva (C2): Al iniciar con la locución temporal adverbial 'Only after...', la cláusula principal subsiguiente requiere de inversión sujeto-verbo auxiliar ('were the scientists able').",
      tip: "Tip de Examen: La inversión no se realiza en la frase de 'Only after', sino en el sujeto de la cláusula principal que le sigue."
    },
    {
      type: "Written Expression",
      category: "Double Negatives & Emphasis",
      question: "Under no circumstances [A] the university administration [B] will allow [C] unauthorized personnel into the server room [D].",
      options: ["[A] Under no circumstances", "[B] university administration", "[C] will allow", "[D] server room"],
      correctIndex: 2,
      explanation: "Inversión tras Frase Preposicional Negativa (C2): La frase preposicional negativa enfática 'Under no circumstances' al inicio de la oración requiere inversión del sujeto y el verbo auxiliar. Lo correcto es 'will the university administration allow' en lugar de 'the university administration will allow'.",
      tip: "Tip de Examen: Identifica frases limitativas iniciales como 'Under no circumstances', 'Not only', 'In no way' para aplicar inversion."
    },
    {
      type: "Written Expression",
      category: "Gerunds vs Infinitives",
      question: "Were it [A] not for [B] the financial aid, she [C] could not afford attending [D] the university.",
      options: ["[A] Were it", "[B] not for", "[C] could not", "[D] attending"],
      correctIndex: 3,
      explanation: "Patrón de Verbos de Alta Demanda (C2): En el inglés académico, el verbo 'afford' exige de manera fija y exclusiva el uso de un infinitivo completo ('to attend') en lugar de la forma en gerundio.",
      tip: "Tip de Examen: Memoriza los verbos académicos comunes que exigen infinitivo completo (afford, manage, refuse, pretend)."
    },
    {
      type: "Written Expression",
      category: "Inversion",
      question: "No sooner [A] the debate had [B] started than [C] the candidates began arguing [D].",
      options: ["[A] No sooner", "[B] debate had", "[C] than", "[D] arguing"],
      correctIndex: 1,
      explanation: "Sintaxis de Inversión Inicial (C2): Dado que la oración comienza con la frase temporal negativa correlativa 'No sooner', se requiere la inversión obligatoria del sujeto y su auxiliar ('had the debate started').",
      tip: "Tip de Examen: Siempre efectúa la prueba de inversión cuando localices conectores negativos o temporales correlativos abriendo la oración."
    },
    {
      type: "Written Expression",
      category: "Inversion",
      question: "Hardly [A] the bell had [B] rung when the students [C] rushed out of the lecture hall [D].",
      options: ["[A] Hardly", "[B] bell had", "[C] when", "[D] rushed out"],
      correctIndex: 1,
      explanation: "Sintaxis de Inversión Adverbial (C2): Iniciar con el adverbio restrictivo 'Hardly' impone una inversión sujeto-verbo de manera mandatoria en la cláusula que le sigue. Debe cambiarse a 'had the bell rung'.",
      tip: "Tip de Examen: Al igual que con 'Scarcely' o 'Seldom', verifica que los auxiliares antecedan siempre al sujeto."
    },
    {
      type: "Written Expression",
      category: "Subjunctive",
      question: "The supervisor [A] recommended that [B] the project report [C] is submitted [D] by Friday.",
      options: ["[A] supervisor", "[B] recommended that", "[C] project report", "[D] is submitted"],
      correctIndex: 3,
      explanation: "Modo Subjuntivo en Cláusulas Pasivas (C2): El verbo de recomendación 'recommended' activa la necesidad del modo subjuntivo en la cláusula 'that'. Al requerir pasiva, 'is submitted' debe convertirse en 'be submitted'.",
      tip: "Tip de Examen: Identifica verbos detonantes del subjuntivo para depurar formas incorrectas de 'to be' (is, are, was, were)."
    }
  ]
};

const CORRECT_MOTIVATIONS: string[] = [
  "¡Precisión impecable, compadre! Estás dominando la estructura a nivel nativo. ¡Sigue con este ritmo!",
  "¡Excelente enfoque, compadre! Tu ojo clínico para la gramática TOEFL es de primer nivel.",
  "¡Estás a nada de la perfección, compadre! Tu análisis es digno de un estudiante de élite.",
  "¡Eso es un enfoque Senior, compadre! Identificaste el patrón gramatical al instante.",
  "¡Brillante, compadre! Resolviste la trampa sin dudarlo. ¡Vas directo a los 30 puntos!",
  "¡Eso es, compadre! Dominas el estándar académico como todo un profesional."
];

const INCORRECT_MOTIVATIONS: string[] = [
  "Buen intento, compadre. No te desanimes, hasta los mejores resbalan en estas trampas diseñadas para confundir.",
  "No pasa nada, compadre. En el TOEFL, cada tropiezo es un secreto revelado para que no vuelvas a caer.",
  "Casi lo tienes, compadre. Este reactivo tiene una estructura tramposa, pero aquí está la clave pedagógica:",
  "¡Buen intento! Recuerda que el TOEFL ama poner distractores para desviar tu atención. Vamos a desarmar el error:",
  "Ánimo, compadre. Aprender del error es la estrategia más poderosa para lograr el score perfecto.",
  "¡No te preocupes, compadre! Incluso los hablantes nativos caen en este patrón. Aquí tienes el truco oficial:"
];

export function GrammarFixerModule({ 
  active, 
  onTriggerTransition, 
  isTransitioning,
  selectedLevel
}: { 
  active: boolean; 
  onTriggerTransition: () => void; 
  isTransitioning: boolean;
  selectedLevel?: string;
}) {
  const { addXp } = useApp()
  const [inputText, setInputText] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [cefrLevel, setCefrLevel] = useState<string | null>(selectedLevel || "A1")

  const {
    isPremiumUser,
    interactionCount,
    incrementInteraction,
    isLocked,
    showPremiumModal,
    setShowPremiumModal
  } = useFreemiumGate(cefrLevel || "A1");

  const [corrections, setCorrections] = useState<GrammarCorrection[]>([])
  const [improvedText, setImprovedText] = useState<string>("")
  const [activeMode, setActiveMode] = useState<'identification' | 'academic'>('identification')
  const [errorMsg, setErrorMsg] = useState("")
  
  // Tab toggling within TOEFL Lab: 'diagnostic' | 'simulator'
  const [activeSubTab, setActiveSubTab] = useState<'diagnostic' | 'simulator'>('diagnostic')
  
  // Interactive Type Filter: 'Structure' | 'Written Expression'
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<'Structure' | 'Written Expression'>('Structure')
  
  // Interactive Simulator States
  const [quizQuestions, setQuizQuestions] = useState<TOEFLQuestion[]>(() => {
    const levelQuestions = TOEFL_QUESTIONS_BY_LEVEL[selectedLevel || "A1"] || TOEFL_QUESTIONS_BY_LEVEL["A1"];
    const filtered = levelQuestions.filter(q => q.type === "Structure");
    return [...filtered].sort(() => Math.random() - 0.5).slice(0, 5);
  })
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0)
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null)
  const [isQuizAnswered, setIsQuizAnswered] = useState<boolean>(false)
  const [quizScore, setQuizScore] = useState<number>(0)
  const [isGeneratingQuizQuestion, setIsGeneratingQuizQuestion] = useState<boolean>(false)
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false)

  // Timer for Simulated TOEFL Exam
  const [timeLeft, setTimeLeft] = useState<number>(45)
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false)

  // Start timer whenever a new question is loaded and activeSubTab is 'simulator'
  useEffect(() => {
    if (activeSubTab === 'simulator' && !quizCompleted && !isQuizAnswered) {
      setTimeLeft(45);
      setIsTimerActive(true);
    } else {
      setIsTimerActive(false);
    }
  }, [activeSubTab, currentQuizIndex, quizCompleted, isQuizAnswered]);

  // Handle timer ticks
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isTimerActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerActive) {
      // Time is out! Mark as answered without selecting an option
      setIsQuizAnswered(true);
      setSelectedOptionIndex(null);
      setTelemetry(prev => ["QUIZ_ENGINE: TIME_OUT_EXPIRED", ...prev].slice(0, 3));
      setIsTimerActive(false);
    }
    return () => clearInterval(timer);
  }, [isTimerActive, timeLeft]);

  const [telemetry, setTelemetry] = useState<string[]>([
    "TOEFL_EVAL_CORE: READY_v3.2",
    `RUBRIC_CALIBRATION: ${selectedLevel || "B2"}_ACADEMIC`,
    "ERR_IDENTIFIER: ENABLED"
  ])

  useEffect(() => {
    if (selectedLevel) {
      setCefrLevel(selectedLevel);
      setTelemetry(prev => [`RUBRIC_CALIBRATION: ${selectedLevel}_ACADEMIC`, prev[0]].slice(0, 3));
      
      // Load questions for the new level and filtered type, shuffle them, take exactly 5, and reset active quiz states
      const levelQuestions = TOEFL_QUESTIONS_BY_LEVEL[selectedLevel] || TOEFL_QUESTIONS_BY_LEVEL["B2"];
      const filtered = levelQuestions.filter(q => q.type === selectedTypeFilter);
      const targetList = filtered.length > 0 ? filtered : levelQuestions;
      const shuffled = [...targetList].sort(() => Math.random() - 0.5).slice(0, 5);
      setQuizQuestions(shuffled);
      setCurrentQuizIndex(0);
      setSelectedOptionIndex(null);
      setIsQuizAnswered(false);
      setQuizCompleted(false);
      setQuizScore(0);
    }
  }, [selectedLevel, selectedTypeFilter]);

  // Periodic academic telemetry variation
  useEffect(() => {
    const interval = setInterval(() => {
      const logs = [
        "PARALLELISM_SYNTACTIC: ALIGNED",
        "MODIFIER_SANITY_CHECK: PASSED",
        "TOEFL_RUBRIC: SECURE",
        "WRITTEN_EXPRESSION: ONLINE",
        "PREPOSITION_SCAN: MONITORED"
      ];
      setTelemetry((prev) => [logs[Math.floor(Math.random() * logs.length)], prev[0]].slice(0, 3));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleFixGrammar = async () => {
    if (!inputText.trim()) return

    if (isLocked) {
      setShowPremiumModal(true);
      return;
    }

    setIsProcessing(true)
    setErrorMsg("")

    try {
      const response = await fetch("/api/toefl/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, level: cefrLevel })
      });

      if (!response.ok) {
        throw new Error("La solicitud no pudo ser completada por el motor de IA.");
      }

      const data = await response.json();
      setScore(data.score);
      setCefrLevel(data.level || cefrLevel);
      setCorrections(data.corrections || []);
      setImprovedText(data.improvedText || "");
      addXp(25);
      incrementInteraction();
    } catch (err: any) {
      console.warn("Error en API Server, recurriendo a análisis TOEFL sin conexión:", err);
      
      // Highly-polished client-side heuristics for offline fallbacks
      const lowerText = inputText.toLowerCase();
      let predictedLevel = "B2";
      let finalScore = 28; // out of 30 standard
      const detectedCorrections: GrammarCorrection[] = [];

      if (lowerText.includes("research, teaching") || lowerText.includes("teaching undergraduate students")) {
        finalScore -= 4;
        detectedCorrections.push({
          type: "Parallel Structure",
          original: "research, teaching undergraduate students, and writing academic papers",
          suggested: "to research, to teach undergraduate students, and to write academic papers",
          explanation: "Los verbos en una lista o serie coordinada deben mantener una estructura sintáctica idéntica en TOEFL (infinitivos con infinitivos o gerundios con gerundios)."
        });
      }

      if (lowerText.includes("colleagues is")) {
        finalScore -= 3;
        detectedCorrections.push({
          type: "Subject-Verb Agreement",
          original: "colleagues is",
          suggested: "colleagues are",
          explanation: "El sustantivo sujeto plural ('colleagues') requiere obligatoriamente una forma verbal plural ('are') para concordar formalmente."
        });
      }

      if (lowerText.includes("historic library was seen by mary")) {
        finalScore -= 4;
        detectedCorrections.push({
          type: "Misplaced Modifier",
          original: "While walking across campus, the historic library was seen by Mary",
          suggested: "While Mary was walking across campus, she saw the historic library",
          explanation: "Modificador colgante: El sujeto de la frase inicial ('While walking across campus') debe ser Mary, no la biblioteca, ya que la biblioteca no puede caminar."
        });
      }

      if (lowerText.includes("enter their quiet")) {
        finalScore -= 2;
        detectedCorrections.push({
          type: "Pronoun Agreement",
          original: "their quiet halls",
          suggested: "its quiet halls",
          explanation: "El antecedente sustantivo 'library' es singular e inanimado, por lo que requiere el pronombre posesivo singular neutro 'its'."
        });
      }

      if (lowerText.includes("responsible of")) {
        finalScore -= 4;
        detectedCorrections.push({
          type: "Prepositional Collocation",
          original: "responsible of",
          suggested: "responsible for",
          explanation: "En inglés formal, el adjetivo 'responsible' forma una colocación fija obligatoria con la preposición 'for'."
        });
      }

      if (lowerText.includes("depends of")) {
        finalScore -= 4;
        detectedCorrections.push({
          type: "Prepositional Collocation",
          original: "depends of",
          suggested: "depends on",
          explanation: "El verbo de dependencia académica 'depend' se conecta de forma reglamentaria con la preposición 'on'."
        });
      }

      // Assign predicated levels
      if (lowerText.length < 30) {
        predictedLevel = "A2";
      } else if (lowerText.includes("whereas") || lowerText.includes("furthermore") || lowerText.includes("consequently")) {
        predictedLevel = "C1";
      } else {
        predictedLevel = "B2";
      }

      setScore(Math.max(0, finalScore));
      setCefrLevel(predictedLevel);
      setCorrections(detectedCorrections);
      setImprovedText(inputText.replace(/colleagues is/gi, "colleagues are").replace(/responsible of/gi, "responsible for").replace(/depends of/gi, "depends on"));
      addXp(15);
    } finally {
      setIsProcessing(false);
    }
  }

  // Generate dynamic TOEFL multiple choice question using AI
  const handleGenerateAIQuestion = async () => {
    setIsGeneratingQuizQuestion(true);
    setTelemetry(prev => ["GEN_ENGINE: CALLING_AI_MODEL", ...prev].slice(0, 3));
    
    // Request specifically the active selectedTypeFilter
    const requestedType = selectedTypeFilter;
    
    try {
      const response = await fetch("/api/toefl/generate-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          level: cefrLevel,
          type: requestedType
        })
      });

      if (!response.ok) {
        throw new Error("No se pudo contactar al generador de IA.");
      }

      const newQuestion: TOEFLQuestion = await response.json();
      
      // Add newly generated question to our quiz list and navigate to it
      setQuizQuestions(prev => [...prev, newQuestion]);
      setCurrentQuizIndex(quizQuestions.length);
      setSelectedOptionIndex(null);
      setIsQuizAnswered(false);
      setTelemetry(prev => [`GEN_ENGINE: QUESTION_GENERATED_${newQuestion.type || "DEFAULT"}`, ...prev].slice(0, 3));
      addXp(10);
    } catch (err) {
      console.warn("Error generating dynamic question, falling back to static rotation:", err);
      // Fallback: rotate or clone one of the static ones for this level and type
      const currentLevelQuestions = TOEFL_QUESTIONS_BY_LEVEL[cefrLevel || "B2"] || TOEFL_QUESTIONS_BY_LEVEL["B2"];
      const filteredFallback = currentLevelQuestions.filter(q => q.type === selectedTypeFilter);
      const targetList = filteredFallback.length > 0 ? filteredFallback : currentLevelQuestions;
      const randomIdx = Math.floor(Math.random() * targetList.length);
      const clonedQuestion = { ...targetList[randomIdx] };
      setQuizQuestions(prev => [...prev, clonedQuestion]);
      setCurrentQuizIndex(quizQuestions.length);
      setSelectedOptionIndex(null);
      setIsQuizAnswered(false);
    } finally {
      setIsGeneratingQuizQuestion(false);
    }
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isQuizAnswered) return;
    setSelectedOptionIndex(optionIndex);
    setIsQuizAnswered(true);

    const isCorrect = optionIndex === quizQuestions[currentQuizIndex].correctIndex;
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
      addXp(20);
      setTelemetry(prev => ["QUIZ_ENGINE: CORRECT_ANSWER_XP_ADD", ...prev].slice(0, 3));
    } else {
      setTelemetry(prev => ["QUIZ_ENGINE: INCORRECT_ANSWER", ...prev].slice(0, 3));
    }
  };

  const handleNextQuestion = () => {
    if (cefrLevel?.toUpperCase() !== 'A1' && !isPremiumUser) {
      setShowPremiumModal(true);
      return;
    }

    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOptionIndex(null);
      setIsQuizAnswered(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    const defaultLevelQuestions = TOEFL_QUESTIONS_BY_LEVEL[cefrLevel || "B2"] || TOEFL_QUESTIONS_BY_LEVEL["B2"];
    const filtered = defaultLevelQuestions.filter(q => q.type === selectedTypeFilter);
    const targetList = filtered.length > 0 ? filtered : defaultLevelQuestions;
    const shuffled = [...targetList].sort(() => Math.random() - 0.5).slice(0, 5);
    setQuizQuestions(shuffled);
    setCurrentQuizIndex(0);
    setSelectedOptionIndex(null);
    setIsQuizAnswered(false);
    setQuizScore(0);
    setQuizCompleted(false);
    setTelemetry(prev => ["QUIZ_ENGINE: SIMULATOR_RESTARTED", ...prev].slice(0, 3));
  };

  // Helper to render original text highlighting the exact errors in Modo Identificación
  const renderHighlightedOriginal = () => {
    if (!inputText) return null;
    let rendered = inputText;
    if (corrections.length === 0) {
      return <p className="text-zinc-300 leading-relaxed font-sans">{inputText}</p>;
    }

    // Sort corrections by length descending to avoid replacing sub-strings incorrectly
    const sortedCorrs = [...corrections].sort((a, b) => b.original.length - a.original.length);
    
    return (
      <div className="space-y-4">
        <div className="p-4 bg-zinc-950/90 border border-zinc-900 rounded-xl leading-relaxed font-sans text-xs text-zinc-300">
          {sortedCorrs.reduce((acc, corr, idx) => {
            const parts = acc.split(corr.original);
            if (parts.length > 1) {
              return parts.join(`<span class="underline decoration-wavy decoration-red-500/80 bg-red-500/10 text-red-300 px-1 rounded cursor-pointer font-bold" title="${corr.type}">${corr.original}</span>`);
            }
            return acc;
          }, inputText).split("<span").map((segment, index) => {
            if (index === 0) {
              return <span key={index}>{segment}</span>;
            }
            const endSpan = segment.indexOf("</span>");
            const tagAndContent = segment.slice(0, endSpan);
            const remaining = segment.slice(endSpan + 7);
            
            // Extract the original word and type
            const classIndex = tagAndContent.indexOf('title="');
            const typeStart = classIndex !== -1 ? classIndex + 7 : 0;
            const typeEnd = tagAndContent.indexOf('"', typeStart);
            const errorType = tagAndContent.slice(typeStart, typeEnd);
            
            const contentIndex = tagAndContent.indexOf('>');
            const word = tagAndContent.slice(contentIndex + 1);

            return (
              <span key={index}>
                <span className="underline decoration-wavy decoration-red-500 bg-red-500/10 text-red-300 px-1 py-0.5 rounded text-xs font-bold font-mono inline-block">
                  {word} <span className="text-[8px] bg-red-500 text-white font-mono px-1 rounded ml-1 font-black">{errorType}</span>
                </span>
                {remaining}
              </span>
            );
          })}
        </div>
        <p className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
          Los fragmentos marcados en rojo infringen las reglas formales de la sección "Written Expression".
        </p>
      </div>
    );
  };

  // Helper to render the question sentence in the simulator, parsing [A], [B], [C], [D] into styled highlights
  const renderSimulatedQuestionText = (questionText: string, type?: string) => {
    if (!questionText) return null;
    if (type !== "Written Expression") {
      return (
        <p className="text-sm md:text-base font-sans text-neutral-100 leading-relaxed font-semibold">
          {questionText}
        </p>
      );
    }

    const currentQuestion = quizQuestions[currentQuizIndex];
    const correctIndex = currentQuestion?.correctIndex;

    // Split text by brackets [A], [B], [C], [D]
    const parts = questionText.split(/(\[[A-D]\])/g);
    return (
      <p className="text-sm md:text-base font-sans text-neutral-100 leading-relaxed font-semibold">
        {parts.map((part, idx) => {
          const match = part.match(/^\[([A-D])\]$/);
          if (match) {
            const letter = match[1];
            const letterIdx = letter.charCodeAt(0) - 65; // 'A' -> 0, 'B' -> 1, etc.
            
            const isSelected = selectedOptionIndex === letterIdx;
            const isCorrect = letterIdx === correctIndex;
            const showSuccessStyle = isQuizAnswered && isCorrect;
            const showFailureStyle = isQuizAnswered && isSelected && !isCorrect;
            const showNeutralSelectedStyle = !isQuizAnswered && isSelected;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(letterIdx)}
                disabled={isQuizAnswered}
                title={`Seleccionar fragmento [${letter}]`}
                className={cn(
                  "inline-flex items-center justify-center px-2 py-0.5 mx-1 border transition-all duration-150 ease-out rounded text-[11px] font-mono font-black",
                  isQuizAnswered 
                    ? "cursor-not-allowed" 
                    : "cursor-pointer hover:bg-fuchsia-600/40 hover:text-white hover:scale-110 active:scale-90",
                  showSuccessStyle
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)] animate-pulse font-extrabold"
                    : showFailureStyle
                    ? "bg-red-500/20 border-red-500 text-red-300 line-through"
                    : showNeutralSelectedStyle
                    ? "bg-fuchsia-600/40 border-fuchsia-500 text-fuchsia-200 shadow-[0_0_8px_rgba(217,70,239,0.25)]"
                    : "bg-fuchsia-600/20 border-fuchsia-500/40 text-fuchsia-300"
                )}
              >
                {letter}
              </button>
            );
          }
          return <span key={idx}>{part}</span>;
        })}
      </p>
    );
  };

  return (
    <div className="w-full h-full min-h-[520px] flex items-center justify-center relative overflow-hidden bg-black rounded-3xl border border-zinc-900">
      
      {/* Background ambient patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(217,70,239,0.015),_transparent,_rgba(217,70,239,0.015))] bg-[size:100%_4px,_6px_100%] pointer-events-none z-0" />

      <AnimatePresence mode="wait">
        {/* --- IDLE STATE PORTAL ENTRY --- */}
        {!active && !isTransitioning ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, filter: "blur(12px)" }}
            className="z-10 max-w-md text-center flex flex-col items-center p-6"
          >
            <div className="w-12 h-12 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-full flex items-center justify-center text-fuchsia-400 mb-4 shadow-[0_0_15px_rgba(217,70,239,0.15)]">
              <PenTool className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-fuchsia-400 font-bold uppercase">
              SECCIÓN ESCRITA OFICIAL
            </span>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mt-1">
              TOEFL Structure Lab
            </h3>
            <p className="text-xs text-neutral-400 font-mono mt-2 mb-6 max-w-sm leading-relaxed">
              Analizador de alto rendimiento para la sección de "Structure & Written Expression" del TOEFL. Identifica trampas gramaticales y calibra tu redacción académica.
            </p>

            <button
              onClick={onTriggerTransition}
              className="px-6 py-3.5 bg-neutral-900 border-2 border-fuchsia-500/50 text-fuchsia-400 font-mono text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-150 ease-out flex items-center gap-2 group cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#a21caf,0_15px_20px_rgba(217,70,239,0.15)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#a21caf,0_20px_30px_rgba(217,70,239,0.25)] active:translate-y-0 active:shadow-[0_0px_0_0_#a21caf,0_5px_10px_rgba(217,70,239,0.1)]"
            >
              Cargar Entorno Espectador <Eye className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            </button>
          </motion.div>
        ) : active && !isTransitioning ? (
          // --- ACTIVE WORKSPACE INTERFACE ---
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-10 w-full h-full p-6 flex flex-col gap-4"
          >
            {/* Top Sub-Tab Navigation Selector */}
            <div className="flex bg-zinc-950 p-1.5 rounded-2xl border border-zinc-900 gap-2 w-full">
              <button
                onClick={() => setActiveSubTab('diagnostic')}
                className={cn(
                  "flex-1 py-3 text-xs font-mono font-bold uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2",
                  activeSubTab === 'diagnostic'
                    ? "bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-600/20"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
                )}
              >
                <PenTool className="w-4 h-4" />
                Diagnóstico de Redacción Libre
              </button>
              <button
                onClick={() => setActiveSubTab('simulator')}
                className={cn(
                  "flex-1 py-3 text-xs font-mono font-bold uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2",
                  activeSubTab === 'simulator'
                    ? "bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-600/20"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
                )}
              >
                <CheckSquare className="w-4 h-4" />
                Simulador de Reactivos (A, B, C, D)
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeSubTab === 'diagnostic' ? (
                // --- 1. DIAGNOSTIC REDACTION WRITING PANEL ---
                <motion.div 
                  key="diagnostic-view"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="w-full flex flex-col lg:flex-row gap-6"
                >
                  {/* Left Column: Input Panel */}
                  <div className="flex-1 flex flex-col gap-4">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-fuchsia-400 font-bold uppercase block">ANALIZADOR DE DIAGNÓSTICO ACADÉMICO</span>
                      <h4 className="text-sm font-black text-white uppercase tracking-tight">TOEFL STRUCTURE & WRITTEN EXPRESSION</h4>
                    </div>

                    {/* Secciones de Ejemplos TOEFL (Ganchos de Examen) */}
                    <div className="space-y-1.5">
                      <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest font-black block">LIBRERÍA DE EXÁMENES DE PRUEBA (TRAMPAS TOEFL)</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {TOEFL_EXAMPLES.map((ex, index) => (
                          <button
                            key={index}
                            onClick={() => setInputText(ex.text)}
                            className="p-2.5 bg-neutral-950 border border-zinc-900 hover:border-fuchsia-500/40 rounded-xl text-left transition-all group cursor-pointer active:scale-95"
                          >
                            <span className="text-[10px] font-mono font-bold text-fuchsia-400 block group-hover:text-fuchsia-300">{ex.label}</span>
                            <span className="text-[9px] text-zinc-500 font-sans block leading-snug mt-0.5 group-hover:text-zinc-400">{ex.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-3 min-h-[180px]">
                      <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Introduce o pega tu párrafo de inglés aquí... (Ejemplo: 'She likes teaching, writing, and to research academic papers.')"
                        className="w-full flex-1 bg-neutral-950 border border-neutral-900 focus:border-fuchsia-500/40 rounded-xl p-4 text-xs font-mono text-neutral-200 placeholder-neutral-700 focus:outline-none resize-none min-h-[140px]"
                      />
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setInputText("The historical research program at the state university is depend of several international sponsors.")
                          }}
                          className="px-3 py-2.5 border-2 border-zinc-700 bg-zinc-900 text-[10px] font-mono font-bold uppercase rounded-lg text-zinc-300 transition-all duration-150 ease-out cursor-pointer transform -translate-y-[2px] shadow-[0_2px_0_0_#1c1917,0_4px_8px_rgba(0,0,0,0.3)] hover:-translate-y-[4px] hover:shadow-[0_4px_0_0_#1c1917,0_6px_12px_rgba(0,0,0,0.4)] active:translate-y-0 active:shadow-[0_0px_0_0_#1c1917,0_2px_4px_rgba(0,0,0,0.2)]"
                        >
                          Muestra con Errores ❌
                        </button>
                        <button 
                          onClick={handleFixGrammar}
                          disabled={isProcessing || !inputText.trim()}
                          className="flex-1 py-3.5 bg-fuchsia-600 hover:bg-fuchsia-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-mono text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-150 ease-out flex items-center justify-center gap-2 cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#701a75,0_15px_20px_rgba(217,70,239,0.25)] hover:-translate-y-[5px] hover:shadow-[0_5px_0_0_#701a75,0_20px_30px_rgba(217,70,239,0.35)] active:translate-y-0 active:shadow-[0_0px_0_0_#701a75,0_4px_10px_rgba(217,70,239,0.15)] disabled:transform-none disabled:shadow-none"
                        >
                          {isProcessing ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              <span>Analizando Estructura TOEFL...</span>
                            </>
                          ) : (
                            <>
                              <CheckSquare className="w-4 h-4" />
                              <span>Calificar & Diagnosticar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: TOEFL Diagnostic Metrics Analysis HUD */}
                  <div className="w-full lg:w-[360px] bg-neutral-950 border border-neutral-900 rounded-2xl p-5 font-mono text-xs flex flex-col justify-between">
                    
                    <div className="space-y-4 animate-fadeIn">
                      <div className="flex justify-between items-center border-b border-neutral-900 pb-2">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">REPORTE ANALÍTICO TOEFL</span>
                        <div className="text-[9px] text-zinc-600 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
                          <span>DIAGNOSTIC CORE</span>
                        </div>
                      </div>

                      {score !== null ? (
                        <div className="space-y-4">
                          {/* TOEFL 0-30 Score Display & CEFR level */}
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-900 text-center">
                              <span className="text-[8px] text-zinc-500 block uppercase mb-1">NIVEL PREDECIDO</span>
                              <span className="text-xl font-black text-fuchsia-400">{cefrLevel}</span>
                            </div>
                            <div className="p-3 bg-fuchsia-950/20 rounded-xl border border-fuchsia-900/30 text-center">
                              <span className="text-[8px] text-fuchsia-400 block uppercase mb-1">PRECISIÓN TOEFL</span>
                              <span className="text-xl font-black text-white">
                                {score} <span className="text-xs text-fuchsia-400 font-semibold">/ 30 pts</span>
                              </span>
                            </div>
                          </div>

                          {/* Interactive Filter Tabs for View Mode */}
                          <div className="flex bg-neutral-950 p-1 rounded-xl border border-zinc-900 gap-1">
                            <button
                              onClick={() => setActiveMode('identification')}
                              className={cn(
                                "flex-1 py-1.5 text-[9px] font-black uppercase rounded-lg transition-all cursor-pointer",
                                activeMode === 'identification'
                                  ? "bg-fuchsia-600 text-white"
                                  : "text-zinc-500 hover:text-zinc-400"
                              )}
                            >
                              Identificación de Error
                            </button>
                            <button
                              onClick={() => setActiveMode('academic')}
                              className={cn(
                                "flex-1 py-1.5 text-[9px] font-black uppercase rounded-lg transition-all cursor-pointer",
                                activeMode === 'academic'
                                  ? "bg-fuchsia-600 text-white"
                                  : "text-zinc-500 hover:text-zinc-400"
                              )}
                            >
                              Explicación Académica
                            </button>
                          </div>

                          {/* Correction details feed based on active view mode */}
                          <div className="space-y-2.5 max-h-[190px] overflow-y-auto scrollbar-thin">
                            {corrections.length === 0 ? (
                              <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 rounded-lg text-[10px] flex items-start gap-2 animate-fadeIn">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <div>
                                  <span className="font-bold block uppercase">¡SCORE PERFECTO! (30/30)</span>
                                  Tu redacción cumple con la precisión de la sección Written Expression del examen TOEFL. ¡Excelente dominio de estructuras complejas!
                                </div>
                              </div>
                            ) : activeMode === 'identification' ? (
                              <div className="space-y-2.5 animate-fadeIn">
                                {renderHighlightedOriginal()}
                                
                                {/* List of corrections quick view */}
                                <div className="space-y-1.5">
                                  {corrections.map((corr, idx) => (
                                    <div key={idx} className="p-2.5 bg-zinc-900/40 border border-zinc-900 rounded-lg text-[9px] flex justify-between items-center gap-1">
                                      <span className="font-mono text-fuchsia-400 font-bold uppercase">{corr.type}</span>
                                      <div className="flex items-center gap-1.5 text-right font-mono">
                                        <span className="line-through text-red-500">{corr.original}</span>
                                        <span>➔</span>
                                        <span className="text-emerald-400 font-black">{corr.suggested}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              /* Modo Explicación Académica */
                              <div className="space-y-3 animate-fadeIn">
                                {/* Polished corrected text */}
                                <div className="p-3 bg-zinc-900/60 border border-zinc-900 rounded-lg space-y-1">
                                  <span className="text-[8px] text-fuchsia-400 font-bold uppercase block">TEXTO ACADÉMICO RECOMENDADO:</span>
                                  <p className="text-[10px] text-emerald-400 font-sans leading-normal">{improvedText}</p>
                                </div>

                                {/* Academic pedagogical breakdown list */}
                                {corrections.map((corr, idx) => (
                                  <div key={idx} className="p-3 bg-zinc-900/30 border border-zinc-900 rounded-lg text-[9.5px] space-y-1.5">
                                    <div className="text-fuchsia-400 font-bold flex items-center gap-1.5">
                                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                                      <span>{corr.type} (Regla TOEFL)</span>
                                    </div>
                                    <p className="text-[9px] text-zinc-300 font-sans leading-relaxed">{corr.explanation}</p>
                                    <div className="flex gap-2 pt-1 border-t border-zinc-900/40 text-[8.5px]">
                                      <span className="text-zinc-500">Forma Incorrecta: <span className="text-red-400 line-through">{corr.original}</span></span>
                                      <span className="text-zinc-500">|</span>
                                      <span className="text-zinc-300 font-bold">Forma Correcta: <span className="text-emerald-400">{corr.suggested}</span></span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="py-8 text-center text-zinc-600 flex flex-col items-center gap-2">
                          <Zap className="w-5 h-5 text-zinc-800 animate-pulse" />
                          <span>Introduce texto o haz clic en un examen de prueba arriba para generar el reporte de precisión TOEFL.</span>
                        </div>
                      )}
                    </div>

                    {/* HUD Telemetry Feed */}
                    <div className="mt-4 pt-3 border-t border-neutral-900">
                      <div className="text-[8px] text-zinc-600 uppercase tracking-widest font-bold mb-1.5">
                        MÉTRICAS DEL SIMULADOR TOEFL
                      </div>
                      <div className="space-y-1 text-[8.5px] text-fuchsia-500/70">
                        {telemetry.map((log, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span className="w-1 h-1 bg-fuchsia-500 rounded-full" />
                            <span>{log}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              ) : (
                // --- 2. TOEFL MULTIPLE-CHOICE QUESTION SIMULATOR ---
                <motion.div 
                  key="simulator-view"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="w-full flex flex-col lg:flex-row gap-6"
                >
                  {/* Left Column: Question Stage */}
                  <div className="flex-1 flex flex-col gap-4">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-fuchsia-400 font-bold uppercase block">TOEFL SIMULATOR CORE</span>
                      <h4 className="text-sm font-black text-white uppercase tracking-tight">Simulador de Preguntas de Opción Múltiple</h4>
                    </div>

                    {/* SELECTOR DE TIPO DE REACTIVO (Structure / Written Expression) */}
                    <div className="flex bg-neutral-950 p-1 rounded-xl border border-neutral-900 gap-1.5 w-full">
                      <button
                        onClick={() => setSelectedTypeFilter('Structure')}
                        className={cn(
                          "flex-1 py-2.5 text-[10px] font-mono font-black uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 border",
                          selectedTypeFilter === 'Structure'
                            ? "bg-[#A8D301] text-black border-[#A8D301] shadow-lg shadow-[#A8D301]/10 font-black"
                            : "bg-transparent text-zinc-500 border-transparent hover:text-zinc-300"
                        )}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                        STRUCTURE (Tipo 1)
                      </button>
                      <button
                        onClick={() => setSelectedTypeFilter('Written Expression')}
                        className={cn(
                          "flex-1 py-2.5 text-[10px] font-mono font-black uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 border",
                          selectedTypeFilter === 'Written Expression'
                            ? "bg-[#A8D301] text-black border-[#A8D301] shadow-lg shadow-[#A8D301]/10 font-black"
                            : "bg-transparent text-zinc-500 border-transparent hover:text-zinc-300"
                        )}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        WRITTEN EXPRESSION (Tipo 2)
                      </button>
                    </div>

                    {!quizCompleted ? (
                      <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 flex flex-col justify-between flex-1 min-h-[340px]">
                        
                        {/* Question Header Status */}
                        <div className="flex justify-between items-center border-b border-zinc-900/60 pb-3 mb-4">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2 py-0.5 bg-fuchsia-950 text-fuchsia-400 text-[9px] font-mono font-bold rounded-md border border-fuchsia-900/40 uppercase">
                              {quizQuestions[currentQuizIndex]?.category}
                            </span>
                            <span className={cn(
                              "px-2 py-0.5 text-[9px] font-mono font-bold rounded-md border uppercase",
                              quizQuestions[currentQuizIndex]?.type === "Written Expression"
                                ? "bg-amber-950/40 text-amber-400 border-amber-900/40"
                                : "bg-blue-950/40 text-blue-400 border-blue-900/40"
                            )}>
                              {quizQuestions[currentQuizIndex]?.type === "Written Expression"
                                ? "Written Expression"
                                : "Structure"}
                            </span>
                          </div>
                          
                          {/* Timer HUD */}
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono">
                              <Timer className={cn(
                                "w-3.5 h-3.5 transition-colors",
                                timeLeft < 10 ? "text-red-500 animate-pulse" : timeLeft < 20 ? "text-yellow-500" : "text-fuchsia-400"
                              )} />
                              <span className={cn(
                                "font-black tracking-widest",
                                timeLeft < 10 ? "text-red-400 font-black animate-pulse" : timeLeft < 20 ? "text-yellow-400" : "text-zinc-300"
                              )}>
                                00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-zinc-500">
                              Pregunta <strong className="text-white">{currentQuizIndex + 1}</strong> de {quizQuestions.length}
                            </span>
                          </div>
                        </div>

                        {/* The Actual Question Sentence */}
                        <div className="my-2">
                          <h5 className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block mb-1.5">
                            {quizQuestions[currentQuizIndex]?.type === "Written Expression"
                              ? "IDENTIFICA EL FRAGMENTO INCORRECTO EN LA ORACIÓN:"
                              : "COMPLETA LA ORACIÓN CON LA OPCIÓN CORRECTA:"}
                          </h5>
                          {renderSimulatedQuestionText(quizQuestions[currentQuizIndex]?.question, quizQuestions[currentQuizIndex]?.type)}
                        </div>

                        {/* Interactive Multiple Choice Options List */}
                        <div className="flex flex-col gap-2 mt-5">
                          {timeLeft === 0 && selectedOptionIndex === null && (
                            <div className="p-2.5 bg-red-950/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400 font-mono text-[10px] animate-pulse mb-1">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              <span>¡Tiempo de examen agotado! Se congela el reactivo y se muestra la respuesta correcta.</span>
                            </div>
                          )}

                          {quizQuestions[currentQuizIndex]?.options.map((option, index) => {
                            const isSelected = selectedOptionIndex === index;
                            const isCorrectAnswer = index === quizQuestions[currentQuizIndex].correctIndex;
                            const showSuccessStyle = isQuizAnswered && isCorrectAnswer;
                            const showFailureStyle = isQuizAnswered && isSelected && !isCorrectAnswer;

                            return (
                              <button
                                key={index}
                                onClick={() => handleSelectOption(index)}
                                disabled={isQuizAnswered}
                                className={cn(
                                  "p-3.5 border text-left text-xs font-mono rounded-xl transition-all flex items-center justify-between cursor-pointer active:scale-[0.99]",
                                  isQuizAnswered ? "disabled:opacity-90" : "hover:bg-zinc-900/60 hover:border-fuchsia-500/30",
                                  showSuccessStyle
                                    ? "bg-emerald-950/30 border-emerald-500 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.15)]"
                                    : showFailureStyle
                                    ? "bg-red-950/30 border-red-500 text-red-300"
                                    : isSelected
                                    ? "bg-fuchsia-950/30 border-fuchsia-500 text-fuchsia-300"
                                    : "bg-neutral-950 border-neutral-900 text-zinc-300"
                                )}
                              >
                                <span className="flex items-center gap-3">
                                  <span className={cn(
                                    "w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[10px] font-black shrink-0 border",
                                    showSuccessStyle
                                      ? "bg-emerald-500 text-black border-emerald-400"
                                      : showFailureStyle
                                      ? "bg-red-500 text-black border-red-400"
                                      : isSelected
                                      ? "bg-fuchsia-600 text-white border-fuchsia-500"
                                      : "bg-zinc-900 text-zinc-400 border-zinc-800"
                                  )}>
                                    {String.fromCharCode(65 + index)}
                                  </span>
                                  <span className="leading-relaxed font-medium">{option}</span>
                                </span>

                                {/* Feedback icon inside options */}
                                {isQuizAnswered && isCorrectAnswer && (
                                  <span className="text-[9px] font-bold text-emerald-400 font-mono flex items-center gap-1 shrink-0 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                    CORRECTO ✓
                                  </span>
                                )}
                                {isQuizAnswered && isSelected && !isCorrectAnswer && (
                                  <span className="text-[9px] font-bold text-red-400 font-mono flex items-center gap-1 shrink-0 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                                    INCORRECTO ✗
                                  </span>
                                )}
                                {isQuizAnswered && selectedOptionIndex === null && isCorrectAnswer && (
                                  <span className="text-[9px] font-bold text-amber-400 font-mono flex items-center gap-1 shrink-0 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 animate-pulse">
                                    RESPUESTA 💡
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Interactive Navigation Panel (Next or Generate dynamic) */}
                        <div className="flex justify-between items-center mt-6 pt-4 border-t border-zinc-900/60 gap-3">
                          <button
                            onClick={handleGenerateAIQuestion}
                            disabled={isGeneratingQuizQuestion}
                            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-fuchsia-500/30 rounded-xl text-[10px] font-mono font-bold uppercase text-fuchsia-400 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 shrink-0"
                          >
                            {isGeneratingQuizQuestion ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                <span>Creando...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                                <span>Generar con IA ⚡</span>
                              </>
                            )}
                          </button>

                          {isQuizAnswered && (
                            <button
                              onClick={handleNextQuestion}
                              className="px-5 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-mono text-[10px] font-bold uppercase rounded-xl transition-all duration-150 ease-out flex items-center gap-1.5 cursor-pointer transform -translate-y-[2px] shadow-[0_2px_0_0_#701a75] hover:-translate-y-[4px] hover:shadow-[0_4px_0_0_#701a75] active:translate-y-0 active:shadow-none"
                            >
                              <span>Siguiente</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                      </div>
                    ) : (
                      // --- QUIZ COMPLETED CELEBRATION CARD ---
                      <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-8 text-center flex flex-col items-center justify-center flex-1 min-h-[340px] animate-fadeIn">
                        <div className="w-16 h-16 bg-fuchsia-500/10 border-2 border-fuchsia-500/40 rounded-full flex items-center justify-center text-fuchsia-400 mb-5 shadow-[0_0_20px_rgba(217,70,239,0.25)] animate-bounce">
                          <Sparkles className="w-8 h-8" />
                        </div>
                        <span className="text-[10px] font-mono tracking-widest text-fuchsia-400 font-bold uppercase block mb-1">
                          SIMULACIÓN COMPLETADA
                        </span>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">
                          Reporte Final del Simulador
                        </h3>

                        {/* TOEFL Rubric Precision Estimation */}
                        <div className="my-6 p-4 bg-zinc-900/60 rounded-2xl border border-zinc-800 flex items-center gap-6 max-w-sm">
                          <div className="text-center shrink-0">
                            <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold block mb-1">PRECISIÓN TOEFL</span>
                            <span className="text-3xl font-black text-fuchsia-400">
                              {Math.round((quizScore / quizQuestions.length) * 30)}
                              <span className="text-xs text-white font-bold"> / 30 pts</span>
                            </span>
                          </div>
                          <div className="w-[1px] h-10 bg-zinc-800" />
                          <div className="text-left font-mono">
                            <span className="text-[8px] text-zinc-500 uppercase font-black block">SCORE EN EXAMEN:</span>
                            <span className="text-xs text-zinc-300 font-semibold">{quizScore} de {quizQuestions.length} respuestas correctas.</span>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={handleRestartQuiz}
                            className="px-5 py-3 border-2 border-zinc-700 bg-zinc-900 text-[10px] font-mono font-bold uppercase rounded-xl text-zinc-300 hover:bg-zinc-800 transition-all duration-150 ease-out flex items-center gap-1.5 cursor-pointer transform -translate-y-[2px] shadow-[0_2px_0_0_#1c1917]"
                          >
                            <span>Reiniciar Simulador</span>
                          </button>
                          <button
                            onClick={handleGenerateAIQuestion}
                            className="px-5 py-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-[10px] font-mono font-black uppercase rounded-xl transition-all duration-150 ease-out flex items-center gap-1.5 cursor-pointer transform -translate-y-[2px] shadow-[0_2px_0_0_#701a75]"
                          >
                            <span>Preguntas IA Infinitas ⚡</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Pedagogical explanations & tip panel */}
                  <div className="w-full lg:w-[360px] bg-neutral-950 border border-neutral-900 rounded-2xl p-5 font-mono text-xs flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-900 pb-2">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">EVALUACIÓN PEDAGÓGICA</span>
                        <div className="text-[9px] text-zinc-600 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>EXPLAINER CORE</span>
                        </div>
                      </div>

                      {isQuizAnswered && quizQuestions[currentQuizIndex] ? (
                        <div className="space-y-4 animate-fadeIn">
                          {/* Athena's Motivation Feedback Engine Block */}
                          {(() => {
                            const isCorrect = selectedOptionIndex === quizQuestions[currentQuizIndex].correctIndex;
                            const motivationIndex = currentQuizIndex % CORRECT_MOTIVATIONS.length;
                            const motivationPhrase = isCorrect 
                              ? CORRECT_MOTIVATIONS[motivationIndex] 
                              : INCORRECT_MOTIVATIONS[motivationIndex];

                            return (
                              <div className={cn(
                                "p-4 border rounded-xl space-y-2 relative overflow-hidden transition-all duration-300 shadow-md",
                                isCorrect 
                                  ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300"
                                  : "bg-amber-950/20 border-amber-500/30 text-amber-300"
                              )}>
                                <div className="flex items-center gap-2">
                                  {isCorrect ? (
                                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 animate-bounce" />
                                  ) : (
                                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
                                  )}
                                  <span className="text-[9px] font-mono font-black uppercase tracking-widest">
                                    {isCorrect ? "¡Precisión impecable!" : "Buen intento, analizamos..."}
                                  </span>
                                </div>
                                <p className="text-[11px] font-sans font-medium leading-relaxed italic text-zinc-100">
                                  "{motivationPhrase}"
                                </p>
                                <div className={cn(
                                  "absolute right-1 bottom-1 opacity-10 font-black text-2xl font-mono",
                                  isCorrect ? "text-emerald-400" : "text-amber-400"
                                )}>
                                  {isCorrect ? "✓" : "💡"}
                                </div>
                              </div>
                            );
                          })()}

                          {/* Correct option badge */}
                          <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-900 space-y-1">
                            <span className="text-[8.5px] text-zinc-500 font-bold uppercase block">RESPUESTA CORRECTA:</span>
                            <p className="text-xs text-emerald-400 font-sans font-bold">
                              {String.fromCharCode(65 + quizQuestions[currentQuizIndex].correctIndex)}) {quizQuestions[currentQuizIndex].options[quizQuestions[currentQuizIndex].correctIndex]}
                            </p>
                          </div>

                          {/* Pedagogical Breakdown */}
                          <div className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-900 space-y-2">
                            <span className="text-[8.5px] text-fuchsia-400 font-bold uppercase block">ANÁLISIS DE DIAGNÓSTICO:</span>
                            <p className="text-[11px] text-zinc-300 font-sans leading-relaxed">
                              {quizQuestions[currentQuizIndex].explanation}
                            </p>
                          </div>

                          {/* Strategy Tips */}
                          <div className="p-4 bg-fuchsia-950/10 border border-fuchsia-900/20 rounded-xl space-y-1.5">
                            <span className="text-[8.5px] text-fuchsia-400 font-bold uppercase block flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" /> Estrategia de Examen
                            </span>
                            <p className="text-[10.5px] text-zinc-400 font-sans leading-relaxed">
                              {quizQuestions[currentQuizIndex].tip}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="py-12 text-center text-zinc-600 flex flex-col items-center gap-3">
                          <Bot className="w-8 h-8 text-zinc-800 animate-pulse" />
                          <span className="text-[10px] leading-relaxed max-w-[220px]">
                            Selecciona una opción de respuesta en el simulador para desbloquear el análisis pedagógico oficial del TOEFL y los tips de examen.
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Telemetry log on footer */}
                    <div className="mt-4 pt-3 border-t border-neutral-900">
                      <div className="text-[8px] text-zinc-600 uppercase tracking-widest font-bold mb-1.5">
                        MÉTRICAS DEL SIMULADOR TOEFL
                      </div>
                      <div className="space-y-1 text-[8.5px] text-fuchsia-500/70">
                        {telemetry.map((log, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span className="w-1 h-1 bg-fuchsia-500 rounded-full" />
                            <span>{log}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Render dedicated spectator gallery transition */}
      {isTransitioning && (
        <SpectatorGalleryTransition onComplete={onTriggerTransition} />
      )}

      <PremiumModal 
        isOpen={showPremiumModal} 
        onClose={() => setShowPremiumModal(false)} 
      />
    </div>
  )
}


