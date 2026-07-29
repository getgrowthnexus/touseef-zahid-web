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
    background_color: color.paper,
    theme_color: color.ink,
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
      // `purpose: "any"`, not "maskable": the mark is drawn edge-to-edge, and
      // the brass rule runs from 18% to 82% width — a maskable safe zone is the
      // centre 80% circle, which would clip both ends of the rule on Android.
      // Claiming maskable without the padding to back it up is how logos end up
      // cropped on home screens.
      {
        src: "/icon-512.png",
        type: "image/png",
        sizes: "512x512",
        purpose: "any",
      },
    ],
  };
}
