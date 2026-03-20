import { GoogleGenAI } from "@google/genai";

async function searchWebsite() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Search for information about the website https://www.luosheji.cn/ and summarize its main functions and services.",
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  console.log(response.text);
  console.log(JSON.stringify(response.candidates?.[0]?.groundingMetadata?.groundingChunks));
}

searchWebsite();
