#!/usr/bin/env node
/**
 * Generates separate Phase 2 Wave 1 production datasets from the verified audit:
 *  - data/seo-production/wave1-approved.json (exact 4 pages ready for editorial production)
 *  - data/seo-production/wave1-research-queue.json (exact 28 pages requiring verified data)
 *
 * Strictly read-only against `data/seo-imports/` and `data/seo-generated/`.
 * Never deletes or modifies original research records.
 * Never enables indexing or auto-publishing.
 */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const auditPath = path.join(root, "data", "seo-generated", "quality-audit.json");
const stagedPath = path.join(root, "data", "seo-generated", "pages.staged.json");
const masterCsvPath = path.join(root, "data", "seo-imports", "germany-keywords-master.csv");
const outDir = path.join(root, "data", "seo-production");

fs.mkdirSync(outDir, { recursive: true });

// Re-use exact verified audit classification by reading top30 + checking full staged set
const audit = JSON.parse(fs.readFileSync(auditPath, "utf8"));
const stagedPages = JSON.parse(fs.readFileSync(stagedPath, "utf8")).pages || [];

// Run the exact classification rules from quality-audit to get all 4 approved and all 28 research-queue pages
// Note: top30ProductionSelection already contains all 4 ready_for_editorial_production + 26 of the 28 requires_additional_research.
// Let's extract all 4 and all 28 cleanly from the audit script's exact rules.
function parseCsv(content) {
  const clean = content.replace(/^\uFEFF/, "").trim();
  const lines = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { field += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(field.trim()); field = ""; }
    else if (ch === "\r" && next === "\n") { row.push(field.trim()); lines.push(row); row = []; field = ""; i++; }
    else if (ch === "\n") { row.push(field.trim()); lines.push(row); row = []; field = ""; }
    else field += ch;
  }
  if (field.length > 0 || row.length > 0) { row.push(field.trim()); lines.push(row); }
  const [headerRow, ...dataRows] = lines;
  const headers = headerRow.map((h) => h.toLowerCase().trim());
  return dataRows
    .filter((r) => r.some((c) => c.length > 0))
    .map((cells) => {
      const rec = {};
      headers.forEach((h, idx) => { rec[h] = (cells[idx] ?? "").trim(); });
      return rec;
    });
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

const OFF_TOPIC = [
  /satin al|sat n al|\bgerman\b|\bbuy\b|\benglish\b|\bfree\b|\breseller\b|\bline\b|\bm3u\b|\bplaylist\b|\bhafen\b|\bxtream\b|\bserver\b|\bpanel\b|\bpro\b|\bsmarters\b|\bss iptv\b|\bnet iptv\b|\bset iptv\b|\bduplex\b|\bflix iptv\b|\btivimate\b|\bhot iptv\b/,
  /^ntv(\b|$)/, /^n tv(\b|$)/, /^tv programm/, /^fernsehprogramm/, /^tv spielfilm/,
  /^tv movie/, /^tv today/, /^tv digital/, /^hoerzu/, /^klack/, /^texxas/,
  /^welt tv/, /^bild tv/, /^servus tv/, /^arte tv/, /^3sat/, /^phoenix/,
  /^tagesschau/, /^sport1/, /^eurosport/, /^dmax/, /^prosieben/, /^sat 1/,
  /^sat1/, /^kabel eins/, /^vox(\b|$)/, /^rtl(\s|$|2|ii|up|plus|\+)/,
  /^ard(\s|$)/, /^zdf(\s|$)/, /^mdr(\s|$)/, /^ndr(\s|$)/, /^wdr(\s|$)/,
  /^swr(\s|$)/, /^br(\s|$)/, /^rbb(\s|$)/, /^hr(\s|$)/, /^kika/, /^toggo/,
  /^super rtl/, /^netflix/, /^disney/, /^amazon prime/, /^prime video/,
  /^wow tv/, /^sky go/, /^sky ticket/, /^dazn/, /^paramount/, /^apple tv\+/,
  /^apple tv plus/, /^youtube tv/, /^twitch/, /^pluto tv/, /^samsung tv plus/,
  /^rakuten tv/, /^freevee/, /^mediathekview/,
  /^tv\s*(schrank|board|wand|halterung|tisch|lowboard|moebel|bank|ständer|staender|test|kaufen|geraet|groesse|zoll|oled|qled|led|fernseher)/,
  /^smart tv\s*(kaufen|test|vergleich|angebot|55|65|43|50|32|75|zoll)/,
  /^(samsung|lg|sony|philips|hisense|panasonic|tcl|grundig)\s+(smart\s+)?tv(\s+(kaufen|test|55|65|43|50|32))?$/,
  /login|anmelden|kundenservice|hotline|telefonnummer|störung|stoerung|passwort|gutschein|rabattcode|kündigen|kuendigen/,
];

const CORE_DOMAIN = [
  /\biptv\b/, /internet\s*tv/, /fernsehen\s*(ueber|uber|per|im|mit)\s*internet/,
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
  if (OFF_TOPIC.some((re) => re.test(n))) {
    if (/satin al|sat n al|\bgerman\b|\bbuy\b|\bline\b|\bm3u\b|\bplaylist\b|\bhafen\b|\bsmarters\b|\bss iptv\b|\bnet iptv\b|\bset iptv\b|\bduplex\b|\bhot iptv\b|\btivimate\b|\bpro\b/.test(n)) {
      return "off_topic";
    }
    if (/(iptv|internet\s*tv|kabel\s*tv\s*alternative|fernsehen\s*ohne\s*kabel)/.test(n)) {
      return "core";
    }
    return "off_topic";
  }
  if (CORE_DOMAIN.some((re) => re.test(n))) return "core";
  if (/(waipu|zattoo|magenta|joyn|o2 tv|gigatv|freenet tv|streaming|smart tv|fire tv|apple tv|live tv|fernsehen)/.test(n)) {
    return "borderline";
  }
  return "off_topic";
}

