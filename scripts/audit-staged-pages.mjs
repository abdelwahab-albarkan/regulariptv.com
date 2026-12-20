#!/usr/bin/env node
/**
 * Comprehensive SEO Content Quality Audit for all 1,000 staged pages.
 *
 * Read-only against verified CSVs in `data/seo-imports/`.
 * Inspects `data/seo-generated/pages.staged.json`, cross-references verified
 * DataForSEO metrics (`search_volume`, `keyword_difficulty`, `cpc`, `intent`),
 * and writes a structured audit report to `data/seo-generated/quality-audit.json`.
 */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const stagedPath = path.join(root, "data", "seo-generated", "pages.staged.json");
const masterCsvPath = path.join(root, "data", "seo-imports", "germany-keywords-master.csv");
const outPath = path.join(root, "data", "seo-generated", "quality-audit.json");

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

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .trim()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9\s]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOPWORDS = new Set([
  "der", "die", "das", "und", "oder", "fuer", "fur", "mit", "ohne", "in",
  "im", "auf", "am", "an", "von", "zu", "zum", "zur", "ueber", "uber",
  "wie", "was", "ist", "ein", "eine", "beim", "bei", "per", "de",
]);

function stemTokens(str) {
  return normalizeText(str)
    .split(" ")
    .filter((t) => t.length > 1 && !STOPWORDS.has(t))
    .map((t) => t.replace(/(en|er|es|e|s)$/, "") || t);
}

function canonicalTokenKey(str) {
  return [...new Set(stemTokens(str))].sort().join("|");
}

function jaccard(setA, setB) {
  if (setA.size === 0 || setB.size === 0) return 0;
  let inter = 0;
  for (const x of setA) if (setB.has(x)) inter++;
  return inter / (setA.size + setB.size - inter);
}

// Off-topic / non-IPTV navigational, non-German, or grey-market / M3U-reseller queries
const OFF_TOPIC_EXACT_OR_PATTERNS = [
  // Non-German or grey-market IPTV reseller / unlicensed M3U queries
  /satin al|sat n al|\bgerman\b|\bbuy\b|\benglish\b|\bfree\b|\breseller\b|\bline\b|\bm3u\b|\bplaylist\b|\bhafen\b|\bxtream\b|\bserver\b|\bpanel\b|\bpro\b|\bsmarters\b|\bss iptv\b|\bnet iptv\b|\bset iptv\b|\bduplex\b|\bflix iptv\b|\btivimate\b|\bhot iptv\b/,
  /^ntv(\b|$)/,
  /^n tv(\b|$)/,
  /^tv programm/,
  /^fernsehprogramm/,
  /^tv spielfilm/,
  /^tv movie/,
  /^tv today/,
  /^tv digital/,
  /^hoerzu/,
  /^klack/,
  /^texxas/,
  /^welt tv/,
  /^bild tv/,
  /^servus tv/,
  /^arte tv/,
  /^3sat/,
  /^phoenix/,
  /^tagesschau/,
  /^sport1/,
  /^eurosport/,
  /^dmax/,
  /^prosieben/,
  /^sat 1/,
  /^sat1/,
  /^kabel eins/,
  /^vox(\b|$)/,
  /^rtl(\s|$|2|ii|up|plus|\+)/,
  /^ard(\s|$)/,
  /^zdf(\s|$)/,
  /^mdr(\s|$)/,
  /^ndr(\s|$)/,
  /^wdr(\s|$)/,
  /^swr(\s|$)/,
  /^br(\s|$)/,
  /^rbb(\s|$)/,
  /^hr(\s|$)/,
  /^kika/,
  /^toggo/,
  /^super rtl/,
  /^netflix/,
  /^disney/,
  /^amazon prime/,
  /^prime video/,
  /^wow tv/,
  /^sky go/,
  /^sky ticket/,
  /^dazn/,
  /^paramount/,
  /^apple tv\+/,
  /^apple tv plus/,
  /^youtube tv/,
  /^twitch/,
  /^pluto tv/,
  /^samsung tv plus/,
  /^rakuten tv/,
  /^freevee/,
  /^mediathekview/,
  /^tv\s*(schrank|board|wand|halterung|tisch|lowboard|moebel|bank|ständer|staender|test|kaufen|geraet|groesse|zoll|oled|qled|led|fernseher)/,
  /^smart tv\s*(kaufen|test|vergleich|angebot|55|65|43|50|32|75|zoll)/,
  /^(samsung|lg|sony|philips|hisense|panasonic|tcl|grundig)\s+(smart\s+)?tv(\s+(kaufen|test|55|65|43|50|32))?$/,
  /login|anmelden|kundenservice|hotline|telefonnummer|störung|stoerung|passwort|gutschein|rabattcode|kündigen|kuendigen/,
];

