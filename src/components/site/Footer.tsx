"use client";

import { useEffect, useState } from "react";

const QUICK_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const CAPABILITIES = [
  { label: "Brand & Identity", href: "#services" },
  { label: "Websites & CMS", href: "#services" },
  { label: "Custom Development", href: "#services" },
  { label: "SaaS Products", href: "#services" },
];

/* The only social profile verifiable from the site metadata (twitter:creator).
   Add further profiles here once their real URLs are confirmed. */
const SOCIALS = [
  {
    label: "X — @onemanprophecy",
    value: "@onemanprophecy",
    href: "https://x.com/onemanprophecy",
  },
];

/* Local time in Pakistan (PKT) — rendered after mount to avoid a
   server/client mismatch, refreshed every 30s. */
function useLocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Karachi",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export default function Footer() {
  const time = useLocalTime();

  return (
    <footer className="overflow-hidden border-t border-line bg-ink text-paper">
      {/* Closing wordmark — the last, largest thing on the page. */}
      <div className="tz-pad pt-20 max-[640px]:pt-14">
        <div className="mx-auto max-w-[1200px]">
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-grey">
            Thanks for reading this far —
          </p>
          <a
            href="#top"
            aria-label="Back to top — Touseef Zahid"
            className="group mt-6 block"
          >
            <span className="tz-ghost block whitespace-nowrap text-[clamp(32px,8vw,108px)] [-webkit-text-stroke:1.5px_rgba(185,164,143,0.45)] transition-colors duration-300 group-hover:text-accent group-hover:[-webkit-text-stroke-color:transparent]">
              Touseef Zahid
            </span>
          </a>
        </div>
      </div>

      <div className="tz-pad mx-auto max-w-[1200px] pb-10 pt-16 max-[640px]:pt-10">
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-12 border-t border-line pt-12 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1 max-[640px]:gap-10">
          <div>
            <p className="font-heading text-xl font-semibold tracking-[-0.01em]">
              Touseef Zahid<span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-[320px] text-[15px] leading-[1.7] text-grey">
              Designing and building digital products end to end — brand,
              website, and the platform behind it.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <span className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-accent2" />
              <span className="font-label text-[10px] font-semibold uppercase tracking-[0.15em] text-accent2">
                Open for collaborations
              </span>
            </div>
            <p className="mt-3 font-label text-[10px] font-semibold uppercase tracking-[0.15em] text-grey">
              Pakistan ·{" "}
              <span className="tabular-nums text-paper/70">
                {time ?? "--:--"}
              </span>{" "}
              PKT
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-greydeep">
              Navigate
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-[15px] text-grey transition-colors duration-150 hover:text-accent2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Capabilities">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-greydeep">
              Capabilities
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {CAPABILITIES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[15px] text-grey transition-colors duration-150 hover:text-accent2"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-greydeep">
              Elsewhere
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a
                  href="mailto:contact@touseefzahid.com"
                  className="text-[15px] text-grey transition-colors duration-150 hover:text-accent2"
                >
                  contact@touseefzahid.com
                </a>
              </li>
              {SOCIALS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-[15px] text-grey transition-colors duration-150 hover:text-accent2"
                  >
                    {social.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 max-[640px]:mt-10">
          <p className="text-[13px] text-grey">
            © {new Date().getFullYear()} Touseef Zahid. All rights reserved.
          </p>
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-greydeep">
            Founder, Growth Nexus
          </p>
        </div>
      </div>
    </footer>
  );
}
