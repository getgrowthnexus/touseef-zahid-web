# touseefzahid.com — Design spec ("Quiet studio")

Approved by the owner on 2026-12-10 (direction B of three). This replaces the
ink / paper / brass editorial look described in `TOUSEEFZAHID-COM.md` §4–§8.
**Do not restore the old look.** The copy, routes and SEO machinery did not change.

## Intent

Modern, minimal, calm. The "daylight" sibling of onemanprophecy.com (dark midnight,
stone, ember, Newsreader): same seriousness, clearly not the same site. Pale sage
light, deep green ink, one green accent, a grotesque display face, generous space,
soft rounded media. No gradients, glass, emoji, stock heroes or template sections.

## Tokens (single source: `src/app/globals.css` `@theme`, mirrored in `src/lib/tokens.ts`)

### Colour

| Token | Hex | Use |
|---|---|---|
| `bg` | `#F3F5F1` | page background |
| `surface` | `#FFFFFF` | cards, white bands, form fields' card |
| `ink` | `#18201B` | headings, primary text |
| `ink-2` | `#3B4640` | body text |
| `muted` | `#5B665F` | captions, meta, small labels |
| `rule` | `#DDE2DC` | hairlines, borders (non-text, decorative) |
| `accent` | `#2F5D46` | links, kickers, buttons, focus ring, marks |
| `accent-hover` | `#244A38` | hover on accent |
| `accent-soft` | `#E3ECE5` | pills, active nav, focus halo |

Contrast (WCAG 2.x, measured):

| Pair | Ratio | Passes |
|---|---|---|
| ink on bg / surface | 15.18 / 16.65 | AAA |
| ink-2 on bg / surface | 8.96 / 9.83 | AAA |
| muted on bg / surface / accent-soft | 5.45 / 5.98 / 4.96 | AA body |
| accent on bg / surface / accent-soft | 6.90 / 7.57 / 6.27 | AA body (AAA ≥18px) |
| white on accent (buttons) | 7.57 | AAA |

`rule` is never used for text. Every text size uses one of the pairs above.

### Type

- **Display:** Bricolage Grotesque (variable, `opsz` axis), weight 500 (600 for the brand). Tracking −0.025em.
- **Text/UI:** Inter (variable), 400/500.
- Both via `next/font/google`: self-hosted at build, `latin` subset, `display: swap`, size-adjusted fallback.

| Step | Size | Line height | Use |
|---|---|---|---|
| `d1` | clamp(2.75rem, 6vw, 5.25rem) | 1.0 | page h1 |
| `d2` | clamp(1.875rem, 3.4vw, 2.75rem) | 1.08 | section h2, About statement |
| `d3` | clamp(1.375rem, 2.2vw, 1.75rem) | 1.2 | sub-heads, quotes, roles |
| `title` | 1.1875rem | 1.35 | list items, card titles |
| `lead` | clamp(1.125rem, 1.6vw, 1.3125rem) | 1.55 | long-form prose |
| `body` | 1.0625rem | 1.65 | running text |
| `small` | 0.875rem | 1.5 | captions, meta, kickers |

### Space, grid, shape

- 4/8 scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.
- Section rhythm: `--section` = clamp(64px, 9vw, 128px) block padding; consecutive sections share it once.
- Page container: 1200px max + gutter clamp(20px, 5vw, 64px). Reading measure: 720px.
- **One left edge.** Text sits in the 720px measure aligned to the container's left; media, project grids and cards span the full 1200px. Nothing is centred except inside buttons.
- Radius: 10 (fields), 14 (media), 20 (cards, photo bands), pill (buttons, chips, nav, tags).
- Depth: no shadows. Separation is space, 1px `rule` lines and white `surface` cards/bands (max one white band per page).
- Breakpoints: 860px (multi-column → single), 520px (phone tightening). Tested at 1440 / 768 / 390 / 320.

### Components

Kicker (small, 500, accent) above a heading · pill (accent-soft) · primary button (accent, pill, ≥48px) · ghost button (surface + rule) · text link (accent, underline offset 5px) · media frame (radius 14, cover) · card (surface, radius 20) · ruled rows · tags. Touch targets ≥ 44px; focus = 2px accent outline, offset 3px.

### Motion

- Colour/background transitions 150ms; image zoom on project covers `scale(1.02)` 400ms `cubic-bezier(.2,.7,.2,1)`; sections fade up 8px / 400ms once on first view.
- Only `transform` and `opacity` animate (plus colour on hover).
- `prefers-reduced-motion: reduce`: all transitions and animations off; content rests visible.
- Removed: marquee, letterpress name reveal, cursor-following preview, parallax, split-flap nav, glyph cascade, grain overlay.

## Pages

| Route | Layout |
|---|---|
| `/` | Intro (avatar + "now" pill, name h1, statement line, role · location) → photo band → Selected work (3-col cover grid, 2-col phone) → How I work (prose, quote, three principles) → The ledger (white band, 2 entries, link to /career) → Currently (3 tiles + stack tags) → Get in touch (email, click to copy, Email / Instagram / GitHub buttons) |
| `/about` | Portrait (cropped above the printed label) beside the statement h1 → The long version (prose + quote) → The instruments (white band, ruled rows, note always visible) → Off the clock (3-up: two photos + Growth Nexus card) → Get in touch link |
| `/career` | The ledger h1 with full entries → photo band → What I do (capability table in a card; dots, not lines) → Selected shipping (3 case-note cards) |
| `/get-in-touch` | Send Email. h1 + response pill → form card (labelled bordered fields, budget chips, Send it) beside Direct channels + hours |
| `/faq` | h1 → ruled Q&A list (all answers visible) → more links |
| `/press` | h1 → short/long bio → quick facts card → image grid → enquiries |
| 404 | kicker, h1, link back |

Global chrome: brand left, three nav pills right (active = accent-soft). Footer: page links, email, role · location, colophon.

## Photography

Unsplash (free licence, recorded via the Unsplash API, self-hosted in `/public/img` because the CSP is `img-src 'self'`):

| File | Photo | By |
|---|---|---|
| `home-band.jpg` | desk with lamp and matcha (`sTo3IYhYC_c`) | Dagny Reese |
| `career-band.jpg` | laptop on a wooden table (`ZWfOEaNfelY`) | Clay Banks |
| `offclock-1.jpg` | green mug beside a book (`4eWwSxaDhe4`) | Aaron Burden |
| `offclock-2.jpg` | coffee and a book on a window sill (`YcbkFEPdOJ0`) | Inka Kapturewska |

Portrait: `touseef-zahid-portrait.jpg` stays untouched (press kit and schema reference it); a cropped `touseef-zahid-portrait-crop.jpg` avoids the burned-in "Entrepreneur" label.

## What stays the same

All copy (verified by `npm run check` against `scripts/copy-inventory.json`), every route, metadata builder, canonical/OG/Twitter tags, JSON-LD graphs, sitemap, robots, manifest route, llms.txt, CSP and security headers, apex→www redirect, contact server action (Zod → Turnstile → rate limit → Resend), Hostinger build config. No analytics existed; none added. No new runtime dependencies.

Deliberately dropped (decorative, not copy): section numbers "01 — …", the labels "Masthead", "The desk", "The form", "Portrait", "Instruments" (the heading "The instruments." stays), the duplicate title-case "The Ledger", and the phone-only "TZ" monogram. Each is listed with its reason in scripts/copy-inventory.json → allowedRemovals.
