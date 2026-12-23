import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base. The preview is served from a sub-path
  // (forge-tech-code.github.io/site-template/), where an absolute '/asset' path
  // 404s, and the live site from a domain root. One relative build serves both,
  // so do not "tidy" it to '/'.
  base: './',

  ssgOptions: {
    // 'nested' writes dist/hr/index.html rather than dist/hr.html, so the
    // Croatian page answers on the directory URL /hr/ with a trailing slash.
    dirStyle: 'nested',

    /**
     * REPAIR THE RELATIVE ASSET PATHS ON ANY PAGE BELOW THE ROOT.
     *
     * `base: './'` makes Vite emit document-relative URLs — './assets/app.js',
     * './fonts/…', './favicon.svg'. That is correct for dist/index.html and
     * wrong for dist/hr/index.html, where './assets/app.js' resolves to
     * /hr/assets/app.js and 404s. vite-react-ssg writes the same template to
     * both depths and does not rewrite them.
     *
     * So: for every page one or more directories down, walk the prefix back
     * up. Only href/src attribute values that literally start './' are
     * touched. The mirror of this for assets OUR code references out of
     * public/ is assetPrefix() in src/i18n/locales.js.
     */
    onPageRendered(route, html) {
      // The <Head> tags are injected at the top of <head>, pushing <meta charset>
      // past the first 1024 bytes the HTML spec requires it in. Move it back up.
      html = html.replace(/\s*<meta charset="UTF-8"\s*\/?>/i, '')
        .replace(/<head>/i, '<head><meta charset="UTF-8">')
      const depth = route.split('/').filter(Boolean).length
      if (depth === 0) return html
      const prefix = '../'.repeat(depth)
      return html.replace(/(\s(?:href|src)=")\.\//g, `$1${prefix}`)
    },
  },
})
