import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig, isConfiguredValue } from "@/config/site";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata = buildMetadata({ path: "/kontakt" });

export default function KontaktPage() {
  const emailConfigured = isConfiguredValue(siteConfig.contact.email);
  const rawWhatsapp = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const whatsappHref =
    rawWhatsapp.length >= 8
      ? `https://wa.me/${rawWhatsapp}?text=${encodeURIComponent(
          siteConfig.contact.whatsappDefaultMessage,
        )}`
      : "";

  return (
    <>
      <div className="border-b border-[var(--border-subtle)] hero-spotlight py-12 sm:py-16">
        <Container narrow>
          <Breadcrumbs items={[{ name: "Kontakt", href: "/kontakt" }]} />
          <h1 className="text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            Kontakt &amp; redaktionelle Rückfragen
          </h1>
          <p className="mt-4 text-base text-[var(--fg-secondary)] leading-relaxed">
            Haben Sie Fragen zu Gerätekompatibilität, Hinweise auf veraltete technische
            Details oder allgemeine Rückfragen zu unseren Ratgebern rund um legales
            Internet-TV in Deutschland? Schreiben Sie unserer Redaktion.
          </p>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <Card elevated>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-[var(--accent-primary)]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[var(--fg-primary)]">
                      Redaktioneller Kontakt &amp; WhatsApp
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--fg-secondary)]">
                      E-Mail:{" "}
                      {emailConfigured ? (
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="font-semibold text-[var(--fg-primary)] underline underline-offset-2 hover:opacity-80"
                        >
                          {siteConfig.contact.email}
                        </a>
                      ) : (
                        siteConfig.contact.email
                      )}
                    </p>
                    {whatsappHref && (
                      <p className="mt-1.5 text-sm text-[var(--fg-secondary)]">
                        WhatsApp:{" "}
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[var(--fg-primary)] underline underline-offset-2 hover:opacity-80"
                        >
                          {siteConfig.contact.phone || siteConfig.contact.whatsappNumber}
                        </a>
                      </p>
                    )}
                    {!emailConfigured && (
                      <p className="mt-1 text-xs text-[var(--fg-muted)]">
                        Platzhalter-Angabe bis zur Finalisierung der Betreiberdaten vor
                        Veröffentlichung.
                      </p>
                    )}
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 text-[var(--accent-secondary)]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[var(--fg-primary)]">
                      Wobei wir weiterhelfen
                    </h2>
                    <ul className="mt-1.5 space-y-1 text-xs text-[var(--fg-secondary)] leading-relaxed">
                      <li>• Allgemeine Technik- und Verständnisfragen zu unseren Ratgebern</li>
                      <li>• Hinweise auf Korrekturen, neue Firmware-Menüs oder defekte Links</li>
                      <li>• Themenvorschläge für Geräte- und Heimnetz-Anleitungen</li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-[var(--fg-primary)]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[var(--fg-primary)]">
                      Abgrenzung &amp; Transparenz
                    </h2>
                    <p className="mt-1 text-xs text-[var(--fg-secondary)] leading-relaxed">
                      Wir verkaufen keine eigenen TV-Abonnements, vermitteln keine
                      unlizenzierte Software und erbringen keine individuelle
                      Rechtsberatung. Bei konkreten Vertragsstreitigkeiten wenden Sie sich
                      bitte an den jeweiligen Anbieter oder die Verbraucherzentrale.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
