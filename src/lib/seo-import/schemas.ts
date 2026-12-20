export const EXPECTED_SEO_FILES = [
  "germany-keywords-master.csv",
  "germany-competitors.csv",
  "germany-keyword-clusters.csv",
  "germany-1000-pages-blueprint.csv",
  "competitor-top-pages.csv",
  "competitor-gap-analysis.csv",
] as const;

export type ExpectedSeoFileName = (typeof EXPECTED_SEO_FILES)[number];

export interface CsvSchemaDefinition {
  fileName: ExpectedSeoFileName;
  requiredColumns: string[];
  optionalColumns: string[];
}

export const SEO_CSV_SCHEMAS: Record<ExpectedSeoFileName, CsvSchemaDefinition> = {
  "germany-keywords-master.csv": {
    fileName: "germany-keywords-master.csv",
    requiredColumns: ["keyword", "intent"],
    optionalColumns: [
      "search_volume",
      "keyword_difficulty",
      "cpc",
      "cluster_id",
      "approved",
      "target_url",
    ],
  },
  "germany-competitors.csv": {
    fileName: "germany-competitors.csv",
    requiredColumns: ["domain"],
    optionalColumns: ["authority_score", "estimated_traffic", "primary_focus", "notes"],
  },
  "germany-keyword-clusters.csv": {
    fileName: "germany-keyword-clusters.csv",
    requiredColumns: ["cluster_id", "cluster_name", "primary_keyword", "intent"],
    optionalColumns: ["secondary_keywords", "recommended_template"],
  },
  "germany-1000-pages-blueprint.csv": {
    fileName: "germany-1000-pages-blueprint.csv",
    requiredColumns: ["slug", "primary_keyword", "intent", "title", "h1"],
    optionalColumns: [
      "cluster_id",
      "description",
      "unique_value_notes",
      "approved",
      "template",
    ],
  },
  "competitor-top-pages.csv": {
    fileName: "competitor-top-pages.csv",
    requiredColumns: ["domain", "url", "primary_keyword"],
    optionalColumns: ["estimated_traffic", "page_type"],
  },
  "competitor-gap-analysis.csv": {
    fileName: "competitor-gap-analysis.csv",
    requiredColumns: ["keyword", "intent"],
    optionalColumns: ["competitor_domain", "opportunity_notes", "priority"],
  },
};

export interface StagedSeoPage {
  id: string;
  path: string;
  primaryKeyword: string;
  intent: "informational" | "commercial" | "transactional" | "navigational";
  title: string;
  h1: string;
  description: string;
  clusterId?: string;
  template: string;
  /** Always staged as draft or needs_review — never auto-published */
  status: "draft" | "needs_review";
  indexable: false;
  reviewFlags: string[];
}

export interface SeoImportReport {
  generatedAt: string;
  filesFound: ExpectedSeoFileName[];
  filesMissing: ExpectedSeoFileName[];
  schemaErrors: { file: string; missingColumns: string[] }[];
  duplicateKeywords: { normalizedKeyword: string; occurrences: number }[];
  cannibalizationIssues: { normalizedKeyword: string; urls: string[] }[];
  intentSummary: Record<string, number>;
  stagedPagesCount: number;
  flaggedForReviewCount: number;
}
