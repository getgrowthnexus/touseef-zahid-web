import type { Metadata } from "next";
import Masthead from "@/components/home/Masthead";
import Currently from "@/components/home/Currently";
import Work from "@/components/home/Work";
import Method from "@/components/home/Method";
import Ledger from "@/components/home/Ledger";
import Contact from "@/components/home/Contact";
import Rule from "@/components/Rule";
import FullBleedFigure from "@/components/FullBleedFigure";
import JsonLd from "@/components/JsonLd";
import { personWebsiteGraph } from "@/lib/seo";

// Server component: owns metadata + JSON-LD (§10). The six sections compose the
// masthead page, each its own mechanic, separated by full-bleed rules or by the
// colour break of an inverted slab.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Touseef Zahid — Entrepreneur & Lead Developer",
    description:
      "Personal site of Touseef Zahid — Entrepreneur & Lead Developer in RYK, PK. Fast, hand-built web work.",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={personWebsiteGraph()} />
      <Masthead />
      <Currently />
      <Work />
      <FullBleedFigure
        src="/img/home-band.jpg"
        alt="Editorial band image (placeholder stock)"
        caption="The desk · TODO(owner): replace with your own"
      />
      <Rule />
      <Method />
      <Rule />
      <Ledger />
      <Contact />
    </>
  );
}
