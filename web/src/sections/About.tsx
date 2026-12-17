import Section from '../components/Section'
import { useI18n } from '../i18n'

export default function About() {
  const { content } = useI18n()
  const { about } = content
  return (
    <Section id="about" title={about.title}>
      <div className="about-grid">
        <div className="prose">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="facts">
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
