import { GoogleGenAI, Type } from "@google/genai";
import { Mission } from "../types";
import { INITIAL_MISSIONS } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to generate a unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export const generateDailyMissions = async (existingMissionCount: number): Promise<Mission[]> => {
  if (!apiKey) {
    console.warn("API Key not found, returning fallback missions.");
    // Return a fresh copy of initial missions with new IDs to avoid conflicts if used multiple times
    return INITIAL_MISSIONS.map(m => ({...m, id: generateId()}));
  }

  try {
    const today = new Date().toISOString().split('T')[0];
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Generate 3 "Small Step" daily missions for someone recovering from social anxiety or wishing to be more proactive.
        The missions should be:
        1. Very achievable and small (e.g., "Look at the sky", "Say hello to a cashier").
        2. Encouraging and positive.
        3. Varied in difficulty (Easy, Medium).
        4. Written in Korean.
        
        The current user has completed ${existingMissionCount} missions so far. As the count gets higher, make the 'Medium' task slightly more social.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Short title of the mission" },
              description: { type: Type.STRING, description: "One sentence encouragement explaining why this helps" },
              difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
              reward: { type: Type.INTEGER, description: "Points value, between 10 and 50" }
            },
            required: ["title", "description", "difficulty", "reward"]
          }
        }
      }
    });

    const rawData = JSON.parse(response.text || "[]");
    
    if (!Array.isArray(rawData) || rawData.length === 0) {
      throw new Error("Invalid response format");
    }

    return rawData.map((item: any) => ({
      id: generateId(),
      title: item.title,
      description: item.description,
      difficulty: item.difficulty as 'Easy' | 'Medium' | 'Hard',
      reward: item.reward,
      completed: false,
      date: today
    }));

  } catch (error) {
    console.error("Failed to generate missions with Gemini:", error);
    return INITIAL_MISSIONS.map(m => ({...m, id: generateId()}));
  }
};