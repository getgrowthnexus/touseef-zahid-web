import SectionIndex from "@/components/SectionIndex";
import { stack, now } from "@/content/now";

/**
 * 02 — CURRENTLY (§5.2). An inverted ink slab, ~40vh. A CSS marquee of the
 * stack (a duplicated track translated -50% on loop, paused on hover — no
 * scroll listeners), then three mono lines driven by src/content/now.ts.
 * Server component, zero JS.
 */
export default function Currently() {
  // Doubled so the -50% translate loops seamlessly.
  const track = [...stack, ...stack];

  return (
    <section
      aria-labelledby="currently-heading"
      className="flex min-h-[40svh] flex-col justify-between bg-ink py-10 text-paper"
    >
      <div className="mx-auto w-full max-w-[90rem] px-6 md:px-10">
        <SectionIndex n="02" label="Currently" tone="light" />
        <h2 id="currently-heading" className="sr-only">
          Currently
        </h2>
      </div>

      {/* The marquee runs full-bleed. */}
      <div className="marquee py-6" aria-hidden="true">
        <div className="marquee__track font-display text-[clamp(2rem,6vw,4.5rem)] tracking-[-0.02em]">
          {track.map((item, i) => (
            <span key={i} className="flex items-center">
              <span className="px-8">{item}</span>
              <span className="text-brass">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[90rem] gap-4 px-6 font-mono text-meta uppercase tracking-[0.12em] text-paper/70 md:grid-cols-3 md:px-10">
        <p>
          <span className="text-paper/70">Now</span> — {now.building}
        </p>
        <p>
          <span className="text-paper/70">Reading</span> — {now.reading}
        </p>
        <p>
          <span className="text-paper/70">Since</span> — {now.since}
        </p>
      </div>
    </section>
  );
}
