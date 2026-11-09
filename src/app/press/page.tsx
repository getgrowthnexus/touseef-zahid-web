import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SectionIndex from "@/components/SectionIndex";
import Rule from "@/components/Rule";
import JsonLd from "@/components/JsonLd";
import { breadcrumbGraph, pageMeta, pressPageGraph } from "@/lib/seo";
import { facts, longBio, pressImages, shortBio } from "@/content/press";
import { links } from "@/content/links";

export const metadata: Metadata = pageMeta({
  title: "Press kit & bio",
  ogTitle: "Touseef Zahid — Press kit & bio",
  path: "/press",
  description:
    "Official bio, quick facts and images of Touseef Zahid, founder and lead developer of Growth Nexus, ready to use in articles, events and profiles.",
});

// /press — copy other people paste. Bios as plain paragraphs so they can be
// selected and copied; images link to the full-size original file.
export default function PressPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("Press kit", "/press")} />
      <JsonLd data={pressPageGraph("/press", shortBio, pressImages)} />

      <section
        aria-labelledby="press-heading"
        className="mx-auto max-w-[90rem] px-6 pt-16 md:px-10"
      >
        <SectionIndex n="01" label="Press kit" />
        <h1
          id="press-heading"
          className="mt-6 max-w-[18ch] font-display text-display-l"
        >
          Touseef Zahid — <em>bio &amp; facts</em>
        </h1>

        <h2 className="mt-14 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
          Short bio
        </h2>
        <p className="mt-4 max-w-[68ch] text-body-l text-ink">{shortBio}</p>

        <h2 className="mt-14 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
          Long bio
        </h2>
        <div className="mt-4 max-w-[68ch]">
          {longBio.map((p, i) => (
            <p key={i} className={`text-body-l text-ink-2 ${i ? "mt-6" : ""}`}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <Rule className="mt-16" />

      <section
        aria-labelledby="facts-heading"
        className="mx-auto max-w-[90rem] px-6 py-16 md:px-10"
      >
        <SectionIndex n="02" label="Quick facts" />
        <h2 id="facts-heading" className="sr-only">
          Quick facts about Touseef Zahid
        </h2>
        <dl className="mt-10 max-w-[68ch]">
          {facts.map((f) => (
            <div
              key={f.label}
              className="grid grid-cols-[10rem_1fr] gap-4 border-t border-rule py-4 last:border-b"
            >
              <dt className="font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
                {f.label}
              </dt>
              <dd className="text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Rule />

      <section
        aria-labelledby="images-heading"
        className="mx-auto max-w-[90rem] px-6 py-16 md:px-10"
      >
        <SectionIndex n="03" label="Images" />
        <h2
          id="images-heading"
          className="mt-6 max-w-[20ch] font-display text-display-m"
        >
          Images of Touseef Zahid and his work
        </h2>
        <p className="mt-4 max-w-[60ch] text-ink-2">
          Free to use with coverage of Touseef Zahid or Growth Nexus. Please
          credit “Touseef Zahid”. Each image opens the full-size file.
        </p>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pressImages.map((img) => (
            <li key={img.src}>
              <a href={img.src} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden border border-rule bg-paper-2">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="mt-3 font-mono text-meta uppercase tracking-[0.12em] text-ink-3 group-hover:text-ink">
                  {img.label}
                </p>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-14 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
          Press enquiries:{" "}
          <Link href={`mailto:${links.email}`} className="link text-ink-2">
            {links.email}
          </Link>{" "}
          <span aria-hidden="true">·</span>{" "}
          <Link href="/faq" className="link text-ink-2">Questions</Link>
        </p>
      </section>
    </>
  );
}
