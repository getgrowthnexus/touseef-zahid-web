"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/* One-pixel reading line across the very top of the viewport — difference
   blend keeps it visible over both ink and paper sections. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-px origin-left bg-paper mix-blend-difference"
    />
  );
}
