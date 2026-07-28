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
import { pageMeta, personWebsiteGraph } from "@/lib/seo";

// Server component: owns metadata + JSON-LD (§10). The six sections compose the
// masthead page, each its own mechanic, separated by full-bleed rules or by the
// colour break of an inverted slab.
export const metadata: Metadata = pageMeta({
  // No `title`: the home page keeps the layout's default title, which is the
  // full "Touseef Zahid — Entrepreneur & Lead Developer" rather than the
  // "%s — Touseef Zahid" template.
  path: "",
  ogTitle: "Touseef Zahid — Entrepreneur & Lead Developer",
  description:
    "Personal site of Touseef Zahid — developer, entrepreneur and founder of Growth Nexus in RYK, PK. Fast, hand-built web software, shipped end to end.",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={personWebsiteGraph()} />
      <Masthead />
      <Currently />
      <Work />
      <FullBleedFigure
        src="/img/home-band.jpg"
        alt="A focused, monochrome workspace — desk, screen and keyboard"
        caption="Fast, hand-built web work"
      />
      <Rule />
      <Method />
      <Rule />
      <Ledger />
      <Contact />
    </>
  );
}
