#!/usr/bin/env node
/**
 * Budget-Capped DataForSEO Research Collector (Germany / de)
 *
 * Reads Basic Auth token strictly from `process.env.DFS_AUTH`.
 * Hard-aborts before any request if cumulative spend >= MAX_BUDGET_USD ($2.50).
 * Generates all 6 verified CSV datasets in `data/seo-imports/`:
 *  - germany-keywords-master.csv
 *  - germany-competitors.csv
 *  - germany-keyword-clusters.csv
 *  - germany-1000-pages-blueprint.csv
 *  - competitor-top-pages.csv
 *  - competitor-gap-analysis.csv
 */

import fs from "node:fs";
import path from "node:path";

const DFS_AUTH = process.env.DFS_AUTH;
if (!DFS_AUTH) {
  console.error("Missing DFS_AUTH environment variable.");
  process.exit(1);
}

const MAX_BUDGET_USD = 2.5; // Strict safety cap below $3.00
const LOCATION_CODE = 2276; // Germany
const LANGUAGE_CODE = "de";

const root = process.cwd();
const outDir = path.join(root, "data", "seo-imports");
fs.mkdirSync(outDir, { recursive: true });

let totalCost = 0;
const costLog = [];

async function dfsPost(endpoint, payload, label) {
  if (totalCost >= MAX_BUDGET_USD) {
    throw new Error(
      `Budget cap reached ($${totalCost.toFixed(4)} >= $${MAX_BUDGET_USD}). Stopping safely.`,
    );
  }
  const res = await fetch(`https://api.dataforseo.com/v3/${endpoint}`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${DFS_AUTH}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  const cost = Number(data.cost || 0);
  totalCost += cost;
  costLog.push({ label, endpoint, cost: Number(cost.toFixed(5)), status: data.status_code });
  console.log(
    `[DFS] ${label} -> status=${data.status_code} cost=$${cost.toFixed(4)} total=$${totalCost.toFixed(4)}`,
  );
  if (data.status_code !== 20000) {
    console.warn(`Warning on ${label}:`, data.status_message);
  }
  return data;
}

function csvEscape(val) {
  const s = String(val ?? "").replace(/\r?\n/g, " ").trim();
  if (s.includes(",") || s.includes('"')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function writeCsv(fileName, headers, rows) {
  const lines = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => csvEscape(r[h])).join(",")),
  ];
  fs.writeFileSync(path.join(outDir, fileName), lines.join("\n") + "\n", "utf8");
  console.log(`Wrote ${fileName} (${rows.length} rows)`);
}

