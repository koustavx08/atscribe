# 🎯 ATScribe

AI-assisted resume builder for ATS-friendly resumes, built with Next.js.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Postgres](https://img.shields.io/badge/Postgres-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

**[Live demo](https://atscribe-three.vercel.app)**

## Features

- Multi-step resume builder; save, edit and delete resumes, with a dashboard that updates live
- PDF export with four templates (built-in fonts, Western European text)
- AI content generation, resume chat and section refinement through the Neon AI Gateway
- Import from a LinkedIn profile PDF
- Job description upload (text or PDF)

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Neon (Postgres with Drizzle, Auth, AI Gateway, Object Storage, Functions, Realtime), the Vercel AI SDK and `@react-pdf/renderer`.

## Getting started

You need Node.js 22 or later, pnpm and a Neon project. The AI Gateway needs a payment method and AI credits on the Neon account.

```bash
git clone https://github.com/koustavx08/atscribe.git
cd atscribe
pnpm install
npm i -g neon
neon link            # pick your project
neon deploy          # provisions neon.ts and writes .env.local
```

Add `NEON_AUTH_COOKIE_SECRET` (32+ random characters) to `.env.local`, then create the tables and start:

```bash
pnpm db:migrate
pnpm dev
```

Open <http://localhost:3000>. See `.env.example` for the variables. A `DATABASE_URL` already set in your shell or system overrides `.env.local`.

Model names are set in `lib/config/ai.ts`. After changing `lib/db/schema.ts`, run `pnpm db:generate` and `pnpm db:migrate`.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm exec next start` | Production build and server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm test` | Playwright request tests (need `.env.local`, no account) |

Set `PLAYWRIGHT_TEST_BASE_URL` to run the tests against a deployed site.

## API

All routes except `/api/health` and `/api/auth/*` require a signed-in user.

| Route | Purpose |
|-------|---------|
| `GET`, `POST /api/resumes` | List and create resumes |
| `GET`, `PUT`, `DELETE /api/resumes/:id` | Read, update and delete |
| `POST /api/resumes/live` | Sealed live query for the dashboard |
| `POST /api/generate-resume` | Tailored summary, bullets and skills |
| `POST /api/chat-resume` | Resume chat |
| `POST /api/refine-section` | Rewrite one section |
| `POST /api/ats-agent` | Summary and bullets for a job |
| `POST /api/linkedin-import` | Read a LinkedIn PDF |
| `POST /api/upload-job-description` | Read a job description |

AI requests are limited to 30 per user per hour.

## Deployment

Import the repository into Vercel and add the variables from `.env.example`, using the values for the branch you deploy. Run `neon deploy` and `pnpm db:migrate` against that branch first, and add the site's origin with `neon neon-auth domain add https://your-site`.

`functions/cleanup.ts` is a Neon Function that removes expired rate limit rows daily.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

Made by [Koustav Singh](https://koustavx08.vercel.app)
