import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const fieldClasses =
  "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, id, error, className, ...props }: InputProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[var(--fg-primary)]"
      >
        {label}
        {props.required && (
          <span className="ml-1 text-[var(--accent-primary)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={inputId}
        className={cn(fieldClasses, error && "border-red-500", className)}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function Textarea({ label, id, error, className, ...props }: TextareaProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[var(--fg-primary)]"
      >
        {label}
        {props.required && (
          <span className="ml-1 text-[var(--accent-primary)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        id={inputId}
        className={cn(fieldClasses, "min-h-[120px] resize-y", error && "border-red-500", className)}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

export function Select({ label, id, options, error, className, ...props }: SelectProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[var(--fg-primary)]"
      >
        {label}
      </label>
      <select
        id={inputId}
        className={cn(fieldClasses, error && "border-red-500", className)}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