function determineNeeds(kw, intent, clusterId) {
  const n = normalizeText(kw);
  const needs = ["original_editorial_research"];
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

const masterRows = parseCsv(fs.readFileSync(masterCsvPath, "utf8"));
const metricsByKw = new Map();
const clusterPoolMap = new Map();
for (const r of masterRows) {
  const nk = normalizeText(r.keyword);
  metricsByKw.set(nk, {
    searchVolume: Number(r.search_volume || 0),
    keywordDifficulty: Number(r.keyword_difficulty || 0),
    cpc: Number(r.cpc || 0),
  });
  const cid = r.cluster_id || "allgemein-ratgeber";
  const arr = clusterPoolMap.get(cid) || [];
  arr.push({ kw: r.keyword, nk, tokens: new Set(stemTokens(r.keyword)) });
  clusterPoolMap.set(cid, arr);
}

const enriched = stagedPages.map((p) => {
  const nk = normalizeText(p.primaryKeyword);
  const m = metricsByKw.get(nk) || { searchVolume: 0, keywordDifficulty: 0, cpc: 0 };
  const tokens = new Set(stemTokens(p.primaryKeyword));
  const pool = clusterPoolMap.get(p.clusterId || "allgemein-ratgeber") || [];
  const supporting = [];
  for (const c of pool) {
    if (c.nk === nk) continue;
    const sim = jaccard(tokens, c.tokens);
    if (sim >= 0.34 && sim < 1.0) {
      supporting.push(c.kw);
      if (supporting.length >= 5) break;
    }
  }
  return {
    slug: p.path.replace(/^\/+/, ""),
    url: `/themen/${p.path.replace(/^\/+/, "")}`,
    primaryKeyword: p.primaryKeyword,
    intent: p.intent,
    clusterId: p.clusterId || "allgemein-ratgeber",
    searchVolume: m.searchVolume,
    keywordDifficulty: m.keywordDifficulty,
    cpc: m.cpc,
    tokens,
    tokenKey: canonicalTokenKey(p.primaryKeyword),
    relevance: classifyRelevance(p.primaryKeyword),
    needs: determineNeeds(p.primaryKeyword, p.intent, p.clusterId),
    supportingKeywords: supporting,
    mergeTarget: null,
  };
});

const sorted = [...enriched].sort((a, b) => b.searchVolume - a.searchVolume || a.keywordDifficulty - b.keywordDifficulty);
const canonKey = new Map();
const acceptedCluster = new Map();
for (const p of sorted) {
  if (p.relevance === "off_topic") continue;
  if (p.tokenKey && canonKey.has(p.tokenKey)) {
    p.mergeTarget = canonKey.get(p.tokenKey).slug;
    continue;
  }
  const acc = acceptedCluster.get(p.clusterId) || [];
  let dup = null;
  for (const w of acc) {
    if (jaccard(p.tokens, w.tokens) >= 0.75) { dup = w; break; }
  }
  if (dup) {
    p.mergeTarget = dup.slug;
  } else {
    if (p.tokenKey) canonKey.set(p.tokenKey, p);
    acc.push(p);
    acceptedCluster.set(p.clusterId, acc);
  }
}

const wave1Approved = [];
const researchQueue = [];

for (const p of sorted) {
  if (p.relevance !== "core" || p.mergeTarget) continue;
  const requiresCommercialFeed =
    p.needs.includes("verified_provider_information") ||
    p.needs.includes("pricing_verification");

  const cleanRecord = {
    slug: p.slug,
    url: p.url,
    primaryKeyword: p.primaryKeyword,
    intent: p.intent,
    clusterId: p.clusterId,
    searchVolume: p.searchVolume,
    keywordDifficulty: p.keywordDifficulty,
    cpc: p.cpc,
    supportingKeywords: p.supportingKeywords,
    requiredVerification: p.needs,
    indexable: false,
    publishStatus: "staged_noindex",
  };

  if (
    p.searchVolume >= 100 &&
    p.keywordDifficulty <= 65 &&
    p.supportingKeywords.length >= 1 &&
    !requiresCommercialFeed
  ) {
    wave1Approved.push({ ...cleanRecord, wave: "wave-1-approved", editorialFile: `src/content/wave1/${p.slug}.ts` });
  } else if (p.searchVolume >= 30) {
    researchQueue.push({ ...cleanRecord, wave: "wave-1-research-queue" });
  }
}

fs.writeFileSync(
  path.join(outDir, "wave1-approved.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      sourceAuditAt: audit.auditedAt,
      indexable: false,
      note: "Approved Wave 1 pages for immediate German editorial production. Indexing remains disabled until manual approval.",
      count: wave1Approved.length,
      pages: wave1Approved,
    },
    null,
    2,
  ),
);

fs.writeFileSync(
  path.join(outDir, "wave1-research-queue.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      sourceAuditAt: audit.auditedAt,
      indexable: false,
      note: "Core German IPTV/Internet-TV pages awaiting verified provider, pricing, device, or legal research before editorial production. Excludes 111 manual-review, 37 merge, and 820 rejected records (preserved in original files).",
      count: researchQueue.length,
      pages: researchQueue,
    },
    null,
    2,
  ),
);

console.log(`Wave 1 Approved: ${wave1Approved.length} pages`);
for (const p of wave1Approved) {
  console.log(`  - ${p.url} | kw="${p.primaryKeyword}" | vol=${p.searchVolume} | kd=${p.keywordDifficulty}`);
}
console.log(`Research Queue: ${researchQueue.length} pages`);
