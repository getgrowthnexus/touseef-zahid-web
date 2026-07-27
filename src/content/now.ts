/**
 * The "alive without a CMS" content (§5.2, §8). One edit here changes the
 * homepage Currently lines and the /get-in-touch availability strip.
 *
 * TODO(owner): keep these current. Flip `available` to false and set
 * `availabilityNote` to e.g. "BOOKED UNTIL SEPT" when you're not taking work.
 */
export const now = {
  available: true,
  availabilityNote: "Available for work — responds within 24h",
  building: "A personal site with no template and no tracking", // NOW:
  reading: "The Pragmatic Programmer", // READING: — TODO(owner)
  since: "2019", // SINCE:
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
