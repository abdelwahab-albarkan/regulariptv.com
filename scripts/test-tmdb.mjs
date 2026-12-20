import fs from "node:fs";

const env = fs.readFileSync(".env.local", "utf8");
const m = env.match(/TMDB_ACCESS_TOKEN="([^"]+)"/);
if (!m) {
  console.error("Missing TMDB_ACCESS_TOKEN in .env.local");
  process.exit(1);
}

const res = await fetch(
  "https://api.themoviedb.org/3/trending/movie/week?language=de-DE",
  {
    headers: {
      Authorization: `Bearer ${m[1]}`,
      Accept: "application/json",
    },
  },
);
const data = await res.json();
console.log("TMDB HTTP status:", res.status);
console.log(
  "Sample trending DE movies:",
  (data.results || []).slice(0, 4).map((x) => `${x.title} (${(x.release_date || "").slice(0, 4)})`),
);
