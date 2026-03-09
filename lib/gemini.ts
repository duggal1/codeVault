import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const MODEL = "gemini-3.1-flash-lite-preview";
const EMBEDDING_MODEL = "gemini-embedding-001";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

let client: GoogleGenAI | null = null;

function getClient() {
  if (!client) {
    if (!API_KEY) {
      console.warn("Gemini API key not found. Set NEXT_PUBLIC_GEMINI_API_KEY environment variable.");
    }
    client = new GoogleGenAI({ apiKey: API_KEY });
  }
  return client;
}

export function isApiKeySet(): boolean {
  return !!API_KEY;
}

export async function generateSearchName(code: string, language: string): Promise<string> {
  const ai = getClient();
  
  if (!API_KEY) {
    return "Untitled Snippet";
  }
  
  const prompt = `Generate a concise 4-5 word search-friendly name for this ${language} code snippet. 
The name should describe what the code does, making it easy to find later. 
Return ONLY the name, no quotes or explanation.

Code:
${code.slice(0, 1500)}`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });
    
    const name = response.text?.trim().replace(/^["']|["']$/g, "") || "Untitled Snippet";
    // Ensure it's 4-5 words max
    const words = name.split(/\s+/).slice(0, 5).join(" ");
    return words || "Untitled Snippet";
  } catch (error) {
    console.error("Failed to generate search name:", error);
    return "Untitled Snippet";
  }
}

export async function generateEmbedding(text: string): Promise<number[] | null> {
  const ai = getClient();
  
  if (!API_KEY) {
    return null;
  }
  
  try {
    const response = await ai.models.embedContent({
      model: EMBEDDING_MODEL,
      contents: text,
      config: {
        taskType: "SEMANTIC_SIMILARITY",
        outputDimensionality: 768,
      },
    });
    
    return response.embeddings?.[0]?.values || null;
  } catch (error) {
    console.error("Failed to generate embedding:", error);
    return null;
  }
}

export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
  const ai = getClient();
  
  if (!API_KEY) {
    return [];
  }
  
  try {
    const response = await ai.models.embedContent({
      model: EMBEDDING_MODEL,
      contents: texts,
      config: {
        taskType: "SEMANTIC_SIMILARITY",
        outputDimensionality: 768,
      },
    });
    
    return response.embeddings?.map(e => e.values || []) || [];
  } catch (error) {
    console.error("Failed to generate embeddings:", error);
    return [];
  }
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  
  let dotProduct = 0;
  let magA = 0;
  let magB = 0;
  
  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  
  if (magA === 0 || magB === 0) return 0;
  
  return dotProduct / (Math.sqrt(magA) * Math.sqrt(magB));
}
