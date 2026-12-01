# AI Battle Project

AI Battle is a full-stack AI comparison app. It sends the same prompt to two different AI models, asks a third model to judge the answers, and displays the two responses, scores, reasoning, and winner side by side.

## Features

- **Head-to-head AI answers:** Groq and Cohere both receive the same prompt.
- **Independent AI judging:** Gemini evaluates both responses and returns a score from 0 to 10 for each answer.
- **Side-by-side results:** The React UI displays both answers in separate cards.
- **Winner summary:** The app compares judge scores and shows the winner or draw, score margin, and individual judge reasoning.
- **Prompt suggestions:** The landing page provides ready-made example prompts.
- **Follow-up battles:** A follow-up prompt can rerun the battle with a new prompt.
- **Loading and fallback states:** The interface shows a loading state while requests run and uses mock battle data if the backend request fails.
- **Responsive interface:** The layout is built with React and Tailwind CSS.

> The attachment buttons currently appear in the interface, but file upload and attachment processing are not implemented in the application logic.

## How It Works

1. The React landing page captures a prompt.
2. The frontend sends a `POST` request to `http://localhost:3000/api/battle` with:

   ```json
   {
     "prompt": "Explain recursion with a simple example"
   }
   ```

3. Express validates the prompt and passes it to the LangGraph workflow.
4. The `solution` node calls the Groq and Cohere models concurrently using `Promise.all`.
5. The `judge_node` sends the original prompt and both solutions to Gemini.
6. Gemini returns:
   - A score for solution 1
   - A score for solution 2
   - Reasoning for solution 1
   - Reasoning for solution 2
7. The API returns the complete result to the frontend.
8. React maps the result into the battle view:
   - `solution_1` is the Groq/Grok side.
   - `solution_2` is the Cohere side.
   - `judge.solution_1_score` and `judge.solution_2_score` determine the result.

The workflow is structured so answer generation happens first and judging happens only after both answers are available.

```text
User prompt
    |
    v
React frontend
    |
    | POST /api/battle
    v
Express backend
    |
    v
LangGraph solution node
    |-----------------------------|
    v                             v
Groq model                   Cohere model
    |                             |
    |-----------------------------|
                  v
         LangGraph judge node
                  |
                  v
             Gemini model
                  |
                  v
         Scores and reasoning
                  |
                  v
         React battle result
```

## Tech Stack

### Frontend

- React 19
- Vite 7
- Tailwind CSS 4
- Native `fetch` API

### Backend

- Node.js
- Express 5
- TypeScript
- LangChain
- LangGraph
- Zod
- Groq SDK integration
- Cohere integration
- Google Gemini integration
- `dotenv`

## Models Used

| Role | Provider | Model |
|---|---|---|
| Solution 1 | Groq | `openai/gpt-oss-20b` |
| Solution 2 | Cohere | `command-r7b-12-2024` |
| Judge | Google | `gemini-3.5-flash-lite` |

## Project Structure

```text
AI-Battle-project/
|-- backend/
|   |-- src/
|   |   |-- ai/
|   |   |   |-- graph.ai.ts       # LangGraph battle and judge workflow
|   |   |   `-- model.ai.ts       # Groq, Cohere, and Gemini configuration
|   |   |-- config/
|   |   |   `-- config.ts         # Environment variable loading
|   |   `-- app.ts                # Express routes and middleware
|   |-- server.ts                 # HTTP server entry point
|   `-- package.json
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   |-- Landingpage.jsx   # Prompt input and instructions
|   |   |   |-- BattlePage.jsx    # Side-by-side battle results
|   |   |   |-- FightCard.jsx     # Individual model answer card
|   |   |   |-- PromptBar.jsx     # Active prompt controls
|   |   |   `-- MockData.jsx      # Example prompts and fallback data
|   |   |-- App.jsx               # Frontend state and API integration
|   |   `-- main.jsx              # React entry point
|   `-- package.json
`-- README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- API keys for Groq, Cohere, and Google Gemini

## Environment Setup

Create `backend/.env`:

```env
GROQ_API_KEY=your_groq_api_key
COHERE_API_KEY=your_cohere_api_key
GEMINI_API_KEY=your_gemini_api_key
```

Keep API keys in `.env`. The repository ignores environment and dependency folders, and the keys should never be committed or exposed in frontend code.

## Installation and Running

Open two terminals from the project root.

### 1. Start the backend

```powershell
cd backend
npm install
npm run dev
```

The backend runs at:

```text
http://localhost:3000
```

### 2. Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, normally:

```text
http://localhost:5173
```

## API

### Health/demo route

```http
GET /
```

Runs a built-in JavaScript factorial prompt and returns the complete graph result.

### Battle route

```http
POST /api/battle
Content-Type: application/json
```

Request body:

```json
{
  "prompt": "Write a small JavaScript function that reverses a string"
}
```

Successful response shape:

```json
{
  "problem": "Write a small JavaScript function that reverses a string",
  "solution_1": "Response from the Groq model",
  "solution_2": "Response from the Cohere model",
  "judge": {
    "solution_1_score": 8,
    "solution_2_score": 7,
    "solution_1_reasoning": "Reason for the Groq solution score",
    "solution_2_reasoning": "Reason for the Cohere solution score"
  }
}
```

Error responses:

- `400` if the prompt is missing or empty
- `500` if the backend or one of the AI providers fails

## Available Scripts

### Backend

```text
npm run dev
```

Runs `server.ts` with `tsx watch`.

### Frontend

```text
npm run dev       # Start the Vite development server
npm run build     # Create a production build
npm run lint      # Run ESLint
npm run preview   # Preview the production build
```

## Current Limitations

- The frontend uses a fixed backend URL: `http://localhost:3000`.
- File attachment controls are visual only.
- Both model response times are currently presented as the total frontend request time.
- API provider failures may trigger the frontend mock fallback.
- The frontend and backend do not currently have automated test suites.


## Here is a demo of my project:

https://github.com/user-attachments/assets/ade5e220-50fe-4eed-91b1-d820983caec1

