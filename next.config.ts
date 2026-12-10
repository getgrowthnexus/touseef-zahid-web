import type { NextConfig } from "next";
import { site } from "./src/lib/tokens";

// This site ships zero third parties, so the CSP can be genuinely tight.
// It is set as a static response header (not via a nonce/proxy) on purpose:
// nonce-based CSP forces every page into dynamic rendering, which would break
// static generation and the Lighthouse/perf budget in section 10 of the brief.
// `unsafe-inline` is scoped to script/style only, because Next's hydration
// bootstrap emits inline <script>/<style> on statically rendered pages. There
// is no `unsafe-eval` in production. A future hardening path is experimental
// SRI (hash-based CSP) which keeps static generation — see the CSP guide in
// node_modules/next/dist/docs — but it is not needed to ship.
const isDev = process.env.NODE_ENV === "development";

// Cloudflare Turnstile (§8.2) is the only optional third party. It is loaded
// ONLY when a site key is configured, so a default deploy still makes zero
// third-party requests. The CSP allows its origin only in a build where the
// site key is set (NEXT_PUBLIC_* is inlined at build time, so the two agree).
const turnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  ? " https://challenges.cloudflare.com"
  : "";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${turnstile}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self'${turnstile}`,
  `frame-src ${turnstile ? turnstile.trim() : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  // Don't advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
  // Hostinger shared hosting caps how many processes an account can run, so
  // the build compiles in the main process with a single static-gen worker.
  experimental: {
    webpackBuildWorker: false,
    cpus: 1,
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  // One canonical hostname: www. Without this, the apex and www serve identical
  // HTML and Google has to guess which to index — the classic duplicate-content
  // report in Search Console. A permanent 308 from the apex to www settles it.
  //
  // If the host (now Hostinger) also redirects between apex and www, it must
  // point the same direction (to www), or the two redirects loop forever.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: site.domain }],
        destination: `${site.url}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
