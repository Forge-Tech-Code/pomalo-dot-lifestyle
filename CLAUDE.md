# CLAUDE.md

The website for **Pomalo**. The app is `../pomalo`. Vite, React and vite-react-ssg, plain CSS in `src/index.css`.

## The design

One screen: the app's breathing ring (`ui/theme/BreathScene.kt`, a hairline ring with fading echoes) that swells for 4 s and sinks for 6 s, with "breathe in / out". All CSS, no images. Below it, one short list of what the app has (`WHAT` in `src/pages/Home.jsx`), drawn like the app's menu.
Hyper minimal: resist adding more. Keep that list true to the app: only features that exist there.

Light and dark follow the system until the visitor presses ◐ (stored as `theme` in `localStorage`; a
script in `index.html` applies it before the first paint). Fonts: Cormorant Garamond and Karla.

## Commands

```bash
source ~/.nvm/nvm.sh && npm ci && npm run build && npm test
```

`npm run build && npm test` is the gate, and `.github/workflows/ci.yml` runs it on every push. The tests
read the **built** site, so build first. Locally, `CHROMIUM_PATH=/usr/bin/google-chrome npm test` skips the
Playwright browser download.

- `tests/general.test.mjs`, `browser.test.mjs` and `lib.mjs` are the same in the four app sites. They come from
  `../word-and-rijec-dot-com`, with a few per-page settings added to `general.test.mjs`.
- `tests/page.test.mjs` holds this site's own rules. `tests/site.config.mjs` holds its pages and domain: a new
  page needs a line there.
- When a test fails, fix the page, not the test, unless the rule itself changed.

## Rules

- Calm, very little copy.
- Never write a root-relative `/…` path; pages one directory down use `asset(path, depth)`.
- A new page needs an entry in `routes.jsx` twice: `routes` and `PAGES`. It also needs one in `tests/site.config.mjs`.
- `src/pages/Privacy.jsx` mirrors `../pomalo/PRIVACY.md`. Change both together.
- Colours in `src/index.css` match the app's `ui/theme/Palette.kt`.

## Blog

- `src/posts.js` lists the posts, newest first. Each body is `src/posts/<slug>.jsx`. The app's menu links to `/blog/`: never move it.
- A new post needs: an entry in `src/posts.js`, its body, a line in `BODIES` in `src/pages/Post.jsx`, and one in `public/sitemap.xml`. Routes and tests follow from `src/posts.js`.
- No health claims and no invented stories. The owner reads a post before it goes live.

## Seasonal copy

The home page has a Christmas part and a New Year part, both about what the app does, never an offer. Remove the first in
early January and the second at the end of January, together with the store text (`../pomalo/store/play-console.md`).

## What is placeholder

The terms (an unreviewed draft). The Play link 404s until the
app is listed. There are no app screenshots yet.

## Publishing

The repo is `Forge-Tech-Code/pomalo-web` on GitHub, and it is **public**. Commit messages carry no
`Co-Authored-By` or session trailers. The domain is **pomalo.lifestyle** (`public/CNAME`, `site.url`).
`.github/workflows/deploy.yml` (copied from `booknook-dot-lol`) builds and deploys to GitHub Pages on every
push to `main`. `public/sitemap.xml` is hand-written: a new page needs a line there too. `public/og.png` is a
1200x630 shot of the hero from `npm run preview`, light, with reduced motion on so the ring is in the app's still pose;
reshoot it when the hero or price changes.
