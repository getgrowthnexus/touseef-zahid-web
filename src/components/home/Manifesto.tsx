"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";

/* The point of view, told once. Scroll lights the words in reading order —
   the sentence is earned, not dropped. Real facts only: Jamaica = ShipEast,
   Nigeria = ATWIR, Finland = shipped SaaS platform, Karachi = home. */
const MANIFESTO =
  "I taught myself to build — first on borrowed platforms, then in code, until the practice became an agency. The work now travels further than I do: a delivery network in Jamaica, a publishing engine in Nigeria, a SaaS platform in Finland — all engineered from Karachi. Distance was never the hard part. Craft is.";

const WORDS = MANIFESTO.split(" ");

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [lit, setLit] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    /* Words finish lighting at 88% so the finished sentence holds a beat
       before the scene releases. */
    setLit(Math.round(Math.min(Math.max(p / 0.88, 0), 1) * WORDS.length));
  });

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className={`relative bg-ink text-paper ${reduced ? "" : "h-[280vh]"}`}
    >
      <div
        className={`tz-pad flex flex-col justify-center overflow-hidden ${
          reduced ? "py-32 max-[640px]:py-20" : "sticky top-0 h-svh"
        }`}
      >
        <div className="mx-auto w-full max-w-[1400px]">
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            Point of view
          </p>

          <p className="mt-10 max-w-[26ch] font-heading text-[clamp(28px,4.4vw,64px)] font-bold leading-[1.22] tracking-[-0.02em]">
            {WORDS.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className={`transition-colors duration-300 ${
                  reduced || i < lit ? "text-paper" : "text-paper/[0.14]"
                }`}
              >
                {word}
                {i < WORDS.length - 1 ? " " : null}
              </span>
            ))}
          </p>

          {/* Reading-progress hairline — fills with the sentence. */}
          {!reduced && (
            <div className="mt-14 h-px w-full max-w-[420px] bg-hairline">
              <motion.div
                style={{ scaleX: progress }}
                className="h-full origin-left bg-paper"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
