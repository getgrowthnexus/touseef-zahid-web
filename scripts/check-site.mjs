#!/usr/bin/env node
/**
 * Static guard rails for the built site. Run after `npm run build`:
 *
 *   npm run check
 *
 * Reads the prerendered HTML in .next/server/app and the source tree, and fails
 * (exit 1) on any of:
 *   1. copy      — a string from scripts/copy-inventory.json missing from its page
 *   2. h1        — a page without exactly one <h1>
 *   3. links     — an internal href or #anchor that does not resolve
 *   4. tokens    — a colour literal outside the token files
 *   5. retired   — a colour or font from the pre-redesign look still present
 *
 * Horizontal overflow needs a real browser: see scripts/check-overflow.mjs.
 * No dependencies beyond Node.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const built = join(root, ".next/server/app");
const failures = [];
const fail = (check, msg) => failures.push(`[${check}] ${msg}`);

if (!existsSync(join(built, "index.html"))) {
  console.error("No build found. Run `npm run build` first.");
  process.exit(2);
}

/* ---------------------------------------------------------------- helpers */
const routes = {
  "/": "index.html",
  "/about": "about.html",
  "/career": "career.html",
  "/get-in-touch": "get-in-touch.html",
  "/faq": "faq.html",
  "/press": "press.html",
  "/_not-found": "_not-found.html",
};

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

/** Visible text of a document: drop script/style, tags become spaces. */
function textOf(html) {
  const body = html
    .replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    // Inline elements join their neighbours; block boundaries become a space.
    .replace(/<\/?(em|strong|b|i|span|a|wbr|small|abbr|code)\b[^>]*>/gi, "")
    .replace(/<[^>]+>/g, " ");
  return decode(body).replace(/\s+/g, " ").trim();
}

function walk(dir, exts, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, exts, out);
    else if (exts.includes(extname(name))) out.push(p);
  }
  return out;
}

const pages = Object.fromEntries(
  Object.entries(routes).map(([r, f]) => [r, readFileSync(join(built, f), "utf8")]),
);

/* ------------------------------------------------------------ 1. copy */
const inventory = JSON.parse(readFileSync(join(root, "scripts/copy-inventory.json"), "utf8"));
const allowed = new Set(Object.keys(inventory.allowedRemovals ?? {}));
for (const [route, strings] of Object.entries(inventory.pages)) {
  const text = textOf(pages[route]);
  // <title> is in <head>; include it so titles are guarded too.
  for (const s of strings) {
    if (allowed.has(s)) continue; // removed on purpose, reason recorded
    if (!text.includes(s)) fail("copy", `${route}: missing "${s}"`);
  }
}

/* -------------------------------------------------------------- 2. h1 */
for (const [route, html] of Object.entries(pages)) {
  const n = (html.match(/<h1[\s>]/gi) || []).length;
  if (n !== 1) fail("h1", `${route}: ${n} <h1> elements (want 1)`);
}

/* ----------------------------------------------------------- 3. links */
const known = new Set(Object.keys(routes).filter((r) => r !== "/_not-found"));
const extraRoutes = ["/sitemap.xml", "/robots.txt", "/manifest.webmanifest", "/opengraph-image"];
const ids = Object.fromEntries(
  Object.entries(pages).map(([r, html]) => [
    r,
    new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
  ]),
);
for (const [route, html] of Object.entries(pages)) {
  for (const [, raw] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)) {
    const href = decode(raw);
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    const [pathPart, hash] = href.split("#");
    if (pathPart === "") {
      if (hash && !ids[route].has(hash)) fail("links", `${route}: anchor "${href}" has no matching id`);
      continue;
    }
    const target = pathPart.replace(/\/$/, "") || "/";
    const isFile = existsSync(join(root, "public", target));
    if (!known.has(target) && !extraRoutes.includes(target) && !isFile) {
      fail("links", `${route}: link to unknown "${href}"`);
      continue;
    }
    if (hash && known.has(target) && !ids[target].has(hash)) {
      fail("links", `${route}: anchor "${href}" has no matching id`);
    }
  }
}

/* ------------------------------------------------------------ sitemap */
// Google rejects the whole sitemap if it is not well-formed XML. Next does not
// escape every field it writes (video fields went out with a bare "&"), so
// check the built file: no unescaped "&", and no double-escaped "&amp;amp;".
{
  const sm = readFileSync(join(built, "sitemap.xml.body"), "utf8");
  const bare = sm.match(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/gi);
  if (bare) fail("sitemap", `sitemap.xml has ${bare.length} unescaped "&" (invalid XML)`);
  if (/&amp;(amp|lt|gt|quot|apos);/.test(sm)) fail("sitemap", "sitemap.xml has double-escaped entities");
}

/* --------------------------------------------- 4 + 5. tokens, retired */
const tokenFiles = ["src/app/globals.css", "src/lib/tokens.ts"];
const colourLiteral = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b(?![0-9a-f])|\brgba?\(|\bhsla?\(/gi;
const retiredColours = ["#0a0a0a", "#2e2e2c", "#6b6b66", "#d8d4ca", "#f7f5f0", "#b4924c", "#8c7139"];
const retiredFonts = ["Instrument Serif", "Instrument_Serif", "Inter Tight", "Inter_Tight", "JetBrains", "brass"];

const sourceFiles = walk(join(root, "src"), [".ts", ".tsx", ".css"]);
for (const file of sourceFiles) {
  const rel = relative(root, file);
  const code = readFileSync(file, "utf8");
  if (!tokenFiles.includes(rel)) {
    // Ignore literals inside comments and the SVG/URL-encoded data URIs.
    const stripped = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
    const hits = stripped.match(colourLiteral);
    if (hits) fail("tokens", `${rel}: colour literal(s) ${[...new Set(hits)].join(", ")} — use a token`);
  }
}

const brandFiles = [
  ...sourceFiles,
  ...walk(join(root, "public"), [".svg", ".txt", ".webmanifest"]),
  ...walk(join(root, "tools"), [".py"]),
];
for (const file of brandFiles) {
  const rel = relative(root, file);
  const code = readFileSync(file, "utf8").toLowerCase();
  for (const c of retiredColours) if (code.includes(c)) fail("retired", `${rel}: retired colour ${c}`);
  for (const f of retiredFonts) {
    if (code.includes(f.toLowerCase())) fail("retired", `${rel}: retired font/accent "${f}"`);
  }
  // Python icon tools write colours as tuples: catch the old ones too.
  if (rel.endsWith(".py") && /0xb4,\s*0x92,\s*0x4c|0xf7,\s*0xf5,\s*0xf0/i.test(code)) {
    fail("retired", `${rel}: retired colour tuple`);
  }
}

/* ------------------------------------------------------------- report */
if (failures.length) {
  const byCheck = {};
  for (const f of failures) {
    const k = f.slice(1, f.indexOf("]"));
    (byCheck[k] ||= []).push(f);
  }
  for (const [k, list] of Object.entries(byCheck)) {
    console.error(`\n✗ ${k} — ${list.length} problem(s)`);
    for (const l of list.slice(0, 25)) console.error("  " + l);
    if (list.length > 25) console.error(`  … and ${list.length - 25} more`);
  }
  console.error(`\n${failures.length} problem(s).`);
  process.exit(1);
}
console.log("✓ copy, h1, links, sitemap, tokens, retired — all checks passed");
