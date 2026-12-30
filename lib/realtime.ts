import "server-only"
import { createRealtime, rawSql } from "@neon/realtime/server"

export interface ResumeRow {
  id: string
  title: string
  updated_at: Date
}

// Created on first use, because `next build` imports this module without env vars
let realtime: ReturnType<typeof createRealtime> | undefined

// The signed-in user's resume list. The WHERE clause is the authorization.
export function sealResumeList(userId: string) {
  realtime ??= createRealtime({
    secret: process.env.NEON_REALTIME_SECRET!,
    db: new URL(process.env.DATABASE_URL!).pathname.slice(1),
  })
  return realtime.seal({
    query: rawSql<ResumeRow>(
      "SELECT id, title, updated_at FROM resumes WHERE user_id = $1 ORDER BY updated_at DESC",
      [userId],
    ),
  })
}
