"use client";

import Link from "next/link";
import Clock from "./Clock";

/* Root-relative hrefs so every link works from any route, not just "/". */
const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Story", href: "/#story" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Now", href: "/#now" },
  { label: "Contact", href: "/#contact" },
];

/* The only social profile verifiable from the site metadata (twitter:creator).
   Add further profiles here once their real URLs are confirmed. */
const SOCIALS = [
  { label: "X / Twitter", value: "@onemanprophecy", href: "https://x.com/onemanprophecy" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-ink text-paper">
      <div className="tz-pad mx-auto w-full max-w-[1400px] pb-10 pt-24 max-[640px]:pt-16">
        <div className="grid grid-cols-12 gap-x-12 gap-y-12 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div className="col-span-6 max-[900px]:col-auto">
            <p className="max-w-[34ch] text-[15px] leading-[1.75] text-grey">
              Designing and building digital products end to end — brand,
              website, and the platform behind it.
            </p>
            <p className="mt-6 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
              Founder, Growth Nexus
            </p>
          </div>

          <nav aria-label="Footer" className="col-span-3 max-[900px]:col-auto">
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
              Navigate
            </p>
            <ul className="mt-5 flex flex-col">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="tz-link my-[7px] inline-block text-[14px] text-grey transition-colors duration-200 hover:text-paper max-[900px]:my-0 max-[900px]:py-[10px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-3 max-[900px]:col-auto">
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
              Elsewhere
            </p>
            <ul className="mt-5 flex flex-col">
              {SOCIALS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="tz-link my-[7px] inline-block text-[14px] text-grey transition-colors duration-200 hover:text-paper max-[900px]:my-0 max-[900px]:py-[10px]"
                  >
                    {social.value} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized closing wordmark — outline type, bleeds past the
            baseline so it reads as a device, not a headline. */}
        <div aria-hidden className="mt-20 select-none max-[640px]:mt-12">
          <p className="tz-stroke -mb-[0.24em] whitespace-nowrap font-heading text-[clamp(64px,12.5vw,208px)] font-extrabold uppercase leading-none tracking-[-0.03em]">
            Touseef Zahid
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-6">
          <p className="text-[13px] text-greyDeep">
            © {new Date().getFullYear()} Touseef Zahid. All rights reserved.
          </p>
          {/* The site signs off the way it opened — with local time. */}
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            Karachi, Pakistan ·{" "}
            <Clock timeZone="Asia/Karachi" className="text-grey tabular-nums" />
          </p>
        </div>
      </div>
    </footer>
  );
}
