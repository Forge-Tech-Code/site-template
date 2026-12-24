# Site Template

A static one-page site, prerendered once per language. Built with React, Vite, Tailwind and `vite-react-ssg`, and
deployed to GitHub Pages on every push to `main`.

Preview: https://forge-tech-code.github.io/site-template/

## How to run this

You need Node 22.12 or newer (the deploy uses 26) and npm.

```bash
git clone https://github.com/Forge-Tech-Code/site-template.git
cd site-template
npm install
npm run dev        # http://localhost:5173
```

Check the real build before pushing:

```bash
npm run build
npm test           # needs Chromium once: npx playwright install chromium
npm run preview    # serves dist/ at http://localhost:4173
```

`main` takes changes only through a pull request. GitHub runs `Build and test` on it first.

## Where to change things

| To change | Edit |
| --- | --- |
| Any text | `src/i18n/`, the same key in every language |
| Name, phone, email, address, domain | `src/siteInfo.js` |
| Colours and fonts | `tailwind.config.js`, `src/index.css` |
| Section order | `src/App.jsx` |
| Photos | `public/images/` |
| Icons and link preview | `public/favicon.svg`, then run `scripts/build-icons.py` |

See `CLAUDE.md` for how the languages, launch and deployment work.
