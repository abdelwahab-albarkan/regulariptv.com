import Link from "next/link";
import { Tv } from "lucide-react";
import { PRIMARY_NAV } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-xl">
      <a
        href="#hauptinhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-primary-fg)]"
      >
        Zum Hauptinhalt springen
      </a>

      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[var(--fg-primary)] transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] border border-[var(--accent-primary)]/30 text-[var(--accent-primary)]">
              <Tv className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight">
                {siteConfig.brandName}
              </span>
              <span className="text-[11px] font-medium text-[var(--fg-muted)]">
                Internet-TV &amp; Streaming DE
              </span>
            </span>
          </Link>

          <nav aria-label="Hauptnavigation" className="hidden lg:flex lg:items-center lg:gap-1">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--fg-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <div className="hidden sm:flex sm:items-center sm:gap-2">
              <ButtonLink href="/kontakt" variant="ghost" size="sm">
                Kontakt
              </ButtonLink>
              <ButtonLink href="/vergleich" variant="primary" size="sm">
                Vergleich ansehen
              </ButtonLink>
            </div>
            <MobileNav items={PRIMARY_NAV} />
          </div>
        </div>
      </Container>
    </header>
  );
}
