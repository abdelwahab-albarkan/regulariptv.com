#!/usr/bin/env node
/**
 * Fetches real German SERP competitors, top pages, and keyword gaps
 * using DataForSEO Labs `serp_competitors/live` + `ranked_keywords/live`.
 * Hard-capped at $0.50 (keeps combined total well under $1.20 / $3.00).
 */

import fs from "node:fs";
import path from "node:path";

const DFS_AUTH = process.env.DFS_AUTH;
if (!DFS_AUTH) {
  console.error("Missing DFS_AUTH environment variable.");
  process.exit(1);
}

const MAX_BUDGET_USD = 0.5;
const LOCATION_CODE = 2276;
const LANGUAGE_CODE = "de";

const outDir = path.join(process.cwd(), "data", "seo-imports");
let totalCost = 0;

async function dfsPost(endpoint, payload, label) {
  if (totalCost >= MAX_BUDGET_USD) {
    throw new Error(`Budget cap reached ($${totalCost.toFixed(4)} >= $${MAX_BUDGET_USD})`);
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
  console.log(`[DFS] ${label} -> status=${data.status_code} cost=$${cost.toFixed(4)} total=$${totalCost.toFixed(4)}`);
  return data;
}

function csvEscape(val) {
  const s = String(val ?? "").replace(/\r?\n/g, " ").trim();
  if (s.includes(",") || s.includes('"')) return `"${s.replace(/"/g, '""')}"`;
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

const EXCLUDED = new Set([
  "google.com",
  "google.de",
  "wikipedia.org",
  "de.wikipedia.org",
  "youtube.com",
  "reddit.com",
  "amazon.de",
  "play.google.com",
  "apps.apple.com",
  "facebook.com",
  "instagram.com",
  "x.com",
  "twitter.com",
  "ebay.de",
]);

const BLOCKED_TERMS = ["illegal", "crack", "pirat", "hack", "cccam", "cardsharing", "porno", "xxx"];

async function main() {
  const targetKeywords = [
    "iptv deutschland",
    "iptv anbieter",
    "iptv vergleich",
    "internet tv",
    "internet tv anbieter",
    "fernsehen über internet",
    "tv streaming anbieter",
    "tv streaming vergleich",
    "live tv streaming",
    "live tv app",
    "kabel tv alternative",
    "fernsehen ohne kabelanschluss",
    "iptv smart tv",
    "iptv app",
    "iptv kosten",
    "waipu tv",
    "zattoo",
    "magenta tv",
  ];

  const compRes = await dfsPost(
    "dataforseo_labs/google/serp_competitors/live",
    [
      {
        keywords: targetKeywords,
        location_code: LOCATION_CODE,
        language_code: LANGUAGE_CODE,
        limit: 50,
      },
    ],
    "serp_competitors:de-iptv",
  );

  const rawItems = compRes.tasks?.[0]?.result?.[0]?.items || [];
  const competitors = rawItems
    .filter((item) => {
      const d = String(item.domain || "").toLowerCase().replace(/^www\./, "");
      return d && !EXCLUDED.has(d) && !d.endsWith(".google.com");
    })
    .map((item) => ({
      domain: String(item.domain).toLowerCase().replace(/^www\./, ""),
      authority_score: String(Math.round(Number(item.rating || 0))),
      estimated_traffic: String(Math.round(Number(item.etv || 0))),
      primary_focus: `Intersections: ${item.intersections || 0}/${targetKeywords.length}`,
      notes: `Avg Pos: ${Number(item.avg_position || 0).toFixed(1)}, Median Pos: ${item.median_position || "-"}, Visibility: ${Number(item.visibility || 0).toFixed(2)}`,
    }));

  writeCsv(
    "germany-competitors.csv",
    ["domain", "authority_score", "estimated_traffic", "primary_focus", "notes"],
    competitors.slice(0, 40),
  );

  const topPages = new Map();
  const gapRows = new Map();

  for (const comp of competitors.slice(0, 6)) {
    if (totalCost >= MAX_BUDGET_USD - 0.05) break;
    const rkRes = await dfsPost(
      "dataforseo_labs/google/ranked_keywords/live",
      [
        {
          target: comp.domain,
          location_code: LOCATION_CODE,
          language_code: LANGUAGE_CODE,
          limit: 120,
          order_by: ["keyword_data.keyword_info.search_volume,desc"],
          filters: [
            ["keyword_data.keyword", "regex", ".*(iptv|fernseh|tv|stream|waipu|zattoo|magenta|kabel|satellit).*"],
          ],
        },
      ],
      `ranked_keywords:${comp.domain}`,
    );

    const items = rkRes.tasks?.[0]?.result?.[0]?.items || [];
    for (const item of items) {
      const kw = String(item.keyword_data?.keyword || "").trim();
      const lower = kw.toLowerCase();
      if (!kw || BLOCKED_TERMS.some((b) => lower.includes(b))) continue;
      const vol = Number(item.keyword_data?.keyword_info?.search_volume || 0);
      const kd = Number(item.keyword_data?.keyword_properties?.keyword_difficulty || 0);
      const intent = String(item.keyword_data?.search_intent_info?.main_intent || "informational").toLowerCase();
      const url = item.ranked_serp_element?.serp_item?.url || `https://${comp.domain}/`;
      const etv = Math.round(Number(item.ranked_serp_element?.serp_item?.etv || 0));
      const pos = Number(item.ranked_serp_element?.serp_item?.rank_group || 0);

      const pKey = `${comp.domain}|${url}`;
      if (!topPages.has(pKey)) {
        topPages.set(pKey, {
          domain: comp.domain,
          url,
          primary_keyword: kw,
          estimated_traffic: String(etv),
          page_type: `rank #${pos}`,
        });
      }

      if (vol >= 50 && !gapRows.has(lower)) {
        const priority = vol >= 500 && kd <= 45 ? "high" : vol >= 150 ? "medium" : "low";
        gapRows.set(lower, {
          keyword: kw,
          intent: ["informational", "commercial", "transactional", "navigational"].includes(intent)
            ? intent
            : "informational",
          competitor_domain: comp.domain,
          opportunity_notes: `Vol=${vol}, KD=${kd}, CompRank=#${pos}, ETV=${etv}`,
          priority,
        });
      }
    }
  }

  writeCsv(
    "competitor-top-pages.csv",
    ["domain", "url", "primary_keyword", "estimated_traffic", "page_type"],
    [...topPages.values()].slice(0, 500),
  );

  writeCsv(
    "competitor-gap-analysis.csv",
    ["keyword", "intent", "competitor_domain", "opportunity_notes", "priority"],
    [...gapRows.values()].slice(0, 500),
  );

  // Merge into fetch-summary.json
  const summaryPath = path.join(outDir, "fetch-summary.json");
  const prevSummary = fs.existsSync(summaryPath)
    ? JSON.parse(fs.readFileSync(summaryPath, "utf8"))
    : { totalCostUsd: 0, counts: {} };

  const combinedCost = Number((Number(prevSummary.totalCostUsd || 0) + totalCost).toFixed(5));
  prevSummary.totalCostUsd = combinedCost;
  prevSummary.competitorFetchCostUsd = Number(totalCost.toFixed(5));
  prevSummary.counts.competitors = Math.min(competitors.length, 40);
  prevSummary.counts.competitorTopPages = Math.min(topPages.size, 500);
  prevSummary.counts.gapOpportunities = Math.min(gapRows.size, 500);
  prevSummary.topCompetitors = competitors.slice(0, 10);

  fs.writeFileSync(summaryPath, JSON.stringify(prevSummary, null, 2));
  console.log(`\nCompetitor fetch cost: $${totalCost.toFixed(4)} | Combined total: $${combinedCost}`);
  console.log("Top 10 German competitors:", competitors.slice(0, 10).map((c) => c.domain).join(", "));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
