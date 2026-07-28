import type { Metadata } from "next";
import { site } from "@/lib/tokens";
import { links } from "@/content/links";

/**
 * The absolute URL of a route, in the exact spelling Next emits into
 * `<link rel="canonical">`. Google's guidance is that sitemap entries, og:url
 * and structured-data ids all match the canonical character for character, so
 * every one of them is built from this function. Note the home page is
 * `https://touseefzahid.com` with no trailing slash — that is what Next
 * resolves `alternates.canonical: "/"` to.
 */
export function canonicalUrl(path: string) {
  return `${site.url}${path}`;
}

/**
 * The one builder every route's `metadata` goes through, so canonical, Open
 * Graph and Twitter tags can never drift apart or be forgotten.
 *
 * Why a builder and not inheritance from the root layout: Next shallow-merges
 * metadata, so a child that declares `openGraph` REPLACES the parent's object
 * wholesale — siteName/locale/type set once in the layout would silently
 * vanish on every page that sets its own OG title. Building the full object
 * here is the only way to keep the tags complete on all four routes.
 *
 * `path` is the canonical path with a leading slash and no trailing slash
 * ("" for the home page) — one URL shape, so Search Console never sees two
 * spellings of the same page.
 */
export function pageMeta({
  title,
  description,
  path,
  ogTitle,
}: {
  title?: string;
  description: string;
  path: string;
  ogTitle: string;
}): Metadata {
  // Next runs with the default `trailingSlash: false`, so "/about" is the one
  // true form and "/about/" 308s to it. Canonical and og:url must be that same
  // string; only the home page carries the bare trailing slash.
  const canonical = path === "" ? "/" : path;
  const url = canonicalUrl(path);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      locale: site.locale,
      title: ogTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}

/**
 * Breadcrumb trail for the three inner routes. The site is flat, so every
 * trail is Home → page; emitting it lets Google render the path in the SERP
 * instead of a bare URL. The home page gets no breadcrumb (a one-item trail
 * is invalid).
 */
export function breadcrumbGraph(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: canonicalUrl(""),
      },
      { "@type": "ListItem", position: 2, name, item: canonicalUrl(path) },
    ],
  };
}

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
    description:
      "Developer and entrepreneur, founder of Growth Nexus — building fast, hand-built production web software end to end.",
    url: site.url,
    image: `${site.url}/img/portrait.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "RYK",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    email: `mailto:${links.email}`,
    knowsAbout: [
      "Web development",
      "Next.js",
      "React",
      "TypeScript",
      "WordPress",
      "WooCommerce",
      "AI integration",
      "Performance",
      "PostgreSQL",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Growth Nexus",
      url: "https://www.getgrowthnexus.com/",
    },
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

/**
 * A ProfilePage whose mainEntity points back at the one Person node (defined on
 * the home page). Emitted on /about so Google and AI engines read the page as
 * the canonical profile of the person, not just another article.
 */
export function profilePageGraph(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${canonicalUrl(path)}#profilepage`,
    url: canonicalUrl(path),
    name: `About — ${site.name}`,
    mainEntity: { "@id": `${site.url}/#person` },
  };
}
