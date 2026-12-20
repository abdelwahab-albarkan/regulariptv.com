import { buildMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PricingSection } from "@/components/sections/PricingSection";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";
import { WhatsAppCta } from "@/components/sections/WhatsAppCta";

export const metadata = buildMetadata({ path: "/preise" });

const COST_TRAPS = [
  {
    title: "Aktionspreis vs. regulärer Folgemonat",
    detail:
      "Viele deutsche TV- und Kombi-Tarife werben mit vergünstigten Startmonaten (z. B. 6 oder 12 Monate). Für einen realistischen Vergleich zählt stets der effektive Durchschnittspreis über die gesamte Mindestlaufzeit sowie der reguläre Monatspreis danach.",
  },
  {
    title: "Hardware-Miete und optionale Zusatzpakete",
    detail:
      "Bei anbietergebundenen Paketen können monatliche Mietgebühren für Receiver, zusätzliche HD-/UHD-Optionen oder erweiterter Cloud-Aufnahmespeicher die Grundgebühr spürbar erhöhen.",
  },
  {
    title: "Kündigungsfristen nach TKG beachten",
    detail:
      "Nach Ablauf einer vereinbarten Erstlaufzeit verlängern sich deutsche Telekommunikations- und viele Streaming-Verträge nach aktuellem Verbraucherrecht grundsätzlich auf unbestimmte Zeit und sind dann monatlich kündbar — prüfen Sie dennoch die konkreten Vertragsbedingungen direkt beim Anbieter.",
  },
  {
    title: "Rundfunkbeitrag bleibt unverändert",
    detail:
      "Der gesetzliche Rundfunkbeitrag gilt pro Wohnung und unabhängig davon, ob Sie über Kabel, Satellit, DVB-T2 HD oder Internet-TV fernsehen. Er ist kein Bestandteil privater TV-Streaming-Tarife.",
  },
];

export default function PreisePage() {
  return (
    <>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={[{ name: "Preise & Tarifmodelle", href: "/preise" }]} />
          <Badge variant="accent" className="mb-3">
            Kostenfaktoren &amp; Transparenz
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            IPTV Preise und Tarifmodelle transparent verstehen
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            Bei legalem Internet-TV in Deutschland hängen die monatlichen Kosten vor allem
            von Bildauflösung (HD/UHD), parallelen Streams, Aufnahmespeicher, gebündelten
            Streaming-Partnern und der Vertragslaufzeit ab.
          </p>
        </Container>
      </div>

      <PricingSection />

      <Section>
        <Container narrow className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)]">
              Typische Kostenfallen bei TV-Streaming- und IPTV-Tarifen
            </h2>
            <p className="text-sm sm:text-base text-[var(--fg-secondary)] leading-relaxed">
              Bevor Sie sich für ein monatliches OTT-Paket oder ein Internet-Kombipaket
              entscheiden, lohnt sich ein nüchterner Blick auf diese vier Punkte:
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {COST_TRAPS.map((item) => (
              <Card key={item.title} className="p-5 space-y-2">
                <h3 className="text-base font-semibold text-[var(--fg-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </Card>
            ))}
          </div>

          <Card elevated className="p-5 sm:p-6 space-y-2">
            <h2 className="text-base font-bold text-[var(--fg-primary)]">
              Transparenzhinweis zu Euro-Preisen auf dieser Seite
            </h2>
            <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
              <strong>Aktueller Datenstatus:</strong> Auf dieser Seite werden bewusst
              keine geschätzten oder veralteten Euro-Einzelpreise für konkrete Anbieter
              eingeblendet. Sobald ein laufend quellenverifizierter Tarifdatensatz
              eingebunden wird, kennzeichnen wir Prüfdatum, regulären Folgepreis und
              eventuelle Affiliate-Links transparent.
            </p>
          </Card>
        </Container>
      </Section>

      <AuthoritativeSources
        sourceIds={[
          "verbraucherzentrale_nebenkosten",
          "bnetza_portal",
          "rundfunkbeitrag",
        ]}
      />

      <InternalLinksBlock
        paths={[
          "/vergleich",
          "/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel",
          "/geraete",
        ]}
      />
      <WhatsAppCta />
    </>
  );
}
