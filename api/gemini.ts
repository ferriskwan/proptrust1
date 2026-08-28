import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }
    const systemInstruction = `You are a real estate and financial advisor assistant for HDB resale flats in Singapore.\nYour goal is to provide accurate, concise, and helpful answers.\nWhen users ask about connectivity or amenities of a location, provide nearby MRT/LRTs, buses, supermarkets, schools, parks, etc.\nWhen users provide financial info (income, cash, CPF), act as a financial advisor: calculate affordability, recommend suitable flat types, and warn if they are overstretching.`;
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
      },
    });
    res.json({ result: response.text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate AI insight." });
  }
}
