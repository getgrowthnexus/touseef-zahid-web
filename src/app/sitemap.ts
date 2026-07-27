import type { MetadataRoute } from "next";
import { site } from "@/lib/tokens";

// Static sitemap for the four routes (§10). Cached at build — no request-time API.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["", "/about", "/career", "/get-in-touch"];
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
