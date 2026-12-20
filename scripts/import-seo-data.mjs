#!/usr/bin/env node
/**
 * Phase 2 SEO Keyword & Blueprint Import Pipeline
 *
 * Reads verified Gemini CSV exports from `data/seo-imports/`:
 *  - germany-keywords-master.csv
 *  - germany-competitors.csv
 *  - germany-keyword-clusters.csv
 *  - germany-1000-pages-blueprint.csv
 *  - competitor-top-pages.csv
 *  - competitor-gap-analysis.csv
 *
 * Outputs:
 *  - data/seo-generated/import-report.json
 *  - data/seo-generated/pages.staged.json (NEVER auto-published)
 */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const importDir = path.join(root, "data", "seo-imports");
const outDir = path.join(root, "data", "seo-generated");

const SCHEMAS = {
  "germany-keywords-master.csv": ["keyword", "intent"],
  "germany-competitors.csv": ["domain"],
  "germany-keyword-clusters.csv": [
    "cluster_id",
    "cluster_name",
    "primary_keyword",
    "intent",
  ],
  "germany-1000-pages-blueprint.csv": [
    "slug",
    "primary_keyword",
    "intent",
    "title",
    "h1",
  ],
  "competitor-top-pages.csv": ["domain", "url", "primary_keyword"],
  "competitor-gap-analysis.csv": ["keyword", "intent"],
};

const VALID_INTENTS = new Set([
  "informational",
  "commercial",
  "transactional",
  "navigational",
]);

function parseCsv(content) {
  const clean = content.replace(/^\uFEFF/, "").trim();
  if (!clean) return { headers: [], rows: [] };
  const rawRows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field.trim());
      rawRows.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n") {
      row.push(field.trim());
      rawRows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rawRows.push(row);
  }
  const [headerRow, ...dataRows] = rawRows;
  if (!headerRow) return { headers: [], rows: [] };
  const headers = headerRow.map((h) => h.toLowerCase().trim());
  const rows = dataRows
    .filter((r) => r.some((c) => c.length > 0))
    .map((cells) => {
      const rec = {};
      headers.forEach((h, idx) => {
        rec[h] = (cells[idx] ?? "").trim();
      });
      return rec;
    });
  return { headers, rows };
}

function normalizeKeyword(kw) {
  return (kw || "").toLowerCase().trim().replace(/\s+/g, " ");
}

function toGermanSlug(input) {
  const normalized = (input || "")
    .toLowerCase()
    .trim()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9/]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^\/+|\/+$/g, "")
    .replace(/^-+|-+$/g, "");
  return `/${normalized}`;
}

function normalizeIntent(raw) {
  const value = (raw || "").toLowerCase().trim();
  return VALID_INTENTS.has(value) ? value : "informational";
}

fs.mkdirSync(outDir, { recursive: true });

const filesFound = [];
const filesMissing = [];
const schemaErrors = [];
const parsedByFile = {};

for (const [fileName, requiredColumns] of Object.entries(SCHEMAS)) {
  const fullPath = path.join(importDir, fileName);
  if (!fs.existsSync(fullPath)) {
    filesMissing.push(fileName);
    continue;
  }
  filesFound.push(fileName);
  const parsed = parseCsv(fs.readFileSync(fullPath, "utf8"));
  const missingCols = requiredColumns.filter(
    (col) => !parsed.headers.includes(col),
  );
  if (missingCols.length > 0) {
    schemaErrors.push({ file: fileName, missingColumns: missingCols });
  } else {
    parsedByFile[fileName] = parsed.rows;
  }
}

// 1. Duplicate keyword detection & intent grouping from master keywords
const keywordCounts = new Map();
const intentSummary = {
  informational: 0,
  commercial: 0,
  transactional: 0,
  navigational: 0,
};

for (const row of parsedByFile["germany-keywords-master.csv"] || []) {
  const nk = normalizeKeyword(row.keyword);
  if (!nk) continue;
  keywordCounts.set(nk, (keywordCounts.get(nk) || 0) + 1);
  const intent = normalizeIntent(row.intent);
  intentSummary[intent] = (intentSummary[intent] || 0) + 1;
}

