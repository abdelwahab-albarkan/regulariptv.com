# Sitemap Coverage & Indexation Governance Report

- **Generated:** 2026-12-20T01:23:53.577Z
- **Sitemap Index:** `https://example.de/sitemap.xml`
- **Robots File:** `https://example.de/robots.txt`

## Segment Breakdown

| Sitemap Segment | Included URLs | Indexation Status | Notes |
|---|---:|---|---|
| `/sitemaps/core.xml` | 11 | `index, follow` | Core published portal pages (strictly excludes legal `noindex` templates & `/themen`) |
| `/sitemaps/guides.xml` | 5 | `index, follow` | 3 Installation Guides + 2 Editorial Blog Articles |
| `/sitemaps/hubs.xml` | 11 | `index, follow` | Page 1 of all 11 semantic Topic Hubs (`?page=2+` views are `noindex, follow`) |
| `/sitemaps/editorial.xml` | 0 | Gated (`noindex`) | Omitted from `sitemap.xml` until independent brand/domain/legal identity + explicit approval flag are enabled |

## Safety & Governance Checks

- **Total Routes in Registry:** 1031
- **Total Indexable Routes in Sitemaps:** 27
- **Total `noindex` Routes Excluded from Sitemaps:** 1004 (3 legal placeholder templates + `/themen` + 1,000 staged catalog pages)
- **Noindex Leakage in Sitemaps:** **0**
- **Bulk 1,000-Page Auto-Indexing:** **Disabled**
