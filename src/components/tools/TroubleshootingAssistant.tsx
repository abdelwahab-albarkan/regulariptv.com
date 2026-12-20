"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

type SymptomKey =
  | "buffering"
  | "freeze"
  | "black_screen"
  | "audio_sync"
  | "no_audio"
  | "epg_error"
  | "app_crash";

type SetupKey = "wifi" | "lan" | "hdmi_box";

interface DiagnosisResult {
  title: string;
  likelyCause: string;
  orderedSteps: string[];
  nextGuideHref: string;
  nextGuideLabel: string;
}

const SYMPTOMS: { key: SymptomKey; label: string }[] = [
  { key: "buffering", label: "Ruckeln / Ladekreis" },
  { key: "freeze", label: "Bild friert ein" },
  { key: "black_screen", label: "Schwarzer Bildschirm" },
  { key: "audio_sync", label: "Ton asynchron" },
  { key: "no_audio", label: "Kein Ton" },
  { key: "epg_error", label: "EPG leer / falsche Zeit" },
  { key: "app_crash", label: "App stürzt ab" },
];

const SETUPS: { key: SetupKey; label: string }[] = [
  { key: "wifi", label: "Über WLAN verbunden" },
  { key: "lan", label: "Über LAN-Kabel verbunden" },
  { key: "hdmi_box", label: "Externe HDMI-Box / Stick" },
];

function diagnose(symptom: SymptomKey, setup: SetupKey): DiagnosisResult {
  switch (symptom) {
    case "buffering":
      return {
        title: "Diagnose: Puffer-Engpass oder Funkstörung",
        likelyCause:
          setup === "wifi"
            ? "Schwankende WLAN-Datenrate (oft 2,4-GHz-Störungen in Mehrfamilienhäusern) oder zu große Distanz zum Router."
            : "Parallele Auslastung der Internetleitung oder temporärer App-Cache-Engpass.",
        orderedSteps: [
          setup === "wifi"
            ? "Im Router prüfen, ob der Fernseher im 5-GHz-Band verbunden ist, und testweise ein LAN-Kabel anschließen."
            : "Im Router-Ereignisprotokoll prüfen, ob die Internetleitung kurze Neusynchronisationen meldet.",
          "Reale Datenrate direkt am TV-Standort testen (HD: mind. 10–15 Mbit/s stabil; UHD: 25–40 Mbit/s).",
          "App-Cache leeren, parallele Downloads pausieren und Gerät neu starten.",
        ],
        nextGuideHref: "/hub/iptv-netzwerk-und-router",
        nextGuideLabel: "Zum Netzwerk- & Router-Hub",
      };
    case "freeze":
      return {
        title: "Diagnose: Arbeitsspeicher-Engpass oder Verbindungsabbruch",
        likelyCause:
          "Der Video-Decoder oder App-Speicher hängt nach einem kurzen Paketverlust fest.",
        orderedSteps: [
          "TV-App vollständig beenden (nicht nur minimieren) und erneut öffnen.",
          "Freien internen Speicher prüfen (mindestens 1–2 GB frei halten) und ungenutzte Apps entfernen.",
          "Gerät 60 Sekunden vom Strom trennen (Kaltstart) und ausstehende App-Updates einspielen.",
        ],
        nextGuideHref: "/anleitungen/smart-tv-einrichtung",
        nextGuideLabel: "Smart-TV-Anleitung öffnen",
      };
    case "black_screen":
      return {
        title: "Diagnose: HDCP-Handshake- oder DRM-Fehler",
        likelyCause:
          setup === "hdmi_box"
            ? "Kopierschutz-Handshake (HDCP) zwischen HDMI-Stick/Box, Soundbar und Fernseher fehlgeschlagen."
            : "Abgelaufene DRM-Sitzung oder fehlerhafte HDR-Erkennung in der TV-App.",
        orderedSteps: [
          setup === "hdmi_box"
            ? "HDMI-Box direkt an einen anderen HDMI-Port des Fernsehers anschließen und zertifiziertes High-Speed-HDMI-Kabel testen."
            : "In der offiziellen TV-App abmelden, Cache leeren und neu anmelden.",
          "HDR-Einstellung testweise auf Automatisch bzw. Aus stellen und Bildauflösung auf 1080p/50 Hz prüfen.",
          "Fernseher und angeschlossene Geräte kurz stromlos machen, um HDCP neu auszuhandeln.",
        ],
        nextGuideHref: "/hub/iptv-auf-streaming-geraeten",
        nextGuideLabel: "Zum Streaming-Geräte-Hub",
      };
    case "audio_sync":
      return {
        title: "Diagnose: Audio-Verzögerung (Lip-Sync)",
        likelyCause:
          "Unterschiedliche Laufzeiten zwischen TV-Bildprozessor (Zwischenbildberechnung) und Soundbar/Bluetooth.",
        orderedSteps: [
          "Im TV-Audiomenü die Lip-Sync- bzw. Audio-Verzögerung schrittweise anpassen.",
          "Tonausgabe testweise von Dolby/Surround auf PCM (Stereo) umstellen.",
          "Soundbar über HDMI-ARC/eARC statt Bluetooth verbinden und aggressive Bildglättung reduzieren.",
        ],
        nextGuideHref: "/hub/iptv-auf-smart-tvs",
        nextGuideLabel: "Smart-TV-Optimierung lesen",
      };
    case "no_audio":
      return {
        title: "Diagnose: Inkompatibles Tonformat oder HDMI-ARC-Trennung",
        likelyCause:
          "Mehrkanal-Tonspur (z. B. Dolby Digital Plus) wird vom aktuellen Ausgabegerät nicht dekodiert.",
        orderedSteps: [
          "Audioformat im Gerät oder der App auf Stereo (PCM) umstellen.",
          "Aktiven Audio-Ausgang im TV-Menü prüfen (TV-Lautsprecher vs. HDMI-ARC/Optisch).",
          "Bei Webbrowser-Wiedergabe prüfen, ob der Browser-Tab stummgeschaltet ist.",
        ],
        nextGuideHref: "/hub/iptv-auf-smart-tvs",
        nextGuideLabel: "Zum Smart-TV-Hub",
      };
    case "epg_error":
      return {
        title: "Diagnose: Zeitzonen-Abweichung oder veralteter EPG-Cache",
        likelyCause:
          "Systemuhr/Zeitzone (MEZ/MESZ) weicht ab oder lokale Programmdaten wurden nach einem Update nicht aktualisiert.",
        orderedSteps: [
          "Automatische Datum- und Zeitzoneneinstellung (Berlin / MEZ) im Gerät aktivieren.",
          "App-Cache leeren und den Programmführer in der offiziellen App neu laden.",
          "Nach Sommer-/Winterzeitumstellung das Gerät einmal vollständig neu starten.",
        ],
        nextGuideHref: "/anleitungen/smart-tv-einrichtung",
        nextGuideLabel: "Einrichtungs-Checkliste öffnen",
      };
    case "app_crash":
      return {
        title: "Diagnose: Beschädigter App-Cache oder zu wenig Gerätespeicher",
        likelyCause:
          "Veraltete Betriebssystem-Firmware oder beschädigte Konfigurationsdaten nach einem App-Update.",
        orderedSteps: [
          "App-Cache und App-Daten zurücksetzen und mindestens 1–2 GB Gerätespeicher freigeben.",
          "Betriebssystem-Update des Fernsehers bzw. Streaming-Sticks installieren.",
          "App sauber deinstallieren und ausschließlich über den offiziellen Store neu laden.",
        ],
        nextGuideHref: "/anleitungen/streaming-box-einrichtung",
        nextGuideLabel: "Streaming-Box-Anleitung öffnen",
      };
  }
}

