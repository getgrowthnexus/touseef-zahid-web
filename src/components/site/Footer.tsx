"use client";

const QUICK_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

/* The only social profile verifiable from the site metadata (twitter:creator).
   Add further profiles here once their real URLs are confirmed. */
const SOCIALS = [
  {
    label: "X — @onemanprophecy",
    href: "https://x.com/onemanprophecy",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 4l11.5 16H19L7.5 4H5z" />
        <path d="M5 20l6.8-7.9" />
        <path d="M13.2 11.9L19 4" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="tz-pad mx-auto max-w-[1200px] pb-10 pt-20">
        <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-12 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div>
            <p className="font-heading text-xl font-semibold tracking-[-0.01em]">
              Touseef Zahid<span className="text-white">.</span>
            </p>
            <p className="mt-4 max-w-[320px] text-[15px] leading-[1.7] text-muted">
              Designing and building digital products end to end — brand,
              website, and the platform behind it.
            </p>
            <p className="mt-5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-white/40">
              @onemanprophecy
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Navigate
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[15px] text-muted underline decoration-1 underline-offset-[3px] transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Elsewhere
            </p>
            <ul className="mt-5 flex gap-3">
              {SOCIALS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-none border border-white/[0.12] text-muted transition-colors duration-150 hover:border-white hover:bg-white hover:text-footer"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] pt-6">
          <p className="text-[13px] text-muted">
            © {new Date().getFullYear()} Touseef Zahid. All rights reserved.
          </p>
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-white/30">
            Founder, Growth Nexus
          </p>
        </div>
      </div>
    </footer>
  );
}
