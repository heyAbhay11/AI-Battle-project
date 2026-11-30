import dotenv from "dotenv"
dotenv.config()


const config = {
    GROQ_API_KEY: process.env.GROQ_API_KEY || "",
    MISTRAL_API_KEY: process.env.MISTRAL_API_KEY || "",
    DEEPSEEK_API_KEY: process.env.DEEPSEEK_API_KEY || "",
}


export default config