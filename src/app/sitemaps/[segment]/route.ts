import { siteConfig } from "@/config/site";
import { getPublishedPages } from "@/config/pages";
import { TOPIC_HUBS } from "@/config/hubs";
import { BLOG_ARTICLES, INSTALLATION_GUIDES } from "@/data/guides";

interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export function generateStaticParams() {
  return [
    { segment: "core.xml" },
    { segment: "guides.xml" },
    { segment: "hubs.xml" },
  ];
}

function renderUrlset(urls: SitemapUrlEntry[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ segment: string }> },
) {
  const { segment } = await context.params;
  const baseUrl = siteConfig.siteUrl;
  let urls: SitemapUrlEntry[] = [];

  if (segment === "core.xml") {
    // 10 intended indexable core pages (strictly excludes /impressum, /datenschutz, /agb)
    urls = getPublishedPages().map((page) => ({
      loc: `${baseUrl}${page.path === "/" ? "" : page.path}`,
      lastmod: page.lastModified,
      changefreq: page.changeFrequency,
      priority: page.priority.toFixed(2),
    }));
  } else if (segment === "guides.xml") {
    // 3 Installation Guides + 6 Editorial Ratgeber Articles = 9 pages
    urls = [
      ...INSTALLATION_GUIDES.map((g) => ({
        loc: `${baseUrl}/anleitungen/${g.slug}`,
        lastmod: g.updatedAt,
        changefreq: "monthly",
        priority: "0.75",
      })),
      ...BLOG_ARTICLES.map((a) => ({
        loc: `${baseUrl}/ratgeber/${a.slug}`,
        lastmod: a.publishedAt,
        changefreq: "monthly",
        priority: "0.80",
      })),
    ];
  } else if (segment === "hubs.xml") {
    // 4 Focused Topic Hubs = 4 pages
    urls = TOPIC_HUBS.map((hub) => ({
      loc: `${baseUrl}${hub.url}`,
      lastmod: hub.lastModified,
      changefreq: "weekly",
      priority: "0.85",
    }));
  } else {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(renderUrlset(urls), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
