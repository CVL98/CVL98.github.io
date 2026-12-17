import Section from '../components/Section'
import Kudos from '../components/Kudos'
import { useI18n } from '../i18n'

export default function Contact() {
  const { content } = useI18n()
  const { contact } = content
  return (
    <Section id="contact" title={contact.title}>
      <p className="prose">{contact.intro}</p>
      <ul className="contact-links">
        <li>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        {contact.links.map((l) => (
          <li key={l.label}>
            <a href={l.url} target="_blank" rel="noopener noreferrer">
              {l.label} ↗
            </a>
          </li>
        ))}
      </ul>
      <Kudos />
    </Section>
  )
}
