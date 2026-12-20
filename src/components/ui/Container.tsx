import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        narrow ? "max-w-4xl" : "max-w-7xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  id,
  className,
  tinted = false,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  tinted?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-12 sm:py-16 lg:py-20 [content-visibility:auto] [contain-intrinsic-size:auto_560px]",
        tinted && "bg-[var(--bg-surface)]/80 border-y border-[var(--border-subtle)]",
        className,
      )}
    >
      {children}
    </section>
  );
}
