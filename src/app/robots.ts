import type { MetadataRoute } from "next";
import { site } from "@/lib/tokens";

/**
 * /robots.txt. Everything is crawlable — there is no admin surface, no search
 * pages and no API routes (the contact form is a server action, which is a
 * POST to the page itself and is not a crawlable URL).
 *
 * Deliberately omitted: a `host` directive. It is a Yandex-only extension that
 * expects a bare hostname, and Google ignores it; the apex/www question is
 * settled by the 308 redirect in next.config.ts plus the canonical tags.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
