import { useI18n } from '../i18n'
import photo from '../assets/profile.jpg'

export default function Hero() {
  const { content } = useI18n()
  const { hero } = content

  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="hero-text">
        <p className="hero-greeting">
          <span className="prompt" aria-hidden="true">
            $
          </span>{' '}
          {hero.greeting}
        </p>
        <h1 id="hero-name">{hero.name}</h1>
        <p className="hero-role">
          {hero.role}
          <span className="cursor" aria-hidden="true" />
        </p>
        <p className="hero-tagline">{hero.tagline}</p>
      </div>
      <img
        className="hero-photo"
        src={photo}
        alt={hero.photoAlt}
        width={582}
        height={703}
        decoding="async"
      />
    </section>
  )
}
