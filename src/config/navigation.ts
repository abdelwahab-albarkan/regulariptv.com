export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Vergleich", href: "/vergleich", description: "Bewertungskriterien für legales Internet-TV" },
  { label: "Preise", href: "/preise", description: "Tarifstrukturen & Kostenfaktoren" },
  { label: "Geräte", href: "/geraete", description: "Smart-TVs, Streaming-Boxen & Bandbreite" },
  { label: "Anleitungen", href: "/anleitungen", description: "Einrichtung Schritt für Schritt" },
  { label: "Ratgeber", href: "/ratgeber", description: "Grundlagenwissen & Technik-Artikel" },
  { label: "FAQ", href: "/faq", description: "Häufige Fragen zu Internet-TV" },
];

export const FOOTER_COLUMNS: { title: string; links: NavItem[] }[] = [
  {
    title: "Themen-Hubs",
    links: [
      { label: "IPTV Probleme lösen", href: "/hub/iptv-probleme-loesen" },
      { label: "Netzwerk & Router optimieren", href: "/hub/iptv-netzwerk-und-router" },
      { label: "IPTV auf Smart TVs", href: "/hub/iptv-auf-smart-tvs" },
      { label: "Fire TV, Apple TV & Boxen", href: "/hub/iptv-auf-streaming-geraeten" },
    ],
  },
  {
    title: "Anleitungen & Ratgeber",
    links: [
      { label: "Smart-TV einrichten", href: "/anleitungen/smart-tv-einrichtung" },
      { label: "Streaming-Box anschließen", href: "/anleitungen/streaming-box-einrichtung" },
      { label: "Heimnetzwerk optimieren", href: "/anleitungen/heimnetzwerk-optimieren" },
      { label: "Internet-TV Grundlagen", href: "/ratgeber/internet-tv" },
      { label: "Fernsehen ohne Sat & Kabel", href: "/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel" },
      { label: "Alle Ratgeber ansehen", href: "/ratgeber" },
    ],
  },
  {
    title: "Portal & Orientierung",
    links: [
      { label: "Startseite", href: "/" },
      { label: "Anbietervergleich", href: "/vergleich" },
      { label: "Tarifmodelle & Preise", href: "/preise" },
      { label: "Gerätekompatibilität", href: "/geraete" },
      { label: "Installationsanleitungen", href: "/anleitungen" },
      { label: "Häufige Fragen (FAQ)", href: "/faq" },
    ],
  },
  {
    title: "Über uns & Rechtliches",
    links: [
      { label: "Über uns & Methodik", href: "/ueber-uns" },
      { label: "Kontakt & Rückfragen", href: "/kontakt" },
      { label: "Rechtliche Übersicht", href: "/rechtliches" },
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutzerklärung", href: "/datenschutz" },
      { label: "Allgemeine Nutzungshinweise", href: "/agb" },
    ],
  },
];
