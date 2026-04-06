"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthFormCard } from "@/components/auth/AuthFormCard";
import { Badge } from "@/components/ui/Badge";

export function OnboardingForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function choose(role: "BRAND" | "CREATOR") {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(typeof data.error === "string" ? data.error : "Something went wrong");
      return;
    }
    router.push(role === "BRAND" ? "/brand/dashboard" : "/creator/dashboard");
    router.refresh();
  }

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          How will you use the platform?
        </h1>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:text-base">
          You can refine this later. We use your choice to set up the right
          dashboard and defaults.
        </p>
      </div>

      <AuthFormCard>
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => choose("BRAND")}
            className="rounded-2xl border border-line bg-canvas/80 p-6 text-left transition hover:border-accent/35 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
          >
            <Badge tone="brand" className="mb-3">
              Brand
            </Badge>
            <h2 className="mb-2 font-heading text-lg font-bold text-ink">
              I represent a brand
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Map your buyer persona, discover creators by audience match, run
              campaigns with escrow.
            </p>
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => choose("CREATOR")}
            className="rounded-2xl border border-line bg-canvas/80 p-6 text-left transition hover:border-accent/35 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
          >
            <Badge tone="creator" className="mb-3">
              Creator
            </Badge>
            <h2 className="mb-2 font-heading text-lg font-bold text-ink">
              I&apos;m a creator
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Connect social accounts, build your reliability score, get paid
              through Stripe Connect.
            </p>
          </button>
        </div>

        {error ? (
          <p
            className="mt-6 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        {loading ? (
          <p className="mt-6 text-center text-sm text-label">Saving your choice…</p>
        ) : null}
      </AuthFormCard>
    </div>
  );
}
