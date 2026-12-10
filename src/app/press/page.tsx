import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Photo from "@/components/Photo";
import Link from "next/link";
import { breadcrumbGraph, pageMeta, pressPageGraph } from "@/lib/seo";
import { facts, longBio, pressImages, shortBio } from "@/content/press";
import { links } from "@/content/links";

export const metadata: Metadata = pageMeta({
  title: "Touseef Zahid — Press Kit, Bio & Photos",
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

      <section aria-labelledby="press-heading" className="page section pt-[clamp(2.5rem,6vw,5rem)]">
        <div className="max-w-measure">
          <p className="kicker">Press kit</p>
          <h1 id="press-heading" className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.03em]">
            Touseef Zahid — bio &amp; facts
          </h1>

          <h2 className="kicker mt-12">Short bio</h2>
          <p className="text-lead text-ink">{shortBio}</p>

          <h2 className="kicker mt-10">Long bio</h2>
          <div className="prose text-lead">
            {longBio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="facts-heading" className="page section">
        <div className="max-w-measure">
          <p className="kicker">Quick facts</p>
          <h2 id="facts-heading" className="sr-only">
            Quick facts about Touseef Zahid
          </h2>
          <dl className="card rows">
            {facts.map((f) => (
              <div key={f.label} className="grid gap-0.5 py-4! sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="text-small text-muted">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="images-heading" className="page section">
        <h2 id="images-heading" className="text-d2">
          Images of Touseef Zahid and his work
        </h2>
        <p className="mt-4 mb-12 max-w-[60ch] text-ink-2">
          Free to use with coverage of Touseef Zahid or Growth Nexus. Please
          credit “Touseef Zahid”. Each image opens the full-size file.
        </p>
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {pressImages.map((img) => (
            <li key={img.src}>
              <a href={img.src} className="zoom group block">
                <Photo
                  src={img.src}
                  alt={img.alt}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 384px"
                  className="aspect-[3/2] w-full"
                  imgClassName="object-top"
                />
                <p className="mt-3 text-small text-muted transition-colors duration-150 group-hover:text-accent">
                  {img.label}
                </p>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 flex flex-wrap items-center gap-x-4 text-small text-muted">
          Press enquiries:
          <a href={`mailto:${links.email}`} className="link">
            {links.email}
          </a>
          <Link href="/faq" className="link">
            Questions
          </Link>
        </p>
      </section>
    </>
  );
}
