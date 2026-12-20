"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PRICING_TIER_TEMPLATES } from "@/data/providers";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Transparent German Internet-TV Tariff-Model Framework.
 * Intentionally contains NO fabricated provider prices, partner discounts,
 * or unverified commercial guarantees.
 */
export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <Section id="preise" tinted>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="accent" className="mb-3">
            Tarifmodelle &amp; Kostenfaktoren
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            Typische Tarifstrukturen beim Internet-TV in Deutschland
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--fg-secondary)]">
            Bei lizenzierten TV-Streaming-Angeboten bestimmen Bildauflösung (HD/UHD),
            parallele Streams, Aufnahmespeicher und Vertragslaufzeit den Preis.
            Verbindliche Konditionen werden erst nach Quellenprüfung ergänzt.
          </p>

          <div
            className="mt-6 inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1"
            role="group"
            aria-label="Laufzeitmodell"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              aria-pressed={billing === "monthly"}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                billing === "monthly"
                  ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              }`}
            >
              Monatlich flexibel
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              aria-pressed={billing === "yearly"}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                billing === "yearly"
                  ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              }`}
            >
              Jahresmodell
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIER_TEMPLATES.map((tier) => (
            <Card
              key={tier.id}
              elevated={tier.highlighted}
              className={`flex flex-col justify-between ${
                tier.highlighted ? "border-[var(--border-strong)]" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[var(--fg-primary)]">
                    {tier.name}
                  </h3>
                  {tier.highlighted && <Badge variant="accent">Orientierung</Badge>}
                </div>
                <p className="mt-1 text-xs text-[var(--fg-secondary)]">{tier.subtitle}</p>

                <div className="mt-5 border-y border-[var(--border-subtle)] py-4">
                  <p className="text-2xl font-bold text-[var(--fg-primary)]">
                    {billing === "monthly" ? tier.monthlyLabel : tier.yearlyLabel}
                  </p>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    {billing === "monthly"
                      ? "Fokus auf monatliche Kündbarkeit"
                      : "Fokus auf 12-Monats-Konditionen"}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[var(--fg-secondary)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-3">
                <ButtonLink
                  href={tier.ctaHref}
                  variant={tier.highlighted ? "primary" : "secondary"}
                  className="w-full"
                >
                  {tier.ctaLabel}
                </ButtonLink>
                <p className="text-[11px] text-[var(--fg-muted)] text-center">
                  {tier.disclaimer}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