// Core German IPTV / Internet-TV / OTT-TV domain relevance signals
const CORE_DOMAIN_PATTERNS = [
  /\biptv\b/,
  /internet\s*tv/,
  /fernsehen\s*(ueber|uber|per|im|mit)\s*internet/,
  /tv\s*(ueber|uber|per)\s*internet/,
  /live\s*tv\s*(app|stream|streaming|anbieter|online|deutschland|smart tv|fire tv|apple tv)/,
  /tv\s*streaming\s*(anbieter|vergleich|app|dienst|kosten|test|deutschland)/,
  /(kabel\s*tv|kabelanschluss|satellit|sat|dvb)\s*(alternative|ersetzen|ohne|wegfall|nebenkosten)/,
  /fernsehen\s*ohne\s*(kabel|sat|anschluss|schuessel|receiver)/,
  /tv\s*ohne\s*(kabel|sat|anschluss)/,
  /(waipu|zattoo|magenta\s*tv|o2\s*tv|1&1\s*tv|giga\s*tv|joyn)\s*(vergleich|alternativ|kosten|preis|tarif|test|erfahrung|sender|smart tv|app|vs|oder)/,
  /(smart\s*tv|fire\s*tv|apple\s*tv|android\s*tv|google\s*tv|chromecast)\s*(fernsehen|live\s*tv|iptv|tv\s*app|streaming\s*app)/,
  /(iptv|internet\s*tv|tv\s*streaming)\s*(legal|kosten|preis|vergleich|anbieter|app|smart\s*tv|box|receiver|bandbreite|geschwindigkeit|einrichten|anleitung|deutschland)/,
];

function classifyRelevance(kw) {
  const n = normalizeText(kw);
  if (OFF_TOPIC_EXACT_OR_PATTERNS.some((re) => re.test(n))) {
    // Never allow non-German or grey-market M3U/reseller terms back in
    if (/satin al|sat n al|\bgerman\b|\bbuy\b|\bline\b|\bm3u\b|\bplaylist\b|\bhafen\b|\bsmarters\b|\bss iptv\b|\bnet iptv\b|\bset iptv\b|\bduplex\b|\bhot iptv\b|\btivimate\b|\bpro\b/.test(n)) {
      return "off_topic";
    }
    // Allow explicit legal IPTV/Internet-TV comparison/alternative queries even if a brand is mentioned
    if (/(iptv|internet\s*tv|kabel\s*tv\s*alternative|fernsehen\s*ohne\s*kabel)/.test(n)) {
      return "core";
    }
    return "off_topic";
  }
  if (CORE_DOMAIN_PATTERNS.some((re) => re.test(n))) {
    return "core";
  }
  // Check borderline TV/streaming terms
  if (/(waipu|zattoo|magenta|joyn|o2 tv|gigatv|freenet tv|streaming|smart tv|fire tv|apple tv|live tv|fernsehen)/.test(n)) {
    return "borderline";
  }
  return "off_topic";
}

function determineNeeds(kw, intent, clusterId) {
  const n = normalizeText(kw);
  const needs = [];
  needs.push("original_editorial_research");
  if (/(vergleich|anbieter|waipu|zattoo|magenta|joyn|o2|vodafone|1&1|freenet|test|beste|alternativ)/.test(n) || intent === "commercial") {
    needs.push("verified_provider_information");
  }
  if (/(smart tv|samsung|lg|sony|philips|fire tv|apple tv|android tv|google tv|chromecast|stick|box|receiver|app|ios|android)/.test(n) || clusterId === "smart-tv-geraete" || clusterId === "streaming-hardware") {
    needs.push("device_specific_compatibility_data");
  }
  if (/(einricht|install|anleitung|bandbreite|geschwindigkeit|mbit|wlan|router|4k|uhd|hd|codec|dns|netzwerk|ruckel)/.test(n) || clusterId === "apps-einrichtung" || clusterId === "technik-bandbreite") {
    needs.push("technical_documentation");
  }
  if (/(kosten|preis|tarif|abo|guenstig|monatlich|jahr|rabatt|gratis|kostenlos)/.test(n) || intent === "transactional" || clusterId === "kosten-tarife") {
    needs.push("pricing_verification");
  }
  if (/(legal|recht|gesetz|rundfunk|gez|nebenkosten|urheber|erlaubt|verboten|lizenz)/.test(n) || clusterId === "recht-wechsel") {
    needs.push("legal_fact_checking");
  }
  return [...new Set(needs)];
}

