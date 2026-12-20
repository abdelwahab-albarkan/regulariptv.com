import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/guides";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";
import {
  IptvVsOttDiagram,
  HomeNetworkTopologyDiagram,
  FilterdoseCableSplitDiagram,
} from "@/components/diagrams/StreamingDiagrams";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";
import type { AuthoritySourceId } from "@/data/authority-sources";
import { TvTechnologyComparator } from "@/components/tools/TvTechnologyComparator";
import { BandwidthCalculator } from "@/components/tools/BandwidthCalculator";
import { DeviceCompatibilityExplorer } from "@/components/tools/DeviceCompatibilityExplorer";
import { JsonLd, buildArticleSchema } from "@/lib/seo/json-ld";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildMetadata({ path: `/ratgeber/${slug}`, indexable: false });
  }
  return buildMetadata({
    path: `/ratgeber/${article.slug}`,
    title: article.title,
    description: article.description,
    type: "article",
    publishedTime: article.publishedAt,
    indexable: true,
  });
}

function getArticleSourceIds(slug: string): AuthoritySourceId[] {
  switch (slug) {
    case "fernsehen-ohne-sat-schuessel-und-kabel":
      return [
        "verbraucherzentrale_nebenkosten",
        "dvbt2hd_check",
        "rundfunkbeitrag",
        "bnetza_portal",
      ];
    case "live-tv-online":
      return ["evz_portabilitaet", "bnetza_breitbandmessung"];
    case "live-tv-ueber-internet":
      return ["bnetza_breitbandmessung", "avm_fritz"];
    case "iptv-vs-ott-unterschiede":
    case "internet-tv":
      return ["verbraucherzentrale_nebenkosten", "bnetza_portal", "avm_fritz"];
    case "kaufberatung-streaming-hardware":
      return ["apple_support", "dvbt2hd_check"];
    default:
      return [];
  }
}

export default async function RatgeberArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article>
      <JsonLd
        data={buildArticleSchema({
          title: article.title,
          description: article.description,
          url: `/ratgeber/${article.slug}`,
          datePublished: article.publishedAt,
        })}
      />

      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs
            items={[
              { name: "Ratgeber", href: "/ratgeber" },
              { name: article.title, href: `/ratgeber/${article.slug}` },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Badge variant="accent">{article.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            {article.h1}
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            {article.description}
          </p>

          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <Card elevated className="mt-8 p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-primary)]">
                Auf einen Blick
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--fg-secondary)]">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </Container>
      </div>

      <Container narrow className="py-12 space-y-8">
        {(article.slug === "iptv-vs-ott-unterschiede" ||
          article.slug === "internet-tv") && <IptvVsOttDiagram />}

        {article.slug === "live-tv-ueber-internet" && (
          <HomeNetworkTopologyDiagram />
        )}

        {article.slug === "fernsehen-ohne-sat-schuessel-und-kabel" && (
          <FilterdoseCableSplitDiagram />
        )}

        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--fg-primary)]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p
                key={p}
                className="text-sm sm:text-base text-[var(--fg-secondary)] leading-relaxed"
              >
                {p}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-2 space-y-2 pl-5 list-disc text-sm sm:text-base text-[var(--fg-secondary)]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </Container>

      {article.slug === "fernsehen-ohne-sat-schuessel-und-kabel" && (
        <Section id="empfangsweg-vergleich" tinted>
          <Container>
            <TvTechnologyComparator />
          </Container>
        </Section>
      )}

      {article.slug === "live-tv-ueber-internet" && (
        <Section id="bandbreiten-rechner" tinted>
          <Container>
            <BandwidthCalculator />
          </Container>
        </Section>
      )}

      {article.slug === "kaufberatung-streaming-hardware" && (
        <Section id="geraete-check" tinted>
          <Container>
            <DeviceCompatibilityExplorer />
          </Container>
        </Section>
      )}

      {article.faqs && article.faqs.length > 0 && (
        <FaqAccordion
          items={article.faqs}
          title="Häufige Fragen zu diesem Thema"
          subtitle=""
        />
      )}

      <AuthoritativeSources sourceIds={getArticleSourceIds(article.slug)} />

      <InternalLinksBlock paths={article.relatedPaths} />
    </article>
  );
}
