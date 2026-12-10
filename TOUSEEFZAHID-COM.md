# touseefzahid.com — Build Brief

**Owner:** Touseef Zahid — *Lead Developer*
**Domain:** touseefzahid.com
**Repo:** new, standalone. This is **not** a page inside Growth Nexus and must never share its codebase, its tokens, or its look.
**Written:** 27 July 2026

> **Superseded in part — December 2026 redesign.** The look described in this brief
> (ink / paper / brass palette, Instrument Serif + Inter Tight + JetBrains Mono,
> numbered sections with a different mechanic each, grain overlay — §4 Design system,
> §5–§8 page layouts) was replaced by the "Quiet studio" design. **The current design
> source of truth is [docs/design-spec.md](docs/design-spec.md)**; tokens live in
> `src/lib/tokens.ts` and `src/app/globals.css` only. Do not restore the old palette,
> fonts or section mechanics — `npm run check` fails if retired colours or fonts return.
>
> Still in force: the stack, the performance budget (§10), the Growth Nexus divergence
> rule (§2), and the copy rules (§1) — with one owner decision: the live title is
> **"Entrepreneur & Lead Developer"**, chosen by the owner, and it overrides the
> "never write founder/entrepreneur" lines below. Copy changes need the owner's approval;
> `scripts/copy-inventory.json` guards the existing words.

---

## 0. Read this first (for the AI building it)

This document is the source of truth. Three rules override everything else:

1. **This Next.js is not the Next.js in your training data.** Before writing any routing, metadata, image, font, caching, or server-action code, read the relevant guide in `node_modules/next/dist/docs/`. Heed deprecation notices. Never assume an API from memory.
2. **Do not copy Growth Nexus.** Same stack, opposite design. If a decision here looks like a Growth Nexus decision, it is wrong. Section 2 lists the specific anti-patterns.
3. **Every section must justify its own existence visually.** No section may reuse another section's layout mechanic. A page that scrolls as "card grid → card grid → card grid" is a failure, no matter how good the cards are.

---

## 1. What this site is

A personal site for a working developer. Four pages:

| Route | Purpose | Sections |
|---|---|---|
| `/` | The masthead. Who, what, proof, how to reach. | 6 |
| `/about` | The long read. Person behind the work. | 4 |
| `/career` | The ledger. Roles, capabilities, receipts. | 4 |
| `/get-in-touch` | The desk. One clear way in. | 3 |

It is **not** an agency site. It does not sell packages, it does not have a pricing table, it does not have a lead-gen funnel, and it does not talk about "scaling your business." It is a person's name on a door.

### Voice — the single most important asset

Written in first person, understated, specific, and slightly dry. Short sentences. Concrete nouns. The confidence comes from precision, not volume.

**Banned outright** — if any of these appear in copy, the copy is rewritten:

> founder · visionary · passionate about · journey · game-changer · unlock · leverage · synergy · cutting-edge · seamless · robust solutions · "I'm a developer who loves…" · rocket emoji · any emoji · exclamation marks · "let's build something amazing together" · "10x" · "guru" · "ninja" · fake metrics · testimonials nobody said

**Instead:** say the actual thing. Not "passionate about performance" — *"I get pages under 100 KB of JavaScript and keep them there."* Not "years of experience" — the years, in a ledger, with what shipped. Not "let's connect" — *"Email me. I answer within a day."*

The title is **Lead Developer**. Not founder, not CEO, not entrepreneur. Every place the role appears, it appears as Lead Developer.

---

## 2. Explicitly diverge from Growth Nexus

Growth Nexus is warm, rust/terracotta, rounded, sales-forward, sans-serif, dense with CTAs. This site is its opposite: **cold ink on paper, sharp corners, editorial, serif-led, quiet.**

