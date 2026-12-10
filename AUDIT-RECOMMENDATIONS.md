# touseefzahid.com — End-to-End Audit & Recommendations

> **Note (December 2026):** this audit predates the "Quiet studio" redesign. Findings about the old ink/paper/brass visuals (slabs, grain, brass marks) no longer apply; see [docs/design-spec.md](docs/design-spec.md). Engineering findings (CSP, form, SEO) still stand.

**Audited:** 2026-07-28 · **Stack:** Next.js 16.2.9 (webpack), React 19, Tailwind v4, Resend, Zod · **Scope:** every page, component, asset, SEO/schema/LLM surface, security, mobile + desktop.

**Verdict:** the engineering is genuinely good — clean token system, one keyframe layer, zero third parties by default, tight CSP, static generation, real reduced-motion support. It does **not** read as "vibe-coded" at the architecture level. But there are a handful of **ship-blockers that will absolutely embarrass you the moment a client opens the link** — chief among them literal `TODO(owner)` text rendering live on `/career`, a CV download that 404s, and a contact form that is currently an open spam relay. Fix the P0 list and this site punches well above a typical personal site.

Legend: 🔴 **P0 = do not share the link until fixed** · 🟠 **P1 = fix before any real outreach** · 🟡 **P2 = polish / competitive edge**

---

## ✅ Implementation status (2026-07-28)

All code/config recommendations below have been **implemented and verified** (`next build` passes clean, 12 static routes, TypeScript green). What was done:

**Security & backend**
- Contact env aligned: `.env.local` now uses `CONTACT_TO` / `CONTACT_FROM` (was the ignored `CONTACT_NOTIFY_EMAIL`). Unused Supabase keys removed.
- Contact form hardened: **honeypot** field, **IP rate limit** (`src/lib/ratelimit.ts`, 5/min), name CR/LF rejected in Zod, subject header sanitised. Turnstile stays env-gated (`.env.local` has commented placeholders to enable it).

**Content**
- `career.ts` rewritten as an honest Growth Nexus ledger (real projects — VoxEdge, Atwir Brain Engine, ShipEast — no invented employers or metrics). All `TODO(owner)` render-strings gone.
- CV download slab removed (no 404). `now.reading` / `now.building` set to real values. All 6 portfolio deep-links verified `200`.

**SEO / schema**
- `Person` schema enriched: `image`, `description`, `knowsAbout`, `worksFor` (Growth Nexus). `ProfilePage` added on `/about`. `theme-color` viewport export added (light/dark).
- (Twitter cards, OG siteName/locale, authors/creator, robots, GSC verification, breadcrumbs — already present.)

**Photos / a11y / mobile / PWA**
- Real portrait wired in (`assets/real-about-portrait.png` → optimised `portrait.jpg`). False/duplicate band alt text replaced with neutral descriptions.
- `paper/40` text on ink slabs bumped to `paper/70` (WCAG AA). Copy-email button `aria-label` added. `Currently` → `svh`. Nav tightened for 320px.
- `apple-icon.png` (180²), manifest (`manifest.ts`) + 192/512 icons added. `llms.txt` stale lines fixed.

**Left for the owner** (needs real-world input, cannot be fabricated): supply a real CV PDF + re-enable the Download slab; confirm the career dates/titles draft; verify the Resend sending domain; set Turnstile keys before opening the form to traffic; set up Google Search Console + submit the sitemap; swap remaining stock band photos when real ones exist.

---

## 0. Ship-blockers (the "I opened your link and…" list)

