import { Home, SearchX } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container narrow className="py-24 text-center">
      <span className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
        <SearchX className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
        Fehler 404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
        Seite nicht gefunden
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm sm:text-base text-[var(--fg-secondary)]">
        Die angeforderte Seite existiert nicht oder wurde verschoben. Nutzen Sie die
        Navigation oder kehren Sie zur Startseite zurück.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href="/" variant="primary" size="md">
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Zur Startseite</span>
        </ButtonLink>
        <ButtonLink href="/vergleich" variant="secondary" size="md">
          Zum Anbietervergleich
        </ButtonLink>
      </div>
    </Container>
  );
}
