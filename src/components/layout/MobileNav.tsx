"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/config/navigation";
import { ButtonLink } from "@/components/ui/Button";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Menü schließen" : "Menü öffnen"}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--fg-primary)]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 top-16 z-30 bg-black/65 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-x-0 top-16 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-5">
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-elevated)]"
                    >
                      <span>{item.label}</span>
                      {item.description && (
                        <span className="block text-xs font-normal text-[var(--fg-muted)]">
                          {item.description}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                <ButtonLink
                  href="/kontakt"
                  variant="secondary"
                  size="sm"
                  onClick={() => setOpen(false)}
                >
                  Kontakt
                </ButtonLink>
                <ButtonLink
                  href="/vergleich"
                  variant="primary"
                  size="sm"
                  onClick={() => setOpen(false)}
                >
                  Vergleich ansehen
                </ButtonLink>
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
