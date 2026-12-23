import { site } from '../siteInfo'
import { useLang } from '../i18n'
import LangSwitch from './LangSwitch'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-ground">
      <div className="wrap py-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-ink-soft">
        <p>{site.name}</p>
        <LangSwitch />
        <a href="#home" className="underline underline-offset-4 hover:text-accent">{t.footer.backToTop}</a>
      </div>
    </footer>
  )
}
