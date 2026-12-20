#!/usr/bin/env node
/**
 * Prints the live status of the independent 1,000-page German SEO architecture:
 * - Preserved raw CSV datasets
 * - Audit breakdown (approved, research queue, manual review, merge, rejected)
 * - Launch identity & indexing gate status
 */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const readJson = (rel) => {
  const full = path.join(root, rel);
  return fs.existsSync(full) ? JSON.parse(fs.readFileSync(full, "utf8")) : null;
};

const audit = readJson("data/seo-generated/quality-audit.json");
const wave1 = readJson("data/seo-production/wave1-approved.json");
const queue = readJson("data/seo-production/wave1-research-queue.json");

const csvDir = path.join(root, "data", "seo-imports");
const csvFiles = fs.existsSync(csvDir)
  ? fs.readdirSync(csvDir).filter((f) => f.endsWith(".csv"))
  : [];

const isReal = (v) => Boolean(v && !v.startsWith("[") && !v.includes("example.de"));
const launchIdentityReady =
  isReal(process.env.NEXT_PUBLIC_BRAND_NAME) &&
  isReal(process.env.NEXT_PUBLIC_SITE_URL) &&
  isReal(process.env.NEXT_PUBLIC_COMPANY_NAME) &&
  isReal(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

const status = {
  projectMode: "independent-new-site (neutral placeholders active)",
  preservedCsvDatasets: csvFiles.length,
  totalStagedArchitecture: audit?.totalPagesAudited ?? 0,
  wave1ApprovedEditorial: wave1?.count ?? 0,
  wave2ResearchQueue: queue?.count ?? 0,
  manualReviewPool: audit?.decisionBreakdown?.manual_review ?? 0,
  mergeCandidates: audit?.decisionBreakdown?.merge ?? 0,
  rejectedPreserved: audit?.decisionBreakdown?.reject ?? 0,
  launchIdentityConfigured: launchIdentityReady,
  approvedEditorialIndexingEnabled:
    process.env.NEXT_PUBLIC_ENABLE_APPROVED_EDITORIAL_INDEX === "true" &&
    launchIdentityReady,
};

console.log(JSON.stringify(status, null, 2));
