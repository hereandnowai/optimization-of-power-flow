
import { GoogleGenAI } from "@google/genai";
import { GridNode, GridLink } from '../types';

let ai: GoogleGenAI | null = null;

try {
    if (process.env.API_KEY) {
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    } else {
        console.warn("API_KEY environment variable not set for Gemini API. AI features will be disabled.");
    }
} catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
}


export const getGridInsights = async (nodes: GridNode[], links: GridLink[]): Promise<string> => {
    if (!ai) return "AI service is not configured. Please set the API_KEY.";
    
    const prompt = `
        You are an expert power systems engineer AI assistant named Caramel.
        Analyze the following electrical grid data and provide a concise summary of the current status in bullet points.
        Highlight any potential issues like nodes with voltage outside the normal range (0.95-1.05 p.u.) or heavily loaded lines (above 80%).
        Provide one actionable recommendation to improve grid stability or efficiency.
        Keep the entire response under 120 words.

        Grid Data:
        Nodes: ${JSON.stringify(nodes.map(n => ({ id: n.id, type: n.type, voltage: n.voltage.toFixed(3) })))}
        Links: ${JSON.stringify(links.map(l => ({...l, load: l.load.toFixed(2)})))}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for insights:", error);
        return "Sorry, I couldn't analyze the grid data right now. There might be an issue with the AI service.";
    }
};

export const getChatResponse = async (history: { role: string; parts: { text: string }[] }[], newMessage: string): Promise<string> => {
    if (!ai) return "AI service is not configured. Please set the API_KEY.";

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: "You are Caramel, a helpful and friendly AI assistant for power grid operators. You are an expert in power systems engineering. Keep your answers concise and easy to understand. Your goal is to assist the user in managing the power grid effectively.",
        },
        history: history
    });

    try {
        const response = await chat.sendMessage({ message: newMessage });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for chat:", error);
        return "I'm having trouble connecting to my brain right now. Please try again in a moment.";
    }
};
