import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Gauge,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { TOPIC_HUBS } from "@/config/hubs";
import { HeroSection } from "@/components/sections/HeroSection";
import { TmdbCinemaShowcase } from "@/components/sections/TmdbCinemaShowcase";
import { TrustSection } from "@/components/sections/TrustSection";
import { DeviceCompatibilityGrid } from "@/components/sections/DeviceCompatibilityGrid";
import { HomeSeoAuthoritySection } from "@/components/sections/HomeSeoAuthoritySection";
import { ProviderComparisonTable } from "@/components/sections/ProviderComparisonTable";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { WhatsAppCta } from "@/components/sections/WhatsAppCta";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { BLOG_ARTICLES, INSTALLATION_GUIDES } from "@/data/guides";
import type { FaqItem } from "@/lib/seo/json-ld";

export const metadata = buildMetadata({ path: "/" });

/** Homepage-exclusive FAQs — zero overlap with /faq */
const HOME_FAQS: FaqItem[] = [
  {
    question: "Für wen ist dieses Informationsportal zu IPTV in Deutschland gedacht?",
    answer:
      "Das Portal richtet sich an Verbraucherinnen und Verbraucher in Deutschland, die legales Internet-TV verstehen, kompatible Endgeräte prüfen, ihr Heimnetz optimieren oder nach dem Wegfall des Nebenkostenprivilegs sachlich vergleichen möchten.",
  },
  {
    question: "Unterscheidet das Portal zwischen anbietergebundenem IPTV und OTT-Apps?",
    answer:
      "Ja. Wir erklären beide Übertragungswege klar getrennt: geschlossenes IPTV im Paket eines Internetanbieters sowie anbieterunabhängige OTT-Apps für Smart-TVs, Streaming-Boxen, Smartphones und Webbrowser.",
  },
  {
    question: "Wo finde ich konkrete Hilfe bei Ruckeln, Tonversatz oder WLAN-Problemen?",
    answer:
      "Unsere beiden spezialisierten Themen-Hubs zu IPTV-Fehlerbehebung sowie Netzwerk & Router führen Schritt für Schritt durch Diagnose, 5-GHz-WLAN, LAN-Checks, 50-Hz-Einstellungen und Audio-Sync.",
  },
  {
    question: "Werden auf dieser Website eigene TV-Abonnements verkauft?",
    answer:
      "Nein. Dieses Portal dient als unabhängige Informations- und Vergleichsplattform rund um legale TV-Streaming-Lösungen und offizielle Hardware in Deutschland.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. LUXURY HERO + LIVE TMDB MOVIES & SERIES CINEMA SHOWCASE */}
      <HeroSection
        badge="RegularIPTV · Premium Internet-TV & Kino-Guide DE"
        title="IPTV Deutschland: Legales Internet-TV, Technik & unabhängige Ratgeber"
        subtitle="Klare Orientierung für modernes 4K-Fernsehen über das Internet in Deutschland: aktuelle Film- & Serien-Highlights, Gerätekompatibilität, Router-Optimierung und sofortige Fehlerdiagnose."
        primaryCta={{ label: "Pakete & Preise ansehen", href: "#preise" }}
        secondaryCta={{ label: "Anbieterkriterien ansehen", href: "/vergleich" }}
        highlights={[
          "Live TMDB Film- & Serien-Trends für Deutschland",
          "Praxiswissen für Smart-TV, Fire TV, Apple TV & FRITZ!Box",
          "Transparente Methodik & 100 % legale Streaming-Wege",
        ]}
        showcaseSlot={<TmdbCinemaShowcase />}
      />

      {/* 2. PRICING PLANS — Directly beneath TMDB Movies & Series Showcase */}
      <PricingSection />

      {/* 3. EDITORIAL INTRODUCTION — Purpose & Scope */}
      <Section id="einfuehrung">
        <Container>
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge variant="default">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Aufbau &amp; Nutzen des Portals</span>
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
              Wobei dieses Portal für Internet-TV in Deutschland hilft
            </h2>
            <p className="text-sm sm:text-base text-[var(--fg-secondary)] leading-relaxed">
              Der Wechsel von Kabel- oder Satellitenfernsehen auf Internet-TV wirft im
              Alltag konkrete Fragen auf: Welche Bandbreite braucht ein Haushalt? Welche
              offiziellen Apps laufen auf Samsung, LG, Fire TV oder Apple TV? Und wie
              lassen sich Buffering, Bildaussetzer oder Tonversatz dauerhaft lösen?
              Unsere redaktionell kuratierten Themen-Hubs, Anleitungen und Ratgeber
              beantworten diese Fragen strukturiert und ohne Fachjargon.
            </p>
          </div>

          {/* Interactive Differentiation Toolkit Strip */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Bandbreiten-Rechner",
                desc: "Parallele HD/UHD-Streams, WLAN-Verlust & Homeoffice realistisch kalkulieren.",
                href: "/geraete#bandbreiten-rechner",
                icon: Gauge,
                cta: "Rechner öffnen",
              },
              {
                title: "Geräte-Kompatibilität",
                desc: "Samsung, LG, Android TV, Fire TV & Apple TV auf offizielle Stores & 50 Hz prüfen.",
                href: "/geraete#geraete-check",
                icon: Cpu,
                cta: "Gerät prüfen",
              },
              {
                title: "Diagnose-Assistent",
                desc: "Ruckeln, schwarzes Bild, Tonversatz oder EPG-Fehler in 2 Klicks eingrenzen.",
                href: "/hub/iptv-probleme-loesen#diagnose-assistent",
                icon: Wrench,
                cta: "Diagnose starten",
              },
              {
                title: "Empfangsweg-Vergleich",
                desc: "OTT, Kombi-IPTV, DVB-T2 HD & Satellit nach Wohnsituation und Leitung abwägen.",
                href: "/vergleich#empfangsweg-vergleich",
                icon: SlidersHorizontal,
                cta: "Empfangsweg wählen",
              },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.href} href={tool.href} className="group block">
                  <Card interactive className="h-full p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-[var(--fg-primary)] group-hover:opacity-80 transition-opacity">
                        {tool.title}
                      </h3>
                      <p className="text-xs text-[var(--fg-secondary)] leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg-primary)]">
                      {tool.cta} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 3. FOUR CORE TOPIC HUBS — Focused Architecture */}
      <Section id="themen-hubs" tinted>
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Badge variant="accent" className="mb-3">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>4 zentrale Themen-Hubs</span>
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
                Fehlerbehebung, Heimnetz &amp; Endgeräte gezielt vertiefen
              </h2>
            </div>
            <ButtonLink href="/ratgeber" variant="secondary" size="sm">
              Alle Ratgeber ansehen
            </ButtonLink>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TOPIC_HUBS.map((hub) => (
              <Link key={hub.slug} href={hub.url} className="group block">
                <Card
                  interactive
                  className="h-full overflow-hidden p-0 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <Image
                        src={hub.imageUrl}
                        alt={hub.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 pb-2">
                      <Badge variant="default" className="mb-2.5">
                        {hub.shortLabel}
                      </Badge>
                      <h3 className="text-lg font-bold text-[var(--fg-primary)] group-hover:opacity-80 transition-opacity">
                        {hub.h1}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--fg-secondary)] leading-relaxed">
                        {hub.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg-primary)]">
                      Themen-Hub lesen <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. SMART TV & DEVICE COMPATIBILITY + BANDWIDTH */}
      <DeviceCompatibilityGrid showBandwidth />

      {/* 5. STREAMING TECHNOLOGY & RECEPTION COMPARISON */}
      <HomeSeoAuthoritySection />

      {/* 6. INSTALLATION & CONFIGURATION GUIDES (3 Guides) */}
      <Section id="anleitungen-uebersicht">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge variant="default" className="mb-3">
                Schritt-für-Schritt-Praxis
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
                Installations- und Einrichtungsanleitungen
              </h2>
            </div>
            <Link
              href="/anleitungen"
              className="text-sm font-semibold text-[var(--fg-primary)] hover:opacity-80"
            >
              Alle Anleitungen öffnen →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {INSTALLATION_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/anleitungen/${guide.slug}`}
                className="group block"
              >
                <Card
                  interactive
                  className="h-full flex flex-col justify-between overflow-hidden p-0"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <Image
                        src={guide.imageUrl}
                        alt={guide.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 pb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)]">
                        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                        {guide.category} · {guide.readingTime}
                      </span>
                      <h3 className="mt-2 text-base font-semibold text-[var(--fg-primary)] group-hover:opacity-80 transition-opacity">
                        {guide.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[var(--fg-secondary)]">
                        {guide.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg-primary)]">
                      Anleitung lesen <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. EDITORIAL GUIDES & FOUNDATIONAL ARTICLES (6 Ratgeber Articles) */}
      <Section id="ratgeber-uebersicht" tinted>
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Badge variant="accent" className="mb-3">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Redaktionelle Ratgeber</span>
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
                Grundlagen, Empfangswege &amp; Hardware-Kaufberatung
              </h2>
            </div>
            <Link
              href="/ratgeber"
              className="text-sm font-semibold text-[var(--fg-primary)] hover:opacity-80"
            >
              Zur Ratgeber-Übersicht →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/ratgeber/${article.slug}`}
                className="group block"
              >
                <Card
                  interactive
                  className="h-full flex flex-col justify-between overflow-hidden p-0"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 pb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)]">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.category} · {article.readingTime}
                      </span>
                      <h3 className="mt-2 text-base font-semibold text-[var(--fg-primary)] group-hover:opacity-80 transition-opacity">
                        {article.h1}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[var(--fg-secondary)] line-clamp-2">
                        {article.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg-primary)]">
                      Ratgeber öffnen <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. TRUST & COMPARISON FRAMEWORK */}
      <TrustSection />
      <ProviderComparisonTable compact />

      {/* 9. TRANSPARENT TESTIMONIALS SLOT (Empty until real verified reviews exist) */}
      <TestimonialsSection />

      {/* 10. GENUINE GERMAN FAQ */}
      <FaqAccordion
        items={HOME_FAQS}
        title="Häufige Fragen zum Portal & zu legalem Internet-TV"
        subtitle="Weitere Antworten zu Technik, Recht und Geräten finden Sie auf unserer FAQ-Seite."
      />

      {/* 11. CONTACT / SUPPORT CTA */}
      <WhatsAppCta />
    </>
  );
}
