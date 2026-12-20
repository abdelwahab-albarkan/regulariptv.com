import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";
import { WhatsAppCta } from "@/components/sections/WhatsAppCta";
import type { BreadcrumbItem, FaqItem } from "@/lib/seo/json-ld";

export interface LandingSectionBlock {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface SeoLandingTemplateProps {
  breadcrumbs: BreadcrumbItem[];
  badge?: string;
  h1: string;
  intro: string;
  keyTakeaways?: string[];
  sections: LandingSectionBlock[];
  comparisonSlot?: ReactNode;
  faqs?: FaqItem[];
  relatedPaths?: string[];
  showWhatsAppCta?: boolean;
}

/**
 * Reusable SEO Landing Page Template.
 * Designed to render approved pages generated from the Phase 2 Gemini keyword
 * and cluster datasets with clean semantic structure, internal linking, and JSON-LD.
 */
export function SeoLandingTemplate({
  breadcrumbs,
  badge,
  h1,
  intro,
  keyTakeaways = [],
  sections,
  comparisonSlot,
  faqs = [],
  relatedPaths = [],
  showWhatsAppCta = true,
}: SeoLandingTemplateProps) {
  return (
    <article>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={breadcrumbs} />
          {badge && (
            <Badge variant="accent" className="mb-4">
              {badge}
            </Badge>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl lg:text-5xl leading-tight">
            {h1}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--fg-secondary)] leading-relaxed">
            {intro}
          </p>

          {keyTakeaways.length > 0 && (
            <Card elevated className="mt-8 p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Auf einen Blick
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--fg-secondary)]">
                {keyTakeaways.map((point) => (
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

      {comparisonSlot}

      <Container narrow className="py-12 sm:py-16 space-y-10">
        {sections.map((block) => (
          <section key={block.heading} className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg-primary)]">
              {block.heading}
            </h2>
            {block.body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm sm:text-base text-[var(--fg-secondary)] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul className="mt-3 space-y-2 pl-5 list-disc text-sm sm:text-base text-[var(--fg-secondary)]">
                {block.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </Container>

      {faqs.length > 0 && <FaqAccordion items={faqs} />}
      {relatedPaths.length > 0 && <InternalLinksBlock paths={relatedPaths} />}
      {showWhatsAppCta && <WhatsAppCta />}
    </article>
  );
}
