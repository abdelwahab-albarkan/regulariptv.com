import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { TOPIC_HUBS, getTopicHubBySlug } from "@/config/hubs";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd, buildArticleSchema } from "@/lib/seo/json-ld";
import { SeoLandingTemplate } from "@/components/templates/SeoLandingTemplate";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { TroubleshootingAssistant } from "@/components/tools/TroubleshootingAssistant";
import { BandwidthCalculator } from "@/components/tools/BandwidthCalculator";
import { DeviceCompatibilityExplorer } from "@/components/tools/DeviceCompatibilityExplorer";
import {
  AudioSyncHdmiDiagram,
  HomeNetworkTopologyDiagram,
} from "@/components/diagrams/StreamingDiagrams";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";
import type { AuthoritySourceId } from "@/data/authority-sources";

export function generateStaticParams() {
  return TOPIC_HUBS.map((hub) => ({ hubSlug: hub.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hubSlug: string }>;
}): Promise<Metadata> {
  const { hubSlug } = await params;
  const hub = getTopicHubBySlug(hubSlug);
  if (!hub) {
    return buildMetadata({ path: `/hub/${hubSlug}`, indexable: false });
  }
  return buildMetadata({
    path: hub.url,
    title: hub.title,
    description: hub.description,
    type: "article",
    modifiedTime: hub.lastModified,
    indexable: true,
  });
}

function getHubInteractiveSlot(slug: string) {
  if (slug === "iptv-probleme-loesen") {
    return (
      <Section id="diagnose-assistent" tinted>
        <Container className="space-y-8">
          <TroubleshootingAssistant />
          <AudioSyncHdmiDiagram />
        </Container>
      </Section>
    );
  }
  if (slug === "iptv-netzwerk-und-router") {
    return (
      <Section id="bandbreiten-rechner" tinted>
        <Container className="space-y-8">
          <BandwidthCalculator />
          <HomeNetworkTopologyDiagram />
        </Container>
      </Section>
    );
  }
  if (slug === "iptv-auf-smart-tvs" || slug === "iptv-auf-streaming-geraeten") {
    return (
      <Section id="geraete-check" tinted>
        <Container>
          <DeviceCompatibilityExplorer />
        </Container>
      </Section>
    );
  }
  return undefined;
}

function getHubSourceIds(slug: string): AuthoritySourceId[] {
  switch (slug) {
    case "iptv-probleme-loesen":
      return ["avm_fritz", "bnetza_breitbandmessung", "apple_support"];
    case "iptv-netzwerk-und-router":
      return ["avm_fritz", "bnetza_breitbandmessung", "bnetza_portal"];
    case "iptv-auf-streaming-geraeten":
      return ["apple_support", "evz_portabilitaet"];
    case "iptv-auf-smart-tvs":
      return ["verbraucherzentrale_nebenkosten", "dvbt2hd_check"];
    default:
      return [];
  }
}

export default async function TopicHubPage({
  params,
}: {
  params: Promise<{ hubSlug: string }>;
}) {
  const { hubSlug } = await params;
  const hub = getTopicHubBySlug(hubSlug);
  if (!hub) notFound();

  const relatedHubs = hub.relatedHubSlugs
    .map((slug) => getTopicHubBySlug(slug))
    .filter((h): h is NonNullable<typeof h> => Boolean(h));

  return (
    <>
      <JsonLd
        data={buildArticleSchema({
          title: hub.title,
          description: hub.description,
          url: hub.url,
          datePublished: hub.lastModified,
          dateModified: hub.lastModified,
        })}
      />

      <SeoLandingTemplate
        breadcrumbs={[
          { name: "Themen", href: "/ratgeber" },
          { name: hub.name, href: hub.url },
        ]}
        badge={`Themen-Hub · ${hub.shortLabel}`}
        h1={hub.h1}
        intro={hub.intro}
        keyTakeaways={hub.keyTakeaways}
        comparisonSlot={getHubInteractiveSlot(hub.slug)}
        sections={hub.sections}
        faqs={hub.faqs}
        relatedPaths={hub.relatedPaths}
      />

      <AuthoritativeSources sourceIds={getHubSourceIds(hub.slug)} />

      {relatedHubs.length > 0 && (
        <Section className="py-12">
          <Container>
            <h2 className="text-lg font-bold text-[var(--fg-primary)]">
              Verwandte Themen-Hubs
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedHubs.map((rel) => (
                <Link key={rel.slug} href={rel.url} className="group block">
                  <Card interactive className="h-full p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[var(--fg-primary)] group-hover:opacity-80 transition-opacity">
                        {rel.name}
                      </h3>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[var(--fg-muted)]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs text-[var(--fg-secondary)] line-clamp-2">
                      {rel.description}
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
