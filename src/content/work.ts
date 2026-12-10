/**
 * Selected work — the homepage index (§5.3). These are Growth Nexus builds
 * (the studio Touseef runs), presented in this site's own restrained voice.
 * Each row links to the full case study on getgrowthnexus.com and shows a
 * branded cover (named touseef-zahid-<project> for image search) that mirrors the studio's own (grayscale at rest, colour on hover).
 *
 * `thumb` points at an image in /public/img (3:2). `href` opens the case study.
 * `tag` is the medium/stack shown after the role.
 */
export type Project = {
  n: string;
  name: string;
  /** The product's own name, for structured data and the video. */
  product: string;
  role: string;
  tag: string;
  thumb: string;
  alt: string;
  href: string;
};

// Apex, no www: the agency's canonical origin, so links never pass a redirect.
const base = "https://getgrowthnexus.com/portfolio";

export const work: Project[] = [
  {
    n: "01",
    name: "Courier delivery app",
    product: "ShipEast",
    role: "Lead Developer",
    tag: "Flutter · Mobile",
    thumb: "/img/touseef-zahid-shipeast-courier-app.webp",
    alt: "ShipEast courier delivery app (Flutter, iOS and Android) — built by Touseef Zahid",
    href: `${base}/shipeast-couriers`,
  },
  {
    n: "02",
    name: "Commerce intelligence plugin",
    product: "Atwir Brain Engine",
    role: "Lead Developer",
    tag: "WooCommerce · AI",
    thumb: "/img/touseef-zahid-atwir-brain-engine.webp",
    alt: "Atwir Brain Engine, a WooCommerce AI commerce-intelligence plugin — built by Touseef Zahid",
    href: `${base}/atwir-brain-engine`,
  },
  {
    n: "03",
    name: "Travel booking platform",
    product: "Wallet Flights",
    role: "Lead Developer",
    tag: "WordPress · Travel",
    thumb: "/img/touseef-zahid-wallet-flights.webp",
    alt: "Wallet Flights travel booking platform — built by Touseef Zahid",
    href: `${base}/wallet-flights`,
  },
  {
    n: "04",
    name: "SEO analysis plugin",
    product: "SEO Insights",
    role: "Lead Developer",
    tag: "Plugin · SEO",
    thumb: "/img/touseef-zahid-seo-insights-plugin.webp",
    alt: "SEO Insights, a WordPress SEO analysis plugin — built by Touseef Zahid",
    href: `${base}/seo-insights-plugin`,
  },
  {
    n: "05",
    name: "Voice AI assistant",
    product: "VoxEdge",
    role: "Lead Developer",
    tag: "AI · SaaS",
    thumb: "/img/touseef-zahid-voxedge-voice-ai.webp",
    alt: "VoxEdge voice AI assistant — built by Touseef Zahid",
    href: `${base}/voxedge`,
  },
  {
    n: "06",
    name: "Online learning platform",
    product: "The Way Bible Institute",
    role: "Lead Developer",
    tag: "WordPress · Education",
    thumb: "/img/touseef-zahid-the-way-bible-institute.webp",
    alt: "The Way Bible Institute online learning platform — built by Touseef Zahid",
    href: `${base}/the-way-bible-institute`,
  },
];
