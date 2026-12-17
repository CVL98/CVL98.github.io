// The shape every language file must follow. If a field is missing in sv.ts or en.ts,
// TypeScript reports an error, so the two languages can never drift apart.

export type Lang = 'sv' | 'en'

export type SectionId =
  | 'about'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'contact'

export interface LinkItem {
  label: string
  url: string
}

export interface Content {
  meta: { title: string; description: string }

  ui: {
    brand: string
    skipToContent: string
    switchLanguageLabel: string // accessible label for the toggle button
    switchLanguageShort: string // text shown on the button, e.g. "EN"
    nav: Record<SectionId, string>
    footer: string
    carousel: {
      previous: string
      next: string
      goTo: string // use {n} as placeholder
      slideOf: string // use {n} and {total} as placeholders
    }
    kudos: {
      button: string
      given: string
      count: string // use {count} as placeholder
      countOne: string // used when the count is exactly 1
    }
  }

  hero: { greeting: string; name: string; role: string; tagline: string; photoAlt: string }

  about: { title: string; paragraphs: string[]; facts: { label: string; value: string }[] }

  experience: {
    title: string
    items: {
      role: string
      company: string
      period: string
      location: string
      bullets: string[]
    }[]
  }

  education: {
    title: string
    items: { degree: string; school: string; period: string; description: string }[]
  }

  skills: {
    title: string
    groups: { name: string; items: string[] }[]
  }

  projects: {
    title: string
    items: { name: string; description: string; tags: string[]; links: LinkItem[] }[]
  }

  contact: {
    title: string
    intro: string
    email: string
    links: LinkItem[]
  }
}