// Load data
const staged = JSON.parse(fs.readFileSync(stagedPath, "utf8")).pages || [];
const masterCsv = parseCsv(fs.readFileSync(masterCsvPath, "utf8")).rows;

const metricsByKw = new Map();
const clusterKeywordIndex = new Map();

for (const row of masterCsv) {
  const nk = normalizeText(row.keyword);
  metricsByKw.set(nk, {
    search_volume: Number(row.search_volume || 0),
    keyword_difficulty: Number(row.keyword_difficulty || 0),
    cpc: Number(row.cpc || 0),
    intent: row.intent || "informational",
    cluster_id: row.cluster_id || "allgemein-ratgeber",
  });
  const cid = row.cluster_id || "allgemein-ratgeber";
  const arr = clusterKeywordIndex.get(cid) || [];
  arr.push({ kw: row.keyword, nk, vol: Number(row.search_volume || 0), tokens: new Set(stemTokens(row.keyword)) });
  clusterKeywordIndex.set(cid, arr);
}

// Enrich all 1,000 staged pages with verified metrics
const enriched = staged.map((page, idx) => {
  const nk = normalizeText(page.primaryKeyword);
  const m = metricsByKw.get(nk) || {
    search_volume: 0,
    keyword_difficulty: 0,
    cpc: 0,
    intent: page.intent,
    cluster_id: page.clusterId || "allgemein-ratgeber",
  };
  const tokens = new Set(stemTokens(page.primaryKeyword));
  const tokenKey = canonicalTokenKey(page.primaryKeyword);
  const relevance = classifyRelevance(page.primaryKeyword);
  const needs = determineNeeds(page.primaryKeyword, page.intent, page.clusterId);

  // Find supporting keywords from master CSV (verified only) sharing >= 1 meaningful stem
  const clusterPool = clusterKeywordIndex.get(page.clusterId || "allgemein-ratgeber") || [];
  const supporting = [];
  for (const cand of clusterPool) {
    if (cand.nk === nk) continue;
    const sim = jaccard(tokens, cand.tokens);
    if (sim >= 0.34 && sim < 1.0) {
      supporting.push(cand.kw);
      if (supporting.length >= 5) break;
    }
  }

  return {
    index: idx,
    id: page.id,
    slug: page.path.replace(/^\/+/, ""),
    path: page.path,
    primaryKeyword: page.primaryKeyword,
    normalizedKw: nk,
    title: page.title,
    h1: page.h1,
    description: page.description,
    intent: page.intent,
    clusterId: page.clusterId || "allgemein-ratgeber",
    template: page.template,
    searchVolume: m.search_volume,
    keywordDifficulty: m.keyword_difficulty,
    cpc: m.cpc,
    tokens,
    tokenKey,
    relevance,
    needs,
    supportingKeywordsCount: supporting.length,
    supportingKeywordsSample: supporting.slice(0, 3),
    issues: [],
    decision: "manual_review",
    mergeTargetSlug: null,
  };
});

// 1. Detect duplicate or near-duplicate titles (exact or truncated prefix match)
const titleMap = new Map();
const titlePrefixMap = new Map();
for (const p of enriched) {
  const tNorm = normalizeText(p.title);
  const list = titleMap.get(tNorm) || [];
  list.push(p.slug);
  titleMap.set(tNorm, list);

  const prefix = tNorm.slice(0, 38);
  const pList = titlePrefixMap.get(prefix) || [];
  pList.push(p.slug);
  titlePrefixMap.set(prefix, pList);
}

for (const p of enriched) {
  const tNorm = normalizeText(p.title);
  if ((titleMap.get(tNorm)?.length || 0) > 1) {
    p.issues.push("duplicate_title");
  } else if (p.title.endsWith("...") || (titlePrefixMap.get(tNorm.slice(0, 38))?.length || 0) > 1) {
    p.issues.push("near_duplicate_or_truncated_title");
  }
}

