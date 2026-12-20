"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface DeviceProfile {
  id: string;
  label: string;
  category: "smart-tv" | "box" | "mobile";
  os: string;
  officialStore: string;
  directAppSupport: string;
  fiftyHzNote: string;
  upgradeAdvice: string;
  guideHref: string;
  hubHref: string;
}

const PROFILES: DeviceProfile[] = [
  {
    id: "samsung",
    label: "Samsung Smart-TV",
    category: "smart-tv",
    os: "Tizen OS",
    officialStore: "Samsung Apps Store",
    directAppSupport: "Breite Abdeckung offizieller deutscher TV- und Mediathek-Apps (neuere Modelljahre).",
    fiftyHzNote: "Europäische Samsung-Modelle arbeiten nativ mit 50 Hz für deutsches Live-TV.",
    upgradeAdvice: "Bei Modellen älter als ca. 6 Jahre oder fehlenden App-Updates empfiehlt sich eine HDMI-Streaming-Box.",
    guideHref: "/anleitungen/smart-tv-einrichtung",
    hubHref: "/hub/iptv-auf-smart-tvs",
  },
  {
    id: "lg",
    label: "LG Smart-TV",
    category: "smart-tv",
    os: "webOS",
    officialStore: "LG Content Store",
    directAppSupport: "Sehr gute Verfügbarkeit lizenzierten Internet-TVs; komfortable Bedienung über Magic Remote.",
    fiftyHzNote: "Unterstützt 50-Hz-Wiedergabe sowie HDMI-eARC für Soundbars.",
    upgradeAdvice: "Firmware regelmäßig aktualisieren; bei älteren webOS-Versionen vorab App-Verfügbarkeit prüfen.",
    guideHref: "/anleitungen/smart-tv-einrichtung",
    hubHref: "/hub/iptv-auf-smart-tvs",
  },
  {
    id: "android-tv",
    label: "Sony / Philips / Android TV",
    category: "smart-tv",
    os: "Google TV / Android TV",
    officialStore: "Google Play Store",
    directAppSupport: "Sehr hohe App-Auswahl über Google Play inklusive Google Cast.",
    fiftyHzNote: "In den Anzeige-Einstellungen prüfen, ob 50 Hz für Live-TV aktiviert ist.",
    upgradeAdvice: "Bei knappen Speicherreserven ungenutzte Apps entfernen (mind. 1–2 GB frei halten).",
    guideHref: "/anleitungen/smart-tv-einrichtung",
    hubHref: "/hub/iptv-auf-smart-tvs",
  },
  {
    id: "fire-tv",
    label: "Amazon Fire TV Stick",
    category: "box",
    os: "Fire OS",
    officialStore: "Amazon Appstore",
    directAppSupport: "Sehr breite Auswahl offizieller deutscher TV-Apps auf nahezu jedem HDMI-Fernseher.",
    fiftyHzNote: "In den Display-Einstellungen 50 Hz oder automatische Bildraten-Anpassung aktivieren.",
    upgradeAdvice: "Immer über das Original-Netzteil betreiben und bei schwachem WLAN die HDMI-Verlängerung nutzen.",
    guideHref: "/anleitungen/streaming-box-einrichtung",
    hubHref: "/hub/iptv-auf-streaming-geraeten",
  },
  {
    id: "apple-tv",
    label: "Apple TV 4K",
    category: "box",
    os: "tvOS",
    officialStore: "Apple App Store",
    directAppSupport: "Flüssige Bedienung, lange System-Updates und starke Unterstützung deutscher Streaming-Apps.",
    fiftyHzNote: "Option „An Inhalt anpassen“ (Bildrate) aktivieren — verhindert 50-Hz-Ruckeln zuverlässig.",
    upgradeAdvice: "Ideal für Haushalte mit iPhone/iPad (AirPlay) oder Wunsch nach besonders schnellen Menüs.",
    guideHref: "/anleitungen/streaming-box-einrichtung",
    hubHref: "/hub/iptv-auf-streaming-geraeten",
  },
  {
    id: "old-tv",
    label: "Älterer Fernseher (mit HDMI)",
    category: "box",
    os: "Externer Zuspieler empfohlen",
    officialStore: "Store der gewählten Streaming-Box",
    directAppSupport: "Kein eigener aktueller App-Store nötig — volle Funktion über HDMI-Stick oder TV-Box.",
    fiftyHzNote: "HDMI-CEC (Anynet+, Simplink, Bravia Sync) aktivieren, um mit einer Fernbedienung zu steuern.",
    upgradeAdvice: "Ein offizieller Fire TV Stick, Apple TV oder Google TV Streamer macht das Gerät sofort fit.",
    guideHref: "/anleitungen/streaming-box-einrichtung",
    hubHref: "/hub/iptv-auf-streaming-geraeten",
  },
  {
    id: "mobile-web",
    label: "Smartphone, Tablet & Browser",
    category: "mobile",
    os: "iOS, Android, Windows, macOS",
    officialStore: "Apple App Store / Google Play / Browser",
    directAppSupport: "Sofort nutzbar per App oder modernem Webbrowser (DRM/EME-Unterstützung erforderlich).",
    fiftyHzNote: "Adaptive Bitraten passen die Qualität mobil automatisch an 4G/5G-Schwankungen an.",
    upgradeAdvice: "Unterwegs Datenspar-Option in der App prüfen; im Heimnetz AirPlay oder Google Cast nutzen.",
    guideHref: "/ratgeber/live-tv-online",
    hubHref: "/hub/iptv-auf-streaming-geraeten",
  },
];

