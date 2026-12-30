import { NextResponse } from "next/server"
import { getUserId } from "@/lib/auth/server"
import { sealResumeList } from "@/lib/realtime"

export async function POST() {
  const userId = await getUserId()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  return NextResponse.json(await sealResumeList(userId), { headers: { "Cache-Control": "private, no-store" } })
}
