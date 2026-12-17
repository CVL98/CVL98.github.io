// Tiny typed client for the Cloudflare Worker backend (see /worker).
// Add one function per endpoint; components never call fetch directly.

const base = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '')

/** False when no API URL is configured: backend-powered widgets should hide themselves. */
export const apiEnabled = Boolean(base)

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!base) throw new Error('API not configured')
  const res = await fetch(`${base}${path}`, init)
  if (!res.ok) throw new Error(`API ${res.status}`)
  return (await res.json()) as T
}

export interface KudosResponse {
  count: number
}

export const getKudos = () => request<KudosResponse>('/api/kudos')
export const giveKudos = () => request<KudosResponse>('/api/kudos', { method: 'POST' })
