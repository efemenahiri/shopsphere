import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || ''
});

export const getShoppingAdvice = async (userMessage: string) => {
  const productListStr = PRODUCTS
    .map(p => `- ${p.name} ($${p.price}): ${p.description}`)
    .join('\n');

  const prompt = `
You are the ShopSphere Personal Shopper assistant. 
A user is asking for advice or information about products.

Here is our catalog:
${productListStr}

User message: "${userMessage}"

Provide a helpful, friendly, and concise response. Recommend specific products from the list if relevant. 
Keep it conversational but professional.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      config: {
        temperature: 0.7,
        topP: 0.9
      }
    });

    return response.text || "I'm sorry, I couldn't process that. How else can I help you today?";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return "The assistant is currently resting. Please try again in a moment!";
  }
};
