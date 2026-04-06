"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type CtaEmailFormProps = {
  variant?: "premium" | "light" | "dark" | "ctaOrange";
};

export function CtaEmailForm({ variant = "premium" }: CtaEmailFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = email.trim() ? `?email=${encodeURIComponent(email.trim())}` : "";
    router.push(`/auth/signup${q}`);
  }

  const isDark = variant === "dark";
  const inputClass = isDark
    ? "min-h-[48px] w-full flex-1 rounded-md border border-white/15 bg-zinc-900 px-5 text-sm text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
    : variant === "premium"
      ? "h-11 w-full flex-1 rounded-[6px] border border-[rgba(0,0,0,0.12)] bg-surface/80 px-4 text-sm text-ink placeholder:text-muted focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/10"
      : "min-h-[48px] w-full flex-1 rounded-md border border-line bg-surface px-5 text-sm text-ink placeholder:text-muted focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/10";

  const buttonClass =
    "h-11 shrink-0 rounded-[6px] bg-accent px-6 text-[13px] font-semibold uppercase tracking-normal text-white transition hover:bg-accent-hover";

  return (
    <form
      className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row sm:items-stretch"
      onSubmit={onSubmit}
    >
      <label htmlFor="cta-email" className="sr-only">
        Email
      </label>
      <input
        id="cta-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className={inputClass}
      />
      <button type="submit" className={buttonClass}>
        Continue
      </button>
    </form>
  );
}
