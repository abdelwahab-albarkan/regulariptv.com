import { Card } from "@/components/ui/Card";

/**
 * Original Noir & Blanc inline SVG technical diagrams.
 * Accessible, crisp at any DPR, zero external image dependencies,
 * automatically theme-aware via CSS custom properties.
 */

export function IptvVsOttDiagram() {
  return (
    <Card elevated className="p-5 sm:p-6 space-y-3">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
          Technische Architektur-Grafik
        </p>
        <h3 className="text-base font-bold text-[var(--fg-primary)]">
          Signalweg im Vergleich: Anbietergebundenes IPTV vs. flexibles OTT-Streaming
        </h3>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 760 270"
          role="img"
          aria-label="Schematischer Vergleich zwischen anbietergebundenem IPTV über ein priorisiertes Netz und offenem OTT-Streaming über beliebige Internetanschlüsse"
          className="w-full min-w-[540px] h-auto"
        >
          {/* Row 1: Classic IPTV */}
          <text x="16" y="26" fill="var(--fg-primary)" fontSize="13" fontWeight="700">
            1. Anbietergebundenes IPTV (Kombi-Paket)
          </text>
          <rect x="16" y="40" width="165" height="62" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="98" y="66" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="600">
            Internetprovider
          </text>
          <text x="98" y="84" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            Priorisiertes TV-Netz
          </text>

          <line x1="181" y1="71" x2="245" y2="71" stroke="var(--fg-secondary)" strokeWidth="1.8" />
          <polygon points="245,66 255,71 245,76" fill="var(--fg-secondary)" />

          <rect x="255" y="40" width="210" height="62" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="360" y="66" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="600">
            Eigener Anschluss (DSL / Glasfaser)
          </text>
          <text x="360" y="84" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            Meist feste Laufzeit &amp; Bindung
          </text>

          <line x1="465" y1="71" x2="529" y2="71" stroke="var(--fg-secondary)" strokeWidth="1.8" />
          <polygon points="529,66 539,71 529,76" fill="var(--fg-secondary)" />

          <rect x="539" y="40" width="205" height="62" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="641" y="66" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="600">
            Receiver / TV-Box / App
          </text>
          <text x="641" y="84" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            Wohnzimmer-Fernseher
          </text>

          {/* Divider */}
          <line x1="16" y1="130" x2="744" y2="130" stroke="var(--border-subtle)" strokeDasharray="4 4" />

          {/* Row 2: OTT Streaming */}
          <text x="16" y="160" fill="var(--fg-primary)" fontSize="13" fontWeight="700">
            2. Flexibles OTT-Streaming (Over-the-Top)
          </text>
          <rect x="16" y="174" width="165" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="98" y="201" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="600">
            Lizenzierter OTT-Dienst
          </text>
          <text x="98" y="219" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            HLS / MPEG-DASH + DRM
          </text>

          <line x1="181" y1="208" x2="245" y2="208" stroke="var(--fg-primary)" strokeWidth="1.8" />
          <polygon points="245,203 255,208 245,213" fill="var(--fg-primary)" />

          <rect x="255" y="174" width="210" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="360" y="201" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="600">
            Beliebiger Internetanschluss
          </text>
          <text x="360" y="219" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            DSL, Kabel, Glasfaser oder 5G
          </text>

          <line x1="465" y1="208" x2="529" y2="208" stroke="var(--fg-primary)" strokeWidth="1.8" />
          <polygon points="529,203 539,208 529,213" fill="var(--fg-primary)" />

          <rect x="539" y="174" width="205" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="641" y="201" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="600">
            Offizielle Apps auf allen Geräten
          </text>
          <text x="641" y="219" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            Smart-TV, Stick, Handy, Browser
          </text>
        </svg>
      </div>
    </Card>
  );
}