| # | Severity | Issue | Where |
|---|----------|-------|-------|
| 1 | 🔴 | `/career` renders `TODO(owner): organisation`, `TODO(owner): a thing you shipped` etc. **to visitors** — the single biggest "unfinished / AI-generated" tell on the site. | [src/content/career.ts](src/content/career.ts) |
| 2 | 🔴 | CV download links to `/touseef-zahid-cv.pdf` — **the file does not exist**, so the button 404s. | [src/content/career.ts:89](src/content/career.ts#L89), [src/app/career/page.tsx:179](src/app/career/page.tsx#L179) |
| 3 | 🔴 | Contact form has **no spam protection active** (Turnstile keys unset → verification is bypassed) **and no rate limiting**. If Resend is live, this is an open email relay / quota-burn vector. | [src/lib/turnstile.ts:11](src/lib/turnstile.ts#L11), [src/app/get-in-touch/actions.ts](src/app/get-in-touch/actions.ts) |
| 4 | 🔴 | Contact env mismatch: `.env.local` defines `CONTACT_NOTIFY_EMAIL`, but the code reads `CONTACT_TO` / `CONTACT_FROM`. Your notify address is **silently ignored**; mail falls back to defaults and may fail to send if `hello@touseefzahid.com` isn't a verified Resend sender. | [src/lib/email.ts:17-18](src/lib/email.ts#L17-L18) |
| 5 | 🟠 | Unused Supabase secrets (`SUPABASE_SERVICE_ROLE_KEY`, anon key, URL) sit in `.env.local` but **no code uses them**. Dead secrets = attack surface + confusion. | `.env.local` |
| 6 | 🟠 | Placeholder content still live elsewhere: `now.reading = "The Pragmatic Programmer"`, career case notes are all `TODO(owner)`, capability matrix marks are untuned. | [src/content/now.ts](src/content/now.ts), [src/content/career.ts](src/content/career.ts) |
| 7 | 🟠 | Duplicate / possibly-false alt text: both the home band and career band use `alt="Touseef Zahid at work"` on **stock monochrome photos that aren't you**. | [src/app/page.tsx:36](src/app/page.tsx#L36), [src/app/career/page.tsx:71](src/app/career/page.tsx#L71) |

Everything below expands these and adds the SEO / schema / performance / a11y / design layers.

---

## 1. Content correctness & credibility

This is what a human actually reads, and where "unfinished" shows.

- 🔴 **Kill every `TODO(owner)` that renders.** `/career` maps over `career[]`, `caseNotes[]`, and `capabilities[]` — all placeholder. A visitor sees literal to-do markers. Replace [src/content/career.ts](src/content/career.ts) with **3 real roles** (org, dates, 2–3 shipped lines each) and **2–3 real case notes**. If you don't have metrics yet, keep the *Result* line qualitative ("cut initial JS by half", "shipped in 3 weeks") — but never leave the token string.
- 🔴 **CV:** either add the real PDF at `public/touseef-zahid-cv.pdf` (and keep the `download` link), or remove the entire §04 Download slab until you have one. A 404 on your own CV is the worst possible click for a recruiter.
- 🟠 **`now.reading`** and **`now.building`** are placeholders shown on the homepage marquee/lines. Set them to something true; this is your "the site is alive and maintained by a real person" signal.
- 🟠 **Verify the six `getgrowthnexus.com/portfolio/...` deep links resolve** ([src/content/work.ts](src/content/work.ts)). Six broken outbound links from your headline "Selected work" section is a credibility hit. Open each once.
- 🟡 **`about.ts` prose** is a solid draft written in-voice, but it's generic ("I profile before I optimise"). Swap in 2–3 specifics only you could write (a real constraint you hit, a real tool decision). Specificity is the #1 thing that separates "real senior dev" from "template".
- 🟡 **Capability matrix** ([src/content/career.ts:50](src/content/career.ts#L50)) currently marks almost everything Build+Lead+Advise — reads as "I do everything", which reads as junior. Make it honest and asymmetric; the gaps are what make the fills believable.

---

## 2. SEO — so "Touseef Zahid" ranks

The foundations are here (per-page canonicals, `metadataBase`, sitemap, robots, OG image). Gaps to close:

### 2.1 Metadata (`src/app/layout.tsx`)
- 🟠 **No Twitter/X card.** Add to root `metadata`:
  ```ts
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: "…",
    creator: "@onemanprophecy", // or your handle
  },
  ```
  Without this, links pasted into X/Slack/Discord render a bare URL.
- 🟠 **No `authors` / `creator` / `publisher`.** Add `authors: [{ name: site.name, url: site.url }], creator: site.name` — reinforces name↔site association for search engines.
- 🟠 **No `theme-color` / viewport export.** In Next 16 this lives in a `viewport` export, not `metadata`:
  ```ts
  export const viewport: Viewport = { themeColor: "#0A0A0A" };
  ```
  Controls the mobile browser chrome color — a small but real "made with care" signal.
- 🟠 **OpenGraph is missing `siteName` and `locale`.** Add `siteName: site.name, locale: "en_US"` to the root `openGraph`. Also set `robots` explicitly for rich previews:
  ```ts
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  ```
- 🟡 **Google Search Console verification.** Once you own GSC, add `verification: { google: "…" }` and **submit `sitemap.xml`**. This is the single fastest lever for "appear when someone searches my name" — until Google indexes you, none of the above matters.

### 2.2 Endpoints
- 🟡 [robots.ts](src/app/robots.ts) sets `host` — Google ignores it (Yandex-only, deprecated); harmless to keep.
- 🟡 [sitemap.ts](src/app/sitemap.ts) uses `new Date()` at build for `lastModified` — fine, but consider per-route real dates so `lastmod` is meaningful.
- 🟡 Consider adding **`/about` to the `sameAs`/entity web** and cross-linking pages in body copy (you already link home→career, about→get-in-touch; add career→about) — internal linking helps a 4-page site surface all routes.

### 2.3 The name-ranking play
Ranking for your own name is mostly **entity consolidation**: same name + same photo + same links everywhere. Make sure `touseefzahid.com`, your GitHub, and Instagram all cross-link (GitHub profile → site, Instagram bio → site). The `sameAs` in schema (below) + consistent NAP (name/role/location) across `llms.txt`, schema, footer, and OG is exactly right — keep it byte-identical.

---

## 3. Structured data (schema.org) — currently thin

Only the homepage emits JSON-LD, and the graph is minimal. This is your biggest *untapped* SEO/AI lever.

- 🟠 **Enrich the `Person`** ([src/lib/seo.ts](src/lib/seo.ts)):
  ```ts
  image: `${site.url}/img/portrait.jpg`,
  description: "Entrepreneur & Lead Developer building fast, hand-built web software.",
  knowsAbout: ["Web development","Next.js","TypeScript","Performance","PostgreSQL"],
  worksFor: {
    "@type": "Organization",
    name: "Growth Nexus",
    url: "https://www.getgrowthnexus.com/",
  },
  ```
  `image`, `worksFor`, and `knowsAbout` are what let Google build a knowledge-panel-style entity for your name.
- 🟠 **Add per-page schema.** `/about` should emit a `ProfilePage` whose `mainEntity` is `{ "@id": "…/#person" }`; `/career` benefits from the `Person` graph too. Right now only `/` carries it.
- 🟡 **`BreadcrumbList`** on subpages is cheap and Google renders it in results.
- 🟡 **Validate** the final graph in the [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) before shipping. (`JsonLd` component itself is correct — `type="application/ld+json"` is data, CSP-safe.)

---

## 4. LLM / AI-engine optimization

You already ship `public/llms.txt` — ahead of 99% of sites. Tighten it:

- 🟡 **Keep `llms.txt` byte-consistent with schema and footer** (name, title "Entrepreneur & Lead Developer", "RYK, Punjab, Pakistan"). It currently is — protect that.
- 🟡 **Fix the stale line:** llms.txt says Get-in-touch has "availability" but the site deliberately shows *no* availability status (only a response-time note). Say "response time and a direct contact form" instead. Small, but AI crawlers quote this verbatim.
- 🟡 Consider a **short `Now`/`Focus` line** in llms.txt so models answering "what is Touseef working on" have a current answer — but only if you'll keep it current.
- 🟡 The strong entity graph (§3) is what actually helps ChatGPT/Perplexity/Google AI answer *"who is Touseef Zahid"*. Prioritize §3 over llms.txt for AI visibility.

---

## 5. Security & backend hardening

The defensive posture is already strong (tight CSP, HSTS preload, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Permissions-Policy`, no `unsafe-eval` in prod). Real gaps:

- 🔴 **Turnstile is off, so the form is unprotected.** `verifyTurnstile` returns `true` when `TURNSTILE_SECRET_KEY` is unset ([turnstile.ts:11](src/lib/turnstile.ts#L11)). With Resend live, a bot can hammer `submitContact` and send unlimited mail. **Set both `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY`** before enabling Resend.
- 🔴 **Add a rate limit to the Server Action.** Turnstile alone doesn't stop a determined script. Add IP-based throttling (e.g. `@upstash/ratelimit` + Vercel KV, or an in-memory limiter for low traffic) at the top of `submitContact`. Also add a **honeypot field** (hidden input; if filled, silently succeed) as a zero-dependency first line.
- 🟠 **Contact env mismatch (data-loss bug).** [email.ts:17-18](src/lib/email.ts#L17-L18) reads `CONTACT_TO`/`CONTACT_FROM`; your `.env.local` has `CONTACT_NOTIFY_EMAIL`. Either rename the env var to `CONTACT_TO`, or change the code — otherwise submissions go to the fallback address, not yours. And `CONTACT_FROM` **must be a verified Resend domain sender** or every send fails.
- 🟠 **Remove the unused Supabase keys** from `.env.local` (`SUPABASE_SERVICE_ROLE_KEY` especially — a service-role key is god-mode). No code imports Supabase. Dead secrets are pure downside. If you plan to use it, wire it; otherwise delete.
- 🟡 **Header-injection hygiene:** `input.name` flows into the email `subject` ([email.ts:25](src/lib/email.ts#L25)). Resend's JSON API isn't SMTP so classic header injection doesn't apply, but strip CR/LF from `name` in the Zod schema anyway (`.regex(/^[^\r\n]+$/)`), and consider capping `building` display length in the email.
- 🟡 **`.env.local` is correctly gitignored** and untracked — verified. Good. Make sure production secrets live only in Vercel's env UI, never committed.
- 🟡 **CSP `unsafe-inline` on script/style** is a known, documented trade-off (Next hydration needs it for static export). Acceptable. The hardening path (hash-based SRI CSP) is noted in your `next.config.ts` comment — a nice future P2, not required.

**"Does it look vibe-coded in the console?"** — No. There's no leaked source map noise, no `console.log`, no exposed API keys client-side (only `NEXT_PUBLIC_*`, which is intended), no giant hydration payloads, and the CSP/security headers are more rigorous than most agencies ship. The tells that *would* betray it are all **content-level** (the `TODO` strings, the 404 CV) — fix those and it inspects clean.

---

## 6. Performance

Strong by default (static pages, self-hosted fonts, `next/image`, no third parties). Notes:

- 🟡 **Three font families** (Instrument Serif, Inter Tight, JetBrains Mono) each ship a latin subset. That's justifiable for this editorial look, but Inter Tight is the heaviest — confirm you're only pulling the weights you use. Consider `preload: true` only on the display font used in the LCP.
- 🟡 **Home LCP** is the masthead *text* (no hero image) — excellent. `portrait.jpg` correctly gets `priority` on `/about`. Don't add `priority` to the full-bleed bands (they're below the fold) — currently correct.
- 🟡 **Source images are large** in `/assets` (PNGs up to 3.5 MB) but you correctly serve optimized JPGs from `/public/img` (63–224 KB) through `next/image`. Keep `/assets` out of the deploy (it's not referenced) so it doesn't bloat the bundle — confirm it's not shipped, or move it out of the repo.
- 🟡 Run **Lighthouse mobile** on the deployed URL and confirm CLS ≈ 0 (the size-adjusted font fallback + fixed aspect ratios should get you there) and no layout shift from the marquee.

---

## 7. Accessibility

Good baseline: skip link, `:focus-visible` never removed, `aria-labelledby` on sections, `sr-only` headings, reduced-motion from commit one, decorative images `alt=""`, capability marks aria-labeled. Refinements:

- 🟠 **Contrast on ink slabs:** `text-paper/40` and `text-paper/50` (colophon, `cv.meta`, "Since" label) on the `#0A0A0A` slab are **below WCAG AA 4.5:1** for the 12px mono text. Bump real text to `paper/70` minimum; reserve `/40`–`/50` for truly decorative marks only. (Files: [home/Contact.tsx:88](src/components/home/Contact.tsx#L88), [career/page.tsx:186](src/app/career/page.tsx#L186), [home/Currently.tsx](src/components/home/Currently.tsx).)
- 🟡 **Copy-email button** ([home/Contact.tsx:43](src/components/home/Contact.tsx#L43)) has no accessible name describing the action — a screen reader hears the email address but not "copy". Add `aria-label="Copy email address"`. The `aria-live` "Copied" feedback is good.
- 🟡 **Work index** ([home/Work.tsx](src/components/home/Work.tsx)) drives the preview from `onMouseEnter` only — keyboard users get no preview. The preview is decorative (`aria-hidden`) and the row link works, so this is acceptable, but worth a note.
- 🟡 Confirm **focus order** through the contact form and that the Turnstile widget (when enabled) is reachable and labeled.

---

## 8. Design & visual — desktop

The art direction is confident and coherent: warm paper `#F7F5F0`, ink, single brass accent `#B4924C`, one hairline rule as the structural device, letterpress masthead, split-flap nav, cursor-trailing work preview. This is the opposite of vibe-coded — it's a *system*. Small refinements:

- 🟡 **Brass usage discipline.** Brass is the whole personality — currently used on drop caps, link underlines, capability marks, the `·` in the marquee, and career dashes. That's borderline over-spread; consider pulling it off the career "—" bullets so the accent stays rare and therefore special.
- 🟡 **`Method` parallax** ([home/Method.tsx](src/components/home/Method.tsx)) drifts the right column ±40px on a rAF loop. Confirm it never causes a hairline misalignment with the left column baseline at intermediate scroll positions on desktop; the effect is subtle enough that killing it entirely would cost little.
- 🟡 **Empty-ish `/get-in-touch` §03** repeats channels already on the homepage contact slab. Fine, but make sure the two never drift (both read `channels` from [links.ts](src/content/links.ts) — good, they won't).
- 🟡 The **grain overlay** at `z-index: 9999` sits above everything including the skip link (`z-100`). It's `pointer-events: none` and only 3.5% multiply, so functionally fine, but consider lowering it below interactive chrome for correctness.

---

## 9. Design & visual — mobile

Mobile has clearly been considered (monogram nav, `svh` units on masthead, coarse-pointer fallback for the work preview, responsive clamps). Check these:

- 🟠 **Nav overflow at ~320–360px.** The `<ul>` of `About · Career · Get in touch` is `flex` with **no wrap**; "Get in touch" in wide-tracked uppercase mono can crowd the `TZ` monogram on the smallest phones. Test at 320px; if tight, either shorten to "Contact", reduce `gap-x-5`, or allow wrap. (Files: [Nav.tsx:31](src/components/Nav.tsx#L31).)
- 🟡 **`Currently` uses `min-h-[40vh]`** ([home/Currently.tsx:17](src/components/home/Currently.tsx#L17)) — `vh` jumps with the mobile URL bar. Switch to `min-h-[40svh]` for stability (you already use `svh` in the masthead — be consistent).
- 🟡 **Long email wrap:** the copy-email display clamps to `1.9rem` min and `break-words` — `hello@touseefzahid.com` should fit, but verify it doesn't break mid-word awkwardly at 320px.
- 🟡 **Off-the-clock collage** on `/about`: confirm the Growth Nexus card (the one colour mark) and the two frames don't leave an awkward gap on phones — the `col-span` logic looks right but eyeball it.
- 🟡 Tap targets: the budget chips and channel rows are generously sized (good). The work-row `↗` super-glyph is decorative — fine.

---

## 10. Assets & imagery

- 🟠 **The photos are stock and monochrome by design**, which is honest *stylistically* but the **alt text claims they depict you** ("Touseef Zahid at work") on the home/career bands. That's both a duplicate-alt SEO issue and a mild factual inaccuracy. Either (a) swap in real photos of you/your workspace, or (b) change alt to describe the actual image neutrally ("A desk and screen, monochrome" / "Close detail of a working setup"). Reserve "Touseef Zahid" alt for the actual `portrait.jpg`.
- 🟡 **Replace stock with real** where it matters most: the `/about` portrait and the home band. Real imagery is the fastest single upgrade from "nice template" to "this is a real person". You already have `assets/real-about-portrait.png` — wire it in (optimize to JPG/WebP first).
- 🟡 **`growth-nexus.png`** is a 900×900 logo shown at `object-contain` — fine. Everything else is well-sized (1200–2400px, progressive JPEG).
- 🟡 Consider serving **WebP/AVIF** — `next/image` will negotiate this automatically at request time on Vercel, so no action needed if deployed there; just don't pre-bake only JPEG if you self-host.

---

## 11. Icons / PWA / misc

- 🟡 **No `apple-icon` and no `manifest`.** `icon.svg` is clean (serif T + brass rule, matches the brand). Add an `src/app/apple-icon.png` (180×180) so iOS home-screen saves look intentional, and optionally a minimal `manifest.webmanifest` (name, theme_color `#0A0A0A`, background `#F7F5F0`) — cheap polish that reads as "finished".
- 🟡 **`favicon.ico` fallback:** `icon.svg` covers modern browsers; a tiny `.ico` helps ancient ones and some crawlers. Optional.
- 🟡 **404 page** ([not-found.tsx](src/app/not-found.tsx)) is on-brand and good. No action.

---

## 12. Prioritized action checklist

**🔴 P0 — before you share the link with anyone**
1. Replace all `TODO(owner)` content in [career.ts](src/content/career.ts) with real roles, case notes, capability marks.
2. Add the real CV at `public/touseef-zahid-cv.pdf` **or** remove the Download slab.
3. Fix the contact env mismatch (`CONTACT_TO`/`CONTACT_FROM` vs `CONTACT_NOTIFY_EMAIL`) and use a verified Resend sender.
4. Turn on Turnstile (both keys) **and** add rate-limiting + a honeypot before enabling Resend.
5. Set real values for `now.reading` / `now.building`.
6. Verify the six Growth Nexus portfolio links resolve.

**🟠 P1 — before real outreach / SEO push**
7. Fix duplicate/false alt text on the photo bands; swap in real photos where possible.
8. Enrich `Person` schema (`image`, `worksFor`, `knowsAbout`, `description`) and add `ProfilePage` to `/about`.
9. Add Twitter card, `authors`/`creator`, `theme-color`/viewport, OG `siteName`/`locale`, explicit `robots` googleBot directives.
10. Set up Google Search Console, verify, submit the sitemap.
11. Remove the unused Supabase secrets from `.env.local`.
12. Fix the `paper/40`–`/50` contrast on ink slabs; add `aria-label` to the copy-email button.
13. Fix the stale "availability" line in `llms.txt`.

**🟡 P2 — polish & competitive edge**
14. Sharpen `/about` prose with specifics only you could write; make the capability matrix honest/asymmetric.
15. Test mobile nav at 320px; switch `Currently` to `svh`.
16. Add `apple-icon`, optional `manifest`, optional `favicon.ico`.
17. Tighten brass usage; validate all schema in Rich Results Test; run Lighthouse mobile on the deployed URL.
18. `BreadcrumbList` on subpages; add cross-links (career→about).

---

*Bottom line: the skeleton is that of a senior engineer, not a template. Ninety percent of the "will this embarrass me" risk is concentrated in the six P0 content/config items — none of them are hard, and once they're done you can share this link with real confidence.*
