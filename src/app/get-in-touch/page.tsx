import type { Metadata } from "next";
import Link from "next/link";
import SectionIndex from "@/components/SectionIndex";
import Rule from "@/components/Rule";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/JsonLd";
import { breadcrumbGraph, pageMeta } from "@/lib/seo";
import { colophon } from "@/lib/tokens";
import { now } from "@/content/now";
import { channels } from "@/content/links";

export const metadata: Metadata = pageMeta({
  title: "Get in touch",
  ogTitle: "Get in touch — Touseef Zahid",
  path: "/get-in-touch",
  description:
    "One clear way in. Contact Touseef Zahid — Entrepreneur & Lead Developer in RYK, PK — by email or through the form.",
});

// /get-in-touch — three sections (§8). The form is the one client component.
export default function GetInTouchPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("Get in touch", "/get-in-touch")} />
      {/* 01 — THE DESK */}
      <section
        aria-labelledby="desk-heading"
        className="mx-auto max-w-[90rem] px-6 pt-16 md:px-10"
      >
        <SectionIndex n="01" label="The desk" />
        <h1
          id="desk-heading"
          className="mt-6 max-w-[16ch] font-display text-display-xl leading-[0.9]"
        >
          Send Email.
        </h1>
        <p className="mt-8 font-mono text-meta uppercase tracking-[0.12em] text-ink-2">
          {now.responseNote}
        </p>
      </section>

      <Rule className="mt-16" />

      {/* 02 — THE FORM */}
      <section
        aria-labelledby="form-heading"
        className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
      >
        <SectionIndex n="02" label="The form" />
        <h2
          id="form-heading"
          className="mt-6 mb-14 max-w-[20ch] font-display text-display-l"
        >
          Or use the <em>form</em>.
        </h2>
        <ContactForm />
      </section>

      <Rule />

      {/* 03 — DIRECT */}
      <section
        aria-labelledby="direct-heading"
        className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
      >
        <SectionIndex n="03" label="Direct" />
        <h2 id="direct-heading" className="sr-only">
          Direct channels
        </h2>

        <ul className="mt-10">
          {channels.map((c) => (
            <li key={c.label} className="border-t border-rule last:border-b">
              <Link
                href={c.href}
                {...(c.href.startsWith("http")
                  ? { target: "_blank", rel: "me noopener" }
                  : {})}
                className="work-row grid grid-cols-1 gap-1 px-2 py-8 md:grid-cols-[1fr_auto] md:items-baseline"
              >
                <span className="font-display text-display-m leading-none">
                  {c.label}
                </span>
                <span className="font-mono text-meta uppercase tracking-[0.12em] opacity-60">
                  {c.meta}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-4 font-mono text-meta uppercase tracking-[0.12em] text-ink-3 md:flex-row md:items-center md:justify-between">
          <p>
            RYK, PK <span aria-hidden="true">·</span> PKT (UTC+5){" "}
            <span aria-hidden="true">·</span> Mon–Fri, 10:00–18:00
          </p>
          <p className="text-ink-2">{colophon}</p>
        </div>
      </section>
    </>
  );
}
