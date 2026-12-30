import { createOpenAICompatible } from "@ai-sdk/openai-compatible"
import { AI_CONFIG } from "@/lib/config/ai"

const openrouter = createOpenAICompatible({
  name: "openrouter",
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  supportsStructuredOutputs: true,
})

export const model = (id: string = AI_CONFIG.PRIMARY_MODEL) => openrouter(id)
