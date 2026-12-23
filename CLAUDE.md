# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The one-page static site for **Site Template**. No backend and no analytics.

**This repo is public.** No prices we charge, client status or private notes in it.

## Commands

```bash
source ~/.nvm/nvm.sh   # a non-interactive shell can otherwise find an older Node
npm run dev
npm run build && npm test   # the gate; CI runs it on every push
```

The tests read the built `dist/`, so build first. Locally, `CHROMIUM_PATH=/usr/bin/google-chrome npm test` skips the
Playwright browser download. When a test fails, fix the page, not the test, unless the rule itself changed.

- `tests/general.test.mjs`, `browser.test.mjs` and `lib.mjs` are identical in all Forge-Tech sites. Do not edit them for one site.
- `tests/page.test.mjs` holds this site's own rules, and `tests/site.config.mjs` its settings.

## Layout

React 19, Vite 8, `vite-react-ssg`, Tailwind 3. react-router-dom is only the list of pages to build. It stays on 6
because `vite-react-ssg` accepts nothing newer; Tailwind stays on 3 because 4 changes the layout.

```
src/siteInfo.js        facts that are the same in every language: name, contact details, domain, launched
src/i18n/locales.js    the languages; the first in LANGS is the root and x-default
src/i18n/<lang>.js     every user-visible string
src/App.jsx            the page and its section order
src/components/Seo.jsx everything in <head> that differs per language
scripts/site-files.mjs writes robots.txt and sitemap.xml after the build
```

## Rules

- **Don't invent.** Use only what the client sends. Leave out a section with no real content. When the client writes a
  language themselves, use their words; mark our translations as drafts until they approve them.
- **No text in a component.** Add it to every dictionary under the same key; the build fails if they differ.
- **The language comes from the URL**, never from state or `localStorage`.
- **Never write a root-relative path** such as `/hr/` or `/images/x`: it breaks on the github.io preview. Use `asset()`,
  `responsivePhoto()` and `hrefTo()` from `useLang()`. `public/404.html` is the one exception.
- **No requests to other sites.** Fonts are self-hosted. Keep each font's `latin-ext` half: it has č ć š ž đ.
- **Colours are named by job** (`ground`, `band`, `card`, `accent`, `ink`) in `tailwind.config.js`. `public/404.html`,
  `public/site.webmanifest` and `theme-color` in `index.html` carry their own copies.

## Languages

To add one: a dictionary in `src/i18n/`, its import in `src/i18n/index.jsx`, and its code in `LANGS`. If it is not English,
Croatian or German, add it to the label tables in `locales.js` too. To remove one, undo the same. Either way, update the
links and text in `public/404.html`. If the first language changes, also change `lang` in `index.html`,
`public/404.html` and `public/site.webmanifest`.

## Photos

Save each photo as WebP at several widths, `public/images/<name>-<width>.webp`, and build the URLs with
`responsivePhoto('<name>', [400, 700, 1100])`. Give `<Photo>` a `sizes`, `width`, `height` and real alt text.

## Launch and deployment

- A push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
- `site.url` in `src/siteInfo.js` is the only copy of the domain. It is empty until there is one.
- `site.launched: false` keeps every page out of search. Setting it to `true` needs a domain and no `TODO` left; a test checks.
- The custom domain itself is set in the repo's Settings → Pages. There is no `CNAME` file: an Actions deploy ignores it.
