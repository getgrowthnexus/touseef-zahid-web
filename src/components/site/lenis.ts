import type Lenis from "lenis";

/* Shared handle so the navbar can stop/start smooth scroll while the
   mobile menu is open. Set by PublicShell, null when Lenis is inactive
   (SSR, reduced motion). */
export const lenisStore: { current: Lenis | null } = { current: null };
