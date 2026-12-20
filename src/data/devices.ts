export interface DeviceCategory {
  id: string;
  name: string;
  platform: string;
  imageUrl: string;
  summary: string;
  officialStore: string;
  recommendedConnection: string;
  highlights: string[];
  setupPath: string;
}

export const DEVICE_CATEGORIES: DeviceCategory[] = [
  {
    id: "smart-tv",
    name: "Smart-TVs",
    platform: "Samsung Tizen, LG webOS, Android TV / Google TV",
    imageUrl: "/images/devices/smart-tv.webp",
    summary:
      "Direkte Installation offizieller TV-Streaming-Apps über den integrierten App-Store des Fernsehers — ohne zusätzliche Hardware.",
    officialStore: "Samsung Apps / LG Content Store / Google Play",
    recommendedConnection: "LAN-Kabel oder stabiles 5-GHz-WLAN",
    highlights: [
      "Steuerung direkt über die TV-Fernbedienung",
      "Unterstützung für HD und — je nach Modell & Anbieter — UHD/HDR",
      "Regelmäßige Sicherheits- und App-Updates über den Hersteller-Store",
    ],
    setupPath: "/anleitungen/smart-tv-einrichtung",
  },
  {
    id: "streaming-sticks",
    name: "Streaming-Boxen & Sticks",
    platform: "Apple TV (tvOS), Amazon Fire TV, Google TV Streamer",
    imageUrl: "/images/devices/streaming-box.webp",
    summary:
      "Ideal für ältere Fernseher oder besonders flüssige Menüs: kompakte Zuspieler mit großer App-Auswahl und langer Update-Pflege.",
    officialStore: "Apple App Store / Amazon Appstore / Google Play",
    recommendedConnection: "HDMI + WLAN (5 GHz) oder Ethernet-Adapter",
    highlights: [
      "Schnelle Navigation und hohe App-Kompatibilität",
      "Einfacher Gerätewechsel zwischen mehreren Bildschirmen",
      "Unterstützung moderner Audio- und Videocodecs",
    ],
    setupPath: "/anleitungen/streaming-box-einrichtung",
  },
  {
    id: "mobile",
    name: "Smartphones & Tablets",
    platform: "iOS / iPadOS & Android",
    imageUrl: "/images/devices/mobile.webp",
    summary:
      "Flexibles Fernsehen im Heimnetzwerk oder unterwegs über offizielle Anbieter-Apps (EU-Portabilitätsverordnung bei berechtigten Tarifen).",
    officialStore: "Apple App Store & Google Play Store",
    recommendedConnection: "WLAN oder mobiles Datennetz (4G/5G)",
    highlights: [
      "Casting-Unterstützung (AirPlay / Google Cast) auf große Bildschirme",
      "Adaptive Bitraten für wechselnde Mobilfunkverbindungen",
      "Optionale Offline- oder Mediathek-Funktionen je nach Dienst",
    ],
    setupPath: "/geraete",
  },
  {
    id: "desktop",
    name: "Computer & Webbrowser",
    platform: "Windows, macOS & Linux (Chrome, Firefox, Safari, Edge)",
    imageUrl: "/images/devices/desktop.webp",
    summary:
      "Sofortiger Zugriff über den aktuellen Webbrowser ganz ohne separate Installation — geeignet für Arbeitsplatz und Notebook.",
    officialStore: "Offizielle Web-Portale der jeweiligen Anbieter",
    recommendedConnection: "Breitbandanschluss (DSL, Kabel, Glasfaser)",
    highlights: [
      "Keine lokale Software-Installation erforderlich",
      "Unterstützung für geschützte Medienwiedergabe (DRM / EME)",
      "Bild-im-Bild-Modus in modernen Desktop-Browsern",
    ],
    setupPath: "/anleitungen/heimnetzwerk-optimieren",
  },
];

export const BANDWIDTH_GUIDE = [
  {
    quality: "SD (Standard Definition)",
    bitrate: "ca. 3 – 5 Mbit/s",
    notes: "Ausreichend für kleinere Displays oder mobile Verbindungen.",
  },
  {
    quality: "HD (720p / 1080p Full HD)",
    bitrate: "ca. 8 – 15 Mbit/s",
    notes: "Empfohlener Standard für flüssiges Live-TV auf modernen Fernsehern.",
  },
  {
    quality: "UHD / 4K (inkl. HDR)",
    bitrate: "ca. 25 – 40 Mbit/s",
    notes: "Für hochauflösende Inhalte und parallele Streams im Haushalt.",
  },
];
