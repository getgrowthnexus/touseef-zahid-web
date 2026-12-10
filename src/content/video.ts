/**
 * The intro video on /about. A motion-typography piece rendered with Remotion
 * from facts already on this site (no voice, no music, nothing invented): the
 * name and title, Growth Nexus, the 2021 → 2023 path, the six shipped
 * products and the stack. Self-hosted, so it needs no third-party embed and
 * no CSP change. The transcript below is exactly the on-screen text, rendered
 * on the page and used as the VideoObject transcript.
 *
 * A vertical cut (1080 × 1920) sits beside it for YouTube Shorts, Instagram
 * Reels and LinkedIn. Uploading it there is the owner's step.
 */
export const introVideo = {
  id: "touseef-zahid-intro",
  title: "Touseef Zahid — Entrepreneur & Lead Developer, founder of Growth Nexus",
  description:
    "A 30-second introduction to Touseef Zahid: developer and entrepreneur from Rahim Yar Khan, Pakistan, founder of Growth Nexus, and the products he has shipped — ShipEast, Atwir Brain Engine, Wallet Flights, SEO Insights, VoxEdge and The Way Bible Institute.",
  src: "/video/touseef-zahid-intro.mp4",
  verticalSrc: "/video/touseef-zahid-intro-vertical.mp4",
  poster: "/video/touseef-zahid-intro-poster.jpg",
  width: 1920,
  height: 1080,
  /** ISO 8601 duration of the rendered file (31 s). */
  duration: "PT31S",
  uploadDate: "2026-12-10",
  transcript: [
    "Touseef Zahid. Entrepreneur & Lead Developer.",
    "Founder, Growth Nexus — a digital product studio in Rahim Yar Khan, Pakistan: apps, websites and AI automation for clients worldwide.",
    "2021: freelance developer, WordPress and Flutter. 2023: founded Growth Nexus. Today: production web software, end to end.",
    "Selected work, as Lead Developer: ShipEast, a Flutter courier delivery app. Atwir Brain Engine, a WooCommerce AI plugin. Wallet Flights, a travel booking platform. SEO Insights, a WordPress SEO plugin. VoxEdge, a voice AI assistant. The Way Bible Institute, an online learning platform.",
    "Works in Next.js, React, TypeScript, Postgres, WordPress, Flutter and AI.",
    "Touseef Zahid — touseefzahid.com. Founder, Growth Nexus — getgrowthnexus.com.",
  ],
} as const;
