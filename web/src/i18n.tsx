import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { contentByLang, DEFAULT_LANG, type Content, type Lang } from './content'

interface I18nValue {
  lang: Lang
  content: Content
  toggleLang: () => void
}

const STORAGE_KEY = 'lang'
const I18nContext = createContext<I18nValue | null>(null)

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'sv' || saved === 'en') return saved
  } catch {
    /* storage unavailable: fall back to default */
  }
  return DEFAULT_LANG // Swedish by default, regardless of browser language
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang)
  const content = contentByLang[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.meta.description)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang, content])

  const value = useMemo<I18nValue>(
    () => ({ lang, content, toggleLang: () => setLang((l) => (l === 'sv' ? 'en' : 'sv')) }),
    [lang, content],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
