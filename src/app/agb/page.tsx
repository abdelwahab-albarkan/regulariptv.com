import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildMetadata({ path: "/agb", indexable: false });

export default function AgbPage() {
  return (
    <Container narrow className="py-12 sm:py-16 space-y-8">
      <div>
        <Breadcrumbs
          items={[
            { name: "Rechtliches", href: "/rechtliches" },
            { name: "Allgemeine Nutzungshinweise", href: "/agb" },
          ]}
        />
        <Badge variant="warning" className="mb-3">
          Vorlage — vor Veröffentlichung rechtlich prüfen
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
          Allgemeine Nutzungshinweise
        </h1>
      </div>

      <Card className="space-y-6 text-sm text-[var(--fg-secondary)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            1. Gegenstand des Portals
          </h2>
          <p>
            Diese Website stellt unverbindliche Verbraucherinformationen,
            Vergleichsstrukturen und technische Anleitungen rund um legales Internet-TV
            in Deutschland bereit. Ein Vertrag über TV- oder Streaming-Leistungen kommt
            ausschließlich direkt mit dem jeweiligen lizenzierten Anbieter zustande.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            2. Aktualität &amp; Haftung für Inhalte
          </h2>
          <p>
            Alle Inhalte werden sorgfältig erstellt und regelmäßig geprüft. Für die
            jederzeitige Richtigkeit, Vollständigkeit und Aktualität externer
            Anbieterkonditionen kann keine Gewähr übernommen werden. Maßgeblich sind
            stets die Angaben direkt beim jeweiligen Diensteanbieter.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            3. Urheberrecht &amp; Marken
          </h2>
          <p>
            Genannte Marken- und Produktbezeichnungen (z. B. Smart-TV-Plattformen oder
            Betriebssysteme) sind Eigentum der jeweiligen Rechteinhaber und dienen
            ausschließlich der sachlichen Beschreibung der Gerätekompatibilität.
          </p>
        </section>
      </Card>
    </Container>
  );
}
