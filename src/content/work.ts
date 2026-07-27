/**
 * Selected work — the homepage index (§5.3). 5–7 entries, newest first.
 *
 * TODO(owner): replace these placeholders with real projects. `thumb` points at
 * an image in /public (asset #3: 3:2, >=1200px wide). Until a real file exists,
 * leave `thumb` undefined and the row shows a labelled placeholder at the right
 * ratio. `href` is optional — omit it and the row is not a link.
 */
export type Project = {
  n: string;
  name: string;
  role: string;
  year: string;
  thumb?: string;
  alt?: string;
  href?: string;
};

export const work: Project[] = [
  { n: "01", name: "Commerce platform", role: "Lead Developer", year: "2026" },
  { n: "02", name: "Analytics dashboard", role: "Lead Developer", year: "2025" },
  { n: "03", name: "Booking system", role: "Lead Developer", year: "2024" },
  { n: "04", name: "Content platform", role: "Lead Developer", year: "2023" },
  { n: "05", name: "Design system", role: "Lead Developer", year: "2022" },
  { n: "06", name: "Marketing site", role: "Lead Developer", year: "2021" },
];
