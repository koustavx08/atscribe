import { test, expect } from "@playwright/test"

// Request-level checks: no browser, account or database needed

test("home page renders", async ({ request }) => {
  const response = await request.get("/")
  expect(response.ok()).toBeTruthy()
  expect(await response.text()).toContain("ATScribe")
})

test("health check responds", async ({ request }) => {
  const response = await request.get("/api/health")
  expect((await response.json()).status).toBe("ok")
})

const protectedRoutes = [
  ["get", "/api/resumes"],
  ["post", "/api/resumes"],
  ["get", "/api/resumes/abc"],
  ["post", "/api/resumes/live"],
  ["post", "/api/ats-agent"],
  ["post", "/api/chat-resume"],
  ["post", "/api/generate-resume"],
  ["post", "/api/linkedin-import"],
  ["post", "/api/refine-section"],
  ["post", "/api/upload-job-description"],
] as const

for (const [method, path] of protectedRoutes) {
  test(`${method.toUpperCase()} ${path} rejects signed-out callers`, async ({ request }) => {
    const response = await request[method](path)
    expect(response.status()).toBe(401)
  })
}
