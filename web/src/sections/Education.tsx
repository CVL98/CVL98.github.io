import Section from '../components/Section'
import { useI18n } from '../i18n'

export default function Education() {
  const { content } = useI18n()
  const { education } = content
  return (
    <Section id="education" title={education.title}>
      <ol className="timeline">
        {education.items.map((item, i) => (
          <li key={i} className="card">
            <div className="card-head">
              <h3>
                {item.degree} <span className="muted">@ {item.school}</span>
              </h3>
              <p className="meta">{item.period}</p>
            </div>
            {item.description && <p>{item.description}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}