// 2. Detect cannibalization & similar URL slugs via canonical stem tokenKey & Jaccard >= 0.75
// Pick highest searchVolume page as canonical winner in each overlap group
const sortedByVol = [...enriched].sort((a, b) => b.searchVolume - a.searchVolume || a.keywordDifficulty - b.keywordDifficulty);
const canonicalByTokenKey = new Map();
const acceptedForCluster = new Map();

for (const p of sortedByVol) {
  if (p.relevance === "off_topic") continue;

  // Exact stem/word-order duplicate (e.g. "iptv smart tv" vs "smart tv iptv")
  if (p.tokenKey && canonicalByTokenKey.has(p.tokenKey)) {
    const winner = canonicalByTokenKey.get(p.tokenKey);
    p.issues.push("cannibalization_exact_stem");
    p.issues.push("similar_slug");
    p.mergeTargetSlug = winner.slug;
    continue;
  }

  // High Jaccard similarity (>= 0.75) within same cluster
  const clusterAccepted = acceptedForCluster.get(p.clusterId) || [];
  let similarWinner = null;
  for (const w of clusterAccepted) {
    const sim = jaccard(p.tokens, w.tokens);
    if (sim >= 0.75) {
      similarWinner = w;
      break;
    }
  }

  if (similarWinner) {
    p.issues.push("cannibalization_high_overlap");
    p.issues.push("similar_slug");
    p.mergeTargetSlug = similarWinner.slug;
  } else {
    if (p.tokenKey) canonicalByTokenKey.set(p.tokenKey, p);
    clusterAccepted.push(p);
    acceptedForCluster.set(p.clusterId, clusterAccepted);
  }
}

// 3. Flag missing supporting keywords & insufficient content data
for (const p of enriched) {
  if (p.supportingKeywordsCount === 0) {
    p.issues.push("missing_supporting_keywords");
  }
  // All 1,000 staged pages currently lack dedicated unique editorial copy in the template
  p.issues.push("template_boilerplate_only");
}

// 4. Final mutually exclusive decision per page
for (const p of enriched) {
  if (p.relevance === "off_topic") {
    p.decision = "reject";
  } else if (p.mergeTargetSlug) {
    p.decision = "merge";
  } else if (
    p.relevance === "core" &&
    p.searchVolume >= 100 &&
    p.keywordDifficulty <= 65 &&
    p.supportingKeywordsCount >= 1 &&
    !p.issues.includes("duplicate_title")
  ) {
    // Distinguish between ready for immediate editorial production (informational/technical/device/legal guides
    // that don't strictly require live partner pricing feeds) vs requiring additional verified provider/pricing research
    const requiresCommercialFeed =
      p.needs.includes("verified_provider_information") ||
      p.needs.includes("pricing_verification");

    if (!requiresCommercialFeed) {
      p.decision = "ready_for_editorial_production";
    } else {
      p.decision = "requires_additional_research";
    }
  } else if (p.relevance === "core" && p.searchVolume >= 30) {
    p.decision = "requires_additional_research";
  } else {
    p.decision = "manual_review";
  }
}

// 5. Select Top 30 pages for first production wave
// Prioritize core relevance, non-merged, non-rejected, strong verified volume, manageable KD,
// diverse clusters & intents, and high content feasibility.
const candidatesForTop30 = enriched
  .filter(
    (p) =>
      p.relevance === "core" &&
      (p.decision === "ready_for_editorial_production" ||
        p.decision === "requires_additional_research") &&
      !p.mergeTargetSlug &&
      p.searchVolume >= 100,
  )
  .map((p) => {
    // Deterministic opportunity score based purely on verified metrics + feasibility
    const volScore = Math.log10(Math.max(10, p.searchVolume)) * 25;
    const kdPenalty = p.keywordDifficulty * 0.6;
    const feasibilityBonus =
      p.decision === "ready_for_editorial_production" ? 18 : 6;
    const supportBonus = Math.min(10, p.supportingKeywordsCount * 2);
    const score = Number((volScore - kdPenalty + feasibilityBonus + supportBonus).toFixed(2));
    return { ...p, productionScore: score };
  })
  .sort((a, b) => b.productionScore - a.productionScore || b.searchVolume - a.searchVolume);

