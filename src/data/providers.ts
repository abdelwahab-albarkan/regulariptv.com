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

export type AccountCount = 1 | 2 | 3 | 4;

export interface PricingPlan {
  id: "3m" | "6m" | "12m";
  months: 3 | 6 | 12;
  name: string;
  badge?: string;
  subtitle: string;
  highlighted?: boolean;
  prices: Record<AccountCount, number>;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "3m",
    months: 3,
    name: "3 Monate",
    subtitle: "Flexibler Einstieg zum Ausprobieren",
    prices: {
      1: 39.99,
      2: 59.99,
      3: 79.99,
      4: 99.99,
    },
    features: [
      "HD, Full-HD & 4K/UHD-Unterstützung",
      "Smart-TV, Fire TV, Apple TV, Android & Mobil",
      "Persönliche Einrichtungs-Hilfe per WhatsApp",
      "Schnelle Aktivierung ohne komplizierte Verträge",
    ],
  },
  {
    id: "6m",
    months: 6,
    name: "6 Monate",
    badge: "Beliebte Mitte",
    subtitle: "Ausgewogene Laufzeit für Haushalte",
    prices: {
      1: 56.99,
      2: 84.99,
      3: 109.99,
      4: 134.99,
    },
    features: [
      "HD, Full-HD & 4K/UHD-Unterstützung",
      "Kompatibel mit allen gängigen TV- & Box-Systemen",
      "Heimnetz- & 50-Hz-Optimierung inklusive Support",
      "Attraktiver Vorteil gegenüber dem 3-Monats-Paket",
    ],
  },
  {
    id: "12m",
    months: 12,
    name: "12 Monate",
    badge: "Beste Wahl",
    subtitle: "Maximaler Preisvorteil pro Monat",
    highlighted: true,
    prices: {
      1: 79.99,
      2: 119.99,
      3: 149.99,
      4: 179.99,
    },
    features: [
      "HD, Full-HD & 4K/UHD-Unterstützung",
      "Volle Multi-Geräte-Kompatibilität (1–4 Accounts)",
      "Priorisierter WhatsApp- & E-Mail-Support",
      "Günstigster effektiver Monatspreis aller Pakete",
    ],
  },
];
