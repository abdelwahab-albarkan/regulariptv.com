import { BookOpenCheck, Scale, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Ausschließlich legale Angebote",
    description:
      "Wir informieren ausschließlich über lizenzierte TV-Streaming-Dienste, offizielle App-Stores und reguläre Vertragsmodelle in Deutschland.",
  },
  {
    icon: Scale,
    title: "Unabhängige Bewertungskriterien",
    description:
      "Jeder Anbieter wird nach nachvollziehbaren Faktoren eingeordnet: Geräteunterstützung, Bildqualität, Vertragsflexibilität und Transparenz.",
  },
  {
    icon: SlidersHorizontal,
    title: "Technik verständlich erklärt",
    description:
      "Von der nötigen Bandbreite bis zur Einrichtung auf Smart-TVs und Streaming-Boxen — kompakt aufbereitet ohne Fachjargon.",
  },
  {
    icon: BookOpenCheck,
    title: "Verifizierte Daten statt Vermutungen",
    description:
      "Tarif- und Leistungsdaten werden erst nach Quellenprüfung veröffentlicht. Platzhalter kennzeichnen wir jederzeit offen.",
  },
];

export function TrustSection() {
  return (
    <Section tinted>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            Verlässliche Orientierung im deutschen Internet-TV-Markt
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--fg-secondary)]">
            Unser Anspruch ist klare, rechtskonforme und praxisnahe Verbraucherinformation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} className="flex flex-col">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-[var(--fg-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--fg-secondary)] leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
