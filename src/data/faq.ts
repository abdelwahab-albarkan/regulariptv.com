import type { FaqItem } from "@/lib/seo/json-ld";

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Grundlagen & Recht",
    question: "Was genau bedeutet legales Internet-TV (IPTV / OTT-TV) in Deutschland?",
    answer:
      "Legales Internet-TV umfasst lizenzierte Fernsehdienste, die TV-Programme und Mediatheken über eine bestehende Internetverbindung (DSL, Kabel, Glasfaser oder Mobilfunk) übertragen. Unterschieden wird zwischen anbietergebundenem IPTV (oft im Paket mit einem Internetanschluss) und anbieterunabhängigem OTT-Streaming über offizielle Apps.",
  },
  {
    category: "Grundlagen & Recht",
    question: "Woran erkenne ich seriöse und lizenzierte TV-Streaming-Anbieter?",
    answer:
      "Seriöse Anbieter verfügen über ein vollständiges deutsches bzw. europäisches Impressum, offizielle Apps in den regulären Stores (Apple App Store, Google Play, Samsung Apps, LG Content Store, Amazon Appstore), transparente Vertragsbedingungen, DSGVO-Angaben sowie reguläre Zahlungs- und Kündigungsprozesse.",
  },
  {
    category: "Grundlagen & Recht",
    question: "Bleibt mein Kabel-Internet nutzbar, wenn ich keinen Kabel-TV-Vertrag mehr habe?",
    answer:
      "Ja. Seit dem Wegfall des Nebenkostenprivilegs zum 1. Juli 2024 sind Kabel-Internet und Kabel-TV getrennt zu betrachten. Netzbetreiber können das reine TV-Signal bei Bedarf über eine Filterdose (Sperrfilter) abschalten, während Internet und Telefonie weiterlaufen. Bei Druck zu Zusatzverträgen oder unklaren Durchleitungsgebühren helfen die Verbraucherzentralen weiter.",
  },
  {
    category: "Grundlagen & Recht",
    question: "Muss ich beim Umstieg auf Internet-TV weiterhin den Rundfunkbeitrag zahlen?",
    answer:
      "Ja. Der gesetzliche Rundfunkbeitrag wird in Deutschland wohnungsbezogen erhoben — unabhängig davon, ob und über welchen Empfangsweg (Kabel, Satellit, DVB-T2 HD oder Internet-TV) ferngesehen wird.",
  },
  {
    category: "Grundlagen & Recht",
    question: "Kann ich mein deutsches TV-Streaming-Abo im EU-Urlaub nutzen?",
    answer:
      "Nach der EU-Portabilitätsverordnung dürfen kostenpflichtige, in Deutschland abgeschlossene Streaming-Abos bei einem vorübergehenden Aufenthalt im EU-Ausland ohne Aufpreis im gewohnten Umfang genutzt werden. Anbieter dürfen dafür den deutschen Wohnsitz prüfen. Kostenlose Dienste und öffentlich-rechtliche Mediatheken unterliegen dieser Pflicht nicht automatisch.",
  },
  {
    category: "Technik & Geräte",
    question: "Welche Internetgeschwindigkeit wird für stabiles Fernsehen über das Internet benötigt?",
    answer:
      "Als realistischer Richtwert gelten etwa 10 bis 15 Mbit/s pro HD-Stream und 25 bis 40 Mbit/s für UHD/4K-Inhalte — zuzüglich Reserve für WLAN-Verluste sowie parallele Nutzung wie Homeoffice oder Downloads. Mit unserem Bandbreiten-Rechner auf der Geräteseite lässt sich der Haushaltsbedarf individuell abschätzen.",
  },
  {
    category: "Technik & Geräte",
    question: "Was kann ich tun, wenn meine Internetleitung dauerhaft langsamer ist als vertraglich vereinbart?",
    answer:
      "Die Bundesnetzagentur stellt unter breitbandmessung.de ein kostenloses, anbieterunabhängiges Messwerkzeug inklusive offiziellem Nachweisverfahren bereit. Bei nachgewiesener erheblicher Minderleistung sieht das Telekommunikationsgesetz (TKG) unter bestimmten Voraussetzungen ein Minderungs- oder Sonderkündigungsrecht vor.",
  },
  {
    category: "Technik & Geräte",
    question: "Benötige ich zwingend einen neuen Smart-TV für Internet-TV?",
    answer:
      "Nein. Auch ältere Fernseher mit einem freien HDMI-Eingang lassen sich über eine offizielle Streaming-Box oder einen TV-Stick (z. B. Apple TV 4K, Fire TV Stick oder Google TV) unkompliziert für aktuelle TV- und Mediathek-Apps nachrüsten.",
  },
  {
    category: "Technik & Geräte",
    question: "Warum ruckelt Live-Sport auf Streaming-Sticks manchmal trotz schnellem WLAN?",
    answer:
      "Häufig steht die HDMI-Bildausgabe ab Werk auf 60 Hz, während deutsches Fernsehen im 50-Hz-Standard (25/50 fps) produziert wird. Das Umstellen auf 50 Hz bzw. das Aktivieren von „An Bildrate anpassen“ (z. B. auf dem Apple TV 4K) behebt diese Mikroruckler in den meisten Fällen.",
  },
  {
    category: "Verträge & Transparenz",
    question: "Warum werden auf diesem Portal aktuell noch keine konkreten Euro-Anbieterpreise genannt?",
    answer:
      "Wir veröffentlichen ausschließlich vollständig quellenverifizierte Tarif- und Leistungsinformationen. Da sich Aktionspreise, Senderlisten und Laufzeitbedingungen im deutschen Markt häufig ändern, stellen wir derzeit zunächst die objektiven Tarifstrukturen, Kostenfaktoren und unsere offene Bewertungsmatrix bereit, bis ein laufend geprüfter Anbieterdatensatz integriert ist.",
  },
  {
    category: "Verträge & Transparenz",
    question: "Verkauft dieses Portal eigene TV-Abonnements oder bezahlte Platzierungen?",
    answer:
      "Nein. Dieses Portal ist als unabhängige Informations- und Vergleichsplattform konzipiert. Wir verkaufen keine eigenen TV-Abos, zeigen keine erfundenen Nutzerbewertungen und vergeben keine bezahlten Rankingplätze. Verträge kommen stets direkt mit dem jeweiligen lizenzierten Anbieter zustande.",
  },
];
