import { ChatGroq } from "@langchain/groq";
import { ChatCohere } from "@langchain/cohere";
import { ChatGoogle } from "@langchain/google";

import config from "../config/config.js";

export const groqAiModel = new ChatGroq({
    model: "openai/gpt-oss-20b",
    apiKey: config.GROQ_API_KEY,
    temperature: 0,
    reasoningEffort: "medium",
    maxTokens: 1024,
});

export const geminiAiModel = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: config.GEMINI_API_KEY,
    temperature: 0,
});

export const cohereAiModel = new ChatCohere({
    model: "command-r7b-12-2024",
    apiKey: config.COHERE_API_KEY,
    temperature: 0,
});

