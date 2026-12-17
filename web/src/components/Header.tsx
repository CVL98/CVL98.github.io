import { SECTION_ORDER } from '../content'
import { useI18n } from '../i18n'

export default function Header() {
  const { content, toggleLang } = useI18n()
  const { ui } = content

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top">
          <span className="prompt" aria-hidden="true">
            &gt;
          </span>{' '}
          {ui.brand}
        </a>
        <button
          type="button"
          className="lang-toggle"
          onClick={toggleLang}
          aria-label={ui.switchLanguageLabel}
        >
          {ui.switchLanguageShort}
        </button>
        <nav className="nav" aria-label="Sections">
          <ul>
            {SECTION_ORDER.map((id) => (
              <li key={id}>
                <a href={`#${id}`}>{ui.nav[id]}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
