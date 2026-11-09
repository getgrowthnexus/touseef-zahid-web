/**
 * The "alive without a CMS" content (§5.2, §8). One edit here changes the
 * homepage Currently lines and the /get-in-touch availability strip.
 *
 * TODO(owner): keep these current. `responseNote` is deliberately open-ended —
 * the site promises no turnaround time and never states an
 * "available / not available" status.
 */
export const now = {
  responseNote: "Will get back as soon as possible",
  building: "Web software at Growth Nexus", // NOW: — keep current
  reading: "Designing Data-Intensive Applications", // READING: — TODO(owner): swap to what you're actually reading
  since: "2021", // SINCE: first freelance work — matches career.ts and getgrowthnexus.com/about
} as const;

/** The stack marquee — what he actually works in (§5.2). TODO(owner): trim/add. */
export const stack: string[] = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Postgres",
  "Supabase",
  "Tailwind v4",
  "Vercel",
  "Node 22",
];
