import { Pool } from "pg"

// DATABASE_URL is injected by Neon
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 })

// Removes expired rate limit windows. Safe for anyone to call: it only deletes
// rows that no longer count.
export default {
  async fetch(): Promise<Response> {
    const { rowCount } = await pool.query("DELETE FROM rate_limits WHERE expires_at < now()")
    return Response.json({ deleted: rowCount })
  },
}