| Dimension | Growth Nexus (avoid) | touseefzahid.com (build) |
|---|---|---|
| Palette | Warm linen `#fff8f6`, rust `#a12600`, dusty rose outlines | Near-black ink, warm paper white, one brass accent |
| Corners | `border-radius` 12–24px everywhere | 0px default. Radius is an exception that must be argued for |
| Type | Montserrat / Instrument Sans / Inter — all sans | High-contrast serif display + tight grotesque + mono |
| Type scale | Comfortable, 48–64px headlines | **Big.** Hero display runs 96–200px fluid |
| Styling method | Inline `style={{}}` + a `C` object copy-pasted into ~15 files | **One** token file. CSS Modules for section mechanics. Zero duplicated token objects |
| Shadow | Soft ambient shadows on cards | No ambient shadow. Depth comes from **hairline rules**, inversion, and paper grain |
| Density | CTA in every section | Two CTAs on the entire homepage |
| Tone | "We help businesses grow" | "Here's what I build, and how." |

**The one thing to carry over:** the engineering discipline. Strict CSP in `next.config.ts`, real `metadata` exports, `sitemap.ts` / `robots.ts`, JSON-LD, Resend + Turnstile on the form, `check:seo` style lint scripts. That machinery is good. Reuse the *approach*, retype the *code*.

---

## 3. Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16.2.9**, App Router, `src/app` | Same version as GN so knowledge transfers. **Read the local docs before using any API.** |
| Runtime | React 19.2.4, Node 22.x | Matches the target deploy |
| Language | TypeScript, `strict: true`, path alias `@/* → ./src/*` | |
| Styling | **Tailwind v4** (CSS-first `@theme`) + **CSS Modules** per section | Tailwind for rhythm/layout/spacing. CSS Modules for the bespoke mechanics — keyframes, `::before` rules, cursor followers, scroll-linked animation. **No inline `style={{}}` token objects.** |
| Content | Typed TS modules in `src/content/*.ts` | No CMS, no database. Four pages of content the owner edits in a text file. `import { career } from "@/content/career"` |
| Motion | **Hand-rolled CSS + a ~40-line `useInView` hook.** No Framer Motion, no GSAP | Ships zero animation KB. If one section genuinely cannot be done in CSS, that section — and only that section — may `next/dynamic` an animation lib with `ssr:false`. It must be argued for in the PR |
| Fonts | `next/font/google`, self-hosted, subset `latin`, `display: "swap"` | No render-blocking font CDN |
| Icons | Hand-written inline `<svg>`, 1px stroke, 24×24 | Icon libraries are 2000 icons to ship 9. 1px stroke, not 2px — this is a fine-line site |
| Forms | Server Action → **Zod** validate → **Cloudflare Turnstile** verify → **Resend** send | Same proven path as GN |
| Analytics | Vercel Analytics only (or nothing) | No GA, no Clarity, no cookie banner. A personal site does not need session replay, and not needing a consent banner is a design feature |
| Deploy | Vercel, `touseefzahid.com` + `www` redirect | |

**No Supabase.** No auth, no database, no portal, no admin. If a feature seems to need a database, it doesn't belong on this site.

### Dependency budget

Total `dependencies` in `package.json`: **≤ 6**. Currently justified: `next`, `react`, `react-dom`, `zod`, `resend`, and one spare. Every addition beyond that needs a written reason in the commit.

---

## 4. Design system

### 4.1 Palette — ink, paper, brass

```
--ink            #0A0A0A   /* near-black. Body text, inverted section backgrounds     */
--ink-2          #2E2E2C   /* secondary text                                          */
--ink-3          #6B6B66   /* meta, captions, timestamps, labels                      */
--rule           #D8D4CA   /* hairlines, dividers, table rules — 1px, never thicker   */
--paper          #F7F5F0   /* page background. Warm, not blue-white. Aged paper       */
--paper-2        #FFFFFF   /* raised plane / card, used sparingly                     */
--brass          #B4924C   /* THE accent. Underlines, focus rings, one word per page  */
--brass-dim      #8C7139   /* brass hover                                             */
```

Inverted sections swap: background `--ink`, text `--paper`, rules `#2E2E2C`, accent stays `--brass`.

**Accent discipline:** brass appears on roughly 1% of pixels. It is for the focus ring, the active link underline, one italic word in the hero, and the link hover. If a section has three brass things in it, remove two.