export function HomeNetworkTopologyDiagram() {
  return (
    <Card elevated className="p-5 sm:p-6 space-y-3">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
          Heimnetz-Stabilitätsdiagramm
        </p>
        <h3 className="text-base font-bold text-[var(--fg-primary)]">
          Verbindungswege vom Router zum Fernseher: Stabilität im Vergleich
        </h3>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 760 235"
          role="img"
          aria-label="Vergleich der Heimnetz-Verbindungswege vom Router zum Fernseher: LAN-Kabel mit höchster Stabilität, 5-GHz-WLAN oder Mesh mit hoher Stabilität, und 2,4-GHz-WLAN mit höherem Störungsrisiko"
          className="w-full min-w-[540px] h-auto"
        >
          {/* Router node */}
          <rect x="16" y="76" width="160" height="84" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="96" y="110" textAnchor="middle" fill="var(--fg-primary)" fontSize="13" fontWeight="700">
            Router
          </text>
          <text x="96" y="128" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            FRITZ!Box / Speedport
          </text>
          <text x="96" y="143" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            Vodafone Station
          </text>

          {/* Path 1: LAN */}
          <line x1="176" y1="95" x2="275" y2="42" stroke="var(--fg-primary)" strokeWidth="2.2" />
          <rect x="275" y="14" width="468" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="293" y="37" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            1. Wahl: Direktes LAN-Kabel (Cat 6)
          </text>
          <text x="293" y="55" fill="var(--fg-secondary)" fontSize="11">
            Konstante Datenrate, minimale Latenz, keine Nachbar-Funkstörungen
          </text>

          {/* Path 2: 5 GHz / Mesh */}
          <line x1="176" y1="118" x2="275" y2="118" stroke="var(--fg-secondary)" strokeWidth="1.8" />
          <rect x="275" y="90" width="468" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="293" y="113" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            2. Wahl: 5-GHz-WLAN oder Mesh-Knoten auf halber Strecke
          </text>
          <text x="293" y="131" fill="var(--fg-secondary)" fontSize="11">
            Viele freie Kanäle, gut geeignet für HD &amp; UHD bei freier Router-Aufstellung
          </text>

          {/* Path 3: 2.4 GHz */}
          <line x1="176" y1="141" x2="275" y2="194" stroke="var(--fg-muted)" strokeWidth="1.4" strokeDasharray="5 4" />
          <rect x="275" y="166" width="468" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="293" y="189" fill="var(--fg-secondary)" fontSize="12" fontWeight="700">
            Notlösung: 2,4-GHz-WLAN / Powerline im Mehrfamilienhaus
          </text>
          <text x="293" y="207" fill="var(--fg-muted)" fontSize="11">
            Häufigste Ursache für Buffering &amp; Qualitätsabfälle abends zur Primetime
          </text>
        </svg>
      </div>
    </Card>
  );
}

export function AudioSyncHdmiDiagram() {
  return (
    <Card elevated className="p-5 sm:p-6 space-y-3">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
          Audio-Signalkette &amp; Lip-Sync-Grafik
        </p>
        <h3 className="text-base font-bold text-[var(--fg-primary)]">
          Warum Tonversatz beim Internet-TV entsteht — und wie HDMI-ARC/eARC ihn minimiert
        </h3>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 760 225"
          role="img"
          aria-label="Vergleich der Audio-Signalkette: Direkte HDMI-ARC oder eARC Verbindung mit PCM Stereo bietet minimale Verzögerung, während Bluetooth-Funkübertragung zu spürbarem Lip-Sync-Versatz führt"
          className="w-full min-w-[540px] h-auto"
        >
          {/* Source */}
          <rect x="16" y="70" width="165" height="78" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="98" y="102" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            Smart-TV / HDMI-Box
          </text>
          <text x="98" y="121" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            50-Hz-Bild + Tonsignal
          </text>

          {/* Recommended Path */}
          <line x1="181" y1="90" x2="265" y2="50" stroke="var(--fg-primary)" strokeWidth="2.2" />
          <rect x="265" y="16" width="225" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="377" y="42" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            HDMI-ARC / eARC (Kabel)
          </text>
          <text x="377" y="60" textAnchor="middle" fill="var(--fg-secondary)" fontSize="10">
            PCM Stereo · Automatischer Lip-Sync
          </text>

          <line x1="490" y1="50" x2="548" y2="50" stroke="var(--fg-primary)" strokeWidth="2" />
          <polygon points="548,45 558,50 548,55" fill="var(--fg-primary)" />

          <rect x="558" y="16" width="186" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="651" y="42" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            Soundbar / AVR
          </text>
          <text x="651" y="60" textAnchor="middle" fill="var(--fg-secondary)" fontSize="10">
            Synchrones Bild &amp; Ton
          </text>

          {/* High Latency Path */}
          <line x1="181" y1="128" x2="265" y2="168" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="5 4" />
          <rect x="265" y="134" width="225" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="377" y="160" textAnchor="middle" fill="var(--fg-secondary)" fontSize="12" fontWeight="700">
            Bluetooth / Mehrkanal-Transcode
          </text>
          <text x="377" y="178" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            +100 bis 300 ms Funk- &amp; Codec-Latenz
          </text>

          <line x1="490" y1="168" x2="548" y2="168" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="5 4" />
          <polygon points="548,163 558,168 548,173" fill="var(--fg-muted)" />

          <rect x="558" y="134" width="186" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="651" y="160" textAnchor="middle" fill="var(--fg-secondary)" fontSize="12" fontWeight="700">
            Hörbarer Versatz
          </text>
          <text x="651" y="178" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            Lip-Sync-Korrektur nötig
          </text>
        </svg>
      </div>
    </Card>
  );
}

