import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionIndex from "@/components/SectionIndex";
import Rule from "@/components/Rule";
import Reveal from "@/components/Reveal";
import Photo from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbGraph, pageMeta, profilePageGraph } from "@/lib/seo";
import {
  statement,
  portraitCaption,
  longVersion,
  pullQuote,
  instruments,
  offTheClock,
} from "@/content/about";

export const metadata: Metadata = pageMeta({
  title: "About",
  ogTitle: "About — Touseef Zahid",
  path: "/about",
  description:
    "Touseef Zahid — developer, entrepreneur and founder of Growth Nexus. How I got here, the tools I trust, and the standard I build to.",
});

// /about — four sections (§6), each a distinct mechanic. Server component apart
// from the thin Reveal wrappers; the portrait grayscale→colour and the
// specimen-row expand are pure CSS.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("About", "/about")} />
      <JsonLd data={profilePageGraph("/about")} />
      {/* 01 — PORTRAIT: split plate. */}
      <section
        aria-labelledby="about-statement"
        className="mx-auto max-w-[90rem] px-6 pt-16 md:px-10"
      >
        <SectionIndex n="01" label="Portrait" />
        <div className="mt-10 grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <figure className="md:sticky md:top-24 md:self-start">
            <div className="portrait">
              <Photo
                src="/img/touseef-zahid-portrait.jpg"
                alt="Touseef Zahid, entrepreneur and lead developer, founder of Growth Nexus"
                priority
                sizes="(max-width: 768px) 90vw, 40vw"
                className="aspect-[3/4] w-full"
              />
            </div>
            <figcaption className="mt-3 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
              {portraitCaption}
            </figcaption>
          </figure>

          <h1
            id="about-statement"
            className="max-w-[16ch] self-center font-display text-display-l"
          >
            {statement}
          </h1>
        </div>
      </section>

      <Rule className="mt-16" />

      {/* 02 — THE LONG VERSION: a single measure of prose. */}
      <section
        aria-label="The long version"
        className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
      >
        <SectionIndex n="02" label="The long version" />
        <div className="mt-10 max-w-[68ch]">
          {longVersion.map((para, i) => (
            <Reveal
              key={i}
              as="p"
              index={i}
              className={`text-body-l text-ink-2 ${i === 0 ? "dropcap" : "mt-6"}`}
            >
              {para}
            </Reveal>
          ))}
          <blockquote className="mt-12 max-w-[24ch] font-display text-display-m italic text-ink md:-ml-12">
            “{pullQuote}”
          </blockquote>
        </div>
      </section>

      <Rule />

      {/* 03 — INSTRUMENTS: the honest specimen table. */}
      <section
        aria-labelledby="instruments-heading"
        className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
      >
        <SectionIndex n="03" label="Instruments" />
        <h2
          id="instruments-heading"
          className="mt-6 max-w-[18ch] font-display text-display-l"
        >
          The <em>instruments</em>.
        </h2>

        <ul className="mt-14">
          {instruments.map((it) => (
            <li
              key={it.tool}
              tabIndex={0}
              className="spec-row block border-t border-rule py-6 outline-offset-4 last:border-b"
            >
              <div className="grid grid-cols-[1fr_auto] items-baseline gap-4 md:grid-cols-[16rem_6rem_1fr]">
                <span className="font-display text-2xl">{it.tool}</span>
                <span className="font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
                  {it.years}
                </span>
                <span className="col-span-2 font-mono text-meta uppercase tracking-[0.12em] text-ink-3 md:col-span-1">
                  {it.use}
                </span>
              </div>
              <div className="spec-note">
                <span>
                  <span className="mt-3 block max-w-[62ch] text-body text-ink-2">
                    {it.note}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Rule />

      {/* 04 — OFF THE CLOCK: asymmetric collage. */}
      <section
        aria-labelledby="offclock-heading"
        className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
      >
        <SectionIndex n="04" label="Off the clock" />
        <h2 id="offclock-heading" className="sr-only">
          Off the clock
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:mt-10 md:grid-cols-12 md:gap-8">
          <figure className="col-span-1 md:col-span-5 md:col-start-1">
            <Photo
              src="/img/offclock-1.jpg"
              alt={offTheClock[0].alt}
              sizes="(max-width: 768px) 45vw, 40vw"
              className="aspect-[3/4]"
            />
            <figcaption className="mt-2 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
              {offTheClock[0].caption}
            </figcaption>
          </figure>
          <figure className="col-span-1 md:col-span-6 md:col-start-7 md:mt-24">
            <Photo
              src="/img/offclock-2.jpg"
              alt={offTheClock[1].alt}
              sizes="(max-width: 768px) 45vw, 48vw"
              className="aspect-[3/4] md:aspect-[3/2]"
            />
            <figcaption className="mt-2 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
              {offTheClock[1].caption}
            </figcaption>
          </figure>
          {/* The studio I run — the one colour mark in the collage, linked out.
              A wide band on phones (a full-width square wastes height there). */}
          <figure className="col-span-2 md:col-span-4 md:col-start-3">
            <a
              href="https://www.getgrowthnexus.com/"
              target="_blank"
              rel="me noopener"
              className="img-zoom group block border border-rule bg-paper-2"
              aria-label="Growth Nexus — opens in a new tab"
            >
              <div className="relative aspect-[16/9] md:aspect-square">
                <Image
                  src="/img/growth-nexus.png"
                  alt={offTheClock[2].alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 33vw"
                  className="object-contain p-6 grayscale transition duration-500 group-hover:grayscale-0 md:p-8"
                />
              </div>
            </a>
            <figcaption className="mt-2 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
              <span className="link">{offTheClock[2].caption}</span>{" "}
              <span aria-hidden="true">↗</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-14 border-t border-rule pt-8 md:mt-20">
          <Link
            href="/get-in-touch"
            className="link font-mono text-meta uppercase tracking-[0.12em]"
          >
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
