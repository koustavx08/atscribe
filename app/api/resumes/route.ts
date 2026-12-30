import { desc, eq } from "drizzle-orm"
import { type NextRequest, NextResponse } from "next/server"
import { getUserId } from "@/lib/auth/server"
import { db } from "@/lib/db"
import { resumes } from "@/lib/db/schema"

const summary = {
  id: resumes.id,
  title: resumes.title,
  createdAt: resumes.createdAt,
  updatedAt: resumes.updatedAt,
}

export async function GET() {
  try {
    const userId = await getUserId()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const rows = await db.select(summary).from(resumes).where(eq(resumes.userId, userId)).orderBy(desc(resumes.updatedAt))

    return NextResponse.json({ resumes: rows })
  } catch (error) {
    console.error("Error fetching resumes:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getUserId()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { title, data } = await request.json()
    if (typeof title !== "string" || !title || typeof data !== "object" || !data) {
      return NextResponse.json({ error: "A title and resume data are required." }, { status: 400 })
    }

    const [resume] = await db.insert(resumes).values({ userId, title, data }).returning(summary)

    return NextResponse.json({ success: true, resume })
  } catch (error) {
    console.error("Error creating resume:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
