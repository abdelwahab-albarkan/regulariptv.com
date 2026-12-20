import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildMetadata({ path: "/impressum", indexable: false });

export default function ImpressumPage() {
  const { legal, contact } = siteConfig;

  return (
    <Container narrow className="py-12 sm:py-16 space-y-8">
      <div>
        <Breadcrumbs
          items={[
            { name: "Rechtliches", href: "/rechtliches" },
            { name: "Impressum", href: "/impressum" },
          ]}
        />
        <Badge variant="warning" className="mb-3">
          Vorlage — vor Veröffentlichung rechtlich prüfen &amp; ausfüllen
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
          Impressum
        </h1>
      </div>

      <Card className="space-y-6 text-sm text-[var(--fg-secondary)] leading-relaxed">
        <section className="space-y-1">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            Angaben gemäß § 5 DDG
          </h2>
          <p>
            {legal.companyName} ({legal.legalForm})
            <br />
            {legal.streetAddress}
            <br />
            {legal.postalCodeCity}
          </p>
        </section>

        <section className="space-y-1">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            Vertreten durch
          </h2>
          <p>{legal.managingDirector}</p>
        </section>

        <section className="space-y-1">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">Kontakt</h2>
          <p>
            E-Mail: {contact.email}
            {contact.phone ? (
              <>
                <br />
                Telefon: {contact.phone}
              </>
            ) : null}
          </p>
        </section>

        <section className="space-y-1">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            Registereintrag &amp; Umsatzsteuer-ID
          </h2>
          <p>
            Registergericht / Registernummer: {legal.registerCourt}
            <br />
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: {legal.vatId}
          </p>
        </section>

        <section className="space-y-1">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p>{legal.editorialResponsible}</p>
        </section>

        <section className="space-y-1">
          <h2 className="text-base font-semibold text-[var(--fg-primary)]">
            Hinweis zu Inhalten
          </h2>
          <p>
            Dieses Portal dient ausschließlich der unabhängigen Verbraucherinformation zu
            legalen, lizenzierten Internet-TV-Diensten und offiziellen Endgeräten. Es
            werden keine eigenen Rundfunkprogramme oder Streams verbreitet.
          </p>
        </section>
      </Card>
    </Container>
  );
}
