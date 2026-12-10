import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
import { site } from "@/lib/tokens";
import { work } from "@/content/work";
import { graphics } from "@/content/press";
import { introVideo } from "@/content/video";

/**
 * Static sitemap for the four routes (§10). Cached at build — no request-time
 * API. Served at /sitemap.xml and pointed to from /robots.txt.
 *
 * `lastModified` is a hand-kept date per route, NOT `new Date()`. A build
 * timestamp would tell Google every page changed on every deploy — even a
 * dependency bump — and Google's documented response to a lastmod it can't
 * trust is to ignore the field on the whole site. Bump the date below when the
 * page's *content* actually changes (src/content/*.ts or the page's copy).
 */
const lastModified = {
  "": "2026-12-10",
  "/about": "2026-12-10",
  "/career": "2026-11-09",
  "/get-in-touch": "2026-07-28",
  "/faq": "2026-12-10",
  "/press": "2026-12-10",
} as const;

/**
 * Image sitemap entries (Google image extension). Only images that are about
 * the person go here, so image search for "Touseef Zahid" finds them under
 * their stable /public URL rather than only through /_next/image.
 */
const workImages = work.map((w) => canonicalUrl(w.thumb));
const graphicImages = graphics.map((g) => canonicalUrl(g.src));
const images: Partial<Record<keyof typeof lastModified, string[]>> = {
  "": [canonicalUrl(site.portrait), ...workImages],
  "/about": [canonicalUrl(site.portrait), canonicalUrl(introVideo.poster)],
  "/press": [canonicalUrl(site.portrait), ...graphicImages, ...workImages],
};

/**
 * Next 16 writes the video fields into sitemap.xml without XML-escaping them
 * (the image and URL fields it does escape), so a bare "&" in the title broke
 * the whole file: Google rejects a sitemap that is not well-formed XML. Escape
 * the free-text fields here. `npm run check` fails on any bare "&" in the
 * built sitemap, so if Next starts escaping them itself, the double escape
 * ("&amp;amp;") shows up in review instead of silently on Google.
 */
const xml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Video sitemap entry for the watch page of the intro video. */
const videos: Partial<Record<keyof typeof lastModified, MetadataRoute.Sitemap[number]["videos"]>> = {
  "/about": [
    {
      title: xml(introVideo.title),
      description: xml(introVideo.description),
      thumbnail_loc: canonicalUrl(introVideo.poster),
      content_loc: canonicalUrl(introVideo.src),
      duration: 31,
      publication_date: `${introVideo.uploadDate}T00:00:00+05:00`,
      family_friendly: "yes",
      uploader: { info: site.url, content: xml(site.name) },
    },
  ],
};

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(lastModified) as (keyof typeof lastModified)[]).map(
    (path) => ({
      ...(images[path] ? { images: images[path] } : {}),
      ...(videos[path] ? { videos: videos[path] } : {}),
      // Must be the exact string the page declares as its canonical, or Search
      // Console reports the sitemap URL as "Alternate page with proper
      // canonical tag" instead of indexing it.
      url: canonicalUrl(path),
      lastModified: new Date(lastModified[path]),
      changeFrequency: "monthly",
      priority: path === "" ? 1 : 0.8,
    }),
  );
}
