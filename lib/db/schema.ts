import { index, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"
import type { ResumeData } from "@/types/resume"

// Users and sessions live in the neon_auth schema, managed by Neon Auth.
// user_id columns hold neon_auth.user.id.
const id = () => uuid("id").primaryKey().defaultRandom()
const userId = () => text("user_id").notNull()
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow()

export const resumes = pgTable(
  "resumes",
  {
    id: id(),
    userId: userId(),
    title: text("title").notNull(),
    data: jsonb("data").$type<Partial<ResumeData>>().notNull(),
    createdAt: createdAt(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("resumes_user_id_idx").on(table.userId)],
)

export const jobDescriptions = pgTable(
  "job_descriptions",
  {
    id: id(),
    userId: userId(),
    content: text("content").notNull(),
    keywords: text("keywords").array().notNull(),
    requirements: text("requirements").array().notNull(),
    fileKey: text("file_key"),
    createdAt: createdAt(),
  },
  (table) => [index("job_descriptions_user_id_idx").on(table.userId)],
)

export const resumeGenerations = pgTable(
  "resume_generations",
  {
    id: id(),
    userId: userId(),
    originalData: jsonb("original_data").notNull(),
    jobDescription: text("job_description").notNull(),
    generatedContent: jsonb("generated_content").notNull(),
    createdAt: createdAt(),
  },
  (table) => [index("resume_generations_user_id_idx").on(table.userId)],
)

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
})
