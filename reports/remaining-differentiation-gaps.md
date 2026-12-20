# Remaining Competitive Differentiation Gaps & Honest Readiness Assessment

**Project:** Independent German Internet-TV / IPTV Information Portal (`de-tv-portal`)  
**Date:** 2026-12-20  
**Architecture:** Exact **26 active web pages** (not deployed; `isSiteIndexingEnabled() === false`)

---

## 1. Clear Separation of Feature & Claim Status

### A. Completed & Live-Browser-Tested Features (Verified on `http://localhost:3026` at `1440px` & `360px`)
1. **Interactive Household Bandwidth Calculator** (`src/components/tools/BandwidthCalculator.tsx`) — mounted on `/geraete`, `/hub/iptv-netzwerk-und-router`, `/ratgeber/live-tv-ueber-internet`.
2. **Interactive Device Compatibility Explorer** (`src/components/tools/DeviceCompatibilityExplorer.tsx`) — mounted on `/geraete`, `/hub/iptv-auf-smart-tvs`, `/hub/iptv-auf-streaming-geraeten`, `/ratgeber/kaufberatung-streaming-hardware`.
3. **Interactive 2-Click IPTV Troubleshooting Assistant** (`src/components/tools/TroubleshootingAssistant.tsx`) — mounted on `/hub/iptv-probleme-loesen`.
4. **Interactive TV Reception Technology Comparator** (`src/components/tools/TvTechnologyComparator.tsx`) — mounted on `/vergleich`, `/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel`.
5. **Original Inline SVG Technical Diagrams** (`src/components/diagrams/StreamingDiagrams.tsx`) — `IptvVsOttDiagram` on `/ratgeber/iptv-vs-ott-unterschiede` & `/ratgeber/internet-tv`; `HomeNetworkTopologyDiagram` on `/hub/iptv-netzwerk-und-router`, `/ratgeber/live-tv-ueber-internet`, & `/anleitungen/heimnetzwerk-optimieren`.
6. **Transparent 100%-Weighted Comparison Methodology Rubric** (`src/components/sections/MethodologyRubric.tsx`) — mounted on `/vergleich` & `/ueber-uns`.
7. **Homepage Interactive Toolkit Discovery Strip** (`src/app/page.tsx`) — 4 direct HTML anchor links jumping straight into the tools.
8. **Verbraucherzentrale-Aligned Tenant Switching Guidance** (`src/data/guides.ts`) — Filterdose / Kabel-Internet independence and Haustürgeschäfte / 14-day withdrawal guidance on `/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel`.

### B. Build-Verified & Validated Infrastructure (No Additional Browser Interaction Needed)
- Exact **26 active web pages** (`23` intended indexable + `3` `noindex` legal templates).
- `npm run typecheck`, `npm run lint`, `npm run seo:validate` (`77` internal links, `0` broken), and `npm run build` (`36/36` routes) all passing cleanly.
- Segmented XML sitemaps (`/sitemap.xml`, `/sitemaps/core.xml`, `/sitemaps/guides.xml`, `/sitemaps/hubs.xml`) and `robots.txt` configured to stay safely gated while `isSiteIndexingEnabled()` is `false`.

### C. Critical Remaining Gaps vs. Top Google.de Competitors (Honest Blockers Before Launch)
These are the exact areas where leading competitors (`dslweb.de`, `iptv-anbieter.info`, `verivox.de`, `verbraucherzentrale.de`, `finanztip.de`) currently outperform our portal:

| Priority | Gap | Why Competitors Win Today | What Is Required to Close It (Within Existing 26 Pages) |
| :--- | :--- | :--- | :--- |
| **P0 — Legal & Identity** | Missing Brand, Domain & German Impressum | Every ranking German site has a verified legal operator (`§ 5 DDG`), real domain, real `Datenschutzerklärung`, and identifiable editorial team. | Owner supplies final brand name, production domain, operator address, contact email, and legal texts; populate `src/config/site.ts`, `/impressum`, `/datenschutz`, `/agb`. |
| **P0 — Commercial Data** | No Verified Live German Provider Pricing & Channel Matrix | `iptv-anbieter.info`, `dslweb.de`, and `verivox.de` show concrete monthly EUR tariffs, sender counts, and HD/UHD/Timeshift features for MagentaTV, waipu.tv, Zattoo, Joyn, GigaTV, Sky Stream. | Compile a verified, timestamped JSON/CSV dataset from official German provider pages (no scraping guesses, no invented prices) and wire it into `ProviderComparisonTable` on `/vergleich` and `/preise`. |
| **P1 — Editorial E-E-A-T** | No Named Authors, Test Protocol Evidence, or Original Hardware Test Photos | `finanztip.de`, `verbraucherzentrale.de`, and `chip.de` demonstrate strong Google E-E-A-T via named authors, dated fact-checks, and first-hand hardware testing. | Add real author profiles, visible "Zuletzt fachlich geprüft am" timestamps, and original screenshots/photos from real German Smart-TV / FRITZ!Box setups on `/ueber-uns`, `/anleitungen/*`, and `/hub/*`. |
| **P1 — Regional Utility** | No Address/PLZ Availability Helper | `dslweb.de` and `verivox.de` let users check DSL/Kabel/Glasfaser availability by PLZ; DVB-T2 HD depends on local signal strength. | Link transparently to official neutral public checkers (e.g., Bundesnetzagentur Breitbandatlas & official DVB-T2 Empfangscheck) inside `TvTechnologyComparator` and `/geraete`. |
| **P2 — Deeper Technical Visuals** | Only 2 Inline SVG Diagrams So Far | Users struggling with Soundbar Lip-Sync or Kabel-Internet Filterdosen benefit strongly from step-by-step schematics. | Add 2 more Noir & Blanc SVGs inside `StreamingDiagrams.tsx`: (1) HDMI-ARC/eARC Audio-Sync signal chain for `/hub/iptv-probleme-loesen`, (2) Kabel-Internet Filterdose vs. OTT TV split for `/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel`. |
| **P2 — Model-Year App Check** | Device Explorer Covers 7 Platforms, Not Model Years × Providers | German users frequently ask whether a 2018 Samsung Tizen or LG webOS TV still supports specific official German TV apps. | Once verified provider data is imported, extend `DeviceCompatibilityExplorer` with a verified "Offizielle App-Unterstützung nach Baujahr" matrix without adding new pages. |

### D. Unverified / Explicitly Withheld Claims (Zero Fabrication Policy Maintained)
- **No fabricated EUR provider prices or channel counts** — `PricingSection` and `ProviderComparisonTable` remain transparent structural frameworks until verified data is supplied.
- **No fabricated customer reviews or testimonials** — `TestimonialsSection` remains intentionally honest/empty.
- **No invented provider partnerships, licenses, or uptime guarantees.**
- **No live indexing or deployment performed.**

---

## 2. Recommended Next Sequence (Keeping Exact 26 Pages)

1. **Supply Brand & Legal Identity** → finalize `src/config/site.ts`, `/impressum`, `/datenschutz`, `/agb`, and `Organization` JSON-LD.
2. **Import Verified German Provider Dataset** → populate `/vergleich` and `/preise` using our already-live 100%-weighted `MethodologyRubric`.
3. **Add Official Public Checker Outbound Links** (Bundesnetzagentur Breitbandatlas, DVB-T2 Empfangscheck) & 2 additional SVG diagrams inside the existing 26 pages.
4. **Final Pre-Launch SEO & Accessibility Audit** → only then consider setting `NEXT_PUBLIC_ENABLE_SITE_INDEX=true` after owner approval.
