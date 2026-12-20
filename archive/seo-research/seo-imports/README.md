# SEO Data Import Directory (Phase 2)

Place the verified German SEO research CSV files from Gemini into this directory (`data/seo-imports/`):

1. `germany-keywords-master.csv`
   - Required columns: `keyword`, `intent`
   - Optional columns: `search_volume`, `keyword_difficulty`, `cpc`, `cluster_id`, `approved`, `target_url`
2. `germany-competitors.csv`
   - Required columns: `domain`
   - Optional columns: `authority_score`, `estimated_traffic`, `primary_focus`, `notes`
3. `germany-keyword-clusters.csv`
   - Required columns: `cluster_id`, `cluster_name`, `primary_keyword`, `intent`
   - Optional columns: `secondary_keywords`, `recommended_template`
4. `germany-1000-pages-blueprint.csv`
   - Required columns: `slug`, `primary_keyword`, `intent`, `title`, `h1`
   - Optional columns: `cluster_id`, `description`, `unique_value_notes`, `approved`, `template`
5. `competitor-top-pages.csv`
   - Required columns: `domain`, `url`, `primary_keyword`
   - Optional columns: `estimated_traffic`, `page_type`
6. `competitor-gap-analysis.csv`
   - Required columns: `keyword`, `intent`
   - Optional columns: `competitor_domain`, `opportunity_notes`, `priority`

## Running the Import Pipeline

```bash
npm run seo:import
```

The importer will:
- Validate every present CSV against its schema.
- Detect exact and normalized duplicate keywords.
- Detect keyword cannibalization (same keyword or cluster mapped to multiple URLs).
- Group keywords by search intent (`informational`, `commercial`, `transactional`, `navigational`).
- Map approved keywords to clean German URLs.
- Flag pages lacking unique value or required metadata as `needs_review`.
- Write staged output to `data/seo-generated/pages.staged.json` and `data/seo-generated/import-report.json`.

**Safety Guarantee:** Imported pages are ALWAYS staged as `draft` or `needs_review` with `indexable: false`. They are never automatically published without manual editorial review.
