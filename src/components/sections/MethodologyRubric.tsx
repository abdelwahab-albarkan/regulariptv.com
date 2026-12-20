import { Scale } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const CRITERIA = [
  {
    name: "Vertragsflexibilität & Preistransparenz",
    weight: "25 %",
    criteria:
      "Monatliche Kündbarkeit vs. Laufzeitbindung, klare Darstellung regulärer Folgekosten ohne versteckte Hardware-Miete.",
  },
  {
    name: "Geräteunterstützung & offizielle App-Stores",
    weight: "25 %",
    criteria:
      "Verfügbarkeit verifizierter Apps auf Samsung Tizen, LG webOS, Android/Google TV, Apple TV, Fire TV, iOS/Android und Webbrowser.",
  },
  {
    name: "Bild-, Tonqualität & technische Stabilität",
    weight: "20 %",
    criteria:
      "HD/UHD-Optionen, 50-Hz-Live-Wiedergabe, adaptive Bitraten und nachvollziehbare Bandbreitenanforderungen.",
  },
  {
    name: "Komfortfunktionen & Haushaltsnutzung",
    weight: "15 %",
    criteria:
      "Parallele Streams, Restart/Timeshift, elektronischer Programmführer (EPG) und Cloud-Aufnahmefunktionen.",
  },
  {
    name: "Rechtssicherheit, Datenschutz & Verbraucherschutz",
    weight: "15 %",
    criteria:
      "Ausschließlich lizenzierte Anbieter mit Impressum, DSGVO-Transparenz und regulären Kündigungswegen.",
  },
];

export function MethodologyRubric() {
  return (
    <Section id="methodik" tinted>
      <Container narrow>
        <div className="space-y-3">
          <Badge variant="accent">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Transparente Bewertungsmethodik</span>
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            Nach welcher Gewichtung wir Internet-TV-Angebote einordnen
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-secondary)] leading-relaxed">
            Anders als provisionsgetriebene Rankings legen wir unsere Bewertungsmatrix
            vollständig offen. Konkrete Einzelanbieter werden erst dann bewertet, wenn
            sämtliche Tarif- und Leistungsangaben anhand offizieller Hersteller- und
            Anbieterquellen verifiziert wurden.
          </p>

          <div className="flex flex-wrap gap-2 pt-1 text-xs">
            <Badge variant="default">Verifizierte Fakten: Quellenbasiert</Badge>
            <Badge variant="default">Rechnerwerte: Transparente Modellschätzung</Badge>
            <Badge variant="default">Euro-Einzeltarife: Ausstehend bis Quellenprüfung</Badge>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {CRITERIA.map((row) => (
            <Card key={row.name} className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-semibold text-[var(--fg-primary)]">
                  {row.name}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--fg-secondary)]">
                  {row.criteria}
                </p>
              </div>
              <Badge variant="accent" className="shrink-0 self-start sm:self-center">
                Gewichtung: {row.weight}
              </Badge>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
