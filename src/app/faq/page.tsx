import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";
import { WhatsAppCta } from "@/components/sections/WhatsAppCta";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata = buildMetadata({ path: "/faq" });

export default function FaqPage() {
  return (
    <>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            IPTV FAQ: Häufig gestellte Fragen zu legalem Internet-TV
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            Sachliche Antworten auf zentrale Verbraucherfragen in Deutschland:
            Nebenkostenprivileg &amp; Kabel-Internet, EU-Portabilität, Rundfunkbeitrag,
            Bandbreite, 50-Hz-Wiedergabe, Gerätewahl und Transparenz unseres Portals.
          </p>
        </Container>
      </div>

      <FaqAccordion
        items={FAQ_ITEMS}
        title="Alle Fragen & Antworten im Überblick"
        subtitle="Strukturiert nach Recht, Technik, Geräten und Redaktionstransparenz."
      />

      <AuthoritativeSources
        sourceIds={[
          "verbraucherzentrale_nebenkosten",
          "bnetza_breitbandmessung",
          "evz_portabilitaet",
          "rundfunkbeitrag",
        ]}
      />

      <InternalLinksBlock
        paths={[
          "/vergleich",
          "/geraete",
          "/hub/iptv-probleme-loesen",
        ]}
      />
      <WhatsAppCta />
    </>
  );
}