export function TroubleshootingAssistant() {
  const [symptom, setSymptom] = useState<SymptomKey>("buffering");
  const [setup, setSetup] = useState<SetupKey>("wifi");

  const result = diagnose(symptom, setup);

  return (
    <Card elevated className="p-6 sm:p-8 space-y-6">
      <div>
        <Badge variant="accent" className="mb-2">
          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Interaktiver Diagnose-Assistent</span>
        </Badge>
        <h3 className="text-xl font-bold text-[var(--fg-primary)]">
          IPTV-Störung in 2 Klicks eingrenzen
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
          Wählen Sie das beobachtete Symptom und Ihre Verbindungsart für eine
          priorisierte Schritt-für-Schritt-Diagnose.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            1. Welches Problem tritt auf?
          </p>
          <div className="flex flex-wrap gap-2">
            {SYMPTOMS.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSymptom(s.key)}
                aria-pressed={symptom === s.key}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  symptom === s.key
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            2. Wie ist Ihr Gerät angeschlossen?
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {SETUPS.map((st) => (
              <button
                key={st.key}
                type="button"
                onClick={() => setSetup(st.key)}
                aria-pressed={setup === st.key}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  setup === st.key
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--fg-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-live="polite"
        className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 space-y-4"
      >
        <div>
          <h4 className="text-base font-bold text-[var(--fg-primary)]">{result.title}</h4>
          <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
            <strong className="text-[var(--fg-primary)]">Wahrscheinlichste Ursache:</strong>{" "}
            {result.likelyCause}
          </p>
        </div>

        <ol className="space-y-2.5 text-sm text-[var(--fg-secondary)]">
          {result.orderedSteps.map((step, idx) => (
            <li key={step} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]" />
              <span>
                <strong className="text-[var(--fg-primary)]">Schritt {idx + 1}:</strong>{" "}
                {step}
              </span>
            </li>
          ))}
        </ol>

        <div className="pt-1 flex flex-col gap-2 border-t border-[var(--border-subtle)]">
          <Link
            href={result.nextGuideHref}
            className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-[var(--fg-primary)] hover:opacity-80"
          >
            <span>{result.nextGuideLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
            Grenze der Selbstdiagnose: Treten Aussetzer auch per direktem LAN-Kabel und
            auf mehreren Geräten gleichzeitig auf, liegt häufig eine Störung der
            Internetleitung (Ereignisprotokoll im Router / Bundesnetzagentur
            Breitbandmessung prüfen) oder eine anbieterseitige Serverstörung vor.
          </p>
        </div>
      </div>
    </Card>
  );
}
