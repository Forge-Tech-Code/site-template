import { createContext, useContext, useMemo } from 'react'
import en from './en'
import hr from './hr'
import { DEFAULT_LANG, LANGS, assetPrefix, localeHref } from './locales'
import { asset as rawAsset, responsivePhoto as rawResponsivePhoto } from '../images'

const dictionaries = { en, hr }

// Lists that clients write separately in each language and that need not have
// the same length. Only arrays of strings, rendered with .map(), belong here.
const FREE_LENGTH = ['.about.paragraphs']

/**
 * Every dictionary must have the same shape. A missing key is not a visible
 * error — React renders `undefined` as nothing — so a typo would ship a page
 * with a silently empty heading. This runs while the build prerenders the
 * page, so a mismatch fails `npm run build` and names the key. It is dead code
 * in the client bundle.
 */
function assertSameShape(a, b, lang, path = '') {
  const kind = (x) => (Array.isArray(x) ? 'array' : x === null ? 'null' : typeof x)
  const fail = (what) => { throw new Error(`i18n: ${lang}.js${path || ' (root)'} ${what} (compared with ${DEFAULT_LANG}.js)`) }
  if (kind(a) !== kind(b)) fail(`is ${kind(b)}, expected ${kind(a)}`)
  if (FREE_LENGTH.includes(path)) {
    if (![...a, ...b].every((x) => typeof x === 'string')) fail('may differ in length, so it must hold strings only')
    return
  }
  if (kind(a) !== 'object' && kind(a) !== 'array') return
  const missing = Object.keys(a).filter((k) => !(k in b))
  const extra = Object.keys(b).filter((k) => !(k in a))
  if (missing.length) fail(`is missing ${missing.join(', ')}`)
  if (extra.length) fail(`has unknown ${extra.join(', ')}`)
  Object.keys(a).forEach((k) => assertSameShape(a[k], b[k], lang, `${path}.${k}`))
}

if (import.meta.env.DEV || import.meta.env.SSR) {
  LANGS.forEach((lang) => assertSameShape(dictionaries[DEFAULT_LANG], dictionaries[lang], lang))
}

const LangContext = createContext(null)

/**
 * Wraps one prerendered page. The language comes from the ROUTE, not from
 * state: each language is its own static HTML file, so nothing can differ
 * between the prerendered markup and the first client render.
 */
export function LangProvider({ lang, children }) {
  const value = useMemo(() => {
    const prefix = assetPrefix(lang)
    return {
      lang,
      t: dictionaries[lang],
      /** Document-relative href to this same page in another language. */
      hrefTo: (to) => localeHref(lang, to),
      /** public/ asset URLs, corrected for how deep this page sits. See src/images.js. */
      asset: (path) => rawAsset(path, prefix),
      responsivePhoto: (name, widths) => rawResponsivePhoto(name, widths, prefix),
    }
  }, [lang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

/** `const { t, lang } = useLang()` — the dictionary for the current page. */
export function useLang() {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang() used outside <LangProvider>')
  return value
}
