/**
 * The ledger (§5.5 preview, §7 full). Newest first.
 *
 * TODO(owner): this is placeholder scaffolding in the right shape — replace with
 * real roles, organisations, dates, and 2–3 *shipped* things per role (what you
 * shipped, not what you were "responsible for"). No invented numbers anywhere:
 * the case notes below leave metrics blank until you supply real ones (asset #8).
 */
export type Role = {
  year: string;
  role: string;
  org: string;
  dates: string;
  shipped: string[];
};

export const career: Role[] = [
  {
    year: "2023",
    role: "Lead Developer",
    org: "TODO(owner): organisation",
    dates: "2023 — present",
    shipped: [
      "TODO(owner): a thing you shipped, in one line",
      "TODO(owner): another shipped thing",
    ],
  },
  {
    year: "2021",
    role: "Senior Developer",
    org: "TODO(owner): organisation",
    dates: "2021 — 2023",
    shipped: [
      "TODO(owner): a thing you shipped",
      "TODO(owner): another shipped thing",
    ],
  },
  {
    year: "2019",
    role: "Developer",
    org: "TODO(owner): organisation",
    dates: "2019 — 2021",
    shipped: ["TODO(owner): a thing you shipped"],
  },
];

/** Capability matrix (§7.2). A cell is true where the mark shows. Honest, not a
 *  skill bar. TODO(owner): tune rows and marks. */
export type Capability = { label: string; build: boolean; lead: boolean; advise: boolean };
export const capabilities: Capability[] = [
  { label: "Frontend architecture", build: true, lead: true, advise: true },
  { label: "Design systems", build: true, lead: true, advise: true },
  { label: "Performance", build: true, lead: true, advise: true },
  { label: "Backend / APIs", build: true, lead: true, advise: false },
  { label: "Databases", build: true, lead: false, advise: true },
  { label: "Accessibility", build: true, lead: true, advise: true },
  { label: "Team mentoring", build: false, lead: true, advise: true },
];

/** Case notes (§7.3). Real numbers only — left blank until supplied. */
export type CaseNote = {
  problem: string;
  constraint: string;
  did: string;
  result: string; // keep qualitative unless a real number exists (asset #8)
};
export const caseNotes: CaseNote[] = [
  {
    problem: "TODO(owner): the problem, in one sentence.",
    constraint: "TODO(owner): the constraint you worked under.",
    did: "TODO(owner): what you actually did.",
    result: "TODO(owner): the measurable result — real numbers only.",
  },
  {
    problem: "TODO(owner): the problem, in one sentence.",
    constraint: "TODO(owner): the constraint you worked under.",
    did: "TODO(owner): what you actually did.",
    result: "TODO(owner): the measurable result — real numbers only.",
  },
  {
    problem: "TODO(owner): the problem, in one sentence.",
    constraint: "TODO(owner): the constraint you worked under.",
    did: "TODO(owner): what you actually did.",
    result: "TODO(owner): the measurable result — real numbers only.",
  },
];

/** CV file in /public. TODO(owner): drop the real PDF and update the meta line. */
export const cv = {
  href: "/touseef-zahid-cv.pdf",
  meta: "PDF · updated Jul 2026",
} as const;
