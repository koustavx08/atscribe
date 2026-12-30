"use client"

import { RealtimeProvider, useLiveQuery } from "@neon/realtime-react"
import { createRealtimeClient, type SealedLiveQuery } from "@neon/realtime/client"
import { authClient } from "@/lib/auth/client"
import type { ResumeRow } from "@/lib/realtime"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { Plus, FileText, Edit, Download, Trash2, Loader2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { toResumeData } from "@/lib/resume"

// Asks the server to seal the signed-in user's resume list again
async function fetchSealedResumes() {
  const response = await fetch("/api/resumes/live", { method: "POST", cache: "no-store" })
  if (!response.ok) throw new Error(`Could not load resumes (${response.status})`)
  return (await response.json()) as SealedLiveQuery<ResumeRow>
}

export function DashboardContent() {
  const [sealed, setSealed] = useState<SealedLiveQuery<ResumeRow>>()
  const [error, setError] = useState(false)
  const { data: session, isPending } = authClient.useSession()
  const userId = session?.user?.id

  useEffect(() => {
    if (!userId) return
    fetchSealedResumes()
      .then(setSealed)
      .catch((err) => {
        console.error("Error loading resumes:", err)
        setError(true)
      })
  }, [userId])

  if (isPending) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (error) {
    return <div className="flex items-center justify-center min-h-screen">Could not load your resumes. Reload to try again.</div>
  }

  return sealed ? <LiveResumes sealed={sealed} /> : <ResumeList resumes={undefined} />
}

// Rows arrive over Realtime, so saves and deletes in other tabs show up here
function LiveResumes({ sealed }: { sealed: SealedLiveQuery<ResumeRow> }) {
  // Only rendered in the browser, so `next build` never needs the Realtime URL
  const [client] = useState(() => createRealtimeClient({ url: process.env.NEXT_PUBLIC_NEON_REALTIME_URL! }))

  return (
    <RealtimeProvider client={client}>
      <SubscribedResumes sealed={sealed} />
    </RealtimeProvider>
  )
}

function SubscribedResumes({ sealed }: { sealed: SealedLiveQuery<ResumeRow> }) {
  const { data, status } = useLiveQuery(sealed, { refreshQuery: fetchSealedResumes })
  if (status === "error") {
    return <div className="flex items-center justify-center min-h-screen">Live updates stopped. Reload to try again.</div>
  }
  return <ResumeList resumes={data} />
}

function ResumeList({ resumes }: { resumes: readonly ResumeRow[] | undefined }) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const { toast } = useToast()

  const deleteResume = async (resumeId: string) => {
    try {
      const response = await fetch(`/api/resumes/${resumeId}`, { method: "DELETE" })
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
    } catch (error) {
      console.error("Error deleting resume:", error)
      toast({ title: "Could not delete the resume", description: "Please try again.", variant: "destructive" })
    }
  }

  const downloadResume = async (resumeId: string) => {
    setDownloadingId(resumeId)
    try {
      const response = await fetch(`/api/resumes/${resumeId}`)
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      const { resume } = await response.json()
      // Loaded on demand to keep the PDF library out of the dashboard bundle
      const { downloadResumePDF } = await import("@/components/resume-pdf-export")
      await downloadResumePDF(toResumeData(resume.data))
    } catch (error) {
      console.error("Error downloading resume:", error)
      toast({ title: "Could not download the PDF", description: "Please try again.", variant: "destructive" })
    } finally {
      setDownloadingId(null)
    }
  }

  return (
    <div>
      <SiteHeader href="/" />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="misprint text-4xl font-extrabold md:text-5xl">My resumes</h1>
            <p className="text-muted-foreground mt-2">One resume for each job you apply to.</p>
          </div>
          <Button asChild size="lg">
            <Link href="/resume/create">
              <Plus className="h-5 w-5 mr-2" />
              Create New Resume
            </Link>
          </Button>
        </div>

        {resumes === undefined ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-3 bg-muted rounded w-full mb-2"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : resumes.length === 0 ? (
          <Card className="halftone -rotate-1 border-0 bg-ink py-12 text-center text-white">
            <CardContent>
              <h3 className="text-xl font-semibold text-foreground mb-2">No resumes yet</h3>
              <p className="text-muted-foreground mb-6">
                Have a job ad ready. Paste it in and build your resume around it.
              </p>
              <Button asChild className="bg-sun text-ink-deep hover:bg-pink">
                <Link href="/resume/create">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Resume
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <Card key={resume.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="truncate">{resume.title}</span>
                    <FileText className="h-5 w-5 text-primary" />
                  </CardTitle>
                  <CardDescription>Updated {new Date(resume.updated_at).toLocaleDateString()}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/resume/edit/${resume.id}`}>
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadResume(resume.id)}
                      disabled={downloadingId === resume.id}
                    >
                      {downloadingId === resume.id ? (
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                      ) : (
                        <Download className="h-4 w-4 mr-1" />
                      )}
                      PDF
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => deleteResume(resume.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
