import { site } from "@/lib/tokens";
import SectionIndex from "@/components/SectionIndex";
import Rule from "@/components/Rule";

/**
 * 01 — MASTHEAD (§5.1). Full viewport, paper. The name set edge to edge on two
 * lines, entering as a letterpress reveal: each line clipped, the glyphs rising
 * from below into place with a 90ms line stagger. Under it a full-bleed rule,
 * then the mono row with the availability word carrying the site's one italic
 * serif accent. A thin vertical rule grows on a loop as the scroll cue.
 *
 * The typography is the hero — no image, no gradient. Server component, zero JS.
 * Each line size is tuned to nearly touch the margins; the clip also guards
 * against any horizontal overrun on narrow screens.
 */
export default function Masthead() {
  return (
    <section
      aria-labelledby="masthead-name"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col"
    >
      <div className="px-6 pt-8 md:px-10">
        <SectionIndex n="01" label="Masthead" />
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 md:px-10">
        <h1
          id="masthead-name"
          className="font-display uppercase leading-[0.9] tracking-[-0.04em]"
        >
          <span className="block overflow-hidden">
            <span className="press text-[clamp(3rem,22vw,26rem)]">Touseef</span>
          </span>
          <span className="block overflow-hidden">
            <span className="press press-2 text-[clamp(3.75rem,31vw,36rem)]">
              Zahid
            </span>
          </span>
        </h1>
      </div>

      <Rule />

      <p className="rise rise-1 px-6 py-6 font-mono text-meta uppercase tracking-[0.12em] text-ink-2 md:px-10">
        {site.role} <span aria-hidden="true" className="text-ink-3">·</span>{" "}
        {site.location}{" "}
        <span aria-hidden="true" className="text-ink-3">·</span>{" "}
        <span className="font-display text-[1.55em] normal-case italic leading-none tracking-normal text-brass">
          Available
        </span>
      </p>

      <div className="rise rise-2 flex justify-center pb-10">
        <span className="scroll-cue block h-16 w-px bg-rule" aria-hidden="true" />
      </div>
    </section>
  );
}
