import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream } from "ai"
import { checkAiRateLimit } from "@/lib/rate-limit"
import { model } from "@/lib/ai"
import type { NextRequest } from "next/server"
import { getUserId } from "@/lib/auth/server"

export async function POST(request: NextRequest) {
  try {
    const userId = await getUserId()

    if (!userId) {
      return new Response("Unauthorized", { status: 401 })
    }

    const limited = await checkAiRateLimit(userId)
    if (limited) return limited

    const { messages, resumeContext } = await request.json()

    const systemPrompt = `
    You are an expert resume consultant and career advisor. You help users improve their resumes through conversational guidance.
    
    Current resume context:
    ${JSON.stringify(resumeContext, null, 2)}
    
    Your role:
    - Provide specific, actionable advice for resume improvement
    - Suggest ATS-optimized language and keywords
    - Help quantify achievements with metrics
    - Recommend better action verbs and phrasing
    - Ensure content aligns with target job requirements
    - Keep responses concise and practical
    
    Always focus on making the resume more competitive and ATS-friendly.
    `

    const result = streamText({
      model: model(),
      instructions: systemPrompt,
      messages: await convertToModelMessages(messages),
    })

    return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream }) })
  } catch (error) {
    console.error("Error in chat-resume:", error)
    return new Response("Internal Server Error", { status: 500 })
  }
}
