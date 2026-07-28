"use client";

import { useEffect, useRef } from "react";
import SectionIndex from "@/components/SectionIndex";

/**
 * 04 — HOW I WORK (§5.4). A two-column editorial spread. Left: a title, a brass
 * drop cap opening a three-paragraph method statement, and a pull quote that
 * breaks into the gutter. Right: three numbered principles on hairlines.
 *
 * Mechanic: as the section passes, the right column drifts on a slower track
 * than the left (transform only, one IntersectionObserver + rAF). Killed under
 * reduced motion — the columns simply sit still.
 */
const principles: { n: string; head: string; body: string }[] = [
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

export default function Method() {
  const sectionRef = useRef<HTMLElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let active = false;

    const loop = () => {
      const sec = sectionRef.current;
      const right = rightRef.current;
      if (sec && right) {
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = (vh - rect.top) / (vh + rect.height); // ~0→1 as it passes
        const offset = Math.max(-40, Math.min(40, (0.5 - progress) * 80));
        right.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      if (active) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) raf = requestAnimationFrame(loop);
      else cancelAnimationFrame(raf);
    });

    if (sectionRef.current) io.observe(sectionRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="method-heading"
      className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
    >
      <SectionIndex n="04" label="How I work" />

      <div className="mt-8 grid gap-12 md:mt-10 md:grid-cols-[1.15fr_0.85fr] md:gap-24">
        {/* Left — statement */}
        <div>
          <h2
            id="method-heading"
            className="max-w-[14ch] font-display text-display-l"
          >
            How I <em>work</em>.
          </h2>

          <div className="mt-10 max-w-[62ch] space-y-6 text-body-l text-ink-2">
            <p className="dropcap">
              I start from the constraint, not the feature. What does this page
              have to do, on the slowest device that will open it, and what is
              the least it can ship to do that well?
            </p>
            <p>
              From there the work is subtraction. I remove code until the thing
              is as small and as plain as it can be while still being clear to
              the next person who opens the file.
            </p>
            <p>
              I would rather ship something quiet that holds up than something
              loud that needs a rewrite in a year. Most of what I am proud of is
              invisible: the request that never fires, the script that was never
              shipped.
            </p>
          </div>

          <blockquote className="mt-14 max-w-[20ch] font-display text-display-m italic text-ink md:-ml-10">
            “The best part of the page is often the part I left out.”
          </blockquote>
        </div>

        {/* Right — principles, on the slower parallax track */}
        <div ref={rightRef} className="self-start">
          <ul>
            {principles.map((p) => (
              <li
                key={p.n}
                className="border-t border-rule py-8 first:border-t-0 first:pt-0"
              >
                <p className="font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
                  {p.n}
                </p>
                <h3 className="mt-3 font-display text-display-m leading-none">
                  {p.head}
                </h3>
                <p className="mt-3 max-w-[34ch] text-body text-ink-2">
                  {p.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
