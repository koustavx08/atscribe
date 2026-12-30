/** @type {import('next').NextConfig} */
const nextConfig = {
  // The browser needs the Realtime URL; the sealing secret stays on the server
  env: {
    NEXT_PUBLIC_NEON_REALTIME_URL: process.env.NEON_REALTIME_URL,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
