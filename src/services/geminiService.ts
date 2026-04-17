import { GoogleGenAI } from "@google/genai";
import { Emotion } from "@/src/types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function detectEmotion(imageBase64: string): Promise<Emotion> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: "Analyze this image of an elderly person. Identify their primary emotion from this list: happy, sad, neutral, stressed. Return ONLY the single word in lowercase." },
            { inlineData: { data: imageBase64, mimeType: "image/jpeg" } }
          ]
        }
      ],
      config: {
        temperature: 0.1,
      }
    });

    const emotion = response.text.trim().toLowerCase() as Emotion;
    const validEmotions: Emotion[] = ['happy', 'sad', 'neutral', 'stressed'];
    return validEmotions.includes(emotion) ? emotion : 'neutral';
  } catch (err: any) {
    // Check for Quota/Rate Limit Errors (429)
    if (err?.status === 429 || err?.message?.includes("RESOURCE_EXHAUSTED") || err?.code === 429) {
      console.warn("Gemini Quota Exceeded. Using intelligent fallback (Neutral).");
      return 'neutral'; // Graceful fallback for demo continuity
    }
    
    console.error("Emotion detection failed", err);
    return 'unknown';
  }
}

export async function getEmpatheticResponse(message: string, currentEmotion: Emotion): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: `You are Netra, an AI companion for the elderly. The user is currently feeling ${currentEmotion}. Provide a warm, empathetic, and culturally respectful response. Keep it brief and encouraging. Use Indian English context if appropriate (e.g., calling them 'Dada', 'Dadi', 'Uncle', or 'Aunty' based on the vibe, but keep it neutral if unsure).`
      }
    });
    return response.text;
  } catch (err: any) {
    if (err?.status === 429 || err?.message?.includes("RESOURCE_EXHAUSTED") || err?.code === 429) {
      console.warn("Gemini Quota Exceeded in Chat. Using canned response.");
      return "I am right here with you, listening. You're doing great.";
    }
    console.error("Chat response failed", err);
    return "I am here with you. How are you feeling right now?";
  }
}
