import type { Content, Lang, SectionId } from './types'
import { sv } from './sv'
import { en } from './en'

export const DEFAULT_LANG: Lang = 'sv'

export const contentByLang: Record<Lang, Content> = { sv, en }

// Order of the sections on the page and in the nav. Add a new section id here
// (and to SectionId + a component) to extend the site.
export const SECTION_ORDER: SectionId[] = [
  'about',
  'experience',
  'education',
  'skills',
  'projects',
  'contact',
]

export type { Content, Lang, SectionId }
