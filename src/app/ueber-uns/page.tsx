import { buildMetadata } from "@/lib/seo/metadata";
import { SeoLandingTemplate } from "@/components/templates/SeoLandingTemplate";
import { MethodologyRubric } from "@/components/sections/MethodologyRubric";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";

export const metadata = buildMetadata({ path: "/ueber-uns" });

export default function UeberUnsPage() {
  return (
    <>
      <SeoLandingTemplate
        breadcrumbs={[{ name: "Über uns", href: "/ueber-uns" }]}
        badge="Redaktion, Quellen & Unabhängigkeit"
        h1="Über unser Portal & unsere redaktionelle Methodik"
        intro="Unser Ziel ist ein transparentes, technisches und rechtssicheres Informationsportal für Verbraucherinnen und Verbraucher in Deutschland, die Fernsehen über das Internet verstehen, einrichten oder sachlich vergleichen möchten."
        keyTakeaways={[
          "Strikter Fokus auf legale, lizenzierte TV- und Streaming-Angebote sowie offizielle App-Stores.",
          "Klare Kennzeichnung: Wir trennen verifizierte Fakten, transparente Modellschätzungen und ausstehende Anbieterdaten.",
          "Keine bezahlten Rankingplätze, keine erfundenen Nutzerbewertungen und keine unbestätigten Preisversprechen.",
        ]}
        comparisonSlot={<MethodologyRubric />}
        sections={[
          {
            heading: "1. Redaktionelle Grundsätze & Quellenprüfung",
            body: [
              "Der deutsche Markt für Internet-TV ist häufig von kurzfristigen Werbeaktionen, unvollständigen Forentipps oder intransparenten Affiliate-Listen geprägt. Unser Ansatz ist eine ruhige, technisch präzise Wissensbasis, die zunächst die tatsächlichen Voraussetzungen im Haushalt klärt: Empfangsweg, vorhandene Hardware, Heimnetz und Bandbreite.",
              "Rechtliche und technische Grundaussagen stützen wir auf öffentlich nachprüfbare deutsche Primärquellen — insbesondere Verbraucherzentralen, Bundesnetzagentur, Europäisches Verbraucherzentrum, offizielle Empfangsstandard-Portale (z. B. DVB-T2 HD) sowie offizielle Herstellerdokumentationen.",
            ],
          },
          {
            heading: "2. Klare Trennung von Fakten, Schätzungen & offenen Daten",
            body: [
              "Verlässliche Verbraucherinformation beginnt damit, Grenzen offen auszusprechen:",
            ],
            bullets: [
              "Verifizierte Fakten: Gesetzliche Rahmenbedingungen (z. B. Wegfall des Nebenkostenprivilegs zum 1. Juli 2024, Rundfunkbeitragsprinzip) und dokumentierte Herstellerfunktionen mit Quellenverweis.",
              "Transparente Modellschätzungen: Unser Bandbreiten-Rechner weist seine Bitraten- und WLAN-Overhead-Annahmen ausdrücklich als Orientierungswerte aus — für verbindliche Leitungswerte verweisen wir auf die offizielle Breitbandmessung der Bundesnetzagentur.",
              "Ausstehende kommerzielle Daten: Konkrete Euro-Tarife, Senderzahlen oder Einzelanbieter-Rankings werden erst veröffentlicht, wenn ein laufend überprüfter Anbieterdatensatz vorliegt.",
              "Keine erfundenen Testberichte oder Bewertungen: Wir beanspruchen keine nicht durchgeführten Labortests und blenden keine fiktiven Kundenstimmen ein.",
            ],
          },
          {
            heading: "3. Aktualisierungsrichtlinie & Korrekturhinweise",
            body: [
              "Technische Anleitungen und Verbraucherseiten werden bei relevanten Änderungen im Telekommunikationsrecht, bei wichtigen TV-Betriebssystem-Updates oder nach nachprüfbaren Leserhinweisen überarbeitet. Jede Quellenbox zeigt das jeweilige Prüfdatum.",
            ],
          },
          {
            heading: "4. Finanzierungs- & Unabhängigkeitshinweis",
            body: [
              "Dieses Portal verkauft keine eigenen TV-Abonnements und akzeptiert keine bezahlten Platzierungen in der Bewertungsmethodik. Sollten nach dem finalen Livegang künftig Affiliate- oder Partnerlinks eingesetzt werden, werden diese unmittelbar am jeweiligen Verweis kenntlich gemacht und haben keinen Einfluss auf die 100-%-Gewichtungsmatrix.",
            ],
          },
          {
            heading: "5. Rechts- und Qualitätsrahmen",
            body: [
              "Wir unterstützen ausdrücklich keine nicht lizenzierten Streams, kein Umgehen von Kopierschutzmechanismen und keine urheberrechtswidrigen Angebote. Alle Inhalte richten sich ausschließlich an die rechtmäßige Nutzung im deutschen Rechtsraum. Rechtliche Hinweise auf dieser Website stellen keine individuelle Rechtsberatung dar.",
            ],
          },
        ]}
        relatedPaths={["/vergleich", "/kontakt", "/rechtliches"]}
      />

      <AuthoritativeSources
        sourceIds={[
          "verbraucherzentrale_nebenkosten",
          "bnetza_breitbandmessung",
          "evz_portabilitaet",
          "rundfunkbeitrag",
        ]}
      />
    </>
  );
}