const top30 = candidatesForTop30.slice(0, 30).map((p, rank) => ({
  rank: rank + 1,
  slug: p.slug,
  primaryKeyword: p.primaryKeyword,
  intent: p.intent,
  clusterId: p.clusterId,
  searchVolume: p.searchVolume,
  keywordDifficulty: p.keywordDifficulty,
  cpc: p.cpc,
  decision: p.decision,
  needs: p.needs,
  supportingKeywordsCount: p.supportingKeywordsCount,
  supportingKeywordsSample: p.supportingKeywordsSample,
  productionScore: p.productionScore,
}));

// Aggregate counts
const decisionCounts = {
  ready_for_editorial_production: 0,
  requires_additional_research: 0,
  merge: 0,
  reject: 0,
  manual_review: 0,
};
const issueCounts = {};
const needCounts = {};
const relevanceCounts = { core: 0, borderline: 0, off_topic: 0 };

for (const p of enriched) {
  decisionCounts[p.decision]++;
  relevanceCounts[p.relevance]++;
  for (const iss of p.issues) issueCounts[iss] = (issueCounts[iss] || 0) + 1;
  for (const n of p.needs) needCounts[n] = (needCounts[n] || 0) + 1;
}

// 6. Internal link integrity check across src/
const validRoutes = new Set([
  "/", "/vergleich", "/preise", "/geraete", "/anleitungen", "/ratgeber",
  "/faq", "/ueber-uns", "/kontakt", "/rechtliches", "/impressum",
  "/datenschutz", "/agb", "/themen",
  "/anleitungen/smart-tv-einrichtung",
  "/anleitungen/streaming-box-einrichtung",
  "/anleitungen/heimnetzwerk-optimieren",
  "/ratgeber/iptv-vs-ott-unterschiede",
  "/ratgeber/kaufberatung-streaming-hardware",
]);
for (const p of staged) {
  validRoutes.add("/themen/" + p.path.replace(/^\/+/, ""));
}

function walkSrc(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkSrc(full, acc);
    else if (/\.(ts|tsx)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const brokenInternalLinks = [];
const linkRegex = /(?:href|ctaHref|setupPath|parentPath):\s*"(\/[^"]*)"|href="(\/[^"]*)"/g;
for (const file of walkSrc(path.join(root, "src"))) {
  const txt = fs.readFileSync(file, "utf8");
  let m;
  while ((m = linkRegex.exec(txt)) !== null) {
    const target = m[1] || m[2];
    if (target.startsWith("/api/")) continue;
    if (!validRoutes.has(target)) {
      brokenInternalLinks.push({
        file: path.relative(root, file),
        target,
      });
    }
  }
}

const summary = {
  auditedAt: new Date().toISOString(),
  totalPagesAudited: enriched.length,
  relevanceBreakdown: relevanceCounts,
  decisionBreakdown: decisionCounts,
  issueCounts,
  editorialNeedCounts: needCounts,
  internalLinkAudit: {
    totalValidRoutes: validRoutes.size,
    brokenLinksCount: brokenInternalLinks.length,
    brokenLinks: brokenInternalLinks,
  },
  top30ProductionSelection: top30,
  sampleRejects: enriched
    .filter((p) => p.decision === "reject")
    .slice(0, 20)
    .map((p) => ({ slug: p.slug, keyword: p.primaryKeyword, volume: p.searchVolume })),
  sampleMerges: enriched
    .filter((p) => p.decision === "merge")
    .slice(0, 20)
    .map((p) => ({
      slug: p.slug,
      keyword: p.primaryKeyword,
      volume: p.searchVolume,
      mergeInto: p.mergeTargetSlug,
      reason: p.issues.filter((i) => i.startsWith("cannibalization")),
    })),
};

fs.writeFileSync(outPath, JSON.stringify(summary, null, 2), "utf8");

console.log("=== 1,000-Page SEO Content Quality Audit ===");
console.log("Total audited:", summary.totalPagesAudited);
console.log("Relevance:", JSON.stringify(relevanceCounts));
console.log("Decisions:", JSON.stringify(decisionCounts, null, 2));
console.log("Issue counts:", JSON.stringify(issueCounts, null, 2));
console.log("Editorial needs:", JSON.stringify(needCounts, null, 2));
console.log("Top 30 selected:", top30.length);
