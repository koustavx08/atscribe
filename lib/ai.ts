import { neon } from "@neon/ai-sdk-provider"
import { AI_CONFIG } from "@/lib/config/ai"

// Reads NEON_AI_GATEWAY_BASE_URL and NEON_AI_GATEWAY_TOKEN
export const model = (id: string = AI_CONFIG.PRIMARY_MODEL) => neon(id)
