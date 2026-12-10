#!/usr/bin/env node
/**
 * Horizontal-overflow check in a real browser. Needs a running server:
 *
 *   npm run build && npm run start -- -p 3100 &
 *   npm run check:overflow            # BASE_URL defaults to http://localhost:3100
 *
 * Loads every route at 320 / 390 / 768 / 1440px, with motion on and with
 * prefers-reduced-motion, and fails if the document is wider than the viewport
 * or any element's right edge pokes past it. Uses the Playwright that is
 * installed globally on the dev machine / CI image; it is not a dependency.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("Playwright is not available; install it globally to run this check.");
  process.exit(2);
}

const base = process.env.BASE_URL || "http://localhost:3100";
const routes = ["/", "/about", "/career", "/get-in-touch", "/faq", "/press", "/does-not-exist"];
const widths = [320, 390, 768, 1440];
const problems = [];

const browser = await chromium.launch();
for (const reducedMotion of ["no-preference", "reduce"]) {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
    for (const route of routes) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const docW = document.documentElement.scrollWidth;
        const offenders = [];
        for (const el of document.querySelectorAll("body *")) {
          const r = el.getBoundingClientRect();
          if (r.width && r.right > vw + 1) {
            // Ignore anything inside a deliberately clipped container.
            let p = el.parentElement, clipped = false;
            while (p && p !== document.body) {
              const o = getComputedStyle(p).overflowX;
              if (o === "hidden" || o === "clip") { clipped = true; break; }
              p = p.parentElement;
            }
            if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].join(".")} → ${Math.round(r.right)}px`);
          }
        }
        return { vw, docW, offenders: offenders.slice(0, 3) };
      });
      if (res.docW > res.vw || res.offenders.length) {
        problems.push(`${route} @${width}px (${reducedMotion}): doc ${res.docW}px > ${res.vw}px ${res.offenders.join("; ")}`);
      }
    }
    await page.close();
  }
}
await browser.close();

if (problems.length) {
  console.error("✗ overflow\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`✓ no horizontal overflow on ${routes.length} routes × ${widths.length} widths × 2 motion modes`);
