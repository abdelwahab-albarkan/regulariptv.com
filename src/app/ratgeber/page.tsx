import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { BLOG_ARTICLES } from "@/data/guides";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";

export const metadata = buildMetadata({ path: "/ratgeber" });

export default function RatgeberPage() {
  return (
    <>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={[{ name: "Ratgeber", href: "/ratgeber" }]} />
          <Badge variant="accent" className="mb-3">
            Redaktion &amp; Wissen
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            Ratgeber &amp; Hintergrundwissen
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            Fundierte Artikel zu Übertragungswegen, Hardware-Entscheidungen, Bandbreite
            und Verbraucherfragen rund um legales Internet-TV in Deutschland.
          </p>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {BLOG_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/ratgeber/${article.slug}`}
                className="group block"
              >
                <Card interactive className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)]">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--fg-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readingTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-semibold text-[var(--fg-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--fg-secondary)] leading-relaxed">
                      {article.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]">
                    Artikel lesen
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <InternalLinksBlock paths={["/anleitungen", "/vergleich", "/geraete"]} />
    </>
  );
}
