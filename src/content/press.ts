/**
 * /press — the bio and facts in ready-to-quote form, for journalists, event
 * organisers, directories and answer engines. Third person on purpose: this is
 * the copy other people paste, unlike /about which is his own first-person voice.
 * Every fact matches /about, /career and getgrowthnexus.com/about.
 */
import { site } from "@/lib/tokens";
import { work } from "@/content/work";

export const shortBio =
  "Touseef Zahid is a developer and entrepreneur from Rahim Yar Khan, Pakistan, and the founder and lead developer of Growth Nexus, a digital product studio building apps, websites and AI automation for clients worldwide.";

export const longBio: string[] = [
  "Touseef Zahid is a developer and entrepreneur based in Rahim Yar Khan (RYK), Punjab, Pakistan. He is the founder and lead developer of Growth Nexus, a digital product studio that builds cross-platform mobile apps, high-performance websites, AI-driven automation and SEO for businesses worldwide.",
  "He began as a freelance developer in 2021, taking on WordPress and Flutter projects with one rule: ship what was promised, when it was promised. As repeat work and referrals grew, he formed Growth Nexus in 2023.",
  "His shipped work includes VoxEdge, a voice AI assistant; Atwir Brain Engine, an AI commerce-intelligence plugin for WooCommerce; ShipEast, a Flutter courier app for iOS and Android; and travel, education and SEO platforms. He writes most of his work in Next.js, TypeScript and Postgres, and is known for fast, lightweight, hand-built software.",
];

export const facts: { label: string; value: string }[] = [
  { label: "Name", value: site.name },
  { label: "Also written", value: "touseefzahid" },
  { label: "Role", value: "Founder & Lead Developer, Growth Nexus" },
  { label: "Based in", value: "Rahim Yar Khan (RYK), Punjab, Pakistan" },
  { label: "Working since", value: "2021 (freelance) · Growth Nexus since 2023" },
  { label: "Works in", value: "Next.js, React, TypeScript, Postgres, WordPress, Flutter, AI" },
  { label: "Website", value: "touseefzahid.com" },
  { label: "Studio", value: "getgrowthnexus.com" },
];

/**
 * Graphics made for the site (stills from the intro video): typeset facts, not
 * photos, so every word in them is one already stated on this site.
 */
export const graphics = [
  { src: "/img/touseef-zahid-entrepreneur-lead-developer.webp", alt: "Touseef Zahid — Entrepreneur & Lead Developer, name card with portrait", label: "Name card (1500 × 1000)" },
  { src: "/img/touseef-zahid-founder-growth-nexus.webp", alt: "Touseef Zahid, founder of Growth Nexus, a digital product studio in Rahim Yar Khan, Pakistan", label: "Founder of Growth Nexus (1500 × 1000)" },
  { src: "/img/touseef-zahid-career-timeline.webp", alt: "Touseef Zahid career timeline: freelance developer in 2021, founded Growth Nexus in 2023", label: "Career timeline (1500 × 1000)" },
  { src: "/img/touseef-zahid-tech-stack.webp", alt: "Touseef Zahid tech stack: Next.js, React, TypeScript, Postgres, WordPress, Flutter and AI", label: "Tech stack (1500 × 1000)" },
];

/** Images cleared for use with coverage: the portrait, the graphics, then the project covers. */
export const pressImages = [
  { src: site.portrait, alt: "Touseef Zahid, entrepreneur and lead developer, founder of Growth Nexus", label: "Portrait (1200 × 1600)" },
  ...graphics,
  ...work.map((w) => ({ src: w.thumb, alt: w.alt, label: `${w.name} cover (1400 × 933)` })),
];
