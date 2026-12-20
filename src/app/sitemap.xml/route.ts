import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

/**
 * XML Sitemap Index (`/sitemap.xml`) for the focused 26-page architecture.
 * Exposes ONLY the 23 intended indexable pages across 3 clean segments
 * (strictly excluding the 3 noindex legal placeholder templates).
 */
export function GET() {
  const baseUrl = siteConfig.siteUrl;
  const lastmod = "2026-12-20";

  const segments = [
    `${baseUrl}/sitemaps/core.xml`,
    `${baseUrl}/sitemaps/guides.xml`,
    `${baseUrl}/sitemaps/hubs.xml`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${segments
  .map(
    (loc) => `  <sitemap>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`,
  )
  .join("\n")}
</sitemapindex>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
