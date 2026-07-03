"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { CharReveal, EASE } from "@/components/motion/primitives";

/* The canvas loads after the LCP text has painted. */
const BeaconScene = dynamic(() => import("./BeaconScene"), { ssr: false });

/* The dossier opens here. The scene is the beacon — the one bright
   octahedron from the top of the homepage's assembled structure —
   detached and held up for inspection: the person, out of the system. */
export default function AboutHero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-paper">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
      >
        <BeaconScene />
      </motion.div>

      <div className="tz-pad relative z-10 flex flex-1 flex-col justify-center pb-24 pt-32 max-[640px]:pt-24">
        <div className="mx-auto w-full max-w-[1400px]">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-paper" />
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-grey">
              About — the file on the builder
            </span>
          </motion.div>

          <h1 className="mt-8 font-heading text-[clamp(40px,7.6vw,120px)] font-extrabold leading-[0.98] tracking-[-0.03em] max-[420px]:text-[34px]">
            <span className="block">
              <CharReveal text="Self-taught." delay={0.15} />
            </span>
            <span className="block">
              <CharReveal text="Still hands-on." delay={0.5} />
            </span>
          </h1>

          {/* Offset editorial column — same off-axis device as the homepage. */}
          <motion.div
            className="ml-[42%] mt-14 max-w-[44ch] max-[900px]:ml-0 max-[900px]:mt-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
          >
            <p className="text-[17px] leading-[1.75] text-grey">
              The homepage shows the systems. This page is about the person
              who builds them — how a self-taught practice in Karachi became
              an agency, and why one person still carries every project end
              to end.
            </p>
            <a
              href="#record"
              className="tz-link mt-9 inline-block py-2 font-label text-xs font-bold uppercase tracking-[0.18em] text-paper"
            >
              Open the record<span aria-hidden>&ensp;↓</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Instrument strip — the dossier's caption line. */}
      <motion.div
        className="tz-pad relative z-10 border-t border-hairline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 py-5">
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            Subject — <span className="text-paper">Touseef Zahid</span>
          </p>
          <p
            aria-hidden
            className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep max-[640px]:hidden"
          >
            Fig. 01 — Beacon, detached from the structure
          </p>
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-grey">
            Scroll<span aria-hidden> ↓</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
