/** @type {import('next').NextConfig} */
const nextConfig = {
  // The browser needs the Realtime URL; the sealing secret stays on the server
  env: {
    NEXT_PUBLIC_NEON_REALTIME_URL: process.env.NEON_REALTIME_URL,
  },
  // The old Vercel project still builds from main; send its visitors to the primary site
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "atscribe.vercel.app" }],
        destination: "https://atscribe-three.vercel.app/:path*",
        permanent: false,
      },
    ]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
