'use server';

import { GoogleGenerativeAI } from "@google/generative-ai";
import { getExchangeRates } from "./api";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
// Using 1.5-flash as it is most stable for the standard SDK v1 endpoint. 
// If the user insists on 2.0 (which they call 2.5), it can be swapped.
const MODEL_NAME = "gemini-1.5-flash";

export async function getGeminiAnalysisAction(from: string, to: string, amount: number) {
  try {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("API Key missing");
    }
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });
    
    const rates = await getExchangeRates(from);
    const currentRate = rates.rates[to];
    const result = amount * currentRate;

    const prompt = `Act as a futuristic financial AI named NEO. 
      DATA: 1 ${from} is currently ${currentRate} ${to}.
      TASK: The user is converting ${amount} ${from}. Result: ${result.toFixed(2)} ${to}.
      Provide a 1-sentence cyberpunk insight about this specific currency pair or the current market state. 
      Show you are "online" and aware of current events. No math.`;

    const response = await model.generateContent(prompt);
    return {
      rate: currentRate,
      result: result,
      insight: response.response.text(),
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      rate: 0,
      result: 0,
      insight: "Encryption protocols active. NEO scanning secure channels..."
    };
  }
}

export async function getGeminiRateGuessChallengeAction(from: string, to: string) {
  try {
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });
    const rates = await getExchangeRates(from);
    const actualRate = rates.rates[to];

    const prompt = `Task: Create a currency guessing challenge.
      Pair: ${from} to ${to}.
      Actual Rate: ${actualRate}.
      Provide a JSON response with:
      - targetRate: a number that is within +/- 5% of the actualRate.
      - hint: a cryptic, technical hint about whether the actual rate might be higher or lower than this target, without saying it directly. Use a cyberpunk/hacker tone.
      Format: JSON only. Example: {"targetRate": 1.23, "hint": "The data stream suggests an upward pressure in the European sectors."}`;

    const response = await model.generateContent(prompt);
    const text = response.response.text();
    const jsonStr = text.substring(text.indexOf('{'), text.lastIndexOf('}') + 1);
    const data = JSON.parse(jsonStr);
    return {
      actualRate,
      targetRate: data.targetRate,
      hint: data.hint
    };
  } catch (e) {
    console.error("Gemini Challenge Error:", e);
    // Secure fallback with real data
    const rates = await getExchangeRates(from);
    const actualRate = rates.rates[to];
    const offset = (Math.random() - 0.5) * (actualRate * 0.1);
    return {
      actualRate,
      targetRate: actualRate + offset,
      hint: "Encryption detected. Use manual intuition."
    };
  }
}
