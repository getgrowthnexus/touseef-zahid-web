import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";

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
  "": "2026-07-28",
  "/about": "2026-07-28",
  "/career": "2026-07-28",
  "/get-in-touch": "2026-07-28",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(lastModified) as (keyof typeof lastModified)[]).map(
    (path) => ({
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
