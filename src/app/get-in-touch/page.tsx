import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/JsonLd";
import { breadcrumbGraph, typedPageGraph, pageMeta } from "@/lib/seo";
import { now } from "@/content/now";
import { channels } from "@/content/links";

const contactDescription =
  "One clear way in. Contact Touseef Zahid — Entrepreneur & Lead Developer in Rahim Yar Khan, Pakistan — by email or through the form.";

export const metadata: Metadata = pageMeta({
  title: "Contact Touseef Zahid — Get in touch",
  ogTitle: "Contact Touseef Zahid",
  path: "/get-in-touch",
  description:
    contactDescription,
});

// /get-in-touch — the heading and response note, then the form (a card)
// beside the direct channels. The form is the one client component.
export default function GetInTouchPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("Get in touch", "/get-in-touch")} />
      <JsonLd
        data={typedPageGraph("ContactPage", "/get-in-touch", "Contact Touseef Zahid", contactDescription)}
      />

      <section aria-labelledby="desk-heading" className="page section pt-[clamp(2.5rem,6vw,5rem)]">
        <div className="max-w-measure">
          <p className="kicker">Get in touch</p>
          <h1 id="desk-heading" className="text-d1">
            Send Email.
          </h1>
          <p className="pill mt-6">{now.responseNote}</p>
        </div>
      </section>

      <section className="page section">
        <div className="grid items-start gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div aria-labelledby="form-heading" role="region" className="card">
            <h2 id="form-heading" className="mb-8 text-d3">
              Or use the form.
            </h2>
            <ContactForm />
          </div>

          <div aria-labelledby="direct-heading" role="region">
            <p className="kicker" aria-hidden="true">
              Direct
            </p>
            <h2 id="direct-heading" className="sr-only">
              Direct channels
            </h2>
            <ul className="rows">
              {channels.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <li key={c.label} className="py-0!">
                    <a
                      href={c.href}
                      {...(external ? { target: "_blank", rel: "me noopener" } : {})}
                      className="group flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-3"
                    >
                      <span className="font-display text-title transition-colors duration-150 group-hover:text-accent">
                        {c.label}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </span>
                      <span className="text-small break-all text-muted">{c.meta}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-small text-muted">
              RYK, PK <span aria-hidden="true">·</span> PKT (UTC+5){" "}
              <span aria-hidden="true">·</span> Mon–Fri, 10:00–18:00
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
