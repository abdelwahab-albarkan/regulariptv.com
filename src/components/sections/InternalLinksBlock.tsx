import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_PAGES } from "@/config/pages";
import { TOPIC_HUBS } from "@/config/hubs";
import { BLOG_ARTICLES, INSTALLATION_GUIDES } from "@/data/guides";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";

interface LinkTarget {
  path: string;
  title: string;
  description: string;
}

function resolveLinkTarget(path: string): LinkTarget | undefined {
  const core = CORE_PAGES.find((p) => p.path === path);
  if (core) return { path: core.path, title: core.h1, description: core.description };

  const hub = TOPIC_HUBS.find((h) => h.url === path);
  if (hub) return { path: hub.url, title: hub.h1, description: hub.description };

  const guide = INSTALLATION_GUIDES.find((g) => `/anleitungen/${g.slug}` === path);
  if (guide) {
    return {
      path: `/anleitungen/${guide.slug}`,
      title: guide.title,
      description: guide.description,
    };
  }

  const article = BLOG_ARTICLES.find((a) => `/ratgeber/${a.slug}` === path);
  if (article) {
    return {
      path: `/ratgeber/${article.slug}`,
      title: article.h1,
      description: article.description,
    };
  }

  return undefined;
}

export function InternalLinksBlock({
  paths,
  heading = "Weiterführende Themen im Portal",
}: {
  paths: string[];
  heading?: string;
}) {
  const items = paths
    .map(resolveLinkTarget)
    .filter((item): item is LinkTarget => Boolean(item));

  if (items.length === 0) return null;

  return (
    <Section tinted className="py-12 sm:py-16">
      <Container>
        <h2 className="text-lg font-semibold text-[var(--fg-primary)]">{heading}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((page) => (
            <Link key={page.path} href={page.path} className="group block">
              <Card interactive className="h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[var(--fg-primary)] group-hover:opacity-80 transition-opacity">
                    {page.title}
                  </h3>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs text-[var(--fg-secondary)] line-clamp-2">
                  {page.description}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
