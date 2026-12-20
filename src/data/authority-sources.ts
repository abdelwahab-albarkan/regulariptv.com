export interface AuthoritySource {
  id: string;
  organization: string;
  title: string;
  url: string;
  category: "Verbraucherschutz" | "Regulierung" | "Empfangsstandard" | "Hersteller-Doku";
  summary: string;
  verifiedDate: string;
}

/**
 * Verified official German institutional, regulatory, and manufacturer primary
 * sources. Used across editorial guides, hubs, and interactive tools to ground
 * factual claims transparently without fabricating citations.
 */
export const AUTHORITY_SOURCES: Record<string, AuthoritySource> = {
  verbraucherzentrale_nebenkosten: {
    id: "verbraucherzentrale_nebenkosten",
    organization: "Verbraucherzentrale",
    title: "Abschaffung des Nebenkostenprivilegs beim Kabel-TV",
    url: "https://www.verbraucherzentrale.de/wissen/digitale-welt/fernsehen/nebenkostenprivileg-das-bedeutet-die-abschaffung-fuer-ihr-kabeltv-53330",
    category: "Verbraucherschutz",
    summary:
      "Rechtslage seit dem 1. Juli 2024 nach TKG-Novelle, Fortführung von Kabel-Internet über Filterdose und Hinweise zu Haustürgeschäften.",
    verifiedDate: "2026-12-20",
  },
  bnetza_breitbandmessung: {
    id: "bnetza_breitbandmessung",
    organization: "Bundesnetzagentur",
    title: "Offizielle Breitbandmessung & Nachweisverfahren",
    url: "https://www.breitbandmessung.de/",
    category: "Regulierung",
    summary:
      "Kostenlose, anbieterunabhängige Messung der tatsächlichen Festnetz- und Mobilfunk-Datenrate inklusive offiziellem Nachweisverfahren bei erheblicher Minderleistung.",
    verifiedDate: "2026-12-20",
  },
  bnetza_portal: {
    id: "bnetza_portal",
    organization: "Bundesnetzagentur",
    title: "Verbraucherportal Telekommunikation & Breitbandversorgung",
    url: "https://www.bundesnetzagentur.de/",
    category: "Regulierung",
    summary:
      "Regulatorische Informationen zu Internet- und TV-Verträgen, Kündigungsfristen nach TKG sowie dem Breitbandatlas im Gigabit-Grundbuch.",
    verifiedDate: "2026-12-20",
  },
  dvbt2hd_check: {
    id: "dvbt2hd_check",
    organization: "DVB-T2 HD Deutschland",
    title: "Offizieller PLZ-Empfangscheck & HEVC/H.265-Standard",
    url: "https://www.dvb-t2hd.de/empfangscheck",
    category: "Empfangsstandard",
    summary:
      "Standortgenaue Prüfung der terrestrischen TV-Verfügbarkeit (Zimmer-, Außen- oder Dachantenne) und Informationen zum deutschen HEVC/H.265-Empfangsstandard.",
    verifiedDate: "2026-12-20",
  },
  evz_portabilitaet: {
    id: "evz_portabilitaet",
    organization: "Europäisches Verbraucherzentrum (EVZ Deutschland)",
    title: "Verbraucherrechte & EU-Portabilität bei digitalen Diensten",
    url: "https://www.evz.de/",
    category: "Verbraucherschutz",
    summary:
      "Hinweise zur grenzüberschreitenden Nutzung kostenpflichtiger Streaming-Abos bei vorübergehenden Aufenthalten im EU-Ausland ohne Aufpreis.",
    verifiedDate: "2026-12-20",
  },
  rundfunkbeitrag: {
    id: "rundfunkbeitrag",
    organization: "ARD ZDF Deutschlandradio Beitragsservice",
    title: "Informationen zum gesetzlichen Rundfunkbeitrag pro Wohnung",
    url: "https://www.rundfunkbeitrag.de/",
    category: "Regulierung",
    summary:
      "Offizielle Auskunft darüber, dass der Rundfunkbeitrag wohnungsbezogen erhoben wird — unabhängig von Kabel, Satellit, Antenne oder Internet-TV.",
    verifiedDate: "2026-12-20",
  },
  avm_fritz: {
    id: "avm_fritz",
    organization: "AVM / FRITZ! Wissensdatenbank",
    title: "FRITZ!Box-Hilfe: WLAN für Live-TV optimieren & IGMP-Multicast",
    url: "https://fritz.com/",
    category: "Hersteller-Doku",
    summary:
      "Herstellerdokumentation zu Live-TV-WLAN-Optimierung, 5-GHz-Mesh und Diagnose von IGMPv3-Multicast-Störungen im Heimnetz.",
    verifiedDate: "2026-12-20",
  },
  apple_support: {
    id: "apple_support",
    organization: "Apple Support (Deutschland)",
    title: "Apple TV 4K: Bildrate & Dynamikbereich „An Inhalt anpassen“",
    url: "https://support.apple.com/de-de",
    category: "Hersteller-Doku",
    summary:
      "Offizielle Dokumentation zur automatischen Anpassung von 50/60/25/24-fps-Signalen sowie zur Prüfung nicht verifizierter TV-Formate.",
    verifiedDate: "2026-12-20",
  },
};

export type AuthoritySourceId = keyof typeof AUTHORITY_SOURCES;

export function getAuthoritySources(ids: AuthoritySourceId[]): AuthoritySource[] {
  return ids
    .map((id) => AUTHORITY_SOURCES[id])
    .filter((s): s is AuthoritySource => Boolean(s));
}
