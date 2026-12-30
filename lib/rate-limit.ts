import { NextResponse } from "next/server"
import connectDB from "@/lib/mongoose"
import RateLimit from "@/lib/models/RateLimit"

const LIMIT = 30
const WINDOW_MS = 60 * 60 * 1000

// Counts AI requests per user in a fixed window, shared across server instances.
// Returns a 429 response when the user is over the limit, otherwise null.
export async function checkAiRateLimit(userId: string) {
  const now = Date.now()
  const windowStart = now - (now % WINDOW_MS)

  try {
    await connectDB()
    const entry = await RateLimit.findOneAndUpdate(
      { _id: `${userId}:${windowStart}` },
      { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(windowStart + WINDOW_MS) } },
      { upsert: true, returnDocument: 'after' },
    )
    if (entry.count <= LIMIT) return null
  } catch (error) {
    // A database problem should not take the AI features down
    console.error("Rate limit check failed:", error)
    return null
  }

  const retryAfter = Math.ceil((windowStart + WINDOW_MS - now) / 1000)
  return NextResponse.json(
    { error: "Too many AI requests. Please try again later.", retryAfter },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  )
}
