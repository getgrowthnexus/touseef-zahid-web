import type { Metadata } from "next";
import { site } from "@/lib/tokens";
import { links } from "@/content/links";
import { introVideo } from "@/content/video";
import { work } from "@/content/work";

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
  video,
}: {
  /**
   * The full <title>, used as-is (not run through the layout's
   * "%s — Touseef Zahid" template). Every title leads with the name, the one
   * phrase each page should rank for, then says what the page is.
   */
  title?: string;
  description: string;
  path: string;
  ogTitle: string;
  /** An og:video for the page's own video, if it has one. */
  video?: { url: string; width: number; height: number };
}): Metadata {
  // Next runs with the default `trailingSlash: false`, so "/about" is the one
  // true form and "/about/" 308s to it. Canonical and og:url must be that same
  // string; only the home page carries the bare trailing slash.
  const canonical = path === "" ? "/" : path;
  const url = canonicalUrl(path);
  return {
    ...(title ? { title: { absolute: title } } : {}),
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      locale: site.locale,
      title: ogTitle,
      description,
      ...(video ? { videos: [{ ...video, type: "video/mp4" }] } : {}),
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
 * The one Person node, built once and reused. jobTitle carries the owner's own
 * title, "Entrepreneur & Lead Developer". Every page (and every LLM that reads
 * the graph) sees the same source of truth, under the same `#person` @id.
 */
function personNode() {
  return {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    // The other spellings people (and answer engines) type for the same name.
    // "touseefzahid" is the handle/domain form; declaring it here is what lets
    // a search for the one-word spelling resolve to this entity.
    alternateName: site.alternateNames,
    givenName: "Touseef",
    familyName: "Zahid",
    jobTitle: site.role,
    description:
      "Developer and entrepreneur, founder of Growth Nexus — building fast, hand-built production web software end to end.",
    url: site.url,
    image: {
      "@type": "ImageObject",
      "@id": `${site.url}/#portrait`,
      url: `${site.url}${site.portrait}`,
      contentUrl: `${site.url}${site.portrait}`,
      caption: "Touseef Zahid",
      width: 1200,
      height: 1600,
    },
    nationality: { "@type": "Country", name: "Pakistan" },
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
    // The @id and url match the Organization node getgrowthnexus.com itself
    // emits (its canonical origin is the apex, no www), so the two sites'
    // graphs join on one company entity instead of describing two.
    worksFor: {
      "@type": "Organization",
      "@id": "https://getgrowthnexus.com/#organization",
      name: "Growth Nexus",
      url: "https://getgrowthnexus.com",
    },
    // Every page that is about this same person. Together with the matching
    // sameAs on getgrowthnexus.com and onemanprophecy.com, this is what tells
    // Google and answer engines that all three describe one entity.
    sameAs: [...links.profiles],
    // The intro video on /about is about this person.
    subjectOf: { "@id": `${canonicalUrl("/about")}#video` },
  };
}

/** The one WebSite node, under the same `#website` @id on every page. */
function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en",
    publisher: { "@id": `${site.url}/#person` },
  };
}

/**
 * The Person + WebSite JSON-LD graph (§10), emitted on the home page.
 */
export function personWebsiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode()],
  };
}

/**
 * A ProfilePage for /about, so Google and AI engines read the page as the
 * canonical profile of the person rather than just another article.
 *
 * `mainEntity` carries the FULL Person node inline, not a `{ "@id": … }`
 * reference. Google's Rich Results parser does not follow a cross-document
 * reference: a lone `@id` on this page resolved to an untyped node and it
 * reported «Invalid object type for field "mainEntity"» (it saw Thing where
 * ProfilePage requires Person or Organization). Repeating the node under the
 * same `#person` @id is the fix — consumers that do resolve @ids merge the two
 * copies into one entity, so nothing is duplicated semantically. `isPartOf`
 * carries the WebSite node inline for the same reason.
 */
