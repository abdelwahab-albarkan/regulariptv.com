import { siteConfig, isSiteIndexingEnabled } from "@/config/site";
import { CORE_PAGES } from "@/config/pages";
import { TOPIC_HUBS } from "@/config/hubs";
import { BLOG_ARTICLES, INSTALLATION_GUIDES } from "@/data/guides";

export interface SeoRegistryEntry {
  url: string;
  primaryFocusKeyword: string;
  secondaryKeywords: string[];
  semanticVariations: string[];
  searchIntent: "informational" | "commercial" | "transactional" | "navigational";
  parentTopic: string;
  relatedEntities: string[];
  canonicalUrl: string;
  intendedIndexable: boolean;
  currentRobotsIndex: boolean;
  sitemapSegment: "core.xml" | "guides.xml" | "hubs.xml" | "excluded_noindex";
}

/**
 * Centralized 26-Page SEO Registry.
 * Strictly maps ONE unique primary focus keyword to each of the 26 active pages.
 * Indexing remains gated via `isSiteIndexingEnabled()` until brand/legal identity
 * is finalized.
 */
export function build26PageSeoRegistry(): SeoRegistryEntry[] {
  const baseUrl = siteConfig.siteUrl;
  const liveIndex = isSiteIndexingEnabled();
  const entries: SeoRegistryEntry[] = [];

  for (const page of CORE_PAGES) {
    entries.push({
      url: page.path,
      primaryFocusKeyword: page.primaryKeyword,
      secondaryKeywords: page.secondaryKeywords || [],
      semanticVariations: ["Internet-TV Deutschland", "legales TV-Streaming"],
      searchIntent: page.intent,
      parentTopic:
        ["/impressum", "/datenschutz", "/agb"].includes(page.path)
          ? "/rechtliches"
          : "/",
      relatedEntities: ["Internet-TV", "IPTV", "Deutschland"],
      canonicalUrl: `${baseUrl}${page.path === "/" ? "" : page.path}`,
      intendedIndexable: page.indexable,
      currentRobotsIndex: page.indexable && liveIndex,
      sitemapSegment: page.indexable ? "core.xml" : "excluded_noindex",
    });
  }

  for (const guide of INSTALLATION_GUIDES) {
    const url = `/anleitungen/${guide.slug}`;
    entries.push({
      url,
      primaryFocusKeyword: guide.primaryKeyword,
      secondaryKeywords: [guide.category, "Einrichtungsanleitung"],
      semanticVariations: ["Schritt-für-Schritt-Einrichtung", "offizielle TV-Apps"],
      searchIntent: "informational",
      parentTopic: "/anleitungen",
      relatedEntities: [guide.category, "App-Store", "Heimnetzwerk"],
      canonicalUrl: `${baseUrl}${url}`,
      intendedIndexable: true,
      currentRobotsIndex: liveIndex,
      sitemapSegment: "guides.xml",
    });
  }

  for (const article of BLOG_ARTICLES) {
    const url = `/ratgeber/${article.slug}`;
    entries.push({
      url,
      primaryFocusKeyword: article.primaryKeyword,
      secondaryKeywords: article.secondaryKeywords,
      semanticVariations: ["Internet-TV Ratgeber", "Verbraucherinformation DE"],
      searchIntent: "informational",
      parentTopic: "/ratgeber",
      relatedEntities: [article.category, "IPTV", "OTT-Streaming", "Deutschland"],
      canonicalUrl: `${baseUrl}${url}`,
      intendedIndexable: true,
      currentRobotsIndex: liveIndex,
      sitemapSegment: "guides.xml",
    });
  }

  for (const hub of TOPIC_HUBS) {
    entries.push({
      url: hub.url,
      primaryFocusKeyword: hub.primaryFocusKeyword,
      secondaryKeywords: hub.secondaryKeywords,
      semanticVariations: hub.semanticVariations,
      searchIntent: hub.searchIntent,
      parentTopic: "/",
      relatedEntities: hub.relatedEntities,
      canonicalUrl: `${baseUrl}${hub.url}`,
      intendedIndexable: true,
      currentRobotsIndex: liveIndex,
      sitemapSegment: "hubs.xml",
    });
  }

  return entries;
}
