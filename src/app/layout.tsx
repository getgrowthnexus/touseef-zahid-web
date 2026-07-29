import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { color, site, verification } from "@/lib/tokens";

// Colours the mobile browser chrome to match the design in each scheme: paper
// while the light masthead is at the top, ink for the dark UI. In Next 16 this
// belongs in a `viewport` export, not `metadata`.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: color.paper },
    { media: "(prefers-color-scheme: dark)", color: color.ink },
  ],
};

// Self-hosted, subset latin, size-adjusted fallback (default) for near-zero CLS.
// Instrument Serif ships one weight (400) with a true italic — the signature.
const display = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
});

const text = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Personal site of Touseef Zahid — developer, entrepreneur and founder of Growth Nexus in RYK, PK. Fast, hand-built web software, shipped end to end.",
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  // Google Search Console ownership proof for the URL-prefix property. Emitted
  // on every page (the home page is the one it checks). See `verification` in
  // src/lib/tokens.ts — deleting it un-verifies the property.
  verification: { google: verification.google },
  // Declared by hand against files in /public rather than using Next's
  // app/icon.* convention. That convention fingerprints the URL
  // (/icon.svg?8594eba136ea4c97) and the hash changes on every build, but
  // Google requires a favicon URL that is *stable* across crawls — a moving
  // URL is why the SERP fell back to a generic icon. /public is served
  // verbatim, so these URLs never change.
  //
  // /favicon.ico is the load-bearing one: it is a real 16/32/48 multi-size ICO
  // at the root path that Google's favicon fetcher and every legacy consumer
  // request directly, with or without a <link>. The SVG is listed second so
  // modern browsers still prefer the vector in the tab.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  // Explicit and permissive: index everything, and let Google use full-size
  // image previews and unlimited snippet length in the SERP. Without the
  // googleBot block, Google applies its conservative preview defaults.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  // Suppresses the auto-linking of bare phone numbers/addresses on iOS Safari,
  // which would otherwise inject markup Google sees but the design never asked
  // for.
  formatDetection: { telephone: false, address: false, email: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable} ${mono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
