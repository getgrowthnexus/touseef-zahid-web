import { site } from "@/lib/tokens";
import { links } from "@/content/links";

/**
 * The Person + WebSite JSON-LD graph (§10). jobTitle carries the owner's own
 * title, "Entrepreneur & Lead Developer". Kept here so every page (and every LLM
 * that reads the graph) sees the same source of truth.
 */
export function personWebsiteGraph() {
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "RYK",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    email: `mailto:${links.email}`,
    sameAs: [links.github, links.instagram],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en",
    publisher: { "@id": `${site.url}/#person` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website],
  };
}