export function DeviceCompatibilityExplorer() {
  const [selectedId, setSelectedId] = useState<string>("samsung");
  const active = PROFILES.find((p) => p.id === selectedId) || PROFILES[0];

  return (
    <Card elevated className="p-6 sm:p-8 space-y-6">
      <div>
        <Badge variant="accent" className="mb-2">
          <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Interaktiver Geräte-Check</span>
        </Badge>
        <h3 className="text-xl font-bold text-[var(--fg-primary)]">
          Kompatibilität für Ihr vorhandenes Endgerät prüfen
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
          Wählen Sie Ihren Fernseher oder Zuspieler aus, um Store-Quelle, 50-Hz-Hinweis
          und die passende Einrichtungsanleitung direkt anzuzeigen.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Endgerät auswählen">
        {PROFILES.map((profile) => {
          const isSelected = profile.id === active.id;
          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => setSelectedId(profile.id)}
              aria-pressed={isSelected}
              className={`rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
              }`}
            >
              {profile.label}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <h4 className="text-lg font-bold text-[var(--fg-primary)]">{active.label}</h4>
            <p className="text-xs text-[var(--fg-muted)]">
              System: {active.os} · Offizieller Store: {active.officialStore}
            </p>
          </div>
          <Badge variant="default">{active.officialStore}</Badge>
        </div>

        <ul className="space-y-2.5 text-sm text-[var(--fg-secondary)]">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]" />
            <span>
              <strong className="text-[var(--fg-primary)]">App-Ökosystem:</strong>{" "}
              {active.directAppSupport}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]" />
            <span>
              <strong className="text-[var(--fg-primary)]">Bild &amp; 50 Hz:</strong>{" "}
              {active.fiftyHzNote}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]" />
            <span>
              <strong className="text-[var(--fg-primary)]">Praxis-Empfehlung:</strong>{" "}
              {active.upgradeAdvice}
            </span>
          </li>
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={active.guideHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)]"
          >
            <span>Zur Einrichtungsanleitung</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href={active.hubHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
          >
            <span>Themen-Hub öffnen</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <p className="border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--fg-muted)] leading-relaxed">
          Transparenzhinweis: Allgemeine Plattform-Orientierung ohne pauschale
          Kompatibilitätsgarantie. Ob eine bestimmte Anbieter-App auf Ihrem konkreten
          Modelljahr läuft, hängt vom Firmware-Stand und der offiziellen Store-Freigabe ab.
        </p>
      </div>
    </Card>
  );
}
