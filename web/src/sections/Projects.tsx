import Carousel from '../components/Carousel'
import Section from '../components/Section'
import { useI18n } from '../i18n'

export default function Projects() {
  const { content } = useI18n()
  const { projects } = content
  return (
    <Section id="projects" title={projects.title}>
      <Carousel label={projects.title}>
        {projects.items.map((p) => (
          <article key={p.name} className="card project">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {p.links.length > 0 && (
              <p className="links">
                {p.links.map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </p>
            )}
          </article>
        ))}
      </Carousel>
    </Section>
  )
}
