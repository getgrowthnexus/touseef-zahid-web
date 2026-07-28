import { site } from "@/lib/tokens";
import SectionIndex from "@/components/SectionIndex";
import Rule from "@/components/Rule";

/**
 * 01 — MASTHEAD (§5.1). Full viewport, paper. The name set edge to edge on two
 * lines, entering as a letterpress reveal: each line clipped, the glyphs rising
 * from below into place with a 90ms line stagger. Under it a full-bleed rule,
 * then a single mono row: role · location. A thin vertical rule grows on a loop
 * as the scroll cue.
 *
 * The typography is the hero — no image, no gradient. Server component, zero JS.
 * Each line size is tuned to nearly touch the margins; the clip also guards
 * against any horizontal overrun on narrow screens.
 */
export default function Masthead() {
  return (
    <section
      aria-labelledby="masthead-name"
      className="flex min-h-[calc(100svh-4rem)] flex-col md:min-h-[calc(100svh-4.5rem)]"
    >
      <div className="px-6 pt-8 md:px-10">
        <SectionIndex n="01" label="Masthead" />
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 md:px-10">
        <h1
          id="masthead-name"
          className="font-display uppercase leading-[0.86] tracking-[-0.04em]"
        >
          <span className="block overflow-hidden">
            <span className="press text-[clamp(4.25rem,25vw,26rem)]">Touseef</span>
          </span>
          <span className="block overflow-hidden">
            <span className="press press-2 text-[clamp(5.75rem,36vw,36rem)]">
              Zahid
            </span>
          </span>
        </h1>
      </div>

      <Rule />

      <p className="rise rise-1 px-6 py-5 font-mono text-meta uppercase tracking-[0.12em] text-ink-2 md:px-10 md:py-6">
        {site.role} <span aria-hidden="true" className="text-ink-3">·</span>{" "}
        {site.location}
      </p>

      <div className="rise rise-2 flex justify-center pb-8 md:pb-10">
        <span className="scroll-cue block h-12 w-px bg-rule md:h-16" aria-hidden="true" />
      </div>
    </section>
  );
}
