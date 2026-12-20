import { buildMetadata } from "@/lib/seo/metadata";
import { SeoLandingTemplate } from "@/components/templates/SeoLandingTemplate";
import { ProviderComparisonTable } from "@/components/sections/ProviderComparisonTable";
import { MethodologyRubric } from "@/components/sections/MethodologyRubric";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";
import { TvTechnologyComparator } from "@/components/tools/TvTechnologyComparator";
import { Container, Section } from "@/components/ui/Container";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata = buildMetadata({ path: "/vergleich" });

export default function VergleichPage() {
  return (
    <>
      <SeoLandingTemplate
        breadcrumbs={[{ name: "Anbietervergleich", href: "/vergleich" }]}
        badge="Vergleichs-Framework"
        h1="IPTV Anbieter Vergleich: Transparente Kriterien für Deutschland"
        intro="Unser Vergleichs-Framework ordnet legale TV-Streaming- und IPTV-Angebote für den deutschen Markt nach transparenten, überprüfbaren Kriterien ein — ohne bezahlte Rankingplätze."
        keyTakeaways={[
          "Klare Trennung zwischen flexiblem OTT-TV, Internet-Kombipaketen und Basis-Mediatheken.",
          "Interaktiver Empfangsweg-Vergleich (OTT, Kombi-IPTV, DVB-T2 HD, Satellit) für Mietwohnung und Eigenheim.",
          "Offengelegte 100-%-Gewichtungsmatrix ohne versteckte Provisionskriterien.",
        ]}
        comparisonSlot={
          <>
            <Section id="empfangsweg-vergleich">
              <Container>
                <TvTechnologyComparator />
              </Container>
            </Section>
            <ProviderComparisonTable />
            <MethodologyRubric />
          </>
        }
        sections={[
          {
            heading: "Nach welchen Kriterien vergleichen wir?",
            body: [
              "Ein sinnvoller Vergleich von Internet-TV-Diensten geht weit über den reinen Aktionspreis hinaus. Entscheidend sind die tatsächliche App-Verfügbarkeit auf Ihren vorhandenen Geräten, die Bild- und Tonqualität (insbesondere 50-Hz-Live-TV), parallele Streams sowie faire Kündigungsfristen.",
            ],
            bullets: [
              "Rechtskonformität: Ausschließlich lizenzierte Anbieter mit offiziellen Apps und Impressum.",
              "Vertragsflexibilität: Monatliche Kündbarkeit vs. 12-/24-Monats-Bindung und reguläre Folgepreise.",
              "Technische Ausstattung: Parallele Streams, Restart-Funktion, EPG und Cloud-Aufnahmespeicher.",
              "Geräteökosystem: Unterstützung von Smart-TV, Streaming-Boxen, Mobilgeräten und Browsern.",
            ],
          },
          {
            heading: "Grenzen dieses Strukturvergleichs",
            body: [
              "Konkrete Euro-Tarife, tagesaktuelle Senderzahlen und zeitlich befristete Aktionsrabatte einzelner Anbieter (wie MagentaTV, waipu.tv, Zattoo oder GigaTV) ändern sich regelmäßig. Wir veröffentlichen konkrete Tarifzeilen erst nach laufend dokumentierter Quellenprüfung, damit keine veralteten Lockangebote als Fakt dargestellt werden.",
            ],
          },
        ]}
        faqs={FAQ_ITEMS.slice(0, 5)}
        relatedPaths={["/preise", "/geraete", "/anleitungen"]}
      />

      <AuthoritativeSources
        sourceIds={[
          "verbraucherzentrale_nebenkosten",
          "bnetza_portal",
          "dvbt2hd_check",
          "evz_portabilitaet",
        ]}
      />
    </>
  );
}
