import Link from "next/link";
import { ArrowRight, Clock, Wrench } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { INSTALLATION_GUIDES } from "@/data/guides";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";

export const metadata = buildMetadata({ path: "/anleitungen" });

export default function AnleitungenPage() {
  return (
    <>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={[{ name: "Anleitungen", href: "/anleitungen" }]} />
          <Badge variant="sky" className="mb-3">
            Schritt-für-Schritt
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            Installations- und Einrichtungsanleitungen
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            Praxisnahe Anleitungen für die Einrichtung offizieller TV-Streaming-Apps auf
            Smart-TVs, Streaming-Boxen und im eigenen Heimnetzwerk.
          </p>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSTALLATION_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/anleitungen/${guide.slug}`}
                className="group block"
              >
                <Card interactive className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-secondary)]">
                        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                        {guide.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--fg-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {guide.readingTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-semibold text-[var(--fg-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {guide.title}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--fg-secondary)] leading-relaxed">
                      {guide.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]">
                    Anleitung lesen
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <InternalLinksBlock paths={["/geraete", "/ratgeber", "/faq"]} />
    </>
  );
}
