# touseefzahid.com

Personal site of Touseef Zahid. Next.js (App Router, static), React, Tailwind v4.
Deployed on Hostinger.

## Design

The current design is **"Quiet studio"**: a daylight sibling of onemanprophecy.com,
deliberately unlike it. Pale sage canvas, one deep-green accent, Bricolage Grotesque
for display and Inter for text, one left edge, hairline rows, no shadows.

- Spec: [docs/design-spec.md](docs/design-spec.md)
- Tokens (the only place colours, type and spacing are defined):
  `src/lib/tokens.ts` and the `@theme` block in `src/app/globals.css`
- [TOUSEEFZAHID-COM.md](TOUSEEFZAHID-COM.md) is the original build brief. Its design
  sections are superseded; see the banner at its top.

## Commands

```bash
npm run dev            # local dev server
npm run typecheck      # tsc --noEmit
npm run lint
npm run build          # production build
npm run check          # site checks against the built HTML (run after build)
npm start -- -p 3100   # serve the build, then:
npm run check:overflow # no horizontal scroll at 320/390/768/1440 (needs Playwright)
```

`npm run check` fails if any existing copy goes missing (`scripts/copy-inventory.json`),
a page has other than one `<h1>`, an internal link or anchor is broken, a colour literal
appears outside the token files, or a retired colour or font from the old design returns.

## Icons

`python3 tools/make-icons.py public` regenerates `favicon.ico`, `icon-*.png` and
`apple-touch-icon.png` from the colours in `src/lib/tokens.ts`. `public/icon.svg` is
the same mark by hand. The share image is `src/app/opengraph-image.tsx`.

## Photography

Band and "off the clock" photos are from Unsplash (credits in the design spec),
self-hosted under `public/img` because the CSP only allows same-origin images.

## Search

The search plan, and the off-site steps that only the owner can take, are in
[docs/SEO-PLAN.md](docs/SEO-PLAN.md). After a deploy that changes content, run
`node scripts/indexnow.mjs` to ask Bing and other IndexNow engines to recrawl.
