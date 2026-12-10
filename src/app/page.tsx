import type { Metadata } from "next";
import Intro from "@/components/home/Intro";
import Work from "@/components/home/Work";
import Method from "@/components/home/Method";
import Ledger from "@/components/home/Ledger";
import Currently from "@/components/home/Currently";
import Contact from "@/components/home/Contact";
import PhotoBand from "@/components/PhotoBand";
import JsonLd from "@/components/JsonLd";
import { pageMeta, personWebsiteGraph, workListGraph } from "@/lib/seo";

// Server component: owns metadata + JSON-LD. Sections run top to bottom on
// one rhythm (docs/design-spec.md): intro, photo, work, method, ledger,
// currently, contact.
export const metadata: Metadata = pageMeta({
  // No `title`: the home page keeps the layout's default title, which is the
  // full "Touseef Zahid — Entrepreneur & Lead Developer" rather than the
  // "%s — Touseef Zahid" template.
  path: "",
  ogTitle: "Touseef Zahid — Entrepreneur & Lead Developer",
  description:
    "Touseef Zahid is a developer, entrepreneur and the founder of Growth Nexus in Rahim Yar Khan, Pakistan. Fast, hand-built web software, shipped end to end.",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={personWebsiteGraph()} />
      <JsonLd data={workListGraph()} />
      <Intro />
      <PhotoBand
        src="/img/home-band.jpg"
        alt="A calm desk by a window — a lamp, a laptop and a glass of matcha"
        caption="Fast, hand-built web work"
      />
      <Work />
      <Method />
      <Ledger />
      <Currently />
      <Contact />
    </>
  );
}
