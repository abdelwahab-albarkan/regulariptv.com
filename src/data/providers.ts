export type ProviderFeatureKey =
  | "liveTv"
  | "mediathek"
  | "uhdSupport"
  | "cloudRecording"
  | "monthlyCancel";

export interface ProviderComparisonEntry {
  id: string;
  /** Placeholder name until verified provider entries & affiliate/editorial data are supplied */
  name: string;
  category: string;
  statusLabel: string;
  priceDisplay: string;
  contractTerm: string;
  simultaneousStreams: string;
  supportedDevices: string[];
  features: Record<ProviderFeatureKey, boolean>;
  notes: string;
}

/**
 * Configurable Provider Comparison Framework.
 * IMPORTANT: No unverified channel counts, pricing guarantees, or partner
 * claims are fabricated here. Replace entries with verified German provider
 * data in Phase 2.
 */
export const PROVIDER_COMPARISON_ENTRIES: ProviderComparisonEntry[] = [
  {
    id: "slot-flex-ott",
    name: "Tarifkategorie A — Flexibles OTT-TV",
    category: "Unabhängig vom Internetanbieter",
    statusLabel: "Konfigurierbarer Vergleichs-Slot",
    priceDisplay: "Nach Verifizierung",
    contractTerm: "Monatlich kündbar (typisch)",
    simultaneousStreams: "Konfigurierbar (z. B. 2–4)",
    supportedDevices: ["Smart-TV", "Apple TV", "Fire TV", "iOS / Android", "Web"],
    features: {
      liveTv: true,
      mediathek: true,
      uhdSupport: false,
      cloudRecording: true,
      monthlyCancel: true,
    },
    notes:
      "Beispielstruktur für anbieterunabhängige, lizenzierte Live-TV-Streaming-Dienste. Konkrete Anbieter- und Tarifdaten folgen nach Verifizierung.",
  },
  {
    id: "slot-bundle-iptv",
    name: "Tarifkategorie B — Kombipaket (Internet + TV)",
    category: "Anbietergebundenes IPTV",
    statusLabel: "Konfigurierbarer Vergleichs-Slot",
    priceDisplay: "Nach Verifizierung",
    contractTerm: "Laufzeitabhängig (oft 12–24 Mon.)",
    simultaneousStreams: "Konfigurierbar",
    supportedDevices: ["Receiver / TV-Box", "Smart-TV", "Mobile App"],
    features: {
      liveTv: true,
      mediathek: true,
      uhdSupport: true,
      cloudRecording: true,
      monthlyCancel: false,
    },
    notes:
      "Beispielstruktur für klassisches IPTV im Paket mit DSL-, Kabel- oder Glasfaseranschluss. Exakte Konditionen werden erst nach Quellenprüfung eingetragen.",
  },
  {
    id: "slot-free-public",
    name: "Tarifkategorie C — Öffentlich-rechtliche & werbefinanzierte Angebote",
    category: "Basis- & Mediathek-Streaming",
    statusLabel: "Konfigurierbarer Vergleichs-Slot",
    priceDisplay: "Rundfunkbeitrag / kostenfrei",
    contractTerm: "Ohne Zusatzvertrag",
    simultaneousStreams: "Mehrere Geräte",
    supportedDevices: ["Smart-TV", "Streaming-Box", "iOS / Android", "Web"],
    features: {
      liveTv: true,
      mediathek: true,
      uhdSupport: false,
      cloudRecording: false,
      monthlyCancel: true,
    },
    notes:
      "Abdeckung legaler Basis-Livestreams und Mediatheken ohne zusätzliches Pay-TV-Abonnement.",
  },
];

export interface PricingTierTemplate {
  id: string;
  name: string;
  subtitle: string;
  monthlyLabel: string;
  yearlyLabel: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
  disclaimer: string;
}

export const PRICING_TIER_TEMPLATES: PricingTierTemplate[] = [
  {
    id: "basis",
    name: "Basis-Orientierung",
    subtitle: "Für Einsteiger und Zweitgeräte",
    monthlyLabel: "Tarifdaten folgen",
    yearlyLabel: "Tarifdaten folgen",
    ctaLabel: "Kriterien vergleichen",
    ctaHref: "/vergleich",
    features: [
      "Überblick über legale Grundversorgung & Mediatheken",
      "Checkliste für vorhandene Smart-TV-Apps",
      "Bandbreiten-Orientierung für SD/HD-Streams",
      "Keine langfristige Vertragsbindung erforderlich",
    ],
    disclaimer: "Strukturvorlage — verbindliche Preise erst nach Anbieter-Verifizierung.",
  },
  {
    id: "komfort",
    name: "Komfort-Streaming",
    subtitle: "Typische Haushalts-Anforderungen",
    monthlyLabel: "Tarifdaten folgen",
    yearlyLabel: "Tarifdaten folgen",
    highlighted: true,
    ctaLabel: "Anbieterstruktur ansehen",
    ctaHref: "/vergleich",
    features: [
      "Vergleich von HD-Optionen und parallelen Streams",
      "Übersicht zu Cloud-Aufnahme & Restart-Funktionen",
      "Geräte-Check für Wohnzimmer & mobile Nutzung",
      "Transparenter Fokus auf monatliche Kündbarkeit",
    ],
    disclaimer: "Strukturvorlage — keine unbestätigten Preis- oder Leistungsversprechen.",
  },
  {
    id: "familie",
    name: "Multi-Screen & UHD",
    subtitle: "Für mehrere parallele Nutzer im Haushalt",
    monthlyLabel: "Tarifdaten folgen",
    yearlyLabel: "Tarifdaten folgen",
    ctaLabel: "Beratung anfragen",
    ctaHref: "/kontakt",
    features: [
      "Planung für mehrere gleichzeitige HD-/UHD-Streams",
      "Heimnetzwerk- und Router-Empfehlungen",
      "Überblick zu offiziellen Familien- & Zusatzpaketen",
      "Hardware-Kompatibilitätsprüfung vorab",
    ],
    disclaimer: "Strukturvorlage — exakte Konditionen werden nach Datenprüfung gepflegt.",
  },
];
