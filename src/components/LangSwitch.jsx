import { useLang } from '../i18n'
import { LANGS, localeLabel, localeName, localeTag } from '../i18n/locales'

/**
 * The language switcher: every language side by side, the current one filled.
 *
 * It stays visible at every width, including on phones where the nav links
 * are hidden — it is the only way to reach another language.
 *
 * The links are plain <a>, not router <Link>s, on purpose: changing language
 * is a change of document, and a full navigation is what gets the right
 * prerendered HTML, `lang` attribute and canonical. The hrefs are
 * document-relative — see src/i18n/locales.js → localeHref.
 */
export default function LangSwitch({ className = '' }) {
  const { t, lang, hrefTo } = useLang()
  if (LANGS.length < 2) return null

  return (
    <nav aria-label={t.switcher.aria} className={`inline-flex items-center rounded-full bg-band p-1 ${className}`}>
      {LANGS.map((l) => {
        const current = l === lang
        return (
          <a
            key={l}
            href={hrefTo(l)}
            lang={localeTag[l]}
            hrefLang={localeTag[l]}
            aria-label={`${localeLabel[l]}, ${localeName[l]}`}
            aria-current={current ? 'true' : undefined}
            className={`rounded-full px-3 py-1.5 font-sans text-[13px] font-semibold leading-none tracking-wide transition-colors duration-300 ${
              current ? 'bg-accent text-card' : 'text-ink-soft hover:text-accent'
            }`}
          >
            {localeLabel[l]}
          </a>
        )
      })}
    </nav>
  )
}
