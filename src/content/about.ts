/**
 * /about content (§6). First person, direct, founder-forward — Touseef's own
 * voice, not an employee bio: a developer who became an entrepreneur and now
 * builds and leads Growth Nexus. The story is his real arc (freelance →
 * founding the studio → the products he's shipped); no invented metrics.
 *
 * Owner rule: never open a line by announcing the self ("I'm Touseef", "I am a
 * …"). Presence comes from the work described, not from a label — indirect,
 * plain, and still unmistakably his.
 */

/** §1 portrait statement (display-l) — a line that stands on its own. */
export const statement =
  "I stopped building other people's ideas and started building my own.";

/** §1 print-credit caption hanging in the gutter under the photo. */
export const portraitCaption = "Touseef Zahid · RYK, Pakistan";

/** §2 the long version. One paragraph per entry; the first gets the drop cap. */
export const longVersion: string[] = [
  "Growth Nexus is the studio behind the work — built from nothing, still run day to day, still with the code written by hand. The title on the door changed over the years; the habit of building never did. I write the front end and the back end myself, and I care most about the part a person actually feels — how fast the page arrives and whether the thing does what it says.",
  "I didn't get here in a straight line. I started freelance, taking on whatever came, learning on deadline and in public. I said yes to hard briefs, missed a few, shipped more, and slowly worked out what I was actually good at. At some point building other people's ideas taught me how to build my own — and Growth Nexus is what came out of that.",
  "Since then I've shipped real products end to end: a voice AI assistant, a commerce-intelligence plugin for WooCommerce, a Flutter courier app, travel and learning platforms. Most of it is Next.js, TypeScript and Postgres, styled by hand. I'd still rather know a few tools deeply than collect a long list I can name.",
  "The standard I hold to is weight. A page that ships less code arrives sooner, asks less of someone's device, and breaks in fewer ways — so I measure the bytes and I keep them down. That's how I build, and it's how I run the studio: leave the work, and the people, better than I found them.",
];

/** §2 pull quote, breaks the margin, display-m italic. */
export const pullQuote =
  "Building other people's ideas taught me how to build my own.";

/** §3 instruments — the honest specimen table. On hover a row reveals one line. */
export type Instrument = { tool: string; years: string; use: string; note: string };
export const instruments: Instrument[] = [
  {
    tool: "Next.js",
    years: "5y",
    use: "The frame for nearly everything I ship",
    note: "Because I want the server and the client in one place, and static by default.",
  },
  {
    tool: "TypeScript",
    years: "5y",
    use: "Every line, front and back",
    note: "Because the compiler catches the mistakes I would otherwise ship at 2am.",
  },
  {
    tool: "Tailwind v4",
    years: "3y",
    use: "Layout and rhythm",
    note: "Because I got tired of naming things.",
  },
  {
    tool: "Postgres",
    years: "5y",
    use: "The data, when there is data",
    note: "Because it is boring, and boring is what you want holding your records.",
  },
  {
    tool: "Vercel",
    years: "4y",
    use: "Where it runs",
    note: "Because a push should be a deploy and nothing more.",
  },
];

/** §4 off-the-clock. Two quiet frames and one card for the studio I run. */
export const offTheClock: { alt: string; caption: string }[] = [
  { alt: "An open book on a table", caption: "Off the clock — reading" },
  { alt: "A quiet cup, away from the screen", caption: "Off the clock — slow mornings" },
  { alt: "Growth Nexus logo — the digital product studio founded by Touseef Zahid", caption: "Growth Nexus — the studio I run" },
];
