import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const TONE_MAP = {
  es: {
    professional: "profesional",
    friendly: "amigable",
    concise: "conciso"
  },
  en: {
    professional: "professional",
    friendly: "friendly",
    concise: "concise"
  }
};

export const enhanceMessage = async (
  originalText: string, 
  tone: 'professional' | 'friendly' | 'concise',
  language: Language = 'es'
): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing for Gemini Service");
    return originalText;
  }

  try {
    const targetTone = TONE_MAP[language][tone];
    
    let prompt = "";
    if (language === 'es') {
        prompt = `Reescribe el siguiente mensaje de WhatsApp para que sea más ${targetTone}. Mantén el significado pero mejora la claridad y el estilo.
    
        Mensaje original: "${originalText}"
        
        Devuelve SOLO el texto del mensaje reescrito, sin explicaciones ni comillas.`;
    } else {
        prompt = `Rewrite the following WhatsApp message to be more ${targetTone}. Keep the meaning but improve the clarity and style. 
    
        Original message: "${originalText}"
        
        Return ONLY the rewritten message text, no explanations.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || originalText;
  } catch (error) {
    console.error("Gemini enhancement failed:", error);
    return originalText;
  }
};