export function FilterdoseCableSplitDiagram() {
  return (
    <Card elevated className="p-5 sm:p-6 space-y-3">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
          Kabel-Internet &amp; Filterdose (Wegfall Nebenkostenprivileg)
        </p>
        <h3 className="text-base font-bold text-[var(--fg-primary)]">
          So bleibt Kabel-Internet aktiv, wenn klassisches Kabel-TV abgemeldet wird
        </h3>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 760 225"
          role="img"
          aria-label="Schematische Darstellung einer Multimediadose mit Sperrfilter: Klassische TV-Koaxialfrequenzen werden getrennt, während Kabel-Internet über den Router weiterläuft und OTT-TV-Apps versorgt"
          className="w-full min-w-[540px] h-auto"
        >
          {/* Wall Outlet */}
          <rect x="16" y="70" width="175" height="78" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="103" y="100" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            Kabel-Multimediadose
          </text>
          <text x="103" y="119" textAnchor="middle" fill="var(--fg-muted)" fontSize="10">
            Ggf. mit Filterdose / Sperrfilter
          </text>

          {/* Blocked TV branch */}
          <line x1="191" y1="90" x2="275" y2="50" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="5 4" />
          <rect x="275" y="16" width="469" height="64" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="293" y="42" fill="var(--fg-secondary)" fontSize="12" fontWeight="700">
            TV-Koaxialausgang (optional gesperrt ohne Kabel-TV-Vertrag)
          </text>
          <text x="293" y="61" fill="var(--fg-muted)" fontSize="11">
            Klassisches DVB-C-Signal wird herausgefiltert — kein eigener Kabel-TV-Tarif nötig
          </text>

          {/* Active Internet -> OTT branch */}
          <line x1="191" y1="128" x2="275" y2="166" stroke="var(--fg-primary)" strokeWidth="2.2" />
          <rect x="275" y="132" width="205" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="377" y="159" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            Kabel-Internet &amp; Router
          </text>
          <text x="377" y="178" textAnchor="middle" fill="var(--fg-secondary)" fontSize="10">
            Läuft unabhängig weiter
          </text>

          <line x1="480" y1="166" x2="536" y2="166" stroke="var(--fg-primary)" strokeWidth="2" />
          <polygon points="536,161 546,166 536,171" fill="var(--fg-primary)" />

          <rect x="546" y="132" width="198" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="645" y="159" textAnchor="middle" fill="var(--fg-primary)" fontSize="12" fontWeight="700">
            Freies Internet-TV (OTT)
          </text>
          <text x="645" y="178" textAnchor="middle" fill="var(--fg-secondary)" fontSize="10">
            Smart-TV, Stick, Mobil, Browser
          </text>
        </svg>
      </div>
    </Card>
  );
}
