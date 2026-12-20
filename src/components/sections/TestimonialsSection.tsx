import { MessageSquareQuote } from "lucide-react";
import { VERIFIED_TESTIMONIALS, type Testimonial } from "@/data/testimonials";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

/**
 * Renders ONLY real, verified testimonials.
 * Displays an honest empty state when no verified reviews exist yet.
 */
export function TestimonialsSection({
  testimonials = VERIFIED_TESTIMONIALS,
}: {
  testimonials?: Testimonial[];
}) {
  return (
    <Section tinted>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="default" className="mb-3">
            Verifizierte Rückmeldungen
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            Erfahrungsberichte unserer Leserinnen &amp; Leser
          </h2>
        </div>

        {testimonials.length === 0 ? (
          <Card className="mx-auto mt-8 max-w-2xl text-center py-10">
            <span className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--fg-muted)]">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-[var(--fg-primary)]">
              Noch keine veröffentlichten Erfahrungsberichte
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[var(--fg-secondary)] max-w-md mx-auto leading-relaxed">
              Wir veröffentlichen ausschließlich echte, geprüfte Rückmeldungen. Es werden
              keine künstlichen Bewertungen oder erfundene Kundenstimmen angezeigt.
            </p>
          </Card>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between">
                <blockquote className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
                  <p className="text-sm font-semibold text-[var(--fg-primary)]">
                    {item.authorName}
                  </p>
                  <p className="text-xs text-[var(--fg-muted)]">
                    {[item.roleOrContext, item.location].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
