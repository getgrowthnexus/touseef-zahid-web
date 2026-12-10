/**
 * THE single token source for anything that needs tokens in TypeScript
 * (theme-color meta, OG image generation, JSON-LD, etc).
 *
 * The canonical *CSS* tokens live once in `src/app/globals.css` under `@theme`,
 * where Tailwind reads them. These two files are the ONLY places a colour is
 * ever declared. If you find yourself pasting a colour literal or a second
 * `const C = { ... }` object into a component, stop and import from here (or
 * use a Tailwind class / `var(--color-*)`) instead. `npm run check` fails on a colour
 * literal anywhere else in src/.
 */

export const color = {
  canvas: "#F3F5F1",
  surface: "#FFFFFF",
  ink: "#18201B",
  ink2: "#3B4640",
  muted: "#5B665F",
  rule: "#DDE2DC",
  accent: "#2F5D46",
  accentHover: "#244A38",
  accentSoft: "#E3ECE5",
} as const;

export const motion = {
  easeOut: "cubic-bezier(0.2, 0.7, 0.2, 1)",
  durFast: 150,
  durBase: 400,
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
  /**
   * Other spellings of the name, emitted as schema.org `alternateName` and
   * listed on /faq and in llms.txt. "Touseef" is one romanisation of an Urdu
   * name that is also commonly typed Tauseef, Toseef, Tausif or Tasif, and
   * "Zahid" as Zaheed; answer engines read this list to resolve those
   * spellings to the one entity. Keep it to real variants, not keyword lists.
   */
  alternateNames: [
    "touseefzahid",
    "Tauseef Zahid",
    "Toseef Zahid",
    "Tausif Zahid",
    "Tasif Zahid",
    "Touseef Zaheed",
  ],
  /** The portrait, named after the person so image search can attribute it. */
  portrait: "/img/touseef-zahid-portrait.jpg",
  /** The same portrait cropped above the label printed into the original. */
  portraitCrop: "/img/touseef-zahid-portrait-crop.jpg",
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
