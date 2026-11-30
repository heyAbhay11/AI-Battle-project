import { ChatGroq } from "@langchain/groq";
import { ChatMistralAI } from "@langchain/mistralai";
import { ChatDeepSeek } from "@langchain/deepseek";

import config from "../config/config.js";

export const groqAiModel = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    apiKey: config.GROQ_API_KEY,
});

export const mistralAIModel = new ChatMistralAI({
    model: "mistral-medium-latest",
    apiKey: config.MISTRAL_API_KEY,
});

export const deepseekAiModel = new ChatDeepSeek({
    model: "deepseek-flash",
    apiKey: config.DEEPSEEK_API_KEY,
});

