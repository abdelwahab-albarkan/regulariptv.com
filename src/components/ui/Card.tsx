import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  elevated?: boolean;
  interactive?: boolean;
}

export function Card({
  children,
  elevated = false,
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border-subtle)] p-6",
        elevated ? "bg-[var(--bg-elevated)]" : "bg-[var(--bg-surface)]",
        interactive &&
          "transition-all duration-200 hover:border-[var(--border-strong)] hover:-translate-y-0.5",
        className,
      )}
      style={{ boxShadow: "var(--shadow-card)" }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("mb-4 space-y-1.5", className)}>{children}</div>;
}

export function CardTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold tracking-tight text-[var(--fg-primary)]",
        className,
      )}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-sm text-[var(--fg-secondary)] leading-relaxed", className)}>
      {children}
    </p>
  );
}
