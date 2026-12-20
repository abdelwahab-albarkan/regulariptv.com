#!/usr/bin/env node
/**
 * Zero-Dependency Fast IndexNow Submission Script for regulariptv.com
 *
 * Improvements over legacy index-now.js:
 *  - Uses native Node 20 fetch (zero xml2js / node-fetch dependencies)
 *  - Recursively supports BOTH <sitemapindex> (core.xml, guides.xml, hubs.xml)
 *    AND flat <urlset> sitemaps
 *  - Automatically excludes noindex legal templates (/impressum, /datenschutz, /agb)
 *  - Verifies https://regulariptv.com/<INDEXNOW_KEY>.txt before submitting
 *  - Supports --dry-run and --local flags for safe pre-launch testing
 *
 * Usage:
 *   npm run seo:indexnow:dry                  # Verify all 23 URLs locally (no network)
 *   npm run seo:indexnow                      # Fetch live sitemap.xml & submit to IndexNow
 *   npm run seo:indexnow -- https://regulariptv.com/vergleich
 *
 * Note: IndexNow notifies Bing, Yandex, Seznam, Naver, and Yep.
 * Google Search uses robots.txt + XML sitemap (/sitemap.xml) in Google Search Console.
 */

import fs from "node:fs";
import path from "node:path";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://regulariptv.com"
).replace(/\/+$/, "");
const HOST = new URL(SITE_URL).hostname;
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || "regulariptv-indexnow-9f4c2a8e7b1d4026";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;

const EXCLUDED_NOINDEX_PATHS = new Set(["/impressum", "/datenschutz", "/agb"]);

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const isLocalMode = args.includes("--local");
const explicitUrls = args.filter((a) => a.startsWith("http"));

function extractLocs(xmlText) {
  return [...xmlText.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) =>
    m[1].trim(),
  );
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "RegularIPTV-IndexNow-Bot/1.0 (+https://regulariptv.com)",
      Accept: "application/xml, text/xml, text/plain, */*",
    },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.text();
}

/**
 * Fetches live sitemap index or urlset and returns deduplicated indexable URLs.
 */
async function getLiveSitemapUrls(url = SITEMAP_URL, depth = 0) {
  if (depth > 2) return [];
  console.log(`Fetching sitemap: ${url}`);
  const xml = await fetchText(url);

  if (/<sitemapindex[\s>]/i.test(xml)) {
    const childSitemaps = extractLocs(xml);
    const all = [];
    for (const child of childSitemaps) {
      const childUrls = await getLiveSitemapUrls(child, depth + 1);
      all.push(...childUrls);
    }
    return filterValidUrls(all);
  }

  return filterValidUrls(extractLocs(xml));
}

/**
 * Reads the built static sitemaps from .next/server/app/sitemaps/*.xml.body
 * for offline dry-run verification prior to deployment.
 */
function getLocalBuiltSitemapUrls() {
  const sitemapsDir = path.join(
    process.cwd(),
    ".next",
    "server",
    "app",
    "sitemaps",
  );
  if (!fs.existsSync(sitemapsDir)) {
    throw new Error(
      "Local build output not found. Run `npm run build` before `--local`.",
    );
  }
  const files = fs
    .readdirSync(sitemapsDir)
    .filter((f) => f.endsWith(".xml.body"));
  const urls = [];
  for (const file of files) {
    const xml = fs.readFileSync(path.join(sitemapsDir, file), "utf8");
    urls.push(...extractLocs(xml));
  }
  return filterValidUrls(urls);
}

function filterValidUrls(urls) {
  const unique = new Set();
  for (const raw of urls) {
    try {
      const parsed = new URL(raw);
      if (parsed.hostname !== HOST) continue;
      if (EXCLUDED_NOINDEX_PATHS.has(parsed.pathname)) continue;
      unique.add(parsed.toString());
    } catch {
      // ignore malformed URL
    }
  }
  return [...unique];
}

async function verifyKeyFile() {
  const localKeyPath = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(localKeyPath)) {
    throw new Error(`Missing local key file: ${localKeyPath}`);
  }
  const localContent = fs.readFileSync(localKeyPath, "utf8").trim();
  if (localContent !== INDEXNOW_KEY) {
    throw new Error(`Key file mismatch in ${localKeyPath}`);
  }
  if (isDryRun || isLocalMode) {
    console.log(`Local key file verified: public/${INDEXNOW_KEY}.txt`);
    return;
  }
  const remoteContent = (await fetchText(KEY_LOCATION)).trim();
  if (remoteContent !== INDEXNOW_KEY) {
    throw new Error(
      `Live key file at ${KEY_LOCATION} did not match INDEXNOW_KEY`,
    );
  }
  console.log(`Live key file verified: ${KEY_LOCATION}`);
}

async function submitToIndexNow(urls) {
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  if (isDryRun) {
    console.log("\n[DRY RUN] Would submit payload to https://api.indexnow.org/indexnow:");
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  // Submitting once to api.indexnow.org automatically shares with Bing, Yandex, Seznam, Naver, Yep.
  const endpoint = "https://api.indexnow.org/indexnow";
  console.log(`\nSubmitting ${urls.length} URLs to ${endpoint}...`);
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });

  if (res.ok || res.status === 202) {
    console.log(
      `SUCCESS (HTTP ${res.status}): IndexNow accepted ${urls.length} URLs for ${HOST}.`,
    );
  } else {
    const body = await res.text().catch(() => "");
    throw new Error(`IndexNow returned HTTP ${res.status}: ${body}`);
  }
}

(async () => {
  try {
    console.log(`RegularIPTV IndexNow Runner (${HOST})`);
    await verifyKeyFile();

    let urls = [];
    if (explicitUrls.length > 0) {
      urls = filterValidUrls(explicitUrls);
      console.log(`Using ${urls.length} explicit URL(s).`);
    } else if (isLocalMode) {
      urls = getLocalBuiltSitemapUrls();
      console.log(`Loaded ${urls.length} indexable URLs from local Next.js build.`);
    } else {
      urls = await getLiveSitemapUrls();
      console.log(`Discovered ${urls.length} indexable URLs from live sitemap.`);
    }

    if (urls.length === 0) {
      throw new Error("No valid indexable URLs found to submit.");
    }

    await submitToIndexNow(urls);
    console.log("\nDone.");
  } catch (err) {
    console.error("\nIndexNow failed:", err.message);
    process.exit(1);
  }
})();
