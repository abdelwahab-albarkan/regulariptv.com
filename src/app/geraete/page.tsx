import { buildMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { DeviceCompatibilityGrid } from "@/components/sections/DeviceCompatibilityGrid";
import { DeviceCompatibilityExplorer } from "@/components/tools/DeviceCompatibilityExplorer";
import { BandwidthCalculator } from "@/components/tools/BandwidthCalculator";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";
import { InternalLinksBlock } from "@/components/sections/InternalLinksBlock";
import { WhatsAppCta } from "@/components/sections/WhatsAppCta";

export const metadata = buildMetadata({ path: "/geraete" });

export default function GeraetePage() {
  return (
    <>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={[{ name: "Gerätekompatibilität", href: "/geraete" }]} />
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            Gerätekompatibilität &amp; Systemanforderungen
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            Erfahren Sie, welche Smart-TVs, Streaming-Boxen, Smartphones und Browser
            offizielle Internet-TV-Apps unterstützen und welche Internetbandbreite für
            stabile Wiedergabe sinnvoll ist.
          </p>
        </Container>
      </div>

      <Section id="geraete-check">
        <Container>
          <DeviceCompatibilityExplorer />
        </Container>
      </Section>

      <Section id="bandbreiten-rechner" tinted>
        <Container>
          <BandwidthCalculator />
        </Container>
      </Section>

      <DeviceCompatibilityGrid showBandwidth={false} />

      <AuthoritativeSources
        sourceIds={["bnetza_breitbandmessung", "apple_support", "avm_fritz"]}
      />

      <InternalLinksBlock paths={["/anleitungen", "/vergleich", "/faq"]} />
      <WhatsAppCta />
    </>
  );
}
