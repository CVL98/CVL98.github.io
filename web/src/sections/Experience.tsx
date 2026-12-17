import Section from '../components/Section'
import { useI18n } from '../i18n'

export default function Experience() {
  const { content } = useI18n()
  const { experience } = content
  return (
    <Section id="experience" title={experience.title}>
      <ol className="timeline">
        {experience.items.map((item, i) => (
          <li key={i} className="card">
            <div className="card-head">
              <h3>
                {item.role} <span className="muted">@ {item.company}</span>
              </h3>
              <p className="meta">
                {item.period} · {item.location}
              </p>
            </div>
            <ul className="bullets">
              {item.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
