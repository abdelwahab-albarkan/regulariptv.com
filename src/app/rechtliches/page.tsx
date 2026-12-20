import Link from "next/link";
import { FileText, Scale, Shield, Info } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildMetadata({ path: "/rechtliches" });

const LEGAL_CARDS = [
  {
    icon: FileText,
    title: "Impressum (Vorlage)",
    description:
      "Pflichtangaben gemäß § 5 DDG und § 18 Abs. 2 MStV — mit transparenten Platzhaltern bis zur Finalisierung der realen Betreiberdaten.",
    href: "/impressum",
  },
  {
    icon: Shield,
    title: "Datenschutzerklärung (DSGVO-Vorlage)",
    description:
      "Strukturierte Datenschutzhinweise für Server-Logfiles, Kontaktformular, lokale Design-Einstellungen (Dark/Light Mode) und Betroffenenrechte.",
    href: "/datenschutz",
  },
  {
    icon: Scale,
    title: "Allgemeine Nutzungshinweise (AGB-Vorlage)",
    description:
      "Hinweise zur Nutzung des Informationsportals, redaktionelle Unabhängigkeit, Haftung für externe Quellenlinks und Markenhinweise.",
    href: "/agb",
  },
];

export default function RechtlichesPage() {
  return (
    <>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={[{ name: "Rechtliches", href: "/rechtliches" }]} />
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            Rechtliche Informationen &amp; Transparenz
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            Alle rechtlichen Pflichtseiten sind als saubere Vorlagen angelegt und
            enthalten bewusst keine erfundenen Unternehmens-, Adress- oder Steuerdaten.
            Vor einer öffentlichen Freischaltung werden sämtliche Angaben mit den realen
            Betreiberdaten vervollständigt und rechtlich geprüft.
          </p>
        </Container>
      </div>

      <Section>
        <Container className="space-y-8">
          <div className="grid gap-6 md:grid-cols-3">
            {LEGAL_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.href} href={card.href} className="group block">
                  <Card interactive className="h-full">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-base font-semibold text-[var(--fg-primary)] group-hover:opacity-80 transition-opacity">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--fg-secondary)] leading-relaxed">
                      {card.description}
                    </p>
                  </Card>
                </Link>
              );
            })}
          </div>

          <Card elevated className="p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              <div className="space-y-2 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
                <h2 className="text-base font-semibold text-[var(--fg-primary)]">
                  Redaktioneller &amp; kommerzieller Transparenzgrundsatz
                </h2>
                <p>
                  Dieses Portal informiert ausschließlich über legale, lizenzierte
                  TV-Streaming-Dienste, offizielle App-Stores und reguläre Empfangstechnik
                  in Deutschland. Alle Vorlagenseiten (`/impressum`, `/datenschutz`,
                  `/agb`) bleiben auf <code>noindex</code> gesetzt, und die gesamte Website
                  wird erst nach vollständiger Hinterlegung der realen Betreiber- und
                  Rechtsdaten für Suchmaschinen freigeschaltet.
                </p>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
