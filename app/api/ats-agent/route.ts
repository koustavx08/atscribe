import { generateText, Output } from 'ai';
import { checkAiRateLimit } from "@/lib/rate-limit"
import { google } from '@ai-sdk/google';
import { auth } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { AI_CONFIG } from '@/lib/config/ai';

// Define the expected input structure
type Experience = {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

type ResumeInput = {
  name: string;
  experiences: Experience[];
  education: string;
  skills: string[];
  // Add more fields as needed
};

type JobDescriptionInput = {
  jobTitle: string;
  jobDescription: string;
};

const resultSchema = z.object({
  summary: z.string(),
  experiences: z.array(
    z.object({ title: z.string(), company: z.string(), bullets: z.array(z.string()) })
  ),
});

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const limited = await checkAiRateLimit(userId)
  if (limited) return limited

  try {
    const { resume, job }: { resume: ResumeInput; job: JobDescriptionInput } = await req.json();

    const { output } = await generateText({
      model: google(AI_CONFIG.PRIMARY_MODEL),
      output: Output.object({ schema: resultSchema }),
      prompt: `You are an expert resume writer and ATS optimization specialist. Given the resume data and job description below, write a professional summary tailored to the job, and up to 3 bullet points per experience focused on impact, skills and relevance.

Resume Data:
${JSON.stringify(resume)}

Job Description:
${JSON.stringify(job)}`,
    });

    return NextResponse.json(output);
  } catch (error) {
    console.error('ATS agent error:', error);
    return NextResponse.json({ error: 'Failed to generate content' }, { status: 500 });
  }
}