**No gradients.** No glassmorphism. No coloured shadows. No blur. Ever.

### 4.2 Type

Three families, loaded via `next/font/google`, exposed as CSS variables on `<html>`:

| Role | Family | Use |
|---|---|---|
| **Display** | `Instrument Serif` (400 + italic) | Hero, section titles, pull quotes. High contrast, sharp serifs, editorial. The italic is the site's signature — one italic word per headline |
| **Text/UI** | `Inter Tight` (400/500/600) | Body copy, nav, buttons, forms. Tight tracking, modern |
| **Mono** | `JetBrains Mono` (400/500) | Labels, section numbers, dates, the stack list, form field labels, the ticker. Uppercase + `letter-spacing: 0.12em` |

*Alternate display if Instrument Serif feels too fragile at small sizes: `Fraunces` with `opsz` + `WONK` axes — more overtly "old classic". Pick one, show the owner both.*

**Scale — big, fluid, `clamp()` throughout:**

```
display-xl   clamp(4rem, 13vw, 12.5rem)   /* hero name only. line-height 0.86  */
display-l    clamp(2.75rem, 7vw, 6rem)    /* section titles. line-height 0.95   */
display-m    clamp(2rem, 4.5vw, 3.5rem)   /* sub-heads, pull quotes             */
body-l       clamp(1.125rem, 1.6vw, 1.5rem)  /* lead paragraphs, max 62ch       */
body         1.0625rem / 1.65               /* running text, max 68ch           */
meta         0.75rem, mono, 0.12em tracking, uppercase
```

Display type uses **negative tracking** (`-0.03em` at the largest sizes) and **optical hanging punctuation** where quotes start a line. Body text is left-aligned, never justified, never centred beyond 3 lines.

### 4.3 Structure & texture — where the "classic" lives

- **The rule.** A 1px `--rule` hairline is the primary structural device. Sections are separated by rules, not whitespace alone. Rules run full-bleed edge to edge.
- **Numbered plates.** Every section carries a mono index in its top-left: `01 — MASTHEAD`, `02 — CURRENTLY`. This is the ledger metaphor that ties an otherwise wildly varied page together.
- **Grain.** A single tileable noise PNG (≤ 4 KB, base64 inlined) at `opacity: 0.035`, `position: fixed`, `pointer-events: none`, `mix-blend-mode: multiply`. It makes the paper feel like paper. It's static, so it stays on under reduced-motion.
- **Asymmetry.** The grid is 12 columns but content rarely fills it symmetrically. Text columns sit at 2/7, images break the margin, captions hang in the gutter.
- **Baseline.** All vertical rhythm is a multiple of `8px`. Section padding: `clamp(6rem, 12vh, 10rem)` block.

### 4.4 Motion — the rules

Motion is **slow, weighted, and mechanical** — like paper and metal, not like bouncy UI.

```
--ease-out    cubic-bezier(0.16, 1, 0.3, 1)     /* entrances — decisive           */
--ease-inout  cubic-bezier(0.65, 0, 0.35, 1)    /* state changes                   */
--dur-fast    180ms   /* hover colour, underline                                   */
--dur-base    420ms   /* reveals, transforms                                       */
--dur-slow    900ms   /* hero entrance, big masks                                  */
```

Non-negotiable rules:
- **Everything animated must be `transform` or `opacity`.** Nothing else. No animating `height`, `top`, `width`, or `box-shadow`.
- **Stagger, don't blast.** Reveals cascade at 60–80ms per child, max 6 children, then the rest come as one group.
- **Reveal once.** `IntersectionObserver` with `unobserve()` on first intersect. Nothing re-animates on scroll-up — that's a gimmick and it's exhausting.
- **`prefers-reduced-motion: reduce` is implemented on day one, not retrofitted.** Under it: no transforms, no marquee, no cursor followers, no scroll-linked anything. Opacity fades ≤ 150ms are permitted. The site must be *fully legible and complete* with all motion off.
- **No scroll-jacking. No smooth-scroll library. No page loader/preloader.** The first paint is the content.

### 4.5 Hover — every interactive thing has an opinion

