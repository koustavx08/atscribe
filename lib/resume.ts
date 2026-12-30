import type { ResumeData } from "@/types/resume"

export function emptyResumeData(): ResumeData {
  return {
    personalInfo: { fullName: "", email: "", phone: "", location: "", linkedin: "", website: "" },
    education: [],
    experience: [],
    projects: [],
    skills: { technical: [], soft: [] },
    summary: "",
    jobDescription: "",
  }
}

// Stored resumes can be missing fields (e.g. ones saved before `summary` existed),
// so fill the gaps before handing them to the form or the PDF.
export function toResumeData(stored: Partial<ResumeData> | null | undefined): ResumeData {
  const empty = emptyResumeData()
  return {
    personalInfo: { ...empty.personalInfo, ...stored?.personalInfo },
    education: stored?.education ?? [],
    experience: stored?.experience ?? [],
    projects: stored?.projects ?? [],
    skills: { ...empty.skills, ...stored?.skills },
    summary: stored?.summary ?? "",
    jobDescription: stored?.jobDescription ?? "",
  }
}
