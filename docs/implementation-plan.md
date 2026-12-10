# Implementation plan — "Quiet studio" redesign

Branch: `claude/determined-thompson-jwy6c3`. One commit per task. Spec: `docs/design-spec.md`.

1. **Guard rails first.** `scripts/check-site.mjs` (runs on the built HTML in `.next`) and `scripts/check-overflow.mjs` (Playwright against `next start`). Checks: every string in `scripts/copy-inventory.json` still present per page; exactly one `<h1>` per page; internal links and `#anchors` resolve; colour literals only in `globals.css` / `tokens.ts`; no retired colours or fonts anywhere in `src/`, `public/`, `tools/`; no horizontal overflow at 320 / 390 / 768 / 1440. `npm run check`, `npm run check:overflow`. Run and watch it fail.
2. **Tokens + fonts.** New `@theme` in `globals.css` (colour, type, space, radius, motion), mirror in `tokens.ts`, Bricolage Grotesque + Inter via `next/font/google`, strip old keyframes, grain and bespoke mechanics. Base styles, focus ring, reduced motion.
3. **Shared chrome + primitives.** Nav (active state), Footer, `Section`/`SectionHead`, `Photo` (rounded), `Reveal` simplified, button/link/pill/card classes.
4. **Home.** Intro, photo band, work grid, method, ledger, currently, contact (copy-to-clipboard kept).
5. **About.** Portrait crop, long version, instruments, off the clock.
6. **Career.** Ledger, band, capability table, case notes.
7. **Get in touch.** Form restyle (same action, fields, honeypot, Turnstile), direct channels.
8. **FAQ, Press, 404.**
9. **Images.** Unsplash photos into `/public/img` (resized, progressive JPEG), portrait crop, alt text updated to describe the new photos.
10. **Brand assets.** `icon.svg`, `favicon.ico`, PNG icons (`tools/make-icons.py`), `opengraph-image.tsx`, manifest + theme colours.
11. **Docs.** Banner the old brief, README, plan/spec cross-links, so a future session doesn't restore the old design.
12. **Verify.** `tsc`, lint, production build, `npm run check`, overflow check, screenshots 1440/768/390/320 with motion on and reduced; fix what looks off.
13. **Ship.** Push, draft PR, watch CI.
