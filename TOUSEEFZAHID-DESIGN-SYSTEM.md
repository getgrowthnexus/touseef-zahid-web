# TOUSEEF ZAHID — Personal Site Design System Reference

> **Purpose:** Single source of truth for the **touseefzahid.com** revamp (personal brand site).
> Hand this file to any Claude Code session and it has full context to build the site.
> **Relationship:** This is the *sibling brand* to **Growth Nexus**. Same skeleton, different skin.
> See §11 for exactly what is shared vs. distinct.
>
> **Owner:** Touseef Zahid — @onemanprophecy — Founder, Growth Nexus.
> **Communication style:** Roman Urdu + English. One clear action at a time, confirm before big steps, clear milestones.
> **Target stack:** Next.js + Tailwind + Supabase + Resend + Vercel + **new** GitHub repo.

---

## 0. WHAT THIS PROJECT IS

A revamp of the personal portfolio site (currently a single-file `index.html`) into a proper **Next.js** app. It positions Touseef as a freelancer / entrepreneur / founder — calm, confident, proof-led. **Not** the agency site; this is the *person behind* the agency.

**Build order:** Homepage first (this doc covers it fully), then About / Work / Contact pages one by one.

**The one rule that drives every decision:** Connection to Growth Nexus comes from a *shared design language*, never from copying its colours. We **share** the neutral foundation, the type roles, the signature section-marker, and the motion grammar. We **differ** on the accent colour (indigo, not red) and the display font (Syne, not Instrument Sans).

---

## 1. TECH STACK & ARCHITECTURE

| Thing | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router, `src/app`) | Mirror the Growth Nexus setup. Same `page.tsx` (server) → `*-client.tsx` (interactive) split. |
| Styling | Tailwind CSS v4 (`@theme` in `globals.css`) + scoped `<style>` for keyframes/hover | Same approach as the agency. No CSS Modules. |
| Backend | Supabase (`@supabase/supabase-js` + `@supabase/ssr`) | Contact form only for now → `contacts` table, RLS **anon-insert-only, no anon select** (exactly like the agency form tables). |
| Email | Resend | Contact form notification email (mirror agency `/api/contact` pattern). |
| Validation | Zod | All API routes. |
| Icons | Hand-written inline `<svg>` | 24×24, `stroke="currentColor"`, stroke-width 1.8–2 (same as agency + current site). |
| Hosting | Vercel | New project. |
| Repo | **New private GitHub repo** | Separate from `growthnexus`. |
| Language | TypeScript (strict), path alias `@/* → ./src/*` | |
| Animation/charts | **None** | All motion hand-rolled (CSS + IntersectionObserver + rAF). Same philosophy as the agency. |

**Server vs client split:** `page.tsx` owns metadata / JSON-LD / SEO / data; renders a `*-client.tsx` body for interactivity (cursor, reveals, counters, mobile menu, form).

---

## 2. COLOR PALETTE

### 2.1 Brand core

