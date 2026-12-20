#!/usr/bin/env node
/**
 * Generates a complete Markdown report listing the exact page count and EVERY
 * SINGLE URL (all 1,031 web pages + 8 technical/API endpoints) in the site.
 */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const csvPath = path.join(root, "reports", "seo-audit", "focus-keyword-registry.csv");
const outPath = path.join(root, "reports", "site-pages-complete-report.md");

function parseRow(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

const lines = fs.readFileSync(csvPath, "utf8").trim().split(/\r?\n/);
const headers = parseRow(lines[0]);
const rows = lines.slice(1).map((line) => {
  const cols = parseRow(line);
  const obj = {};
  headers.forEach((h, i) => {
    obj[h] = cols[i] || "";
  });
  return obj;
});

const core = rows.filter(
  (r) =>
    !r.url.startsWith("/hub/") &&
    !r.url.startsWith("/themen/") &&
    !r.url.startsWith("/anleitungen/") &&
    !r.url.startsWith("/ratgeber/") &&
    r.url !== "/themen",
);
const guides = rows.filter((r) => r.url.startsWith("/anleitungen/"));
const blog = rows.filter((r) => r.url.startsWith("/ratgeber/"));
const hubs = rows.filter((r) => r.url.startsWith("/hub/"));
const themenIndex = rows.filter((r) => r.url === "/themen");
const catalog = rows.filter((r) => r.url.startsWith("/themen/"));

const BASE = "http://localhost:3026";

let md = `# Complete Website Pages & Links Report (${rows.length} Pages)\n\n`;
md += `Generated: ${new Date().toISOString()} from \`reports/seo-audit/focus-keyword-registry.csv\`.\n\n`;
md += `## 1. Page Count Summary\n\n`;
md += `| Section | Page Count | Indexation Status |\n`;
md += `|---|---:|---|\n`;
md += `| Core Portal Pages (\`/\`, \`/preise\`, \`/katalog\`, etc.) | ${core.length} | 11 Indexable, 3 Legal \`noindex\` |\n`;
md += `| Installation Guides (\`/anleitungen/[slug]\`) | ${guides.length} | Indexable |\n`;
md += `| Editorial Blog / Ratgeber (\`/ratgeber/[slug]\`) | ${blog.length} | Indexable |\n`;
md += `| Semantic Topic Hubs (\`/hub/[hubSlug]\`) | ${hubs.length} | Indexable (Page 1) |\n`;
md += `| Catalog Explorer (\`/themen\`) | ${themenIndex.length} | \`noindex\` (staged) |\n`;
md += `| Unique Catalog & Troubleshooting Pages (\`/themen/[slug]\`) | ${catalog.length} | \`noindex\` (4 Wave 1 editorial + 996 problem/device/router pages) |\n`;
md += `| **Total Web Pages** | **${rows.length}** | **27 Indexable in Sitemaps · 1,004 \`noindex\` Protected** |\n\n`;

md += `### Technical & API Endpoints (8 additional routes)\n`;
for (const ep of [
  "/sitemap.xml",
  "/sitemaps/core.xml",
  "/sitemaps/guides.xml",
  "/sitemaps/hubs.xml",
  "/sitemaps/editorial.xml",
  "/robots.txt",
  "/api/catalog",
  "/api/contact",
]) {
  md += `- \`${ep}\` — ${BASE}${ep}\n`;
}

function renderTable(title, list) {
  let out = `\n---\n\n## ${title} (${list.length})\n\n`;
  out += `| # | Route | Local Preview Link | Primary Focus Keyword | Parent Hub | Status |\n`;
  out += `|---:|---|---|---|---|---|\n`;
  list.forEach((r, idx) => {
    out += `| ${idx + 1} | \`${r.url}\` | ${BASE}${r.url} | ${r.primary_focus_keyword} | \`${r.parent_topic}\` | \`${r.indexation_status}\` |\n`;
  });
  return out;
}

md += renderTable("2. Core Portal Pages", core);
md += renderTable("3. Installation Guides", guides);
md += renderTable("4. Editorial Blog / Ratgeber Articles", blog);
md += renderTable("5. Semantic Topic Hubs (11 Hubs)", hubs);
md += renderTable("6. Catalog Explorer Hub", themenIndex);

md += `\n---\n\n## 7. All 1,000 Unique Catalog & Troubleshooting Pages (\`/themen/[slug]\`)\n\n`;
const byParent = new Map();
for (const r of catalog) {
  const arr = byParent.get(r.parent_topic) || [];
  arr.push(r);
  byParent.set(r.parent_topic, arr);
}

let num = 1;
for (const [parentUrl, list] of byParent.entries()) {
  md += `### Parent Hub: \`${parentUrl}\` (${list.length} pages)\n\n`;
  md += `| # | Route | Local Preview Link | Focus Keyword |\n`;
  md += `|---:|---|---|---|\n`;
  for (const r of list) {
    md += `| ${num} | \`${r.url}\` | ${BASE}${r.url} | ${r.primary_focus_keyword} |\n`;
    num++;
  }
  md += `\n`;
}

fs.writeFileSync(outPath, md, "utf8");
console.log(
  `Generated reports/site-pages-complete-report.md (${rows.length} pages, ${(md.length / 1024).toFixed(1)} KB)`,
);
console.log("Pages per parent hub:");
for (const [parentUrl, list] of byParent.entries()) {
  console.log(`  ${parentUrl}: ${list.length}`);
}
