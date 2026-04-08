import express from "express";
import runGraph from "./ai/graph.ai.js"
const app = express();

app.get("/", async(req ,res)=>{
    const result = await runGraph("Write a factorial function in javascript")
    res.json(result)
})

export default app;