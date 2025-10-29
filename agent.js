import { config } from 'dotenv';
config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SerpAPI } from "@langchain/community/tools/serpapi";
import { initializeAgentExecutorWithOptions } from "langchain/agents";

const model = new ChatGoogleGenerativeAI({
    model: "models/gemini-2.5-flash",
    maxOutputTokens: 2048,
    temperature: 0.7,
    apiKey: process.env.GOOGLE_API_KEY,
});

const searchTool = new SerpAPI(process.env.SERPAPI_API_KEY, {
    location: "India",
});

const agent = await initializeAgentExecutorWithOptions([searchTool], model, {
    agentType: "zero-shot-react-description",
});

const res = await agent.invoke({
    input: "What is the Latest news about DRDO?"
});

console.log("Final Output:", res.output);
