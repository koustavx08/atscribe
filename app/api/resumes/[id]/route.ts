import { and, eq } from "drizzle-orm"
import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getUserId } from "@/lib/auth/server"
import { db } from "@/lib/db"
import { resumes } from "@/lib/db/schema"

type Context = { params: Promise<{ id: string }> }

const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 })
const notFound = () => NextResponse.json({ error: "Resume not found" }, { status: 404 })
const serverError = (action: string, error: unknown) => {
  console.error(`Error ${action} resume:`, error)
  return NextResponse.json({ error: "Internal server error" }, { status: 500 })
}

// The row with this id, only if it belongs to the user
const owned = (id: string, userId: string) => and(eq(resumes.id, id), eq(resumes.userId, userId))
const isId = (id: string) => z.uuid().safeParse(id).success

export async function GET(_request: NextRequest, { params }: Context) {
  try {
    const userId = await getUserId()
    if (!userId) return unauthorized()

    const { id } = await params
    if (!isId(id)) return notFound()

    const [resume] = await db.select().from(resumes).where(owned(id, userId))
    return resume ? NextResponse.json({ resume }) : notFound()
  } catch (error) {
    return serverError("fetching", error)
  }
}

export async function PUT(request: NextRequest, { params }: Context) {
  try {
    const userId = await getUserId()
    if (!userId) return unauthorized()

    const { id } = await params
    if (!isId(id)) return notFound()

    const { title, data } = await request.json()
    const [resume] = await db
      .update(resumes)
      .set({ title, data, updatedAt: new Date() })
      .where(owned(id, userId))
      .returning()
    return resume ? NextResponse.json({ success: true, resume }) : notFound()
  } catch (error) {
    return serverError("updating", error)
  }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
  try {
    const userId = await getUserId()
    if (!userId) return unauthorized()

    const { id } = await params
    if (!isId(id)) return notFound()

    const [resume] = await db.delete(resumes).where(owned(id, userId)).returning({ id: resumes.id })
    return resume ? NextResponse.json({ success: true }) : notFound()
  } catch (error) {
    return serverError("deleting", error)
  }
}
