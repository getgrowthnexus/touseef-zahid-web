/**
 * "How I work" — the homepage method statement, its pull quote and the three
 * principles. Moved out of the old Method component unchanged, word for word.
 */
export const methodStatement: string[] = [
  "I start from the constraint, not the feature. What does this page have to do, on the slowest device that will open it, and what is the least it can ship to do that well?",
  "From there the work is subtraction. I remove code until the thing is as small and as plain as it can be while still being clear to the next person who opens the file.",
  "I would rather ship something quiet that holds up than something loud that needs a rewrite in a year. Most of the best work is invisible: the request that never fires, the script that was never shipped.",
];

export const methodQuote = "The best part of the page is often the part I left out.";

export const principles: { n: string; head: string; body: string }[] = [
  {
    n: "i",
    head: "Measure first",
    body: "I profile before I optimise. A guess about performance is usually wrong, and usually expensive.",
  },
  {
    n: "ii",
    head: "Fewer tools",
    body: "I reach for what I already know well. A new dependency earns its place or it does not ship.",
  },
  {
    n: "iii",
    head: "Leave it better",
    body: "I write for whoever reads the code next. Often that person is me, six months on.",
  },
];