export function profilePageGraph(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${canonicalUrl(path)}#profilepage`,
    url: canonicalUrl(path),
    name: `About — ${site.name}`,
    isPartOf: websiteNode(),
    mainEntity: personNode(),
  };
}

/**
 * FAQPage for /faq. Built from the same array the page renders, so the visible
 * answers and the structured ones are byte-identical (Google requires the
 * marked-up Q&A to be visible on the page). `about` points at the Person so
 * answer engines tie every answer to the one entity.
 */
export function faqPageGraph(path: string, items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl(path)}#faq`,
    url: canonicalUrl(path),
    name: `Questions about ${site.name}`,
    isPartOf: websiteNode(),
    about: personNode(),
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/**
 * /press: a WebPage about the Person, carrying the bio as `description` and the
 * cleared images as `ImageObject`s with the person credited, so image search
 * and answer engines can attribute every picture to the right name.
 */
export function pressPageGraph(
  path: string,
  description: string,
  images: { src: string; alt: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl(path)}#webpage`,
    url: canonicalUrl(path),
    name: `${site.name} — Press kit and bio`,
    description,
    isPartOf: websiteNode(),
    about: personNode(),
    primaryImageOfPage: { "@id": `${site.url}/#portrait` },
    image: images.map((img) => ({
      "@type": "ImageObject",
      contentUrl: canonicalUrl(img.src),
      url: canonicalUrl(img.src),
      caption: img.alt,
      creator: { "@id": `${site.url}/#person` },
      copyrightHolder: { "@id": `${site.url}/#person` },
      creditText: site.name,
    })),
  };
}

/**
 * VideoObject for the intro video on /about (its watch page). Every field
 * Google lists for video rich results is filled: name, description,
 * thumbnailUrl, uploadDate, duration, contentUrl. The transcript is the
 * on-screen text, which is also visible on the page.
 */
export function videoGraph(path: string) {
  const v = introVideo;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${canonicalUrl(path)}#video`,
    name: v.title,
    description: v.description,
    thumbnailUrl: [canonicalUrl(v.poster)],
    uploadDate: `${v.uploadDate}T00:00:00+05:00`,
    duration: v.duration,
    contentUrl: canonicalUrl(v.src),
    width: v.width,
    height: v.height,
    inLanguage: "en",
    transcript: v.transcript.join(" "),
    isFamilyFriendly: true,
    about: personNode(),
    creator: { "@id": `${site.url}/#person` },
    publisher: { "@id": `${site.url}/#person` },
    associatedMedia: {
      "@type": "MediaObject",
      contentUrl: canonicalUrl(v.verticalSrc),
      encodingFormat: "video/mp4",
      width: 1080,
      height: 1920,
      name: `${v.title} (vertical)`,
    },
  };
}

/**
 * The selected work on the home page as an ItemList of CreativeWorks, each
 * credited to the Person. Ties every product name to the entity, so a search
 * for "ShipEast" or "VoxEdge" plus the name lands here.
 */
export function workListGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/#work`,
    name: `Selected work by ${site.name}`,
    itemListElement: work.map((w, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: w.product,
        description: w.alt,
        genre: w.tag,
        url: w.href,
        image: canonicalUrl(w.thumb),
        creator: { "@id": `${site.url}/#person` },
        contributor: {
          "@type": "Role",
          roleName: w.role,
          contributor: { "@id": `${site.url}/#person` },
        },
      },
    })),
  };
}

/**
 * A typed WebPage for the routes that had only a breadcrumb: /career
 * (AboutPage) and /get-in-touch (ContactPage). `about` carries the full Person
 * node for the same reason profilePageGraph does.
 */
export function typedPageGraph(
  type: "AboutPage" | "ContactPage",
  path: string,
  name: string,
  description: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${canonicalUrl(path)}#webpage`,
    url: canonicalUrl(path),
    name,
    description,
    isPartOf: websiteNode(),
    about: personNode(),
  };
}