| Hex | Token | Role |
|---|---|---|
| `#FBFAF8` | `bg` | Page background — **warm studio white** (the bridge to the agency's warm linen). |
| `#FFFFFF` | `surface` | Cards / elevated panels. |
| `#3B35C9` | `primary` | **Deep indigo accent** — CTAs, links, accent line, active states, eyebrow. |
| `#2D2899` | `primaryDark` | Hover/darker indigo, dark accent. |
| `#1A1714` | `text` | Primary text — warm near-black (same warm-ink family as agency `#271814`, just deeper). |
| `#6B625C` | `textSec` | Secondary / body-muted text (warm grey). |
| `#E8E4DE` | `outline` | Borders, hairlines, dividers — **warm neutral** (not rosy, so it never fights the indigo). |
| `#EEEDFB` | `container` | Tinted chip / pill / icon-tile bg — pale indigo. |
| `#211C3D` | `dark` | Deep indigo-charcoal — dark statement cards / inverse surfaces. |
| `#16121E` | `footer` | Indigo-night — footer background (sibling of agency footer `#1a0f0c`). |

### 2.2 Secondary / status

| Hex | Where | Role |
|---|---|---|
| `#2E9E6B` | Hero "Online / Open" dot | Availability/success green — **only** the live-status dot. |
| `rgba(59,53,201,0.08)` | Input focus ring | Soft indigo ring. |
| `rgba(255,255,255,0.10)` | Dark-surface hairlines | Borders on `dark`/`footer`. |

> **Deliberate tightening:** the old site used blue + violet + emerald + amber. We **drop all of that** for a single indigo accent. One accent reads more premium and makes the agency-sibling relationship legible (the agency is also single-accent).

### 2.3 Gradients & glows (no linear colour-fades — same rule as agency)

| Definition | Where | Purpose |
|---|---|---|
| `radial-gradient(circle, rgba(59,53,201,0.07) 0%, transparent 65%)` | Section corners | Soft indigo glow. |
| `radial-gradient(circle, rgba(59,53,201,0.35) 0%, transparent 60%)` | Hero / dark cards / CTA | Strong indigo glow behind dark or focal elements. |
| `linear-gradient(#E8E4DE 1px, transparent 1px)` @ `44px 44px`, opacity `0.18–0.25` | Work / Services bg | Dotted-line grid overlay (identical technique to agency). |

---

## 3. TYPOGRAPHY

### 3.1 Font families (next/font/google, `display: "swap"`, subset latin)

| Font | CSS var | Weights | Role |
|---|---|---|---|
| **Syne** | `--font-syne` | 600, 700, 800 | Display / headings — the personal identity. |
| **Inter** | `--font-inter` | 400, 500 | Body — **shared with the agency** (the strongest bridge). |
| **Montserrat** | `--font-montserrat` | 600, 700 | Labels / eyebrows / buttons (uppercase, tracked) — **shared role + treatment with agency**. |

Drop: Poppins, DM Sans, JetBrains Mono (from the old site).

Font role strings:
```
heading = "var(--font-syne), 'Syne', sans-serif";
body    = "var(--font-inter), Inter, sans-serif";
label   = "var(--font-montserrat), Montserrat, sans-serif";
```

### 3.2 Type scale (homepage)

| Role | Size | Family | Weight | Letter-spacing | Line-height | Transform |
|---|---|---|---|---|---|---|
| Hero name H1 | `clamp(44px, 5.5vw, 76px)` → 40px @640 → 34px @480 | heading | 800 | -0.02em | 1.05 | — |
| Section H2 | `clamp(32px, 3.4vw, 48px)` | heading | 700 | -0.02em | 1.15 | — |
| Final/Contact H2 | `clamp(34px, 4vw, 56px)` | heading | 700 | -0.02em | 1.1 | — |
| Service/feature H3 | 22 | heading | 600 | -0.01em | 1.2 | — |
| Timeline title H3 | 18–20 | heading | 600 | -0.01em | — | — |
| Lead paragraph | 18 | body | 400 | — | 1.7 | — |
| Body copy | 15 | body | 400 | — | 1.7 | — |
| Stat number (big) | 34 (hero) / 40 (numbers) | heading | 700 | — | 1 | — |
| Eyebrow (numbered) | 11 | label | 600 | 0.15em | — | uppercase |
| Button label | 12 | label | 600/700 | 0.1em | — | uppercase |
| Nav link | 12–13 | label | 600 | 0.1em | — | uppercase |
| Stat label / microLabel | 10–11 | label | 600 | 0.1em | — | uppercase |
| Pill / tag | 12 | body | 500 | — | — | — |
| Ticker item | 13–14 | label | 600 | 0.06em | — | uppercase |

**Heading `<em>` device (kept from old site, now in indigo):** the second line of a heading can be wrapped in `<em>` to colour it `#3B35C9` (normal style — Syne has no italic). e.g. `Built for <em>results.</em>`. This rhymes with the agency's red-accent word ("…That **Scale**").

---

## 4. SPACING & LAYOUT

### 4.1 Spacing
Loose 4px rhythm. Common px: `4, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 110`.
- **Section vertical padding:** `110px` desktop → `64px` mobile. *(SAME as agency — bridge.)*
- **Section horizontal padding** (`.tz-pad`): `80px` desktop → `40px` tablet → `24px` mobile. *(SAME as agency — bridge.)*
- Card padding: service/feature `32px`; timeline content as needed.
- Grid gaps: `24px` (cards), `32–48px` (hero/about splits), `64px` (large blocks).

### 4.2 Container max-widths
| Width | Where |
|---|---|
| `1200px` | Main content (slightly narrower than agency's 1440 — a deliberate, more *personal/focused* feel). |
| `1200px` | Footer. |
| `1024px` | Tablet collapse breakpoint. |

### 4.3 Border radius
| Value | Use |
|---|---|
| **`4px`** | Dominant — buttons, cards, chips, inputs, images. *(Agency public = 2px; this 4px is the subtle bridge to the agency's form/portal radius — softer = more human.)* |
| `8–10px` | Modals / larger panels (if any). |
| `50% / 999px` | Avatars, dots, pills, cursor ring. |

### 4.4 Borders
- Standard hairline: `1px solid #E8E4DE` on light surfaces.
- On dark surfaces: `1px solid rgba(255,255,255,0.08–0.14)`.
- Accent left-border: `2px solid #3B35C9` (hero stats, blockquotes).
- Active/focus border: `1px solid #3B35C9`.

### 4.5 Breakpoints
| Breakpoint | Behaviour |
|---|---|
| ≤1024px (tablet) | `.tz-pad` → 40px; grids collapse; hero stacks. |
| ≤900px | Navbar links hidden, hamburger shown (slide-down mobile menu — keep from current site). |
| ≤640px (mobile) | `.tz-pad` → 24px; all grids 1-col; hero name 40px; CTAs stack. |
| ≤480px | Hero name 34px; tighter spacing. |

---

## 5. ANIMATIONS & MOTION

All hand-rolled. Scroll reveal = IntersectionObserver + CSS transition. Counters = rAF. Loops = CSS `@keyframes`. Hovers = CSS transitions. **No animation library.**

### 5.1 @keyframes catalog
| Name | Definition | Duration / easing | Where |
|---|---|---|---|
| `tz-fade-up` | opacity 0 + translateY(10px) → 1 + 0 | 0.45s ease | Optional entrance reveals. |
| `tz-float` | translateY(0) ↔ -12px | 6s ease-in-out infinite | Hero portrait card subtle float. |
| `tz-marquee` | translateX(0) → -50% | ~32s linear infinite | Capabilities ticker strip. |

### 5.2 Scroll-reveal (standardised to the agency's spec)
- Mechanism: `IntersectionObserver`, threshold **0.12**, one-shot (add `tz-revealed`, unobserve).
- Initial: `opacity:0; transform:translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease;`
- Revealed: `opacity:1; transform:none;`
- No-JS safety: `@media (scripting: none){ opacity:1; transform:none }`
- No per-element stagger (or a light 0.06/0.12/0.18s stagger inside grids, optional).

### 5.3 Stat counters (keep from current site)
- Trigger: IntersectionObserver (hero stats threshold 0.5; numbers section 0.3).
- Animation: `requestAnimationFrame`, cubic ease-out `1 - (1-p)^3`, duration 1300ms (hero) / 1500ms (numbers).
- Render: `Math.floor(ease * target) + '<span>' + suffix + '</span>'`.

### 5.4 Custom cursor (PERSONAL signature — keep)
- Dot follows pointer instantly; ring lerps toward pointer at `0.1` per frame via rAF.
- `body.hov` class enlarges ring on hovering interactive elements.
- **Hide on touch / `pointer: coarse`** devices.
- This is a deliberate *personal-identity* flourish the agency does not have.

### 5.5 Other transitions
| Element | Transition |
|---|---|
| Navbar shrink | `height 0.25s ease` (76px → 62px after ~8px scroll). |
| Nav underline | `transform 0.28s cubic-bezier(0.4,0,0.2,1)` (indigo). *(SAME signature as agency.)* |
| Card hover lift | `transform 0.3s ease, box-shadow 0.3s ease`. |
| Image grayscale→colour | `filter 0.6s ease, transform 0.6s ease`. |
| Buttons (colour) | `background-color 0.2s`. |
| Inputs (focus) | `border-color 0.2s ease, box-shadow 0.2s ease`. |
| Arrow micro-interaction | `transform 0.25s ease` → `translate(3px,-3px)`. *(SAME as agency.)* |

---

## 6. HOVER & INTERACTION STATES

### 6.1 Nav underline (signature)
```
.tz-navlink::after {
  height:2px; background:#3B35C9; transform:scaleX(0);
  transform-origin:left center;
  transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
}
.tz-navlink:hover::after { transform: scaleX(1); }
```
Underline wipes left→right over 0.28s; text shifts to indigo over 0.18s.

### 6.2 Buttons
| Button | Resting | Hover | Timing |
|---|---|---|---|
| Primary ("Book a Consultation") | bg `#3B35C9`, white text | bg `#2D2899` + `translateY(-2px)` | 0.2s |
| Secondary ("View LinkedIn") | transparent, 1px `#1A1714` | bg `#1A1714`, text white | 0.2s |
| Ghost / outline | transparent, 1px `#E8E4DE` | border + text → `#3B35C9` | 0.2s |

### 6.3 Card lift-on-hover
```
.tz-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 48px -20px rgba(26,23,20,0.16);
  background-color:#ffffff;
}
```
Lift -6px, deep soft warm shadow, tinted cards → pure white, 0.3s ease.

### 6.4 Image reveal
Images `grayscale(1)` at rest → full colour + `scale(1.03)` over 0.6s.
**Exception:** the hero portrait stays in **colour** at rest (it's the person — warmth matters). Grayscale→colour applies to **project/work imagery** only.

### 6.5 Other hovers
| Element | Effect | Timing |
|---|---|---|
| Arrow glyph (links, "View case") | `translate(3px,-3px)` | 0.25s |
| Pill / tag | bg → `#EEEDFB`, text → `#3B35C9` | 0.2s |
| Footer social icon | bg → `#3B35C9`, icon white | 0.15s |
| Footer link | `#6B625C` → near-white | 0.15s |
| Inputs (focus) | border → `#3B35C9` + ring | 0.2s |

---

## 7. SHADOWS, BORDERS & EFFECTS

### 7.1 Box-shadows
| Shadow | Where |
|---|---|
| `0 4px 20px rgba(26,23,20,0.07)` | Navbar when scrolled. |
| `0 24px 48px -20px rgba(26,23,20,0.16)` | Card / work-card hover lift. |
| `0 24px 48px -20px rgba(45,40,153,0.4)` | Dark card hover (indigo-tinted). |
| `0 24px 48px -16px rgba(26,23,20,0.18)` | Hero portrait card. |
| `0 0 0 3px rgba(59,53,201,0.08)` | Input focus ring. |

Language: large, very soft, low-opacity, **warm-tinted** (rgba of ink `#1A1714`), negative spread for a diffuse float — identical to the agency's shadow language, just warm-neutral instead of brown.

### 7.2 Backdrop-blur
| Value | Where |
|---|---|
| `blur(12px)` | Navbar (bg `rgba(251,250,248,0.97)`). |
| `blur(14px)` | Hero portrait card (subtle glass edge, optional). |

### 7.3 Other effects
- Grid pattern: masked dotted grid `44×44`, opacity 0.18–0.25, behind Work/Services.
- Radial glows: indigo radial glows behind hero / dark cards / contact.
- Corner bracket (optional): hero portrait gets an absolutely-positioned `border-top + border-right` (120×120, 1px `#E8E4DE`) frame corner — echoes the agency's hero device, in neutral.
- Grayscale imagery: project images grayscale at rest → colour on hover (hero portrait excepted).
- `html { scroll-behavior: smooth }`, `-webkit-font-smoothing: antialiased`.
- Custom cursor (desktop only).

---

## 8. COMPONENT INVENTORY

### 8.1 Atoms
| Atom | Spec |
|---|---|
| AccentLine | `width:16px; height:2px; background:#3B35C9; margin-bottom:16–20px`. **The signature section marker.** |
| Eyebrow | Montserrat 600, 11px, 0.15em, uppercase, `#3B35C9`. Format: `0N — Label` (e.g. `01 — About`). |
| SectionH2 | Syne 700, `clamp(32px,3.4vw,48px)`, -0.02em, lh 1.15, max 560; supports `<em>` indigo accent word. |
| ArrowNE | 14px arrow SVG, stroke-width 2, slides `translate(3px,-3px)` on parent hover. |
| Pill / Tag | Inter 500, 12px, 1px `#E8E4DE`, radius 4; hover → indigo container. |
| StatBlock | Syne 700 number + Montserrat uppercase label, `2px solid #3B35C9` left-border (hero). |

### 8.2 Larger components
| Component | Notes |
|---|---|
| Navbar | Sticky, `blur(12px)`, shrinks 76→62px on scroll. Indigo underline links. Hamburger + slide-down menu ≤900px (keep current site's). CTA = "Book a Consultation". |
| Hero portrait card | Colour portrait + "Online / Open" green-dot badge + Growth Nexus founder chip + `@onemanprophecy` handle + subtle `tz-float` + indigo corner glow. |
| Ticker strip | Montserrat uppercase capabilities, `tz-marquee`. |
| Timeline (About) | Vertical, 5 nodes, indigo dots, reveal stagger. |
| Service cards | 6 cards, **single indigo accent** (not multi-colour), icon-tile + title + desc + tag. |
| Work cards (NEW) | Project image (grayscale→colour) + category eyebrow + title + one-liner + "View case" arrow. |
| Contact | Info links (email / WhatsApp / LinkedIn) + form → Supabase + Resend, with a **properly wired** success state. |
| Footer | Dark `#16121E`, brand + quick links + socials + legal bar. |
| Custom cursor | Dot + ring (desktop only). |

---

## 9. HOMEPAGE SECTION-BY-SECTION BLUEPRINT

Order: **Hero → Ticker → About/Story → Proof → What I Do → Selected Work (NEW) → Contact → Footer.** (7 sections + ticker — mirrors the agency's depth without copying it.)

1. **Navbar** — sticky, indigo underline, hamburger ≤900px, "Book a Consultation" CTA.
2. **Hero** — left: badge "Open for Collaborations", H1 `Touseef Zahid.`, role tags (Freelancer · Entrepreneur · Founder), lead paragraph (new calm tone), CTAs (Book a Consultation = indigo primary; View LinkedIn = dark secondary), 4 count-up stats. Right: colour portrait card + Online badge + Growth Nexus founder chip + handle + float + corner glow.
3. **Ticker strip** — capabilities marquee.
4. **About / Story** — left sticky: eyebrow `01 — About`, H2 (e.g. `The work, and the thinking behind it.`), calm sub, profile card, capability pills. Right: 5-step timeline (Origin → Web platforms → Custom code → Founded Growth Nexus → Now: products), all rewritten calm.
5. **Proof / Numbers** — eyebrow, 3–4 count-up stat cards (200+ projects · 98% satisfaction · 80% repeat · 4+ years), framed as outcomes.
6. **What I Do / Services** — eyebrow `02 — Services`, H2 `Built for <em>results.</em>`, 6 service cards (single indigo accent).
7. **Selected Work (NEW)** — eyebrow `03 — Work`, H2, 3–6 project cards (grayscale→colour), "View case" arrows. Use real shipped work (ShipEast, ATWIR, Wallet Flights, etc.); can link to agency case studies or stand alone.
8. **Contact** — eyebrow `04 — Contact`, H2 `Let's build something <em>real.</em>`, info links, form → Supabase + Resend, wired success message.
9. **Footer** — dark indigo-night, brand + links + socials + copyright.

---

## 10. CONTENT & TONE — CONFIDENCE WITHOUT ARROGANCE

**Principle:** Confidence comes from *calm specifics + proof*. Arrogance comes from *absolutes, comparisons to others, and "no-X-no-Y" flexing*. Bring the personal voice in line with the agency's calm, no-hype tone (that alignment is itself a connection).

### Banned patterns (rewrite these on sight)
- "No X, no Y, no Z" stacked negations as flex ("No guesswork. No templates. No average.").
- Absolutes / superlatives ("the mind behind", "no average", "full thinking").
- Putting others down ("most agencies won't touch", "make it do things it wasn't supposed to").

### Confidence levers (use these instead)
- Specific outcomes and scope ("brand, website, and the platform behind it").
- Real numbers (200+ projects, 80% repeat) — let the data carry it.
- Named platforms/tools, and **let the Work section speak**.

### Reference rewrites
| Before | After |
|---|---|
| "I don't just build websites — I build digital businesses. Every project gets my full thinking." | "I design and build digital products end to end — brand, website, and the platform behind it. Fewer clients, deeper work." |
| "No formal degree, no mentor — just an obsessive need to figure things out." | "Self-taught, starting with a screen and a lot of curiosity — years of deliberate practice that turned into a craft, and then into an agency." |
| "…make each platform do things it wasn't supposed to." | "…learning each platform deeply enough to push past its defaults when a project needs it." |
| "No guesswork. No templates. No average." | "Strategy and execution in one place, so the work is considered — not improvised." |

---

## 11. THE BRIDGE TO GROWTH NEXUS (shared vs distinct)

| | Growth Nexus (agency) | Touseef Zahid (personal) |
|---|---|---|
| **SHARED — the bridge** | Inter body · Montserrat eyebrow · accent-line + numbered eyebrow signature · warm-paper neutrals · scroll-reveal (28px / 0.7s / 0.12) · nav-underline scaleX 0.28s · card-lift -6px · grayscale→colour imagery · arrow slide · 110px section padding · 80/40/24 responsive padding | (identical) |
| **DISTINCT — the identity** | Accent **rust red `#a12600`** · display **Instrument Sans** · radius **2px** · paper **linen `#fff8f6`** · footer **brown `#1a0f0c`** | Accent **indigo `#3B35C9`** · display **Syne** · radius **4px** · paper **studio-white `#FBFAF8`** · footer **indigo-night `#16121E`** · **custom cursor** (personal-only) |

A visitor seeing both sites recognises the *same stroke* (accent line + numbered eyebrow), the *same reading voice* (Inter), and the *same paper warmth* — just red on the agency, indigo on the person.

---

## 12. SEO / META & FIXES (carry over + improve)

- Keep the strong head from the current site: full OpenGraph + Twitter cards + JSON-LD (`Person`, `WebSite`, `WebPage`, `ProfessionalService`, `OfferCatalog`), canonical `https://touseefzahid.com/`, GSC verification.
- **Update** `theme-color` to `#3B35C9`. Server `page.tsx` owns metadata + JSON-LD (agency pattern).
- **Fix carried-over bugs from the old single-file site:**
  1. Contact form success was dead code (`doSub` never wired). New build: real Supabase insert + Resend email + a properly shown success state.
  2. `tz.png` was a relative path that can break — use a reliable asset path / `next/image`.
  3. Move OG / JSON-LD images off the Blogger CDN onto the own domain over time.

---

## QUICK REFERENCE (headline values)

- **Accent** `#3B35C9` · **accent dark** `#2D2899` · **paper** `#FBFAF8` · **surface** `#fff` · **ink** `#1A1714` / `#6B625C` · **hairline** `#E8E4DE` · **container** `#EEEDFB` · **dark** `#211C3D` · **footer** `#16121E` · **online** `#2E9E6B`.
- **Fonts:** Syne (display) · Inter (body) · Montserrat (uppercase labels/buttons).
- **Radius** 4px · **hairlines** 1px `#E8E4DE` · **section padding** 110px · **responsive padding** 80/40/24 · **max width** 1200px.
- **Signature hovers:** nav underline scaleX 0.28s `cubic-bezier(0.4,0,0.2,1)` (indigo) · card lift `translateY(-6px)` + soft warm shadow 0.3s · arrow slide `translate(3px,-3px)` 0.25s · image grayscale→colour 0.6s.
- **Signature motion:** scroll-reveal `translateY(28px)→0` 0.7s (IO 0.12) · stat counters cubic ease-out 1.3–1.5s · custom cursor (desktop).
- **Tone:** calm, specific, proof-led. No stacked negations, no absolutes, no putting others down.

---

*End of design system. Keep this updated as the site evolves. This is the sibling document to Growth Nexus's DESIGN-SYSTEM.md.*
