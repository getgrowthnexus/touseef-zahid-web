import type { Metadata } from "next";
import Link from "next/link";
import SectionIndex from "@/components/SectionIndex";
import JsonLd from "@/components/JsonLd";
import { breadcrumbGraph, faqPageGraph, pageMeta } from "@/lib/seo";
import { faqs } from "@/content/faq";

export const metadata: Metadata = pageMeta({
  title: "Questions & answers",
  ogTitle: "Who is Touseef Zahid? — Questions & answers",
  path: "/faq",
  description:
    "Who is Touseef Zahid? Answers on his work, Growth Nexus, where he is based, the technologies he uses and how to get in touch.",
});

// /faq — answer-first Q&A. Every answer is visible as plain text (no
// accordion), which is both what Google requires of FAQPage markup and what
// lets a crawler or model read the page without running JavaScript.
export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("Questions", "/faq")} />
      <JsonLd data={faqPageGraph("/faq", faqs)} />
      <section
        aria-labelledby="faq-heading"
        className="mx-auto max-w-[90rem] px-6 pt-16 pb-24 md:px-10"
      >
        <SectionIndex n="01" label="Questions" />
        <h1
          id="faq-heading"
          className="mt-6 max-w-[18ch] font-display text-display-l"
        >
          Who is <em>Touseef Zahid</em>?
        </h1>

        <dl className="mt-14 max-w-[68ch]">
          {faqs.map((f) => (
            <div key={f.q} className="border-t border-rule py-8 last:border-b">
              <dt>
                <h2 className="font-display text-display-m">{f.q}</h2>
              </dt>
              <dd className="mt-4 text-body-l text-ink-2">{f.a}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-12 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
          More: <Link href="/about" className="link text-ink-2">About</Link>{" "}
          <span aria-hidden="true">·</span>{" "}
          <Link href="/press" className="link text-ink-2">Press kit & bio</Link>{" "}
          <span aria-hidden="true">·</span>{" "}
          <Link href="/get-in-touch" className="link text-ink-2">Get in touch</Link>
        </p>
      </section>
    </>
  );
}
