import { createNeonAuth } from "@neon/auth/next/server"

// Created on first use: `next build` imports route modules, and createNeonAuth
// throws when its env vars are missing
let instance: ReturnType<typeof createNeonAuth> | undefined

export function getAuth() {
  return (instance ??= createNeonAuth({
    baseUrl: process.env.NEON_AUTH_BASE_URL!,
    cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
  }))
}

export async function getUserId() {
  const { data } = await getAuth().getSession()
  return data?.user?.id ?? null
}
