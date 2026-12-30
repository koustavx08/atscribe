"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth/client"

export default function SignInPage() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setError("")

    const form = new FormData(event.currentTarget)
    const email = String(form.get("email"))
    const password = String(form.get("password"))
    const { error } = isSignUp
      ? await authClient.signUp.email({ email, password, name: String(form.get("name")) })
      : await authClient.signIn.email({ email, password })

    if (error) {
      setError(error.message || "Something went wrong. Please try again.")
      setPending(false)
      return
    }
    // A full load so every part of the page sees the new session
    window.location.assign("/dashboard")
  }

  const continueWithGoogle = async () => {
    setPending(true)
    setError("")

    // Absolute, so the auth service returns to this site and not to itself
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/dashboard`,
    })
    if (error) {
      setError(error.message || "Could not start Google sign-in. Please try again.")
      setPending(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>{isSignUp ? "Create your account" : "Sign in to ATScribe"}</CardTitle>
          <CardDescription>
            <Link href="/" className="underline">
              Back to home
            </Link>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={submit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" autoComplete="name" required />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                minLength={8}
                required
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? "Please wait..." : isSignUp ? "Sign up" : "Sign in"}
            </Button>
          </form>
          <Button
            variant="outline"
            className="w-full"
            onClick={continueWithGoogle}
            disabled={pending}
          >
            Continue with Google
          </Button>
          <Button
            variant="link"
            className="w-full"
            onClick={() => {
              setIsSignUp(!isSignUp)
              setError("")
            }}
          >
            {isSignUp ? "Already have an account? Sign in" : "New here? Create an account"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
