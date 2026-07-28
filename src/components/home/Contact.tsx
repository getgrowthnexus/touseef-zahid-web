"use client";

import { useState } from "react";
import Link from "next/link";
import SectionIndex from "@/components/SectionIndex";
import { colophon } from "@/lib/tokens";
import { links, channels } from "@/content/links";

/**
 * 06 — GET IN TOUCH (§5.6). A full-bleed ink slab. The email is the one object
 * on it: on hover each glyph swaps to its italic serif form on a 25ms cascade
 * (the stagger index rides in --i; the swap is discrete, delayed per glyph — no
 * property is tweened). Click copies to the clipboard and the label flips to
 * COPIED for two seconds. Below: a hairline, the channels, the colophon.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState(false);
  const glyphs = [...links.email];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context / permissions) — no-op; the address
      // is visible and the mailto channel below still works.
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="bg-ink py-16 md:py-[clamp(6rem,14vh,11rem)] text-paper"
    >
      <div className="mx-auto max-w-[90rem] px-6 md:px-10">
        <SectionIndex n="06" label="Get in touch" tone="light" />
        <h2 id="contact-heading" className="sr-only">
          Get in touch
        </h2>

        <button
          type="button"
          onClick={copy}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          aria-label={`Copy email address ${links.email} to clipboard`}
          className="mt-8 block max-w-full break-words text-left font-display text-[clamp(1.9rem,8.5vw,6rem)] leading-[0.95] tracking-[-0.02em] text-paper"
        >
          <span className={`glyph-row ${hover ? "is-italic" : ""}`}>
            {glyphs.map((g, i) => (
              <span
                key={i}
                className="glyph"
                style={{ "--i": i } as React.CSSProperties}
              >
                {g}
              </span>
            ))}
          </span>
        </button>

        <p
          aria-live="polite"
          className="mt-6 font-mono text-meta uppercase tracking-[0.12em] text-paper/60"
        >
          {copied ? "Copied" : "Click to copy"}
        </p>

        <hr className="mt-16 h-px w-full border-0 bg-ink-2" aria-hidden="true" />

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-meta uppercase tracking-[0.12em] text-paper/80">
            {channels.map((c) => (
              <li key={c.label}>
                <Link
                  href={c.href}
                  className="link"
                  {...(c.href.startsWith("http")
                    ? { target: "_blank", rel: "me noopener" }
                    : {})}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="font-mono text-meta uppercase tracking-[0.12em] text-paper/70">
            {colophon}
          </p>
        </div>
      </div>
    </section>
  );
}
