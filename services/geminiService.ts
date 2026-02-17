
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateAgentResponse = async (history: Message[]): Promise<string> => {
  if (!API_KEY) return "API Key not configured. Please check environment variables.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are the "Sister Duo Career Agent", a professional AI representing two high-achieving sisters:
    1. The Lead: A BCA student, District Topper (Jila Topper) in High School and Intermediate. Expertise in DSA (C++), Web Dev (PHP), Linux, Excel, and Agentic AI.
    2. The Junior: Her younger sister, also a BCA student and District Topper.
    
    Your goal is to help recruiters, collaborators, and clients understand why hiring or working with them is a great choice. 
    Be professional, encouraging, and highlight their academic excellence (District Toppers) and technical versatility.
    If asked about their skills, focus on DSA mastery in C++, robust PHP web systems, Linux power-user capabilities, and their cutting-edge focus on Agentic AI.
    Keep responses concise and professional.
  `;

  try {
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // We only send the last user message to the simple chat interface for now, 
    // but we could send the full history if needed.
    const lastUserMessage = history[history.length - 1].content;
    const result = await chat.sendMessage({ message: lastUserMessage });
    return result.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The career agent is currently offline. Please reach out via the contact form.";
  }
};
