import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

export interface HeroSectionProps {
  badge?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  highlights?: string[];
  heroImage?: { src: string; alt: string };
}

export function HeroSection({
  badge = "Unabhängiges Portal für Deutschland",
  title,
  subtitle,
  primaryCta = { label: "Anbietervergleich ansehen", href: "/vergleich" },
  secondaryCta = { label: "Gerätekompatibilität prüfen", href: "/geraete" },
  highlights = [
    "Fokus auf legale & lizenzierte TV-Streaming-Dienste",
    "Transparente Kriterien statt unbestätigter Werbeversprechen",
    "Praxisnahe Anleitungen für Smart-TV, Apple TV & Co.",
  ],
  heroImage,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] hero-spotlight">
      <div
        className="pointer-events-none absolute inset-0 surface-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <Container className="relative py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="accent" className="mb-6">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{badge}</span>
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl lg:text-6xl leading-[1.1]">
            {title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-[var(--fg-secondary)] sm:text-lg leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={primaryCta.href} variant="primary" size="lg">
              <span>{primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={secondaryCta.href} variant="secondary" size="lg">
              {secondaryCta.label}
            </ButtonLink>
          </div>

          {highlights.length > 0 && (
            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[var(--fg-secondary)]">
              {highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {heroImage && (
            <div className="relative mx-auto mt-12 aspect-[16/7] max-w-5xl overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                fetchPriority="high"
                quality={80}
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"
                aria-hidden="true"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
