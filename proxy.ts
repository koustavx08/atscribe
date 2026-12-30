import type { NextRequest } from "next/server"
import { getAuth } from "@/lib/auth/server"

// Signed-out visitors are sent to sign in; API routes check the session themselves
export default function proxy(request: NextRequest) {
  return getAuth().middleware({ loginUrl: "/auth/sign-in" })(request)
}

export const config = {
  matcher: ["/dashboard/:path*", "/resume/edit/:path*"],
}
