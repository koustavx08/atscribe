import { sql } from "drizzle-orm"
import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { rateLimits } from "@/lib/db/schema"

const LIMIT = 30
const WINDOW_MS = 60 * 60 * 1000

// Counts AI requests per user in a fixed window, shared across server instances.
// Returns a 429 response when the user is over the limit, otherwise null.
export async function checkAiRateLimit(userId: string) {
  const now = Date.now()
  const windowStart = now - (now % WINDOW_MS)

  try {
    const [entry] = await db
      .insert(rateLimits)
      .values({ key: `${userId}:${windowStart}`, count: 1, expiresAt: new Date(windowStart + WINDOW_MS) })
      .onConflictDoUpdate({ target: rateLimits.key, set: { count: sql`${rateLimits.count} + 1` } })
      .returning({ count: rateLimits.count })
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