| Element | Behaviour |
|---|---|
| Inline link | Brass underline draws left→right via `transform: scaleX()` on a `::after`, `transform-origin: left`, 180ms. On leave it retracts to the **right** (origin flips) — so it feels like a stroke, not a toggle |
| Nav item | Mono label; on hover the label slides up and a duplicate slides in from below (`overflow:hidden` + two spans). Classic split-flap feel |
| Work row | Whole row inverts to ink/paper, and a preview image fades in **following the cursor** at 12% lerp. See section 5.3 |
| Button | Ink block; on hover a paper-coloured panel wipes up from the bottom and the label crosses to ink. `clip-path` or a `::before` with `translateY` |
| Image | `scale(1.03)` over 900ms with `--ease-out`, inside `overflow:hidden`. Never a shadow lift |
| Focus | `outline: 2px solid var(--brass); outline-offset: 3px`. Visible, always, never removed |

**Touch:** every hover mechanic has a non-hover fallback. On coarse pointers, work rows show their preview inline and nav items don't split.

---

## 5. Homepage — six sections, six mechanics

### 5.1 `01 — MASTHEAD`
Full viewport, paper. The name **TOUSEEF ZAHID** set in display-xl, two lines, filling edge to edge with the letters nearly touching both margins. Directly under it, a hairline rule, then a mono row: `LEAD DEVELOPER · LAHORE, PK · AVAILABLE` — the availability word in brass.

**Mechanic:** the name enters as a **letterpress reveal** — each line clipped by `overflow:hidden`, the glyphs starting at `translateY(100%)` and rising over 900ms with a 90ms line stagger. One word in the sub-line is Instrument Serif italic. No hero image, no gradient, no blob. The typography *is* the hero.

Below the fold-line: a single mono scroll cue that is a **thin vertical rule growing from 0 to 64px** on loop, not a bouncing chevron.

### 5.2 `02 — CURRENTLY`
An inverted **ink slab**, only ~40vh tall. A continuous horizontal **marquee** of what he actually works in: `NEXT.JS 16 · REACT 19 · TYPESCRIPT · POSTGRES · SUPABASE · TAILWIND V4 · VERCEL · NODE 22 ·` separated by brass bullets.

**Mechanic:** pure CSS `@keyframes` translate on a duplicated track (never JS scroll listeners), and it **pauses on hover**. Under it, three mono lines in a row — `NOW: <what he's building>`, `READING: <book>`, `SINCE: 2019` — which the owner edits in `src/content/now.ts`. It makes the site feel alive without a CMS.

### 5.3 `03 — SELECTED WORK`
The centrepiece. **No card grid.** An index: 5–7 full-width rows, each one a hairline-ruled line containing `01` / project name in display-m / one-line role / year in mono. Like a table of contents in a book.

**Mechanic:** on hover, the row inverts *and* a project thumbnail (~360×240) appears near the cursor, following it with lerped easing and a slight rotation based on cursor velocity. Images preload on first mouse-enter of the section, never before. On mobile the thumbnail sits inline under the row instead.

This one interaction will define the site's reputation. It should be built carefully and it should feel *heavy* — the image lags the cursor, it doesn't stick to it.

### 5.4 `04 — HOW I WORK`
An editorial **two-column spread** on paper. Left column: a display-l title and a large brass **drop cap** opening a 3-paragraph statement of method. Right column: three numbered principles, each a mono heading + two sentences, separated by hairlines.

**Mechanic:** scroll-linked column offset — as the section passes, the right column translates up ~40px slower than the left, creating a slow editorial parallax. `transform` only, driven by one `IntersectionObserver` + `requestAnimationFrame`, killed under reduced-motion. A pull quote breaks the left margin into the gutter, set in display-m italic.

### 5.5 `05 — THE LEDGER`
A condensed preview of `/career`. A vertical ruled list of 4 entries: year (mono, large) / role / organisation.

**Mechanic:** the **year sticks** — as you scroll the list, the current year pins to the left while its roles scroll past it, then hands off to the next year. Pure `position: sticky`, no JS. Ends with a text link to `/career` using the underline-draw hover.

