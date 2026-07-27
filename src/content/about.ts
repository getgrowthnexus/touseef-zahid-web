/**
 * /about content (§6). The prose is a DRAFT written in the brief's voice —
 * understated, first person, concrete — as a starting point.
 *
 * TODO(owner): this is where your 10 bio answers go. Replace the draft with the
 * real thing; edit freely. Nothing here states a fact about your history that I
 * could not know — it's about method, which is safe to draft and easy to correct.
 */

/** §1 portrait statement (display-l). */
export const statement =
  "I build websites and web applications, and I keep them fast.";

/** §1 print-credit caption hanging in the gutter under the photo. */
export const portraitCaption = "RYK, Pakistan · TODO(owner): swap for your portrait";

/** §2 the long version. One paragraph per entry; the first gets the drop cap. */
export const longVersion: string[] = [
  "I am a developer. I write the front end and the back end, and I care most about the part a person actually feels: how quickly the page arrives, how little it asks of their device, and whether the thing does what it says.",
  "I work with a small set of tools I trust rather than a long list I can name. Most of my work is built with Next.js, TypeScript and Postgres, styled by hand. I would rather know a few tools deeply than reach for a new one every quarter.",
  "The discipline I hold to is weight. A page that ships less code renders sooner, drains less battery, and breaks in fewer ways. I measure the bytes, I keep them down, and I treat a regression in load time as a bug, not a detail.",
  "I write plainly, in code and in prose. I prefer a short function with an obvious name to a clever one. When I lead, I try to leave the codebase easier to work in than I found it, and to let the people around me ship without waiting on me.",
];

/** §2 pull quote, breaks the margin, display-m italic. */
export const pullQuote =
  "I would rather know a few tools deeply than name a long list.";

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
    years: "6y",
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
    years: "6y",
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

/** §4 off-the-clock captions (photos are placeholders until asset #4 arrives). */
export const offTheClock: { alt: string; caption: string }[] = [
  { alt: "TODO(owner): photo 1", caption: "TODO(owner): a caption" },
  { alt: "TODO(owner): photo 2", caption: "TODO(owner): a caption" },
  { alt: "TODO(owner): photo 3", caption: "TODO(owner): a caption" },
];
