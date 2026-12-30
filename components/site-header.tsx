import Link from "next/link"
import { AuthButton } from "@/components/auth-button"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader({ href = "/" }: { href?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b-2 bg-background">
      <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3">
        <Link href={href} className="font-display text-2xl font-extrabold tracking-tight">
          <span className="misprint">ATScribe</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <AuthButton />
        </div>
      </div>
    </header>
  )
}