### 5.6 `06 — GET IN TOUCH`
Full-bleed **ink** slab, generous height. One thing on it: the email address set in display-l.

**Mechanic:** on hover, the email animates **glyph by glyph** — each character swaps to its italic serif form on a 25ms-staggered cascade, left to right. Click copies to clipboard and the mono label under it changes from `CLICK TO COPY` to `COPIED` for 2s. Below, a hairline, then a mono row of channels (Email · GitHub · LinkedIn · WhatsApp) and the colophon: `Built by hand. Next.js, no template. © 2026`.

That colophon line is the whole personality of the site in eight words. Keep it.

---

## 6. `/about` — four sections

1. **`01 — PORTRAIT`** — Split plate: a full-height black-and-white portrait on the left (grayscale by default, easing to full colour over 900ms on hover), a display-l statement on the right. Mono caption hangs in the gutter under the photo like a print credit.
2. **`02 — THE LONG VERSION`** — Single 68ch column of genuine first-person prose, 500–700 words. Drop cap, one pull quote, hanging marginal notes in mono on the wide screens (real footnote feel). Paragraphs fade up in sequence at 60ms.
3. **`03 — INSTRUMENTS`** — Not a logo wall. A **specimen table**: mono rows of `TOOL · YEARS · WHAT I USE IT FOR`. Rules between rows. On hover a row expands 1 line to reveal one honest sentence about it. Honesty is the mechanic — "Tailwind v4 — because I got tired of naming things."
4. **`04 — OFF THE CLOCK`** — Three uneven photographs in an asymmetric collage that breaks the grid on purpose, each with a handwritten-feeling mono caption. Light, human, wordless. Ends with a quiet link to `/get-in-touch`.

## 7. `/career` — four sections

1. **`01 — THE LEDGER`** — The full timeline as a ruled ledger, newest first. Sticky year rail on the left. Each entry: role, organisation, dates, 2–3 bullets of *what shipped*, not what he was "responsible for". Entries reveal with a hairline that draws left→right (`scaleX`) before the text fades in.
2. **`02 — CAPABILITIES`** — A **matrix**, not skill bars (skill bars are a lie — 87% at React means nothing). Rows = capability, columns = `BUILD / LEAD / ADVISE`, cells marked with a brass rule or blank. Reads like a spec sheet. It's unusual and it's honest.
3. **`03 — SELECTED SHIPPING`** — 3–4 case notes, each a short editorial block: the problem in one sentence, the constraint, what was done, the measurable result. Numbers in display-m, mono labels. Real numbers only.
4. **`04 — DOWNLOAD`** — Inverted slab with one line: a CV download link with the underline-draw hover and a mono `PDF · 240 KB · UPDATED JUL 2026`.

## 8. `/get-in-touch` — three sections

1. **`01 — THE DESK`** — Display-l invitation, plus an availability strip: a brass dot with a slow 2s pulse and mono text `AVAILABLE FOR WORK — RESPONDS WITHIN 24H`. Value from `src/content/now.ts` so it's one edit to flip to `BOOKED UNTIL SEPT`.
2. **`02 — THE FORM`** — Deliberately unlike a normal form. **Fields are underlined only** — no boxes, no fills, no radius. Mono labels above, sized `meta`. The label lifts and turns brass on focus. Four fields: name, email, what you're building, budget-band (a row of selectable mono chips, not a `<select>`). Submit is the wiping ink button. Server Action → Zod → Turnstile → Resend. Success state replaces the form in place with a single serif line — *"Got it. I'll reply within a day."* — no toast, no modal, no redirect.
3. **`03 — DIRECT`** — For people who hate forms: email, WhatsApp, LinkedIn, GitHub as four large ruled rows with the row-invert hover. Plus timezone and working hours in mono. Ends on the same colophon as the homepage, closing the loop.

---

## 9. Assets the owner must provide

Ask for these **before** building the relevant section; use a labelled grey placeholder box with the exact required dimensions until they arrive.

