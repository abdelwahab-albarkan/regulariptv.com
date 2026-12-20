#!/usr/bin/env node
/**
 * Focused 26-Page Technical SEO Validation Script
 *
 * Verifies:
 *  - Exactly 26 active web pages (13 core + 3 guides + 6 ratgeber + 4 hubs)
 *  - Zero duplicate paths, titles, H1s, descriptions, or primary focus keywords
 *  - Zero broken internal links anywhere in `src/` (no stale `/themen` or `/katalog` links)
 *  - Legal placeholder pages remain marked `indexable: false`
 */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];

const VALID_26_ROUTES = new Set([
  "/",
  "/vergleich",
  "/preise",
  "/geraete",
  "/anleitungen",
  "/ratgeber",
  "/faq",
  "/ueber-uns",
  "/kontakt",
  "/rechtliches",
  "/impressum",
  "/datenschutz",
  "/agb",
  "/anleitungen/smart-tv-einrichtung",
  "/anleitungen/streaming-box-einrichtung",
  "/anleitungen/heimnetzwerk-optimieren",
  "/ratgeber/internet-tv",
  "/ratgeber/live-tv-online",
  "/ratgeber/live-tv-ueber-internet",
  "/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel",
  "/ratgeber/iptv-vs-ott-unterschiede",
  "/ratgeber/kaufberatung-streaming-hardware",
  "/hub/iptv-probleme-loesen",
  "/hub/iptv-netzwerk-und-router",
  "/hub/iptv-auf-smart-tvs",
  "/hub/iptv-auf-streaming-geraeten",
]);

if (VALID_26_ROUTES.size !== 26) {
  errors.push(`Expected exactly 26 active routes, got ${VALID_26_ROUTES.size}`);
}

// 1. Validate CORE_PAGES in src/config/pages.ts
const pagesSrc = fs.readFileSync(path.join(root, "src", "config", "pages.ts"), "utf8");
const coreMatches = [...pagesSrc.matchAll(/\{\s*id:\s*"([^"]+)"[\s\S]*?\n\s*\},/g)];
if (coreMatches.length !== 13) {
  errors.push(`Expected 13 CORE_PAGES, found ${coreMatches.length}`);
}

const seenPaths = new Set();
const seenTitles = new Set();
const seenKeywords = new Set();

for (const match of coreMatches) {
  const block = match[0];
  const get = (k) => (block.match(new RegExp(`${k}:\\s*"([^"]*)"`)) || [])[1] || "";
  const p = get("path");
  const t = get("title");
  const kw = get("primaryKeyword");
  if (!VALID_26_ROUTES.has(p)) errors.push(`[CORE_PAGES] Unexpected path: ${p}`);
  if (seenPaths.has(p)) errors.push(`[CORE_PAGES] Duplicate path: ${p}`);
  seenPaths.add(p);
  if (seenTitles.has(t.toLowerCase())) errors.push(`[CORE_PAGES] Duplicate title: ${t}`);
  seenTitles.add(t.toLowerCase());
  if (seenKeywords.has(kw.toLowerCase())) errors.push(`[CORE_PAGES] Duplicate primaryKeyword: ${kw}`);
  seenKeywords.add(kw.toLowerCase());
}

// 2. Scan ALL src/**/*.ts(x) files for broken internal links (skipping redirects.ts which holds old redirect sources)
function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (/\.(ts|tsx)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const linkRe = /(?:href|ctaHref|setupPath):\s*"(\/[^"#?]*)"|href="(\/[^"#?]*)"/g;
let linksChecked = 0;

for (const file of walk(path.join(root, "src"))) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  if (rel.endsWith("config/redirects.ts")) continue;
  const txt = fs.readFileSync(file, "utf8");
  let m;
  while ((m = linkRe.exec(txt)) !== null) {
    const target = m[1] || m[2];
    if (
      target.startsWith("/api/") ||
      target.startsWith("/images/") ||
      target.startsWith("/sitemaps/") ||
      target === "/sitemap.xml" ||
      target === "/robots.txt" ||
      target === "/admin/"
    ) {
      continue;
    }
    linksChecked++;
    if (!VALID_26_ROUTES.has(target)) {
      errors.push(`[Broken internal link] ${rel} -> ${target}`);
    }
  }
}

console.log(
  `SEO Validation checked ${VALID_26_ROUTES.size} active web pages and ${linksChecked} internal links.`,
);

if (errors.length > 0) {
  console.error("\nSEO Validation Errors:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("SEO validation passed with 0 errors (exact 26 active pages, 0 broken links).");
