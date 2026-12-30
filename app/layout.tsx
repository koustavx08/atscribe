import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque, Work_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const sans = Work_Sans({ subsets: ["latin"], variable: "--font-sans" })
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" })

export const metadata: Metadata = {
  title: "ATScribe - AI-Powered Resume Builder",
  description: "Create ATS-optimized resumes tailored to job descriptions using AI",
  keywords: ["resume builder", "ATS optimization", "AI resume", "job application", "career"],
  authors: [{ name: "Koustav Singh", url: "https://koustavx08.vercel.app" }],
  creator: "Koustav Singh",
  publisher: "ATScribe",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://atscribe-three.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://atscribe-three.vercel.app",
    title: "ATScribe - AI-Powered Resume Builder",
    description: "Create ATS-optimized resumes tailored to job descriptions using AI",
    siteName: "ATScribe",
  },
  twitter: {
    card: "summary_large_image",
    title: "ATScribe - AI-Powered Resume Builder",
    description: "Create ATS-optimized resumes tailored to job descriptions using AI",
    creator: "@koustavx08",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.svg", sizes: "16x16", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1a2f" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
        <body className={`${sans.variable} ${display.variable}`}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <Toaster />
          </ThemeProvider>
        </body>
      </html>
  )
}
