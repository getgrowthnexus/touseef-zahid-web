/**
 * Selected work — the homepage index (§5.3). These are Growth Nexus builds
 * (the studio Touseef runs), presented in this site's own restrained voice.
 * Each row links to the full case study on getgrowthnexus.com and shows a
 * thumbnail that mirrors the studio's own (grayscale at rest, colour on hover).
 *
 * `thumb` points at an image in /public/img (3:2). `href` opens the case study.
 * `tag` is the medium/stack shown after the role.
 */
export type Project = {
  n: string;
  name: string;
  role: string;
  tag: string;
  thumb: string;
  alt: string;
  href: string;
};

const base = "https://www.getgrowthnexus.com/portfolio";

export const work: Project[] = [
  {
    n: "01",
    name: "Courier delivery app",
    role: "Lead Developer",
    tag: "Flutter · Mobile",
    thumb: "/img/work-01.jpg",
    alt: "Courier delivery app",
    href: `${base}/shipeast-couriers`,
  },
  {
    n: "02",
    name: "Commerce intelligence plugin",
    role: "Lead Developer",
    tag: "WooCommerce · AI",
    thumb: "/img/work-02.jpg",
    alt: "Commerce intelligence plugin",
    href: `${base}/atwir-brain-engine`,
  },
  {
    n: "03",
    name: "Travel booking platform",
    role: "Lead Developer",
    tag: "WordPress · Travel",
    thumb: "/img/work-03.jpg",
    alt: "Travel booking platform",
    href: `${base}/wallet-flights`,
  },
  {
    n: "04",
    name: "SEO analysis plugin",
    role: "Lead Developer",
    tag: "Plugin · SEO",
    thumb: "/img/work-04.jpg",
    alt: "SEO analysis plugin",
    href: `${base}/seo-insights-plugin`,
  },
  {
    n: "05",
    name: "Voice AI assistant",
    role: "Lead Developer",
    tag: "AI · SaaS",
    thumb: "/img/work-05.jpg",
    alt: "Voice AI assistant",
    href: `${base}/voxedge`,
  },
  {
    n: "06",
    name: "Online learning platform",
    role: "Lead Developer",
    tag: "WordPress · Education",
    thumb: "/img/work-06.jpg",
    alt: "Online learning platform",
    href: `${base}/the-way-bible-institute`,
  },
];
