import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildMetadata({ path: "/datenschutz", indexable: false });

export default function DatenschutzPage() {
  const { legal, contact } = siteConfig;

  return (
    <Container narrow className="py-12 sm:py-16 space-y-8">
      <div>
        <Breadcrumbs
          items={[
            { name: "Rechtliches", href: "/rechtliches" },
            { name: "Datenschutzerklärung", href: "/datenschutz" },
          ]}
        />
        <Badge variant="warning" className="mb-3">
          DSGVO-Vorlage — vor Veröffentlichung rechtlich prüfen
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
          Datenschutzerklärung
        </h1>
      </div>

      <Card className="space-y-6 text-sm text-[var(--fg-secondary)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            1. Verantwortliche Stelle
          </h2>
          <p>
            Verantwortlich im Sinne der DSGVO ist: {legal.companyName},{" "}
            {legal.streetAddress}, {legal.postalCodeCity}, E-Mail: {contact.email}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            2. Zugriffsdaten &amp; Hosting
          </h2>
          <p>
            Beim Aufruf dieser Website werden technisch notwendige Server-Logdaten
            (z. B. Zeitpunkt des Zugriffs, aufgerufene Seite, Browsertyp) verarbeitet, um
            einen sicheren und stabilen Betrieb zu gewährleisten (Art. 6 Abs. 1 lit. f
            DSGVO). Konkrete Hosting-Anbieter und Speicherfristen sind vor dem Livegang
            hier einzutragen.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            3. Lokale Design-Einstellung (Dark/Light Mode)
          </h2>
          <p>
            Für die Speicherung Ihrer gewählten Farbansicht wird ein rein lokaler
            Browser-Eintrag (<code>localStorage</code>) verwendet. Es erfolgt keine
            Übermittlung an Dritte und kein Tracking.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            4. Kontaktformular
          </h2>
          <p>
            Wenn Sie uns über das Kontaktformular schreiben, werden Ihre Angaben zur
            Bearbeitung Ihrer Anfrage verarbeitet (Art. 6 Abs. 1 lit. b bzw. lit. a
            DSGVO) und nicht ohne Ihre Einwilligung an Dritte weitergegeben.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            5. Ihre Rechte
          </h2>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der
            Verarbeitung, Datenübertragbarkeit sowie Widerspruch und Beschwerde bei einer
            zuständigen Datenschutzaufsichtsbehörde.
          </p>
        </section>
      </Card>
    </Container>
  );
}
