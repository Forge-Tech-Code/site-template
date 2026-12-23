import { Head } from 'vite-react-ssg'
import { site } from '../siteInfo'
import { useLang } from '../i18n'
import { socials } from './SocialLinks'
import { DEFAULT_LANG, LANGS, localePath, localeTag, localeOgTag } from '../i18n/locales'

const origin = site.url.replace(/\/$/, '')
const localeUrl = (lang) => `${origin}${localePath[lang]}`

/**
 * Everything in <head> that differs between languages. index.html keeps only
 * what is identical on all of them.
 *
 * Tags that need a full address are left out until site.url is set.
 *
 * The JSON-LD says ONLY what siteInfo.js holds. Change `Organization` to the
 * closest schema.org type once the business is known. Never add a rating,
 * review, price or opening hours the client has not supplied.
 */
export default function Seo() {
  const { lang, t } = useLang()
  const image = `${origin}/og.jpg`

  // JSON.stringify drops the undefined ones.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}#website`,
        url: site.url || undefined,
        name: site.name,
        publisher: { '@id': `${site.url}#organization` },
        inLanguage: LANGS.map((l) => localeTag[l]),
      },
      {
        '@type': 'Organization',
        '@id': `${site.url}#organization`,
        name: site.name,
        url: site.url || undefined,
        logo: origin ? `${origin}/icon-512.png` : undefined,
        description: t.meta.description,
        email: site.email || undefined,
        telephone: site.phone.replace(/\s/g, '') || undefined,
        address: site.town ? {
          '@type': 'PostalAddress',
          streetAddress: site.street || undefined,
          addressLocality: site.town,
          addressCountry: site.country || undefined,
        } : undefined,
        sameAs: socials.length ? socials.map((s) => s.href) : undefined,
      },
    ],
  }

  return (
    <Head>
      <html lang={localeTag[lang]} />

      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      {!site.launched && <meta name="robots" content="noindex" />}

      {origin && <link rel="canonical" href={localeUrl(lang)} />}
      {/* Reciprocal hreflang: every page lists every language INCLUDING
          itself, plus x-default on the root locale. */}
      {origin && LANGS.length > 1 && LANGS.map((l) => (
        <link key={l} rel="alternate" hrefLang={localeTag[l]} href={localeUrl(l)} />
      ))}
      {origin && LANGS.length > 1 && <link rel="alternate" hrefLang="x-default" href={localeUrl(DEFAULT_LANG)} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={t.meta.title} />
      <meta property="og:description" content={t.meta.description} />
      <meta property="og:locale" content={localeOgTag[lang]} />
      {LANGS.filter((l) => l !== lang).map((l) => (
        <meta key={l} property="og:locale:alternate" content={localeOgTag[l]} />
      ))}
      {origin && <meta property="og:url" content={localeUrl(lang)} />}
      {origin && <meta property="og:image" content={image} />}
      {origin && <meta property="og:image:width" content="1200" />}
      {origin && <meta property="og:image:height" content="630" />}
      {origin && <meta property="og:image:alt" content={site.name} />}
      <meta name="twitter:card" content="summary_large_image" />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Head>
  )
}
