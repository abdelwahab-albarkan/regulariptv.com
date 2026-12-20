import type { Metadata } from "next";
import { siteConfig, isSiteIndexingEnabled } from "@/config/site";
import { getPageConfig } from "@/config/pages";

export interface BuildMetadataOptions {
  path: string;
  title?: string;
  description?: string;
  indexable?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildMetadata(options: BuildMetadataOptions): Metadata {
  const registered = getPageConfig(options.path);
  const title = options.title || registered?.title || siteConfig.brandName;
  const description =
    options.description || registered?.description || siteConfig.tagline;
  const pageAllowsIndex = options.indexable ?? registered?.indexable ?? true;
  // Dual-gate: never emit `index: true` automatically while brand/legal placeholders are active
  const effectiveIndex = pageAllowsIndex && isSiteIndexingEnabled();
  const canonicalUrl = `${siteConfig.siteUrl}${options.path === "/" ? "" : options.path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: effectiveIndex
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {
          index: false,
          follow: true,
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brandName,
      locale: siteConfig.locale,
      type: options.type || "website",
      images: [
        {
          url: `${siteConfig.siteUrl}/images/og/default-og.svg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
      ...(options.modifiedTime ? { modifiedTime: options.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(siteConfig.social.twitterHandle
        ? { creator: siteConfig.social.twitterHandle }
        : {}),
    },
  };
}
