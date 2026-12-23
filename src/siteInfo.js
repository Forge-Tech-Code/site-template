// LANGUAGE-INDEPENDENT FACTS ONLY. Anything that reads differently in two
// languages lives in src/i18n/. Empty fields are not rendered.
export const site = {
  name: 'Site Template',

  // The full address with a trailing slash, e.g. 'https://example.com/', or ''
  // until a domain is bought. The canonical, Open Graph, JSON-LD, sitemap.xml
  // and robots.txt all come from this line.
  url: '',

  // false: every page is noindex and stays out of the sitemap.
  // true needs a url and no TODO left on the page; tests/page.test.mjs checks.
  launched: false,

  phone: '', // as people read it, e.g. '+385 91 234 5678'
  email: '',
  street: '',
  town: '',
  country: '', // two letters, e.g. 'HR'

  // Full URLs. `google` is the Maps share link.
  instagram: '',
  facebook: '',
  google: '',
}
