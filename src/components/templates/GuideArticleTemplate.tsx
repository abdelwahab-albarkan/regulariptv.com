import type { ReactNode } from "react";
import { Clock, CheckCircle2, Lightbulb } from "lucide-react";
import type { InstallationGuide } from "@/data/guides";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";
import { JsonLd, buildHowToSchema } from "@/lib/seo/json-ld";

export function GuideArticleTemplate({
  guide,
  visualSlot,
}: {
  guide: InstallationGuide;
  visualSlot?: ReactNode;
}) {
  return (
    <article>
      <JsonLd
        data={buildHowToSchema({
          name: guide.title,
          description: guide.description,
          steps: guide.steps,
        })}
      />

      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs
            items={[
              { name: "Anleitungen", href: "/anleitungen" },
              { name: guide.title, href: `/anleitungen/${guide.slug}` },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Badge variant="sky">{guide.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {guide.readingTime}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            {guide.description}
          </p>
        </Container>
      </div>

      <Container narrow className="py-12 space-y-10">
        {visualSlot}

        <Card elevated>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Voraussetzungen
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--fg-secondary)]">
            {guide.prerequisites.map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </Card>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--fg-primary)]">
            Schritt-für-Schritt-Einrichtung
          </h2>
          <ol className="space-y-4">
            {guide.steps.map((step, index) => (
              <li key={step.title}>
                <Card className="p-5">
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary-soft)] text-sm font-bold text-[var(--accent-primary)]">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--fg-primary)]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--fg-secondary)] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        {guide.tips.length > 0 && (
          <Card className="border-[var(--accent-primary)]/30">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span>Praxis-Tipps</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-[var(--fg-secondary)]">
              {guide.tips.map((tip) => (
                <li key={tip}>• {tip}</li>
              ))}
            </ul>
          </Card>
        )}
      </Container>

      <InternalLinksBlock paths={["/geraete", "/vergleich", "/faq"]} />
    </article>
  );
}
