"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionIndex from "@/components/SectionIndex";
import Photo from "@/components/Photo";
import { work } from "@/content/work";

/**
 * 03 — SELECTED WORK (§5.3). An index, not a card grid: full-width ruled rows
 * (n / name / role / year). On a fine pointer the row inverts (CSS) and a
 * thumbnail follows the cursor with lerped easing and a slight velocity-based
 * rotation — it lags, it doesn't stick. On coarse pointers (or reduced motion)
 * the thumbnail sits inline under each row and nothing tracks the cursor.
 *
 * This is a client component because the cursor follow needs pointer + rAF;
 * everything else on the homepage stays a server component.
 */
export default function Work() {
  const [active, setActive] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanHover(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  // Spring the preview toward the cursor while a row is hovered.
  useEffect(() => {
    if (active === null || !canHover) return;
    const step = () => {
      const p = pos.current;
      const t = target.current;
      const vx = (t.x - p.x) * 0.12;
      const vy = (t.y - p.y) * 0.12;
      p.x += vx;
      p.y += vy;
      const rot = Math.max(-9, Math.min(9, vx * 0.6));
      const el = previewRef.current;
      if (el) {
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${rot}deg)`;
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [active, canHover]);

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (!canHover || !wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      // Offset so the ~360×240 preview trails up-and-right of the cursor.
      target.current = {
        x: e.clientX - rect.left + 28,
        y: e.clientY - rect.top - 130,
      };
    },
    [canHover],
  );

  return (
    <section
      aria-labelledby="work-heading"
      className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
    >
      <SectionIndex n="03" label="Selected work" />
      <h2
        id="work-heading"
        className="mt-6 max-w-[18ch] font-display text-display-l"
      >
        Selected <em>work</em>.
      </h2>

      <div ref={wrapRef} className="relative mt-10 md:mt-16" onPointerMove={onMove}>
        <ul>
          {work.map((p, i) => (
            <li key={p.n} className="border-t border-rule last:border-b">
              <a
                href={p.href}
                target="_blank"
                rel="noopener"
                className="work-row flex flex-col gap-2 px-2 py-7 md:grid md:grid-cols-[4rem_1fr_auto] md:items-baseline md:gap-8"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() =>
                  setActive((a) => (a === i ? null : a))
                }
              >
                <span className="font-mono text-meta uppercase tracking-[0.12em] opacity-60">
                  {p.n}
                </span>
                <span className="font-display text-display-m leading-none">
                  {p.name}{" "}
                  <span aria-hidden="true" className="align-super text-[0.3em] opacity-40">
                    ↗
                  </span>
                </span>
                <span className="font-mono text-meta uppercase tracking-[0.12em] opacity-60">
                  {p.role} <span aria-hidden="true">·</span> {p.tag}
                </span>
              </a>

              {/* Coarse-pointer fallback: the thumbnail inline under the row.
                  Grayscale at rest, colour on tap/hover — mirrors the studio. */}
              {!canHover && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  className="group block px-2 pb-8"
                >
                  <Photo
                    src={p.thumb}
                    alt={p.alt}
                    sizes="(max-width: 768px) 90vw, 360px"
                    className="aspect-[3/2] w-full max-w-[360px] border border-rule grayscale transition duration-500 group-hover:grayscale-0 group-active:grayscale-0"
                  />
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* The cursor-following preview (fine pointers only). Position is driven
            imperatively in rAF; opacity fades with the active row. */}
        {canHover && (
          <div
            ref={previewRef}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-20 aspect-[3/2] w-[360px] border border-rule bg-paper-2 transition-opacity duration-300 ${
              active === null ? "opacity-0" : "opacity-100"
            }`}
          >
            {active !== null && work[active].thumb && (
              <Photo
                src={work[active].thumb!}
                alt=""
                sizes="360px"
                className="h-full w-full"
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
