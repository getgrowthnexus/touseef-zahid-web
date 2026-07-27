import { site } from "@/lib/tokens";

/**
 * 01 — Masthead. The letterpress name reveal.
 *
 * The name is pressed into the paper (the `.letterpress` treatment) and rises
 * once on load in a slow, weighted stagger — kicker, then each name line, then
 * the standfirst and the availability marker. All motion is CSS keyframes on
 * transform/opacity; this is a server component with zero client JS.
 *
 * Mechanic is unique to this section: nothing else on the site uses the
 * letterpress reveal.
 */
export default function Masthead() {
  return (
    <section
      aria-labelledby="masthead-name"
      className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-[90rem] flex-col justify-center px-6 py-24 md:px-10"
    >
      <p className="rise rise-1 mb-8 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
        {site.role} — {site.location}
      </p>

      <h1
        id="masthead-name"
        className="font-display text-display-xl leading-[0.86] tracking-[-0.03em]"
      >
        <span className="rise rise-2 letterpress block">Touseef</span>
        <span className="rise rise-3 letterpress block">Zahid</span>
      </h1>

      <p className="rise rise-4 mt-10 max-w-[46ch] text-balance font-display text-body-l text-ink-2">
        Websites and web applications, built by hand and made to load fast.
      </p>

      <p className="rise rise-4 mt-14 flex items-center gap-3 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
        <span className="inline-block h-1.5 w-1.5 bg-brass" aria-hidden="true" />
        Available for new work
      </p>
    </section>
  );
}
