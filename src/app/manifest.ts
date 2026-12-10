import type { MetadataRoute } from "next";
import { color, site } from "@/lib/tokens";

/**
 * Web app manifest (auto-served at /manifest.webmanifest and linked by Next).
 * Minimal by intent — this is a personal site, not an installable app — but a
 * complete manifest is a small "finished, made with care" signal for browsers,
 * crawlers and home-screen saves. Colours come from the one token source.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.role}`,
    short_name: site.name,
    description:
      "Personal site of Touseef Zahid — Entrepreneur & Lead Developer. Fast, hand-built web work.",
    start_url: "/",
    display: "standalone",
    background_color: color.canvas,
    theme_color: color.canvas,
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
      // The green ground fills the tile and the T sits well inside the centre
      // 80% circle, so the same file is safe for "any" and "maskable".
      { src: "/icon-512.png", type: "image/png", sizes: "512x512", purpose: "any" },
      {
        src: "/icon-512.png",
        type: "image/png",
        sizes: "512x512",
        purpose: "maskable",
      },
    ],
  };
}
