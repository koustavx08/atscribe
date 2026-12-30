import { getAuth } from "@/lib/auth/server"

type Handler = ReturnType<ReturnType<typeof getAuth>["handler"]>["GET"]

const forward =
  (method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"): Handler =>
  (request, context) =>
    getAuth().handler()[method](request, context)

export const GET = forward("GET")
export const POST = forward("POST")
export const PUT = forward("PUT")
export const PATCH = forward("PATCH")
export const DELETE = forward("DELETE")
