/**
 * Every outbound link and the published email, in one place (§11). Nav, footer,
 * /get-in-touch and the homepage contact section all read from here.
 *
 * Social presence is deliberately narrow: Instagram, email, GitHub — nothing else.
 * TODO(owner): confirm the email address (uses the site domain by default).
 */
export const links = {
  email: "hello@touseefzahid.com",
  github: "https://github.com/infogrowthnexus-tech",
  instagram: "https://www.instagram.com/onemanprophecy/",
  /**
   * schema.org `sameAs` for the Person node: every public page that is about
   * this same person. Add a profile here the day it is live and carries the
   * name "Touseef Zahid" (LinkedIn, YouTube, X…), never before.
   */
  profiles: [
    "https://getgrowthnexus.com/about",
    "https://www.onemanprophecy.com",
    "https://www.instagram.com/onemanprophecy/",
    "https://github.com/infogrowthnexus-tech",
  ],
} as const;

/** The channel rows used on the homepage contact slab and /get-in-touch §3. */
export const channels: { label: string; href: string; meta: string }[] = [
  { label: "Email", href: `mailto:${links.email}`, meta: links.email },
  { label: "Instagram", href: links.instagram, meta: "@onemanprophecy" },
  { label: "GitHub", href: links.github, meta: "github.com/infogrowthnexus-tech" },
];
