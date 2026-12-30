import { auth } from "@/lib/auth/server"

// Signed-out visitors are sent to sign in; API routes check the session themselves
export default auth.middleware({ loginUrl: "/auth/sign-in" })

export const config = {
  matcher: ["/dashboard/:path*", "/resume/edit/:path*"],
}
