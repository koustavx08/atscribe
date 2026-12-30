import { createOpenAICompatible } from "@ai-sdk/openai-compatible"
import { AI_CONFIG } from "@/lib/config/ai"

const openrouter = createOpenAICompatible({
  name: "openrouter",
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  supportsStructuredOutputs: true,
  // Free models are often rate limited upstream, so OpenRouter tries these in order
  transformRequestBody: (body) => ({
    ...body,
    models: [...new Set([body.model, AI_CONFIG.FALLBACK_MODEL, AI_CONFIG.LAST_RESORT_MODEL])],
  }),
})

export const model = (id: string = AI_CONFIG.PRIMARY_MODEL) => openrouter(id)
