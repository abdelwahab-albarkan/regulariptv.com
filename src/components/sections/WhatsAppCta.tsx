import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

export function WhatsAppCta() {
  const rawNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const isConfigured = rawNumber.length >= 8;
  const href = isConfigured
    ? `https://wa.me/${rawNumber}?text=${encodeURIComponent(
        siteConfig.contact.whatsappDefaultMessage,
      )}`
    : "/kontakt";

  return (
    <Section>
      <Container>
        <Card
          elevated
          className="relative overflow-hidden border-[var(--accent-primary)]/30 p-7 sm:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center max-w-2xl">
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <Image
                  src="/images/ui/support-team.webp"
                  alt="Deutschsprachiger Support per WhatsApp und E-Mail"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  Direkte Rückfragen &amp; Orientierung
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)]">
                  Unsicher bei Gerätewahl oder Einrichtung?
                </h2>
                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                  {isConfigured
                    ? "Stellen Sie uns Ihre Frage direkt per WhatsApp — wir helfen bei Gerätekompatibilität, Einrichtung und Heimnetz-Einstellungen."
                    : "Unser WhatsApp-Kanal wird nach Abschluss der Markenkonfiguration freigeschaltet. Bis dahin erreichen Sie uns direkt über das Kontaktformular."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink
                href={href}
                external={isConfigured}
                variant={isConfigured ? "whatsapp" : "primary"}
                size="lg"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>
                  {isConfigured ? "Per WhatsApp schreiben" : "Zum Kontaktformular"}
                </span>
              </ButtonLink>
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
