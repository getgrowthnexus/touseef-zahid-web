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

/** Images cleared for use with coverage: the portrait plus the project covers. */
export const pressImages = [
  { src: site.portrait, alt: "Touseef Zahid, entrepreneur and lead developer, founder of Growth Nexus", label: "Portrait (1200 × 1600)" },
  ...work.map((w) => ({ src: w.thumb, alt: w.alt, label: `${w.name} cover (1400 × 933)` })),
];
