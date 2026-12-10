"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The one reveal primitive. Content is server-rendered visible; on mount the
 * hook "arms" (hides) an element only if it is still below the fold, then
 * reveals it on first intersection and unobserves — nothing re-animates on
 * scroll-up. Above-the-fold content and no-JS visitors never see it hidden.
 * Reduced motion: never arms.
 */
export function useInView<T extends Element = HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"idle" | "armed" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, state };
}
