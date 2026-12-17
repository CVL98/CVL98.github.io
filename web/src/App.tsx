import type { ComponentType } from 'react'
import { SECTION_ORDER, type SectionId } from './content'
import { useI18n } from './i18n'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import About from './sections/About'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

// Register a new section here, then add its id to SECTION_ORDER in content/index.ts.
const SECTION_COMPONENTS: Record<SectionId, ComponentType> = {
  about: About,
  experience: Experience,
  education: Education,
  skills: Skills,
  projects: Projects,
  contact: Contact,
}

export default function App() {
  const { content } = useI18n()
  return (
    <>
      <a className="skip-link" href="#main">
        {content.ui.skipToContent}
      </a>
      <Header />
      <main id="main" className="container">
        <Hero />
        {SECTION_ORDER.map((id) => {
          const Section = SECTION_COMPONENTS[id]
          return <Section key={id} />
        })}
      </main>
      <Footer />
    </>
  )
}