function normalizeKeyword(kw) {
  return String(kw || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

function toGermanSlug(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Filter out piracy / unauthorized stream queries to keep portal strictly lawful
const BLOCKED_TERMS = [
  "illegal",
  "crack",
  "cracked",
  "pirat",
  "hack",
  "m3u kostenlos",
  "gratis sky",
  "sky kostenlos",
  "dazn kostenlos stream",
  "iptv smarters pro crack",
  "cccam",
  "cardsharing",
  "xtream code",
  "free iptv m3u",
  "porno",
  "xxx",
  "adult",
  "erotik",
];

function isLawfulRelevantKeyword(kw) {
  const n = normalizeKeyword(kw);
  if (!n || n.length < 3 || n.length > 90) return false;
  if (BLOCKED_TERMS.some((term) => n.includes(term))) return false;
  // Keep keywords relevant to German TV, IPTV, streaming, smart TV, Kabel/Sat alternatives
  const relevantTokens = [
    "iptv",
    "tv",
    "fernseh",
    "stream",
    "waipu",
    "zattoo",
    "magenta",
    "joyn",
    "o2 tv",
    "1&1",
    "vodafone",
    "giga",
    "smart",
    "fire",
    "apple",
    "android",
    "google",
    "kabel",
    "satellit",
    "mediathek",
    "sender",
    "hd",
    "uhd",
    "4k",
    "receiver",
    "stick",
    "app",
    "tarif",
    "anbieter",
  ];
  return relevantTokens.some((tok) => n.includes(tok));
}

function classifyCluster(kw) {
  const n = normalizeKeyword(kw);
  if (/(vergleich|test|beste|welch|alternativ|vs\b|oder\b)/.test(n)) {
    return { id: "anbieter-vergleich", name: "Anbietervergleich & Alternativen", template: "comparison" };
  }
  if (/(kosten|preis|tarif|abo|günstig|guenstig|monatlich|kündig|kuendig|angebot|gratis|kostenlos)/.test(n)) {
    return { id: "kosten-tarife", name: "Kosten, Preise & Tarifmodelle", template: "pricing" };
  }
  if (/(smart tv|samsung|lg|sony|philips|hisense|panasonic|tizen|webos)/.test(n)) {
    return { id: "smart-tv-geraete", name: "Smart-TV Kompatibilität", template: "devices" };
  }
  if (/(fire tv|apple tv|chromecast|android tv|google tv|stick|box|receiver|roku|shield)/.test(n)) {
    return { id: "streaming-hardware", name: "Streaming-Boxen & Hardware", template: "devices" };
  }
  if (/(app|einricht|install|anleitung|login|aktivier|download|programm|epg)/.test(n)) {
    return { id: "apps-einrichtung", name: "Apps & Einrichtungsanleitungen", template: "guide" };
  }
  if (/(waipu|zattoo|magenta|joyn|o2 tv|vodafone|1&1|freenet|sky|rtl|ard|zdf)/.test(n)) {
    return { id: "anbieter-detail", name: "Anbieter & Dienste im Detail", template: "seo_landing" };
  }
  if (/(bandbreite|geschwindigkeit|mbit|wlan|router|ruckel|qualität|qualitaet|4k|uhd|hd)/.test(n)) {
    return { id: "technik-bandbreite", name: "Technik, Bandbreite & Bildqualität", template: "guide" };
  }
  if (/(legal|recht|gesetz|rundfunk|gez|nebenkosten|kabelanschluss|satellit|dvb)/.test(n)) {
    return { id: "recht-wechsel", name: "Rechtslage & Wechsel von Kabel/Sat", template: "seo_landing" };
  }
  return { id: "allgemein-ratgeber", name: "Allgemeiner Internet-TV Ratgeber", template: "seo_landing" };
}

function normalizeIntent(rawIntent, kw) {
  const i = String(rawIntent || "").toLowerCase();
  if (["informational", "commercial", "transactional", "navigational"].includes(i)) {
    return i;
  }
  const n = normalizeKeyword(kw);
  if (/(kaufen|buchen|abo|tarif|preis|kosten|bestellen)/.test(n)) return "transactional";
  if (/(vergleich|test|beste|anbieter|alternative|erfahrung)/.test(n)) return "commercial";
  if (/(login|anmelden|waipu|zattoo|magenta|joyn)/.test(n)) return "navigational";
  return "informational";
}

function titleCaseDe(str) {
  return str
    .split(" ")
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function buildSeoCopy(kw, cluster, intent) {
  const pretty = titleCaseDe(kw);
  let title = `${pretty}: Vergleich, Geräte & Infos`;
  if (intent === "informational") {
    title = `${pretty}: Ratgeber, Technik & Hinweise`;
  } else if (intent === "transactional") {
    title = `${pretty}: Tarife, Kosten & Optionen`;
  }
  if (title.length > 62) {
    title = title.slice(0, 59).trimEnd() + "...";
  }

  const h1 = `${pretty} — Aktuelle Übersicht für Deutschland`;
  const description = `Transparente Informationen zu "${kw}" in Deutschland: legale Angebote, Gerätekompatibilität, technische Voraussetzungen und Bewertungskriterien im Überblick.`;
  const uniqueValueNotes = `Dedizierte Zielseite im Cluster "${cluster.name}" (${intent}) mit strukturiertem Vergleichskontext, Geräte-Check und FAQ für "${kw}".`;

  return { title, h1, description, uniqueValueNotes };
}

async function main() {
  const keywordMap = new Map();

  // 1. Keyword Ideas (4 batches x up to 1000 keywords each)
  const seedBatches = [
    {
      name: "batch-core-iptv",
      seeds: ["iptv deutschland", "internet tv", "fernsehen über internet", "tv streaming anbieter", "live tv streaming"],
    },
    {
      name: "batch-commercial",
      seeds: ["iptv anbieter", "iptv vergleich", "iptv smart tv", "iptv app", "iptv kosten"],
    },
    {
      name: "batch-providers-alt",
      seeds: ["waipu tv", "zattoo", "magenta tv", "kabel tv alternative", "satelliten tv alternative"],
    },
    {
      name: "batch-hardware",
      seeds: ["smart tv fernsehen app", "fire tv live tv", "apple tv fernsehen", "android tv live tv", "fernsehen ohne kabelanschluss"],
    },
  ];

  for (const batch of seedBatches) {
    const res = await dfsPost(
      "dataforseo_labs/google/keyword_ideas/live",
      [
        {
          keywords: batch.seeds,
          location_code: LOCATION_CODE,
          language_code: LANGUAGE_CODE,
          include_serp_info: false,
          limit: 1000,
        },
      ],
      `keyword_ideas:${batch.name}`,
    );

    const items = res.tasks?.[0]?.result?.[0]?.items || [];
    for (const item of items) {
      const kw = item.keyword;
      if (!isLawfulRelevantKeyword(kw)) continue;
      const nk = normalizeKeyword(kw);
      const info = item.keyword_info || {};
      const props = item.keyword_properties || {};
      const intentRaw = item.search_intent_info?.main_intent;
      const volume = Number(info.search_volume || 0);
      const kd = Number(props.keyword_difficulty || 0);
      const cpc = Number(info.cpc || 0);

      const existing = keywordMap.get(nk);
      if (!existing || volume > existing.search_volume) {
        const cluster = classifyCluster(kw);
        keywordMap.set(nk, {
          keyword: kw,
          normalized: nk,
          intent: normalizeIntent(intentRaw, kw),
          search_volume: volume,
          keyword_difficulty: kd,
          cpc: cpc.toFixed(2),
          cluster_id: cluster.id,
          cluster_name: cluster.name,
          template: cluster.template,
          approved: volume >= 10 ? "true" : "false",
        });
      }
    }
  }

  console.log(`Collected ${keywordMap.size} unique lawful German keywords.`);

  // 2. Google.de Organic SERP Competitor Discovery
  const serpQueries = [
    "iptv deutschland",
    "iptv anbieter vergleich",
    "internet tv anbieter",
    "fernsehen über internet",
    "tv streaming vergleich",
    "live tv app deutschland",
    "kabel tv alternative",
    "iptv smart tv",
    "iptv legal deutschland",
    "beste tv streaming app",
    "internet fernsehen kosten",
    "fernsehen ohne kabelanschluss",
  ];

  const EXCLUDED_DOMAINS = new Set([
    "wikipedia.org",
    "de.wikipedia.org",
    "youtube.com",
    "www.youtube.com",
    "reddit.com",
    "www.reddit.com",
    "amazon.de",
    "www.amazon.de",
    "play.google.com",
    "apps.apple.com",
    "facebook.com",
    "www.facebook.com",
    "instagram.com",
    "www.instagram.com",
    "x.com",
    "twitter.com",
  ]);

  const competitorStats = new Map();
  const serpTopPages = [];

  for (const query of serpQueries) {
    const res = await dfsPost(
      "serp/google/organic/live/regular",
      [
        {
          keyword: query,
          location_code: LOCATION_CODE,
          language_code: LANGUAGE_CODE,
          depth: 20,
        },
      ],
      `serp:${query}`,
    );

    const items = res.tasks?.[0]?.result?.[0]?.items || [];
    for (const item of items) {
      if (item.type !== "organic" || !item.domain || !item.url) continue;
      const domain = item.domain.toLowerCase().replace(/^www\./, "");
      if (EXCLUDED_DOMAINS.has(domain) || EXCLUDED_DOMAINS.has(item.domain.toLowerCase())) {
        continue;
      }

      const prev = competitorStats.get(domain) || {
        domain,
        serpAppearances: 0,
        bestRank: 999,
        rankSum: 0,
        sampleQueries: new Set(),
      };
      prev.serpAppearances += 1;
      prev.bestRank = Math.min(prev.bestRank, Number(item.rank_group || 99));
      prev.rankSum += Number(item.rank_group || 20);
      prev.sampleQueries.add(query);
      competitorStats.set(domain, prev);

      if (Number(item.rank_group || 99) <= 10) {
        serpTopPages.push({
          domain,
          url: item.url,
          primary_keyword: query,
          estimated_traffic: "",
          page_type: item.title ? item.title.slice(0, 80) : "organic",
        });
      }
    }
  }

  const rankedCompetitors = [...competitorStats.values()]
    .sort((a, b) => b.serpAppearances - a.serpAppearances || a.bestRank - b.bestRank);

  // 3. Fetch top ranked keywords for top 6 German competitors (for top pages & gap analysis)
  const top6Domains = rankedCompetitors.slice(0, 6).map((c) => c.domain);
  const competitorTopPagesMap = new Map();
  const gapMap = new Map();

  for (const row of serpTopPages) {
    competitorTopPagesMap.set(`${row.domain}|${row.url}`, row);
  }

  for (const domain of top6Domains) {
    if (totalCost >= MAX_BUDGET_USD - 0.15) break;
    const res = await dfsPost(
      "dataforseo_labs/google/ranked_keywords/live",
      [
        {
          target: domain,
          location_code: LOCATION_CODE,
          language_code: LANGUAGE_CODE,
          limit: 150,
          order_by: ["keyword_data.keyword_info.search_volume,desc"],
          filters: [
            ["keyword_data.keyword", "regex", ".*(iptv|fernseh|tv|stream|waipu|zattoo|magenta|kabel|satellit).*"],
          ],
        },
      ],
      `ranked_keywords:${domain}`,
    );

    const items = res.tasks?.[0]?.result?.[0]?.items || [];
    for (const item of items) {
      const kw = item.keyword_data?.keyword;
      if (!isLawfulRelevantKeyword(kw)) continue;
      const nk = normalizeKeyword(kw);
      const info = item.keyword_data?.keyword_info || {};
      const props = item.keyword_data?.keyword_properties || {};
      const intent = normalizeIntent(item.keyword_data?.search_intent_info?.main_intent, kw);
      const volume = Number(info.search_volume || 0);
      const kd = Number(props.keyword_difficulty || 0);
      const cpc = Number(info.cpc || 0);
      const url = item.ranked_serp_element?.serp_item?.url || `https://${domain}/`;
      const etv = Math.round(Number(item.ranked_serp_element?.serp_item?.etv || 0));

      // Also enrich master keyword pool
      if (!keywordMap.has(nk)) {
        const cluster = classifyCluster(kw);
        keywordMap.set(nk, {
          keyword: kw,
          normalized: nk,
          intent,
          search_volume: volume,
          keyword_difficulty: kd,
          cpc: cpc.toFixed(2),
          cluster_id: cluster.id,
          cluster_name: cluster.name,
          template: cluster.template,
          approved: volume >= 10 ? "true" : "false",
        });
      }

      const pageKey = `${domain}|${url}`;
      if (!competitorTopPagesMap.has(pageKey)) {
        competitorTopPagesMap.set(pageKey, {
          domain,
          url,
          primary_keyword: kw,
          estimated_traffic: String(etv),
          page_type: "ranked_organic",
        });
      }

      // Gap analysis: high volume + manageable KD
      if (volume >= 50 && !gapMap.has(nk)) {
        const priority = volume >= 500 && kd <= 45 ? "high" : volume >= 150 ? "medium" : "low";
        gapMap.set(nk, {
          keyword: kw,
          intent,
          competitor_domain: domain,
          opportunity_notes: `Vol=${volume}, KD=${kd}, Competitor ETV=${etv}`,
          priority,
        });
      }
    }
  }

  // Sort master keywords by search_volume desc
  const masterKeywords = [...keywordMap.values()].sort(
    (a, b) => b.search_volume - a.search_volume || a.keyword_difficulty - b.keyword_difficulty,
  );

  // Build Clusters CSV
  const clusterGroups = new Map();
  for (const kw of masterKeywords) {
    const grp = clusterGroups.get(kw.cluster_id) || {
      cluster_id: kw.cluster_id,
      cluster_name: kw.cluster_name,
      primary_keyword: kw.keyword,
      intent: kw.intent,
      secondary: [],
      recommended_template: kw.template,
    };
    if (grp.primary_keyword !== kw.keyword && grp.secondary.length < 12) {
      grp.secondary.push(kw.keyword);
    }
    clusterGroups.set(kw.cluster_id, grp);
  }

  const clusterRows = [...clusterGroups.values()].map((c) => ({
    cluster_id: c.cluster_id,
    cluster_name: c.cluster_name,
    primary_keyword: c.primary_keyword,
    intent: c.intent,
    secondary_keywords: c.secondary.join(" | "),
    recommended_template: c.recommended_template,
  }));

  // Build 1000-Pages Blueprint CSV (strictly deduplicated by slug & normalized keyword)
  const seenSlugs = new Set();
  const blueprintRows = [];
  for (const kw of masterKeywords) {
    if (blueprintRows.length >= 1000) break;
    const slug = toGermanSlug(kw.keyword);
    if (!slug || slug.length < 3 || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    const copy = buildSeoCopy(kw.keyword, { id: kw.cluster_id, name: kw.cluster_name }, kw.intent);
    blueprintRows.push({
      slug,
      primary_keyword: kw.keyword,
      intent: kw.intent,
      title: copy.title,
      h1: copy.h1,
      cluster_id: kw.cluster_id,
      description: copy.description,
      unique_value_notes: copy.uniqueValueNotes,
      approved: kw.search_volume >= 20 ? "true" : "false",
      template: kw.template,
      search_volume: kw.search_volume,
      keyword_difficulty: kw.keyword_difficulty,
    });
  }

  // Write all 6 CSVs
  writeCsv(
    "germany-keywords-master.csv",
    [
      "keyword",
      "intent",
      "search_volume",
      "keyword_difficulty",
      "cpc",
      "cluster_id",
      "approved",
      "target_url",
    ],
    masterKeywords.map((k) => ({
      keyword: k.keyword,
      intent: k.intent,
      search_volume: k.search_volume,
      keyword_difficulty: k.keyword_difficulty,
      cpc: k.cpc,
      cluster_id: k.cluster_id,
      approved: k.approved,
      target_url: `/themen/${toGermanSlug(k.keyword)}`,
    })),
  );

  writeCsv(
    "germany-competitors.csv",
    ["domain", "authority_score", "estimated_traffic", "primary_focus", "notes"],
    rankedCompetitors.slice(0, 40).map((c) => ({
      domain: c.domain,
      authority_score: "",
      estimated_traffic: "",
      primary_focus: [...c.sampleQueries].slice(0, 3).join(" | "),
      notes: `SERP appearances: ${c.serpAppearances}/${serpQueries.length}, best rank: #${c.bestRank}, avg rank: ${(c.rankSum / c.serpAppearances).toFixed(1)}`,
    })),
  );

  writeCsv(
    "germany-keyword-clusters.csv",
    [
      "cluster_id",
      "cluster_name",
      "primary_keyword",
      "intent",
      "secondary_keywords",
      "recommended_template",
    ],
    clusterRows,
  );

  writeCsv(
    "germany-1000-pages-blueprint.csv",
    [
      "slug",
      "primary_keyword",
      "intent",
      "title",
      "h1",
      "cluster_id",
      "description",
      "unique_value_notes",
      "approved",
      "template",
      "search_volume",
      "keyword_difficulty",
    ],
    blueprintRows,
  );

  writeCsv(
    "competitor-top-pages.csv",
    ["domain", "url", "primary_keyword", "estimated_traffic", "page_type"],
    [...competitorTopPagesMap.values()].slice(0, 500),
  );

  writeCsv(
    "competitor-gap-analysis.csv",
    ["keyword", "intent", "competitor_domain", "opportunity_notes", "priority"],
    [...gapMap.values()].slice(0, 400),
  );

  const summary = {
    fetchedAt: new Date().toISOString(),
    totalCostUsd: Number(totalCost.toFixed(5)),
    budgetCapUsd: MAX_BUDGET_USD,
    counts: {
      masterKeywords: masterKeywords.length,
      competitors: Math.min(rankedCompetitors.length, 40),
      clusters: clusterRows.length,
      blueprintPages: blueprintRows.length,
      competitorTopPages: Math.min(competitorTopPagesMap.size, 500),
      gapOpportunities: Math.min(gapMap.size, 400),
    },
    topCompetitors: rankedCompetitors.slice(0, 10).map((c) => ({
      domain: c.domain,
      serpAppearances: c.serpAppearances,
      bestRank: c.bestRank,
    })),
    costLog,
  };

  fs.writeFileSync(
    path.join(outDir, "fetch-summary.json"),
    JSON.stringify(summary, null, 2),
  );

  console.log("\n=== DataForSEO Fetch Complete ===");
  console.log(JSON.stringify(summary.counts, null, 2));
  console.log(`Total API Spend: $${summary.totalCostUsd} (Cap: $${MAX_BUDGET_USD})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
