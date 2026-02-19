import { GoogleGenAI } from "@google/genai";
import { Restaurant } from "../types";

// Helper to get formatted string of restaurants for the prompt
const formatRestaurantData = (restaurants: Restaurant[]) => {
  return restaurants.map(r => 
    `- Name: ${r.name}, Cuisine: ${r.category}, Price: ${r.priceRange}, Location: ${r.location}, Rating: ${r.rating}, Top Offer: ${r.offers[0]?.title || 'None'}`
  ).join('\n');
};

export const getGeminiRecommendation = async (
  query: string, 
  availableRestaurants: Restaurant[]
): Promise<string> => {
  
  if (!process.env.API_KEY) {
    return "API Key is missing. Please provide a valid API key to use the AI assistant.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const restaurantContext = formatRestaurantData(availableRestaurants);
    
    const prompt = `
      You are a helpful dining concierge for a restaurant discount app.
      
      Here is the list of available restaurants and their details:
      ${restaurantContext}

      The user asks: "${query}"

      Based on the available list, recommend 1-2 best options. 
      Explain why you chose them based on the user's request (e.g., matching cuisine, good price, specific offers).
      If nothing perfectly matches, suggest the closest alternative.
      Keep the tone friendly, short, and appetizing.
      Format the response as a short paragraph.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "I couldn't generate a recommendation at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the concierge service right now.";
  }
};
