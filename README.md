# 🎯 ATScribe

AI-assisted resume builder for ATS-friendly resumes, built with Next.js.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

**[Live demo](https://atscribe.vercel.app)**

## Features

- Multi-step resume builder; save, edit and delete resumes
- PDF export with four templates (built-in fonts, Western European text)
- AI content generation, resume chat and section refinement with Google Gemini
- Import from a LinkedIn profile PDF
- Job description upload (text or PDF)

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Clerk, MongoDB with Mongoose, the Vercel AI SDK and `@react-pdf/renderer`.

## Getting started

You need Node.js 22 or later, pnpm, a MongoDB database, a Clerk application and a Google AI API key.

```bash
git clone https://github.com/koustavx08/atscribe.git
cd atscribe
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev
```

Open <http://localhost:3000>.

| Variable | Purpose |
|----------|---------|
| `MONGODB_URI` | MongoDB connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `CLERK_WEBHOOK_SECRET` | Verifies the Clerk user webhook |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google Gemini access |

Model names are set in `lib/config/ai.ts`.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm exec next start` | Production build and server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm test` | Playwright request tests (no account or database needed) |

Set `PLAYWRIGHT_TEST_BASE_URL` to run the tests against a deployed site.

## API

All routes except `/api/health` and the signed Clerk webhook require a signed-in user.

| Route | Purpose |
|-------|---------|
| `GET`, `POST /api/resumes` | List and create resumes |
| `GET`, `PUT`, `DELETE /api/resumes/:id` | Read, update and delete |
| `POST /api/generate-resume` | Tailored summary, bullets and skills |
| `POST /api/chat-resume` | Resume chat |
| `POST /api/refine-section` | Rewrite one section |
| `POST /api/ats-agent` | Summary and bullets for a job |
| `POST /api/linkedin-import` | Read a LinkedIn PDF |
| `POST /api/upload-job-description` | Read a job description |

AI requests are limited to 30 per user per hour.

## Deployment

Import the repository into Vercel, add the environment variables and point a Clerk webhook (`user.created`, `user.updated`, `user.deleted`) at `/api/webhooks/clerk`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

Made by [Koustav Singh](https://koustavx08.vercel.app)
