import type { FaqItem } from "@/lib/seo/json-ld";
import type { LandingSectionBlock } from "@/components/templates/SeoLandingTemplate";

export interface TopicHubDefinition {
  slug: string;
  url: string;
  name: string;
  shortLabel: string;
  imageUrl: string;
  primaryFocusKeyword: string;
  secondaryKeywords: string[];
  semanticVariations: string[];
  searchIntent: "informational" | "commercial";
  relatedEntities: string[];
  title: string;
  h1: string;
  description: string;
  intro: string;
  keyTakeaways: string[];
  sections: LandingSectionBlock[];
  faqs: FaqItem[];
  relatedPaths: string[];
  relatedHubSlugs: string[];
  lastModified: string;
}

/**
 * 4 Focused, Deep, Non-Overlapping German Topic Hubs.
 * Every hub delivers standalone, original technical value without relying on
 * thin auto-generated child pages.
 */
export const TOPIC_HUBS: TopicHubDefinition[] = [
  {
    slug: "iptv-probleme-loesen",
    url: "/hub/iptv-probleme-loesen",
    name: "IPTV Probleme lösen",
    shortLabel: "Fehlerbehebung",
    imageUrl: "/images/hero/no-buffering.webp",
    primaryFocusKeyword: "IPTV Probleme lösen",
    secondaryKeywords: [
      "IPTV ruckelt beheben",
      "IPTV Buffering Ursachen",
      "IPTV Ton asynchron",
      "IPTV EPG funktioniert nicht",
    ],
    semanticVariations: [
      "Streaming-Störungen beim Live-TV",
      "Bild friert ein Internet-TV",
      "Fehlerdiagnose Smart-TV-Apps",
    ],
    searchIntent: "informational",
    relatedEntities: [
      "Buffering",
      "HDCP",
      "Lip-Sync",
      "PCM Stereo",
      "EPG",
      "50 Hz",
      "5-GHz-WLAN",
    ],
    title: "IPTV Probleme lösen: Ruckeln, Bild, Ton & EPG Schritt für Schritt",
    h1: "IPTV Probleme lösen: Systematische Fehlerdiagnose für Deutschland",
    description:
      "Praxisleitfaden für typische IPTV-Störungen in Deutschland: Ruckeln und Buffering, eingefrorenes Bild, schwarzer Bildschirm, asynchroner Ton und fehlender EPG.",
    intro:
      "Stockende Live-Übertragungen, plötzlich eingefrorene Bilder, versetzter Ton oder ein leerer Programmführer lassen sich in den allermeisten Haushalten gezielt eingrenzen. Dieser Leitfaden strukturiert die häufigsten Fehlerbilder nach Ursache und praxisbewährter Lösung.",
    keyTakeaways: [
      "Live-TV nutzt deutlich kleinere Puffer als Mediatheken und reagiert deshalb empfindlicher auf lokale WLAN-Schwankungen.",
      "Ein kurzer Gegentest per LAN-Kabel trennt Heimnetz-Probleme sofort von App- oder Gerätefehlern.",
      "Tonausfälle und Lip-Sync-Versatz lassen sich häufig durch Umschalten auf PCM/Stereo und 50-Hz-Bildausgabe beheben.",
    ],
    sections: [
      {
        heading: "1. Ruckeln, Buffering und kurze Aussetzer eingrenzen",
        body: [
          "Wiederkehrende Ladekreise entstehen im Alltag selten durch die vertragliche Gesamtgeschwindigkeit allein, sondern durch Schwankungen zwischen Router und Fernseher. Überlastete 2,4-GHz-Funkkanäle in Mehrfamilienhäusern oder parallele Downloads im Haushalt bremsen den Stream genau dann aus, wenn der kleine Live-Puffer leerläuft.",
        ],
        bullets: [
          "Tatsächliche Datenrate direkt am TV-Standort messen (Richtwert: mindestens 10–15 Mbit/s stabil für HD, 25–40 Mbit/s für UHD/4K).",
          "Fernseher oder Streaming-Box ins 5-GHz-WLAN wechseln oder per direktem LAN-Kabel verbinden.",
          "App-Cache leeren, offizielle Store-Updates installieren und Gerät vollständig neu starten.",
        ],
      },
      {
        heading: "2. Eingefrorenes Bild, schwarzer Bildschirm und unscharfe Auflösung",
        body: [
          "Bleibt das Bild beim Senderwechsel schwarz, liegt oft ein Kopierschutz-Handshake-Fehler (HDCP) zwischen HDMI-Streaming-Box, Soundbar und Fernseher vor. Wirkt das Bild dagegen unscharf oder verpixelt, reduziert die adaptive Bitrate der App die Qualität wegen schwankender Bandbreite.",
        ],
        bullets: [
          "High-Speed-HDMI-Kabel prüfen, testweise direkt am Fernseher anschließen und anderen HDMI-Eingang testen.",
          "An externen Streaming-Boxen die Bildwiederholrate für deutsches Live-TV auf 50 Hz einstellen, um Bewegungsruckeln zu vermeiden.",
          "In der offiziellen TV-App die maximale Streaming-Qualität statt eines automatischen Datensparmodus wählen.",
        ],
      },
      {
        heading: "3. Asynchroner Ton (Lip-Sync) und fehlender Ton bei einzelnen Sendern",
        body: [
          "Laufen Bild und Sprache auseinander, entsteht der Versatz meist zwischen Bildverarbeitung des Fernsehers und externer Soundbar oder Bluetooth-Kopfhörern. Fehlt der Ton nur auf bestimmten Programmen, unterstützt das Ausgabegerät häufig das gewählte Mehrkanal-Format (z. B. Dolby Digital Plus) nicht direkt.",
        ],
        bullets: [
          "Tonausgabe in den Geräte- oder App-Einstellungen testweise von Surround/Auto auf Stereo (PCM) umstellen.",
          "Soundbar bevorzugt über HDMI-ARC/eARC statt über Bluetooth anbinden und Lip-Sync im TV-Menü feinjustieren.",
        ],
      },
      {
        heading: "4. EPG lädt nicht, falsche Uhrzeiten und App-Abstürze",
        body: [
          "Zeigt der elektronische Programmführer (EPG) verschobene Startzeiten an, stimmt fast immer die Systemzeit oder Zeitzone des Geräts nicht. Schließt sich eine TV-App unerwartet, sind häufig volle Gerätespeicher oder beschädigte Cache-Dateien nach einem Update die Ursache.",
        ],
        bullets: [
          "Automatische Zeitzonen-Synchronisation (Berlin / MEZ bzw. MESZ) im Betriebssystem aktivieren.",
          "Mindestens 1 bis 2 GB freien internen Speicher auf Smart-TV oder Streaming-Stick vorhalten.",
          "App bei wiederholten Abstürzen sauber deinstallieren und frisch aus dem offiziellen Hersteller-Store laden.",
        ],
      },
    ],
    faqs: [
      {
        question: "Warum ruckelt Live-TV abends zur Primetime häufiger als tagsüber?",
        answer:
          "Zwischen 20:00 und 22:00 Uhr sind sowohl benachbarte WLAN-Kanäle in Mehrfamilienhäusern als auch geteilte Internetsegmente stärker ausgelastet. Ein Wechsel auf 5-GHz-WLAN oder ein LAN-Kabel stabilisiert die Verbindung spürbar.",
      },
      {
        question: "Hilft eine Neuinstallation der TV-App bei wiederkehrenden Standbildern?",
        answer:
          "Ja, besonders nach größeren Firmware- oder App-Updates behebt das Löschen des Caches bzw. eine Neuinstallation aus dem offiziellen App-Store beschädigte Zwischenspeicher.",
      },
    ],
    relatedPaths: [
      "/anleitungen/heimnetzwerk-optimieren",
      "/geraete",
      "/faq",
    ],
    relatedHubSlugs: ["iptv-netzwerk-und-router", "iptv-auf-smart-tvs", "iptv-auf-streaming-geraeten"],
    lastModified: "2026-12-20",
  },
  {
    slug: "iptv-netzwerk-und-router",
    url: "/hub/iptv-netzwerk-und-router",
    name: "IPTV Netzwerk und Router",
    shortLabel: "Netzwerk & Router",
    imageUrl: "/images/guides/guide-network.webp",
    primaryFocusKeyword: "IPTV Netzwerk und Router optimieren",
    secondaryKeywords: [
      "FRITZ!Box Live TV einstellen",
      "Telekom Speedport WLAN Fernsehen",
      "5-GHz-WLAN für Internet-TV",
      "Bandbreite für Streaming berechnen",
    ],
    semanticVariations: [
      "Heimnetzwerk für Live-TV",
      "Mesh-WLAN Wohnzimmer Fernseher",
      "LAN vs WLAN beim Streaming",
    ],
    searchIntent: "informational",
    relatedEntities: [
      "FRITZ!Box",
      "Telekom Speedport",
      "Vodafone Station",
      "DSL",
      "Kabel-Internet",
      "Glasfaser",
      "Mesh-WLAN",
    ],
    title: "IPTV Netzwerk & Router optimieren: FRITZ!Box, WLAN, LAN & Bandbreite",
    h1: "IPTV Netzwerk und Router: Heimnetz für ruckelfreies Live-TV einrichten",
    description:
      "Technische Grundlagen für stabiles Internet-TV im deutschen Heimnetz: FRITZ!Box, Speedport, Vodafone Station, 5-GHz-WLAN, LAN-Kabel, Mesh und Bandbreitenplanung.",
    intro:
      "Ein zuverlässiges Heimnetzwerk ist das Fundament für störungsfreies Internet-TV. Selbst ein schneller Glasfaser- oder Kabelanschluss hilft wenig, wenn zwischen Router und Wohnzimmer-Fernseher Funkstörungen oder ungünstige Router-Einstellungen ausbremsen.",
    keyTakeaways: [
      "Ein direktes Cat-6-Ethernet-Kabel (LAN) bleibt die stabilste Verbindung für den Hauptfernseher.",
      "Im WLAN ist das 5-GHz-Band in deutschen Mehrfamilienhäusern deutlich störungsärmer als 2,4 GHz.",
      "Planen Sie die Gesamtbandbreite realistisch für parallele Streams, Homeoffice und Downloads.",
    ],
    sections: [
      {
        heading: "1. LAN-Kabel, 5-GHz-WLAN und Mesh im Vergleich",
        body: [
          "Während das 2,4-GHz-Band zwar durch dickere Wände dringt, teilen sich dort in Wohnanlagen oft Dutzende Nachbarnetze dieselben Kanäle. Das 5-GHz-Frequenzband bietet deutlich mehr freie Kanäle und stabilere Latenzen für Echtzeit-Streaming.",
          "Befindet sich der Router im Flur oder Arbeitszimmer und ist keine Kabelverlegung möglich, liefert ein sauber positionierter Mesh-Repeater auf halber Strecke spürbar bessere Ergebnisse als ein einzelner schwacher WLAN-Link.",
        ],
        bullets: [
          "Router frei und leicht erhöht aufstellen — nicht in geschlossenen Schränken oder hinter Metallflächen.",
          "Powerline-Adapter (dLAN) nur als Notlösung testen, da Stromnetz-Störungen Paketverluste verursachen können.",
        ],
      },
      {
        heading: "2. Wichtige Einstellungen an FRITZ!Box, Speedport & Vodafone Station",
        body: [
          "Moderne deutsche Router bringen bereits spezifische Werkzeuge für stabiles Live-TV mit. Laut offizieller FRITZ!-Dokumentation (AVM) spielen neben dem 5-GHz-Band vor allem Multicast-/IGMP-Einstellungen eine zentrale Rolle bei klassischem IPTV.",
        ],
        bullets: [
          "FRITZ!Box Live-TV-Option: Unter fritz.box → WLAN → Funkkanal → Weitere Einstellungen die Option „WLAN-Übertragung für Live TV optimieren“ aktivieren.",
          "IGMP-Multicast prüfen: In der FRITZ!Box unter System → Ereignisse → System auf Hinweise wie „IGMPv3 multicast router ignored“ achten — ungeeignete Drittanbieter-Switches oder Repeater können IGMP-Pakete stören.",
          "Firmware regelmäßig aktualisieren und dem Wohnzimmer-TV oder der Streaming-Box bei Bedarf eine feste lokale IP-Adresse zuweisen.",
          "Echtzeit-Priorisierung im Router nutzen, damit große Downloads oder Cloud-Backups den Live-Stream abends nicht ausbremsen.",
        ],
      },
      {
        heading: "3. Realistische Bandbreitenplanung & Messung nach Bundesnetzagentur",
        body: [
          "Rechnen Sie nicht nur mit einem einzelnen Stream, sondern mit der typischen Abendauslastung im Haushalt. Um zu prüfen, ob Ihr Anschluss die gebuchte Leistung tatsächlich liefert, stellt die Bundesnetzagentur unter breitbandmessung.de ein kostenloses, anbieterunabhängiges Messwerkzeug bereit.",
          "Weicht die tatsächliche Festnetz-Geschwindigkeit dauerhaft und erheblich vom Vertrag ab, ermöglicht die Desktop-App der Breitbandmessung ein offizielles Nachweisverfahren, auf dessen Grundlage nach TKG unter bestimmten Voraussetzungen eine Minderung oder Sonderkündigung geprüft werden kann.",
        ],
        bullets: [
          "1 HD-Stream (Einzelhaushalt): Stabile Leitung mit 16–25 Mbit/s als komfortable Basis.",
          "2 bis 3 parallele HD-Streams (Familie/WG): Mindestens 50 Mbit/s für sichere Reserven.",
          "UHD/4K-Streaming plus Homeoffice & Updates: 100 Mbit/s oder Glasfaser sorgen für dauerhafte Ruhe.",
        ],
      },
    ],
    faqs: [
      {
        question: "Wie erkenne ich, ob mein Router oder mein Internetanbieter Aussetzer verursacht?",
        answer:
          "Öffnen Sie das Ereignisprotokoll Ihres Routers. Werden dort DSL- oder Kabel-Neusynchronisationen gemeldet, liegt die Ursache an der Leitung. Bleibt der Router durchgehend online, liegt der Engpass im lokalen WLAN oder am Endgerät.",
      },
      {
        question: "Verschlechtert ein ungünstig platzierter WLAN-Repeater Live-TV?",
        answer:
          "Ja. Steht ein Repeater direkt neben dem Fernseher in einer Funk-Totzone, verstärkt er nur ein bereits schwaches Signal. Platzieren Sie ihn immer auf halbem Weg zwischen Router und TV.",
      },
    ],
    relatedPaths: [
      "/anleitungen/heimnetzwerk-optimieren",
      "/ratgeber/live-tv-ueber-internet",
      "/geraete",
    ],
    relatedHubSlugs: ["iptv-probleme-loesen", "iptv-auf-smart-tvs", "iptv-auf-streaming-geraeten"],
    lastModified: "2026-12-20",
  },
  {
    slug: "iptv-auf-smart-tvs",
    url: "/hub/iptv-auf-smart-tvs",
    name: "IPTV auf Smart TVs",
    shortLabel: "Smart-TVs",
    imageUrl: "/images/devices/smart-tv.webp",
    primaryFocusKeyword: "IPTV auf Smart TVs einrichten",
    secondaryKeywords: [
      "Samsung Smart TV Internet-TV",
      "LG webOS TV Apps",
      "Android TV Google TV Fernsehen",
      "Smart TV ohne Kabelanschluss",
    ],
    semanticVariations: [
      "offizielle Smart-TV-Apps Deutschland",
      "Fernsehen über Internet am Fernseher",
      "Tizen webOS Streaming-Vergleich",
    ],
    searchIntent: "informational",
    relatedEntities: [
      "Samsung Tizen",
      "LG webOS",
      "Android TV",
      "Google TV",
      "Sony",
      "Philips",
      "Hisense VIDAA",
    ],
    title: "IPTV auf Smart TVs: Samsung Tizen, LG webOS, Sony & Android TV",
    h1: "IPTV auf Smart TVs: Offizielle Apps, Kompatibilität & Einrichtung",
    description:
      "Alles zu legalem Internet-TV auf Samsung (Tizen), LG (webOS), Sony, Philips, Hisense und Android TV: offizielle App-Stores, Update-Pflege und Praxistipps.",
    intro:
      "Aktuelle Smart-TVs benötigen für legales Fernsehen über das Internet keine zusätzliche Set-Top-Box. Entscheidend ist jedoch das jeweilige TV-Betriebssystem, die App-Verfügbarkeit im offiziellen Hersteller-Store und die langfristige Update-Pflege.",
    keyTakeaways: [
      "Samsung Tizen, LG webOS und Google TV / Android TV decken die meisten offiziellen deutschen TV-Apps direkt ab.",
      "Installieren Sie TV-Apps ausschließlich über die regulären Hersteller-Stores — nie aus unbekannten Quellen.",
      "Reagiert ein älterer Fernseher träge oder fehlen Updates, ist eine externe HDMI-Streaming-Box oft die bessere Lösung.",
    ],
    sections: [
      {
        heading: "1. Die wichtigsten Smart-TV-Plattformen in Deutschland",
        body: [
          "Nicht jeder Smart-TV bietet denselben App-Umfang. Vor der Wahl eines lizenzierten TV-Streaming-Dienstes lohnt ein kurzer Blick auf das eigene TV-Betriebssystem und das Modelljahr:",
        ],
        bullets: [
          "Samsung Smart-TV (Tizen): Große Auswahl offizieller deutscher TV- und Mediathek-Apps über Samsung Apps.",
          "LG Smart-TV (webOS): Übersichtlich bedienbar über die Magic Remote; Apps werden über den LG Content Store bezogen.",
          "Sony, Philips & TCL (Google TV / Android TV): Direkter Zugriff auf den Google Play Store mit breiter App-Abdeckung.",
          "Hisense (VIDAA) & Panasonic: Solide Basisausstattung; vorab prüfen, ob die gewünschte Anbieter-App offiziell verfügbar ist.",
        ],
      },
      {
        heading: "2. Einrichtung und optimale Bild- & Tonkonfiguration",
        body: [
          "Nach der Installation aus dem Hersteller-Store koppeln die meisten offiziellen TV-Apps das Konto bequem per QR-Code über das Smartphone. Anschließend sollten Sie Bild- und Tonoptionen einmal sauber abstimmen.",
        ],
        bullets: [
          "Firmware des Fernsehers aktuell halten, um DRM- und Stabilitätsfehler zu vermeiden.",
          "Bei angeschlossener Soundbar HDMI-ARC/eARC nutzen und bei Tonproblemen auf PCM testen.",
          "Für maximale Stabilität den Fernseher bevorzugt per LAN-Kabel oder 5-GHz-WLAN verbinden.",
        ],
      },
      {
        heading: "3. Wann sich ein externes Streaming-Gerät lohnt",
        body: [
          "Bei Fernsehern, die älter als fünf bis sechs Jahre sind, endet oft die App-Pflege der Hersteller oder die Menüs reagieren verzögert. Über einen freien HDMI-Eingang lässt sich jedes ältere Gerät kostengünstig mit einer modernen Streaming-Box aufrüsten.",
        ],
      },
    ],
    faqs: [
      {
        question: "Kann ich auf jedem Smart-TV ohne Kabelanschluss fernsehen?",
        answer:
          "Ja, sofern eine stabile Internetverbindung vorhanden ist und offizielle TV- oder Mediathek-Apps im Store Ihres Fernsehers verfügbar sind. Fehlen Apps auf älteren Modellen, hilft eine HDMI-Streaming-Box.",
      },
      {
        question: "Warum ist die Fernbedienungs-Steuerung auf manchen älteren Smart-TVs träge?",
        answer:
          "Ältere TV-Geräte besitzen oft begrenzten Arbeitsspeicher und schwächere Prozessoren. Das Schließen ungenutzter Apps hilft kurzfristig; langfristig bieten dedizierte Streaming-Boxen deutlich flüssigere Menüs.",
      },
    ],
    relatedPaths: [
      "/anleitungen/smart-tv-einrichtung",
      "/ratgeber/kaufberatung-streaming-hardware",
      "/geraete",
    ],
    relatedHubSlugs: ["iptv-auf-streaming-geraeten", "iptv-probleme-loesen", "iptv-netzwerk-und-router"],
    lastModified: "2026-12-20",
  },
  {
    slug: "iptv-auf-streaming-geraeten",
    url: "/hub/iptv-auf-streaming-geraeten",
    name: "IPTV auf Streaming-Geräten",
    shortLabel: "Fire TV, Apple TV & Boxen",
    imageUrl: "/images/devices/streaming-box.webp",
    primaryFocusKeyword: "IPTV auf Fire TV Stick und Apple TV",
    secondaryKeywords: [
      "Streaming Box für Internet-TV",
      "Apple TV 4K Live TV",
      "Fire TV Stick 50 Hz einstellen",
      "Google TV Streamer Chromecast",
    ],
    semanticVariations: [
      "HDMI Streaming-Sticks im Vergleich",
      "älteren Fernseher für Internet-TV nachrüsten",
      "tvOS Fire OS Android TV Boxen",
    ],
    searchIntent: "informational",
    relatedEntities: [
      "Amazon Fire TV Stick",
      "Apple TV 4K",
      "Google TV Streamer",
      "Chromecast",
      "HDMI-CEC",
      "50 Hz",
      "AirPlay",
    ],
    title: "IPTV auf Fire TV Stick, Apple TV & Android TV Boxen: Ratgeber DE",
    h1: "IPTV auf Fire TV Stick, Apple TV & Streaming-Boxen optimal nutzen",
    description:
      "Praxisratgeber für externe HDMI-Streaming-Geräte in Deutschland: Fire TV Stick, Apple TV 4K, Google TV und Android TV Boxen richtig anschließen und auf 50 Hz einstellen.",
    intro:
      "Externe Streaming-Sticks und TV-Boxen verwandeln jeden Fernseher mit HDMI-Eingang in ein schnelles, modernes Internet-TV-Gerät. Sie punkten durch lange Software-Updates, flüssige Menüs und hohe App-Kompatibilität.",
    keyTakeaways: [
      "Betreiben Sie Streaming-Sticks stets über das mitgelieferte Netzteil statt über den TV-USB-Port.",
      "Stellen Sie die Bildausgabe für deutsches Fernsehen auf 50 Hz bzw. automatische Bildraten-Anpassung ein.",
      "Aktivieren Sie HDMI-CEC, um Fernseher und Streaming-Box bequem mit einer Fernbedienung zu steuern.",
    ],
    sections: [
      {
        heading: "1. Die wichtigsten Plattformen für deutsche Haushalte im Überblick",
        body: [
          "Alle großen Streaming-Ökosysteme bieten über ihre offiziellen Stores Zugang zu lizenzierten deutschen TV- und Mediathek-Apps:",
        ],
        bullets: [
          "Amazon Fire TV Stick (Fire OS): Kompakt, weit verbreitet und über den Amazon Appstore einfach einzurichten.",
          "Apple TV 4K (tvOS): Sehr schnelle Bedienung, präzise automatische Bildraten-Anpassung und nahtlose AirPlay-Integration.",
          "Google TV / Android TV Boxen & Chromecast: Offene App-Vielfalt im Google Play Store und komfortables Google Cast vom Smartphone.",
        ],
      },
      {
        heading: "2. Häufige Praxis-Fehler bei HDMI-Sticks vermeiden (inkl. 50-Hz-Abgleich)",
        body: [
          "Viele Startprobleme bei Streaming-Sticks lassen sich direkt beim Anschließen ausschließen. Ein besonders häufig übersehener Punkt in Deutschland ist die Bildwiederholrate: Deutsches Fernsehen arbeitet im 50-Hz-Raster (25/50 fps), während viele Streaming-Geräte ab Werk auf 60 Hz eingestellt sind.",
        ],
        bullets: [
          "Stromversorgung: Der USB-Anschluss am Fernseher liefert oft zu wenig Strom — nutzen Sie immer das Original-Netzteil.",
          "WLAN-Empfang: Direkt hinter dem Metallchassis des Fernsehers ist das WLAN-Signal schwächer; eine kurze HDMI-Verlängerung verbessert den Empfang deutlich.",
          "Apple TV 4K (laut offizieller Apple-Dokumentation): Unter Einstellungen → Video und Audio → An Inhalt anpassen die Option „An Bildrate anpassen“ aktivieren; 25-fps-Signale werden dabei sauber auf 50 Hz verdoppelt (ein kurzes Schwarzbild beim Umschalten ist technisch normal).",
          "Stick vs. Box abwägen: Kompakte Sticks sind preiswert und unsichtbar, größere Boxen bieten oft mehr Speicher, bessere Kühlung und einen integrierten Ethernet-Anschluss (LAN).",
        ],
      },
      {
        heading: "3. Eine Fernbedienung für alles dank HDMI-CEC",
        body: [
          "Aktivieren Sie sowohl im Fernseher (je nach Hersteller z. B. Anynet+, Simplink oder Bravia Sync genannt) als auch in der Streaming-Box die HDMI-CEC-Funktion. Danach schalten sich beide Geräte gemeinsam ein und die Lautstärke lässt sich direkt steuern.",
        ],
      },
    ],
    faqs: [
      {
        question: "Warum ruckelt Sport auf meinem Fire TV Stick oder Apple TV trotz gutem WLAN?",
        answer:
          "Meist ist die Bildwiederholrate auf 60 Hz eingestellt. Deutsches Fernsehen wird in 50 Hz ausgestrahlt — stellen Sie 50 Hz bzw. automatische Bildraten-Anpassung ein.",
      },
      {
        question: "Kann ich eine Streaming-Box einfach mit in eine andere Wohnung oder auf Reisen nehmen?",
        answer:
          "Ja, die Hardware ist kompakt und schnell an jedem Fernseher mit HDMI-Eingang angeschlossen. Beachten Sie bei Auslandsreisen die jeweiligen EU-Portabilitäts- und Anbieterbedingungen.",
      },
    ],
    relatedPaths: [
      "/anleitungen/streaming-box-einrichtung",
      "/ratgeber/kaufberatung-streaming-hardware",
      "/geraete",
    ],
    relatedHubSlugs: ["iptv-auf-smart-tvs", "iptv-probleme-loesen", "iptv-netzwerk-und-router"],
    lastModified: "2026-12-20",
  },
];

const HUB_BY_SLUG = new Map(TOPIC_HUBS.map((h) => [h.slug, h]));

export function getTopicHubBySlug(slug: string): TopicHubDefinition | undefined {
  return HUB_BY_SLUG.get(slug.toLowerCase());
}
