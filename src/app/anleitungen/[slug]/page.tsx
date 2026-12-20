import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { INSTALLATION_GUIDES, getGuideBySlug } from "@/data/guides";
import { buildMetadata } from "@/lib/seo/metadata";
import { GuideArticleTemplate } from "@/components/templates/GuideArticleTemplate";
import { HomeNetworkTopologyDiagram } from "@/components/diagrams/StreamingDiagrams";
import { AuthoritativeSources } from "@/components/sections/AuthoritativeSources";
import type { AuthoritySourceId } from "@/data/authority-sources";

export function generateStaticParams() {
  return INSTALLATION_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return buildMetadata({ path: `/anleitungen/${slug}`, indexable: false });
  }
  return buildMetadata({
    path: `/anleitungen/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    type: "article",
    modifiedTime: guide.updatedAt,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const visualSlot =
    guide.slug === "heimnetzwerk-optimieren" ? (
      <HomeNetworkTopologyDiagram />
    ) : undefined;

  const sourceIds: AuthoritySourceId[] =
    guide.slug === "heimnetzwerk-optimieren"
      ? ["avm_fritz", "bnetza_breitbandmessung"]
      : guide.slug === "streaming-box-einrichtung"
        ? ["apple_support"]
        : ["verbraucherzentrale_nebenkosten"];

  return (
    <>
      <GuideArticleTemplate guide={guide} visualSlot={visualSlot} />
      <AuthoritativeSources sourceIds={sourceIds} />
    </>
  );
}
