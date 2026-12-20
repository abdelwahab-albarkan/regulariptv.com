import fs from "node:fs";

const lines = fs
  .readFileSync("data/seo-imports/germany-keywords-master.csv", "utf8")
  .trim()
  .split(/\r?\n/)
  .slice(1);

const rows = lines
  .map((l) => {
    const parts = l.split(",");
    if (parts.length < 6) return null;
    return {
      kw: parts[0].replace(/^"|"$/g, "").trim(),
      intent: parts[1],
      vol: Number(parts[2] || 0),
      kd: Number(parts[3] || 0),
      cpc: parts[4],
      cluster: parts[5],
    };
  })
  .filter(Boolean);

const blocked =
  /ntv|n-tv|rtl|ard|zdf|netflix|disney|dazn|sky|satin al|german|line|m3u|playlist|hafen|smarters|pro|ss iptv|net iptv|tv programm|fernsehprogramm|login|kündigen|hotline|zoll|kaufen 55|kaufen 65/i;

const lowKd = rows
  .filter(
    (r) =>
      !blocked.test(r.kw) &&
      r.vol >= 200 &&
      r.kd <= 20 &&
      /(iptv|internet tv|fernsehen|live tv|streaming|test|kostenlos|smart tv|fire tv|apple tv|kabel|sat)/i.test(
        r.kw,
      ),
  )
  .sort((a, b) => a.kd - b.kd || b.vol - a.vol);

console.log("=== TOP 25 LOW-KD (<=20) GERMAN OPPORTUNITIES ===");
for (const r of lowKd.slice(0, 25)) {
  console.log(
    `${r.kw.padEnd(42)} vol=${String(r.vol).padStart(6)} kd=${String(r.kd).padStart(2)} cpc=${r.cpc} ${r.intent}`,
  );
}

console.log("\n=== TOP 20 FREE TRIAL / TESTEN KEYWORDS ===");
const trials = rows
  .filter(
    (r) =>
      /(test|trial|gratis|kostenlos|probe)/i.test(r.kw) &&
      !blocked.test(r.kw) &&
      r.vol >= 100,
  )
  .sort((a, b) => a.kd - b.kd || b.vol - a.vol);

for (const r of trials.slice(0, 20)) {
  console.log(
    `${r.kw.padEnd(42)} vol=${String(r.vol).padStart(6)} kd=${String(r.kd).padStart(2)} ${r.intent}`,
  );
}
