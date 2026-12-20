import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  JsonLd,
  buildBreadcrumbSchema,
  type BreadcrumbItem,
} from "@/lib/seo/json-ld";

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const fullItems: BreadcrumbItem[] = [{ name: "Startseite", href: "/" }, ...items];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(fullItems)} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[var(--fg-muted)]">
          {fullItems.map((item, index) => {
            const isLast = index === fullItems.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                )}
                {isLast ? (
                  <span className="font-medium text-[var(--fg-primary)]" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[var(--fg-primary)]"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