| # | Asset | Spec | Used in |
|---|---|---|---|
| 1 | Portrait — primary | Vertical 3:4, ≥ 2000px tall, plain/textured background, natural light. Will be shown grayscale→colour | `/about` §1 |
| 2 | Portrait — secondary | Any crop, candid, working-at-desk | `/` optional, `/about` §4 |
| 3 | Project thumbnails | 5–7 images, 3:2, ≥ 1200px wide, screenshots or mockups | `/` §3 cursor previews |
| 4 | Off-the-clock photos | 3 images, mixed orientation, personal (travel, books, city, whatever) | `/about` §4 |
| 5 | Logo / monogram | Optional. `TZ` monogram or wordmark, SVG. If none, the site sets it in Instrument Serif | Nav, favicon |
| 6 | CV | PDF, current | `/career` §4 |
| 7 | Career data | Roles, organisations, dates, and 2–3 *shipped things* per role | `/career` §1 |
| 8 | Real numbers | Any true metrics (load times cut, users served, uptime) | `/career` §3 |
| 9 | Links | GitHub, LinkedIn, WhatsApp, email address to publish | Footer, `/get-in-touch` |
| 10 | Bio input | 10 bullet answers about how he actually works — the AI drafts prose from these, he edits | `/about` §2 |

All raster images: convert to AVIF + WebP, serve via `next/image` with explicit `sizes`, `priority` **only** on the `/about` portrait and nothing else.

---

## 10. Performance budget — enforced, not aspirational

| Metric | Budget |
|---|---|
| JS shipped to `/` | **< 90 KB** gzipped, total |
| LCP (mobile, 4G) | **< 1.6s** |
| CLS | **< 0.02** — every image has width/height, every font has a size-adjusted fallback |
| Lighthouse | **100 / 100 / 100 / 100**, mobile, on every page |
| Third-party requests | **0** at first paint |
| Client components | Only where interaction demands it. Every `"use client"` is a decision that needs a reason |

Sections 5.2, 5.3, 5.4, 5.6 need client components. Everything else is a server component. `page.tsx` stays a server component owning `metadata` and JSON-LD; interactive bodies live in colocated `*-client.tsx` files.

### Also non-negotiable
- **Accessibility:** semantic landmarks, one `<h1>` per page, real `<button>`/`<a>`, visible focus everywhere, AA contrast minimum (check brass-on-paper — it fails at small sizes, so brass is for large text, rules, and focus rings only, never for body copy).
- **SEO:** per-page `metadata` exports, canonical URLs, OG images generated at build, `sitemap.ts`, `robots.ts`, `Person` + `WebSite` JSON-LD with `jobTitle: "Lead Developer"`.
- **Security:** strict CSP in `next.config.ts`. With no third parties, this CSP can be genuinely tight — no `unsafe-eval`, and `unsafe-inline` only where Next hydration truly needs it. Ship `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`, HSTS.

---

## 11. File layout

```
src/
  app/
    layout.tsx              fonts, <html>, grain overlay, skip-link
    page.tsx                / (server: metadata + JSON-LD)
    home-client.tsx         interactive homepage body
    about/page.tsx
    career/page.tsx
    get-in-touch/page.tsx
    globals.css             @theme tokens, base rules, the ONE keyframe set
    sitemap.ts  robots.ts  opengraph-image.tsx  not-found.tsx
    api/contact/route.ts    (or a Server Action — pick one, document it)
  components/
    Nav.tsx  Footer.tsx  Rule.tsx  SectionIndex.tsx  Reveal.tsx
    home/    Masthead.tsx  Currently.tsx  Work.tsx  Method.tsx  Ledger.tsx  Contact.tsx
    <Section>.module.css    bespoke mechanics live beside their component
  content/
    now.ts  work.ts  career.ts  about.ts  links.ts
  lib/
    tokens.ts               THE single token source. Nothing else declares a colour
    useInView.ts  useCursor.ts  validation.ts  email.ts
```

**One token file.** If a second `C = { ... }` object ever appears in this codebase, delete it and import. This is the single biggest thing Growth Nexus got wrong and it must not be repeated.

---

## 12. Build order

