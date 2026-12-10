import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbGraph, faqPageGraph, pageMeta } from "@/lib/seo";
import { faqs } from "@/content/faq";

export const metadata: Metadata = pageMeta({
  title: "Who is Touseef Zahid? — Questions & Answers",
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
      <section aria-labelledby="faq-heading" className="page section pt-[clamp(2.5rem,6vw,5rem)]">
        <div className="max-w-measure">
          <p className="kicker">Questions</p>
          <h1 id="faq-heading" className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.03em]">
            Who is Touseef Zahid?
          </h1>

          <dl className="rows mt-12">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt>
                  <h2 className="text-d3">{f.q}</h2>
                </dt>
                <dd className="mt-3 text-lead text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 flex flex-wrap items-center gap-x-4 text-small text-muted">
            More:
            <Link href="/about" className="link">About</Link>
            <Link href="/press" className="link">Press kit &amp; bio</Link>
            <Link href="/get-in-touch" className="link">Get in touch</Link>
          </p>
        </div>
      </section>
    </>
  );
}
