// This site's own checks. Add one for every rule in CLAUDE.md that a change could break.
import { test, describe, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { site, loadPage, pageUrl, textOf, cssFiles, serveDist } from './lib.mjs'
import { site as siteInfo } from '../src/siteInfo.js'
import { DEFAULT_LANG, LANGS, localePath, localeTag, localeHref } from '../src/i18n/locales.js'

const pages = site.pages.map((p) => ({ ...p, ...loadPage(p.path) }))

describe('page: this site', () => {
  test('P01 no root-relative paths, which break under the github.io sub-path', () => {
    for (const { path, html } of pages) assert.doesNotMatch(html, /\s(?:href|src|srcset)="\/(?!\/)/, path)
  })

  test('P02 the languages list each other in hreflang', { skip: (!site.origin || LANGS.length < 2) && 'no domain yet, or one language' }, () => {
    const want = { ...Object.fromEntries(LANGS.map((l) => [localeTag[l], pageUrl(localePath[l])])), 'x-default': pageUrl('/') }
    for (const { path: p, document } of pages) {
      const got = Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')]))
      assert.deepEqual(got, want, p)
    }
  })

  test('P05 the phone and email from siteInfo.js are linked, and an empty one is not', () => {
    const want = [
      ['tel:', siteInfo.phone.replace(/[^\d+]/g, '')],
      ['mailto:', siteInfo.email],
    ]
    for (const { path: p, document } of pages) {
      for (const [scheme, value] of want) {
        const hrefs = new Set([...document.querySelectorAll(`a[href^="${scheme}"]`)].map((a) => a.getAttribute('href')))
        assert.deepEqual([...hrefs], value ? [scheme + value] : [], p)
      }
    }
  })

  test('P06 every font has its latin-ext half, or č ć š ž đ fall back', () => {
    const css = cssFiles().map((f) => readFileSync(f, 'utf8')).join('')
    const faces = [...css.matchAll(/@font-face\{[^}]*\}/g)].map((m) => m[0])
    const family = (f) => f.match(/font-family:([^;}]+)/)[1]
    assert.ok(faces.length > 0, 'no @font-face')
    const ext = new Set(faces.filter((f) => /latin-ext/.test(f)).map(family))
    assert.deepEqual(faces.map(family).filter((f) => !ext.has(f)), [])
  })

  test('P07 a launched site has a domain and no placeholder text', { skip: !siteInfo.launched && 'not launched yet' }, () => {
    assert.match(siteInfo.url, /^https:\/\/[^/]+\/$/, 'site.url in src/siteInfo.js')
    for (const { path: p, html } of pages) assert.doesNotMatch(html, /TODO|Site Template/, p)
  })
})

describe('page: this site in the browser', () => {
  let server
  let browser
  before(async () => {
    server = await serveDist()
    browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  })
  after(async () => {
    await browser?.close()
    await server?.close()
  })

  /** A fresh visitor. `outside` collects every request to another origin; all are blocked. */
  async function visit(urlPath, options = {}) {
    const context = await browser.newContext(options)
    const page = await context.newPage()
    const outside = []
    await page.route('**/*', (route) => {
      if (route.request().url().startsWith(server.origin)) return route.continue()
      outside.push(route.request().url())
      return route.abort()
    })
    await page.goto(server.origin + urlPath, { waitUntil: 'networkidle' })
    return { page, context, outside }
  }

  test('P03 nothing is loaded from another origin', async () => {
    for (const { path } of pages) {
      const { context, outside } = await visit(path)
      await context.close()
      assert.deepEqual(outside, [], path)
    }
  })

  test('P04 every page survives hydration under the github.io sub-path', async () => {
    for (const { path } of pages) {
      const context = await browser.newContext()
      const page = await context.newPage()
      const bad = []
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin !== server.origin) return route.abort()
        if (!url.pathname.startsWith(site.subPath)) { bad.push(url.pathname); return route.abort() }
        const response = await route.fetch({ url: server.origin + url.pathname.slice(site.subPath.length - 1) })
        if (!response.ok()) bad.push(url.pathname)
        return route.fulfill({ response })
      })
      await page.goto(server.origin + site.subPath + path.slice(1), { waitUntil: 'networkidle' })
      const h1 = await page.locator('h1').allTextContents()
      await context.close()
      assert.deepEqual(bad, [], `${path}: requests outside the sub-path, or missing`)
      assert.deepEqual(h1, [textOf(loadPage(path).document.querySelector('h1'))], `${path} was replaced on hydration`)
    }
  })

  test('P11 the switcher takes you to each other language and back, at phone width', { skip: LANGS.length < 2 && 'one language' }, async () => {
    for (const lang of LANGS.filter((l) => l !== DEFAULT_LANG)) {
      const { page, context } = await visit('/', { viewport: { width: 320, height: 800 } })
      const go = async (from, to) => {
        assert.equal(await page.locator(`header a[hreflang="${localeTag[to]}"]`).getAttribute('href'), localeHref(from, to))
        await Promise.all([
          page.waitForURL((u) => u.pathname === localePath[to]),
          page.locator(`header a[hreflang="${localeTag[to]}"]`).click(),
        ])
        assert.equal(await page.getAttribute('html', 'lang'), localeTag[to])
      }
      await go(DEFAULT_LANG, lang)
      await go(lang, DEFAULT_LANG)
      await context.close()
    }
  })
})
