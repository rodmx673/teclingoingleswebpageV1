'use client'

import React, { useState, useEffect, useRef, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ClipboardCheck, Timer, Award, Play, BookOpen, Volume2, 
  HelpCircle, CheckCircle2, AlertCircle, ArrowRight, ExternalLink, 
  RefreshCw, Check, X, ShieldCheck, Loader2, Sparkles, Star, ChevronRight,
  Lock
} from "lucide-react"
import { cn } from "../../lib/utils"
import { useFreemiumGate } from "../../hooks/useFreemiumGate"
import { useGoogleTTS } from "../../hooks/useGoogleTTS"
import { PremiumModal } from "./PremiumModal"

// --- TYPES ---
export interface TOEFLQuestion {
  id: string
  nivel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  seccion: 'LISTENING' | 'STRUCTURE' | 'READING'
  pregunta: string
  opciones: string[]
  respuesta_correcta: 'A' | 'B' | 'C' | 'D'
  explicacion_pedagogica: string
  replaceRange?: string
}

interface ExamSection {
  id: 'listening' | 'structure' | 'reading'
  title: string
  subtitle: string
  icon: React.ComponentType<any>
  duration: number // in seconds (e.g., 600 for 10 minutes)
  description: string
  contextTitle?: string
  contextText?: string
  dialogueTranscript?: string
}

