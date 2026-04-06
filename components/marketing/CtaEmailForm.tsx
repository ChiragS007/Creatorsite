"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type CtaEmailFormProps = {
  variant?: "premium" | "light" | "dark" | "ctaOrange" | "closing";
};

export function CtaEmailForm({ variant = "premium" }: CtaEmailFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = email.trim() ? `?email=${encodeURIComponent(email.trim())}` : "";
    router.push(`/auth/signup${q}`);
  }

  const isClosing = variant === "closing";
  const isDark = variant === "dark";

  const inputClass = isClosing
    ? "w-full rounded-[10px] border border-white/15 bg-white/[0.06] px-[18px] py-[14px] text-[14px] text-white placeholder:text-white/35 transition-all duration-200 focus:border-[rgba(200,75,31,0.6)] focus:bg-white/[0.08] focus:outline-none"
    : isDark
      ? "min-h-[48px] w-full flex-1 rounded-md border border-white/15 bg-zinc-900 px-5 text-sm text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
      : variant === "premium"
        ? "h-11 w-full flex-1 rounded-[6px] border border-[rgba(0,0,0,0.12)] bg-surface/80 px-4 text-sm text-ink placeholder:text-muted focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/10"
        : "min-h-[48px] w-full flex-1 rounded-md border border-line bg-surface px-5 text-sm text-ink placeholder:text-muted focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/10";

  const buttonClass = isClosing
    ? "btn mt-3 w-full rounded-[10px] bg-accent py-[14px] text-[13px] font-semibold uppercase tracking-[0.04em] text-white transition hover:-translate-y-px hover:bg-accent-hover"
    : "h-11 shrink-0 rounded-[6px] bg-accent px-6 text-[13px] font-semibold uppercase tracking-normal text-white transition hover:bg-accent-hover";

  return (
    <form
      className={
        isClosing
          ? "flex w-full flex-col"
          : "mx-auto flex max-w-md flex-col gap-3 sm:flex-row sm:items-stretch"
      }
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
        {isClosing ? "Request access" : "Continue"}
      </button>
    </form>
  );
}
