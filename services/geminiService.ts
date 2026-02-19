
import { GoogleGenAI, Type } from "@google/genai";
import { DataPoint, AIInsight } from "../types";

export const generateInsights = async (recentData: DataPoint[]): Promise<AIInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    As a Senior Financial Data Engineer and AI Specialist, analyze the following real-time streaming data snippet.
    The data represents financial operations (latency, transaction volume, or system health).
    
    Data Context:
    - Values represent operational throughput.
    - Anomaly Scores (0-1) indicate deviation from temporal norms.
    
    Current Data Snippet:
    ${JSON.stringify(recentData.slice(-5))}
    
    Identify if there is a pattern of failure or financial risk. Provide a structured analysis.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            severity: { type: Type.STRING, enum: ['low', 'medium', 'high'] },
            rootCause: { type: Type.STRING },
            recommendation: { type: Type.STRING },
          },
          required: ["summary", "severity", "rootCause", "recommendation"]
        },
      },
    });

    return JSON.parse(response.text.trim()) as AIInsight;
  } catch (error) {
    console.error("Gemini Insight Generation Failed:", error);
    return {
      summary: "Autonomous analysis interrupted. System status: Monitoring operational buffers.",
      severity: "low",
      rootCause: "Transient API connectivity issue during deep reasoning step.",
      recommendation: "Review manual logs in Databricks workspace for the current window."
    };
  }
};
