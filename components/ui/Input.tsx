import type { InputHTMLAttributes } from "react";

export function Input({
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`min-h-[44px] w-full rounded-md border border-line bg-surface px-4 py-3 text-base text-ink outline-none transition-shadow placeholder:text-muted focus:border-accent/40 focus:ring-2 focus:ring-accent/15 ${className}`}
      {...props}
    />
  );
}
