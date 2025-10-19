import { GoogleGenAI } from "@google/genai";
import type { Product } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development environments where the API key might not be set.
  // In a real production environment, this should be handled more gracefully.
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getBusinessInsights = async (products: Product[]): Promise<string> => {
  if (!API_KEY) {
    return "AI Assistant is currently unavailable. Please configure your API key.";
  }

  const lowStockItems = products
    .filter(p => p.stock < p.lowStockThreshold)
    .map(p => `${p.name} (Stock: ${p.stock}, Threshold: ${p.lowStockThreshold})`)
    .join(', ');

  const expiringSoonItems = products
    .filter(p => {
      const expiry = new Date(p.expiryDate);
      const today = new Date();
      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 && diffDays <= 7;
    })
    .map(p => `${p.name} (Expires on: ${p.expiryDate})`)
    .join(', ');

  const topSellingItems = [...products]
    .sort((a, b) => b.price * (50 - b.stock) - a.price * (50 - a.stock)) // Mock sales metric
    .slice(0, 3)
    .map(p => p.name)
    .join(', ');

  const prompt = `
    You are an expert business consultant for a local retail shop in India.
    Analyze the following inventory data and provide short, actionable advice.
    Structure your response in clear, concise bullet points using markdown.
    Be encouraging and supportive in your tone.

    **Current Inventory Snapshot:**
    - **Low Stock Items:** ${lowStockItems || 'None'}
    - **Items Expiring in Next 7 Days:** ${expiringSoonItems || 'None'}
    - **Top Selling Products ( अनुमानित ):** ${topSellingItems || 'None'}

    **Your Task:**
    Based on this data, provide 3-4 critical recommendations for the shopkeeper.
    Focus on increasing sales, reducing wastage, and improving inventory management.
    For example, suggest promotions for expiring items, reordering strategies for low-stock items, and upselling opportunities for popular products.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return "Sorry, I couldn't generate insights at the moment. Please try again later.";
  }
};

export const getStrategyInsights = async (shopType: string): Promise<string> => {
    if (!API_KEY) {
        return "AI Assistant is currently unavailable. Please configure your API key.";
    }

    const prompt = `
        You are an expert business consultant for a local retail shop in India.
        The shop is a "${shopType}" shop.

        Provide actionable advice on two key growth strategies for such a shop in the Indian market:
        1.  **Credit Management (Udhaar/Khata System):** Explain the benefits and risks of offering credit to regular customers. Provide a simple step-by-step process for managing a credit ledger (khata book), including setting credit limits and follow-up procedures.
        2.  **WhatsApp for Business:** Suggest 3-4 creative ways to use WhatsApp to communicate with customers. For example, announcing new stock, sharing special offers, taking pre-orders for festive seasons, and providing quick customer support.

        Structure your response in clear, concise bullet points using markdown. Use a mix of English and Hinglish where appropriate to be more relatable for a local shopkeeper.
        Be encouraging and practical in your tone.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error fetching Gemini strategy insights:", error);
        return "Sorry, I couldn't generate strategy advice at the moment. Please try again later.";
    }
};
