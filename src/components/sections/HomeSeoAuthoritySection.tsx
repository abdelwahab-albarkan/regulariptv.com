import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const RECEPTION_COMPARISON = [
  {
    method: "Internet-TV / OTT-Streaming",
    wiring: "Kein Koaxialkabel nötig (LAN / 5-GHz-WLAN)",
    devices: "Smart-TV, Fire TV, Apple TV, Smartphone, Browser",
    idealFor: "Mietwohnungen, flexible Haushalte & Mehrgerätenutzung",
  },
  {
    method: "Kabel-TV (Einzelvertrag)",
    wiring: "Feste Kabelbuchse in jedem Raum erforderlich",
    devices: "Fernseher mit DVB-C-Tuner oder Kabelreceiver",
    idealFor: "Haushalte mit bestehender Hausverkabelung",
  },
  {
    method: "Satelliten-TV (DVB-S2)",
    wiring: "Satellitenschüssel & Dach-/Balkonmontage",
    devices: "Fernseher mit DVB-S2-Tuner oder Sat-Receiver",
    idealFor: "Eigenheime mit freier Südsicht",
  },
  {
    method: "Zimmerantenne (DVB-T2 HD)",
    wiring: "Kompakte Antenne, unabhängig vom Internet",
    devices: "HEVC-fähiger Fernseher oder DVB-T2-Receiver",
    idealFor: "Zweitgeräte in gut versorgten Ballungsräumen",
  },
];

export function HomeSeoAuthoritySection() {
  return (
    <Section id="empfangswege" tinted>
      <Container>
        <div className="mx-auto max-w-4xl min-w-0 space-y-10">
          <div className="text-center">
            <Badge variant="accent" className="mb-3">
              Streaming-Technologie &amp; Empfangswege
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
              Internet-TV im Vergleich zu Kabel, Satellit &amp; DVB-T2 HD
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--fg-secondary)] leading-relaxed">
              Seit dem Wegfall des Nebenkostenprivilegs zum 1. Juli 2024 wählen deutsche
              Haushalte ihren TV-Empfangsweg frei. Die Übersicht ordnet die vier legalen
              Empfangsarten sachlich nach Verkabelung, Endgeräten und Alltagstauglichkeit.
            </p>
          </div>

          <div className="w-full max-w-full overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--fg-primary)]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Empfangsweg</th>
                  <th className="px-4 py-3 font-semibold">Verkabelung</th>
                  <th className="px-4 py-3 font-semibold">Endgeräte</th>
                  <th className="px-4 py-3 font-semibold">Besonders geeignet für</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--fg-secondary)]">
                {RECEPTION_COMPARISON.map((row) => (
                  <tr key={row.method}>
                    <td className="px-4 py-3 font-semibold text-[var(--fg-primary)]">
                      {row.method}
                    </td>
                    <td className="px-4 py-3">{row.wiring}</td>
                    <td className="px-4 py-3">{row.devices}</td>
                    <td className="px-4 py-3">{row.idealFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Geräte & Bandbreite prüfen",
                desc: "Smart-TV-Store oder freien HDMI-Anschluss sowie die reale Datenrate am TV-Standort kontrollieren.",
              },
              {
                step: "02",
                title: "Tarifmodell vergleichen",
                desc: "Monatlich kündbare OTT-Apps, Kombipakete oder öffentlich-rechtliche Basisangebote anhand Ihrer Bedürfnisse abwägen.",
              },
              {
                step: "03",
                title: "Sauber einrichten",
                desc: "Offizielle App laden, 50-Hz-Bildausgabe und 5-GHz-WLAN bzw. LAN nutzen — für dauerhaft stabiles Live-TV.",
              },
            ].map((s) => (
              <Card key={s.step} className="p-5">
                <span className="text-xs font-bold tracking-widest text-[var(--fg-muted)]">
                  SCHRITT {s.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[var(--fg-primary)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                  {s.desc}
                </p>
              </Card>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              Technik-Grundregeln für störungsfreies Fernsehen über das Internet
            </h3>
            <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
              Ausführliche Diagnosen finden Sie in unseren Themen-Hubs zu{" "}
              <Link
                href="/hub/iptv-probleme-loesen"
                className="text-[var(--fg-primary)] underline underline-offset-4 hover:opacity-80"
              >
                IPTV-Fehlerbehebung
              </Link>{" "}
              und{" "}
              <Link
                href="/hub/iptv-netzwerk-und-router"
                className="text-[var(--fg-primary)] underline underline-offset-4 hover:opacity-80"
              >
                Heimnetz &amp; Router-Optimierung
              </Link>
              :
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 text-sm text-[var(--fg-secondary)]">
              {[
                "LAN-Kabel oder 5-GHz-WLAN statt überfülltem 2,4-GHz-Band im Wohnzimmer nutzen.",
                "Externe Streaming-Boxen für deutsches Live-TV auf 50 Hz oder automatische Bildrate einstellen.",
                "Bei mehreren parallelen Streams im Haushalt realistisch 50–100 Mbit/s Gesamtbandbreite einplanen.",
                "Router-Firmware (FRITZ!Box, Speedport, Vodafone Station) und offizielle TV-Apps aktuell halten.",
              ].map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-primary)]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
