import { useEffect, useState } from 'react'
import { apiEnabled, getKudos, giveKudos } from '../api/client'
import { useI18n } from '../i18n'

const GIVEN_KEY = 'kudos-given'

/**
 * Example of a backend-powered feature: a counter stored in Cloudflare D1.
 * Copy this pattern (api/client.ts -> component -> worker route) for new features.
 * Renders nothing if the API is not configured or unreachable.
 */
export default function Kudos() {
  const { content } = useI18n()
  const t = content.ui.kudos
  const [count, setCount] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  const [given, setGiven] = useState(() => {
    try {
      return localStorage.getItem(GIVEN_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!apiEnabled) return
    let cancelled = false
    getKudos()
      .then((r) => !cancelled && setCount(r.count))
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [])

  if (!apiEnabled || failed || count === null) return null

  async function onClick() {
    try {
      const r = await giveKudos()
      setCount(r.count)
      setGiven(true)
      try {
        localStorage.setItem(GIVEN_KEY, '1')
      } catch {
        /* ignore */
      }
    } catch {
      setFailed(true)
    }
  }

  return (
    <div className="kudos">
      <button type="button" className="btn" onClick={onClick} disabled={given}>
        {given ? t.given : t.button}
      </button>
      <span className="kudos-count" aria-live="polite">
        {count === 1 ? t.countOne : t.count.replace('{count}', String(count))}
      </span>
    </div>
  )
}
