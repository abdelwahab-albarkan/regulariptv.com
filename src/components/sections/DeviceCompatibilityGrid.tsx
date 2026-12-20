import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BANDWIDTH_GUIDE, DEVICE_CATEGORIES } from "@/data/devices";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function DeviceCompatibilityGrid({
  showBandwidth = false,
}: {
  showBandwidth?: boolean;
}) {
  return (
    <Section id="geraete">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="sky" className="mb-3">
            Offizielle App-Ökosysteme
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            Kompatible Geräte für modernes Internet-TV
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--fg-secondary)]">
            Legale TV-Streaming-Dienste laufen auf nahezu allen aktuellen Endgeräten —
            direkt über die offiziellen App-Stores der Hersteller.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {DEVICE_CATEGORIES.map((device) => (
            <Card
              key={device.id}
              interactive
              className="flex flex-col justify-between overflow-hidden p-0"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <Image
                    src={device.imageUrl}
                    alt={`${device.name} — ${device.platform}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute left-3 top-3">
                    <Badge variant="default" className="bg-black/75 text-white border-white/20 backdrop-blur-sm">
                      {device.recommendedConnection}
                    </Badge>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[var(--fg-primary)]">
                    {device.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--fg-secondary)]">
                    {device.platform}
                  </p>
                  <p className="mt-2.5 text-sm text-[var(--fg-secondary)] leading-relaxed">
                    {device.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[var(--fg-secondary)]">
                    {device.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-6 py-4 text-xs">
                <span className="text-[var(--fg-muted)]">{device.officialStore}</span>
                <Link
                  href={device.setupPath}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--fg-primary)] hover:opacity-80"
                >
                  <span>Einrichtung</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {showBandwidth && (
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-[var(--fg-primary)]">
              Richtwerte für die Internetgeschwindigkeit
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {BANDWIDTH_GUIDE.map((row) => (
                <Card key={row.quality} elevated className="p-5">
                  <p className="text-xs font-medium text-[var(--fg-secondary)]">
                    {row.quality}
                  </p>
                  <p className="mt-1 text-xl font-bold text-[var(--fg-primary)]">
                    {row.bitrate}
                  </p>
                  <p className="mt-2 text-xs text-[var(--fg-secondary)]">{row.notes}</p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
