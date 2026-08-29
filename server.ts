import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with headers
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", hasApiKey: !!apiKey });
});

// API endpoint to generate an optimized creator script
app.post("/api/generate-script", async (req, res) => {
  try {
    const { topic, niche, tone, platform, duration, goal } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "El tema o idea es obligatorio." });
    }

    if (aiClient) {
      const prompt = `Actúa como un estratega y guionista experto en contenido viral para redes sociales (TikTok, Reels, Shorts).
Crea un guion estructurado y optimizado con alto poder de retención sobre el siguiente tema:
- Tema: ${topic}
- Nicho: ${niche || "General"}
- Tono: ${tone || "Dinámico y cercano"}
- Plataforma: ${platform || "TikTok / Reels"}
- Duración estimada: ${duration || "30-45 segundos"}
- Objetivo: ${goal || "Retención y viralidad"}

Debes devolver una estructura estricta en JSON con:
1. title: Título atractivo y conciso para el creador
2. summary: Resumen de una frase
3. hook: Gancho inicial (0-3s) magnético que frene el scroll
4. hookTags: Array de 2 tags (ej. ["Atención", "0-3 Segundos"])
5. hookAlternatives: Array de 2 ganchos alternativos potentes
6. body: Desarrollo conciso dividido en 2-3 pasos o puntos claros y prácticos
7. bodySteps: Array de objetos con { "step": 1, "title": "...", "content": "..." }
8. cta: Llamado a la acción que invite al debate, comentarios o guardar el video
9. ctaAlternatives: Array de 2 llamados a la acción alternativos
10. durationEst: Ej: "35s"
11. hashtags: Array de 3-4 hashtags relevantes`;

      const response = await aiClient.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              hook: { type: Type.STRING },
              hookTags: { type: Type.ARRAY, items: { type: Type.STRING } },
              hookAlternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
              body: { type: Type.STRING },
              bodySteps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    step: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    content: { type: Type.STRING }
                  },
                  required: ["step", "title", "content"]
                }
              },
              cta: { type: Type.STRING },
              ctaAlternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
              durationEst: { type: Type.STRING },
              hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["title", "summary", "hook", "body", "cta"]
          }
        }
      });

      const responseText = response.text?.trim() || "{}";
      const scriptData = JSON.parse(responseText);
      return res.json({ success: true, script: scriptData });
    } else {
      // High-quality smart template generator fallback if API key is not yet set
      const fallbackScript = {
        title: topic.length > 40 ? `${topic.substring(0, 37)}...` : topic,
        summary: `Estrategia probada de 3 pasos para dominar ${topic.toLowerCase()} en formato corto.`,
        hook: `"Si sigues cometiendo este error con ${topic.toLowerCase()}, estás perdiendo el 80% de tus resultados..."`,
        hookTags: ["Atención", "0-3 Segundos"],
        hookAlternatives: [
          `"Nadie te cuenta la verdadera razón por la que fallas en ${topic.toLowerCase()}..."`,
          `"Haz esto durante 7 días y mira cómo se transforma tu ${topic.toLowerCase()}."`
        ],
        body: `"Te cuento los 3 pasos esenciales que realmente marcaron la diferencia. Primero, simplifica la base eliminando distracciones. Segundo, enfócate en la constancia en lugar de la perfección. Tercero, aplica una regla de repetición diaria."`,
        bodySteps: [
          { step: 1, title: "Paso 1: Fundamento", content: "Elimina lo que no aporta y enfócate en el 20% que da el 80% del resultado." },
          { step: 2, title: "Paso 2: Ejecución", content: "Hazlo fácil y sostenible para no abandonar a mitad de camino." },
          { step: 3, title: "Paso 3: Optimización", content: "Mide lo que funciona y repite el patrón ganador." }
        ],
        cta: `"¿Cuál de estos puntos vas a poner a prueba hoy? Guarda este video y déjalo en comentarios."`,
        ctaAlternatives: [
          `"Comenta 'GUIA' y te comparto el checklist completo por mensaje directo."`,
          `"¿Estás de acuerdo o prefieres otro método? Te leo en los comentarios."`
        ],
        durationEst: duration || "35s",
        hashtags: [`#${niche?.replace(/\s+/g, '') || 'Creador'}`, `#${topic?.split(' ')[0] || 'Tips'}`, "#AprendeEnTikTok", "#ViralTips"]
      };

      return res.json({ success: true, script: fallbackScript });
    }
  } catch (error) {
    console.error("Error generating script:", error);
    res.status(500).json({ error: "Error al generar el guion optimizado." });
  }
});

// Refine script with feedback endpoint
app.post("/api/refine-script", async (req, res) => {
  try {
    const { script, feedbackPoints, customFeedback } = req.body;

    if (!script) {
      return res.status(400).json({ error: "El guion original es obligatorio." });
    }

    if (aiClient) {
      const prompt = `Mejora y reoptimiza este guion de video corto teniendo en cuenta las siguientes sugerencias de mejora del creador:
- Mejoras solicitadas: ${feedbackPoints?.join(", ") || "Mayor impacto"}
- Comentarios adicionales: ${customFeedback || "Hacerlo más dinámico"}

Guion original:
- Título: ${script.title}
- Hook actual: ${script.hook?.text || script.hook}
- Desarrollo actual: ${script.body?.text || script.body}
- CTA actual: ${script.cta?.text || script.cta}

Devuelve el guion reoptimizado en JSON con las mismas propiedades: title, summary, hook, hookTags, hookAlternatives, body, bodySteps, cta, ctaAlternatives, durationEst, hashtags.`;

      const response = await aiClient.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const responseText = response.text?.trim() || "{}";
      const refinedData = JSON.parse(responseText);
      return res.json({ success: true, script: refinedData });
    } else {
      // Refined simulated response
      const refined = {
        ...script,
        title: `${script.title} (Mejorado ✨)`,
        hook: `"¡Detén tu scroll! La verdad sobre ${script.title.toLowerCase()} que nadie te está diciendo..."`,
        hookTags: ["Alta Conversión", "0-2 Segundos"],
        body: `"Aquí están los 3 secretos definitivos: 1. Empieza con acción directa. 2. Aplica la técnica paso a paso sin rodeos. 3. Sella el resultado con este truco rápido..."`,
        cta: `"Guarda este video antes de que se pierda en tu feed y dime: ¿lo intentarías?"`
      };
      return res.json({ success: true, script: refined });
    }
  } catch (error) {
    console.error("Error refining script:", error);
    res.status(500).json({ error: "Error al refinar el guion." });
  }
});

// Vite Middleware / Static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MUSE Creator Platform running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
