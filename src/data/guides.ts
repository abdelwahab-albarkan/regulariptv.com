import type { FaqItem } from "@/lib/seo/json-ld";

export interface GuideStep {
  title: string;
  detail: string;
}

export interface InstallationGuide {
  slug: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  readingTime: string;
  updatedAt: string;
  primaryKeyword: string;
  prerequisites: string[];
  steps: GuideStep[];
  tips: string[];
}

export const INSTALLATION_GUIDES: InstallationGuide[] = [
  {
    slug: "smart-tv-einrichtung",
    title: "Offizielle TV-Streaming-Apps auf dem Smart-TV einrichten",
    description:
      "Schritt-für-Schritt-Anleitung für Samsung Tizen, LG webOS und Android TV / Google TV: offizielle Apps sicher installieren und optimal konfigurieren.",
    category: "Smart-TV",
    imageUrl: "/images/guides/guide-smart-tv.webp",
    readingTime: "4 Min. Lesezeit",
    updatedAt: "2026-12-20",
    primaryKeyword: "Smart TV App einrichten IPTV",
    prerequisites: [
      "Smart-TV mit aktueller Hersteller-Firmware",
      "Stabile Internetverbindung (bevorzugt LAN oder 5-GHz-WLAN)",
      "Konto beim jeweiligen offiziellen TV-Streaming-Anbieter",
    ],
    steps: [
      {
        title: "Netzwerkverbindung und System-Updates prüfen",
        detail:
          "Öffnen Sie die Netzwerkeinstellungen Ihres Fernsehers, prüfen Sie die aktive Verbindung und installieren Sie ausstehende Betriebssystem-Updates.",
      },
      {
        title: "Offiziellen App-Store öffnen",
        detail:
          "Starten Sie den integrierten Store Ihres TV-Herstellers (z. B. Samsung Apps, LG Content Store oder Google Play Store).",
      },
      {
        title: "Lizenzierte TV-App suchen und installieren",
        detail:
          "Suchen Sie nach dem gewünschten offiziellen TV-Streaming-Dienst und installieren Sie ausschließlich die verifizierte App des jeweiligen Herausgebers.",
      },
      {
        title: "Anmeldung per QR-Code oder Zugangsdaten",
        detail:
          "Starten Sie die App und koppeln Sie das Gerät über die angezeigte Aktivierungs-URL oder Ihre persönlichen Zugangsdaten.",
      },
      {
        title: "Bild- und Tonformat abstimmen",
        detail:
          "Prüfen Sie in den App- und TV-Einstellungen die gewünschte Streaming-Qualität sowie die Audioausgabe (z. B. HDMI-ARC/eARC bei Soundbars).",
      },
    ],
    tips: [
      "Nutzen Sie nach Möglichkeit ein Ethernet-Kabel, um WLAN-Schwankungen bei Live-Übertragungen zu vermeiden.",
      "Deaktivieren Sie nicht benötigte Hintergrund-Apps, falls ältere Fernseher träge reagieren.",
    ],
  },
  {
    slug: "streaming-box-einrichtung",
    title: "Streaming-Box oder TV-Stick am Fernseher anschließen",
    description:
      "So rüsten Sie jeden Fernseher mit HDMI-Eingang für offizielle Internet-TV-Apps nach — inklusive Netzteil-, HDMI-CEC- und 50-Hz-Tipps.",
    category: "Streaming-Hardware",
    imageUrl: "/images/guides/guide-streaming-box.webp",
    readingTime: "4 Min. Lesezeit",
    updatedAt: "2026-12-20",
    primaryKeyword: "Streaming Box am Fernseher einrichten",
    prerequisites: [
      "Fernseher mit freiem HDMI-Anschluss",
      "Offizielle Streaming-Box oder TV-Stick inkl. Original-Netzteil",
      "Zugangsdaten für Ihr Heimnetzwerk",
    ],
    steps: [
      {
        title: "Hardware über HDMI und Netzteil verbinden",
        detail:
          "Schließen Sie die Streaming-Box an einen freien HDMI-Port an und verwenden Sie das mitgelieferte Netzteil statt eines USB-Ports am Fernseher.",
      },
      {
        title: "HDMI-Eingang wählen und Ersteinrichtung starten",
        detail:
          "Wählen Sie über die Source-Taste den passenden HDMI-Eingang und folgen Sie dem Einrichtungsassistenten für Sprache, Region (Deutschland) und WLAN.",
      },
      {
        title: "Software-Update abwarten",
        detail:
          "Lassen Sie das Gerät nach der ersten Verbindung automatisch auf die neueste Systemversion aktualisieren.",
      },
      {
        title: "Offizielle TV-Apps installieren und 50 Hz prüfen",
        detail:
          "Laden Sie Ihre gewünschten lizenzierten TV- und Mediathek-Apps direkt über den offiziellen Store und stellen Sie für deutsches Live-TV 50 Hz ein.",
      },
    ],
    tips: [
      "Aktivieren Sie HDMI-CEC, um Lautstärke und Ein-/Ausschalten mit einer einzigen Fernbedienung zu steuern.",
      "Bei schlechtem WLAN-Empfang hinter dem Fernseher hilft oft eine kurze HDMI-Verlängerung.",
    ],
  },
  {
    slug: "heimnetzwerk-optimieren",
    title: "Heimnetzwerk für ruckelfreies Live-TV optimieren",
    description:
      "Praktische Grundlagen zu Router-Aufstellung, 5-GHz-WLAN, LAN-Verkabelung, Mesh-Systemen und Bandbreitenplanung für deutsche Haushalte.",
    category: "Netzwerk & Technik",
    imageUrl: "/images/guides/guide-network.webp",
    readingTime: "5 Min. Lesezeit",
    updatedAt: "2026-12-20",
    primaryKeyword: "Heimnetzwerk für Live TV optimieren",
    prerequisites: [
      "Zugang zu den Router-Einstellungen (z. B. FRITZ!Box, Speedport, Vodafone Station)",
      "Überblick über die gebuchte Internet-Bandbreite",
    ],
    steps: [
      {
        title: "Tatsächliche Bandbreite am TV-Standort messen",
        detail:
          "Prüfen Sie mit einem Smartphone oder Laptop direkt am Standort des Fernsehers, wie viel Datenrate tatsächlich ankommt.",
      },
      {
        title: "5-GHz-Frequenzband oder LAN bevorzugen",
        detail:
          "Das 5-GHz-Band ist meist deutlich weniger ausgelastet als 2,4 GHz. Für maximale Stabilität bleibt ein direktes LAN-Kabel erste Wahl.",
      },
      {
        title: "Router-Standort und Mesh-Abdeckung prüfen",
        detail:
          "Platzieren Sie Router frei stehend statt in geschlossenen Schränken. Bei größeren Wohnungen sorgen Mesh-Repeater auf halber Strecke für gleichmäßige Abdeckung.",
      },
      {
        title: "Parallele Downloads im Blick behalten",
        detail:
          "Große Cloud-Backups oder Spiele-Updates können schmale Leitungen auslasten. Viele Router erlauben eine Priorisierung von Echtzeit-Datenverkehr.",
      },
    ],
    tips: [
      "Halten Sie die Firmware Ihres Routers aktuell, um WLAN-Stabilität und Sicherheit zu verbessern.",
    ],
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  imageUrl: string;
  readingTime: string;
  publishedAt: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keyTakeaways?: string[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs?: FaqItem[];
  relatedPaths: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "internet-tv",
    title: "Internet-TV in Deutschland: Grundlagen, Technik & Empfang",
    h1: "Internet-TV in Deutschland: Funktionsweise, Technik und Empfangswege",
    description:
      "Wie funktioniert legales Internet-TV in Deutschland? Unterschiede zwischen IPTV und OTT, technische Voraussetzungen, Geräteoptionen und seriöse Anbieter-Kriterien.",
    category: "Grundlagen",
    imageUrl: "/images/hero/cinema-living-room.webp",
    readingTime: "6 Min. Lesezeit",
    publishedAt: "2026-12-20",
    primaryKeyword: "Internet TV",
    secondaryKeywords: ["Internet-TV Deutschland", "IPTV Grundlagen", "OTT Streaming"],
    keyTakeaways: [
      "Internet-TV umfasst anbietergebundenes IPTV sowie anbieterunabhängige OTT-Apps.",
      "Für stabilen Empfang zählt besonders die Verbindungsqualität zwischen Router und Fernseher.",
      "Seriöse Dienste erkennen Sie an offiziellen App-Stores, vollständigem Impressum und klaren Vertragsbedingungen.",
    ],
    sections: [
      {
        heading: "Was genau bedeutet Internet-TV?",
        paragraphs: [
          "Unter Internet-TV versteht man den Empfang linearer Fernsehprogramme und abrufbarer Mediathek-Inhalte über das Internetprotokoll (IP). Anders als beim klassischen Kabel- oder Satellitenfernsehen wird kein separates Koaxialkabel vom Hausanschluss oder vom Dach zum Fernseher benötigt.",
          "In Deutschland hat sich der Begriff als Oberbegriff für zwei technisch unterschiedliche Empfangsmodelle etabliert: geschlossene IPTV-Plattformen der Internetanbieter sowie offene OTT-Streaming-Dienste (Over-the-Top), die mit jedem beliebigen DSL-, Kabel- oder Glasfaseranschluss funktionieren.",
        ],
      },
      {
        heading: "IPTV vs. OTT-Streaming im direkten Überblick",
        paragraphs: [
          "Bei klassischem IPTV stellt der Internetanbieter das TV-Signal meist in einem priorisierten Netzsegment bereit — häufig zusammen mit einer eigenen TV-Box. OTT-Dienste arbeiten hingegen rein app-basiert über das offene Internet.",
        ],
        bullets: [
          "Anbieterunabhängigkeit: OTT-Apps lassen sich bei einem Wechsel des Internetanschlusses einfach weiternutzen.",
          "Vertragsflexibilität: Während Kombipakete oft feste Laufzeiten vorsehen, bieten viele OTT-Modelle flexible monatliche Optionen.",
          "Hardware-Freiheit: OTT läuft auf vielen Smart-TVs, Streaming-Boxen, Tablets und Webbrowsern ohne proprietären Receiver.",
        ],
      },
      {
        heading: "Voraussetzungen und seriöse Anbieter-Kriterien",
        paragraphs: [
          "Die zwei entscheidenden Faktoren sind eine ausreichend stabile Internetleitung (Richtwert 8–15 Mbit/s pro HD-Stream, 25–40 Mbit/s für UHD) und ein kompatibles Wiedergabegerät. Achten Sie bei der Anbieterwahl konsequent auf offizielle App-Stores, DSGVO-konforme Transparenz und reguläre Vertrags- und Kündigungsprozesse.",
        ],
      },
    ],
    faqs: [
      {
        question: "Ist Internet-TV in Deutschland legal?",
        answer:
          "Ja, solange Sie lizenzierte Anbieter mit regulären Verträgen oder offizielle Angebote der öffentlich-rechtlichen Sender nutzen. Unlizenzierte Drittanbieter-Streams ohne Senderechte sind rechtswidrig.",
      },
      {
        question: "Brauche ich für Internet-TV noch eine Kabeldose oder Satellitenschüssel?",
        answer:
          "Nein. Es genügt ein stabiler Internetanschluss zusammen mit einem Smart-TV, einer Streaming-Box, einem Computer oder einem Smartphone.",
      },
    ],
    relatedPaths: [
      "/ratgeber/iptv-vs-ott-unterschiede",
      "/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel",
      "/geraete",
    ],
  },
  {
    slug: "live-tv-online",
    title: "Live-TV online schauen: Browser, Apps & technische Grundlagen",
    h1: "Live-TV online schauen: Empfang im Browser, per App und unterwegs",
    description:
      "Wie funktioniert Live-TV online im Webbrowser, auf dem Smartphone oder Tablet? Alles zu DRM, adaptiven Bitraten, Datenverbrauch und legalen Empfangswegen.",
    category: "Browser & Mobil",
    imageUrl: "/images/devices/mobile.webp",
    readingTime: "5 Min. Lesezeit",
    publishedAt: "2026-12-20",
    primaryKeyword: "Live TV online",
    secondaryKeywords: ["Live TV im Browser", "mobiles Live TV", "TV online schauen"],
    keyTakeaways: [
      "Für Live-TV im Webbrowser genügt ein aktueller Browser mit aktiver DRM-Unterstützung (EME).",
      "Adaptive Bitraten passen die Bildqualität automatisch an schwankende Mobilfunk- oder WLAN-Verbindungen an.",
      "Unterwegs im Mobilfunknetz sollte der stündliche Datenverbrauch je nach Qualitätsstufe eingeplant werden.",
    ],
    sections: [
      {
        heading: "Live-TV direkt im Webbrowser nutzen",
        paragraphs: [
          "Fast alle lizenzierten TV-Streaming-Dienste und öffentlich-rechtlichen Sender bieten einen direkten Web-Player an. Damit lässt sich das laufende Programm auf Windows, macOS oder Linux unmittelbar nach dem Aufruf im Browser abspielen.",
          "Technisch setzen moderne Browser dabei auf geschützte Medienwiedergabe (Encrypted Media Extensions / DRM). Halten Sie Chrome, Firefox, Edge oder Safari aktuell und prüfen Sie bei Wiedergabeproblemen testweise aktive Script- oder Medienblocker.",
        ],
      },
      {
        heading: "Mobiles Live-TV & EU-Portabilitätsverordnung im Urlaub",
        paragraphs: [
          "Auf Smartphones und Tablets bieten offizielle Apps aus dem Apple App Store und Google Play Store meist eine stabilere Steuerung als mobile Browser. Adaptive Streaming-Verfahren (HLS / MPEG-DASH) verhindern Verbindungsabbrüche bei wechselnder Signalstärke.",
          "Für Reisen innerhalb der Europäischen Union gilt die EU-Portabilitätsverordnung: Kostenpflichtige, in Deutschland abgeschlossene Streaming-Abos müssen bei vorübergehenden EU-Aufenthalten (z. B. Urlaub oder Geschäftsreise) ohne Aufpreis im gewohnten Umfang nutzbar bleiben. Anbieter dürfen dafür den deutschen Wohnsitz DSGVO-konform prüfen (etwa über Zahlungsdaten, Internetvertrag oder Ausweis).",
        ],
        bullets: [
          "Wichtige Grenze der EU-Portabilität: Kostenlose Dienste und öffentlich-rechtliche Mediatheken fallen nicht automatisch unter die gesetzliche Pflicht — hier hängt die Abrufbarkeit im Ausland von den jeweiligen Senderechten ab.",
          "Datenverbrauch steuern: Viele offizielle Apps erlauben es, im Mobilfunknetz eine sparsamere Auflösung vorzuwählen.",
          "Auf den TV übertragen: Per HDMI-Kabel, AirPlay oder Google Cast lässt sich der Stream bei Bedarf auf größere Bildschirme bringen.",
        ],
      },
    ],
    faqs: [
      {
        question: "Warum startet ein Online-Livestream im Browser manchmal nicht?",
        answer:
          "Häufige Ursachen sind veraltete Browser-Versionen, deaktivierte DRM-Wiedergabe, strenge Werbe-/Scriptblocker oder eine instabile Netzwerkverbindung.",
      },
      {
        question: "Wie viel mobiles Datenvolumen verbraucht Live-TV online?",
        answer:
          "Je nach Codec und Auflösung liegt Standardqualität deutlich unter 1 GB pro Stunde, während hochauflösendes HD etwa 1,5 bis 3 GB pro Stunde erreichen kann.",
      },
    ],
    relatedPaths: [
      "/ratgeber/internet-tv",
      "/ratgeber/live-tv-ueber-internet",
      "/geraete",
    ],
  },
  {
    slug: "live-tv-ueber-internet",
    title: "Live-TV über Internet: Heimnetz, Stabilität & Bandbreite",
    h1: "Live-TV über Internet: So gelingt der stabile Empfang im Heimnetzwerk",
    description:
      "Live-TV über das Internet stabil im Wohnzimmer nutzen: Bandbreitenplanung für Familien, LAN vs. 5-GHz-WLAN, Zeitversatz bei Live-Sport und Geräte-Tipps.",
    category: "Heimnetz & Praxis",
    imageUrl: "/images/hero/sport-stadium.webp",
    readingTime: "5 Min. Lesezeit",
    publishedAt: "2026-12-20",
    primaryKeyword: "Live TV über Internet",
    secondaryKeywords: ["Live TV Heimnetz", "Live TV Bandbreite", "Live TV Zeitversatz"],
    keyTakeaways: [
      "Live-TV arbeitet mit kleineren Puffern als Video-on-Demand und reagiert empfindlicher auf WLAN-Störungen.",
      "Ein direktes LAN-Kabel oder stabiles 5-GHz-WLAN verhindert Aussetzer zur Primetime.",
      "Planen Sie die Gesamtbandbreite realistisch für alle parallelen Geräte im Haushalt.",
    ],
    sections: [
      {
        heading: "Warum Live-TV besondere Anforderungen an das Heimnetz stellt",
        paragraphs: [
          "Während Abruf-Inhalte aus Mediatheken mehrere Minuten im Voraus gepuffert werden können, bleibt der Zwischenspeicher beim linearen Live-TV bewusst kurz. Funkstörungen im 2,4-GHz-WLAN oder eine ausgelastete Leitung machen sich deshalb schneller bemerkbar.",
        ],
      },
      {
        heading: "Bandbreite und Zeitversatz realistisch einordnen",
        paragraphs: [
          "Für einen einzelnen HD-Stream bieten 16 bis 25 Mbit/s eine solide Basis; Familien mit 2 bis 3 parallelen Streams fahren ab 50 Mbit/s entspannt. Durch Encodierung und Pufferung entsteht gegenüber Kabel oder Satellit technisch bedingt meist ein geringer Zeitversatz von einigen Sekunden.",
        ],
      },
    ],
    faqs: [
      {
        question: "Warum hängt Live-TV über WLAN trotz schnellem Internetvertrag?",
        answer:
          "Dicke Wände, geschlossene TV-Schränke oder volle 2,4-GHz-Kanäle drosseln die lokale Rate. Ein Wechsel auf 5-GHz-WLAN, Mesh oder LAN löst das Problem meist sofort.",
      },
    ],
    relatedPaths: [
      "/hub/iptv-netzwerk-und-router",
      "/anleitungen/heimnetzwerk-optimieren",
      "/hub/iptv-probleme-loesen",
    ],
  },
  {
    slug: "fernsehen-ohne-sat-schuessel-und-kabel",
    title: "Fernsehen ohne Sat-Schüssel und Kabel: Legale Optionen DE",
    h1: "Fernsehen ohne Sat-Schüssel und Kabel: Alle legalen Wege im Überblick",
    description:
      "Welche legalen Möglichkeiten gibt es für Fernsehen ohne Satellitenschüssel und Kabelanschluss in Deutschland? Nebenkostenprivileg, Internet-TV und DVB-T2 HD.",
    category: "Wechsel & Recht",
    imageUrl: "/images/hero/family-tv.webp",
    readingTime: "6 Min. Lesezeit",
    publishedAt: "2026-12-20",
    primaryKeyword: "Fernsehen ohne Sat Schüssel und Kabel",
    secondaryKeywords: ["Nebenkostenprivileg Alternative", "Fernsehen ohne Kabelanschluss", "DVB-T2 HD vs Internet-TV"],
    keyTakeaways: [
      "Seit dem 1. Juli 2024 dürfen Vermieter Kabel-TV-Gebühren grundsätzlich nicht mehr pauschal über die Nebenkosten umlagefähig abrechnen.",
      "Ohne Kabel und Satellit stehen vor allem zwei legale Hauptwege offen: Internet-TV (OTT/IPTV) und DVB-T2 HD.",
      "Auch ältere Fernseher mit HDMI-Eingang lassen sich einfach per Streaming-Box weiternutzen.",
    ],
    sections: [
      {
        heading: "Hintergrund: Wegfall des Nebenkostenprivilegs in Deutschland",
        paragraphs: [
          "Mit der Novelle des Telekommunikationsgesetzes (TKG) ist das Nebenkostenprivileg zum 1. Juli 2024 ausgelaufen. Mieterhaushalte können ihren TV-Empfangsweg seither frei wählen, ohne an einen Sammel-Kabelvertrag gebunden zu sein.",
        ],
      },
      {
        heading: "Internet-TV (OTT) vs. Zimmerantenne (DVB-T2 HD mit HEVC/H.265)",
        paragraphs: [
          "Ist bereits ein stabiler Internetanschluss vorhanden, überzeugt Internet-TV über offizielle Apps durch hohe Geräteflexibilität, Komfortfunktionen (Restart, Mediathek) und einfache Nutzung auf mehreren Bildschirmen. Wo kein Internet genutzt werden soll, bleibt DVB-T2 HD per Antenne eine legale Alternative — abhängig von der lokalen Netzabdeckung.",
          "Wichtige technische Besonderheit in Deutschland: Anders als in einigen Nachbarländern nutzt DVB-T2 HD hierzulande den Videostandard HEVC (H.265). Fernseher oder Receiver müssen daher zwingend das offizielle grüne DVB-T2-HD-Logo bzw. HEVC-Unterstützung mitbringen. Während öffentlich-rechtliche Sender frei in HD empfangbar sind, setzen verschlüsselte Privatsender ein kostenpflichtiges Plattform-Abo voraus.",
        ],
        bullets: [
          "Standort vor dem Antennenkauf über den offiziellen PLZ-Empfangscheck auf dvb-t2hd.de/empfangscheck prüfen (Zimmer-, Außen- oder Dachantenne).",
          "Vorhandenes TV-Gerät prüfen: App-Store vorhanden oder freier HDMI-Port für eine Streaming-Box?",
          "Bandbreite am TV-Standort realistisch kalkulieren (Richtwert 10–15 Mbit/s stabil für HD).",
        ],
      },
      {
        heading: "Wichtig für Mieter mit Kabel-Internet: Filterdose, Netzebene 4 & Haustürgeschäfte",
        paragraphs: [
          "Viele Mieter befürchten beim Verzicht auf einen eigenen Kabel-TV-Vertrag, dass auch ihr bestehender Internetanschluss über die Kabeldose abgeschaltet wird. Nach Verbraucherzentrale-Informationen läuft ein regulärer Kabel-Internet-Tarif jedoch grundsätzlich unabhängig vom TV-Vertrag weiter. Sperrt der Netzbetreiber das Fernsehsignal, kommt dafür typischerweise eine sogenannte Filterdose (Sperrfilter) zum Einsatz, die Internet- und Telefonfrequenzen ungehindert durchlässt.",
          "Die Verbraucherzentralen warnen jedoch vor unzulässigem Druck einzelner lokaler Gebäudenetzbetreiber (Netzebene 4), die Mieter mit pauschalen „Durchleitungsgebühren“ oder Sperrungsandrohungen zu ungewollten TV-Verträgen drängen. Unterschreiben Sie nichts vorschnell an der Wohnungstür und lassen Sie strittige Forderungen im Zweifel durch die Verbraucherzentrale oder Bundesnetzagentur prüfen.",
        ],
        bullets: [
          "Kabel-Internet bleibt bei gekündigtem oder nicht gebuchtem Kabel-TV grundsätzlich nutzbar.",
          "Bei außerhalb von Geschäftsräumen geschlossenen Verträgen (Haustürgeschäften) gilt regelmäßig ein 14-tägiges Widerrufsrecht.",
          "Keine vorschnellen Unterschriften ohne schriftliche Preis-, Laufzeit- und Kündigungsübersicht.",
        ],
      },
    ],
    faqs: [
      {
        question: "Bleibt der Rundfunkbeitrag beim Umstieg auf Internet-TV bestehen?",
        answer:
          "Ja. Der gesetzliche Rundfunkbeitrag gilt in Deutschland grundsätzlich pro Wohnung — unabhängig vom genutzten Empfangsweg.",
      },
      {
        question: "Kann ich meinen älteren Fernseher ohne Smart-TV-Funktion weiter nutzen?",
        answer:
          "Ja, über einen freien HDMI-Eingang lässt sich jede gängige offizielle Streaming-Box bzw. ein TV-Stick anschließen.",
      },
    ],
    relatedPaths: [
      "/vergleich",
      "/geraete",
      "/anleitungen/streaming-box-einrichtung",
    ],
  },
  {
    slug: "iptv-vs-ott-unterschiede",
    title: "IPTV vs. OTT-Streaming: Wo liegen die technischen Unterschiede?",
    h1: "IPTV vs. OTT-Streaming: Technische Unterschiede verständlich erklärt",
    description:
      "Eine verständliche Einordnung der beiden gängigen Übertragungswege für legales Fernsehen über das Internet in Deutschland.",
    category: "Technik",
    imageUrl: "/images/guides/blog-iptv-ott.webp",
    readingTime: "5 Min. Lesezeit",
    publishedAt: "2026-12-20",
    primaryKeyword: "IPTV vs OTT Unterschiede",
    secondaryKeywords: ["Was ist OTT Streaming", "IPTV oder OTT Vergleich"],
    sections: [
      {
        heading: "Zwei Begriffe, unterschiedliche Netzarchitektur (Multicast vs. Unicast)",
        paragraphs: [
          "Im Alltag werden IPTV und Internet-TV oft synonym verwendet. Technisch gesehen bezeichnet klassisches, anbietergebundenes IPTV jedoch Dienste, die direkt vom eigenen Internetanbieter über ein priorisiertes Netzsegment bereitgestellt werden — beim linearen Live-TV häufig per Multicast (IGMPv3), was schnelle Umschaltzeiten und geringe Verzögerung ermöglicht, aber saubere Multicast-Unterstützung im Router und Heimnetz verlangt.",
          "OTT-Dienste (Over-the-Top) funktionieren dagegen unabhängig vom Internetanbieter über das offene Internet per adaptivem Unicast-Streaming (HLS oder MPEG-DASH) über globale Content-Delivery-Netzwerke (CDN). Sie passen die Bildqualität dynamisch an die aktuelle Verbindungsqualität an und laufen direkt als App auf Smart-TVs, Streaming-Boxen, Smartphones oder im Browser.",
        ],
      },
      {
        heading: "Vor- und Nachteile im deutschen Alltag abwägen",
        paragraphs: [
          "Während anbietergebundene Kombi-Pakete oft feste Vertragslaufzeiten (häufig 12 oder 24 Monate) und eigene Hardware mitbringen, punkten OTT-Angebote durch flexible monatliche Kündbarkeit und nahtlose Mitnahme bei einem Wechsel des DSL-, Kabel- oder Glasfaseranbieters.",
          "Ein praktischer Zielkonflikt besteht bei Live-Sport: Unicast-OTT-Streams weisen durch Segmentierung und Pufferung gegenüber Kabel, Satellit oder klassischem Multicast-IPTV oft einen Zeitversatz von einigen Sekunden auf. Prüfen Sie daher neben dem Preis auch Geräteökosystem, parallele Streams und die Stabilität Ihrer Heimnetzverbindung.",
        ],
      },
    ],
    relatedPaths: ["/ratgeber/internet-tv", "/vergleich", "/preise"],
  },
  {
    slug: "kaufberatung-streaming-hardware",
    title: "Smart-TV-App oder externe Streaming-Box: Was lohnt sich wann?",
    h1: "Smart-TV-App oder externe Streaming-Box: Praxis-Kaufberatung",
    description:
      "Entscheidungshilfe für Haushalte, die ihr bestehendes TV-Gerät optimal für Internet-TV nutzen oder per HDMI-Streaming-Box aufrüsten möchten.",
    category: "Hardware",
    imageUrl: "/images/guides/blog-hardware.webp",
    readingTime: "4 Min. Lesezeit",
    publishedAt: "2026-12-20",
    primaryKeyword: "Smart TV App oder Streaming Box",
    secondaryKeywords: ["Streaming Hardware Kaufberatung", "TV Stick vs Smart TV"],
    sections: [
      {
        heading: "Wann die integrierte Smart-TV-App ausreicht",
        paragraphs: [
          "Moderne Fernseher der letzten Jahre bieten meist eine solide Grundausstattung an offiziellen TV- und Mediathek-Apps. Wer eine aufgeräumte Lösung mit nur einer Fernbedienung bevorzugt, startet am besten direkt mit der integrierten App.",
        ],
      },
      {
        heading: "Wann eine separate Streaming-Box sinnvoll ist",
        paragraphs: [
          "Sobald das Betriebssystem eines älteren Fernsehers keine Updates mehr erhält oder Menüs spürbar verzögert reagieren, bietet eine dedizierte Streaming-Box spürbar mehr Geschwindigkeit, längere App-Pflege und eine einheitliche Bedienung.",
        ],
      },
    ],
    relatedPaths: [
      "/hub/iptv-auf-smart-tvs",
      "/hub/iptv-auf-streaming-geraeten",
      "/anleitungen/streaming-box-einrichtung",
    ],
  },
];

export function getGuideBySlug(slug: string): InstallationGuide | undefined {
  return INSTALLATION_GUIDES.find((g) => g.slug === slug);
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
