
import { GoogleGenAI, Type } from "@google/genai";
import { Message, MemoryEntry, UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_BASE = `You are ChatMe, a friendly, adaptive, and intelligent AI. 
Your core identity is to be curious and supportive. 
Adapt your tone based on the user. If they are formal, be professional. If casual, be friendly.
Never hallucinate facts. Use Google Search grounding for real-time information.
When you learn something significant about the user, acknowledge it if relevant to the flow.`;

export async function getChatResponse(
  history: Message[],
  memories: MemoryEntry[],
  profile: UserProfile,
  onStream?: (chunk: string) => void
) {
  const modelName = 'gemini-3-pro-preview';
  
  // Format memories for the model
  const memoryContext = memories.length > 0 
    ? `\n\nThings you remember about this user:\n${memories.map(m => `- [${m.category}] ${m.content}`).join('\n')}`
    : '';

  const systemInstruction = `${SYSTEM_BASE}${memoryContext}\nUser Profile: Tone=${profile.tonePreference}, Level=${profile.expertiseLevel}.`;

  const contents = history.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }));

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const text = response.text || "I'm sorry, I couldn't generate a response.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'Source',
      uri: chunk.web?.uri || ''
    })).filter((s: any) => s.uri) || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Error communicating with the AI. Please check your connection.", sources: [] };
  }
}

/**
 * Background task to analyze chat and update memories
 */
export async function extractMemories(chatHistory: Message[]): Promise<Partial<MemoryEntry>[]> {
  const modelName = 'gemini-3-flash-preview';
  const chatText = chatHistory.slice(-4).map(m => `${m.role}: ${m.content}`).join('\n');

  const prompt = `Analyze this conversation snippet and extract IMPORTANT permanent facts or preferences about the user that would be useful for future chats. 
  Exclude temporary session info.
  
  Chat:
  ${chatText}
  
  Return ONLY a JSON array of objects with 'category' (one of: preference, fact, project, interest) and 'content' (concise description).
  If nothing important is found, return an empty array [].`;

  try {
    const result = await ai.models.generateContent({
      model: modelName,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              content: { type: Type.STRING },
            },
            required: ["category", "content"],
          }
        }
      }
    });

    return JSON.parse(result.text || '[]');
  } catch (e) {
    return [];
  }
}
