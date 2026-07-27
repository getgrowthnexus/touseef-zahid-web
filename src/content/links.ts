/**
 * Every outbound link and the published email, in one place (§11). Nav, footer,
 * /get-in-touch and the homepage contact section all read from here.
 *
 * TODO(owner): confirm these. The email uses the site domain; the social handles
 * are best-guesses — replace with the real ones. WhatsApp expects a full
 * international number with no symbols in the wa.me path.
 */
export const links = {
  email: "hello@touseefzahid.com",
  github: "https://github.com/touseefzahid",
  linkedin: "https://www.linkedin.com/in/touseefzahid",
  whatsapp: "https://wa.me/920000000000", // TODO(owner): real number
} as const;

/** The channel rows used on the homepage contact slab and /get-in-touch §3. */
export const channels: { label: string; href: string; meta: string }[] = [
  { label: "Email", href: `mailto:${links.email}`, meta: links.email },
  { label: "GitHub", href: links.github, meta: "github.com/touseefzahid" },
  { label: "LinkedIn", href: links.linkedin, meta: "in/touseefzahid" },
  { label: "WhatsApp", href: links.whatsapp, meta: "Message directly" },
];
