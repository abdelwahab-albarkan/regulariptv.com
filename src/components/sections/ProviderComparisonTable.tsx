"use client";

import { useState } from "react";
import { Check, Info, Minus } from "lucide-react";
import {
  PROVIDER_COMPARISON_ENTRIES,
  type ProviderComparisonEntry,
  type ProviderFeatureKey,
} from "@/data/providers";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

const FEATURE_FILTERS: { key: ProviderFeatureKey; label: string }[] = [
  { key: "liveTv", label: "Live-TV" },
  { key: "mediathek", label: "Mediathek" },
  { key: "uhdSupport", label: "UHD / 4K" },
  { key: "cloudRecording", label: "Aufnahme" },
  { key: "monthlyCancel", label: "Monatlich kündbar" },
];

export function ProviderComparisonTable({
  entries = PROVIDER_COMPARISON_ENTRIES,
  compact = false,
}: {
  entries?: ProviderComparisonEntry[];
  compact?: boolean;
}) {
  const [activeFilters, setActiveFilters] = useState<ProviderFeatureKey[]>([]);

  const toggleFilter = (key: ProviderFeatureKey) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const filtered = entries.filter((entry) =>
    activeFilters.every((filter) => entry.features[filter]),
  );

  return (
    <Section id="vergleich">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="sky" className="mb-3">
              Konfigurierbares Vergleichs-Framework
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
              Anbieter- &amp; Tarifkategorien im Überblick
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--fg-secondary)]">
              Filtern Sie nach gewünschten Funktionen. Verifizierte Einzelanbieter und
              aktuelle Euro-Konditionen werden erst nach Abschluss einer laufenden
              Quellenprüfung ergänzt.
            </p>
          </div>
          {compact && (
            <ButtonLink href="/vergleich" variant="outline" size="sm">
              Vollständigen Vergleich öffnen
            </ButtonLink>
          )}
        </div>

        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Funktionsfilter"
        >
          {FEATURE_FILTERS.map((filter) => {
            const active = activeFilters.includes(filter.key);
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => toggleFilter(filter.key)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
          {activeFilters.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveFilters([])}
              className="ml-1 text-xs font-medium text-[var(--fg-muted)] underline hover:text-[var(--fg-primary)] cursor-pointer"
            >
              Filter zurücksetzen
            </button>
          )}
        </div>

        <div className="mt-8 space-y-4">
          {filtered.length === 0 ? (
            <Card className="text-center py-10">
              <p className="text-sm text-[var(--fg-secondary)]">
                Keine Kategorie entspricht allen gewählten Filtern. Setzen Sie einen Filter
                zurück, um alle Vergleichsstrukturen anzuzeigen.
              </p>
            </Card>
          ) : (
            filtered.map((entry) => (
              <Card key={entry.id} interactive className="p-5 sm:p-6">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4 space-y-1.5">
                    <Badge variant="default">{entry.statusLabel}</Badge>
                    <h3 className="text-lg font-semibold text-[var(--fg-primary)]">
                      {entry.name}
                    </h3>
                    <p className="text-xs font-medium text-[var(--accent-secondary)]">
                      {entry.category}
                    </p>
                    <p className="text-xs text-[var(--fg-secondary)] leading-relaxed pt-1">
                      {entry.notes}
                    </p>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    {FEATURE_FILTERS.map((f) => {
                      const supported = entry.features[f.key];
                      return (
                        <div
                          key={f.key}
                          className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
                        >
                          {supported ? (
                            <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <Minus className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                          )}
                          <span
                            className={
                              supported
                                ? "text-[var(--fg-primary)]"
                                : "text-[var(--fg-muted)]"
                            }
                          >
                            {f.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-3 flex flex-col justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <div>
                      <p className="text-xs text-[var(--fg-muted)]">Preisstatus</p>
                      <p className="text-base font-bold text-[var(--fg-primary)]">
                        {entry.priceDisplay}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">
                        {entry.contractTerm}
                      </p>
                    </div>
                    <ButtonLink href="/kontakt" variant="secondary" size="sm">
                      Rückfrage stellen
                    </ButtonLink>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--fg-muted)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
          <p>
            Transparenzhinweis: Dieses Vergleichsmodul enthält bewusst noch keine
            unbestätigten Senderzahlen, Preise oder Partner-Links. Konkrete Daten folgen
            nach Abschluss der Marktrecherche.
          </p>
        </div>
      </Container>
    </Section>
  );
}
