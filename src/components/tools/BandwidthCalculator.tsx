"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Gauge, Info, Wifi } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

type ConnectionType = "lan" | "wifi5" | "wifi24";

export function BandwidthCalculator() {
  const [hdStreams, setHdStreams] = useState(1);
  const [uhdStreams, setUhdStreams] = useState(0);
  const [sdStreams, setSdStreams] = useState(0);
  const [homeOfficeOrGaming, setHomeOfficeOrGaming] = useState(true);
  const [connection, setConnection] = useState<ConnectionType>("wifi5");

  // Conservative, realistic German household bitrate model (Mbit/s)
  const rawVideoMbps = sdStreams * 4 + hdStreams * 12 + uhdStreams * 30;
  const sideLoadMbps = homeOfficeOrGaming ? 15 : 5;
  const overheadFactor =
    connection === "lan" ? 1.15 : connection === "wifi5" ? 1.3 : 1.55;

  const recommendedNetMbps = Math.max(
    10,
    Math.ceil((rawVideoMbps + sideLoadMbps) * overheadFactor),
  );

  const recommendedTier =
    recommendedNetMbps <= 20
      ? "DSL 25 / 50 Mbit/s"
      : recommendedNetMbps <= 45
        ? "VDSL 50 Mbit/s"
        : recommendedNetMbps <= 90
          ? "DSL/Kabel/Glasfaser 100 Mbit/s"
          : "Kabel oder Glasfaser 250+ Mbit/s";

  const hourlyGbEstimate = Number(
    ((sdStreams * 0.9 + hdStreams * 2.2 + uhdStreams * 7.0)).toFixed(1),
  );

  return (
    <Card elevated className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Badge variant="accent" className="mb-2">
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interaktiver Bandbreiten-Rechner</span>
          </Badge>
          <h3 className="text-xl font-bold text-[var(--fg-primary)]">
            Benötigte Internetgeschwindigkeit für Ihren Haushalt berechnen
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
            Berücksichtigt parallele Live-Streams, Nebenanwendungen sowie typische
            WLAN-Verluste im deutschen Heimnetz.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          {/* Stream Sliders */}
          <div className="space-y-4">
            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-medium text-[var(--fg-primary)]">
                  Parallele HD-Streams (720p/1080p)
                </span>
                <span className="font-bold text-[var(--fg-primary)]">
                  {hdStreams} × (~12 Mbit/s)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={4}
                value={hdStreams}
                onChange={(e) => setHdStreams(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-medium text-[var(--fg-primary)]">
                  Parallele UHD / 4K-Streams
                </span>
                <span className="font-bold text-[var(--fg-primary)]">
                  {uhdStreams} × (~30 Mbit/s)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                value={uhdStreams}
                onChange={(e) => setUhdStreams(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-medium text-[var(--fg-primary)]">
                  Parallele SD-Streams (z. B. Zweitgerät / Mobil)
                </span>
                <span className="font-bold text-[var(--fg-primary)]">
                  {sdStreams} × (~4 Mbit/s)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                value={sdStreams}
                onChange={(e) => setSdStreams(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </label>
          </div>

          {/* Connection Type */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Verbindungsart zum Hauptfernseher
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "lan", label: "LAN-Kabel", sub: "+15 % Puffer" },
                  { id: "wifi5", label: "5-GHz-WLAN", sub: "+30 % Puffer" },
                  { id: "wifi24", label: "2,4-GHz-WLAN", sub: "+55 % Puffer" },
                ] as { id: ConnectionType; label: string; sub: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setConnection(opt.id)}
                  aria-pressed={connection === opt.id}
                  className={`rounded-xl border px-2.5 py-2 text-center transition-colors cursor-pointer ${
                    connection === opt.id
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span className="block text-xs font-bold">{opt.label}</span>
                  <span className="block text-[10px] opacity-75">{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--fg-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={homeOfficeOrGaming}
              onChange={(e) => setHomeOfficeOrGaming(e.target.checked)}
              className="h-4 w-4 rounded accent-[var(--accent-primary)]"
            />
            <span>Parallele Nutzung einrechnen (Homeoffice, Videocalls, Downloads)</span>
          </label>
        </div>

        {/* Live Result Panel */}
        <div
          aria-live="polite"
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 space-y-4"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Empfohlene Netto-Bandbreite (Modellschätzung)
            </p>
            <p className="text-4xl font-extrabold tracking-tight text-[var(--fg-primary)]">
              {recommendedNetMbps} Mbit/s
            </p>
            <p className="text-xs sm:text-sm text-[var(--fg-secondary)]">
              Empfohlene Tarifklasse in Deutschland:{" "}
              <strong className="text-[var(--fg-primary)]">{recommendedTier}</strong>
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                <span className="block text-[var(--fg-muted)]">Reiner Videobedarf</span>
                <span className="mt-0.5 block font-bold text-[var(--fg-primary)]">
                  {rawVideoMbps} Mbit/s
                </span>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                <span className="block text-[var(--fg-muted)]">Datenverbrauch / Std.</span>
                <span className="mt-0.5 block font-bold text-[var(--fg-primary)]">
                  ca. {hourlyGbEstimate} GB
                </span>
              </div>
            </div>

            {connection === "wifi24" && (
              <div className="flex items-start gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-xs text-[var(--fg-secondary)]">
                <Wifi className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]" />
                <span>
                  Praxistipp: Im 2,4-GHz-Band treten abends häufiger Nachbarstörungen auf.
                  Ein Wechsel auf 5-GHz-WLAN oder LAN senkt das Buffering-Risiko deutlich.
                </span>
              </div>
            )}

            <div className="flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-[11px] text-[var(--fg-muted)] leading-relaxed">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--fg-primary)]" aria-hidden="true" />
              <span>
                <strong>Modellannahmen:</strong> Richtwerte ohne Anbieterbindung (SD 4,
                HD 12, UHD 30 Mbit/s; Nebenlast 5/15 Mbit/s; LAN +15 %, 5-GHz +30 %,
                2,4-GHz +55 % Reserve). Tatsächliche Bitraten hängen von Codec (H.264/HEVC)
                und Anbieter ab.
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <a
              href="https://www.breitbandmessung.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
            >
              <span>Echte Leitung testen (Bundesnetzagentur)</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            <Link
              href="/anleitungen/heimnetzwerk-optimieren"
              className="inline-flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
            >
              <span>Heimnetzwerk-Anleitung öffnen</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
