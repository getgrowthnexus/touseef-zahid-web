import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import Record from "@/components/about/Record";
import Principles from "@/components/about/Principles";
import Bench from "@/components/about/Bench";
import Handoff from "@/components/about/Handoff";

const SITE_URL = "https://touseefzahid.com";
const TITLE = "About Touseef Zahid — Self-Taught Engineer & Founder of Growth Nexus";
const DESCRIPTION =
  "The person behind the systems: how a self-taught practice in Karachi became Growth Nexus, the principles the work runs on, and the tools in active use. 200+ projects shipped, 4+ years of deliberate practice.";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/about`,
    siteName: "Touseef Zahid",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Touseef Zahid — Freelancer, Entrepreneur & Founder of Growth Nexus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
    creator: "@onemanprophecy",
  },
};

/* The Person / WebSite nodes live in the root layout's @graph and render on
   this route too — the ProfilePage only has to point at them. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about#webpage`,
  url: `${SITE_URL}/about`,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#person` },
  inLanguage: "en",
};

/* The dossier arc: subject (Hero) → record (facts + long answer) →
   principles (rules) → bench (instruments) → handoff (back to the proof). */
export default function AboutPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutHero />
      <Record />
      <Principles />
      <Bench />
      <Handoff />
    </main>
  );
}
