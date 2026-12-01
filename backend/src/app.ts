import express from "express";
import runGraph from "./ai/graph.ai.js";

const app = express();

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") {
        res.sendStatus(204);
        return;
    }
    next();
});

app.use(express.json());

app.get("/", async (req, res) => {
    const result = await runGraph("Write a factorial function in javascript keep it small");
    res.json(result);
});

app.post("/api/battle", async (req, res) => {
    const { prompt } = req.body ?? {};
    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        res.status(400).json({ error: "Prompt is required" });
        return;
    }

    try {
        const result = await runGraph(prompt);
        res.json(result);
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to run AI battle";
        res.status(500).json({ error: message });
    }
});

export default app;
