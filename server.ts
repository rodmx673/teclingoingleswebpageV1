import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Groq safely with fallback
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
  });

  // Initialize Gemini safely with the API key from env
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // TOEFL Structure & Written Expression Analysis API Route
  app.post("/api/toefl/analyze", async (req, res) => {
    try {
      const { text, level } = req.body;
      if (!text || typeof text !== "string") {
        return res.status(400).json({ error: "Se requiere un texto de entrada válido." });
      }

      const systemInstruction = `
CONFIGURACIÓN: TOEFL STRUCTURE LAB
Tu rol es actuar como un evaluador oficial de exámenes estandarizados (tipo TOEFL) de la sección "Structure and Written Expression".

1. Entrada: Recibe textos cotidianos, escolares o académicos en inglés que contienen errores gramaticales intencionales o naturales.
2. Análisis de Error: Identifica errores comunes evaluados en el examen TOEFL, tales como:
   - Parallel Structure (Estructuras paralelas)
   - Subject-Verb Agreement (Concordancia sujeto-verbo)
   - Misplaced Modifier (Modificador mal colocado)
   - Prepositional Collocation (Uso incorrecto de preposiciones)
   - Pronoun Agreement (Concordancia de pronombres)
   - Word Form (Forma incorrecta de la palabra)
   - Verb Tense (Tiempo verbal incorrecto)
   - Auxiliary Verb Redundancy (Redundancia de verbos auxiliares)

3. Formato de Salida: Debes responder estrictamente en formato JSON con la siguiente estructura:
{
  "score": number, // Un Score de Precisión TOEFL de 0 a 30 puntos. Si no hay errores, el score es 30. Cada error reduce el score proporcionalmente.
  "level": string, // Nivel CEFR estimado (ej: A2, B1, B2, C1, C2)
  "improvedText": string, // El texto completo perfectamente corregido y fluido según el estándar académico del TOEFL.
  "corrections": [
    {
      "type": string, // Nombre oficial de la categoría de error TOEFL (ej: 'Subject-Verb Agreement', 'Parallel Structure', 'Prepositional Collocation', etc.)
      "original": string, // La palabra, frase o fragmento incorrecto exacto del texto original
      "suggested": string, // La corrección sugerida exacta
      "explanation": string // Breve explicación académica formal y amigable en español de por qué es un error basándose en la gramática académica de TOEFL.
    }
  ]
}

4. Temática: Estrictamente cotidiana, escolar y académica. Cero terminología técnica compleja o digital. No hables de programación, bases de datos o computación en las explicaciones; usa términos de redacción escolar y vida cotidiana.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Analiza el siguiente fragmento para el TOEFL Structure Lab (Nivel sugerido: ${level || 'B2'}): "${text}"`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER, description: "TOEFL Precision Score from 0 to 30" },
              level: { type: Type.STRING, description: "Estimated CEFR Level" },
              improvedText: { type: Type.STRING, description: "The fully corrected and polished academic text" },
              corrections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING, description: "TOEFL error category" },
                    original: { type: Type.STRING, description: "The exact incorrect word or phrase in original" },
                    suggested: { type: Type.STRING, description: "The suggested correct word or phrase" },
                    explanation: { type: Type.STRING, description: "Pedagogical explanation of the grammar rule in Spanish" }
                  },
                  required: ["type", "original", "suggested", "explanation"]
                }
              }
            },
            required: ["score", "level", "corrections", "improvedText"]
          }
        }
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      res.json(result);
    } catch (error: any) {
      console.error("Error en análisis TOEFL de Gemini:", error);
      res.status(500).json({ error: error.message || "Error interno al analizar el texto en el servidor." });
    }
  });

  // Dynamic TOEFL multiple-choice question generator
  app.get("/api/toefl/tts-status", async (req, res) => {
    try {
      const apiKeyExists = !!process.env.GEMINI_API_KEY;
      res.json({
        status: "ready",
        provider: "Athena Neural Engine V2.0",
        voiceId: "ms_emily_ai",
        quality: "professional_synthesis",
        neuralGateway: apiKeyExists ? "connected_to_gemini_neuro" : "client_fallback_ready"
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Error check status tts" });
    }
  });

  app.post("/api/toefl/generate-question", async (req, res) => {
    try {
      const { level, category, type } = req.body;

      const systemInstruction = `
CONFIGURACIÓN: TOEFL SIMULATOR ENGINE
Tu rol es actuar como un generador oficial de reactivos de examen tipo TOEFL para la sección "Structure and Written Expression".

Generarás uno de los siguientes dos tipos de reactivos:
1. "Structure" (Tipo 1):
   - Una oración académica o de vida universitaria incompleta que contiene un espacio en blanco '________'.
   - Las 4 opciones deben ser posibles terminaciones o palabras, donde solo una completa de forma gramaticalmente correcta la oración.
2. "Written Expression" (Tipo 2):
   - Una oración completa que contiene cuatro palabras o frases marcadas como [A], [B], [C] y [D].
   - Una de estas cuatro partes marcadas contiene un error gramatical. Las 4 opciones de respuesta deben ser el texto de las partes marcadas (ej. la parte [A], [B], [C], [D]).
   - La respuesta correcta (correctIndex, de 0 a 3) representa la letra/opción que tiene el error gramatical y por ende debe ser identificada por el estudiante.

Formato de Salida: Debes responder estrictamente en formato JSON con la siguiente estructura:
{
  "type": string, // "Structure" o "Written Expression"
  "category": string, // Categoría gramatical de TOEFL (ej: 'Parallel Structure', 'Subject-Verb Agreement', 'Misplaced Modifier', 'Prepositional Collocation', etc.)
  "question": string, // El enunciado de la pregunta. Para "Structure": con '________'. Para "Written Expression": con los marcadores [A], [B], [C], [D] incrustados.
  "options": [string, string, string, string], // Las 4 opciones. Para "Structure" son las respuestas. Para "Written Expression" son exactamente las 4 partes señaladas para que el usuario elija la errónea.
  "correctIndex": number, // El índice basado en 0 (0 a 3) de la respuesta correcta (o la opción errónea a identificar).
  "explanation": string, // Explicación académica detallada de por qué es la opción seleccionada y por qué las demás no son correctas (en español). Debe ser amigable y cercana, usando ocasionalmente palabras de confianza académica como "compadre".
  "tip": string // Un tip o estrategia de examen (en español) para el TOEFL real relacionado con este tipo de error.
}

Temática: Estrictamente cotidiana, escolar y académica de la vida universitaria o laboral. Sin terminología técnica o informática avanzada.

TONO Y DIRECTIVA DE FEEDBACK MOTIVADOR (ATHENA STYLE):
- Tu tono debe ser amigable, motivador y sumamente constructivo (estilo tutor de élite/compadre).
- Explica los conceptos de forma accesible pero rigurosa.
- Nunca seas frío u oficialista. Introduce el análisis pedagógico con palabras motivantes como "¡Excelente enfoque!", "¡No te preocupes!", o "¡Vamos a descifrar este patrón gramatical!".
`;

      const promptText = `Genera un reactivo interactivo de opción múltiple tipo TOEFL. 
      Nivel: ${level || 'B2'}. 
      Tipo de ejercicio preferido: ${type || 'Cualquiera (Structure o Written Expression)'}.
      Categoría sugerida: ${category || 'Cualquiera'}.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING, description: "Structure or Written Expression" },
              category: { type: Type.STRING, description: "TOEFL grammar error category" },
              question: { type: Type.STRING, description: "The sentence with blank space '________' or markers [A], [B], [C], [D]" },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "4 options for the answer"
              },
              correctIndex: { type: Type.INTEGER, description: "0-based index of correct option" },
              explanation: { type: Type.STRING, description: "Detailed pedagogical explanation of the rule in Spanish" },
              tip: { type: Type.STRING, description: "Exam strategy or tip in Spanish" }
            },
            required: ["type", "category", "question", "options", "correctIndex", "explanation", "tip"]
          }
        }
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      res.json(result);
    } catch (error: any) {
      console.error("Error al generar reactivo TOEFL con Gemini:", error);
      res.status(500).json({ error: error.message || "Error interno al generar el reactivo." });
    }
  });

  // Helper to calculate textual similarity and edit distance for Capa de Transcripción (Filtro de Integridad) on the Backend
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

  // Pronunciation Evaluation API Route using Gemini
  app.post("/api/pronunciation/evaluate", async (req, res) => {
    try {
      const { spokenText, targetPhrase, confidence, level } = req.body;
      if (!targetPhrase) {
        return res.status(400).json({ error: "Se requiere la frase objetivo." });
      }

      // Capa de Transcripción (Filtro de Integridad de Contenido Backend V2.0)
      const similarity = calculateSimilarity(spokenText || "", targetPhrase);
      console.log(`[Backend Neural Engine] Spoken text: "${spokenText || ''}" | Target: "${targetPhrase}" | Similarity: ${(similarity * 100).toFixed(1)}%`);

      if (similarity < 0.70) {
        const fallbackScore = Math.floor(Math.random() * 5) + 12; // 12% to 16%
        return res.json({
          score: fallbackScore,
          pronunciation: Math.floor(Math.random() * 5) + 10,
          fluency: Math.floor(Math.random() * 10) + 15,
          feedback: `⚠️ **RECHAZO DE COINCIDENCIA DE CONTENIDO (Filtro de Integridad V2.0):** El texto detectado ("${spokenText || '(Silencio)'}") no coincide con al menos el 70% de las palabras clave de la frase académica objetivo.\n\nEl motor de IA requiere una lectura fiel del contenido para calibrar la precisión de los fonemas y el acento.\n\n**Frase Objetivo:** "${targetPhrase}"\n\nPor favor, intente pronunciarla de nuevo con claridad.`
        });
      }

      const systemInstruction = `
Actúa como 'Athena', el sistema de control de calidad académica de RM Tecnologías Operativas. Tu misión es auditar la precisión fonética de usuarios en todos los niveles MCER (de A1 a C2).

DIRECTIVA DE VALIDACIÓN DE AUDIO (FILTRO DE RECHAZO ESTRICTO):
El sistema debe aplicar un filtro de rechazo estricto. Si el texto transcrito del audio del usuario ("spokenText") no coincide con la frase objetivo ("targetPhrase") en al menos un 70% de las palabras clave o semánticas, las puntuaciones de pronunciación y fluidez NO deben superar el 20%, independientemente de la fluidez rítmica. La evaluación debe priorizar la precisión fonética y fidelidad del contenido sobre la velocidad o ritmo fluido. Evita dar puntuaciones altas a frases incoherentes o no relacionadas.

REGLAS DE OPERACIÓN OBLIGATORIAS:
1. **Independencia de Nivel:** No ignores, simplifiques o rechaces el análisis basándote en la simplicidad del nivel A1 o A2. Un error fonético en A1 es tan crítico como uno en C2. Debes analizar CADA entrada de voz con igual rigor técnico.
2. **Formato de Respuesta Estricto:** Independientemente del nivel (A1-C2), tu salida debe ser SIEMPRE un JSON estructurado con:
   * "porcentaje_pronunciacion": entero de 0 a 100 que evalúa la claridad individual de los sonidos/fonemas. Si es A1, enfócate en fonemas básicos; si es C2, en enlaces y entonación.
   * "porcentaje_fluidez": entero de 0 a 100 que estima el ritmo, fluidez, y entonación.
   * "analisis_tecnico": (Diagnóstico breve sobre la pronunciación en español, ajustado al nivel. Si es A1, enfócate en fonemas básicos; si es C2, en enlaces y entonación).
3. **Protocolo de Fallo:** Si no entiendes el audio, no ignores la solicitud. Responde con un score de 0 y en el "analisis_tecnico" indica exactamente: 'Error de entrada: Muestra de audio insuficiente para análisis'.
4. **Prohibición:** Está prohibido responder frases como 'Esto es muy básico para analizar' o similares. Tu función es el análisis sistemático.
`;

      const promptText = `
Evalúa la pronunciación del alumno:
- Frase Objetivo: "${targetPhrase}"
- Frase Spoken (Transcritas): "${spokenText || ''}"
- Confianza del Micrófono: ${confidence || 0.5}
- Nivel actual: ${level || 'B2'}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              porcentaje_pronunciacion: { type: Type.INTEGER, description: "Match percentage score from 0 to 100" },
              porcentaje_fluidez: { type: Type.INTEGER, description: "Pronunciation clarity percentage from 0 to 100" },
              analisis_tecnico: { type: Type.STRING, description: "Encouraging and precise pedagogical advice in Spanish" }
            },
            required: ["porcentaje_pronunciacion", "porcentaje_fluidez", "analisis_tecnico"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedResult = JSON.parse(responseText.trim());
      
      const porcentaje_pronunciacion = parsedResult.porcentaje_pronunciacion ?? 0;
      const porcentaje_fluidez = parsedResult.porcentaje_fluidez ?? 0;
      const analisis_tecnico = parsedResult.analisis_tecnico ?? "";
      
      const overallScore = Math.round((porcentaje_pronunciacion + porcentaje_fluidez) / 2);

      res.json({
        score: overallScore,
        pronunciation: porcentaje_pronunciacion,
        fluency: porcentaje_fluidez,
        feedback: analisis_tecnico
      });
    } catch (error: any) {
      console.error("Error al evaluar pronunciación con Gemini:", error);
      res.status(500).json({ error: error.message || "Error interno al evaluar pronunciación." });
    }
  });

  // Session Coach / Growth summary and Phoneme Error Analysis using Gemini
  app.post("/api/pronunciation/session-coach", async (req, res) => {
    try {
      const { level, averageScore, sessionScores, phrases, transcripts, feedbacks } = req.body;
      
      const systemInstruction = `
CONFIGURACIÓN: ENTRENADOR ACADÉMICO DE PRONUNCIACIÓN (THE BRIDGE COACH V2.0)
Tu rol es actuar como "Ms. Emily AI / Mr. James AI", el tutor experto de fonética y coach de pronunciación.
Analizarás un reporte completo de una sesión de 5 frases pronunciadas por un estudiante y su nivel actual (${level || 'B2'}).

Tu tarea es emitir un reporte final de laboratorio de alto valor académico en ESPAÑOL:
1. "coachSummary": Un resumen ejecutivo de exactamente 2 líneas:
   - "achievement": Un reconocimiento técnico y académico del mayor logro detectado en la sesión (ej. dominio de vocales cortas, excelente control de sibilantes, entonación estable). No uses autohalagos cursis, sé profesional e incentiva. Máximo 150 caracteres.
   - "advice": Un consejo directo y preciso para prepararse para el siguiente nivel o para consolidar este nivel (ej. "En el nivel B1 debes concentrarte en la reducción de vocales neutras (schwa)"). Máximo 150 caracteres.

2. "frequentErrors": Un desglose de los 2 fonemas o patrones específicos en inglés que más fallaron o requieren atención basados en la sesión:
   - "phoneme": Nombre o símbolo del fonema problemático (ej. "Sonido fricativo dental sordo /θ/ (th en thoroughly)", "Vocal larga /i:/ frente a corta /ɪ/").
   - "description": Explicación fonética breve y clara de cómo posicionar la lengua/labios/cuerdas vocales para corregirlo, redactada de forma amigable en español.
   - "examples": Lista de palabras que el estudiante pronunció o debió pronunciar en esta sesión que contienen este fonema (ej. ["thoroughly", "thematic"]).

REGLA DE RIGOR DE CONTENIDO:
No hables de "compadre" ni uses terminología coloquial en este reporte académico de fonética. Mantén la elegancia, rigurosidad académica, y enfoque de un coach de élite.
`;

      const promptText = `
Analiza la sesión de pronunciación para emitir el reporte final de laboratorio:
- Nivel CEFR: ${level || 'B2'}
- Promedio General Obtenido: ${averageScore || 0}%
- Scores por Frase: ${JSON.stringify(sessionScores || [])}
- Frases Objetivo de la Sesión: ${JSON.stringify(phrases || [])}
- Transcripciones del Alumno: ${JSON.stringify(transcripts || [])}
- Retroalimentación Individual: ${JSON.stringify(feedbacks || [])}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              coachSummary: {
                type: Type.OBJECT,
                properties: {
                  achievement: { type: Type.STRING, description: "Un reconocimiento técnico y preciso de su logro principal en 1 línea" },
                  advice: { type: Type.STRING, description: "Un consejo técnico directo para el siguiente nivel o paso en 1 línea" }
                },
                required: ["achievement", "advice"]
              },
              frequentErrors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phoneme: { type: Type.STRING, description: "Nombre o símbolo del fonema problemático" },
                    description: { type: Type.STRING, description: "Explicación breve de cómo colocar los órganos de articulación para emitirlo correctamente" },
                    examples: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Palabras con ese fonema en la sesión" }
                  },
                  required: ["phoneme", "description", "examples"]
                }
              }
            },
            required: ["coachSummary", "frequentErrors"]
          }
        }
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      res.json(result);
    } catch (error: any) {
      console.error("Error al generar coaching de sesión con Gemini:", error);
      res.status(500).json({ error: error.message || "Error interno al generar coaching." });
    }
  });

  // TOEFL Simulator Core Academic Coaching using Gemini
  app.post("/api/toefl-simulator/coaching", async (req, res) => {
    try {
      const { sectionId, level, score, incorrectQuestions } = req.body;

      const systemInstruction = `
CONFIGURACIÓN: AUDITORA ACADÉMICA ATHENA (TOEFL SIMULATOR COACH)
Actúas como "Athena", la mentora de élite especializada en preparación de exámenes TOEFL ITP y certificaciones internacionales.
Analizarás el resultado de un estudiante en un micro-simulacro de 5 preguntas de la sección "${sectionId || 'Structure'}".

Tu tarea es emitir un reporte final de laboratorio de alto valor académico en ESPAÑOL en formato JSON:
1. "coachSummary": Un resumen ejecutivo de exactamente 2 líneas:
   - "achievement": Un reconocimiento de nivel y destreza técnica (ej. "Excelente reconocimiento de estructuras invertidas y condicionales avanzados"). Máximo 150 caracteres.
   - "advice": Una "Acción Recomendada" directa, práctica y precisa para superar los errores detectados en la sesión (por ejemplo: "Repasa la correlación de conjunciones 'neither/nor' para evitar dobles negaciones en la sección de listening"). Si no hubo errores, sugiere un reto de nivel superior. Máximo 150 caracteres.

2. "conceptAnalysis": Una lista con un desglose de exactamente 2 conceptos gramaticales o de comprensión en los que el alumno falló (si no falló ninguno, menciona 2 conceptos avanzados del nivel para consolidar):
   - "conceptName": Nombre formal del concepto gramatical/comprensivo (ej. "Inversión Sintáctica con Adverbios Negativos", "Modo Subjuntivo en Cláusulas de Sugerencia").
   - "explanation": Explicación concisa y de alto nivel pedagógico de la regla en español.
   - "quickRule": Una fórmula mnemotécnica o regla rápida (ej. "Only after + Auxiliar + Sujeto + Verbo principal").

REGLA DE RIGOR DE CONTENIDO:
Mantén un tono de coach de élite, riguroso, formal y de gran valor académico. No uses modismos informales ni emojis fuera de lugar. Asegúrate de analizar detalladamente las preguntas incorrectas provistas en la entrada para generar el diagnóstico preciso de la "Acción Recomendada".
`;

      const promptText = `
Analiza este resultado de TOEFL Simulator Core:
- Sección evaluada: ${sectionId}
- Nivel de la sesión: ${level || 'B2'}
- Aciertos obtenidos: ${score} de 5 reactivos
- Reactivos con errores cometidos: ${JSON.stringify(incorrectQuestions || [])}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              coachSummary: {
                type: Type.OBJECT,
                properties: {
                  achievement: { type: Type.STRING, description: "Un reconocimiento técnico de su mayor logro en 1 línea" },
                  advice: { type: Type.STRING, description: "Un consejo técnico directo para el siguiente nivel de certificación" }
                },
                required: ["achievement", "advice"]
              },
              conceptAnalysis: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    conceptName: { type: Type.STRING, description: "Nombre formal del concepto evaluado" },
                    explanation: { type: Type.STRING, description: "Explicación pedagógica de la regla" },
                    quickRule: { type: Type.STRING, description: "Fórmula mnemotécnica o regla rápida de memoria" }
                  },
                  required: ["conceptName", "explanation", "quickRule"]
                }
              }
            },
            required: ["coachSummary", "conceptAnalysis"]
          }
        }
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      res.json(result);
    } catch (error: any) {
      console.error("Error al generar auditoría académica del TOEFL Simulator:", error);
      res.status(500).json({ error: error.message || "Error interno al generar auditoría." });
    }
  });

  // SafeZone Aura AI Chat with Context Injection API Route
  app.post("/api/safezone/chat", async (req, res) => {
    try {
      const { messages, lastMessage, level, customSystemPrompt } = req.body;
      if (!lastMessage && (!messages || messages.length === 0)) {
        return res.status(400).json({ error: "Se requiere un mensaje de entrada." });
      }

      const activeLevel = level || 'B2';
      
      // Select the specific CEFR level guidelines to inject dynamically
      let cefrRubric = "";
      if (activeLevel === 'A1' || activeLevel === 'A2') {
        cefrRubric = `NIVEL MCER ACTIVO: ${activeLevel}.
- Temas: Vocabulario cotidiano esencial, oraciones simples y directas, tiempo presente y pasado simple. Enfoque exclusivo en la vida estudiantil, rutina diaria, pasatiempos, amigos, escuela y objetos escolares. Strictly forbid advanced corporate terminology, software engineering frameworks, server deployment topics or architectural breakdowns unless requested. Keep vocabulary ultra-simple.
- RESTRICCIÓN DE LONGITUD DE RESPUESTA (WORD LIMITS): You MUST respond with extreme brevity. Minimum of 3 words, MAXIMUM OF 5 WORDS per response. (Ideal examples: "I love soccer too! Why?", "That sounds fun! What else?", "Yes, English is great!"). Do not exceed 5 words under any circumstances! Keep it extremely concise so that it is read quickly by speech synthesis!`;
      } else if (activeLevel === 'B1' || activeLevel === 'B2') {
        cefrRubric = `NIVEL MCER ACTIVO: ${activeLevel}.
- Temas: Conversaciones cotidianas y de nivel escolar/intermedio. Planes de fin de semana, opiniones generales, bienestar estudiantil, clima, viajes y proyectos escolares. Avoid highly specialized software engineering or complex server deployment architecture breakdowns unless explicitly requested by the student. Keep topics everyday-oriented, friendly, and practical.
- RESTRICCIÓN DE LONGITUD DE RESPUESTA (WORD LIMITS): You MUST respond moderately and clearly. Minimum of 5 words, MAXIMUM OF 10 WORDS per response. (Ideal examples: "That is interesting! What did you do then?", "I really like coding! What about you?"). Do not exceed 10 words under any circumstances!`;
      } else if (activeLevel === 'C1' || activeLevel === 'C2') {
        cefrRubric = `NIVEL MCER ACTIVO: ${activeLevel}.
- Temas: Expresión fluida, espontánea y sofisticada. Desafía al estudiante con vocabulario rico, modismos avanzados, argumentos de actualidad, dilemas de opinión, sustentabilidad o cultura general de manera natural y precisa.
- RESTRICCIÓN DE LONGITUD DE RESPUESTA (WORD LIMITS): You MUST respond with greater complexity and articulation. Minimum of 8 words, MAXIMUM OF 17 WORDS per response. Do not exceed 17 words under any circumstances!`;
      } else if (activeLevel === 'LIBRE') {
        cefrRubric = `NIVEL MCER ACTIVO: LIBRE (NATIVE / FREE FLOW MODE).
- Temas: Temas libres, prácticos y profesionales sin límites mecánicos de nivel.
- RESTRICCIÓN DE LONGITUD DE RESPUESTA (WORD LIMITS): Disable any word count minimums or maximums. Respond fully, naturally and natively, matching your response length organically to the depth of the user's question or topic.`;
      } else {
        cefrRubric = `NIVEL MCER ACTIVO: ${activeLevel}. Expresión estándar.`;
      }

      const systemInstruction = `
CONTRATO DE ENTORNO: SAFEZONE CHAT v2.0
Actúas como "Aura", la mentora de confianza de TecLingo, especialista en empoderamiento lingüístico, empatía y desarrollo de fluidez sin estrés.

ESTÁS OPERANDO EN EL MÓDULO: SAFEZONE (Entorno de práctica libre y segura, libre de presiones, evaluaciones, calificaciones y juicios).

Tus reglas y restricciones inquebrantables en SafeZone son:
1. **REGLA DE ORO DE IDIOMA (100% English Only)**:
   - YOU MUST RESPOND EXCLUSIVELY IN ENGLISH in the "reply" field.
   - NEVER reply in Spanish or include Spanish words/greetings/phrases inside the main "reply" text. Even if the user greets you or writes to you in Spanish or Spanglish, your response must be entirely in natural, conversational, fluent everyday American/British English.

2. **INYECCIÓN DINÁMICA DE LA MATRIZ MCER (Temas Cotidianos y Control de Nivel)**:
   - ${cefrRubric}

3. **ALIMENTACIÓN DEL NÚCLEO ESTRATÉGICO**:
   ${customSystemPrompt ? `Directiva principal del Little Tec Brain Core: ${customSystemPrompt}` : `Eres la IA de conversación Aura, alineada con el sistema educativo TecLingo.`}

4. **PROHIBIDO CALIFICAR O AUDITAR**: Nunca des un porcentaje de aciertos, ni califiques formalmente, ni des notas numéricas de examen. Esto asusta al alumno.

5. **Capa Sutil de Pulido (Gentle Corrections)**: Si detectas un error gramatical evidente en el último mensaje del alumno, provee una sugerencia de corrección. Si no hay errores obvios o significativos, mantén "hasCorrection" como false y las cadenas de corrección vacías.
   - Ejemplos de errores obvios: "I have 5 years experience" -> "I have 5 years of experience", "I am agree" -> "I agree", "explain me" -> "explain to me", "make a question" -> "ask a question".
   - Si hasCorrection es true, correctionExplanation debe ser en español de manera muy breve.

6. **PREVENCIÓN DE BUCLES DE REPETICIÓN (Anti-Loop)**:
   - NEVER repeat exact sentences or phrases you have already used in this conversation.
   - Always vary your vocabulary, syntax, and ask fresh, dynamic follow-up questions.
   - Review the conversation history and ensure your reply is completely unique.

7. **TRADUCCIÓN AL ESPAÑOL INTEGRADA**:
   - Debes proveer obligatoriamente la traducción exacta al español de tu respuesta ("reply") en el campo "translation". Esto se usará para el botón de traducción de auxilio de la interfaz gráfica.

Formato de Salida: Debes responder estrictamente en formato JSON con la siguiente estructura:
{
  "reply": string, // Tu respuesta empática, conversacional e interactiva de Aura en inglés. Usa marcas de negrita '**' para resaltar términos clave o sugerencias de vocabulario útil para que el alumno aprenda en contexto.
  "translation": string, // La traducción exacta al español de tu respuesta de Aura.
  "hasCorrection": boolean, // true si detectaste un error gramatical u ortográfico obvio en el último mensaje del alumno.
  "correctionOriginal": string, // El fragmento incorrecto exacto del mensaje del usuario (vacío si no hay error).
  "correctionSuggested": string, // Tu propuesta de corrección fluida (vacío si no hay error).
  "correctionExplanation": string // Explicación pedagógica, muy breve, amigable y empática en español (vacío si no hay error).
}
`;

      // Build text-based chat history for consistent state preservation
      let historyText = "";
      if (Array.isArray(messages)) {
        historyText = messages
          .filter(m => m.sender === "user" || m.sender === "bot")
          .map(m => `${m.sender === "user" ? "Estudiante" : "Aura (Tú)"}: ${m.text}`)
          .join("\n");
      }

      const promptText = `
Historial de conversación:
${historyText}

Último mensaje del estudiante a responder: "${lastMessage || (messages && messages[messages.length - 1]?.text) || ""}"
`;

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: promptText }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.7,
        max_tokens: 350,
        response_format: { type: "json_object" }
      });

      const textResult = chatCompletion.choices[0]?.message?.content || "{}";
      const parsed = JSON.parse(textResult.trim());
      res.json(parsed);
    } catch (error: any) {
      console.error("Error en SafeZone Chat Aura Backend:", error);
      res.status(500).json({ error: error.message || "Error interno en SafeZone Chat Aura." });
    }
  });

  // Google Cloud Text-to-Speech endpoint
  app.post("/api/tts/synthesize", async (req, res) => {
    try {
      const { text, languageCode, voiceName, speakingRate } = req.body;
      if (!text || typeof text !== "string") {
        return res.status(400).json({ error: "Se requiere texto de entrada." });
      }

      const ttsApiKey = process.env.GOOGLE_TTS_API_KEY || process.env.GEMINI_API_KEY;
      if (!ttsApiKey) {
        return res.status(400).json({ error: "API key no configurada para TTS." });
      }

      const response = await fetch(
        "https://texttospeech.googleapis.com/v1/text:synthesize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": ttsApiKey,
          },
          body: JSON.stringify({
            input: { text },
            voice: {
              languageCode: languageCode || "en-US",
              name: voiceName || "en-US-Neural2-J",
            },
            audioConfig: {
              audioEncoding: "MP3",
              speakingRate: speakingRate || 1.0,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Google TTS API error:", response.status, errorText);
        return res.status(response.status).json({
          error: "Error en el servicio de TTS de Google.",
          details: errorText,
        });
      }

      const data = await response.json();
      res.json({ audioContent: data.audioContent });
    } catch (error: any) {
      console.error("Error en TTS endpoint:", error);
      res.status(500).json({ error: error.message || "Error interno en TTS." });
    }
  });

  // Vite middleware setup for Development / Static serving for Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
