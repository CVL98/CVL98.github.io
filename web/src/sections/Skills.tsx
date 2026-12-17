import Section from '../components/Section'
import { useI18n } from '../i18n'

export default function Skills() {
  const { content } = useI18n()
  const { skills } = content
  return (
    <Section id="skills" title={skills.title}>
      <div className="skill-groups">
        {skills.groups.map((g) => (
          <div key={g.name} className="card">
            <h3 className="group-name">{g.name}</h3>
            <ul className="tags">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
