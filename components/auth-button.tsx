"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth/client"
import { LogIn, LogOut } from "lucide-react"

export function AuthButton() {
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return (
      <Button variant="ghost" size="sm" disabled>
        Loading...
      </Button>
    )
  }

  if (!session?.user) {
    return (
      <Button size="sm" asChild>
        <Link href="/auth/sign-in">
          <LogIn className="h-4 w-4 mr-2" />
          Sign In
        </Link>
      </Button>
    )
  }

  const signOut = async () => {
    await authClient.signOut()
    window.location.assign("/")
  }

  return (
    <div className="flex items-center space-x-2">
      <span className="hidden text-sm text-muted-foreground sm:inline">{session.user.email}</span>
      <Button variant="ghost" size="sm" onClick={signOut}>
        <LogOut className="h-4 w-4 mr-2" />
        Sign Out
      </Button>
    </div>
  )
}
