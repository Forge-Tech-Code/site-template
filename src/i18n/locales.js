/**
 * The locale table. Plain JS with no JSX and no imports, so the tests and
 * scripts/site-files.mjs can read it too.
 *
 * The first language in LANGS is the root ('/') and x-default. Every other one
 * lives one directory down.
 */
export const LANGS = ['en', 'hr']
export const DEFAULT_LANG = LANGS[0]

/** The URL each locale answers on. Trailing slash: these are directories. */
export const localePath = Object.fromEntries(LANGS.map((l, i) => [l, i === 0 ? '/' : `/${l}/`]))

/** What the switcher calls each language. */
export const localeLabel = { en: 'EN', hr: 'HR', de: 'DE' }

/** The language's own name, for the switcher's accessible label. */
export const localeName = { en: 'English', hr: 'Hrvatski', de: 'Deutsch' }

/** The `lang` attribute and the Open Graph locale for each. */
export const localeTag = { en: 'en', hr: 'hr', de: 'de' }
export const localeOgTag = { en: 'en_GB', hr: 'hr_HR', de: 'de_DE' }

/** How many directories deep a locale's index.html sits: 0 at the root, 1 for /hr/. */
export function localeDepth(lang) {
  return localePath[lang].split('/').filter(Boolean).length
}

/**
 * The document-relative prefix that reaches dist/ from inside a locale's
 * page: './' from the root, '../' from /hr/.
 *
 * vite.config.js sets `base: './'`, so everything is document-relative, and a
 * './images/x' inside /hr/index.html resolves to /hr/images/x, which does not
 * exist. Asset refs Vite writes are corrected by the `onPageRendered` hook in
 * vite.config.js; the ones OUR code writes (via src/images.js) use this.
 */
export function assetPrefix(lang) {
  const depth = localeDepth(lang)
  return depth === 0 ? './' : '../'.repeat(depth)
}

/**
 * A DOCUMENT-RELATIVE href from one locale's page to another's. Never a
 * root-relative '/hr/': on the github.io preview a leading slash escapes the
 * sub-path.
 *
 *   en → hr   './hr/'      hr → en   '../'      en → en   './'
 */
export function localeHref(from, to) {
  const up = '../'.repeat(localeDepth(from)) || './'
  const down = localePath[to].replace(/^\//, '')
  return `${up}${down}`
}
