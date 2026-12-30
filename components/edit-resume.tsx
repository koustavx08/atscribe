"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { authClient } from "@/lib/auth/client"
import { AuthButton } from "@/components/auth-button"
import { Button } from "@/components/ui/button"
import { ResumeBuilder } from "@/components/resume-builder"
import { toResumeData } from "@/lib/resume"
import type { ResumeData } from "@/types/resume"

export function EditResume({ resumeId }: { resumeId: string }) {
  const { data: session, isPending } = authClient.useSession()
  const isLoaded = !isPending
  const isSignedIn = !!session?.user
  const [resume, setResume] = useState<{ title: string; data: ResumeData } | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!isSignedIn) return

    let cancelled = false
    setError("")

    const load = async () => {
      try {
        const response = await fetch(`/api/resumes/${resumeId}`)
        if (!response.ok) {
          throw new Error(response.status === 404 ? "Resume not found." : "Could not load this resume.")
        }
        const result = await response.json()
        if (!cancelled) {
          setResume({ title: result.resume.title, data: toResumeData(result.resume.data) })
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load this resume.")
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [resumeId, isSignedIn])

  if (resume && isSignedIn) {
    return <ResumeBuilder resumeId={resumeId} initialTitle={resume.title} initialData={resume.data} />
  }

  const message = !isLoaded ? "Loading..." : !isSignedIn ? "Sign in to edit this resume." : error || "Loading..."

  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-screen">
      <p className="text-gray-600 dark:text-gray-300">{message}</p>
      {isLoaded && !isSignedIn && <AuthButton />}
      <Button variant="outline" asChild>
        <Link href="/dashboard">Back to dashboard</Link>
      </Button>
    </div>
  )
}
