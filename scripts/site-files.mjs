// Writes dist/robots.txt and dist/sitemap.xml after the build, from
// src/siteInfo.js, so the site's address is typed in one place only.
// Before launch, or with no domain, the sitemap lists no pages.
import { writeFileSync } from 'node:fs'
import { site } from '../src/siteInfo.js'
import { DEFAULT_LANG, LANGS, localePath, localeTag } from '../src/i18n/locales.js'

const url = (lang) => site.url.replace(/\/$/, '') + localePath[lang]
const alternates = LANGS.length < 2 ? '' : [...LANGS.map((l) => [localeTag[l], l]), ['x-default', DEFAULT_LANG]]
  .map(([tag, l]) => `    <xhtml:link rel="alternate" hreflang="${tag}" href="${url(l)}" />\n`).join('')
const pages = site.launched && site.url ? LANGS : []

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map((l) => `  <url>\n    <loc>${url(l)}</loc>\n${alternates}  </url>\n`).join('')}</urlset>
`)

// Crawling stays allowed before launch: a crawler has to read the page to see its noindex.
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${new URL('sitemap.xml', site.url)}\n` : ''}`)
