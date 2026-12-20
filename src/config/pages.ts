export type SearchIntent =
  | "informational"
  | "commercial"
  | "transactional"
  | "navigational";

export type PageStatus = "published" | "draft" | "needs_review";

export type PageTemplateType =
  | "homepage"
  | "comparison"
  | "pricing"
  | "devices"
  | "guide"
  | "blog"
  | "faq"
  | "legal"
  | "contact"
  | "about"
  | "hub";

export interface PageConfig {
  id: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  template: PageTemplateType;
  intent: SearchIntent;
  status: PageStatus;
  /** True for intended indexable pages; false for legal placeholder templates */
  indexable: boolean;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  lastModified: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  relatedPaths?: string[];
}

const BUILD_DATE = "2026-12-20";

/**
 * Core 13 Portal Pages (10 intended indexable + 3 noindex legal templates).
 * Combined with 3 Installation Guides, 6 Editorial Ratgeber Articles, and
 * 4 Focused Topic Hubs = EXACTLY 26 active web pages.
 */
export const CORE_PAGES: PageConfig[] = [
  {
    id: "home",
    path: "/",
    title: "IPTV Deutschland: Legales Internet-TV, Geräte & Ratgeber",
    description:
      "Unabhängiges Informations- und Technikportal für legales Internet-TV in Deutschland: Gerätekompatibilität, Router-Tipps, Fehlerbehebung und transparente Vergleichskriterien.",
    h1: "IPTV Deutschland: Legales Internet-TV, Technik & unabhängige Ratgeber",
    template: "homepage",
    intent: "informational",
    status: "published",
    indexable: true,
    priority: 1.0,
    changeFrequency: "weekly",
    lastModified: BUILD_DATE,
    primaryKeyword: "IPTV Deutschland",
    secondaryKeywords: ["Internet-TV Deutschland", "IPTV Probleme lösen", "Fernsehen über Internet"],
    relatedPaths: ["/vergleich", "/geraete", "/anleitungen", "/ratgeber"],
  },
  {
    id: "vergleich",
    path: "/vergleich",
    title: "IPTV Anbieter Vergleich — Kriterien & Struktur für Deutschland",
    description:
      "Vergleichen Sie legale Internet-TV-Angebote in Deutschland anhand transparenter Bewertungskriterien wie Bildqualität, Geräteunterstützung und Vertragsflexibilität.",
    h1: "IPTV Anbieter Vergleich: Transparente Kriterien für Deutschland",
    template: "comparison",
    intent: "commercial",
    status: "published",
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    lastModified: BUILD_DATE,
    primaryKeyword: "IPTV Anbieter Vergleich",
    secondaryKeywords: ["Internet-TV Anbieter", "OTT-TV Vergleich Deutschland"],
    relatedPaths: ["/preise", "/geraete", "/ratgeber/iptv-vs-ott-unterschiede"],
  },
  {
    id: "preise",
    path: "/preise",
    title: "IPTV Preise & Tarifmodelle in Deutschland verständlich erklärt",
    description:
      "Verstehen Sie gängige Tarifstrukturen, Laufzeiten, parallele Streams und Kostenfaktoren bei lizenzierten Internet-TV-Diensten in Deutschland.",
    h1: "IPTV Preise und Tarifmodelle transparent verstehen",
    template: "pricing",
    intent: "commercial",
    status: "published",
    indexable: true,
    priority: 0.85,
    changeFrequency: "weekly",
    lastModified: BUILD_DATE,
    primaryKeyword: "IPTV Preise und Tarifmodelle",
    secondaryKeywords: ["Internet-TV Kostenfaktoren", "TV-Streaming Laufzeiten"],
    relatedPaths: ["/vergleich", "/faq", "/kontakt"],
  },
  {
    id: "geraete",
    path: "/geraete",
    title: "IPTV Gerätekompatibilität: Smart-TVs, Streaming-Boxen & Apps",
    description:
      "Übersicht zu kompatiblen Endgeräten für legales Internet-TV: Samsung Tizen, LG webOS, Android TV, Apple TV, Fire TV, Smartphones, Webbrowser und Bandbreiten-Richtwerte.",
    h1: "IPTV Gerätekompatibilität & Systemanforderungen",
    template: "devices",
    intent: "informational",
    status: "published",
    indexable: true,
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: BUILD_DATE,
    primaryKeyword: "IPTV Gerätekompatibilität",
    secondaryKeywords: ["IPTV Smart TV", "IPTV Streaming Box", "Bandbreite Internet-TV"],
    relatedPaths: ["/hub/iptv-auf-smart-tvs", "/hub/iptv-auf-streaming-geraeten", "/anleitungen"],
  },
  {
    id: "anleitungen",
    path: "/anleitungen",
    title: "IPTV Installationsanleitungen für Smart-TV, Box & Heimnetz",
    description:
      "Schritt-für-Schritt-Anleitungen zur Einrichtung offizieller TV-Streaming-Apps auf Smart-TVs, Streaming-Sticks und zur Optimierung Ihres Heimnetzwerks.",
    h1: "IPTV Installations- und Einrichtungsanleitungen",
    template: "guide",
    intent: "informational",
    status: "published",
    indexable: true,
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: BUILD_DATE,
    primaryKeyword: "IPTV Installationsanleitungen",
    secondaryKeywords: ["Smart TV App einrichten", "Streaming-Box anschließen"],
    relatedPaths: ["/geraete", "/hub/iptv-probleme-loesen", "/hub/iptv-netzwerk-und-router"],
  },
  {
    id: "ratgeber",
    path: "/ratgeber",
    title: "Internet-TV Ratgeber & Grundlagenwissen für Deutschland",
    description:
      "Redaktionelle Ratgeber zu Internet-TV, Live-TV online, IPTV vs. OTT, Streaming-Hardware und dem Umstieg ohne Sat-Schüssel und Kabelanschluss.",
    h1: "Internet-TV Ratgeber & Hintergrundwissen",
    template: "blog",
    intent: "informational",
    status: "published",
    indexable: true,
    priority: 0.85,
    changeFrequency: "weekly",
    lastModified: BUILD_DATE,
    primaryKeyword: "Internet-TV Ratgeber Deutschland",
    secondaryKeywords: ["IPTV Wissen", "Fernsehen über Internet Ratgeber"],
    relatedPaths: ["/anleitungen", "/vergleich", "/geraete"],
  },
  {
    id: "faq",
    path: "/faq",
    title: "IPTV FAQ Deutschland — Häufige Fragen zu legalem Internet-TV",
    description:
      "Klare Antworten auf die wichtigsten Verbraucherfragen zu legalem IPTV in Deutschland, Internetgeschwindigkeit, Gerätewahl, Rechtslage und Datenschutz.",
    h1: "IPTV FAQ: Häufig gestellte Fragen zu legalem Internet-TV",
    template: "faq",
    intent: "informational",
    status: "published",
    indexable: true,
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: BUILD_DATE,
    primaryKeyword: "IPTV FAQ Deutschland",
    secondaryKeywords: ["Ist IPTV legal Deutschland", "Häufige Fragen Internet-TV"],
    relatedPaths: ["/vergleich", "/geraete", "/hub/iptv-probleme-loesen"],
  },
  {
    id: "ueber-uns",
    path: "/ueber-uns",
    title: "Über uns — Redaktionelle Grundsätze & unabhängige Methodik",
    description:
      "Erfahren Sie mehr über unseren Anspruch an transparente Verbraucherinformation, legale Streaming-Angebote und nachvollziehbare Bewertungskriterien.",
    h1: "Über unser Portal & unsere redaktionelle Methodik",
    template: "about",
    intent: "navigational",
    status: "published",
    indexable: true,
    priority: 0.55,
    changeFrequency: "monthly",
    lastModified: BUILD_DATE,
    primaryKeyword: "Über das Internet-TV Informationsportal",
    relatedPaths: ["/vergleich", "/kontakt", "/rechtliches"],
  },
  {
    id: "kontakt",
    path: "/kontakt",
    title: "Kontakt & Rückfragen zu Internet-TV, Geräten & Technik",
    description:
      "Nehmen Sie Kontakt mit unserer Redaktion auf bei Fragen zu Gerätekompatibilität, technischen Anleitungen oder allgemeinen Themen rund um Internet-TV.",
    h1: "Kontakt & redaktionelle Rückfragen",
    template: "contact",
    intent: "navigational",
    status: "published",
    indexable: true,
    priority: 0.55,
    changeFrequency: "monthly",
    lastModified: BUILD_DATE,
    primaryKeyword: "Kontakt Internet-TV Portal",
    relatedPaths: ["/faq", "/ueber-uns", "/rechtliches"],
  },
  {
    id: "rechtliches",
    path: "/rechtliches",
    title: "Rechtliche Informationen — Impressum, Datenschutz & Hinweise",
    description:
      "Zentrale Übersicht zu Impressum, Datenschutzerklärung, Nutzungsbedingungen und redaktionellen Transparenzhinweisen.",
    h1: "Rechtliche Informationen & Transparenz",
    template: "legal",
    intent: "navigational",
    status: "published",
    indexable: true,
    priority: 0.4,
    changeFrequency: "yearly",
    lastModified: BUILD_DATE,
    primaryKeyword: "Rechtliche Informationen Internet-TV",
    relatedPaths: ["/impressum", "/datenschutz", "/agb"],
  },
  {
    id: "impressum",
    path: "/impressum",
    title: "Impressum (Vorlage — Angaben vor Veröffentlichung ergänzen)",
    description:
      "Vorlage für gesetzliche Anbieterkennzeichnung gemäß § 5 DDG und § 18 Abs. 2 MStV mit konfigurierbaren Platzhaltern.",
    h1: "Impressum",
    template: "legal",
    intent: "navigational",
    status: "published",
    indexable: false,
    priority: 0.2,
    changeFrequency: "yearly",
    lastModified: BUILD_DATE,
    primaryKeyword: "Impressum Vorlage",
  },
  {
    id: "datenschutz",
    path: "/datenschutz",
    title: "Datenschutzerklärung (DSGVO-Vorlage)",
    description:
      "Strukturierte DSGVO-Vorlage für Datenschutzerklärung, Server-Logs, Kontaktformular und Betroffenenrechte.",
    h1: "Datenschutzerklärung",
    template: "legal",
    intent: "navigational",
    status: "published",
    indexable: false,
    priority: 0.2,
    changeFrequency: "yearly",
    lastModified: BUILD_DATE,
    primaryKeyword: "Datenschutzerklärung DSGVO Vorlage",
  },
  {
    id: "agb",
    path: "/agb",
    title: "Allgemeine Nutzungshinweise (Vorlage)",
    description:
      "Vorlage für allgemeine Nutzungshinweise, Haftungsausschluss für externe Links und Urheberrechtshinweise.",
    h1: "Allgemeine Nutzungshinweise",
    template: "legal",
    intent: "navigational",
    status: "published",
    indexable: false,
    priority: 0.2,
    changeFrequency: "yearly",
    lastModified: BUILD_DATE,
    primaryKeyword: "Allgemeine Nutzungshinweise Vorlage",
  },
];

export function getPageConfig(path: string): PageConfig | undefined {
  return CORE_PAGES.find((page) => page.path === path);
}

export function getPublishedPages(): PageConfig[] {
  return CORE_PAGES.filter((page) => page.status === "published" && page.indexable);
}
