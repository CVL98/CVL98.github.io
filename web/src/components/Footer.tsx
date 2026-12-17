import { useI18n } from '../i18n'

export default function Footer() {
  const { content } = useI18n()
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {content.hero.name} · {content.ui.footer}
        </p>
      </div>
    </footer>
  )
}
