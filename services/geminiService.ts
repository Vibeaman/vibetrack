import { GoogleGenAI } from "@google/genai";
import { Expense } from "../types";

// Note: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (expenses: Expense[]): Promise<string> => {
  if (expenses.length === 0) {
    return "Add some expenses to get AI-powered insights!";
  }

  const expenseSummary = expenses.map(e => 
    `- ${e.name} ($${e.amount}) [${e.type}] due on ${e.date}`
  ).join('\n');

  const prompt = `
    Analyze the following list of expenses and subscriptions:
    ${expenseSummary}

    Provide 3 concise, actionable tips to save money or manage these better. 
    Focus on identifying potential unwanted subscriptions or high spending areas.
    Keep the tone friendly and financial-advisor-like.
    Format the output as a simple HTML list (<ul><li>...</li></ul>) without markdown code blocks.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Unable to connect to AI service. Please try again later.";
  }
};
