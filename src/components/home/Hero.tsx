"use client";

import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { CharReveal, EASE, Magnetic } from "@/components/motion/primitives";

/* The canvas loads after the LCP text has painted. */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/* Pinned arrival scene — 220vh of scroll drives the wireframe structure
   from scattered primitives into an assembled system while the name holds,
   then the text releases upward as the scene hands off to the manifesto. */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [assembled, setAssembled] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 0.85], [1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.5, 0.85], [0, -70]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setAssembled(p > 0.55);
  });

  return (
    <section ref={sectionRef} id="top" className="relative h-[220vh] bg-ink text-paper">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
        >
          <HeroScene scrollProgress={scrollYProgress} />
        </motion.div>

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="tz-pad relative z-10 flex flex-1 flex-col justify-center pb-24 pt-32 max-[640px]:pt-24"
        >
          <div className="mx-auto w-full max-w-[1400px]">
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <span className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-paper" />
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-grey">
                Open for collaborations
              </span>
            </motion.div>

            <h1 className="mt-8 max-w-[12ch] font-heading text-[clamp(64px,10vw,160px)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              <CharReveal text="Touseef Zahid." delay={0.15} />
            </h1>

            <motion.p
              className="mt-7 font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-grey"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Self-taught engineer <span className="text-greyDeep">/</span>{" "}
              Founder of Growth Nexus{" "}
              <span className="text-greyDeep">/</span> Karachi, Pakistan
            </motion.p>

            {/* Offset editorial column — deliberately off the left edge. */}
            <motion.div
              className="ml-[42%] mt-14 max-w-[44ch] max-[900px]:ml-0 max-[900px]:mt-12"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
            >
              <p className="text-[17px] leading-[1.75] text-grey">
                I design and build digital products end to end — brand,
                website, and the platform behind it. Fewer clients, deeper
                work.
              </p>
              <div className="mt-9 flex items-center gap-10 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-6">
                <Magnetic>
                  <a
                    href="#contact"
                    className="tz-link py-2 font-label text-xs font-bold uppercase tracking-[0.18em] text-paper"
                  >
                    Start a project&ensp;
                    <span aria-hidden className="inline-block">
                      ↗
                    </span>
                  </a>
                </Magnetic>
                <a
                  href="#work"
                  className="tz-link py-2 font-label text-xs font-semibold uppercase tracking-[0.18em] text-grey transition-colors duration-200 hover:text-paper"
                >
                  View the work
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Instrument strip — the scene's readout, pinned to the bottom edge. */}
        <motion.div
          className="tz-pad relative z-10 border-t border-hairline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 py-5">
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
              Structure —{" "}
              <span className={assembled ? "text-paper" : "text-grey"}>
                {assembled ? "Assembled" : "Under assembly"}
              </span>
            </p>
            <p
              aria-hidden
              className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep max-[640px]:hidden"
            >
              24.86°N — 67.00°E
            </p>
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-grey">
              Scroll<span aria-hidden> ↓</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
