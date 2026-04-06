import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover border border-transparent shadow-soft font-semibold",
  secondary:
    "bg-surface text-ink border border-line hover:bg-canvas",
  ghost: "bg-transparent text-muted hover:bg-canvas border border-transparent hover:text-ink",
};

export function Button({
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-md px-5 py-2.5 text-sm transition-colors disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
