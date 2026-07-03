"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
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

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line bg-[rgba(10,10,10,0.92)] backdrop-blur-[12px] ${
        scrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.4)]" : ""
      }`}
    >
      <nav
        aria-label="Primary"
        className={`tz-pad flex items-center justify-between [transition:height_0.25s_ease] ${
          scrolled ? "h-[62px]" : "h-[76px]"
        }`}
      >
        <a
          href="#top"
          className="font-heading text-[19px] font-semibold tracking-[-0.01em] text-paper"
        >
          Touseef Zahid<span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-10">
          <ul className="flex items-center gap-8 max-[900px]:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="tz-navlink font-label text-xs font-semibold uppercase tracking-[0.1em]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="rounded-[2px] border border-accent px-5 py-[11px] font-label text-xs font-semibold uppercase tracking-[0.1em] text-accent2 transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-paper max-[900px]:hidden"
          >
            Book a Consultation
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="tz-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="relative hidden h-10 w-10 items-center justify-center max-[900px]:flex"
          >
            <span
              aria-hidden
              className={`absolute h-[1.5px] w-[22px] bg-paper transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-[1.5px] w-[22px] bg-paper transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        id="tz-mobile-menu"
        className={`absolute inset-x-0 top-full hidden overflow-hidden bg-[rgba(10,10,10,0.96)] backdrop-blur-[12px] [transition:grid-template-rows_0.32s_ease] max-[900px]:grid ${
          open
            ? "grid-rows-[1fr] border-b border-line shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
            : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="tz-pad flex flex-col py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-line/60">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-label text-xs font-semibold uppercase tracking-[0.1em] text-paper transition-colors duration-[180ms] hover:text-accent2"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pb-5 pt-5">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-block rounded-[2px] border border-accent px-5 py-[11px] font-label text-xs font-semibold uppercase tracking-[0.1em] text-accent2 transition-colors duration-200 hover:bg-accent hover:text-paper"
              >
                Book a Consultation
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
