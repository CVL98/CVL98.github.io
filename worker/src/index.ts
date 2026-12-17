export interface Env {
  DB: D1Database
  ALLOWED_ORIGINS: string
}

type Handler = (req: Request, env: Env) => Promise<Response>

// ---- Routes: add new endpoints here -------------------------------------
const routes: Record<string, Partial<Record<string, Handler>>> = {
  '/api/health': {
    GET: async () => json({ ok: true }),
  },
  '/api/kudos': {
    GET: async (_req, env) => {
      const row = await env.DB.prepare('SELECT value FROM counters WHERE name = ?')
        .bind('kudos')
        .first<{ value: number }>()
      return json({ count: row?.value ?? 0 })
    },
    POST: async (req, env) => {
      if (isRateLimited(req)) return json({ error: 'Too many requests' }, 429)
      const row = await env.DB.prepare(
        `INSERT INTO counters (name, value) VALUES ('kudos', 1)
         ON CONFLICT(name) DO UPDATE SET value = value + 1
         RETURNING value`,
      ).first<{ value: number }>()
      return json({ count: row?.value ?? 0 })
    },
  },
}

// ---- Entry point ---------------------------------------------------------
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const origin = req.headers.get('Origin')
    const allowed = parseOrigins(env.ALLOWED_ORIGINS)
    const originOk = origin !== null && allowed.includes(origin)

    // Browsers send an Origin header on cross-origin calls. Reject unknown ones outright.
    if (origin !== null && !originOk) return json({ error: 'Origin not allowed' }, 403)

    if (req.method === 'OPTIONS') {
      return withCors(new Response(null, { status: 204 }), origin, originOk)
    }

    const { pathname } = new URL(req.url)
    const methods = routes[pathname]
    if (!methods) return withCors(json({ error: 'Not found' }, 404), origin, originOk)

    const handler = methods[req.method]
    if (!handler) return withCors(json({ error: 'Method not allowed' }, 405), origin, originOk)

    try {
      return withCors(await handler(req, env), origin, originOk)
    } catch (err) {
      console.error(err)
      return withCors(json({ error: 'Internal error' }, 500), origin, originOk)
    }
  },
} satisfies ExportedHandler<Env>

// ---- Helpers -------------------------------------------------------------
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

function parseOrigins(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function withCors(res: Response, origin: string | null, originOk: boolean): Response {
  if (origin && originOk) {
    res.headers.set('Access-Control-Allow-Origin', origin)
    res.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.headers.set('Access-Control-Allow-Headers', 'Content-Type')
    res.headers.set('Access-Control-Max-Age', '86400')
    res.headers.append('Vary', 'Origin')
  }
  return res
}

// Best-effort rate limit: 10 writes/minute per client, kept in memory only and
// per Worker instance. Fine for a demo; for real abuse protection use Cloudflare's
// rate limiting rules. The client address is never stored in the database.
const hits = new Map<string, { count: number; resetAt: number }>()
function isRateLimited(req: Request): boolean {
  const key = req.headers.get('CF-Connecting-IP') ?? 'local'
  const now = Date.now()
  const entry = hits.get(key)
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + 60_000 })
    return false
  }
  entry.count += 1
  return entry.count > 10
}