// --- MASTER BANK OF 90 PREMIUM QUESTIONS (15 PER CEFR LEVEL: 5 PER SECTION) ---
const TOEFL_QUESTION_BANK: TOEFLQuestion[] = [
  // ==================== LEVEL A1 ====================
  // LISTENING (5 Questions)
  {
    id: "SIM_A1_LIST_001",
    nivel: "A1",
    seccion: "LISTENING",
    pregunta: "1. What is Sam's main problem?",
    opciones: [
      "A) He wants to buy a new laptop screen.",
      "B) He needs help to turn on his new laptop.",
      "C) He cannot connect to his printer.",
      "D) He lost his power cable at home."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Sam dice explícitamente al inicio: 'I need to turn on my new laptop' (Necesito encender mi nueva laptop)."
  },
  {
    id: "SIM_A1_LIST_002",
    nivel: "A1",
    seccion: "LISTENING",
    pregunta: "2. What does Luna tell Sam to plug in first?",
    opciones: [
      "A) The mouse device.",
      "B) The network connector.",
      "C) The power cable.",
      "D) The headphones socket."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Luna le da la primera instrucción: 'First, plug in the power cable' (Primero, conecta el cable de alimentación)."
  },
  {
    id: "SIM_A1_LIST_003",
    nivel: "A1",
    seccion: "LISTENING",
    pregunta: "3. Where is the round power button located on Sam's laptop?",
    opciones: [
      "A) On the left side of the keyboard.",
      "B) On the bottom of the computer cover.",
      "C) On the top right corner.",
      "D) Underneath the battery slot."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Luna indica la ubicación del botón: 'press the round power button on the top right' (presiona el botón redondo en la parte superior derecha)."
  },
  {
    id: "SIM_A1_LIST_004",
    nivel: "A1",
    seccion: "LISTENING",
    pregunta: "4. What shape or color is the web browser icon?",
    opciones: [
      "A) A red square.",
      "B) A blue circle.",
      "C) A green triangle.",
      "D) A yellow star."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Luna lo describe para Sam: 'It is the blue circle on your screen' (Es el círculo azul en tu pantalla)."
  },
  {
    id: "SIM_A1_LIST_005",
    nivel: "A1",
    seccion: "LISTENING",
    pregunta: "5. How many times should Sam click the blue circle icon to open it?",
    opciones: [
      "A) One time gently.",
      "B) Three times fast.",
      "C) Five times total.",
      "D) Twice (two times)."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "Luna indica la acción de doble clic: 'Click it twice to open it' (Haz clic dos veces para abrirlo)."
  },
  // STRUCTURE (5 Questions)
  {
    id: "SIM_A1_STR_001",
    nivel: "A1",
    seccion: "STRUCTURE",
    pregunta: "1. My colleague ______ a brand new mechanical keyboard yesterday.",
    opciones: [
      "A) buy",
      "B) bought",
      "C) buys",
      "D) buying"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "La palabra clave 'yesterday' requiere el verbo en pasado simple regular o irregular ('bought')."
  },
  {
    id: "SIM_A1_STR_002",
    nivel: "A1",
    seccion: "STRUCTURE",
    pregunta: "2. They ______ first-year computer engineering students at our local institute.",
    opciones: [
      "A) is",
      "B) am",
      "C) are",
      "D) be"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El sujeto plural 'They' requiere la forma plural correspondiente del verbo to be en presente ('are')."
  },
  {
    id: "SIM_A1_STR_003",
    nivel: "A1",
    seccion: "STRUCTURE",
    pregunta: "3. This silver monitor is ______; I bought it last week.",
    opciones: [
      "A) mine",
      "B) my",
      "C) me",
      "D) I"
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "La oración requiere un pronombre posesivo al final para indicar pertenencia ('mine')."
  },
  {
    id: "SIM_A1_STR_004",
    nivel: "A1",
    seccion: "STRUCTURE",
    pregunta: "4. I am currently writing ______ email to our team supervisor.",
    opciones: [
      "A) a",
      "B) an",
      "C) any",
      "D) some"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "La palabra 'email' comienza con un sonido de vocal, por lo que exige el artículo indefinido 'an'."
  },
  {
    id: "SIM_A1_STR_005",
    nivel: "A1",
    seccion: "STRUCTURE",
    pregunta: "5. She ______ like to use the old operating system anymore.",
    opciones: [
      "A) do not",
      "B) is not",
      "C) does not",
      "D) has not"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Para la tercera persona del singular ('She'), el auxiliar negativo correcto en presente simple es 'does not'."
  },
  // READING (5 Questions)
  {
    id: "SIM_A1_READ_001",
    nivel: "A1",
    seccion: "READING",
    pregunta: "1. What is the primary topic of this simple reading passage?",
    opciones: [
      "A) The computer keyboard and its keys.",
      "B) How to fix a broken laptop motherboard.",
      "C) The history of screen resolution.",
      "D) Designing artificial intelligence tools."
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "El texto describe detalladamente el teclado de la computadora y explica la utilidad de sus principales teclas."
  },
  {
    id: "SIM_A1_READ_002",
    nivel: "A1",
    seccion: "READING",
    pregunta: "2. According to the text, what is the biggest key on the keyboard?",
    opciones: [
      "A) The Enter key.",
      "B) The spacebar.",
      "C) The Shift key.",
      "D) The Caps Lock key."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto lo dice directamente: 'The biggest key on the keyboard is the spacebar' (La tecla más grande es la barra espaciadora)."
  },
  {
    id: "SIM_A1_READ_003",
    nivel: "A1",
    seccion: "READING",
    pregunta: "3. On which side of the keyboard is the Enter key located?",
    opciones: [
      "A) On the left side.",
      "B) On the top center.",
      "C) On the right side.",
      "D) On the bottom left."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El pasaje menciona: 'The Enter key is on the right side' (La tecla Enter está en el lado derecho)."
  },
  {
    id: "SIM_A1_READ_004",
    nivel: "A1",
    seccion: "READING",
    pregunta: "4. What key do you press to make spaces between words?",
    opciones: [
      "A) The Shift key.",
      "B) The spacebar.",
      "C) The Caps Lock key.",
      "D) The Backspace key."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto aclara: 'you press it to make a space between words' (la presionas para crear un espacio entre palabras)."
  },
  {
    id: "SIM_A1_READ_005",
    nivel: "A1",
    seccion: "READING",
    pregunta: "5. Why are Shift and Caps Lock keys useful according to paragraph 3?",
    opciones: [
      "A) To shut down the computer system.",
      "B) To connect the keyboard to the screen.",
      "C) To write numbers fast.",
      "D) To make big capital letters."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "El texto dice: 'to make big capital letters' (para crear letras mayúsculas grandes)."
  },

  // ==================== LEVEL A2 ====================
  // LISTENING (5 Questions)
  {
    id: "SIM_A2_LIST_001",
    nivel: "A2",
    seccion: "LISTENING",
    pregunta: "1. Why couldn't Alex upload his homework to the school server?",
    opciones: [
      "A) The server was completely down.",
      "B) The PDF file size was too large.",
      "C) The user credentials were wrong.",
      "D) He used the incorrect portal link."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Alex explica que el sistema le arrojó un error indicando: 'File size too large' (Tamaño de archivo demasiado grande)."
  },
  {
    id: "SIM_A2_LIST_002",
    nivel: "A2",
    seccion: "LISTENING",
    pregunta: "2. What is the maximum file size limit of the university LMS?",
    opciones: [
      "A) Two megabytes.",
      "B) Ten megabytes.",
      "C) Five megabytes.",
      "D) One gigabyte."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El profesor Brown especifica: 'the learning management system has a five megabyte limit' (el sistema de aprendizaje tiene un límite de cinco megabytes)."
  },
  {
    id: "SIM_A2_LIST_003",
    nivel: "A2",
    seccion: "LISTENING",
    pregunta: "3. What makes Alex's document file size so large?",
    opciones: [
      "A) Long text paragraphs.",
      "B) High-resolution screenshots.",
      "C) Included audio records.",
      "D) Too many external links."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Alex confiesa: 'I have many high-resolution screenshots in my document' (Tengo muchas capturas de pantalla de alta resolución en mi documento)."
  },
  {
    id: "SIM_A2_LIST_004",
    nivel: "A2",
    seccion: "LISTENING",
    pregunta: "4. What does the professor recommend doing to solve this issue?",
    opciones: [
      "A) Compress the screenshots or use a compression tool.",
      "B) Email the document directly to his inbox.",
      "C) Delete half of his written homework.",
      "D) Buy a physical USB drive to submit it."
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "El profesor aconseja: 'You should compress those images or use an online tool to reduce the file size' (Deberías comprimir las imágenes o usar una herramienta en línea)."
  },
  {
    id: "SIM_A2_LIST_005",
    nivel: "A2",
    seccion: "LISTENING",
    pregunta: "5. What is the standard HTTP error status when a server cannot find a file?",
    opciones: [
      "A) HTTP 500 error.",
      "B) HTTP 200 OK.",
      "C) HTTP 404 Not Found.",
      "D) HTTP 403 Forbidden."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El profesor menciona que si el archivo no está en la ruta correcta, el servidor retorna el famoso '404 Not Found'."
  },
  // STRUCTURE (5 Questions)
  {
    id: "SIM_A2_STR_001",
    nivel: "A2",
    seccion: "STRUCTURE",
    pregunta: "1. Last night, our central database ______ because of a sudden electricity failure.",
    opciones: [
      "A) crash",
      "B) crashed",
      "C) crashes",
      "D) crashing"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El indicador temporal pasado 'Last night' exige la conjugación en pasado simple ('crashed')."
  },
  {
    id: "SIM_A2_STR_002",
    nivel: "A2",
    seccion: "STRUCTURE",
    pregunta: "2. Building dynamic web applications is ______ than configuring a basic landing page.",
    opciones: [
      "A) difficult",
      "B) as difficult",
      "C) more difficult",
      "D) most difficult"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Se requiere la forma comparativa 'more difficult' acompañada de 'than' para comparar dos tareas de ingeniería."
  },
  {
    id: "SIM_A2_STR_003",
    nivel: "A2",
    seccion: "STRUCTURE",
    pregunta: "3. The desktop computer ______ is on the main laboratory table belongs to the director.",
    opciones: [
      "A) that",
      "B) who",
      "C) whose",
      "D) whom"
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "Para referirse a objetos inanimados ('computer') en cláusulas de relativo, el pronombre correcto es 'that'."
  },
  {
    id: "SIM_A2_STR_004",
    nivel: "A2",
    seccion: "STRUCTURE",
    pregunta: "4. We need to install three new high-speed ______ in the academic offices.",
    opciones: [
      "A) router",
      "B) routers",
      "C) router's",
      "D) routing"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El cuantificador de número 'three' exige la forma plural regular del sustantivo ('routers')."
  },
  {
    id: "SIM_A2_STR_005",
    nivel: "A2",
    seccion: "STRUCTURE",
    pregunta: "5. He has been debugging this python script ______ eight o'clock this morning.",
    opciones: [
      "A) for",
      "B) during",
      "C) since",
      "D) from"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Para señalar el punto específico de inicio de una acción en presente perfecto progresivo, se utiliza 'since'."
  },
  // READING (5 Questions)
  {
    id: "SIM_A2_READ_001",
    nivel: "A2",
    seccion: "READING",
    pregunta: "1. According to paragraph 1, what is a web server?",
    opciones: [
      "A) A computer screen with high resolution.",
      "B) A computer that stores website files.",
      "C) A software that writes computer code.",
      "D) A cable that connects routers."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto especifica que un servidor web es una computadora dedicada a almacenar archivos de páginas de internet."
  },
  {
    id: "SIM_A2_READ_002",
    nivel: "A2",
    seccion: "READING",
    pregunta: "2. What happens when you type a web address into your browser?",
    opciones: [
      "A) Your computer restarts immediately.",
      "B) Your browser sends an HTTP request.",
      "C) The database deletes all cookies.",
      "D) The server room shuts down."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El pasaje menciona: 'your computer sends an HTTP request across the internet to the server'."
  },
  {
    id: "SIM_A2_READ_003",
    nivel: "A2",
    seccion: "READING",
    pregunta: "3. What does the server send back to your web browser?",
    opciones: [
      "A) A hardware virus.",
      "B) A physical package.",
      "C) An HTTP response with website files.",
      "D) A clean PDF download."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El texto detalla: 'sends them back to your browser as an HTTP response'."
  },
  {
    id: "SIM_A2_READ_004",
    nivel: "A2",
    seccion: "READING",
    pregunta: "4. What HTTP status code is sent if a file cannot be found on the server?",
    opciones: [
      "A) HTTP 200 OK.",
      "B) HTTP 404 Not Found.",
      "C) HTTP 500 Server Error.",
      "D) HTTP 301 Redirect."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto menciona que el error de archivo no encontrado es 'usually a 404 Not Found error'."
  },
  {
    id: "SIM_A2_READ_005",
    nivel: "A2",
    seccion: "READING",
    pregunta: "5. Why is it important for web servers to stay online all the time?",
    opciones: [
      "A) So engineers can get paid more.",
      "B) To avoid physical wear on cables.",
      "C) To increase the hardware temperature.",
      "D) So users can visit websites at any time."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "Al final se explica: 'stay online all the time so people can visit websites whenever they want'."
  },

  // ==================== LEVEL B1 ====================
  // LISTENING (5 Questions)
  {
    id: "SIM_B1_LIST_001",
    nivel: "B1",
    seccion: "LISTENING",
    pregunta: "1. What system migration are Carlos and Diana actively discussing?",
    opciones: [
      "A) Moving physical offices to another state.",
      "B) Migrating a client's website to a Virtual Private Server (VPS).",
      "C) Deleting SQL database clusters.",
      "D) Upgrading physical network cables."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Carlos plantea el objetivo técnico al inicio: 'migrate their website from shared hosting to a private virtual server (VPS)'."
  },
  {
    id: "SIM_B1_LIST_002",
    nivel: "B1",
    seccion: "LISTENING",
    pregunta: "2. What is a primary performance benefit of a VPS over standard shared hosting?",
    opciones: [
      "A) Dedicated RAM and CPU resources to improve speeds.",
      "B) Free domain names and automatic SEO tags.",
      "C) Full manual physical control over data center.",
      "D) Lower cost compared to shared infrastructure."
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "Diana explica: 'A VPS will give them dedicated RAM and CPU resources, which will improve loading speeds'."
  },
  {
    id: "SIM_B1_LIST_003",
    nivel: "B1",
    seccion: "LISTENING",
    pregunta: "3. What is Carlos's primary worry regarding the database during migration?",
    opciones: [
      "A) Slow query execution times.",
      "B) The SQL schema size limits.",
      "C) Losing critical database records.",
      "D) Database system licensing fees."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Carlos menciona explícitamente: 'We can't afford to lose any database records' (No podemos permitirnos perder registros de la base de datos)."
  },
  {
    id: "SIM_B1_LIST_004",
    nivel: "B1",
    seccion: "LISTENING",
    pregunta: "4. What safety steps does Diana say must be done before updating the DNS records?",
    opciones: [
      "A) Delete the staging server completely.",
      "B) Format the target VPS server room.",
      "C) Perform a full SQL dump and backup all media assets.",
      "D) Contact the domain registrar support."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Diana indica como protocolo de seguridad: 'We must perform a full SQL dump and backup all media assets before updating the DNS records'."
  },
  {
    id: "SIM_B1_LIST_005",
    nivel: "B1",
    seccion: "LISTENING",
    pregunta: "5. At what time of the day do they plan to execute the migration to minimize impact?",
    opciones: [
      "A) At noon during peak lunch traffic.",
      "B) At 9:00 AM in the morning.",
      "C) Exactly at 6:00 PM evening.",
      "D) At midnight (12:00 AM)."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "Diana sugiere el horario de menor tráfico: 'We'll do it at midnight' (Lo haremos a la medianoche)."
  },
  // STRUCTURE (5 Questions)
  {
    id: "SIM_B1_STR_001",
    nivel: "B1",
    seccion: "STRUCTURE",
    pregunta: "1. The security software ______ by our specialized QA team since last Monday.",
    opciones: [
      "A) is testing",
      "B) tested",
      "C) has been tested",
      "D) was testing"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "La acción pasiva iniciada en el pasado que continúa vigente ('since last Monday') exige la forma de presente perfecto pasivo ('has been tested')."
  },
  {
    id: "SIM_B1_STR_002",
    nivel: "B1",
    seccion: "STRUCTURE",
    pregunta: "2. If we had upgraded the hardware last semester, our servers ______ under heavy load now.",
    opciones: [
      "A) would run",
      "B) would be running",
      "C) will run",
      "D) ran"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Se trata de un condicional mixto (hypothetical past condition leading to a present result): 'If + had + past participle, would be + -ing'."
  },
  {
    id: "SIM_B1_STR_003",
    nivel: "B1",
    seccion: "STRUCTURE",
    pregunta: "3. You ______ always backup all user data tables before installing major system patches.",
    opciones: [
      "A) should",
      "B) ought",
      "C) might",
      "D) would"
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "El modal 'should' expresa recomendación o estándar técnico de seguridad operacional."
  },
  {
    id: "SIM_B1_STR_004",
    nivel: "B1",
    seccion: "STRUCTURE",
    pregunta: "4. Our lead backend programmer, ______ designed this secure system, is very experienced.",
    opciones: [
      "A) which",
      "B) who",
      "C) whose",
      "D) whom"
    ],
    replaceRange: "B",
    respuesta_correcta: "B",
    explicacion_pedagogica: "Para personas ('programmer') en cláusulas explicativas no restrictivas, el pronombre de relativo correcto es 'who'."
  },
  {
    id: "SIM_B1_STR_005",
    nivel: "B1",
    seccion: "STRUCTURE",
    pregunta: "5. All of us look forward to ______ the next beta iteration of the mobile portal.",
    opciones: [
      "A) launch",
      "B) launched",
      "C) launching",
      "D) be launching"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "La locución 'look forward to' rige de forma mandatoria un verbo en gerundio ('launching')."
  },
  // READING (5 Questions)
  {
    id: "SIM_B1_READ_001",
    nivel: "B1",
    seccion: "READING",
    pregunta: "1. What is the fundamental concept of 'open source' software?",
    opciones: [
      "A) Software that costs absolutely nothing to download.",
      "B) Programs whose source code is freely available to modify and inspect.",
      "C) Platforms with no cybersecurity protocols.",
      "D) Code written by a single expert developer."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto define 'open source' como: 'programs whose source code is freely available for anyone to inspect, modify, and distribute'."
  },
  {
    id: "SIM_B1_READ_002",
    nivel: "B1",
    seccion: "READING",
    pregunta: "2. Who created the Linux operating system kernel in 1991?",
    opciones: [
      "A) Diana Carlos.",
      "B) Linus Torvalds.",
      "C) Dr. Brown.",
      "D) Marcus Envoy."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El pasaje lo menciona: 'Linux, an operating system kernel created by Linus Torvalds in 1991'."
  },
  {
    id: "SIM_B1_READ_003",
    nivel: "B1",
    seccion: "READING",
    pregunta: "3. What powers the majority of the world's modern web servers today?",
    opciones: [
      "A) Monolithic legacy executables.",
      "B) Shared hosting software databases.",
      "C) Linux-based systems.",
      "D) Personal desktop computers."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El texto dice que las contribuciones convirtieron a Linux en un sistema robusto 'that now powers most of the world's web servers'."
  },
  {
    id: "SIM_B1_READ_004",
    nivel: "B1",
    seccion: "READING",
    pregunta: "4. Why is collaborative programming highly useful in the software industry?",
    opciones: [
      "A) Because it guarantees high salary caps.",
      "B) Because it helps developers find and fix bugs quickly.",
      "C) It completely removes the need for web servers.",
      "D) It lets students submit homework without files."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El pasaje detalla: 'Collaborative programming allows developers to find and fix security bugs quickly'."
  },
  {
    id: "SIM_B1_READ_005",
    nivel: "B1",
    seccion: "READING",
    pregunta: "5. What is the main purpose of licenses like the MIT and GNU GPL?",
    opciones: [
      "A) To charge companies for using source code.",
      "B) To prevent developers from copying files.",
      "C) To verify user credentials on staging.",
      "D) To ensure that open source software remains free."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "El párrafo final aclara: 'ensure that open source software remains free and accessible for future generations'."
  },

  // ==================== LEVEL B2 ====================
  // LISTENING (5 Questions)
  {
    id: "SIM_B2_LIST_001",
    nivel: "B2",
    seccion: "LISTENING",
    pregunta: "1. What is the primary issue the software engineering team is currently discussing?",
    opciones: [
      "A) A missing security credentials file in the API Gateway.",
      "B) Database CPU utilization peaks caused by unoptimized queries during load spikes.",
      "C) A total server hardware failure in the main physical data center.",
      "D) Changing the UI layout of the user registration page."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "La ingeniera principal (Alicia) comienza detallando picos extremos de uso de CPU en la base de datos debido a consultas no optimizadas."
  },
  {
    id: "SIM_B2_LIST_002",
    nivel: "B2",
    seccion: "LISTENING",
    pregunta: "2. According to Robert, what is causing the major database bottleneck?",
    opciones: [
      "A) Lack of memory bandwidth inside the VM containers.",
      "B) Too many concurrent write logs on the development nodes.",
      "C) Unoptimized JOIN queries on the transactions table without indexing.",
      "D) Network latency caused by local firewall configurations."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Robert explica que el cuello de botella se debe a consultas JOIN no optimizadas en la tabla de transacciones de usuarios sin los índices de base de datos adecuados."
  },
  {
    id: "SIM_B2_LIST_003",
    nivel: "B2",
    seccion: "LISTENING",
    pregunta: "3. What immediate caching solution does Alicia propose to decouple read-heavy operations?",
    opciones: [
      "A) A local JSON file storage inside the Node runtime.",
      "B) A Redis caching layer to store frequently requested keys.",
      "C) Upgrading PostgreSQL database storage capacity.",
      "D) An external cron job that writes data to cloud buckets."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Alicia recomienda implementar de inmediato una capa de caché con Redis para almacenar llaves frecuentes y desacoplar operaciones pesadas de lectura."
  },
  {
    id: "SIM_B2_LIST_004",
    nivel: "B2",
    seccion: "LISTENING",
    pregunta: "4. What critical recommendation does Alicia make regarding schema changes and deployment?",
    opciones: [
      "A) Deploy directly to production to test live performance.",
      "B) Delete existing database indexes to save physical memory.",
      "C) Write a solid migration script and test it thoroughly on staging first.",
      "D) Pause all application servers for three days."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Alicia reitera que se debe redactar un script de migración sólido y probarlo en 'staging' (pre-producción) para asegurar que el despliegue final sea sin caídas (zero-downtime)."
  },
  {
    id: "SIM_B2_LIST_005",
    nivel: "B2",
    seccion: "LISTENING",
    pregunta: "5. What telemetry stack will Robert use to monitor real-time latency changes?",
    opciones: [
      "A) Direct print statements inside the browser console.",
      "B) Prometheus and Grafana dashboards.",
      "C) Google Sheets integrated with API triggers.",
      "D) Custom local system telemetry log files."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Robert confirma explícitamente al final del diálogo que utilizará Prometheus y Grafana para monitorear los patrones de latencia en tiempo real."
  },
  // STRUCTURE (5 Questions)
  {
    id: "SIM_B2_STR_001",
    nivel: "B2",
    seccion: "STRUCTURE",
    pregunta: "1. If our development team ______ the microservices earlier, we would not have experienced this cascading failure last night.",
    opciones: [
      "A) decouple",
      "B) decoupled",
      "C) had decoupled",
      "D) will decouple"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Se trata de un tercer condicional (Third Conditional) que expresa una situación hipotética en el pasado: 'If + had + past participle, would have + past participle'."
  },
  {
    id: "SIM_B2_STR_002",
    nivel: "B2",
    seccion: "STRUCTURE",
    pregunta: "2. Only after the system has passed all compliance audits ______ allowed to push the code into the production branch.",
    opciones: [
      "A) engineers are",
      "B) will engineers be",
      "C) did engineers",
      "D) do engineers"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "La locución restrictiva 'Only after...' introduce una inversión gramatical donde el verbo auxiliar ('will') debe preceder al sujeto ('engineers')."
  },
  {
    id: "SIM_B2_STR_003",
    nivel: "B2",
    seccion: "STRUCTURE",
    pregunta: "3. The database administrator is responsible ______ monitoring memory leaks in the Kubernetes cluster nodes.",
    opciones: [
      "A) to",
      "B) for",
      "C) about",
      "D) with"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El adjetivo 'responsible' rige de manera mandatoria la preposición 'for' en oraciones de asignación de tareas."
  },
  {
    id: "SIM_B2_STR_004",
    nivel: "B2",
    seccion: "STRUCTURE",
    pregunta: "4. The system architect strongly recommended that the junior developer ______ the webhook endpoints before writing documents.",
    opciones: [
      "A) tests",
      "B) test",
      "C) tested",
      "D) testing"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El verbo de recomendación 'recommend' activa el modo subjuntivo (Subjunctive Mood), el cual exige el verbo en su forma base ('test'), omitiendo la 's' de tercera persona."
  },
  {
    id: "SIM_B2_STR_005",
    nivel: "B2",
    seccion: "STRUCTURE",
    pregunta: "5. Neither the database replica set ______ the regional load balancer was affected by the severe server room electrical surge.",
    opciones: [
      "A) or",
      "B) and",
      "C) nor",
      "D) but"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "La conjunción correlativa correspondiente a 'Neither' es obligatoriamente 'nor' (Neither... nor...)."
  },
  // READING (5 Questions)
  {
    id: "SIM_B2_READ_001",
    nivel: "B2",
    seccion: "READING",
    pregunta: "1. What is the primary topic of the academic passage?",
    opciones: [
      "A) A historical analysis of localized server room hardware costs.",
      "B) The architectural shift from monolithic structures to microservices and its implications.",
      "C) The comparison between REST APIs and gRPC network protocols.",
      "D) How to program database indexing scripts inside SQL."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto expone a nivel general la transición desde los bloques monolíticos pesados hacia microservicios elásticos y los desafíos de red asociados."
  },
  {
    id: "SIM_B2_READ_002",
    nivel: "B2",
    seccion: "READING",
    pregunta: "2. The word 'monolithic' in paragraph 1 is closest in meaning to:",
    opciones: [
      "A) Modular and highly distributed",
      "B) Compiled into a single, unified structure",
      "C) Written in multiple modern programming languages",
      "D) Optimized for low latency network environments"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El artículo define 'monolithic structures' como sistemas compilados en ejecutables masivos únicos, es decir, una estructura integrada única."
  },
  {
    id: "SIM_B2_READ_003",
    nivel: "B2",
    seccion: "READING",
    pregunta: "3. According to the text, what does horizontal scaling involve?",
    opciones: [
      "A) Upgrading existing server hardware with larger storage units.",
      "B) Spawning multiple identical virtual container instances across a network of commodity hardware.",
      "C) Compiling the application into a single physical machine.",
      "D) Forcing all software services to run synchronously on a single thread."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El escalamiento horizontal consiste en desplegar contenedores virtuales idénticos ('spawn identical virtual container instances') sobre hardware común."
  },
  {
    id: "SIM_B2_READ_004",
    nivel: "B2",
    seccion: "READING",
    pregunta: "4. What false assumptions are part of the 'Fallacies of Distributed Computing'?",
    opciones: [
      "A) Incorrect rules about database index performance.",
      "B) False assumptions such as assuming the network is reliable and latency is zero.",
      "C) Misconceptions about how to teach English in engineering plantels.",
      "D) Beliefs that microservices require no writing of code."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El párrafo 3 lista las falacias de la computación distribuida, las cuales asumen de forma incorrecta que la red es confiable, el ancho de banda infinito y la latencia cero."
  },
  {
    id: "SIM_B2_READ_005",
    nivel: "B2",
    seccion: "READING",
    pregunta: "5. What does the implementation of 'idempotency' keys prevent?",
    opciones: [
      "A) Developers from pushing code to staging.",
      "B) Data duplication or accidental double transactions upon request retries.",
      "C) High CPU spikes caused by local micro-animations.",
      "D) The usage of any relational database in production."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Las llaves de idempotencia aseguran que si el cliente reintenta una petición de red fallida, esta se ejecute una sola vez, previniendo duplicidad de datos."
  },

  // ==================== LEVEL C1 ====================
  // LISTENING (5 Questions)
  {
    id: "SIM_C1_LIST_001",
    nivel: "C1",
    seccion: "LISTENING",
    pregunta: "1. What is the core system engineering problem that Sarah is addressing?",
    opciones: [
      "A) Overheated server nodes causing hardware failover routines.",
      "B) Degrading memory profiles under peak concurrent WebSocket streams on the gateway.",
      "C) Inability to resolve domain names in regional cluster B.",
      "D) A localized network partition affecting database synchronization."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Sarah explica el problema central diciendo: 'Under peak concurrent WebSocket streams, our memory profile is degrading exponentially'."
  },
  {
    id: "SIM_C1_LIST_002",
    nivel: "C1",
    seccion: "LISTENING",
    pregunta: "2. What fundamental architectural transition does Marcus propose for the gateway?",
    opciones: [
      "A) Switching to an asynchronous, non-blocking gateway like Envoy.",
      "B) Adding synchronous blocking proxies to protect server ports.",
      "C) Forcing database replicas to execute writes in a single thread.",
      "D) Moving from Go back to PHP to optimize memory footprints."
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "Marcus recomienda cambiar la arquitectura: 'Switching to an asynchronous, non-blocking gateway like Envoy or a Go-based proxy'."
  },
  {
    id: "SIM_C1_LIST_003",
    nivel: "C1",
    seccion: "LISTENING",
    pregunta: "3. According to Marcus, why would Envoy or a Go-based proxy mitigate the CPU load?",
    opciones: [
      "A) Because they bypass the local operating system kernel.",
      "B) They prevent developers from editing configuration files.",
      "C) They drastically reduce the context-switching tax on CPU nodes.",
      "D) They do not require virtual machine containers."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Marcus explica que este cambio 'should drastically reduce the context-switching tax on our CPU nodes'."
  },
  {
    id: "SIM_C1_LIST_004",
    nivel: "C1",
    seccion: "LISTENING",
    pregunta: "4. What control mechanism does Sarah suggest to throttle aggressive retry cycles?",
    opciones: [
      "A) Local browser cookie expiration policies.",
      "B) Backpressure controls.",
      "C) Multi-thread synchronization variables.",
      "D) Distributed ledger consensus hashes."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Sarah sugiere: 'Additionally, we must implement backpressure controls to throttle aggressive downstream retry cycles'."
  },
  {
    id: "SIM_C1_LIST_005",
    nivel: "C1",
    seccion: "LISTENING",
    pregunta: "5. Where and when do they plan to execute the initial canary deployment?",
    opciones: [
      "A) In the primary production datacenter next Thursday.",
      "B) On all local developer laptops tonight.",
      "C) At the regional data center of cluster A immediately.",
      "D) In regional cluster B next Tuesday."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "Marcus especifica: 'Let's run a canary deployment in regional cluster B next Tuesday'."
  },
  // STRUCTURE (5 Questions)
  {
    id: "SIM_C1_STR_001",
    nivel: "C1",
    seccion: "STRUCTURE",
    pregunta: "1. Not only ______ the database indexes last week, but they also refactored the legacy queries.",
    opciones: [
      "A) they rebuilt",
      "B) did they rebuild",
      "C) they have rebuilt",
      "D) were they rebuilding"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "La estructura con la locución negativa inicial 'Not only...' exige inversión sintáctica ('did they rebuild')."
  },
  {
    id: "SIM_C1_STR_002",
    nivel: "C1",
    seccion: "STRUCTURE",
    pregunta: "2. The principal architect insisted that the junior engineer ______ the server clusters immediately.",
    opciones: [
      "A) reboots",
      "B) reboot",
      "C) rebooted",
      "D) rebooting"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El verbo de mandato 'insist' activa de forma mandatoria el modo subjuntivo en la cláusula subordinada ('reboot' en forma base)."
  },
  {
    id: "SIM_C1_STR_003",
    nivel: "C1",
    seccion: "STRUCTURE",
    pregunta: "3. Seldom ______ seen such an elegant, low-latency implementation of distributed queues.",
    opciones: [
      "A) we have",
      "B) did we",
      "C) have we",
      "D) are we"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El adverbio restrictivo inicial 'Seldom' obliga a la inversión sujeto-auxiliar ('have we')."
  },
  {
    id: "SIM_C1_STR_004",
    nivel: "C1",
    seccion: "STRUCTURE",
    pregunta: "4. It was the legacy cache expiration policy ______ caused the persistent stale data issue.",
    opciones: [
      "A) who",
      "B) that",
      "C) whom",
      "D) what"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Se trata de una oración hendida (Cleft Sentence) con estructura de énfasis: 'It was + noun + that + verb'."
  },
  {
    id: "SIM_C1_STR_005",
    nivel: "C1",
    seccion: "STRUCTURE",
    pregunta: "5. Scarcely ______ the migration script when the regional power grid failed completely.",
    opciones: [
      "A) they had initiated",
      "B) did they initiate",
      "C) had they initiated",
      "D) were they initiating"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "La locución temporal restrictiva 'Scarcely' requiere inversión de pasado perfecto ('had they initiated') combinada con 'when'."
  },
  // READING (5 Questions)
  {
    id: "SIM_C1_READ_001",
    nivel: "C1",
    seccion: "READING",
    pregunta: "1. What is the unique cryptographic benefit of Zero-Knowledge Proofs (ZKPs)?",
    opciones: [
      "A) They compress large datasets to reduce network transport latency.",
      "B) They prove a statement's truth without revealing any underlying data.",
      "C) They automatically generate public keys on decentralized servers.",
      "D) They decrypt files without requiring any private keys."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto especifica que los ZKPs permiten probar que una declaración es verídica sin revelar la información de soporte."
  },
  {
    id: "SIM_C1_READ_002",
    nivel: "C1",
    seccion: "READING",
    pregunta: "2. How does asymmetric key cryptography ensure message confidentiality?",
    opciones: [
      "A) By distributing public keys for encryption while guarding private keys for decryption.",
      "B) By utilizing a single secret key shared between both parties.",
      "C) By deleting all private keys after the connection terminates.",
      "D) By introducing Shor's algorithm to calculate prime numbers."
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "El texto explica: 'public keys are distributed across insecure networks to encrypt messages, while corresponding private keys remain guarded to decrypt'."
  },
  {
    id: "SIM_C1_READ_003",
    nivel: "C1",
    seccion: "READING",
    pregunta: "3. What threat does quantum computing pose to current asymmetric standards?",
    opciones: [
      "A) It completely disables all web server firewall rules.",
      "B) It increases mathematical entropy levels to a point of physical breakdown.",
      "C) Shor's algorithm can factor large prime numbers in polynomial time.",
      "D) It allows provers to lie during zero-knowledge protocols."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El artículo señala: 'Shor's algorithm, which can factor primes in polynomial time', amenazando los estándares asimétricos actuales."
  },
  {
    id: "SIM_C1_READ_004",
    nivel: "C1",
    seccion: "READING",
    pregunta: "4. What organization has initiated the standardizations for post-quantum security?",
    opciones: [
      "A) Envoy Open Source Group.",
      "B) NIST.",
      "C) Prometheus and Grafana Association.",
      "D) Paxos Academic Committee."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El texto menciona directamente que 'NIST has initiated standardizations for post-quantum cryptography'."
  },
  {
    id: "SIM_C1_READ_005",
    nivel: "C1",
    seccion: "READING",
    pregunta: "5. What mathematical framework is the primary focus of post-quantum cryptography?",
    opciones: [
      "A) Standard Elliptic Curve discrete algorithms.",
      "B) Asymmetric key prime factorization.",
      "C) Polynomial network rate limiting.",
      "D) Lattice-based cryptography."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "El pasaje indica al final que NIST se está enfocando en la 'lattice-based cryptography to ensure durable, long-term security'."
  },

  // ==================== LEVEL C2 ====================
  // LISTENING (5 Questions)
  {
    id: "SIM_C2_LIST_001",
    nivel: "C2",
    seccion: "LISTENING",
    pregunta: "1. What distributed consensus protocols are Helena and Ivan evaluating?",
    opciones: [
      "A) API Gateways vs. Monolithic non-blocking Envoy proxies.",
      "B) Paxos and Raft consensus algorithms under simulated network partitions.",
      "C) Prometheus distributed tracing vs. Grafana metrics.",
      "D) Relational SQL schema migrations vs. Redis caching keys."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Helena expone el objetivo de su evaluación al inicio: 'We are evaluating our consensus model's latency under simulated network partitions'."
  },
  {
    id: "SIM_C2_LIST_002",
    nivel: "C2",
    seccion: "LISTENING",
    pregunta: "2. Under what operational conditions does Paxos exhibit significant message complexity?",
    opciones: [
      "A) Under high node churn.",
      "B) During zero-downtime rolling updates in staging.",
      "C) When there is a total power grid blackout.",
      "D) When security credentials are completely missing."
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "Helena detalla que 'Paxos exhibits significant message complexity under high node churn'."
  },
  {
    id: "SIM_C2_LIST_003",
    nivel: "C2",
    seccion: "LISTENING",
    pregunta: "3. What is a primary disadvantage or bottleneck of the Raft model?",
    opciones: [
      "A) High physical memory requirements inside Kubernetes.",
      "B) Unoptimized JOIN queries on the transactions table.",
      "C) Leader election bottlenecks.",
      "D) Inability to handle encrypted public keys."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "Ivan advierte que Raft 'might suffer from leader election bottlenecks'."
  },
  {
    id: "SIM_C2_LIST_004",
    nivel: "C2",
    seccion: "LISTENING",
    pregunta: "4. According to Helena, what factor is responsible for triggering spurious elections in Raft?",
    opciones: [
      "A) Loss of private keys during transit.",
      "B) Infinitesimal fluctuations in network transport latency.",
      "C) Deletion of databases by junior developers.",
      "D) Complete socket disconnection between regional nodes."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "Helena especifica: 'our telemetry suggests that an infinitesimal fluctuation in network transport latency can trigger spurious elections'."
  },
  {
    id: "SIM_C2_LIST_005",
    nivel: "C2",
    seccion: "LISTENING",
    pregunta: "5. What design solutions does Ivan suggest to alleviate partition stress on Raft's state machine?",
    opciones: [
      "A) Compressing the database screenshots and switching to Envoy.",
      "B) Deleting leader nodes and scaling horizontally.",
      "C) Direct manual system reboots and DNS updates.",
      "D) Introducing randomized election timeouts and exploring a hierarchical quorum."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "Ivan concluye recomendando: 'introduce randomized election timeouts and explore a hierarchical quorum configuration'."
  },
  // STRUCTURE (5 Questions)
  {
    id: "SIM_C2_STR_001",
    nivel: "C2",
    seccion: "STRUCTURE",
    pregunta: "1. Were the development cluster ______ with the new service mesh, this structural outage would have been averted.",
    opciones: [
      "A) to integrate",
      "B) to be integrated",
      "C) being integrated",
      "D) integrated"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "La cláusula condicional invertida sin 'if' (Inverted Conditional) exige la forma del infinitivo pasivo 'to be integrated'."
  },
  {
    id: "SIM_C2_STR_002",
    nivel: "C2",
    seccion: "STRUCTURE",
    pregunta: "2. The doctoral advisor recommended that the consensus state machine ______ immutable from day one.",
    opciones: [
      "A) is",
      "B) was",
      "C) be",
      "D) should be"
    ],
    replaceRange: "C",
    respuesta_correcta: "C",
    explicacion_pedagogica: "El verbo de recomendación 'recommend' exige de forma rigurosa el modo subjuntivo con la forma base del verbo to be ('be')."
  },
  {
    id: "SIM_C2_STR_003",
    nivel: "C2",
    seccion: "STRUCTURE",
    pregunta: "3. Lest the server nodes ______ overheat under peak concurrent loads, we installed auxiliary liquid-cooling units.",
    opciones: [
      "A) should",
      "B) would",
      "C) must",
      "D) shall"
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "La conjunción de propósito negativo 'Lest' rige obligatoriamente el verbo auxiliar 'should' en la sintaxis formal académica del inglés."
  },
  {
    id: "SIM_C2_STR_004",
    nivel: "C2",
    seccion: "STRUCTURE",
    pregunta: "4. Hard though the engineers ______ to debug the intermittent race condition, they could not replicate it on staging.",
    opciones: [
      "A) try",
      "B) tried",
      "C) trying",
      "D) had tried"
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "La estructura de concesión invertida 'Adjective/Adverb + though + Subject + Verb' requiere el verbo en pasado simple ('tried') para concordar con el tiempo de la oración principal."
  },
  {
    id: "SIM_C2_STR_005",
    nivel: "C2",
    seccion: "STRUCTURE",
    pregunta: "5. Much as the lead architect ______ to avoid relational models, the client's complex schema ultimately forced his hand.",
    opciones: [
      "A) wish",
      "B) wishes",
      "C) wished",
      "D) wishing"
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "La concesión 'Much as + Subject + Verb' rige un verbo conjugado, que en este contexto pasado de 'forced' debe ser 'wished'."
  },
  // READING (5 Questions)
  {
    id: "SIM_C2_READ_001",
    nivel: "C2",
    seccion: "READING",
    pregunta: "1. According to paragraph 1, how do deep neural networks differ epistemologically from classical software?",
    opciones: [
      "A) They rely entirely on human-authored rules instead of statistical datasets.",
      "B) They function as high-dimensional statistical interpolators instead of deterministic rules.",
      "C) They prevent gradient descent algorithms from backpropagating errors.",
      "D) They compile into a single massive monolithic executable binary."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El primer párrafo aclara que los modelos neuronales profundos 'function as high-dimensional statistical interpolators', contrastando con las reglas de software tradicional."
  },
  {
    id: "SIM_C2_READ_002",
    nivel: "C2",
    seccion: "READING",
    pregunta: "2. What is the operational purpose of multi-head self-attention mechanisms in Transformers?",
    opciones: [
      "A) To compute pairwise relations between input tokens, dynamically weighing contextual importance.",
      "B) To compress high-resolution screenshots to less than five megabytes.",
      "C) To secure private cryptographic keys from Shor's prime factorization algorithm.",
      "D) To isolate consensus states and eliminate election timeouts."
    ],
    respuesta_correcta: "A",
    explicacion_pedagogica: "El texto detalla: 'Transformers compute pairwise relations between token inputs, allowing the model to weigh contextual importance dynamically'."
  },
  {
    id: "SIM_C2_READ_003",
    nivel: "C2",
    seccion: "READING",
    pregunta: "3. What core scientific dilemma is posed by the neural network 'black box' problem?",
    opciones: [
      "A) We cannot run multiple container instances of deep learning algorithms on Kubernetes.",
      "B) The network parameters are automatically deleted upon connection timeout events.",
      "C) The inability to map high-dimensional parameter states to deterministic logical justifications.",
      "D) Shor's algorithm cannot decrypt the public attention weights of the model."
    ],
    respuesta_correcta: "C",
    explicacion_pedagogica: "El texto señala que el problema de caja negra 'highlights our inability to map specific parameter states to deterministic logical justifications'."
  },
  {
    id: "SIM_C2_READ_004",
    nivel: "C2",
    seccion: "READING",
    pregunta: "4. According to paragraph 3, what is currently outpacing our theoretical understanding of neural nets?",
    opciones: [
      "A) The physical storage costs of data centers.",
      "B) The empirical success of deep learning architectures.",
      "C) The development of post-quantum cryptographic standards.",
      "D) The transition from Paxos back to monolithic microservices."
    ],
    respuesta_correcta: "B",
    explicacion_pedagogica: "El pasaje menciona directamente: 'the empirical success of these architectures often outpaces theoretical understanding'."
  },
  {
    id: "SIM_C2_READ_005",
    nivel: "C2",
    seccion: "READING",
    pregunta: "5. What fundamental question about artificial intelligence is raised at the conclusion of the text?",
    opciones: [
      "A) Whether we should use SQL databases instead of high-entropy models.",
      "B) Whether Go-based gateways can handle backpressure controls faster.",
      "C) If quantum computing will compile networks in polynomial time.",
      "D) Whether neural networks truly comprehend relations or merely perform pattern matching."
    ],
    respuesta_correcta: "D",
    explicacion_pedagogica: "El pasaje plantea al final: 'do neural networks truly comprehend abstract conceptual relationships, or are they merely executing highly sophisticated, multi-dimensional pattern matching?'."
  }
]

// --- TRANSITION CANVAS: INDIGO COSMIC ACCELERATION ---
export function TestMakerWarpCanvas({ isWarping, onComplete }: { isWarping: boolean; onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800)
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450)

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth
      height = canvas.height = canvas.parentElement.clientHeight
    }
    window.addEventListener("resize", handleResize)
    
    const numStars = 150
    const stars: Array<{ x: number; y: number; z: number }> = []

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width - width / 2,
        y: Math.random() * height - height / 2,
        z: Math.random() * width
      })
    }

    let currentSpeed = 1

    const drawWarp = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.12)"
      ctx.fillRect(0, 0, width, height)

      if (isWarping) {
        currentSpeed += 0.5
        if (currentSpeed > 35) {
          onComplete()
          return
        }
      }

      ctx.fillStyle = "rgba(129, 140, 248, 0.8)" // Indigo base light
      ctx.shadowColor = "#6366f1"

      stars.forEach((s) => {
        s.z -= currentSpeed
        if (s.z <= 0) {
          s.z = width
          s.x = Math.random() * width - width / 2
          s.y = Math.random() * height - height / 2
        }

        const k = 128.0 / s.z
        const px = s.x * k + width / 2
        const py = s.y * k + height / 2

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          const size = (1 - s.z / width) * 3
          ctx.beginPath()
          ctx.arc(px, py, size < 0.5 ? 0.5 : size, 0, Math.PI * 2)
          ctx.fill()
          
          if (isWarping && currentSpeed > 10) {
            ctx.strokeStyle = "rgba(99, 102, 241, 0.3)"
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(px, py)
            ctx.lineTo(px + (s.x * k * 0.1), py + (s.y * k * 0.1))
            ctx.stroke()
          }
        }
      })

      animationId = requestAnimationFrame(drawWarp)
    }

    drawWarp()
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", handleResize)
    }
  }, [isWarping, onComplete])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none rounded-xl" />
}

const EXAM_SECTIONS: ExamSection[] = [
  {
    id: 'listening',
    title: "Sección 1: Listening Comprehension",
    subtitle: "Comprensión Auditiva (Micro-Dictados de Código y Arquitectura)",
    icon: Volume2,
    duration: 600,
    description: "Analiza el diálogo técnico entre dos ingenieros de software senior abordando un cuello de botella crítico en producción.",
    dialogueTranscript: `Soporte Técnico de Alta Disponibilidad - Simulación de Audio
[AUDIO FEED SIMULATION ON AIR]

Senior Architect (Alicia): "We're seeing extreme CPU utilization peaks on our primary database cluster during morning loads. The API gateway is throwing several 504 gateway timeout exceptions. We need to optimize our queries."

Junior Developer (Robert): "I analyzed the telemetry logs. The major bottleneck is the unoptimized join queries on our user history transactions table. It doesn't have proper database indexing."

Senior Architect (Alicia): "That's correct. We must implement a Redis caching layer immediately to store frequently requested keys. This will decouple the read-heavy transactions from the core relational SQL server."

Junior Developer (Robert): "Good idea. I can build the cache logic today. But what about schema migration?"

Senior Architect (Alicia): "Make sure to write a solid migration script and test it on staging first. We must absolutely avoid zero-downtime rolling updates failures on the production cluster. Also, please run a rebuild of the database indices."

Junior Developer (Robert): "Understood. I will use Prometheus and Grafana to track our latency patterns in real-time."`
  },
  {
    id: 'structure',
    title: "Sección 2: Structure & Written Expression",
    subtitle: "Gramática y Expresión Escrita (Sintaxis Técnica & Condicionales)",
    icon: HelpCircle,
    duration: 600,
    description: "Completa la sintaxis técnica de oraciones complejas y condicionales enfocadas en ingeniería de software, DevOps y patrones de diseño."
  },
  {
    id: 'reading',
    title: "Sección 3: Reading Comprehension",
    subtitle: "Comprensión Lectora (Artículos Académicos y de Vanguardia Tecnológica)",
    icon: BookOpen,
    duration: 600,
    description: "Analiza el artículo técnico sobre la transición y resiliencia en arquitecturas distribuidas y responde 5 preguntas de opción múltiple.",
    contextTitle: "The Rise and Resilience of Distributed Cloud Systems",
    contextText: `Distributed system architecture has revolutionized how global enterprises manage computational loads. Unlike the traditional monolithic structures of the early internet era—where applications were compiled into single, massive executable binaries running on localized physical servers—modern cloud platforms rely heavily on microservices. This design philosophy breaks down a software application into small, independently deployable services that communicate with each other using lightweight protocols, such as REST APIs or gRPC sockets.

A core advantage of this transition is horizontal scaling. Under a monolithic architecture, scaling required purchasing progressively more expensive server hardware, a process known as vertical scaling. Microservices, conversely, allow cloud orchestrators like Kubernetes to dynamically spawn identical virtual container instances across clusters of commodity hardware. This elasticity ensures that spikes in user traffic are distributed evenly across nodes, dramatically mitigating the risk of total system failure.

However, decoupling application components introduces significant network complexity. Engineers must contend with the Fallacies of Distributed Computing, particularly the false assumptions that the network is reliable, bandwidth is infinite, and latency is zero. To ensure robustness, system architects deploy API Gateways that manage traffic authentication, rate limiting, and response caching. Furthermore, implementing 'idempotency' keys ensures that if a client retries a failed network request, the server executes the action only once, preventing data duplication or accidental double transactions in financial records. This balance of loose coupling and robust middleware is the cornerstone of modern software stability.`
  }
]

export function getDynamicSectionDetails(sectionId: string, level: string) {
  const lvl = (level || 'B2').toUpperCase()
  
  if (sectionId === 'listening') {
    switch (lvl) {
      case 'A1':
        return {
          title: "Sección 1: Listening Comprehension (A1)",
          subtitle: "Comprensión Auditiva Básica • Estructura de Directorios",
          description: "Escucha una conversación simple sobre la organización de archivos de código fuente en un equipo de desarrollo junior.",
          transcript: `Senior Dev: "Please create a new folder named 'assets' inside the root directory."
Junior Dev: "Should I put the images there?"
Senior Dev: "Yes, put all image files there. Keep the index.html file in the main folder."`
        }
      case 'A2':
        return {
          title: "Sección 1: Listening Comprehension (A2)",
          subtitle: "Comprensión Auditiva • Flujos de Servidor Web y HTTP",
          description: "Escucha a un desarrollador y a un estudiante explicando cómo funciona un servidor local al recibir peticiones HTTP.",
          transcript: `Developer: "When you type the local address, your browser sends an HTTP request."
Student: "Oh, and does the server send back the HTML files?"
Developer: "Exactly. It sends them back as an HTTP response. If the file is missing, you get a 404 error."`
        }
      case 'B1':
        return {
          title: "Sección 1: Listening Comprehension (B1)",
          subtitle: "Comprensión Auditiva • Colaboración en Código Abierto",
          description: "Escucha un diálogo sobre las contribuciones de la comunidad al kernel de Linux y las licencias de software libre.",
          transcript: `Maintainer: "We received three new pull requests for the network driver."
Contributor: "Are they licensed under the GNU GPL?"
Maintainer: "Yes, they are. Open source projects must guarantee that the code remains free and accessible for all developers."`
        }
      case 'B2':
        return {
          title: "Sección 1: Listening Comprehension (B2)",
          subtitle: "Comprensión Auditiva • Cuello de Botella en Base de Datos",
          description: "Escucha a dos ingenieros senior analizando la saturación de CPU debido a consultas JOIN sin índices en producción.",
          transcript: `Senior Architect (Alicia): "We're seeing extreme CPU utilization peaks on our primary database cluster during morning loads. The API gateway is throwing several 504 gateway timeout exceptions."
Junior Developer (Robert): "I analyzed the telemetry logs. The major bottleneck is the unoptimized join queries on our user history transactions table without proper indexing."
Senior Architect (Alicia): "We must implement a Redis caching layer immediately to store frequently requested keys and decouple read-heavy traffic from the core SQL server."`
        }
      case 'C1':
        return {
          title: "Sección 1: Listening Comprehension (C1)",
          subtitle: "Comprensión Auditiva • Alta Concurrencia e Infraestructura Global",
          description: "Analiza el debate de nivel arquitectónico para resolver la degradación de latencia usando Balanceadores de Carga y Colas de Mensajes.",
          transcript: `Principal Architect (Sarah): "Our edge load balancers are experiencing connection pooling exhaustion under high-concurrency write surges."
Senior Infrastructure Engineer (Marcus): "If we introduce an asynchronous message queue like Apache Kafka, we can throttle the ingestion rate and write to the database in batches."
Principal Architect (Sarah): "Agreed. That will buffer the write spikes. We also need to configure rate-limiting at the gateway to prevent denial of service."`
        }
      case 'C2':
        return {
          title: "Sección 1: Listening Comprehension (C2)",
          subtitle: "Comprensión Auditiva Avanzada • Epistemología de Redes Neuronales",
          description: "Escucha el debate académico sobre la capacidad de generalización en redes neuronales profundas y heurísticas empíricas.",
          transcript: `Distinguished Fellow (Ivan): "The empirical success of ultra-deep transformer models continues to outpace our theoretical models of generalization boundaries."
Doctoral Researcher (Helena): "Indeed. We observe highly complex multi-dimensional pattern matching, but formal proofs of convergence are still lacking."
Distinguished Fellow (Ivan): "We must establish rigorous benchmarks to test whether these systems understand abstract semantic relations or are merely statistical mirrors."`
        }
    }
  } else if (sectionId === 'structure') {
    switch (lvl) {
      case 'A1':
        return {
          title: "Sección 2: Structure & Written Expression (A1)",
          subtitle: "Gramática Básica • Sujeto y Verbo",
          description: "Completa oraciones sobre acciones simples en código y variables utilizando tiempos verbales del presente simple."
        }
      case 'A2':
        return {
          title: "Sección 2: Structure & Written Expression (A2)",
          subtitle: "Gramática • Preposiciones y Tiempos Pasados",
          description: "Prueba tu conocimiento en preposiciones de dirección, verbos modales y sintaxis de oraciones simples sobre tecnología."
        }
      case 'B1':
        return {
          title: "Sección 2: Structure & Written Expression (B1)",
          subtitle: "Gramática • Cláusulas Relativas y Tiempos Perfectos",
          description: "Evalúa tu destreza en conjunciones subordinadas, voz pasiva simple y pronombres relativos en contextos de ingeniería."
        }
      case 'B2':
        return {
          title: "Sección 2: Structure & Written Expression (B2)",
          subtitle: "Gramática • Tercera Condicional y Voz Pasiva Avanzada",
          description: "Completa la sintaxis técnica de oraciones complejas y condicionales de nivel avanzado con alta precisión académica."
        }
      case 'C1':
        return {
          title: "Sección 2: Structure & Written Expression (C1)",
          subtitle: "Gramática Avanzada • Inversión Sintáctica y Subjuntivo",
          description: "Identifica la estructura correcta en oraciones con inversiones formales y cláusulas de subjuntivo técnico."
        }
      case 'C2':
        return {
          title: "Sección 2: Structure & Written Expression (C2)",
          subtitle: "Gramática de Élite • Cláusulas Elípticas y Concesivas Extremas",
          description: "Demuestra dominio absoluto de estructuras literarias avanzadas y matices sintácticos altamente complejos."
        }
    }
  } else if (sectionId === 'reading') {
    switch (lvl) {
      case 'A1':
        return {
          title: "Sección 3: Reading Comprehension (A1)",
          subtitle: "Comprensión Lectora Básica • Mi Primer Sitio Web",
          description: "Lee un pasaje introductorio sobre los elementos primordiales de HTML y responde preguntas de opción múltiple.",
          contextTitle: "How HTML Works",
          contextText: "HTML is the basic language of the web. It uses tags to build a page. For example, a tag like <h1> makes a big title. Another tag like <p> is for text. When you open a website, your browser reads these tags. It shows you the text, images, and links. Every developer starts by learning HTML."
        }
      case 'A2':
        return {
          title: "Sección 3: Reading Comprehension (A2)",
          subtitle: "Comprensión Lectora • Servidores Web en Acción",
          description: "Analiza el artículo elemental sobre servidores web, códigos de respuesta HTTP y responde las preguntas de comprensión.",
          contextTitle: "Web Servers and Browsers",
          contextText: "A web server is a computer that stores website files. When you type a web address, your computer sends an HTTP request across the internet to the server. The server finds the requested file and sends it back to your browser as an HTTP response. If a file cannot be found, the server sends a 404 error code instead. This is why servers must stay online all the time."
        }
      case 'B1':
        return {
          title: "Sección 3: Reading Comprehension (B1)",
          subtitle: "Comprensión Lectora • El Ecosistema del Código Abierto",
          description: "Lee sobre la revolución del software de código abierto iniciado por Linux en 1991 y las metodologías ágiles de desarrollo.",
          contextTitle: "The Open Source Revolution",
          contextText: "Open source software refers to programs whose source code is freely available for anyone to inspect, modify, and distribute. In 1991, Linus Torvalds created Linux, a free operating system kernel. Over the years, thousands of developers contributed code, turning Linux into a robust system that now powers most of the world's web servers. Collaborative programming allows developers to find and fix security bugs quickly. Licenses like the MIT or GNU GPL ensure that the software remains free and accessible for future generations."
        }
      case 'B2':
        return {
          title: "Sección 3: Reading Comprehension (B2)",
          subtitle: "Comprensión Lectora • Resiliencia en Sistemas Distribuidos",
          description: "Analiza el artículo técnico sobre la transición y resiliencia en arquitecturas distribuidas y responde 5 preguntas de opción múltiple.",
          contextTitle: "The Rise and Resilience of Distributed Cloud Systems",
          contextText: `Distributed system architecture has revolutionized how global enterprises manage computational loads. Unlike the traditional monolithic structures of the early internet era—where applications were compiled into single, massive executable binaries running on localized physical servers—modern cloud platforms rely heavily on microservices. This design philosophy breaks down a software application into small, independently deployable services that communicate with each other using lightweight protocols, such as REST APIs or gRPC sockets.
A core advantage of this transition is horizontal scaling. Under a monolithic architecture, scaling required purchasing progressively more expensive server hardware, a process known as vertical scaling. Microservices, conversely, allow cloud orchestrators like Kubernetes to dynamically spawn identical virtual container instances across clusters of commodity hardware. This elasticity ensures that spikes in user traffic are distributed evenly across nodes, dramatically mitigating the risk of total system failure.
However, decoupling application components introduces significant network complexity. Engineers must contend with the Fallacies of Distributed Computing, particularly the false assumptions that the network is reliable, bandwidth is infinite, and latency is zero. To ensure robustness, system architects deploy API Gateways that manage traffic authentication, rate limiting, and response caching. Furthermore, implementing 'idempotency' keys ensures that if a client retries a failed network request, the server executes the action only once, preventing data duplication or accidental double transactions in financial records. This balance of loose coupling and robust middleware is the cornerstone of modern software stability.`
        }
      case 'C1':
        return {
          title: "Sección 3: Reading Comprehension (C1)",
          subtitle: "Comprensión Lectora • Arquitecturas de Tolerancia a Fallos",
          description: "Analiza el ensayo académico sobre algoritmos de consenso distribuido y los límites del teorema CAP.",
          contextTitle: "Distributed Consensus and CAP Theorem",
          contextText: "In distributed computing, achieving consensus among multiple independent nodes is a fundamental challenge. Algorithms like Paxos and Raft provide formal mechanisms for nodes to agree on a single data value or system state, even in the presence of faulty processors or network partitions. However, Eric Brewer's CAP Theorem imposes a strict mathematical boundary: a distributed data store can simultaneously provide at most two of three guarantees: Consistency, Availability, and Partition Tolerance. When a network partition inevitably occurs, architects must choose between consistency—where all reads return the latest write—and availability—where every active node returns a non-error response. Modern databases, such as Spanner, resolve this by using atomic clocks to bound transaction order, achieving near-perfect consistency across vast geographic distances."
        }
      case 'C2':
        return {
          title: "Sección 3: Reading Comprehension (C2)",
          subtitle: "Comprensión Lectora Avanzada • Redes Neuronales y Epistemología",
          description: "Analiza el estudio científico sobre los límites empíricos del aprendizaje profundo y la optimización no convexa.",
          contextTitle: "Deep Learning and Non-Convex Optimization Boundaries",
          contextText: "The spectacular rise of deep neural networks has transformed contemporary artificial intelligence, yet their mathematical foundations remain partially shrouded. Optimizing ultra-deep architectures involves traversing high-dimensional, non-convex loss landscapes teeming with local minima, saddle points, and plateaus. Standard gradient descent algorithms, combined with empirical techniques like batch normalization and skip connections, somehow navigate these hazardous terrains to find remarkably robust generalizable solutions. While classical statistical learning theory suggests that over-parameterized models should suffer from severe overfitting, neural networks demonstrate a phenomenon known as 'double descent,' where generalization error decreases even as capacity increases past the interpolation threshold. This paradox forces a critical epistemological question: do neural networks truly comprehend abstract conceptual relationships, or are they merely executing highly sophisticated, multi-dimensional pattern matching?"
        }
    }
  }
  
  return {
    title: "Sección",
    subtitle: "Detalles",
    description: "Detalles de la sección académica."
  }
}

export function TestMakerModule({ 
  active, 
  onTriggerTransition, 
  isTransitioning,
  presetSectionId,
  onClose,
  selectedLevel,
  onLevelAdvance
}: { 
  active: boolean
  onTriggerTransition: () => void
  isTransitioning: boolean 
  presetSectionId?: 'listening' | 'structure' | 'reading'
  onClose?: () => void
  selectedLevel?: string
  onLevelAdvance?: () => void
}) {
  const [testStarted, setTestStarted] = useState(() => !!presetSectionId)
  const [activeSection, setActiveSection] = useState<ExamSection | null>(() => {
    if (presetSectionId) {
      return EXAM_SECTIONS.find(s => s.id === presetSectionId) || null
    }
    return null
  })
  
  const currentLevel = selectedLevel || 'B2'

  const {
    isPremiumUser,
    showPremiumModal,
    setShowPremiumModal
  } = useFreemiumGate(currentLevel);

  // Map sections dynamically based on selected level
  const currentSections = useMemo(() => {
    return EXAM_SECTIONS.map(sec => {
      const dyn = getDynamicSectionDetails(sec.id, currentLevel)
      return {
        ...sec,
        title: dyn.title || sec.title,
        subtitle: dyn.subtitle || sec.subtitle,
        description: dyn.description || sec.description,
        dialogueTranscript: dyn.transcript || sec.dialogueTranscript,
        contextTitle: dyn.contextTitle || sec.contextTitle,
        contextText: dyn.contextText || sec.contextText,
      }
    })
  }, [currentLevel])

  const activeSectionDetails = useMemo(() => {
    if (!activeSection) return null
    const base = currentSections.find(s => s.id === activeSection.id) || activeSection
    return base
  }, [activeSection, currentSections])

  // Resolve current active questions (exactly 5 based on bank and CEFR level)
  const getSectionQuestions = (secId: string) => {
    const currentLvl = currentLevel.toUpperCase()
    return TOEFL_QUESTION_BANK.filter(q => 
      q.seccion.toUpperCase() === secId.toUpperCase() && 
      q.nivel.toUpperCase() === currentLvl
    )
  }

  const [timeLeft, setTimeLeft] = useState(600)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [score, setScore] = useState<number | null>(null)
  
  // Navigation tabs in final report
  const [showDetailedErrors, setShowDetailedErrors] = useState(false)
  
  // Progress tracker of completed micro-simulations (saved to localStorage for persistence)
  const [completedSessions, setCompletedSessions] = useState<Record<string, number>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("toefl_simulator_progress")
        return saved ? JSON.parse(saved) : {}
      } catch (e) {
        return {}
      }
    }
    return {}
  })

  // Athena Coach / Academic Auditor State
  const [isGeneratingCoachReport, setIsGeneratingCoachReport] = useState(false)
  const [coachSummary, setCoachSummary] = useState<{ achievement: string, advice: string } | null>(null)
  const [frequentErrors, setFrequentErrors] = useState<Array<{ conceptName: string, explanation: string, quickRule: string }>>([])

  // Audio state simulation for Listening Lab
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  const [audioProgress, setAudioProgress] = useState(0)
  const { speak: ttsSpeak, stop: ttsStop, isSpeaking: ttsIsSpeaking } = useGoogleTTS();

  // Timer interval synchronized with audio play status for listening section
  useEffect(() => {
    let timer: any
    if (testStarted && timeLeft > 0 && score === null) {
      const isListening = activeSection?.id === 'listening'
      const shouldCount = !isListening || isAudioPlaying
      
      if (shouldCount) {
        timer = setInterval(() => {
          setTimeLeft(t => t - 1)
        }, 1000)
      }
    } else if (timeLeft === 0 && score === null && testStarted) {
      handleFinishExam()
    }
    return () => clearInterval(timer)
  }, [testStarted, timeLeft, score, activeSection, isAudioPlaying])

  // Real TTS engine using Web Speech API with professional voice calibration
  useEffect(() => {
    if (activeSection?.id === 'listening' && testStarted && isAudioPlaying) {
      const details = getDynamicSectionDetails('listening', currentLevel)
      const textToSpeak = details.transcript || ""
      
      if (textToSpeak) {
        const spokenText = textToSpeak
          .replace(/\[AUDIO FEED SIMULATION ON AIR\]/g, "")
          .replace(/Soporte Técnico de Alta Disponibilidad - Simulación de Audio/g, "")
          .replace(/Senior Architect \(Alicia\):/g, "Alicia says: ")
          .replace(/Junior Developer \(Robert\):/g, "Robert says: ")
          .replace(/Junior Student \(Sam\):/g, "Sam says: ")
          .replace(/Help Desk Technician \(Luna\):/g, "Luna says: ")
          .replace(/Student \(Alex\):/g, "Alex says: ")
          .replace(/Professor \(Dr. Brown\):/g, "Professor Brown says: ")
          .replace(/Developer \(Carlos\):/g, "Carlos says: ")
          .replace(/Architect \(Diana\):/g, "Diana says: ")
          .replace(/Lead Engineer \(Sarah\):/g, "Sarah says: ")
          .replace(/Principal Architect \(Marcus\):/g, "Marcus says: ")
          .replace(/Doctoral Researcher \(Helena\):/g, "Helena says: ")
          .replace(/Distinguished Fellow \(Ivan\):/g, "Ivan says: ")

        ttsSpeak({
          text: spokenText,
          speakingRate: 0.95,
          onStart: () => setIsAudioPlaying(true),
          onEnd: () => setIsAudioPlaying(false),
          onError: () => setIsAudioPlaying(false),
        });
      }
    } else {
      ttsStop();
    }
    
    return () => {
      ttsStop();
    }
  }, [isAudioPlaying, activeSection, testStarted, currentLevel])

  // High precision dynamic progress bar updates matching actual text volume speaking rates
  useEffect(() => {
    let interval: any
    if (isAudioPlaying && activeSection?.id === 'listening') {
      const details = getDynamicSectionDetails('listening', currentLevel)
      const wordCount = (details.transcript || "").split(/\s+/).length
      // Speed factor estimated at 2.3 words/second
      const estimatedSecs = Math.max(15, wordCount / 2.3)
      const step = 100 / (estimatedSecs * 10) // 10 ticks per second
      
      interval = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            setIsAudioPlaying(false)
            clearInterval(interval)
            return 100
          }
          return prev + step
        })
      }, 100)
    } else {
      if (interval) clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isAudioPlaying, activeSection, currentLevel])

  const handleStartSection = (section: ExamSection) => {
    setActiveSection(section)
    setTimeLeft(section.duration)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setScore(null)
    setTestStarted(true)
    setIsAudioPlaying(false)
    setAudioProgress(0)
    setCoachSummary(null)
    setFrequentErrors([])
    setShowDetailedErrors(false)
  }

  const handleSelectAnswer = (opt: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestionIndex]: opt }))
  }

  const handleNext = () => {
    if (currentLevel.toUpperCase() !== 'A1' && !isPremiumUser) {
      setShowPremiumModal(true);
      return;
    }

    if (activeSection) {
      const qList = getSectionQuestions(activeSection.id)
      if (currentQuestionIndex < qList.length - 1) {
        setCurrentQuestionIndex(c => c + 1)
      } else {
        handleFinishExam()
      }
    }
  }

  // Get selected option letter ('A', 'B', 'C', 'D')
  const getSelectedLetter = (opt: string): 'A' | 'B' | 'C' | 'D' => {
    if (!opt) return 'A'
    const clean = opt.trim().toUpperCase()
    if (clean.startsWith('A')) return 'A'
    if (clean.startsWith('B')) return 'B'
    if (clean.startsWith('C')) return 'C'
    if (clean.startsWith('D')) return 'D'
    return 'A'
  }

  const handleFinishExam = async () => {
    if (!activeSection) return
    const qList = getSectionQuestions(activeSection.id)
    let correct = 0
    const incorrects: any[] = []

    qList.forEach((q, idx) => {
      const userSelectedOpt = answers[idx] || ""
      const userLetter = getSelectedLetter(userSelectedOpt)
      
      if (userLetter === q.respuesta_correcta) {
        correct++
      } else {
        incorrects.push({
          q: q.pregunta,
          selected: userSelectedOpt,
          correct: q.opciones.find(o => o.trim().startsWith(q.respuesta_correcta)) || q.respuesta_correcta,
          explanation: q.explicacion_pedagogica
        })
      }
    })

    setScore(correct)

    // Save progress to LocalStorage
    const updated = { ...completedSessions, [activeSection.id]: correct }
    setCompletedSessions(updated)
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("toefl_simulator_progress", JSON.stringify(updated))
      } catch (e) {
        console.error(e)
      }
    }

    // Call Athena AI Coach for full academic review
    setIsGeneratingCoachReport(true)
    try {
      const res = await fetch("/api/toefl-simulator/coaching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionId: activeSection.title,
          level: selectedLevel || 'B2',
          score: correct,
          incorrectQuestions: incorrects
        })
      })
      if (res.ok) {
        const data = await res.json()
        if (data.coachSummary) setCoachSummary(data.coachSummary)
        if (data.conceptAnalysis) setFrequentErrors(data.conceptAnalysis)
      } else {
        // Fallback offline report if API errors
        setCoachSummary({
          achievement: "Sólida base en la identificación de patrones y vocabulario contextual.",
          advice: "Para la siguiente escala, profundiza en el análisis sintáctico invertido."
        })
        setFrequentErrors([
          {
            conceptName: "Inversiones Gramaticales",
            explanation: "Estructuras como 'Only after...' obligan a invertir el orden de sujeto y auxiliar.",
            quickRule: "Only after + Aux + S + V"
          }
        ])
      }
    } catch (e) {
      console.error(e)
      setCoachSummary({
        achievement: "Evaluación terminada. Se detecta buen nivel de comprensión técnica.",
        advice: "Sigue practicando en laboratorios de comprensión auditiva."
      })
    } finally {
      setIsGeneratingCoachReport(false)
    }
  }

  const handleRestartSection = () => {
    if (activeSection) {
      handleStartSection(activeSection)
    }
  }

  const handleAdvanceLevel = () => {
    if (score !== null && score < 4) return
    if (onLevelAdvance) {
      onLevelAdvance()
    } else {
      alert("¡Nivel Avanzado! Has sido promovido al siguiente módulo de aprendizaje en el panel.")
    }
  }

  const getCefrEstimation = (correctCount: number) => {
    const percentage = Math.round((correctCount / 5) * 100)
    if (correctCount === 5) {
      return { 
        level: "C1 (Avanzado)", 
        desc: "Dominio de élite. Capacidad para resolver sintaxis compleja bajo presión.", 
        color: "text-[#28E101] border-[#28E101]/20 bg-[#28E101]/5",
        badge: "🥇 PERFECT SCORE" 
      }
    }
    if (correctCount >= 4) {
      return { 
        level: "B2 (Intermedio Alto)", 
        desc: "Nivel ideal de egreso. Demuestra fluidez sintáctica y auditiva requerida.", 
        color: "text-[#A8D301] border-[#A8D301]/20 bg-[#A8D301]/5",
        badge: "⭐ NIVEL ALTO" 
      }
    }
    if (correctCount >= 3) {
      return { 
        level: "B1 (Intermedio)", 
        desc: "Suficiencia técnica básica. Recomendamos revisar las retroalimentaciones.", 
        color: "text-amber-400 border-amber-400/20 bg-amber-400/5",
        badge: "⚡ SUFICIENTE" 
      }
    }
    return { 
      level: "A2 (Básico)", 
      desc: "Nivel elemental. Se aconseja entrenar en el Laboratorio de Estructuras.", 
      color: "text-rose-400 border-rose-400/20 bg-rose-400/5",
      badge: "🔍 APRENDIZ" 
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progressTotal = Object.keys(completedSessions).length

  return (
    <div className="w-full bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 relative overflow-hidden backdrop-blur-sm">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <AnimatePresence mode="wait">
        {!active && !isTransitioning ? (
          // INITIAL INTRO SCREEN
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, filter: "blur(10px)" }}
            className="z-10 text-center flex flex-col items-center py-8"
          >
            <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400 mb-5 shadow-[0_0_20px_rgba(99,102,241,0.15)] animate-pulse">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <span className="text-[9px] font-mono tracking-[0.25em] text-indigo-400 font-black uppercase">
              ENTORNO DE SIMULACIÓN DE EXAMEN {selectedLevel && `• CALIBRACIÓN: ${selectedLevel}`}
            </span>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight mt-1.5 font-sans">
              TOEFL SIMULATOR CORE
            </h3>
            <p className="text-xs text-zinc-400 font-mono mt-2.5 mb-8 max-w-md leading-relaxed">
              Ejecuta micro-simulacros calificados con el motor determinista calibrado y recibe auditorías de crecimiento con la IA de Athena.
            </p>

            {/* General progress banner */}
            <div className="mb-8 p-3 bg-zinc-900/40 border border-zinc-850 rounded-xl flex items-center gap-3 text-xs text-zinc-400 font-mono max-w-sm">
              <Star className="w-4 h-4 text-[#A8D301]" />
              <span>Progreso del Core: <b>{progressTotal} de 3</b> Secciones Evaluadas</span>
            </div>

            <button
              onClick={onTriggerTransition}
              className="px-7 py-4 bg-zinc-900 border-2 border-indigo-500/50 text-indigo-400 font-mono text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-150 ease-out flex items-center gap-2 group cursor-pointer transform -translate-y-[4px] shadow-[0_4px_0_0_#4338ca,0_15px_20px_rgba(99,102,241,0.15)] hover:-translate-y-[6px] hover:shadow-[0_6px_0_0_#4338ca,0_20px_30px_rgba(99,102,241,0.25)] active:translate-y-0 active:shadow-none"
            >
              Inicializar Simulador <Play className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </motion.div>
        ) : active && !testStarted ? (
          // SECTION SELECTOR SCREEN
          <motion.div 
          key="selector"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
            <div>
              <span className="text-[9px] font-mono tracking-widest text-indigo-400 uppercase font-bold">
                TOEFL SIMULATOR CORE
              </span>
              <h3 className="text-lg font-black text-white uppercase tracking-wide">
                Selecciona una Sección de Examen
              </h3>
            </div>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 font-mono font-bold px-2.5 py-0.5 rounded-full border border-indigo-500/20 uppercase">
              5 Reactivos Calibrados por Sección
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {currentSections.map((sec) => {
              const Icon = sec.icon
              const wasCompleted = completedSessions[sec.id] !== undefined
              const savedScore = completedSessions[sec.id]

              return (
                <div 
                  key={sec.id}
                  className={cn(
                    "p-5 bg-zinc-950 border rounded-2xl flex flex-col justify-between space-y-4 hover:bg-zinc-950/80 transition-all group",
                    wasCompleted ? "border-indigo-500/30" : "border-zinc-900"
                  )}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:text-indigo-400 group-hover:border-indigo-500/35 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      {wasCompleted && (
                        <span className="text-[8px] font-mono uppercase bg-[#A8D301]/10 text-[#A8D301] border border-[#A8D301]/20 px-2 py-0.5 rounded-full font-bold">
                          Completo ({savedScore}/5 Aciertos)
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-black text-white uppercase group-hover:text-indigo-400 transition-colors">
                      {sec.title}
                    </h4>
                    <p className="text-[10px] text-zinc-500 font-mono leading-relaxed line-clamp-3">
                      {sec.description}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button 
                      onClick={() => handleStartSection(sec)}
                      className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)] active:scale-98"
                    >
                      Arrancar <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* General Advice Badge */}
          <div className="p-3.5 bg-zinc-900/30 border border-zinc-850 rounded-2xl flex items-center gap-2.5 text-zinc-500 text-[10px] leading-normal font-mono">
            <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0 animate-pulse" />
            <span>
              Cada micro-simulacro contiene un set de <b>5 reactivos técnicos</b> de opción múltiple deterministas. Al terminar, la auditora académica Athena IA generará tu reporte final con desgloses específicos de conceptos y fórmulas gramaticales.
            </span>
          </div>
        </motion.div>
      ) : activeSectionDetails && testStarted ? (
        // ACTIVE SIMULATOR WORKSPACE
        <motion.div 
          key="active-test"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5"
        >
          {/* Header info */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900 pb-3 font-mono text-xs">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setTestStarted(false)
                  setActiveSection(null)
                  setScore(null)
                }}
                className="px-2.5 py-1 text-[10px] font-bold text-zinc-400 hover:text-white border border-zinc-850 rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer uppercase"
              >
                [VOLVER]
              </button>
              <span className="text-indigo-400 font-black uppercase tracking-wider">
                {activeSectionDetails.title}
              </span>
            </div>

            {score === null && (
              <div className="flex items-center gap-2">
                <span className="text-zinc-500">TIEMPO LÍMITE:</span>
                <span className={cn(
                  "px-2.5 py-0.5 rounded font-black border",
                  timeLeft < 60 
                    ? "bg-red-500/10 text-red-400 border-red-500/30 animate-pulse" 
                    : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/25"
                )}>
                  ⏱️ {formatTime(timeLeft)}
                </span>
              </div>
            )}
          </div>

          {score !== null ? (
            // --- HIGH FIDELITY REPORT DE LABORATIORIO ESTILO "THE BRIDGE" ---
            <div className="space-y-6">
              
              {/* Visual Header Banner of Lab Complete */}
              <div className="p-4 bg-zinc-950/80 border border-zinc-900 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A8D301] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#A8D301]"></span>
                  </span>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">MICRO-SIMULACRO EJECUTADO CON ÉXITO</h4>
                    <p className="text-[10px] text-zinc-500 font-mono">Calibración académica y auditoría de Athena IA procesada.</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 px-3 py-1 rounded-full font-bold uppercase">
                    Sección: {activeSectionDetails.id.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Left Column: Big Score badge, Seal & CTAs (Strictly Inherited Style) */}
                <div className="lg:col-span-4 bg-[#020202] border border-zinc-900 rounded-3xl p-6 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#A8D301]/5 to-transparent pointer-events-none" />
                  
                  <div className="space-y-1">
                    <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block">PRECISIÓN ACADÉMICA</span>
                    <h1 className="text-6xl font-black text-white tracking-tighter font-mono">
                      {Math.round((score / 5) * 100)}%
                    </h1>
                    <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase">{score} DE 5 ACIERTOS</span>
                  </div>

                  <div className={`p-4 rounded-2xl border max-w-xs space-y-2 w-full ${getCefrEstimation(score).color}`}>
                    <div className="flex items-center justify-center gap-1.5 text-[10px] font-black tracking-widest uppercase text-white font-mono">
                      <Star className="w-3.5 h-3.5 fill-current text-[#A8D301]" />
                      <span>{getCefrEstimation(score).badge}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-normal font-medium">
                      {getCefrEstimation(score).desc}
                    </p>
                  </div>

                  {/* CTAs Strategically placed under core metric badge */}
                  <div className="flex flex-col gap-2 w-full">
                    <button
                      disabled={score < 4}
                      onClick={handleAdvanceLevel}
                      className={cn(
                        "w-full font-extrabold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider font-mono",
                        score >= 4 
                          ? "bg-[#A8D301] text-black hover:brightness-110 active:scale-[0.98] cursor-pointer hover:shadow-[0_0_15px_rgba(168,211,1,0.2)]" 
                          : "bg-zinc-900 text-zinc-500 border border-zinc-800 cursor-not-allowed"
                      )}
                    >
                      {score >= 4 ? (
                        <>
                          AVANZAR AL SIGUIENTE NIVEL
                          <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          AVANZAR BLOQUEADO (Requiere ≥70%)
                          <Lock className="w-3.5 h-3.5 text-zinc-500" />
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={handleRestartSection}
                      className={cn(
                        "w-full font-extrabold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider font-mono cursor-pointer",
                        score < 4
                          ? "bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] active:scale-[0.98]"
                          : "border border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-900 active:scale-[0.98]"
                      )}
                    >
                      REPETIR MICRO-SIMULACRO
                    </button>

                    <button
                      onClick={() => setShowDetailedErrors(prev => !prev)}
                      className={`text-[10px] font-bold py-2 px-1 rounded-lg mt-1 transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase font-mono ${
                        showDetailedErrors 
                          ? 'text-indigo-400 bg-indigo-500/10 border border-indigo-500/20' 
                          : 'text-zinc-500 hover:text-white underline decoration-dashed'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{showDetailedErrors ? "Ver Reactivos" : "Ver Conceptos Clave"}</span>
                    </button>
                  </div>
                </div>

                {/* Right Column: Breakdown or Detailed Concept Review (Athena AI Audit) */}
                <div className="lg:col-span-8 bg-[#020202] border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between space-y-4">
                  
                  {/* Growth Summary Banner (Athena Coach V2.0) */}
                  {isGeneratingCoachReport ? (
                    <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-center gap-3 animate-pulse">
                      <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
                      <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">ATHENA GENERANDO AUDITORÍA ACADÉMICA...</span>
                    </div>
                  ) : coachSummary ? (
                    <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-10 pointer-events-none">
                        <Sparkles className="w-8 h-8 text-indigo-400" />
                      </div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        <span className="text-[8px] tracking-[0.2em] font-black uppercase text-indigo-400 font-mono">
                          ATHENA AUDITOR IA • RESUMEN DE CRECIMIENTO
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-white font-extrabold leading-relaxed font-sans">
                          🎯 {coachSummary.achievement}
                        </p>
                        <p className="text-[10px] text-zinc-400 leading-relaxed italic font-mono">
                          💡 CONSEJO CLAVE: &ldquo;{coachSummary.advice}&rdquo;
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {/* Navigation Tabs Switcher */}
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setShowDetailedErrors(false)}
                        className={`text-[10px] tracking-widest font-black uppercase pb-1 cursor-pointer border-b-2 transition-all font-mono ${
                          !showDetailedErrors 
                            ? 'border-[#A8D301] text-white' 
                            : 'border-transparent text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        DESGLOSE DE EJERCICIOS (5/5)
                      </button>
                      <button
                        onClick={() => setShowDetailedErrors(true)}
                        className={`text-[10px] tracking-widest font-black uppercase pb-1 cursor-pointer border-b-2 transition-all font-mono ${
                          showDetailedErrors 
                            ? 'border-[#A8D301] text-white' 
                            : 'border-transparent text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        ANÁLISIS DE CONCEPTOS ({frequentErrors.length > 0 ? frequentErrors.length : '—'})
                      </button>
                    </div>
                    <span className="text-[8px] font-mono text-zinc-600 uppercase font-bold">Nivel {currentLevel}</span>
                  </div>

                  {/* Tab Content Block */}
                  <div className="flex-1 overflow-y-auto min-h-[220px] max-h-[300px] pr-1">
                    {!showDetailedErrors ? (
                      /* Default List of Exercises */
                      <div className="space-y-3">
                        {getSectionQuestions(activeSectionDetails.id).map((q, index) => {
                          const userAns = answers[index] || ""
                          const userLetter = getSelectedLetter(userAns)
                          const isCorrect = userLetter === q.respuesta_correcta
                          const correctOption = q.opciones.find(o => o.trim().startsWith(q.respuesta_correcta)) || q.respuesta_correcta

                          return (
                            <div key={q.id} className="p-3.5 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-2.5 hover:border-zinc-800 transition-colors">
                              <div className="flex items-center justify-between">
                                <span className="text-[8px] font-black text-zinc-500 uppercase font-mono">REACTIVO {index + 1} DE 5</span>
                                <div className="flex items-center gap-1.5">
                                  <span className={cn(
                                    "text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded",
                                    isCorrect ? "text-[#28E101] bg-[#28E101]/10" : "text-rose-400 bg-rose-400/10"
                                  )}>
                                    {isCorrect ? "CORRECTO" : "INCORRECTO"}
                                  </span>
                                </div>
                              </div>

                              <p className="text-[11px] font-extrabold text-white leading-relaxed">
                                {q.pregunta}
                              </p>

                              <div className="text-[9px] font-mono space-y-1 border-l-2 border-zinc-900 pl-2">
                                <div className="text-zinc-400">
                                  <span className="text-zinc-500 uppercase font-bold">Diste:</span> &ldquo;{userAns || "(Sin Respuesta)"}&rdquo;
                                </div>
                                {!isCorrect && (
                                  <div className="text-indigo-400">
                                    <span className="text-zinc-500 uppercase font-bold">Respuesta Correcta:</span> &ldquo;{correctOption}&rdquo;
                                  </div>
                                )}
                              </div>

                              <p className="text-[10px] text-zinc-400 leading-normal border-t border-zinc-900/60 pt-1.5 font-mono">
                                💡 <span className="text-[#A8D301] font-bold">Razón:</span> {q.explicacion_pedagogica}
                              </p>
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      /* Detailed Concept Analysis (Athena Audit) */
                      <div className="space-y-3">
                        {isGeneratingCoachReport ? (
                          <div className="space-y-2">
                            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl h-16 animate-pulse" />
                            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl h-16 animate-pulse" />
                          </div>
                        ) : frequentErrors && frequentErrors.length > 0 ? (
                          frequentErrors.map((err, idx) => (
                            <div key={idx} className="p-3.5 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-2">
                              <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5">
                                <span className="text-xs font-black text-indigo-400 font-mono uppercase">
                                  {err.conceptName}
                                </span>
                                <span className="text-[8px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded-full uppercase font-bold">
                                  Enfoque de Examen
                                </span>
                              </div>
                              <p className="text-[10px] text-zinc-400 leading-relaxed font-mono">
                                {err.explanation}
                              </p>
                              <div className="p-2 bg-zinc-900/40 border border-zinc-850 rounded-xl text-[9px] font-mono text-zinc-300">
                                <span className="text-[#A8D301] font-bold">FÓRMULA RÁPIDA:</span> {err.quickRule}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-10 text-zinc-600 font-mono text-xs uppercase">
                            Athena no detectó debilidades críticas en esta sesión. ¡Sigue con este ritmo!
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Footer Contact Validation */}
                  <div className="border-t border-zinc-900 pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-[9px] font-mono text-zinc-600">
                    <span>VALIDADO CONTRA LA RÚBRICA TOEFL ITP</span>
                    {(() => {
                      const levelLabel = selectedLevel || 'B2'
                      const sectionLabel = activeSectionDetails?.title || 'Sección'
                      const scorePercentage = score !== null ? Math.round((score / 5) * 100) : 0
                      const waMessage = `Hola, tengo dudas sobre este resultado en el simulador TOEFL de TecLingo. Acabo de obtener un ${scorePercentage}% (${score}/5 aciertos) en nivel ${levelLabel} de la sección de ${sectionLabel}. Solicito asesoría técnica y apoyo académico para mis resultados.`
                      const waUrl = `https://wa.me/528332892730?text=${encodeURIComponent(waMessage)}`
                      return (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-[#A8D301] hover:underline uppercase font-bold"
                        >
                          ¿Dudas sobre este resultado? Solicita asesoría técnica en WhatsApp <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )
                    })()}
                  </div>

                </div>
              </div>

            </div>
          ) : (
            // --- ACTIVE QUESTION BLOCK WITH OPTION CARDS ---
            <div className="space-y-5">
              
              {/* Academic Context (Reading Passage or Audio Stream) */}
              {activeSectionDetails.id === 'reading' && activeSectionDetails.contextText && (
                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-2 max-h-[180px] overflow-y-auto scrollbar-thin text-[11px] font-mono text-zinc-300 leading-relaxed shadow-inner">
                  <span className="text-[8px] font-mono font-black uppercase text-indigo-400 tracking-wider block">
                    TEXTO ACADÉMICO: {activeSectionDetails.contextTitle}
                  </span>
                  <p className="whitespace-pre-line text-[10px]">{activeSectionDetails.contextText}</p>
                </div>
              )}

              {activeSectionDetails.id === 'listening' && activeSectionDetails.dialogueTranscript && (
                <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-zinc-400 text-[11px] font-mono">
                      <Volume2 className="w-4 h-4 text-indigo-400 animate-pulse" />
                      <span>TOEFL DICTATION AUDIO STREAM</span>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => {
                        if (isAudioPlaying) {
                          setIsAudioPlaying(false)
                        } else {
                          if (audioProgress >= 100) setAudioProgress(0)
                          setIsAudioPlaying(true)
                        }
                      }}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] uppercase font-black rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                    >
                      {isAudioPlaying ? (
                        <>
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping" />
                          <span>Pausar</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" />
                          <span>{audioProgress > 0 ? "Reanudar" : "Escuchar"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Pulsing Acoustic Waveform Visualizer */}
                  {isAudioPlaying && (
                    <div className="flex items-end justify-center gap-0.5 h-8 px-4 my-2">
                      {[...Array(32)].map((_, i) => {
                        const delay = (i * 0.05).toFixed(2)
                        const duration = (0.4 + Math.random() * 0.4).toFixed(2)
                        return (
                          <motion.div
                            key={i}
                            className="w-[3px] bg-indigo-500/80 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                            animate={{
                              height: ["20%", "95%", "20%"],
                            }}
                            transition={{
                              duration: parseFloat(duration),
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: parseFloat(delay),
                            }}
                            style={{ height: "20%" }}
                          />
                        )
                      })}
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 transition-all duration-300"
                        style={{ width: `${audioProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-zinc-600 font-mono">
                      <span>0:00</span>
                      <span className="text-indigo-400 font-bold uppercase tracking-wider animate-pulse">
                        {isAudioPlaying ? "Sincronizando espectrograma y reloj..." : "Audio calibrado"}
                      </span>
                      <span>
                        {(() => {
                          const wordCount = (activeSectionDetails.dialogueTranscript || "").split(/\s+/).length
                          const estimatedSecs = Math.max(15, Math.round(wordCount / 2.3))
                          const mins = Math.floor(estimatedSecs / 60)
                          const secs = estimatedSecs % 60
                          return `${mins}:${secs.toString().padStart(2, '0')}`
                        })()}
                      </span>
                    </div>
                  </div>

                  <details className="group border-t border-zinc-900/80 pt-2.5 cursor-pointer">
                    <summary className="text-[9px] text-zinc-500 font-mono uppercase font-black hover:text-zinc-300 transition-colors flex items-center justify-between">
                      <span>[Ver Transcripción Escrita para Apoyo]</span>
                      <span className="group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-2 text-[10px] text-zinc-400 italic leading-relaxed whitespace-pre-line bg-zinc-900/30 p-3 rounded-xl border border-zinc-900/60 font-mono">
                      {activeSectionDetails.dialogueTranscript}
                    </p>
                  </details>
                </div>
              )}

              {/* Interactive Question Card */}
              <div className="bg-zinc-950/80 border border-zinc-900 rounded-2xl p-5 space-y-4">
                <div className="text-zinc-200 font-bold text-xs font-mono leading-relaxed">
                  {getSectionQuestions(activeSectionDetails.id)[currentQuestionIndex]?.pregunta}
                </div>

                <div className="grid grid-cols-1 gap-2 pt-1 font-mono text-xs">
                  {getSectionQuestions(activeSectionDetails.id)[currentQuestionIndex]?.opciones.map((opt) => {
                    const isSelected = answers[currentQuestionIndex] === opt
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelectAnswer(opt)}
                        className={cn(
                          "w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 text-[11px] leading-relaxed font-mono",
                          isSelected
                            ? "bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.1)] font-bold"
                            : "bg-zinc-900/20 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-white"
                        )}
                      >
                        <span>{opt}</span>
                        {isSelected && <span className="w-2 h-2 bg-indigo-500 rounded-full shrink-0" />}
                      </button>
                    )
                  })}
                </div>

                {/* Footer controls inside active question */}
                <div className="flex justify-between items-center pt-3 border-t border-zinc-900 font-mono text-[10px]">
                  <span className="text-zinc-600">
                    Pregunta {currentQuestionIndex + 1} de {getSectionQuestions(activeSectionDetails.id).length}
                  </span>
                  
                  <button
                    onClick={handleNext}
                    disabled={!answers[currentQuestionIndex]}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-900 disabled:text-zinc-700 text-white font-black rounded-xl cursor-pointer transition-all duration-150 ease-out transform -translate-y-[2px] shadow-[0_2px_0_0_#4338ca,0_8px_12px_rgba(99,102,241,0.15)] hover:-translate-y-[3px] hover:shadow-[0_3px_0_0_#4338ca,0_10px_16px_rgba(99,102,241,0.25)] active:translate-y-0 active:shadow-none disabled:transform-none disabled:shadow-none uppercase tracking-wide"
                  >
                    {currentQuestionIndex === getSectionQuestions(activeSectionDetails.id).length - 1 ? "Terminar Simulacro" : "Siguiente"}
                  </button>
                </div>
              </div>

            </div>
          )}
        </motion.div>
      ) : null}
      </AnimatePresence>

      {/* Warp transition overlay */}
      {isTransitioning && (
        <TestMakerWarpCanvas isWarping={isTransitioning} onComplete={onTriggerTransition} />
      )}

      <PremiumModal 
        isOpen={showPremiumModal} 
        onClose={() => setShowPremiumModal(false)} 
      />
    </div>
  )
}
