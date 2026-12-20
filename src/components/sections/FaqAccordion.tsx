"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { JsonLd, buildFaqSchema, type FaqItem } from "@/lib/seo/json-ld";

export function FaqAccordion({
  items,
  title = "Häufige Fragen zu legalem Internet-TV",
  subtitle = "Kompakte Antworten auf die wichtigsten Verbraucherfragen für den deutschen Markt.",
  /**
   * Default false per current Google Search guidelines restricting FAQPage rich
   * results primarily to authoritative government/health sites. Enable explicitly
   * only on pages verified as eligible.
   */
  includeSchema = false,
}: {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
  includeSchema?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq">
      {includeSchema && items.length > 0 && <JsonLd data={buildFaqSchema(items)} />}
      <Container narrow>
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm sm:text-base text-[var(--fg-secondary)]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="mt-10 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[var(--fg-primary)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--fg-muted)] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--accent-primary)]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="mt-3 text-sm text-[var(--fg-secondary)] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
