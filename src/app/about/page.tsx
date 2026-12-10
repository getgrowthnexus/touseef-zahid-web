import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Photo from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import IntroVideo from "@/components/IntroVideo";
import { introVideo } from "@/content/video";
import { site } from "@/lib/tokens";
import { breadcrumbGraph, pageMeta, profilePageGraph, videoGraph } from "@/lib/seo";
import {
  statement,
  portraitCaption,
  longVersion,
  pullQuote,
  instruments,
  offTheClock,
} from "@/content/about";

export const metadata: Metadata = pageMeta({
  title: "About Touseef Zahid — Developer & Founder of Growth Nexus",
  ogTitle: "About Touseef Zahid",
  path: "/about",
  description:
    "Touseef Zahid — developer, entrepreneur and founder of Growth Nexus. A 30-second intro video, how I got here, the tools I trust and the standard I build to.",
  video: { url: introVideo.src, width: introVideo.width, height: introVideo.height },
});

// /about — portrait + statement, the long version, the instruments (white
// band), off the clock. Server component apart from the thin Reveal wrappers.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("About", "/about")} />
      <JsonLd data={profilePageGraph("/about")} />
      <JsonLd data={videoGraph("/about")} />

      <section
        aria-labelledby="about-statement"
        className="page section pt-[clamp(2.5rem,6vw,5rem)]"
      >
        <div className="grid items-center gap-8 md:grid-cols-[5fr_7fr] md:gap-16">
          <figure>
            {/* Cropped above the label printed into the original portrait. */}
            <Photo
              src={site.portraitCrop}
              alt="Touseef Zahid, entrepreneur and lead developer, founder of Growth Nexus"
              priority
              large
              sizes="(max-width: 768px) 92vw, 460px"
              className="aspect-[8/7] w-full"
              imgClassName="object-top grayscale"
            />
            <figcaption className="mt-3 text-small text-muted">{portraitCaption}</figcaption>
          </figure>
          <div>
            <p className="kicker">About</p>
            <h1
              id="about-statement"
              className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.025em]"
            >
              {statement}
            </h1>
          </div>
        </div>
      </section>

      <section aria-labelledby="video-heading" className="page section">
        <Reveal className="max-w-[56rem]">
          <h2 id="video-heading" className="kicker">
            Touseef Zahid, in 30 seconds
          </h2>
          <IntroVideo />
        </Reveal>
      </section>

      <section aria-labelledby="long-heading" className="page section">
        <Reveal className="max-w-measure">
          <h2 id="long-heading" className="kicker">
            The long version
          </h2>
          <div className="prose text-lead">
            {longVersion.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
          <blockquote className="quote">“{pullQuote}”</blockquote>
        </Reveal>
      </section>

      <section aria-labelledby="instruments-heading" className="band section">
        <div className="page">
          <h2 id="instruments-heading" className="mb-12 text-d2">
            The instruments.
          </h2>
          <ul className="rows">
            {instruments.map((it) => (
              <li
                key={it.tool}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 md:grid-cols-[12.5rem_4rem_1fr]"
              >
                <h3 className="text-title">{it.tool}</h3>
                <span className="text-small font-medium text-accent">{it.years}</span>
                <div className="col-span-2 md:col-span-1">
                  <p>{it.use}</p>
                  <p className="text-small text-muted">{it.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="offclock-heading" className="page section">
        <h2 id="offclock-heading" className="mb-12 text-d2">
          Off the clock.
        </h2>
        <Reveal className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">
          <figure>
            <Photo
              src="/img/offclock-1.jpg"
              alt={offTheClock[0].alt}
              sizes="(max-width: 768px) 46vw, 384px"
              className="aspect-[4/5] w-full"
            />
            <figcaption className="mt-3 text-small text-muted">{offTheClock[0].caption}</figcaption>
          </figure>
          <figure>
            <Photo
              src="/img/offclock-2.jpg"
              alt={offTheClock[1].alt}
              sizes="(max-width: 768px) 46vw, 384px"
              className="aspect-[4/5] w-full"
            />
            <figcaption className="mt-3 text-small text-muted">{offTheClock[1].caption}</figcaption>
          </figure>
          {/* The studio I run — linked out. Full width on phones. */}
          <figure className="col-span-2 md:col-span-1">
            <a
              href="https://www.getgrowthnexus.com/"
              target="_blank"
              rel="me noopener"
              className="group block"
            >
              <div className="media flex aspect-[16/9] items-center justify-center md:aspect-[4/5]">
                <Image
                  src="/img/growth-nexus.png"
                  alt={offTheClock[2].alt}
                  width={900}
                  height={900}
                  sizes="240px"
                  className="h-auto w-[38%] grayscale transition-[filter] duration-400 group-hover:grayscale-0 md:w-[60%]"
                />
              </div>
              <span className="mt-3 inline-block text-small text-muted transition-colors duration-150 group-hover:text-accent">
                {offTheClock[2].caption} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </figure>
        </Reveal>
        <Link href="/get-in-touch" className="link mt-8">
          Get in touch <span aria-hidden="true">→</span>
        </Link>
      </section>
    </>
  );
}
