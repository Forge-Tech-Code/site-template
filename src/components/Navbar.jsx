import { site } from '../siteInfo'
import { useLang } from '../i18n'
import LangSwitch from './LangSwitch'

/**
 * Fixed at the top. Below `md` the section links are hidden and the bar keeps
 * the name and the language switcher: the page is short, and the hero links to
 * the same places.
 */
export default function Navbar() {
  const { t } = useLang()
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-card/95 shadow-soft backdrop-blur">
      <div className="wrap flex min-h-16 items-center justify-between gap-4 py-2">
        <a href="#home" className="min-w-0 break-words font-display text-lg font-semibold">{site.name}</a>
        <nav aria-label={t.nav.label} className="hidden md:flex items-center gap-7">
          {['about', 'services', 'contact'].map((id) => (
            <a key={id} href={`#${id}`} className="text-[15px] text-ink-soft hover:text-accent transition-colors">{t.nav[id]}</a>
          ))}
        </nav>
        <LangSwitch className="shrink-0" />
      </div>
    </header>
  )
}
