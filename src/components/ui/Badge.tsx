import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "accent" | "sky" | "success" | "warning";

const styles: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--bg-elevated)] text-[var(--fg-secondary)] border-[var(--border-subtle)]",
  accent:
    "bg-[var(--accent-primary-soft)] text-[var(--fg-primary)] border-[var(--border-strong)]",
  sky: "bg-[var(--bg-elevated)] text-[var(--fg-primary)] border-[var(--border-subtle)]",
  success:
    "bg-[var(--bg-elevated)] text-[var(--fg-primary)] border-[var(--border-strong)]",
  warning:
    "bg-[var(--bg-elevated)] text-[var(--fg-secondary)] border-[var(--border-strong)]",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
