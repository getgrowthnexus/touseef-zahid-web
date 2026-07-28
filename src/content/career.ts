/**
 * The ledger (§5.5 preview, §7 full). Newest first.
 *
 * An honest, single-track founder arc: freelance web work that became Growth
 * Nexus, the studio Touseef runs. The named builds are the real projects also
 * listed on the homepage (see src/content/work.ts) and live on
 * getgrowthnexus.com. No invented third-party employers and no invented
 * numbers — case-note results stay qualitative until real metrics exist.
 *
 * TODO(owner): tune the dates/role titles to match your real timeline — the
 * structure and the shipped work are true; only the year boundaries are a draft.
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
    year: "2022",
    role: "Founder & Lead Developer",
    org: "Growth Nexus",
    dates: "2022 — present",
    shipped: [
      "Founded and lead the studio — design, architecture and delivery on every build",
      "Shipped VoxEdge (voice AI assistant) and Atwir Brain Engine (WooCommerce commerce-intelligence plugin) end to end",
      "Delivered ShipEast, a Flutter courier app, plus travel, education and SEO platforms for clients",
    ],
  },
  {
    year: "2020",
    role: "Lead Developer",
    org: "Freelance & contract",
    dates: "2020 — 2022",
    shipped: [
      "Built and shipped production WordPress, WooCommerce and custom web software for clients",
      "Owned projects end to end — scope, build, launch and handover",
    ],
  },
  {
    year: "2019",
    role: "Web Developer",
    org: "Freelance",
    dates: "2019 — 2020",
    shipped: [
      "Started building for the web — WordPress and WooCommerce foundations",
      "The groundwork that became Growth Nexus",
    ],
  },
];

/** Capability matrix (§7.2). Honest and asymmetric — the gaps are what make the
 *  marks believable. A cell is true where the mark shows. */
export type Capability = { label: string; build: boolean; lead: boolean; advise: boolean };
export const capabilities: Capability[] = [
  { label: "Frontend architecture", build: true, lead: true, advise: true },
  { label: "WordPress / WooCommerce", build: true, lead: true, advise: true },
  { label: "AI integration", build: true, lead: true, advise: true },
  { label: "Backend / APIs", build: true, lead: true, advise: false },
  { label: "Performance", build: true, lead: true, advise: false },
  { label: "Databases", build: true, lead: false, advise: false },
  { label: "Mobile (Flutter)", build: true, lead: false, advise: false },
  { label: "Team & delivery", build: false, lead: true, advise: true },
];

/** Case notes (§7.3). Real projects, qualitative results — no invented numbers. */
export type CaseNote = {
  problem: string;
  constraint: string;
  did: string;
  result: string; // keep qualitative unless a real number exists
};
export const caseNotes: CaseNote[] = [
  {
    problem: "A voice AI assistant had to feel instant — a conversation, not a form that talks back.",
    constraint: "A tight real-time latency budget layered on top of third-party speech and LLM APIs.",
    did: "Built the SaaS end to end — a streaming architecture and a UI that hides the round-trips.",
    result: "Shipped as VoxEdge; exchanges feel continuous rather than turn-by-turn.",
  },
  {
    problem: "Store owners had all the sales data and no time to read any of it.",
    constraint: "Had to run inside WooCommerce without slowing the store or touching checkout.",
    did: "Built a plugin that turns raw commerce data into plain-language answers on demand.",
    result: "Shipped as Atwir Brain Engine; merchants get the insight in a sentence, not a spreadsheet.",
  },
  {
    problem: "A courier operation was coordinating every delivery by phone and paper.",
    constraint: "One codebase had to serve both drivers and dispatch across Android and iOS.",
    did: "Built the Flutter app end to end — live tracking, assignment and status flow.",
    result: "Shipped as ShipEast; deliveries move through one app instead of a chain of calls.",
  },
];
