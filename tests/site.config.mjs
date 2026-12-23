// What the shared tests (general / browser) need to know about this site.
// The address, the languages and whether it has launched come from src/.
import { LANGS, localePath, localeTag } from '../src/i18n/locales.js'
import { site as siteInfo } from '../src/siteInfo.js'

export const site = {
  origin: siteInfo.url.replace(/\/$/, ''),
  // The github.io project-pages path, which the same build must also work under.
  subPath: '/site-template/',
  // The domain is set in the repo's Pages settings; an Actions deploy ignores a CNAME file.
  cname: false,
  pages: LANGS.map((lang) => ({ path: localePath[lang], lang: localeTag[lang], indexable: siteInfo.launched, minText: 300 })),
  notFoundPage: true,
}