1. Scaffold, fonts, tokens, `globals.css`, grain, nav, footer, CSP, reduced-motion base. **Then stop and show a blank page.** Get the paper, the ink, and the type scale approved before any section is built.
2. `01 — MASTHEAD` alone. Approve.
3. `03 — SELECTED WORK` — the hardest mechanic, built second so there's time to get it right.
4. Remaining homepage sections in order.
5. `/about`, `/career`, `/get-in-touch`.
6. Contact pipeline (Zod → Turnstile → Resend) with a real test send.
7. Metadata, sitemap, robots, JSON-LD, OG images.
8. Lighthouse + reduced-motion + keyboard-only + 320px-wide audit. Fix. Ship.

**Show work section by section.** Do not build the whole site and then reveal it. One section, approved, then the next.

---

## 13. The prompt to give Claude Code

Paste this into a fresh Claude Code session in the new empty repo, with this file saved at the repo root as `TOUSEEFZAHID-COM.md`:

```text
Read TOUSEEFZAHID-COM.md in full before doing anything else. It is the complete
brief for touseefzahid.com — my personal site. It is the source of truth; where
your instincts conflict with it, the brief wins.

Three things before you write a line of code:

1. This project uses Next.js 16.2.9. It is NOT the Next.js in your training data.
   Read the relevant guide in node_modules/next/dist/docs/ before you use any
   routing, metadata, font, image, caching, or server-action API. Do not assume
   an API from memory. Heed deprecation notices.

2. I am a Lead Developer, not a founder. Never write founder/CEO/entrepreneur
   anywhere. The banned-words list in section 1 of the brief is absolute — if
   copy contains any of it, rewrite the copy.

3. This must look nothing like my agency site (Growth Nexus). Section 2 of the
   brief lists exactly what to diverge from. Black-and-white classic editorial:
   ink on warm paper, one brass accent, zero border-radius, hairline rules,
   very large serif display type, slow weighted motion. If a design decision
   feels safe or template-like, it is wrong.

Every section must be visually unique and speak for itself — no two sections may
share a layout mechanic. Section 5 of the brief specifies the mechanic for each
one; build them as written, and where the brief leaves room, be more inventive,
not less. Motion is CSS-only, transform/opacity only, and
prefers-reduced-motion is implemented from the first commit.

How I want you to work:

- Start with step 1 of section 12: scaffold, tokens, fonts, globals, nav,
  footer, CSP, reduced-motion base — then STOP and show me the blank styled
  page. I approve the paper, ink and type scale before any section is built.
- Then build ONE section at a time, in the order in section 12. Show me each
  one and wait. Never build the whole site then reveal it.
- Ask me for images and content as you reach the section that needs them —
  section 9 lists every asset with exact specs. Use a labelled placeholder box
  with the required dimensions until I hand them over. Ask me the 10 bio
  questions before writing any /about prose; draft from my answers, in my
  voice, and let me edit.
- Enforce the section 10 performance budget as you go. Tell me the JS bundle
  size after each section. If a section blows the budget, say so and propose
  the cheaper version rather than quietly shipping it.
- One token file (src/lib/tokens.ts). If you ever find yourself pasting a
  second copy of a colour object into a component, stop and import instead.
- No inline style={{}} token objects, no animation library, no CMS, no
  database, no analytics, no cookie banner.

Start now with step 1. Before you begin, tell me in five lines what you
understood the visual direction to be, so I can correct you cheaply.
```

---

## 14. Ideas held in reserve

Only if the six homepage sections land and there's appetite for more:

- A `/colophon` page — the typefaces, the grid, the build, the byte count. Very "old classic print", and it is catnip for the kind of client worth having.
- Print stylesheet — `@media print` that turns `/career` into an actual well-set CV.
- Keyboard command bar (`⌘K`) — but only if it ships under 4 KB.
- A hidden `konami`-ish easter egg that inverts the whole site to ink mode permanently, remembered in `localStorage`.
- View Transitions between routes — **check `node_modules/next/dist/docs/` for current support before attempting**, and only if it costs no JS.

Do not build any of these until section 12 is complete and shipped.
