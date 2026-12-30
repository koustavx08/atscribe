import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"

const steps = [
  ["Add what you have", "Projects, education and skills count. Import your LinkedIn profile PDF if you have one."],
  ["Paste the job ad", "The description you paste guides the AI suggestions."],
  ["Edit and download", "Refine a section in chat, pick one of four templates and save the PDF."],
]

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />

      <main>
        <section className="container mx-auto grid items-center gap-12 px-4 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <h1 className="text-[clamp(3.25rem,9vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
              <span className="misprint text-primary">Fit your resume</span> to the job.
            </h1>
            <p className="mt-6 max-w-md text-lg">
              For students and freshers: paste a job ad, add your projects and skills, and get a resume written toward
              that role.
            </p>
            <Button asChild size="lg" className="mt-8 h-14 px-8 text-lg">
              <Link href="/dashboard">
                Tailor my resume <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <figure className="relative">
            <div className="relative z-10 w-[85%] -rotate-2 bg-sun p-6 text-ink-deep sm:w-[70%]">
              <h2 className="text-2xl font-extrabold">Wanted: junior developer</h2>
              <p className="mt-3">
                You know <strong>React</strong>, can build <strong>REST APIs</strong> and like working in a{" "}
                <strong>team</strong>.
              </p>
            </div>
            <div className="halftone relative -mt-4 ml-auto w-[88%] rotate-1 bg-ink p-6 pt-10 text-white sm:w-[75%]">
              <p className="font-display text-2xl font-extrabold">Your name</p>
              <ul className="mt-3 space-y-3">
                <li>
                  Built a <mark className="bg-pink px-1 text-ink-deep">React</mark> dashboard for a college project
                </li>
                <li>
                  Wrote <mark className="bg-pink px-1 text-ink-deep">REST APIs</mark> for attendance records
                </li>
                <li>
                  Led a <mark className="bg-pink px-1 text-ink-deep">team</mark> of four at a hackathon
                </li>
              </ul>
            </div>
            <figcaption className="mt-4 text-right text-sm text-muted-foreground">
              An illustration, not a real job or person.
            </figcaption>
          </figure>
        </section>

        <section className="border-t-2">
          <div className="container mx-auto px-4 py-16 lg:py-24">
            <h2 className="text-4xl font-extrabold md:text-6xl">From blank page to PDF</h2>
            <ol className="mt-10 divide-y-2 border-y-2">
              {steps.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 py-6 md:grid-cols-[5rem_1fr_1.4fr]">
                  <span className="misprint font-display text-5xl font-extrabold text-primary">{i + 1}</span>
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <p className="col-start-2 max-w-prose md:col-start-3">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="halftone bg-ink text-white">
          <div className="container mx-auto flex flex-col items-start gap-8 px-4 py-16 lg:py-24">
            <h2 className="max-w-3xl text-4xl font-extrabold leading-none md:text-6xl">
              <span className="misprint">Got a job ad open in another tab?</span>
            </h2>
            <Button asChild size="lg" className="h-14 bg-sun px-8 text-lg text-ink-deep">
              <Link href="/dashboard">Tailor my resume</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="container mx-auto flex flex-wrap justify-between gap-2 px-4 py-6 text-sm">
        <span>ATScribe</span>
        <span>
          Made by{" "}
          <a
            href="https://koustavx08.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4"
          >
            Koustav Singh
          </a>
        </span>
      </footer>
    </div>
  )
}
