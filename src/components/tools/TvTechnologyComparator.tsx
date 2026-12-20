"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

type Housing = "miete" | "eigenheim";
type InternetSpeed = "slow" | "medium" | "fast";

interface TechRecommendation {
  name: string;
  fit: "Sehr gut geeignet" | "Gut geeignet" | "Eingeschränkt geeignet";
  summary: string;
  pros: string[];
  caveat: string;
}

export function TvTechnologyComparator() {
  const [housing, setHousing] = useState<Housing>("miete");
  const [speed, setSpeed] = useState<InternetSpeed>("fast");
  const [multiScreen, setMultiScreen] = useState(true);
  const [avoidLongContract, setAvoidLongContract] = useState(true);

  const ottFit: TechRecommendation["fit"] =
    speed === "slow" ? "Eingeschränkt geeignet" : "Sehr gut geeignet";
  const iptvBundleFit: TechRecommendation["fit"] =
    speed === "slow"
      ? "Eingeschränkt geeignet"
      : avoidLongContract
        ? "Gut geeignet"
        : "Sehr gut geeignet";
  const dvbtFit: TechRecommendation["fit"] =
    speed === "slow" && !multiScreen ? "Sehr gut geeignet" : "Gut geeignet";
  const satFit: TechRecommendation["fit"] =
    housing === "eigenheim" ? "Sehr gut geeignet" : "Eingeschränkt geeignet";

  const results: TechRecommendation[] = [
    {
      name: "OTT-Streaming (anbieterunabhängiges Internet-TV)",
      fit: ottFit,
      summary:
        "Läuft über jeden bestehenden DSL-, Kabel-Internet- oder Glasfaseranschluss ohne neue Kabelverlegung.",
      pros: [
        "Oft monatlich flexibel kündbar",
        "Nutzbar auf Smart-TV, Streaming-Box, Smartphone & Browser",
        "Kabel-Internet bleibt nach Wegfall des Nebenkostenprivilegs ohne Kabel-TV-Vertrag nutzbar",
      ],
      caveat: "Benötigt eine stabile Internetverbindung (empfohlen ab 16–50 Mbit/s).",
    },
    {
      name: "Klassisches IPTV im Internet-Kombipaket",
      fit: iptvBundleFit,
      summary:
        "TV-Paket direkt vom eigenen Festnetz- oder Glasfaseranbieter, häufig mit eigener TV-Box.",
      pros: [
        "Internet und TV aus einer Hand",
        "Oft umfangreiche Komfortfunktionen wie Cloud-Aufnahme und Restart",
      ],
      caveat: "Häufig an längere Vertragslaufzeiten (z. B. 12–24 Monate) gekoppelt.",
    },
    {
      name: "DVB-T2 HD (Zimmer- oder Außenantenne)",
      fit: dvbtFit,
      summary:
        "Terrestrischer Empfang komplett ohne Internetanschluss — geeignet bei sehr langsamer Leitung.",
      pros: [
        "Unabhängig vom Internet und WLAN",
        "Öffentlich-rechtliche Programme frei empfangbar",
      ],
      caveat: "Abhängig von lokaler Empfangslage; Privatsender erfordern kostenpflichtiges Modul/Abo.",
    },
    {
      name: "Satelliten-TV (DVB-S2)",
      fit: satFit,
      summary:
        "Direktempfang über eigene Satellitenschüssel — hohe Unabhängigkeit im Eigenheim.",
      pros: ["Keine monatliche Grundgebühr für Free-TV in SD / öffentlich-rechtliches HD"],
      caveat:
        housing === "miete"
          ? "In Mietwohnungen meist zustimmungspflichtig und baulich nicht immer möglich."
          : "Einmaliger Installationsaufwand und witterungsabhängig bei Starkregen.",
    },
  ];

  return (
    <Card elevated className="p-6 sm:p-8 space-y-6">
      <div>
        <Badge variant="accent" className="mb-2">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Interaktiver Empfangsweg-Vergleich</span>
        </Badge>
        <h3 className="text-xl font-bold text-[var(--fg-primary)]">
          Welcher TV-Empfangsweg passt zu Ihrer Wohnsituation?
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
          Vergleichen Sie OTT-Streaming, Kombi-IPTV, DVB-T2 HD und Satellit anhand Ihrer
          tatsächlichen Rahmenbedingungen in Deutschland.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            Wohnsituation
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "miete", label: "Mietwohnung" },
                { id: "eigenheim", label: "Eigenheim" },
              ] as { id: Housing; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHousing(opt.id)}
                aria-pressed={housing === opt.id}
                className={`rounded-xl border py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  housing === opt.id
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            Verfügbare Internetleitung
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "slow", label: "< 16 Mbit/s" },
                { id: "medium", label: "16–50 Mbit/s" },
                { id: "fast", label: "50+ Mbit/s" },
              ] as { id: InternetSpeed; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSpeed(opt.id)}
                aria-pressed={speed === opt.id}
                className={`rounded-xl border py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  speed === opt.id
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-5 text-xs sm:text-sm text-[var(--fg-secondary)]">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={multiScreen}
            onChange={(e) => setMultiScreen(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-primary)]"
          />
          <span>Nutzung auf mehreren Geräten (TV + Mobil)</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={avoidLongContract}
            onChange={(e) => setAvoidLongContract(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-primary)]"
          />
          <span>Kurze Kündigungsfrist bevorzugt</span>
        </label>
      </div>

      <div aria-live="polite" className="grid gap-4 md:grid-cols-2">
        {results.map((item) => (
          <div
            key={item.name}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[var(--fg-primary)]">{item.name}</h4>
                <Badge
                  variant={item.fit === "Sehr gut geeignet" ? "accent" : "default"}
                >
                  {item.fit}
                </Badge>
              </div>
              <p className="text-xs text-[var(--fg-secondary)] leading-relaxed">
                {item.summary}
              </p>
              <ul className="space-y-1 text-xs text-[var(--fg-secondary)] pt-1">
                {item.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--fg-primary)]" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--fg-muted)]">
              Hinweis: {item.caveat}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex flex-wrap gap-3 text-xs">
          <a
            href="https://www.dvb-t2hd.de/empfangscheck"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] underline underline-offset-2"
          >
            <span>Offizieller DVB-T2-HD Empfangscheck</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href="https://www.breitbandmessung.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] underline underline-offset-2"
          >
            <span>Bundesnetzagentur Breitbandmessung</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
        <Link
          href="/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg-primary)] hover:opacity-80"
        >
          <span>Ausführlichen Wechsel-Ratgeber (Nebenkostenprivileg) lesen</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
