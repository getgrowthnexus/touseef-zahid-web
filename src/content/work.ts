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

// `thumb` currently points at monochrome stock (3:2) standing in for real
// project shots. TODO(owner): replace each file in /public/img with a real
// screenshot/photo at 3:2, >=1200px wide — filenames can stay the same.
export const work: Project[] = [
  { n: "01", name: "Commerce platform", role: "Lead Developer", year: "2026", thumb: "/img/work-01.jpg", alt: "Commerce platform — project image (placeholder)" },
  { n: "02", name: "Analytics dashboard", role: "Lead Developer", year: "2025", thumb: "/img/work-02.jpg", alt: "Analytics dashboard — project image (placeholder)" },
  { n: "03", name: "Booking system", role: "Lead Developer", year: "2024", thumb: "/img/work-03.jpg", alt: "Booking system — project image (placeholder)" },
  { n: "04", name: "Content platform", role: "Lead Developer", year: "2023", thumb: "/img/work-04.jpg", alt: "Content platform — project image (placeholder)" },
  { n: "05", name: "Design system", role: "Lead Developer", year: "2022", thumb: "/img/work-05.jpg", alt: "Design system — project image (placeholder)" },
  { n: "06", name: "Marketing site", role: "Lead Developer", year: "2021", thumb: "/img/work-06.jpg", alt: "Marketing site — project image (placeholder)" },
];
