import type { ReactNode } from "react";

type Tone = "brand" | "creator" | "neutral";

const tones: Record<Tone, string> = {
  brand: "bg-accent/10 text-accent border border-accent/20",
  creator: "bg-accent/10 text-accent border border-accent/20",
  neutral: "bg-canvas text-muted border border-line",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
