"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { lenisStore } from "./lenis";

/* Root-relative hrefs so every link works from any route, not just "/". */
const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Story", href: "/#story" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Now", href: "/#now" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll (and pause Lenis) while the overlay menu is open;
     close it if the viewport grows past the hamburger breakpoint mid-open. */
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 901px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenisStore.current?.stop();
    return () => {
      desktop.removeEventListener("change", onChange);
      document.body.style.overflow = prevOverflow;
      lenisStore.current?.start();
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-colors duration-300 ${
          scrolled && !open
            ? "border-b border-hairline bg-ink/85 backdrop-blur-[10px]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`tz-pad flex items-center justify-between text-paper [transition:height_0.25s_ease] ${
            scrolled ? "h-[64px]" : "h-[84px]"
          }`}
        >
          <Link
            href="/"
            className="relative z-50 -my-2.5 py-2.5 font-heading text-[18px] font-bold tracking-[-0.01em] text-paper"
          >
            Touseef Zahid<span className="text-grey">.</span>
          </Link>

          <div className="flex items-center gap-12 max-[1024px]:gap-8">
            <ul className="flex items-center gap-9 max-[900px]:hidden">
              {NAV_LINKS.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="tz-link py-1 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-grey transition-colors duration-200 hover:text-paper"
                  >
                    <span className="mr-2 text-[9px] text-greyDeep">
                      0{i + 1}
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/#contact"
              className="tz-link py-1 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-paper max-[900px]:hidden"
            >
              Start a project ↗
            </Link>

            <button
              type="button"
              aria-expanded={open}
              aria-controls="tz-mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative z-50 hidden h-11 w-11 items-center justify-center max-[900px]:flex"
            >
              <span
                aria-hidden
                className={`absolute h-px w-[24px] bg-paper transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                aria-hidden
                className={`absolute h-px w-[24px] bg-paper transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu — full-viewport black scene with oversized links. */}
      <div
        id="tz-mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 -z-10 hidden bg-ink transition-[opacity,visibility] duration-300 max-[900px]:block ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Menu" className="tz-pad flex h-full flex-col justify-center">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href} className="border-b border-hairline">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="group flex items-baseline gap-5 py-5"
                >
                  <span className="font-label text-[10px] font-semibold tracking-[0.18em] text-greyDeep">
                    0{i + 1}
                  </span>
                  <span
                    className="font-heading text-[clamp(32px,9vw,52px)] font-bold leading-none tracking-[-0.02em] text-paper transition-transform duration-300 group-hover:translate-x-2"
                    style={{
                      transitionDelay: open ? `${i * 40}ms` : "0ms",
                      transform: open ? "translateY(0)" : "translateY(12px)",
                      opacity: open ? 1 : 0,
                      transitionProperty: "transform, opacity",
                    }}
                  >
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="tz-link mt-12 self-start py-1 font-label text-xs font-semibold uppercase tracking-[0.2em] text-paper"
          >
            Start a project ↗
          </Link>
        </nav>
      </div>
    </header>
  );
}