const duplicateKeywords = [...keywordCounts.entries()]
  .filter(([, count]) => count > 1)
  .map(([normalizedKeyword, occurrences]) => ({ normalizedKeyword, occurrences }));

// 2. Cannibalization detection & staged page generation from blueprint
const keywordToUrls = new Map();
const stagedPages = [];

for (const row of parsedByFile["germany-1000-pages-blueprint.csv"] || []) {
  const urlPath = toGermanSlug(row.slug || row.primary_keyword);
  const nk = normalizeKeyword(row.primary_keyword);
  const reviewFlags = [];

  if (!nk) reviewFlags.push("missing_primary_keyword");
  if (!row.title || row.title.length < 25) reviewFlags.push("title_too_short");
  if (!row.h1) reviewFlags.push("missing_h1");
  if (!row.description || row.description.length < 60) {
    reviewFlags.push("insufficient_meta_description");
  }
  if (!row.unique_value_notes || row.unique_value_notes.length < 25) {
    reviewFlags.push("insufficient_unique_information");
  }

  if (nk) {
    const urls = keywordToUrls.get(nk) || new Set();
    urls.add(urlPath);
    keywordToUrls.set(nk, urls);
  }

  const isApproved =
    (row.approved || "").toLowerCase() === "true" ||
    (row.approved || "").toLowerCase() === "yes" ||
    row.approved === "1";

  if (!isApproved) {
    reviewFlags.push("awaiting_editorial_approval");
  }

  stagedPages.push({
    id: urlPath.replace(/^\//, "").replace(/\//g, "-") || "unnamed",
    path: urlPath,
    primaryKeyword: row.primary_keyword || "",
    intent: normalizeIntent(row.intent),
    title: row.title || "",
    h1: row.h1 || "",
    description: row.description || "",
    clusterId: row.cluster_id || undefined,
    template: row.template || "seo_landing",
    // NEVER auto-publish imported pages
    status: reviewFlags.length > 0 ? "needs_review" : "draft",
    indexable: false,
    reviewFlags,
  });
}

const cannibalizationIssues = [...keywordToUrls.entries()]
  .filter(([, urls]) => urls.size > 1)
  .map(([normalizedKeyword, urls]) => ({
    normalizedKeyword,
    urls: [...urls],
  }));

// Mark cannibalized staged pages as needs_review
const cannibalizedSet = new Set(
  cannibalizationIssues.map((c) => c.normalizedKeyword),
);
for (const page of stagedPages) {
  if (cannibalizedSet.has(normalizeKeyword(page.primaryKeyword))) {
    if (!page.reviewFlags.includes("keyword_cannibalization")) {
      page.reviewFlags.push("keyword_cannibalization");
    }
    page.status = "needs_review";
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  filesFound,
  filesMissing,
  schemaErrors,
  duplicateKeywords,
  cannibalizationIssues,
  intentSummary,
  stagedPagesCount: stagedPages.length,
  flaggedForReviewCount: stagedPages.filter((p) => p.status === "needs_review")
    .length,
};

fs.writeFileSync(
  path.join(outDir, "import-report.json"),
  JSON.stringify(report, null, 2),
);
fs.writeFileSync(
  path.join(outDir, "pages.staged.json"),
  JSON.stringify({ generatedAt: report.generatedAt, pages: stagedPages }, null, 2),
);

console.log("SEO Import Pipeline Summary:");
console.log(`  Files found:   ${filesFound.length}/6`);
console.log(`  Files missing: ${filesMissing.length}/6`);
console.log(`  Schema errors: ${schemaErrors.length}`);
console.log(`  Duplicates:    ${duplicateKeywords.length}`);
console.log(`  Cannibalized:  ${cannibalizationIssues.length}`);
console.log(`  Staged pages:  ${stagedPages.length} (0 auto-published)`);

if (schemaErrors.length > 0) {
  console.error("\nSchema validation failed:", JSON.stringify(schemaErrors, null, 2));
  process.exit(1);
}
