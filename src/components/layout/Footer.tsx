import Link from "next/link";
import { Mail, MessageCircle, ShieldCheck, Tv } from "lucide-react";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[var(--fg-primary)]">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] border border-[var(--accent-primary)]/35 text-[var(--accent-primary)]">
                <Tv className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-base font-bold tracking-tight">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="max-w-sm text-sm text-[var(--fg-secondary)] leading-relaxed">
              Unabhängiges deutsches Fach- und Informationsportal rund um Internet-TV,
              Gerätekompatibilität, Heimnetz-Optimierung und systematische
              IPTV-Fehlerbehebung.
            </p>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs text-[var(--fg-secondary)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>Rechtskonforme Verbraucherinformation · Barrierearme Navigation</span>
              </div>
              <p className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                <span>
                  Support:{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="underline underline-offset-2 hover:text-[var(--fg-primary)]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </span>
              </p>
              {siteConfig.contact.whatsappNumber && (
                <p className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#25D366]" />
                  <span>
                    WhatsApp:{" "}
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(siteConfig.contact.whatsappDefaultMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-[var(--fg-primary)]"
                    >
                      {siteConfig.contact.phone || siteConfig.contact.whatsappNumber}
                    </a>
                  </span>
                </p>
              )}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold text-[var(--fg-primary)]">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.brandName}. Alle Rechte vorbehalten.
          </p>
          <p>
            Unabhängiges Informationsportal · Keine bezahlten Rankings · Betreiber- und
            Impressumsdaten werden vor Livegang vervollständigt.
          </p>
        </div>
      </Container>
    </footer>
  );
}
