/**
 * THE single token source for anything that needs tokens in TypeScript
 * (theme-color meta, OG image generation, JSON-LD, etc).
 *
 * The canonical *CSS* tokens live once in `src/app/globals.css` under `@theme`,
 * where Tailwind reads them. These two files are the ONLY places a colour is
 * ever declared. If you find yourself pasting a colour literal or a second
 * `const C = { ... }` object into a component, stop and import from here (or
 * use a Tailwind class / `var(--color-*)`) instead. This is the single biggest
 * thing Growth Nexus got wrong and it must not be repeated.
 */

export const color = {
  ink: "#0A0A0A",
  ink2: "#2E2E2C",
  ink3: "#6B6B66",
  rule: "#D8D4CA",
  paper: "#F7F5F0",
  paper2: "#FFFFFF",
  brass: "#B4924C",
  brassDim: "#8C7139",
} as const;

export const motion = {
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  easeInOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  durFast: 180,
  durBase: 420,
  durSlow: 900,
} as const;

export const site = {
  name: "Touseef Zahid",
  // Owner-specified self-description (overrides the brief's copy guideline on
  // "entrepreneur" — this is his own title, used verbatim in UI, meta and schema).
  role: "Entrepreneur & Lead Developer",
  location: "RYK, PK",
  domain: "touseefzahid.com",
  // Canonical host is www — it matches the primary domain configured in Vercel,
  // so the apex 308s to www at the edge and there is exactly one indexable host.
  // (The apex→www redirect is also enforced in next.config.ts as a safety net.)
  url: "https://www.touseefzahid.com",
  locale: "en_US",
  /** Other spellings of the name, emitted as schema.org `alternateName`. */
  alternateNames: ["touseefzahid"],
  /** The portrait, named after the person so image search can attribute it. */
  portrait: "/img/touseef-zahid-portrait.jpg",
} as const;

/**
 * Search-engine ownership proofs. These are public strings by design — they
 * only prove control of the property to the console that issued them.
 * Google Search Console. The canonical host is www (the apex 308s to it), so
 * verify a Domain property (covers apex + www) or a URL-prefix property for
 * https://www.touseefzahid.com/. Removing this meta tag un-verifies it.
 */
export const verification = {
  google: "a4sZ3tLHWs7abiEnMKMlD-qdi432tpX5UZ6zaq4K3ck",
} as const;

/** Primary navigation. Kept here so nav and footer never drift apart. */
export const nav = [
  { label: "About", href: "/about" },
  { label: "Career", href: "/career" },
  { label: "Get in touch", href: "/get-in-touch" },
] as const;

export const colophon = "Built by hand. Next.js, no template. © 2026";
