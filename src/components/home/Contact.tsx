"use client";

import { useState } from "react";
import { links, channels } from "@/content/links";

/**
 * Get in touch: the email as one large button that copies it, the "Click to
 * copy" label that flips to "Copied" for two seconds, then the channels as
 * buttons. Client component only for the clipboard.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [user, domain] = links.email.split("@");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context / permissions): the address is
      // visible and the Email button below still opens a mail client.
    }
  };

  return (
    <section aria-labelledby="contact-heading" className="page section">
      <div className="max-w-measure">
        <h2 id="contact-heading" className="kicker">
          Get in touch
        </h2>
        <button
          type="button"
          onClick={copy}
          aria-describedby="copy-status"
          className="block max-w-full cursor-pointer text-left font-display text-[clamp(1.75rem,5vw,4rem)] leading-[1.05] font-medium tracking-[-0.03em] transition-colors duration-150 hover:text-accent"
        >
          {user}@<wbr />
          {domain}
        </button>
        <p id="copy-status" aria-live="polite" className="mt-2 text-small text-muted">
          {copied ? "Copied" : "Click to copy"}
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {channels.map((c, i) => {
            const external = c.href.startsWith("http");
            return (
              <li key={c.label}>
                <a
                  href={c.href}
                  className={i === 0 ? "btn" : "btn btn-ghost"}
                  {...(external ? { target: "_blank", rel: "me noopener" } : {})}
                >
                  {c.label}
                  {external && <span aria-hidden="true">↗</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
