import { BookMarked, ExternalLink } from "lucide-react";
import {
  getAuthoritySources,
  type AuthoritySourceId,
} from "@/data/authority-sources";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function AuthoritativeSources({
  sourceIds,
  title = "Verifizierte Primärquellen & offizielle Stellen",
  subtitle = "Alle rechtlichen und technischen Grundaussagen auf dieser Seite stützen sich auf öffentlich zugängliche deutsche Behörden-, Verbraucherschutz- oder Herstellerdokumentationen.",
  compact = false,
}: {
  sourceIds: AuthoritySourceId[];
  title?: string;
  subtitle?: string;
  compact?: boolean;
}) {
  const sources = getAuthoritySources(sourceIds);
  if (sources.length === 0) return null;

  const content = (
    <Card elevated className="p-5 sm:p-6 space-y-4">
      <div className="space-y-1.5">
        <Badge variant="default">
          <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Quellen &amp; Nachprüfbarkeit</span>
        </Badge>
        <h2 className="text-lg font-bold text-[var(--fg-primary)]">{title}</h2>
        <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
          {subtitle}
        </p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {sources.map((src) => (
          <li
            key={src.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col justify-between gap-2"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  {src.organization} · {src.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[var(--fg-primary)]">
                {src.title}
              </p>
              <p className="text-xs text-[var(--fg-secondary)] leading-relaxed">
                {src.summary}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)] text-[11px]">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--fg-primary)] hover:opacity-80 underline underline-offset-2"
              >
                Offizielle Quelle öffnen
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <span className="text-[var(--fg-muted)]">
                Geprüft: {src.verifiedDate}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );

  if (compact) {
    return <div className="my-6">{content}</div>;
  }

  return (
    <Section>
      <Container narrow>{content}</Container>
    </Section>
  );
}
