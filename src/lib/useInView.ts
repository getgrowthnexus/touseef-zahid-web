"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The one reveal primitive (§4.4). Observes an element, flips `inView` true on
 * the first intersection, then unobserves — nothing re-animates on scroll-up.
 * Reduced-motion is handled in CSS (the .reveal class rests visible), so this
 * hook stays simple and does no matchMedia work.
 */
export function useInView<T extends Element = HTMLElement>(
  options?: IntersectionObserverInit,
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.unobserve(el);
        }
      },
      options ?? { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [options]);

  return { ref, inView };
}
